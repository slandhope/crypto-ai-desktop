/**
 * Agent Missions — hybrid mission OS (option C).
 * User types / says a goal → planner spawns specialist agents → live board updates.
 * Auto-run: research, docs, job search, drafts.
 * Confirm required: send email, apply to jobs, pay, delete, anything marked needsConfirm.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { EventEmitter } = require('events');
const { postTalk, runHuddle, planTeamFromGoal } = require('./agent-huddle');

const bus = new EventEmitter();
bus.setMaxListeners(50);

const RISKY_ACTIONS = new Set(['send_email', 'apply_job', 'pay', 'delete', 'browser_submit']);

let DATA_FILE = null;
let missions = [];
let running = new Set();

function init(dataDir) {
  DATA_FILE = path.join(dataDir, 'agent-missions.json');
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
      missions = Array.isArray(raw.missions) ? raw.missions : [];
      // Resume: queued/running from a crash → mark failed so UI isn't stuck
      for (const m of missions) {
        if (m.status === 'running') {
          m.status = 'failed';
          m.summary = 'Interrupted — relaunch if needed.';
          m.updatedAt = Date.now();
        }
      }
    }
  } catch (_) {
    missions = [];
  }
}

function save() {
  if (!DATA_FILE) return;
  try {
    fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
    fs.writeFileSync(DATA_FILE, JSON.stringify({ missions: missions.slice(0, 80) }, null, 2));
  } catch (e) {
    console.warn('agent-missions save:', e.message);
  }
}

function uid(prefix = 'm') {
  return prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
}

function emitUpdate(mission) {
  bus.emit('update', mission);
}

/** Heuristic — should chat/voice spawn a mission instead of a one-shot answer? */
function shouldSpawnMission(text = '') {
  const t = String(text).toLowerCase().trim();
  if (t.length < 12) return false;
  const patterns = [
    /\b(do this|handle this|take care of|get this done|work on this)\b/,
    /\b(can you|could you|please)\b.{0,40}\b(find|research|draft|write|create|email|apply|look up|search|prepare|make me)\b/,
    /\b(find (me )?(jobs|roles|listings)|job search|look for jobs)\b/,
    /\b(research|dig into|look up|investigate|what(?:'s| is) ct saying)\b/,
    /\b(draft|write|create|prepare)\b.{0,40}\b(email|doc|document|resume|cover letter|letter|report)\b/,
    /\b(send|apply|submit)\b.{0,40}\b(email|application|job|form)\b/,
    /\b(mission|agent|for me)\b/,
    /\b(plan (a |the |our )?(trip|travel|vacation|holiday|itinerary))\b/,
    /\b(trip to|flights? to|hotels? in|vacation to)\b/,
    /\b(compare .{0,24}(prices?|flights?|hotels?))\b/,
  ];
  return patterns.some((re) => re.test(t));
}

function classifyGoal(goal = '') {
  const g = String(goal).toLowerCase();
  if (/\b(every|each)\s+(morning|day|weekday)|daily\s+at|schedule|cron|remind me every\b/.test(g)) {
    if (/\b(job|jobs|hiring|career|resume|cover letter|apply)\b/.test(g)) return 'jobs';
    if (/\b(email|gmail|mail)\b/.test(g)) return 'email';
    if (/\b(doc|document|draft|write|brief|newsletter|report)\b/.test(g)) return 'doc';
    if (/\b(research|news|crypto|btc|market)\b/.test(g)) return 'research';
  }
  if (/\b(job|jobs|hiring|career|resume|cover letter|apply)\b/.test(g)) return 'jobs';
  if (/\b(trip|travel|vacation|holiday|itinerary|flights?|hotels?|airbnb)\b/.test(g)) return 'travel';
  if (/\b(buy|shop|cheapest|compare prices?|order me)\b/.test(g)) return 'shop';
  if (/\b(research|look up|search|ct\b|twitter|sentiment|news|what.?s happening|dig into)\b/.test(g)) return 'research';
  if (/\b(email|gmail|mail|inbox|reply to|send .{0,20}mail)\b/.test(g)) return 'email';
  if (/\b(doc|document|pdf|word|spreadsheet|excel|write|draft a|create a file|notes?|brief)\b/.test(g)) return 'doc';
  return 'general';
}

/** Parse "every morning at 9am" / "daily at 9:00" → schedule object */
function parseSchedule(goal = '') {
  const g = String(goal).toLowerCase();
  const wantsRecurring = /\b(every|each)\s+(morning|day|weekday|night|evening)\b|\bdaily\b|\bevery\s+day\b/.test(g);
  if (!wantsRecurring) return null;

  let hour = 9;
  let minute = 0;
  if (/\bmorning\b/.test(g) && !/\bat\s*\d/.test(g)) hour = 9;
  if (/\bevening\b|\bnight\b/.test(g) && !/\bat\s*\d/.test(g)) hour = 20;

  const ampm = g.match(/\bat\s+(\d{1,2})(?::(\d{2}))?\s*(a\.?m\.?|p\.?m\.?)?/);
  if (ampm) {
    hour = parseInt(ampm[1], 10);
    minute = ampm[2] ? parseInt(ampm[2], 10) : 0;
    const mer = (ampm[3] || '').replace(/\./g, '');
    if (mer.startsWith('p') && hour < 12) hour += 12;
    if (mer.startsWith('a') && hour === 12) hour = 0;
  } else {
    const h24 = g.match(/\bat\s+(\d{1,2}):(\d{2})\b/);
    if (h24) {
      hour = parseInt(h24[1], 10);
      minute = parseInt(h24[2], 10);
    }
  }
  hour = Math.max(0, Math.min(23, hour));
  minute = Math.max(0, Math.min(59, minute));
  return { recurrence: 'daily', hour, minute, tzNote: 'local device time' };
}

function scheduleLabel(sch) {
  if (!sch) return '';
  const h12 = ((sch.hour + 11) % 12) + 1;
  const ampm = sch.hour >= 12 ? 'PM' : 'AM';
  const mm = String(sch.minute || 0).padStart(2, '0');
  return `Daily ${h12}:${mm} ${ampm}`;
}

function dueSchedules(now = new Date()) {
  const ymd = now.toDateString();
  const h = now.getHours();
  const min = now.getMinutes();
  return missions.filter((m) => {
    if (m.status !== 'scheduled' || !m.schedule) return false;
    if (m.schedule.hour !== h || (m.schedule.minute || 0) !== min) return false;
    if (m.lastFiredDate === ymd) return false;
    return true;
  });
}

function markScheduleFired(id, when = new Date()) {
  const m = getMission(id);
  if (!m) return null;
  m.lastFiredDate = when.toDateString();
  m.updatedAt = Date.now();
  pushLog(m, `Scheduled run fired (${scheduleLabel(m.schedule)}).`);
  save();
  emitUpdate(m);
  return m;
}


function agentLabel(action) {
  return ({
    research: 'Scout',
    jobs: 'Jobs',
    doc: 'Docs',
    email: 'Mail',
    draft_email: 'Mail',
    send_email: 'Mail',
    apply_job: 'Clerk',
    advise: 'Lead',
    general: 'Lead',
  })[action] || 'Scout';
}

function defaultPlan(goal) {
  const type = classifyGoal(goal);
  if (type === 'email') {
    const wantsSend = /\b(send|submit)\b/i.test(goal);
    return [{
      id: uid('a'),
      name: 'Mail',
      action: wantsSend ? 'send_email' : 'draft_email',
      query: goal,
      needsConfirm: wantsSend,
      status: 'queued',
      confirmPrompt: wantsSend ? 'Email draft ready — confirm to open Mail so you can send.' : undefined,
    }];
  }
  const agents = planTeamFromGoal(goal).map((a) => ({ id: uid('a'), ...a }));
  if (type === 'jobs' && /\b(apply|submit application)\b/i.test(goal)) {
    agents.push({
      id: uid('a'),
      name: 'Apply',
      action: 'apply_job',
      query: goal,
      needsConfirm: true,
      status: 'queued',
      confirmPrompt: 'Ready to apply — confirm to open materials. She will not submit without you.',
    });
  }
  return agents;
}

function listMissions({ limit = 40 } = {}) {
  return missions.slice(0, limit);
}

function getMission(id) {
  return missions.find((m) => m.id === id) || null;
}

function pushLog(mission, text, level = 'info') {
  mission.logs = mission.logs || [];
  mission.logs.push({ t: Date.now(), level, text: String(text).slice(0, 500) });
  if (mission.logs.length > 50) mission.logs = mission.logs.slice(-50);
  mission.updatedAt = Date.now();
  emitUpdate(mission);
}

function setStatus(mission, status, patch = {}) {
  Object.assign(mission, patch, { status, updatedAt: Date.now() });
  save();
  emitUpdate(mission);
}

function createMission({ goal, source = 'ui', autoStart = true, deps = null } = {}) {
  const g = String(goal || '').trim();
  if (!g) return { ok: false, error: 'empty_goal' };
  if (g.length > 2000) return { ok: false, error: 'goal_too_long' };

  const schedule = parseSchedule(g);
  const mission = {
    id: uid('m'),
    goal: g,
    type: classifyGoal(g),
    status: schedule ? 'scheduled' : 'queued', // queued | planning | running | awaiting_confirm | scheduled | done | failed | cancelled
    source,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    progress: 0,
    agentName: schedule ? 'Scheduler + Research' : 'Mission Lead',
    agents: [],
    pendingConfirm: null,
    thread: [],
    faceLine: null,
    schedule: schedule || null,
    lastFiredDate: null,
    result: null,
    summary: schedule ? `Scheduled: ${scheduleLabel(schedule)}. Will create your draft daily.` : null,
    logs: [],
  };
  missions.unshift(mission);
  save();
  emitUpdate(mission);

  if (schedule) {
    pushLog(mission, `Recurring mission set — ${scheduleLabel(schedule)} (device local time).`);
    // Kick a first draft now so the user sees it work (then daily at the hour)
    if (autoStart && deps) {
      setImmediate(() => runScheduledFire(mission.id, deps, { reason: 'first_run' }).catch(() => {}));
    }
    return { ok: true, mission, scheduled: true };
  }

  pushLog(mission, `Mission created from ${source}: ${g.slice(0, 140)}`);
  if (autoStart && deps) {
    setImmediate(() => runMission(mission.id, deps).catch(() => {}));
  }
  return { ok: true, mission };
}

/**
 * Fire a scheduled mission: research + draft doc, keep parent status = scheduled.
 */
async function runScheduledFire(id, deps, { reason = 'schedule' } = {}) {
  const m = getMission(id);
  if (!m || !m.schedule) return { ok: false, error: 'not_scheduled' };
  if (running.has(id)) return { ok: false, error: 'already_running' };

  running.add(id);
  try {
    if (reason === 'schedule') markScheduleFired(id);
    else pushLog(m, 'Running first draft now…');

    m.agents = [
      { id: uid('a'), name: 'Scout', action: 'research', query: m.goal, status: 'running', needsConfirm: false },
      { id: uid('a'), name: 'Docs', action: 'doc', query: `Write a clear morning crypto briefing draft based on this research request: ${m.goal}`, status: 'queued', needsConfirm: false },
    ];
    m.agentName = 'Scout · Docs';
    postTalk(m, { from: 'Lead', to: 'Scout', text: `Need a morning brief. Goal: ${m.goal}` });
    setStatus(m, 'running', { progress: 15 });

    // Research
    let brief = '';
    try {
      if (!deps.runGrok) throw new Error('Research unavailable');
      brief = await deps.runGrok({ query: `Crypto + major related news briefing. Goal: ${m.goal}` });
      m.agents[0].status = 'done';
      m.agents[0].summary = String(brief).slice(0, 200);
      postTalk(m, { from: 'Scout', to: 'Docs', text: String(brief).slice(0, 900), action: 'research' });
      pushLog(m, 'Scout finished — handed notes to Docs.', 'ok');
    } catch (e) {
      m.agents[0].status = 'failed';
      m.agents[0].summary = e.message || String(e);
      pushLog(m, 'Research failed: ' + m.agents[0].summary, 'error');
      brief = 'Research feed unavailable — draft from general market knowledge and note gaps.';
    }

    setStatus(m, 'running', { progress: 55 });
    m.agents[1].status = 'running';

    // Draft document
    const docReq = [
      'Create a morning crypto news draft for the user.',
      'Title like: Morning Crypto Brief — <date>',
      'Sections: Market snapshot, Big news, What to watch, Risks.',
      'Warm, clear, concise. Plain text.',
      '',
      `User request: ${m.goal}`,
      '',
      'Research brief:',
      String(brief).slice(0, 3500),
    ].join('\n');

    if (!deps.composeAndOpenDoc) throw new Error('Docs unavailable');
    const doc = await deps.composeAndOpenDoc({ request: docReq });
    if (!doc?.ok) throw new Error(doc?.error || 'Draft failed');

    m.agents[1].status = 'done';
    m.agents[1].summary = doc.path || 'Draft opened';
    postTalk(m, { from: 'Docs', to: 'Asuka', text: `Draft ready${doc.path ? ': ' + doc.path : ''}.`, action: 'doc' });
    pushLog(m, `Docs saved draft: ${doc.path || 'opened'}`, 'ok');

    // Stay scheduled for next day
    setStatus(m, 'scheduled', {
      progress: 100,
      summary: `Latest draft ready${doc.path ? ': ' + doc.path : ''}. Next: ${scheduleLabel(m.schedule)}.`,
      result: { kind: 'scheduled_draft', path: doc.path, title: doc.title, brief: String(brief).slice(0, 1000) },
    });
    return { ok: true, mission: m };
  } catch (e) {
    const msg = e.message || String(e);
    // Keep schedule alive even if one fire fails
    setStatus(m, 'scheduled', { summary: `Last run failed: ${msg}. Will retry next ${scheduleLabel(m.schedule)}.` });
    pushLog(m, 'Scheduled run failed: ' + msg, 'error');
    return { ok: false, error: msg, mission: m };
  } finally {
    running.delete(id);
  }
}


function cancelMission(id) {
  const m = getMission(id);
  if (!m) return { ok: false, error: 'not_found' };
  if (m.status === 'done' || m.status === 'failed') return { ok: true, mission: m };
  setStatus(m, 'cancelled', { progress: m.progress || 0, pendingConfirm: null, schedule: null });
  for (const a of m.agents || []) {
    if (a.status === 'queued' || a.status === 'running' || a.status === 'awaiting_confirm') a.status = 'cancelled';
  }
  pushLog(m, 'Cancelled by user.', 'warn');
  running.delete(id);
  return { ok: true, mission: m };
}

async function confirmMission(id, { approved } = {}) {
  const m = getMission(id);
  if (!m) return { ok: false, error: 'not_found' };
  if (m.status !== 'awaiting_confirm' || !m.pendingConfirm) {
    return { ok: false, error: 'nothing_to_confirm', mission: m };
  }
  const pending = m.pendingConfirm;
  const agent = (m.agents || []).find((a) => a.id === pending.agentId);

  if (!approved) {
    if (agent) agent.status = 'skipped';
    m.pendingConfirm = null;
    pushLog(m, `You declined: ${pending.prompt || pending.action}`, 'warn');
    // Continue remaining agents
    setStatus(m, 'running', { progress: Math.max(m.progress || 40, 50) });
    return { ok: true, mission: m, continued: true, needResume: true };
  }

  if (agent) agent.status = 'confirmed';
  pushLog(m, `Confirmed: ${pending.prompt || pending.action}`, 'ok');
  m.pendingConfirm = null;
  setStatus(m, 'running', { progress: Math.max(m.progress || 50, 55) });
  return { ok: true, mission: m, continued: true, needResume: true, confirmedPayload: pending };
}

async function runMission(id, deps) {
  const m = getMission(id);
  if (!m) return { ok: false, error: 'not_found' };
  if (running.has(id)) return { ok: false, error: 'already_running' };
  if (m.status === 'cancelled') return { ok: false, error: 'cancelled' };

  running.add(id);
  try {
    // Plan agents if empty
    if (!m.agents || !m.agents.length) {
      setStatus(m, 'planning', { progress: 8 });
      pushLog(m, 'Mission Lead is planning which agents to spawn…');
      let plan = null;
      try {
        if (deps.planAgents) plan = await deps.planAgents({ goal: m.goal });
      } catch (e) {
        pushLog(m, 'Planner fallback: ' + (e.message || e), 'warn');
      }
      m.agents = normalizePlan(plan, m.goal);
      m.agentName = m.agents.map((a) => a.name).filter(Boolean).slice(0, 3).join(' · ') || 'Lead';
      setStatus(m, 'running', { progress: 15 });
      pushLog(m, `Huddle sat down: ${m.agents.map((a) => a.name).join(', ')}`);
      postTalk(m, { from: 'Lead', to: 'room', text: `We're on it. Goal: ${m.goal}` });
    } else {
      setStatus(m, 'running', { progress: Math.max(m.progress || 15, 15) });
    }

    if (typeof deps.huddleTurn === 'function') {
      await runHuddle(m, deps, { executeAgent, setStatus, pushLog, maxTurns: 14 });
      return { ok: true, mission: m, awaitingConfirm: m.status === 'awaiting_confirm' };
    }

    const results = [];
    const total = m.agents.length || 1;
    for (let i = 0; i < m.agents.length; i++) {
      if (m.status === 'cancelled') return { ok: false, error: 'cancelled', mission: m };
      const agent = m.agents[i];
      if (agent.status === 'done' || agent.status === 'skipped' || agent.status === 'cancelled') continue;

      const needsConfirm = agent.needsConfirm || RISKY_ACTIONS.has(agent.action);
      if (needsConfirm && agent.status !== 'confirmed') {
        agent.status = 'awaiting_confirm';
        m.pendingConfirm = {
          agentId: agent.id,
          action: agent.action,
          prompt: agent.confirmPrompt || `${agent.name} needs your OK to continue (${agent.action}).`,
          query: agent.query,
        };
        setStatus(m, 'awaiting_confirm', {
          progress: Math.round(((i) / total) * 100),
          summary: m.pendingConfirm.prompt,
        });
        pushLog(m, `⏸ ${m.pendingConfirm.prompt}`, 'warn');
        return { ok: true, mission: m, awaitingConfirm: true };
      }

      agent.status = 'running';
      m.agentName = agent.name;
      pushLog(m, `${agent.name} working: ${String(agent.query || '').slice(0, 100)}`);
      setStatus(m, 'running', { progress: Math.round(((i + 0.3) / total) * 100) });

      try {
        const outcome = await executeAgent(agent, deps, m);
        agent.status = 'done';
        agent.result = outcome.result || null;
        agent.summary = outcome.summary || 'Done.';
        results.push(outcome);
        pushLog(m, `${agent.name}: ${agent.summary}`, 'ok');
      } catch (e) {
        agent.status = 'failed';
        agent.summary = e.message || String(e);
        pushLog(m, `${agent.name} failed: ${agent.summary}`, 'error');
        // Continue other agents unless catastrophic
      }
      setStatus(m, 'running', { progress: Math.round(((i + 1) / total) * 100) });
    }

    if (m.status === 'cancelled') return { ok: false, error: 'cancelled', mission: m };

    const summary = results.map((r) => r.summary).filter(Boolean).join(' · ')
      || m.agents.map((a) => a.summary).filter(Boolean).join(' · ')
      || 'Mission complete.';
    setStatus(m, 'done', {
      progress: 100,
      result: { agents: m.agents.map((a) => ({ name: a.name, action: a.action, summary: a.summary, result: a.result })) },
      summary: String(summary).slice(0, 800),
      agentName: m.agents.map((a) => a.name).join(' · ') || 'Mission Lead',
      pendingConfirm: null,
    });
    pushLog(m, 'Mission complete.', 'ok');
    return { ok: true, mission: m };
  } catch (e) {
    const msg = e.message || String(e);
    setStatus(m, 'failed', { progress: m.progress || 0, summary: msg });
    pushLog(m, 'Failed: ' + msg, 'error');
    return { ok: false, error: msg, mission: m };
  } finally {
    running.delete(id);
  }
}

function normalizePlan(plan, goal) {
  let agents = [];
  if (Array.isArray(plan?.agents) && plan.agents.length) {
    agents = plan.agents.slice(0, 8).map((a) => ({
      id: uid('a'),
      name: String(a.name || agentLabel(a.action)).slice(0, 40),
      action: String(a.action || 'advise'),
      query: String(a.query || goal).slice(0, 1000),
      needsConfirm: !!(a.needsConfirm || RISKY_ACTIONS.has(a.action)),
      confirmPrompt: a.confirmPrompt || undefined,
      status: 'queued',
    }));
  }
  if (!agents.length) agents = defaultPlan(goal);
  return agents;
}

async function executeAgent(agent, deps, mission) {
  const action = agent.action;
  const q = agent.query || mission.goal;

  if (action === 'research') {
    if (!deps.runGrok) throw new Error('Research unavailable');
    const huddle = (mission.thread || []).slice(-8).map((x) => `${x.from}→${x.to}: ${x.text}`).join('\n');
    const lifeName = /flights?|hotels?|money|budget|itinerary|compare|visa|food|stay|tickets?|venue|clerk|timing/i.test(agent.name || '');
    const task = agent.name === 'Numbers' ? 'trading' : agent.name === 'Tutor' ? 'study' : (lifeName || agent.name === 'Clerk') ? 'life' : 'research';
    const raw = await deps.runGrok({ query: huddle ? `${q}\n\nHuddle so far:\n${huddle}` : q, task });
    const text = String(raw || '').trim().slice(0, 3500) || 'No findings.';
    return { summary: text.slice(0, 600), result: { kind: 'research', text } };
  }
  if (action === 'jobs') {
    if (!deps.findJobs) throw new Error('Jobs unavailable');
    const locMatch = q.match(/\bin\s+([A-Za-z .,]{2,40})(?:\s|$)/i);
    const r = await deps.findJobs({ query: q, location: locMatch ? locMatch[1].trim() : '' });
    const text = String(r.raw || r.speak || 'No listings.').slice(0, 2000);
    return { summary: text.slice(0, 280), result: { kind: 'jobs', text } };
  }
  if (action === 'doc') {
    if (!deps.composeAndOpenDoc) throw new Error('Docs unavailable');
    const r = await deps.composeAndOpenDoc({ request: q });
    if (!r?.ok) throw new Error(r?.error || 'Doc failed');
    const body = r.text || r.title || r.path || 'Draft ready';
    return {
      summary: r.path ? `Document ready: ${r.path}` : String(body).slice(0, 280),
      result: { kind: 'doc', path: r.path, title: r.title, text: r.text },
    };
  }
  if (action === 'draft_email' || action === 'email' || action === 'send_email') {
    // Hybrid: always open a draft; true send still requires user in Mail
    if (!deps.draftEmailFromGoal) throw new Error('Mail unavailable');
    const r = await deps.draftEmailFromGoal({ goal: q });
    if (!r?.ok) throw new Error(r?.error || 'Email draft failed');
    return {
      summary: action === 'send_email'
        ? 'Mail opened with draft — send it yourself when ready.'
        : 'Email draft opened in Mail — review before sending.',
      result: { kind: 'email', subject: r.subject },
    };
  }
  if (action === 'apply_job') {
    // Prepare application pack; user confirms / submits
    if (deps.draftJobApplication) {
      const r = await deps.draftJobApplication({ role: q, notes: mission.goal });
      return {
        summary: r.speak || r.summary || 'Application pack ready to review — she did not submit.',
        result: { kind: 'apply', path: r.path },
      };
    }
    if (deps.composeAndOpenDoc) {
      const r = await deps.composeAndOpenDoc({ request: `Application materials for: ${q}\n\nContext: ${mission.goal}` });
      if (!r?.ok) throw new Error(r?.error || 'Apply pack failed');
      return { summary: `Application pack ready: ${r.path}`, result: { kind: 'apply', path: r.path } };
    }
    throw new Error('Apply agent unavailable');
  }
  if (action === 'advise') {
    return { summary: String(q).slice(0, 280), result: { kind: 'advise', text: q } };
  }
  if (deps.planAndRun) {
    const r = await deps.planAndRun({
      goal: q,
      onStep: (text, pct) => {
        if (mission.status === 'cancelled') return;
        pushLog(mission, text);
        if (typeof pct === 'number') setStatus(mission, 'running', { progress: Math.min(95, pct) });
      },
    });
    return { summary: r.summary || 'Done.', result: r.result || { kind: 'general' } };
  }
  throw new Error('No executor for ' + action);
}

function speakableStatus(mission) {
  if (!mission) return 'No active mission.';
  if (mission.status === 'awaiting_confirm') {
    return `I need your OK on the Agents tab: ${mission.pendingConfirm?.prompt || mission.summary || 'confirm to continue'}`;
  }
  if (mission.status === 'scheduled') {
    return `Scheduled: ${scheduleLabel(mission.schedule)}. ${mission.summary || 'I\'ll create the draft on that schedule — check the Agents tab.'}`;
  }
  if (mission.status === 'planning') return 'I\'m planning which agents to spawn for that.';
  if (mission.status === 'queued') return `Mission queued: ${mission.goal.slice(0, 80)}`;
  if (mission.status === 'running') {
    const live = (mission.agents || []).find((a) => a.status === 'running');
    return `${live?.name || 'An agent'} is working (${mission.progress || 0}%). Check the Agents tab.`;
  }
  if (mission.status === 'done') return `Done. ${mission.summary || 'Mission complete.'}`;
  if (mission.status === 'failed') return `That mission failed: ${mission.summary || 'unknown error'}`;
  if (mission.status === 'cancelled') return 'Mission cancelled.';
  return `Mission: ${mission.status}`;
}

module.exports = {
  init,
  bus,
  createMission,
  runMission,
  runScheduledFire,
  cancelMission,
  confirmMission,
  listMissions,
  getMission,
  classifyGoal,
  parseSchedule,
  scheduleLabel,
  dueSchedules,
  markScheduleFired,
  shouldSpawnMission,
  speakableStatus,
  executeAgent,
  RISKY_ACTIONS,
};
