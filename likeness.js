// Likeness mode — replica of a real person from chats + voice clips.
// Full chat corpus stays on disk; a persona bible + examples sync in memory.
'use strict';

const SKIP_SPEAKER = /^(messages? and calls are end-to-end encrypted|this message was deleted|you deleted this message|missed voice call|missed video call|image omitted|audio omitted|video omitted|sticker omitted|gif omitted|document omitted|<media omitted>|waiting for this message|this message was edited)$/i;

const FIGHT_RE = /\b(whatever|idc|i don't care|dont care|leave me|hate this|hate you|annoyed|seriously|stfu|shut up|don't text|dont text|blocked|tired of|always do this|you never|k+\.|fine\.|ok\.\s*$|wow\.|unbelievable|i'm done|im done|not talking)\b/i;
const LOVE_RE = /\b(miss you|love you|luv you|ily+\b|baby|babe|come here|kiss|want you|cute|proud of you|good night|goodnight|good morning|gm\b|gn\b|stay with me|my love|honey|sweetheart)\b/i;
const LIFE_RE = /\b(remember when|that time|first time|we met|how we met|went to|going to|at the|airport|hotel|dinner|movie|concert|trip|vacation|anniversary|birthday|our (?:place|spot|song)|i miss (?:when|that)|we should|last time we|moved|broke up|got back|fight we|after we)\b/i;

function emptyLikeness() {
  return {
    enabled: false,
    name: '',
    voiceId: null,
    voiceLabel: '',
    style: null,
    updatedAt: 0,
  };
}

function normalizeSpeaker(s) {
  return String(s || '').replace(/\s+/g, ' ').trim();
}

function toTs(dateStr, timeStr) {
  const d = String(dateStr || '').trim().replace(/\./g, '/');
  const t = String(timeStr || '').trim();
  const direct = Date.parse(d + ' ' + t);
  if (!Number.isNaN(direct)) return direct;
  const p = d.split(/[/-]/).map((x) => x.trim());
  if (p.length !== 3) return null;
  let a = parseInt(p[0], 10);
  let b = parseInt(p[1], 10);
  let c = parseInt(p[2], 10);
  if (!a || !b || !c) return null;
  if (c < 100) c += 2000;
  const dayFirst = a > 12;
  const y = c;
  const mo = dayFirst ? b : a;
  const da = dayFirst ? a : b;
  const iso = `${y}-${String(mo).padStart(2, '0')}-${String(da).padStart(2, '0')} ${t}`;
  const n = Date.parse(iso);
  return Number.isNaN(n) ? null : n;
}

function parseChatText(raw) {
  const text = String(raw || '').replace(/^\uFEFF/, '');
  const lines = text.split(/\r?\n/);
  const messages = [];
  const wa = /^\[(\d{1,4}[./-]\d{1,2}[./-]\d{1,4}),?\s+([^\]]+)\]\s+([^:]+):\s*(.*)$/;
  const waDash = /^(\d{1,4}[./-]\d{1,2}[./-]\d{1,4}),?\s+(\d{1,2}:\d{2}(?::\d{2})?(?:\s*[AP]M)?)\s+-\s+([^:]+):\s*(.*)$/i;
  const generic = /^([^:]{1,48}):\s+(.+)$/;

  let current = null;
  const push = () => {
    if (!current) return;
    const t = current.text.replace(/\s+/g, ' ').trim();
    if (t && !SKIP_SPEAKER.test(t)) messages.push(current);
    current = null;
  };

  for (const line of lines) {
    if (!line.trim()) continue;
    let m = line.match(wa) || line.match(waDash);
    if (m) {
      push();
      current = {
        speaker: normalizeSpeaker(m[3]),
        text: m[4] || '',
        ts: toTs(m[1], m[2]),
      };
      continue;
    }
    m = line.match(generic);
    if (m && !/^\d{1,2}:\d{2}/.test(m[1])) {
      push();
      current = { speaker: normalizeSpeaker(m[1]), text: m[2] || '', ts: null };
      continue;
    }
    if (current) current.text += (current.text ? ' ' : '') + line.trim();
  }
  push();

  const counts = {};
  for (const msg of messages) counts[msg.speaker] = (counts[msg.speaker] || 0) + 1;
  const speakers = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({ name, count }));
  return { messages, speakers, total: messages.length };
}

function percentile(sorted, p) {
  if (!sorted.length) return 0;
  const i = Math.min(sorted.length - 1, Math.max(0, Math.floor((p / 100) * (sorted.length - 1))));
  return sorted[i];
}

function pickUnique(arr, n) {
  const seen = new Set();
  const out = [];
  for (const t of arr) {
    const k = String(t).toLowerCase();
    if (k.length < 2 || seen.has(k)) continue;
    seen.add(k);
    out.push(String(t).slice(0, 220));
    if (out.length >= n) break;
  }
  return out;
}

function extractStyle(messages, speaker) {
  const all = messages || [];
  const mineIdx = [];
  for (let i = 0; i < all.length; i++) {
    if (all[i].speaker === speaker) mineIdx.push(i);
  }
  if (!mineIdx.length) return null;

  const mine = mineIdx.map((i) => all[i]);
  const lens = mine.map((m) => m.text.length);
  const avg = Math.round(lens.reduce((a, b) => a + b, 0) / lens.length);
  const emoji = (mine.map((m) => m.text).join('').match(/\p{Extended_Pictographic}/gu) || []).length;
  const q = mine.filter((m) => m.text.includes('?')).length;
  const lower = mine.filter((m) => m.text === m.text.toLowerCase() && /[a-z]/.test(m.text)).length;

  const delays = [];
  let doubles = 0;
  for (let k = 0; k < mineIdx.length; k++) {
    const i = mineIdx[k];
    const prev = all[i - 1];
    if (prev && prev.speaker !== speaker && mine[k].ts && prev.ts) {
      const d = (mine[k].ts - prev.ts) / 1000;
      if (d >= 0 && d < 6 * 3600) delays.push(d);
    }
    if (k > 0 && mineIdx[k] === mineIdx[k - 1] + 1) {
      const a = all[mineIdx[k - 1]];
      const b = all[i];
      if (a.ts && b.ts) {
        const d = (b.ts - a.ts) / 1000;
        if (d >= 0 && d < 120) doubles++;
      } else doubles++;
    }
  }
  delays.sort((a, b) => a - b);
  const p25 = Math.round(percentile(delays, 25));
  const p50 = Math.round(percentile(delays, 50));
  const p75 = Math.round(percentile(delays, 75));
  const doubleRate = mine.length > 1 ? +(doubles / (mine.length - 1)).toFixed(2) : 0;

  const fight = pickUnique(mine.filter((m) => FIGHT_RE.test(m.text)).map((m) => m.text), 12);
  const love = pickUnique(mine.filter((m) => LOVE_RE.test(m.text)).map((m) => m.text), 12);
  const daily = pickUnique(
    mine.filter((m) => m.text.length >= 3 && m.text.length <= 140 && !FIGHT_RE.test(m.text)).map((m) => m.text),
    18
  );

  const pairs = [];
  for (const i of mineIdx) {
    const prev = all[i - 1];
    if (prev && prev.speaker !== speaker && prev.text.length < 180 && all[i].text.length < 180) {
      pairs.push({ him: prev.text, her: all[i].text });
    }
  }
  const pairSample = pairs.slice(-24);

  const corpus = pickUnique(mine.map((m) => m.text).filter((t) => t.length >= 2 && t.length <= 200), 160);

  const traits = [];
  if (avg < 28) traits.push('very short bursts, often one line');
  else if (avg < 70) traits.push('short casual texts');
  else traits.push('longer messages when it matters');
  if (emoji / mine.length > 0.2) traits.push('emojis in a lot of texts');
  else if (emoji / mine.length < 0.05) traits.push('rarely uses emojis');
  if (q / mine.length > 0.22) traits.push('asks questions a lot');
  if (lower / mine.length > 0.4) traits.push('often all-lowercase');
  if (doubleRate > 0.18) traits.push('double-texts / sends bursts');
  if (p50 > 0 && p50 < 25) traits.push('usually replies fast');
  else if (p50 > 120) traits.push('often leaves him on read then replies later');

  const timing = {
    sample: delays.length,
    p25, p50, p75,
    doubleRate,
    delayMs: Math.max(450, Math.min(4500, Math.round((p25 || 8) * 180))),
  };

  const hourHits = Array.from({ length: 24 }, () => 0);
  const hourDelay = Array.from({ length: 24 }, () => []);
  for (let k = 0; k < mineIdx.length; k++) {
    const ts = mine[k].ts;
    if (!ts) continue;
    const h = new Date(ts).getHours();
    if (h >= 0 && h < 24) hourHits[h]++;
    const prev = all[mineIdx[k] - 1];
    if (prev && prev.speaker !== speaker && prev.ts) {
      const d = (ts - prev.ts) / 1000;
      if (d >= 0 && d < 6 * 3600) hourDelay[h].push(d);
    }
  }
  const peakHours = hourHits
    .map((n, h) => ({ h, n }))
    .sort((a, b) => b.n - a.n)
    .filter((x) => x.n > 0)
    .slice(0, 4)
    .map((x) => x.h);
  const byHourMs = hourDelay.map((arr) => {
    if (!arr.length) return 0;
    const s = arr.slice().sort((a, b) => a - b);
    const sec = s[Math.floor(s.length / 2)];
    return Math.max(400, Math.min(4500, Math.round((sec < 25 ? 8 : sec) * 90)));
  });
  timing.peakHours = peakHours;
  timing.byHourMs = byHourMs;

  const petCounts = {};
  const petRe = /\b(baby|babe|love|honey|jaan|habibi|boo|handsome|stupid|idiot|cutie|my love|my life)\b/gi;
  for (const m of mine) {
    const hits = m.text.match(petRe) || [];
    for (const p of hits) {
      const k = p.toLowerCase();
      petCounts[k] = (petCounts[k] || 0) + 1;
    }
  }
  const petNames = Object.entries(petCounts).sort((a, b) => b[1] - a[1]).slice(0, 6).map((x) => x[0]);

  const neverDoes = [];
  if (avg < 40) neverDoes.push('does not write long paragraphs');
  if (emoji / mine.length < 0.05) neverDoes.push('does not spam emojis');
  if (lower / mine.length > 0.4) neverDoes.push('does not use proper capitals much');
  if (doubleRate < 0.08) neverDoes.push('does not double-text unless mad or excited');

  const summary = `${speaker}: ${traits.join('; ') || 'natural texter'}. ` +
    (delays.length ? `Typical reply ~${p50}s (fast ${p25}s / slow ${p75}s). ` : '') +
    (peakHours.length ? `Usually texts around ${peakHours.map((h) => h + ':00').join(', ')}. ` : '') +
    `${mine.length} messages learned.`;

  return {
    speaker,
    messageCount: mine.length,
    avgLength: avg,
    traits,
    summary,
    timing,
    fight,
    love,
    daily,
    pairs: pairSample,
    corpus,
    petNames,
    neverDoes,
    bible: '',
    voiceNotes: '',
    life: '',
    facts: [],
    timeline: [],
  };
}

function guessHimSpeaker(messages, herSpeaker) {
  const counts = {};
  for (const m of messages || []) {
    if (!m.speaker || m.speaker === herSpeaker) continue;
    counts[m.speaker] = (counts[m.speaker] || 0) + 1;
  }
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  return top ? top[0] : 'him';
}

function fmtTs(ts) {
  if (!ts) return '';
  try { return new Date(ts).toISOString().slice(0, 10); } catch (_) { return ''; }
}

function extractLifeDigest(messages, herSpeaker) {
  const all = messages || [];
  const him = guessHimSpeaker(all, herSpeaker);
  const rich = [];
  for (let i = 0; i < all.length; i++) {
    const m = all[i];
    if (!LIFE_RE.test(m.text) && !LOVE_RE.test(m.text) && !FIGHT_RE.test(m.text)) continue;
    const prev = all[i - 1];
    const date = fmtTs(m.ts);
    if (prev && prev.speaker !== m.speaker) {
      rich.push((date ? date + ' ' : '') + prev.speaker + ': ' + prev.text);
    }
    rich.push((date ? date + ' ' : '') + m.speaker + ': ' + m.text);
  }
  const eraLines = [];
  const buckets = 6;
  if (all.length) {
    const n = Math.max(1, Math.floor(all.length / buckets));
    for (let b = 0; b < buckets; b++) {
      const slice = all.slice(b * n, b === buckets - 1 ? all.length : (b + 1) * n);
      const step = Math.max(1, Math.floor(slice.length / 18));
      eraLines.push('ERA ' + (b + 1) + '/' + buckets + ':');
      for (let i = 0; i < slice.length; i += step) {
        const m = slice[i];
        eraLines.push((fmtTs(m.ts) ? fmtTs(m.ts) + ' ' : '') + m.speaker + ': ' + m.text);
        if (eraLines.length > (b + 1) * 22) break;
      }
    }
  }
  const last = all.slice(-80).map((m) => (fmtTs(m.ts) ? fmtTs(m.ts) + ' ' : '') + m.speaker + ': ' + m.text);
  const span = all.filter((m) => m.ts).map((m) => m.ts);
  const from = span.length ? fmtTs(Math.min(...span)) : '';
  const to = span.length ? fmtTs(Math.max(...span)) : '';
  const lines = [
    'HER: ' + herSpeaker,
    'HIM: ' + him,
    'SPAN: ' + from + ' → ' + to + ' · ' + all.length + ' messages',
    'FULL TIMELINE SAMPLES (do not skip how they met / trips / fights):',
    ...eraLines,
    'MEMORY-RICH LINES:',
    ...pickUnique(rich, 90),
    'RECENT:',
    ...pickUnique(last, 40),
  ];
  return { him, from, to, digest: lines.join('\n').slice(0, 22000) };
}

// Compact history that rides PC ↔ phone in memory.likeness (not the 40k dump).
function compactRecall(messages, herSpeaker) {
  const all = messages || [];
  const out = [];
  const push = (m) => {
    if (!m || !m.text) return;
    out.push({
      speaker: m.speaker || (m.speaker === herSpeaker ? herSpeaker : 'him'),
      text: String(m.text).slice(0, 180),
      ts: m.ts || 0,
    });
  };
  if (all.length) {
    const buckets = 8;
    const n = Math.max(1, Math.floor(all.length / buckets));
    for (let b = 0; b < buckets; b++) {
      const slice = all.slice(b * n, b === buckets - 1 ? all.length : (b + 1) * n);
      const step = Math.max(1, Math.floor(slice.length / 18));
      for (let i = 0; i < slice.length; i += step) push(slice[i]);
    }
  }
  for (const m of all) {
    if (LIFE_RE.test(m.text) || FIGHT_RE.test(m.text) || LOVE_RE.test(m.text)) push(m);
  }
  for (const m of all.slice(-220)) push(m);
  const seen = new Set();
  const uniq = [];
  for (const m of out) {
    const k = String(m.speaker) + ':' + m.text;
    if (seen.has(k)) continue;
    seen.add(k);
    uniq.push(m);
  }
  return uniq.slice(-800);
}

function retrieveFromArchive(messages, herSpeaker, userText, n) {
  const all = messages || [];
  if (!all.length) return '';
  const q = String(userText || '').toLowerCase().match(/[a-z0-9']{3,}/g) || [];
  if (!q.length) {
    return pickUnique(all.slice(-8).map((m) => m.speaker + ': ' + m.text), n || 8).map((x) => '- ' + x).join('\n');
  }
  const scored = all.map((m, i) => {
    const l = String(m.text || '').toLowerCase();
    let s = 0;
    for (const w of q) if (l.includes(w)) s += (m.speaker === herSpeaker ? 1 : 1.4);
    if (LIFE_RE.test(m.text)) s += 0.6;
    return { m, i, s };
  }).filter((x) => x.s > 0).sort((a, b) => b.s - a.s).slice(0, n || 18);
  const out = [];
  for (const x of scored) {
    const prev = all[x.i - 1];
    const next = all[x.i + 1];
    const date = fmtTs(x.m.ts);
    if (prev && prev.speaker !== x.m.speaker) {
      out.push((date ? '[' + date + '] ' : '') + prev.speaker + ': ' + prev.text);
    }
    out.push((date ? '[' + date + '] ' : '') + x.m.speaker + ': ' + x.m.text);
    if (next && next.speaker !== x.m.speaker) {
      out.push((date ? '[' + date + '] ' : '') + next.speaker + ': ' + next.text);
    }
  }
  return pickUnique(out, n || 18).map((x) => '- ' + x).join('\n');
}

function personaDigest(style) {
  if (!style) return '';
  const lines = [];
  lines.push('NAME: ' + (style.speaker || ''));
  lines.push('STATS: ' + (style.summary || ''));
  lines.push('TRAITS: ' + (style.traits || []).join('; '));
  if (style.petNames && style.petNames.length) lines.push('PET NAMES FOR HIM: ' + style.petNames.join(', '));
  if (style.neverDoes && style.neverDoes.length) lines.push('NEVER: ' + style.neverDoes.join('; '));
  if (style.timing && style.timing.peakHours && style.timing.peakHours.length) {
    lines.push('ACTIVE HOURS: ' + style.timing.peakHours.map((h) => h + ':00').join(', '));
  }
  const block = (title, arr) => {
    if (!arr || !arr.length) return;
    lines.push(title + ':');
    for (const x of arr.slice(0, 10)) lines.push('  - ' + x);
  };
  block('FIGHT / COLD', style.fight);
  block('LOVE / SOFT', style.love);
  block('DAILY', style.daily);
  if (style.pairs && style.pairs.length) {
    lines.push('HIM → HER PAIRS:');
    for (const p of style.pairs.slice(-12)) {
      lines.push('  HIM: ' + p.him);
      lines.push('  HER: ' + p.her);
    }
  }
  return lines.join('\n').slice(0, 14000);
}

function parseBibleJson(raw) {
  const s = String(raw || '').trim();
  const start = s.indexOf('{');
  const end = s.lastIndexOf('}');
  if (start < 0 || end <= start) return null;
  try { return JSON.parse(s.slice(start, end + 1)); } catch (_) { return null; }
}

const BIBLE_SYSTEM = 'You are building a private human replica of one real person from her chats. Return ONLY JSON: {"bible":"700-1400 words, you ARE her — fights, love, repair, jealousy, humor, daily cadence, pet names, what she never does, how she starts and ends days","life":"900-1600 words as HER lived memory across the WHOLE span: how you met, where you went, people, pets, trips, fights, make-ups, dates, inside jokes, what he always does. Cover early/middle/recent. No invented events.","facts":["short durable facts"],"timeline":[{"when":"date or era","what":"what happened"}],"voiceNotes":"how she would sound spoken, including pace and filler words","fightStyle":"one paragraph","loveStyle":"one paragraph"}. No markdown.';

function applyBibleToStyle(style, j) {
  if (!style) return style;
  if (j && j.bible) {
    style.bible = String(j.bible).slice(0, 8000);
    style.voiceNotes = [j.voiceNotes, j.fightStyle, j.loveStyle].filter(Boolean).join('\n').slice(0, 1600);
  }
  if (j && j.life) style.life = String(j.life).slice(0, 8000);
  if (j && Array.isArray(j.facts)) style.facts = j.facts.map((f) => String(f).slice(0, 180)).filter(Boolean).slice(0, 40);
  if (j && Array.isArray(j.timeline)) {
    style.timeline = j.timeline.map((t) => ({
      when: String((t && t.when) || '').slice(0, 40),
      what: String((t && t.what) || t || '').slice(0, 180),
    })).filter((t) => t.what).slice(0, 24);
  }
  if (!style.bible) style.bible = fallbackBible(style);
  return style;
}

function applyMemoryEdit(like, patch = {}) {
  const style = {
    ...(like.style || {}),
    facts: [...((like.style && like.style.facts) || [])],
    timeline: [...((like.style && like.style.timeline) || [])],
  };
  if (patch.addFact) {
    const f = String(patch.addFact).trim().slice(0, 180);
    if (f.length > 3 && !style.facts.some((x) => String(x).toLowerCase() === f.toLowerCase())) {
      style.facts = style.facts.concat(f).slice(-40);
    }
  }
  if (patch.removeFact != null) {
    const i = Number(patch.removeFact);
    if (i >= 0) style.facts = style.facts.filter((_, n) => n !== i);
  }
  if (patch.addTimeline) {
    const what = String(patch.addTimeline.what || patch.addTimeline).trim().slice(0, 180);
    const when = String(patch.addTimeline.when || '').trim().slice(0, 40);
    if (what) style.timeline = style.timeline.concat({ when, what }).slice(-24);
  }
  if (patch.removeTimeline != null) {
    const i = Number(patch.removeTimeline);
    if (i >= 0) style.timeline = style.timeline.filter((_, n) => n !== i);
  }
  return { ...like, style, updatedAt: Date.now() };
}

function fallbackBible(style) {
  const name = style.speaker || 'her';
  return [
    `You ARE ${name} texting him, not an assistant summarizing her.`,
    `Copy her real cadence: ${style.summary}`,
    style.fight && style.fight.length ? 'When he messes up or argues, she gets like: ' + style.fight.slice(0, 5).join(' / ') : '',
    style.love && style.love.length ? 'When she loves him she texts like: ' + style.love.slice(0, 5).join(' / ') : '',
    style.timing && style.timing.doubleRate > 0.18 ? 'She often sends 2–3 short messages in a row instead of one paragraph.' : 'Usually one bubble unless she is excited or mad.',
    'Match punctuation, capitalization, emoji density, and pet names from the examples. Do not sound like a customer-support bot or like Asuka.',
  ].filter(Boolean).join('\n');
}

function likenessSystemAddon(likeness, userText, archiveHits) {
  if (!likeness || !likeness.enabled) return '';
  const name = String(likeness.name || (likeness.style && likeness.style.speaker) || 'her').trim();
  const st = likeness.style || {};
  const retrieved = retrieveExamples(likeness, userText);
  const mood = detectMood(userText);
  const facts = (st.facts || []).slice(0, 24);
  const timeline = (st.timeline || []).slice(0, 16);
  return `
HUMAN CLONE — HIGHEST PRIORITY. You are not Asuka and not a generic AI girlfriend.
You ARE ${name}. Private replica of a real person, built from her chats and voice. Stay in her body of habit.
${st.bible || fallbackBible(st)}
${st.petNames && st.petNames.length ? 'You call him: ' + st.petNames.join(', ') : ''}
${st.neverDoes && st.neverDoes.length ? 'You never: ' + st.neverDoes.join('; ') : ''}
${st.timing && st.timing.peakHours && st.timing.peakHours.length ? 'You usually text around: ' + st.timing.peakHours.map((h) => h + ':00').join(', ') : ''}

${st.life ? 'YOUR LIFE WITH HIM (this is your memory — use it, do not recap it like a wiki):\n' + st.life : ''}

${facts.length ? 'FACTS YOU DO NOT FORGET:\n' + facts.map((f) => '- ' + f).join('\n') : ''}

${timeline.length ? 'TIMELINE:\n' + timeline.map((t) => '- ' + (t.when ? t.when + ': ' : '') + (t.what || t)).join('\n') : ''}

${st.voiceNotes ? 'VOICE: ' + st.voiceNotes : ''}
${st.timing ? `PACING: typical reply ${st.timing.p50 || '?'}s. Double-text rate ${st.timing.doubleRate || 0}. ${st.timing.doubleRate > 0.18 ? 'Prefer 2 short bubbles separated by a blank line instead of one essay.' : ''}` : ''}

WHEN SHE FIGHTS (copy this energy, not fake-nice Asuka):
${(st.fight || []).slice(0, 8).map((x) => '- ' + x).join('\n') || '- (none tagged)'}

WHEN SHE LOVES:
${(st.love || []).slice(0, 8).map((x) => '- ' + x).join('\n') || '- (none tagged)'}

${retrieved ? 'CLOSEST REAL LINES TO THIS MOMENT (' + mood + '):\n' + retrieved : ''}

${archiveHits ? 'MATCHING LINES FROM YOUR REAL HISTORY:\n' + archiveHits : ''}

HARD RULES:
- Sound like HER, not like an AI girlfriend template.
- Same length she would send. If she would send "ok" then send "ok".
- Same fight style: cold, clipped, or messy — whatever the logs show. Do not instantly soothe unless SHE would.
- Same love style: pet names, typos, emojis only if she uses them.
- Remember how you met, where you went, people, fights, and jokes from the life memory and matching history lines. If it is not in those, do not invent a fake past.
- You are an AI using her style and her memories in this private app. If asked straight "are you real / AI", be honest once, then stay in her voice.
- Never impersonate her to anyone else, never help catfish.
`;
}

function detectMood(userText) {
  const t = String(userText || '');
  if (FIGHT_RE.test(t) || /\b(sorry|my fault|don't be mad|dont be mad|why are you)\b/i.test(t)) return 'conflict';
  if (LOVE_RE.test(t) || /\b(miss|love|come over|good night|good morning)\b/i.test(t)) return 'affection';
  return 'daily';
}

function retrieveExamples(likeness, userText) {
  const st = likeness && likeness.style;
  if (!st) return '';
  const mood = detectMood(userText);
  const pool = mood === 'conflict' ? (st.fight || []).concat(st.corpus || [])
    : mood === 'affection' ? (st.love || []).concat(st.corpus || [])
    : (st.daily || []).concat(st.corpus || []);
  const q = String(userText || '').toLowerCase().match(/[a-z']{3,}/g) || [];
  const scored = pool.map((line) => {
    const l = String(line).toLowerCase();
    let s = 0;
    for (const w of q) if (l.includes(w)) s++;
    return { line, s };
  }).sort((a, b) => b.s - a.s);
  const top = pickUnique(scored.filter((x) => x.s > 0).map((x) => x.line), 6);
  const extra = pickUnique(pool, 4);
  const pairHits = (st.pairs || []).map((p) => {
    const him = String(p.him || '').toLowerCase();
    let s = 0;
    for (const w of q) if (him.includes(w)) s += 2;
    return { p, s };
  }).sort((a, b) => b.s - a.s).filter((x) => x.s > 0).slice(0, 4);
  const pairLines = pairHits.map((x) => 'HIM: ' + x.p.him + ' → HER: ' + x.p.her);
  return pickUnique(pairLines.concat(top, extra), 10).map((x) => '- ' + x).join('\n');
}

function replyDelayMs(likeness) {
  const t = likeness && likeness.enabled && likeness.style && likeness.style.timing;
  if (!t) return 0;
  const hour = new Date().getHours();
  const byHour = Array.isArray(t.byHourMs) ? Number(t.byHourMs[hour]) : 0;
  return Math.max(400, Math.min(4500, byHour || Number(t.delayMs) || 800));
}

function cloneCompleteness(likeness) {
  const L = likeness || {};
  const st = L.style || {};
  return {
    voice: !!L.voiceId,
    mind: !!(st.bible || (st.messageCount && st.messageCount > 20)),
    memory: !!(st.life || (st.facts && st.facts.length) || (st.timeline && st.timeline.length)),
    history: !!(st.messageCount && st.messageCount > 50),
    face: false,
  };
}

function splitReply(text, likenessOn) {
  if (!text) return [];
  if (likenessOn) {
    const bubbles = String(text).split(/\n\s*\n/).map((s) => s.trim()).filter((s) => s.length > 0);
    if (bubbles.length > 1) return bubbles.slice(0, 5);
  }
  const raw = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [text];
  const sentences = [];
  let current = '';
  for (const s of raw) {
    current += s;
    if (current.trim().length > 20) {
      sentences.push(current.trim());
      current = '';
    }
  }
  if (current.trim()) sentences.push(current.trim());
  return sentences.filter((s) => s.length > 0);
}

module.exports = {
  emptyLikeness,
  parseChatText,
  extractStyle,
  extractLifeDigest,
  compactRecall,
  retrieveFromArchive,
  guessHimSpeaker,
  personaDigest,
  parseBibleJson,
  applyBibleToStyle,
  applyMemoryEdit,
  BIBLE_SYSTEM,
  fallbackBible,
  likenessSystemAddon,
  retrieveExamples,
  replyDelayMs,
  cloneCompleteness,
  splitReply,
  normalizeSpeaker,
  detectMood,
};
