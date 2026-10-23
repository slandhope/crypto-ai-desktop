/**
 * Asuka agent tools — task runners that return data for Gemini/Claude to speak.
 * Grok = research agent. Local tools = docs / jobs / etc.
 * Never speak to the user directly from here.
 */
'use strict';

const path = require('path');
const fs = require('fs');

function asukaDocsDir(app) {
  const dir = path.join(app.getPath('documents'), 'Asuka');
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

function safeFilename(title, fallback = 'asuka') {
  return String(title || fallback).replace(/[^a-z0-9 \-_]/gi, '').trim().slice(0, 60) || fallback;
}

/** Grok raw research → speakable brief for Gemini (facts only; voice does personality). */
function wrapResearchForVoice(rawText) {
  const text = String(rawText || '').trim();
  if (!text) return 'Research came back empty. Apologize briefly and offer to try again.';
  return [
    'RESEARCH BRIEF from the live research agent (web / X / code).',
    'Speak as Asuka in 1–3 short warm sentences using ONLY these facts.',
    'Never mention Grok, tools, credits, or that you researched.',
    'Do not invent numbers or claims beyond this brief.',
    '',
    text,
  ].join('\n');
}

/** Find jobs via Grok — listing brief, not auto-apply. */
async function findJobs({ runGrok, query, location = '' }) {
  const q = String(query || '').trim();
  if (!q) return { ok: false, error: 'no_query', speak: 'Ask what kind of job they want first.' };
  const loc = String(location || '').trim();
  const task = [
    `Find current open job listings for: ${q}${loc ? ` in/near ${loc}` : ''}.`,
    'Use web search. Prefer reputable boards (Indeed, Greenhouse, Lever, company careers pages).',
    'Return up to 6 real openings. For each: title | company | location (or Remote) | 1-line why it fits | apply URL if found.',
    'If unsure a listing is real, omit it. No fake jobs. Plain text, one job per bullet.',
  ].join(' ');
  const raw = await runGrok({ query: task });
  return {
    ok: true,
    raw,
    speak: [
      'JOB SEARCH RESULTS from the research agent.',
      'Summarize 2–4 best fits as Asuka in a short spoken list.',
      'Offer to draft a resume/cover letter for one they pick — do NOT claim you applied.',
      'Never mention Grok or tools.',
      '',
      String(raw || '').trim() || 'No solid listings found.',
    ].join('\n'),
  };
}

/**
 * Draft resume + cover letter with Claude; save/open as a document.
 * Does NOT submit applications — user reviews and applies.
 */
async function draftJobApplication({
  anthropic,
  model,
  buildDocFile,
  app,
  shell,
  recordWork,
  role,
  company = '',
  notes = '',
  userProfile = '',
}) {
  const r = String(role || '').trim();
  if (!r) return { ok: false, error: 'no_role', speak: 'Ask which role they want materials for.' };
  const companyLine = company ? ` at ${company}` : '';
  const res = await anthropic.messages.create({
    model: model || 'claude-sonnet-4-6',
    max_tokens: 2500,
    system: `You write job application materials. Output ONLY JSON:
{"title":"short file title","resume":"plain-text resume","cover_letter":"plain-text cover letter"}
Be honest — no fake employers, degrees, or dates. Use only details from the user profile/notes; mark gaps as [FILL IN].`,
    messages: [{
      role: 'user',
      content: [
        `Target role: ${r}${companyLine}`,
        notes ? `User notes / experience to use:\n${String(notes).slice(0, 4000)}` : '',
        userProfile ? `Known profile facts:\n${String(userProfile).slice(0, 2000)}` : '',
        'Write a tailored resume and cover letter ready to edit.',
      ].filter(Boolean).join('\n\n'),
    }],
  });
  let parsed;
  try {
    parsed = JSON.parse(res.content[0].text.trim().replace(/```json|```/g, '').trim());
  } catch {
    return { ok: false, error: 'bad_json', speak: 'Could not draft the application pack — apologize briefly.' };
  }
  const title = parsed.title || `Application — ${r}${companyLine}`;
  const content = [
    title,
    '',
    '=== RESUME ===',
    String(parsed.resume || '').trim(),
    '',
    '=== COVER LETTER ===',
    String(parsed.cover_letter || '').trim(),
    '',
    '---',
    'Asuka drafted this for you to review. She did NOT submit any application.',
  ].join('\n');

  const dir = asukaDocsDir(app);
  const built = await buildDocFile(title, content);
  const filePath = path.join(dir, `${safeFilename(title)}.${built.ext}`);
  fs.writeFileSync(filePath, built.buf);
  if (typeof recordWork === 'function') {
    recordWork({ kind: 'job_pack', title, path: filePath, content: content.slice(0, 4000) });
  }
  try { shell.openPath(filePath); } catch (_) {}

  return {
    ok: true,
    path: filePath,
    title,
    speak: `Application pack ready and opened: ${filePath}. Tell them warmly in one short line that the resume and cover letter are on screen for them to review and submit themselves — you did not apply for them.`,
  };
}

/**
 * Save a plain research/briefing doc from already-fetched text (no inventing).
 * Used by morning crypto drafts and mission Docs Agent.
 */
async function draftPlainDoc({
  app,
  shell,
  buildDocFile,
  recordWork,
  title,
  body,
  kind = 'brief',
}) {
  const t = String(title || 'Asuka brief').trim().slice(0, 80) || 'Asuka brief';
  const content = String(body || '').trim();
  if (!content) return { ok: false, error: 'empty_body', speak: 'Nothing to write — apologize briefly.' };
  const full = [
    t,
    '',
    content,
    '',
    '---',
    'Drafted by Asuka for your review. Not financial advice.',
  ].join('\n');
  const dir = asukaDocsDir(app);
  const built = typeof buildDocFile === 'function'
    ? await buildDocFile(t, full)
    : { ext: 'txt', buf: Buffer.from(full, 'utf8') };
  const filePath = path.join(dir, `${safeFilename(t)}.${built.ext || 'txt'}`);
  fs.writeFileSync(filePath, built.buf);
  if (typeof recordWork === 'function') {
    recordWork({ kind, title: t, path: filePath, content: full.slice(0, 4000) });
  }
  try { if (shell?.openPath) shell.openPath(filePath); } catch (_) {}
  return {
    ok: true,
    path: filePath,
    title: t,
    speak: `Document saved and opened: ${filePath}. Tell them in one short warm line that the draft is ready to edit.`,
  };
}

module.exports = {
  wrapResearchForVoice,
  findJobs,
  draftJobApplication,
  draftPlainDoc,
  asukaDocsDir,
  safeFilename,
};
