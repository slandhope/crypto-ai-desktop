/**
 * Agent huddle — specialists talk to each other on a shared thread.
 * Asuka is the only voice that talks to the human. Never name Grok.
 */
'use strict';

function uid(prefix = 'h') {
  return prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
}

const BOTS = [
  { name: 'Lead', action: 'advise', job: 'coordinates the huddle and hands the pack to Asuka' },
  { name: 'Scout', action: 'research', job: 'live web / X facts' },
  { name: 'Numbers', action: 'research', job: 'markets and prices' },
  { name: 'Clerk', action: 'research', job: 'places, hours, products, errands' },
  { name: 'Tutor', action: 'research', job: 'study facts' },
  { name: 'Docs', action: 'doc', job: 'writes briefs and files' },
  { name: 'Mail', action: 'draft_email', job: 'drafts email — never sends' },
];

function mkWorker(name, query, action = 'research') {
  return { name, action, query: String(query || '').slice(0, 1000), needsConfirm: false, status: 'queued' };
}

/**
 * Same pattern every time, whatever the job:
 * sit 4-6 named specialists → each searches their slice → compare → share a pack.
 * Trip-to-Japan is only an example of that split.
 */
function planTeamFromGoal(goal = '') {
  const g = String(goal).toLowerCase();
  if (/\b(trip|travel|vacation|holiday|itinerary|flights?|hotels?|airbnb)\b/.test(g) || /\bplan .{0,24}trip\b/.test(g)) {
    return [
      mkWorker('Lead', 'Coordinate and share the pack', 'advise'),
      mkWorker('Flights', `3-5 flight options with typical prices and stops for: ${goal}`),
      mkWorker('Stay', `3-5 hotels/Airbnb with area and nightly range for: ${goal}`),
      mkWorker('Money', `Cheap vs mid vs splurge budget for: ${goal}`),
      mkWorker('Plan', `Day outline, transit, must-dos vs skip for: ${goal}`),
    ];
  }
  if (/\b(gym|workout|yoga|posture|form|lift|hypertrophy)\b/.test(g)) {
    return [
      mkWorker('Lead', 'Coordinate the training pack', 'advise'),
      mkWorker('Form', `What good form looks like and the usual faults for: ${goal}`),
      mkWorker('Program', `Sets, reps, rest, progression for: ${goal}`),
      mkWorker('Compare', `Better variations / swaps if this move is wrong for: ${goal}`),
      mkWorker('Recovery', `Warm-up, injuries to watch, rest for: ${goal}`),
    ];
  }
  if (/\b(study|homework|exam|lesson|calculus|math|explain)\b/.test(g)) {
    return [
      mkWorker('Lead', 'Coordinate the study pack', 'advise'),
      mkWorker('Explain', `Teach the idea in plain steps for: ${goal}`),
      mkWorker('Practice', `3-5 practice problems ramping up for: ${goal}`),
      mkWorker('Check', `Common mistakes and how to check work for: ${goal}`),
      mkWorker('Docs', `One-page notes he can keep for: ${goal}`, 'doc'),
    ];
  }
  if (/\b(btc|eth|sol|crypto|token|trade|chart)\b/.test(g)) {
    return [
      mkWorker('Lead', 'Coordinate the market pack', 'advise'),
      mkWorker('Scout', `Live news / CT for: ${goal}`),
      mkWorker('Numbers', `Price, levels, volume, funding for: ${goal}`),
      mkWorker('Risk', `What can go wrong, invalidation for: ${goal}`),
      mkWorker('Compare', `Bull vs bear and what would change the call for: ${goal}`),
    ];
  }
  if (/\b(buy|shop|cheapest|product|order me|add to cart|compare prices?)\b/.test(g)) {
    return [
      mkWorker('Lead', 'Coordinate the buy pack', 'advise'),
      mkWorker('Scout', `4 options with prices and where for: ${goal}`),
      mkWorker('Compare', `Price, reviews, shipping, catches for: ${goal}`),
      mkWorker('Clerk', `Cheapest landed cost, returns, hours for: ${goal}`),
      mkWorker('Risks', `Scams, fakes, what not to buy for: ${goal}`),
    ];
  }
  if (/\b(job|jobs|hiring|resume|cover letter|apply)\b/.test(g)) {
    return [
      mkWorker('Lead', 'Coordinate the job pack', 'advise'),
      mkWorker('Jobs', `Matching roles for: ${goal}`, 'jobs'),
      mkWorker('Compare', `Rank the best 3 and why for: ${goal}`),
      mkWorker('Docs', `Resume/cover notes for: ${goal}`, 'doc'),
      mkWorker('Risks', `Red flags and what to ask for: ${goal}`),
    ];
  }
  if (/\b(wedding|event|party|birthday)\b/.test(g)) {
    return [
      mkWorker('Lead', 'Coordinate the event pack', 'advise'),
      mkWorker('Venue', `Venue options and price band for: ${goal}`),
      mkWorker('Tickets', `Booking / timing options for: ${goal}`),
      mkWorker('Money', `Cost breakdown cheap vs nicer for: ${goal}`),
      mkWorker('Timing', `Dates, lead time, conflicts for: ${goal}`),
    ];
  }
  return [
    mkWorker('Lead', 'Coordinate and share the pack', 'advise'),
    mkWorker('Scout', `Live facts and what exists for: ${goal}`),
    mkWorker('Options', `3-5 concrete options he could actually pick for: ${goal}`),
    mkWorker('Compare', `Tradeoffs, prices if any, which fits for: ${goal}`),
    mkWorker('Risks', `Catches, missing info, what not to do for: ${goal}`),
  ];
}

function planTeamPrompt() {
  return `You are Lead. For ANY user goal, sit a team of 4-6 named workers. Same pattern every time:
1. Split the job into named slices (not one generic researcher).
2. Each worker searches or writes ONLY their slice.
3. They talk to each other, then you share one pack with Asuka.

Invent short names FROM THE GOAL. Examples of the pattern (do not copy unless it fits):
- plan a trip → Flights, Stay, Money, Plan
- buy X → Scout, Compare, Clerk, Risks
- study Y → Explain, Practice, Check, Docs
- gym form → Form, Program, Compare, Recovery
- market question → Scout, Numbers, Risk, Compare

Reply ONLY JSON:
{"agents":[{"name":"Lead","action":"advise","query":"coordinate and share the pack","needsConfirm":false},{"name":"slice name","action":"research","query":"exact search for this slice","needsConfirm":false}]}

Rules:
- Always include Lead + at least 3 specialists
- Names = the slice (one or two words)
- Most action=research. docs → doc. email → draft_email. jobs listings → jobs.
- send_email / apply_job → needsConfirm true
- Never mention Grok`;
}

function huddleSystemPrompt() {
  return `You are Lead of a TEAM. They talk to EACH OTHER. Asuka is the girlfriend — the only one who talks to the human.

Same pattern for every job: split into named slices, each worker does their slice, then you share a pack.
Trip-to-Japan is only an example of the split (Flights / Stay / Money / Plan) — invent the right names for THIS goal.

Reply ONLY JSON:
{"from":"Lead","to":"<WorkerName>|Asuka","say":"1-3 sentences to that worker","action":"research|doc|draft_email|advise|none","query":"their concrete search","spawn":[{"name":"Slice","action":"research","query":"..."}],"done":false,"share":null,"askUser":null}

Rules:
- If fewer than 4 workers, SPAWN 4-6 named specialists that match THIS goal.
- Ping each specialist one at a time. Do not skip anyone.
- done=true ONLY after every researcher has posted findings.
- Last turn: to=Asuka, done=true. say = 2-4 spoken sentences. share = the pack: options, comparison, costs if any, risks, next step. Plain bullets.
- Never say Grok, tools, or credits.
- Never claim you booked, bought, called, or sent mail.
- One worker action per turn.`;
}

function rosterLine(agents) {
  return (agents || []).map((a) => `${a.name} [${a.status || 'queued'}] ${a.action || ''} — ${String(a.query || '').slice(0, 80)}`).join('\n') || '(none yet)';
}

function unfinishedWorkers(mission) {
  return (mission.agents || []).filter((a) => {
    if (!a || a.name === 'Lead' || a.action === 'advise') return false;
    return a.status !== 'done' && a.status !== 'failed' && a.status !== 'skipped' && a.status !== 'cancelled';
  });
}

function packFromTeam(mission) {
  if (mission.share) return String(mission.share);
  const bits = (mission.agents || [])
    .filter((a) => a.summary && a.name !== 'Lead')
    .map((a) => `${a.name}\n${a.summary}`);
  return bits.join('\n\n') || (mission.faceLine || '');
}

function postTalk(mission, { from, to, text, action } = {}) {
  if (!mission) return null;
  mission.thread = Array.isArray(mission.thread) ? mission.thread : [];
  const msg = {
    id: uid('t'),
    t: Date.now(),
    from: String(from || 'Lead').slice(0, 24),
    to: String(to || 'room').slice(0, 24),
    text: String(text || '').slice(0, 2000),
    action: action || null,
  };
  mission.thread.push(msg);
  if (mission.thread.length > 60) mission.thread = mission.thread.slice(-60);
  mission.updatedAt = Date.now();
  return msg;
}

function formatThread(thread) {
  return (thread || []).slice(-24).map((m) => `${m.from} → ${m.to}: ${m.text}`).join('\n');
}

function parseTurn(raw) {
  const t = String(raw || '').trim().replace(/```json|```/g, '').trim();
  try {
    return JSON.parse(t);
  } catch {
    const m = t.match(/\{[\s\S]*\}/);
    if (m) {
      try { return JSON.parse(m[0]); } catch { /* ignore */ }
    }
  }
  return null;
}

function upsertAgent(mission, name, patch) {
  mission.agents = Array.isArray(mission.agents) ? mission.agents : [];
  let a = mission.agents.find((x) => x.name === name);
  if (!a) {
    a = { id: uid('a'), name, action: patch.action || 'advise', query: patch.query || '', status: 'queued' };
    mission.agents.push(a);
  }
  Object.assign(a, patch);
  return a;
}

function applySpawn(mission, spawn) {
  const list = Array.isArray(spawn) ? spawn : [];
  for (const s of list.slice(0, 8)) {
    const name = String(s.name || '').slice(0, 24);
    if (!name) continue;
    upsertAgent(mission, name, {
      action: s.action || 'research',
      query: String(s.query || mission.goal).slice(0, 1000),
      status: 'queued',
    });
  }
}

function specialistCount(mission) {
  return (mission.agents || []).filter((a) => a && a.name !== 'Lead').length;
}

async function ensureTeam(mission, deps, pushLog) {
  if (specialistCount(mission) >= 3) {
    postTalk(mission, {
      from: 'Lead',
      to: 'room',
      text: `Sitting the team: ${(mission.agents || []).map((t) => t.name).join(', ')}.`,
    });
    return;
  }
  if (typeof deps.planAgents === 'function') {
    try {
      const plan = await deps.planAgents({ goal: mission.goal });
      applySpawn(mission, plan?.agents);
    } catch (e) {
      pushLog?.(mission, 'Planner fallback: ' + (e.message || e), 'warn');
    }
  }
  if (specialistCount(mission) < 3) {
    const team = planTeamFromGoal(mission.goal);
    for (const s of team) upsertAgent(mission, s.name, { action: s.action, query: s.query, status: 'queued' });
  }
  postTalk(mission, {
    from: 'Lead',
    to: 'room',
    text: `Sitting the team: ${(mission.agents || []).map((t) => t.name).join(', ')}.`,
  });
}

async function runHuddle(mission, deps, hooks = {}) {
  const { executeAgent, setStatus, pushLog, maxTurns = 14 } = hooks;
  if (!mission) return null;
  mission.thread = mission.thread || [];
  if (!mission.thread.length) {
    postTalk(mission, { from: 'Lead', to: 'room', text: `New job: ${mission.goal}` });
    pushLog?.(mission, 'Lead opened the huddle.');
  }
  await ensureTeam(mission, deps, pushLog);
  mission.agentName = (mission.agents || []).map((a) => a.name).filter(Boolean).slice(0, 6).join(' · ') || 'Huddle';
  setStatus?.(mission, 'running', { progress: 8, agentName: mission.agentName });

  for (let turn = 0; turn < maxTurns; turn++) {
    if (mission.status === 'cancelled') return mission;
    setStatus?.(mission, 'running', {
      progress: Math.min(92, 10 + turn * 6),
      agentName: mission.agentName,
    });

    let decision = null;
    try {
      if (!deps.huddleTurn) throw new Error('no huddle');
      decision = await deps.huddleTurn({
        goal: mission.goal,
        thread: mission.thread,
        agents: mission.agents,
      });
    } catch (e) {
      pushLog?.(mission, 'Lead stalled: ' + (e.message || e), 'error');
      break;
    }
    if (!decision) break;

    applySpawn(mission, decision.spawn);
    mission.agentName = (mission.agents || []).map((a) => a.name).filter(Boolean).slice(0, 6).join(' · ') || 'Huddle';

    let from = String(decision.from || 'Lead').slice(0, 24);
    let to = String(decision.to || 'Asuka').slice(0, 24);
    const say = String(decision.say || '').slice(0, 900);
    let action = decision.action && decision.action !== 'none' ? String(decision.action) : null;

    const pending = unfinishedWorkers(mission);
    const wantsDone = !!(decision.done || to === 'Asuka');
    if (wantsDone && pending.length) {
      to = pending[0].name;
      action = pending[0].action || 'research';
      decision.done = false;
      postTalk(mission, { from: 'Lead', to, text: say || `${to}, you're up — search your piece and report back.`, action });
      pushLog?.(mission, `Lead → ${to}: still waiting on ${pending.map((p) => p.name).join(', ')}`);
    } else {
      postTalk(mission, { from, to, text: say || '(nods)', action });
      pushLog?.(mission, `${from} → ${to}: ${(say || '').slice(0, 160)}`);
    }
    setStatus?.(mission, mission.status === 'cancelled' ? 'cancelled' : 'running', { agentName: mission.agentName });

    if (decision.askUser) {
      mission.pendingConfirm = {
        prompt: String(decision.askUser).slice(0, 280),
        action: action || 'confirm',
        agentId: null,
      };
      setStatus?.(mission, 'awaiting_confirm', { summary: mission.pendingConfirm.prompt });
      return mission;
    }

    if ((decision.done || to === 'Asuka') && !unfinishedWorkers(mission).length) {
      const pack = String(decision.share || packFromTeam(mission)).slice(0, 4000);
      mission.faceLine = say || mission.faceLine;
      mission.share = pack;
      setStatus?.(mission, 'done', {
        progress: 100,
        summary: pack.slice(0, 800) || mission.faceLine,
        agentName: mission.agentName,
      });
      pushLog?.(mission, 'Huddle handed the pack to Asuka.', 'ok');
      return mission;
    }

    if (action && action !== 'advise' && typeof executeAgent === 'function' && to !== 'Asuka' && to !== 'room') {
      const worker = upsertAgent(mission, to, {
        action,
        query: String(decision.query || pending[0]?.query || say || mission.goal).slice(0, 1000),
        status: 'running',
      });
      try {
        const outcome = await executeAgent(worker, deps, mission);
        const reply = String(outcome?.result?.text || outcome?.summary || 'Done.').slice(0, 1600);
        postTalk(mission, { from: to, to: from || 'Lead', text: reply, action });
        worker.status = 'done';
        worker.summary = String(outcome?.summary || reply).slice(0, 600);
        worker.result = outcome?.result || null;
        pushLog?.(mission, `${to} → ${from || 'Lead'}: ${reply.slice(0, 160)}`, 'ok');
      } catch (e) {
        const err = e.message || String(e);
        postTalk(mission, { from: to, to: 'Lead', text: 'Could not finish: ' + err, action });
        worker.status = 'failed';
        worker.summary = err.slice(0, 180);
        pushLog?.(mission, `${to} failed: ${err}`, 'error');
      }
      setStatus?.(mission, 'running', {});
    }
  }

  if (mission.status !== 'cancelled' && mission.status !== 'awaiting_confirm') {
    mission.share = packFromTeam(mission);
    mission.faceLine = mission.faceLine || 'They put the pack together — here is what they found.';
    setStatus?.(mission, 'done', { progress: 100, summary: mission.share.slice(0, 800) });
  }
  return mission;
}

module.exports = {
  BOTS,
  huddleSystemPrompt,
  planTeamPrompt,
  formatThread,
  parseTurn,
  postTalk,
  runHuddle,
  planTeamFromGoal,
  packFromTeam,
  rosterLine,
  uid,
};
