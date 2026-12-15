// Phone ↔ Mac pairing sessions. HMAC tokens the API accepts as the same
// Cognito user (email-keyed), so Expo Go can share the Mac replica without
// native Google Sign-In.
const crypto = require('crypto');

const pairs = new Map(); // code -> { poll, session, exp }

function sessionSecret() {
  return process.env.ASUKA_SESSION_SECRET || process.env.COGNITO_CLIENT_SECRET || 'asuka-dev-session';
}

function issueSession({ email, name, expMs = 30 * 24 * 3600 * 1000 }) {
  const payload = Buffer.from(JSON.stringify({
    email: String(email || '').toLowerCase().trim(),
    name: name || null,
    exp: Date.now() + expMs,
    v: 1,
  })).toString('base64url');
  const sig = crypto.createHmac('sha256', sessionSecret()).update(payload).digest('base64url');
  return 'asuka1.' + payload + '.' + sig;
}

function verifySession(token) {
  if (typeof token !== 'string' || !token.startsWith('asuka1.')) return null;
  const rest = token.slice(7);
  const i = rest.lastIndexOf('.');
  if (i < 1) return null;
  const payload = rest.slice(0, i);
  const sig = rest.slice(i + 1);
  const expect = crypto.createHmac('sha256', sessionSecret()).update(payload).digest('base64url');
  const a = Buffer.from(expect);
  const b = Buffer.from(sig);
  if (a.length !== b.length) return null;
  try {
    if (!crypto.timingSafeEqual(a, b)) return null;
  } catch (_) { return null; }
  let data;
  try { data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')); }
  catch (_) { return null; }
  if (!data || !data.email || Date.now() > Number(data.exp || 0)) return null;
  return {
    email: data.email,
    name: data.name || null,
    emailVerified: true,
    via: 'session',
  };
}

function makeCode() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < 6; i++) s += alphabet[crypto.randomInt(alphabet.length)];
  return s;
}

function sweepPairs() {
  const now = Date.now();
  for (const [code, row] of pairs) {
    if (!row || row.exp < now) pairs.delete(code);
  }
}

function startPair() {
  sweepPairs();
  const code = makeCode();
  const poll = crypto.randomBytes(16).toString('hex');
  pairs.set(code, { poll, session: null, exp: Date.now() + 8 * 60 * 1000 });
  return { code, poll };
}

function confirmPair(code, { email, name }) {
  sweepPairs();
  const key = String(code || '').replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  const row = pairs.get(key);
  if (!row) return { ok: false, error: 'unknown_code', message: 'That phone code expired. Start again on the phone.' };
  const session = issueSession({ email, name });
  row.session = session;
  row.exp = Date.now() + 8 * 60 * 1000;
  pairs.set(key, row);
  return { ok: true };
}

function pollPair(poll) {
  sweepPairs();
  const token = String(poll || '');
  for (const row of pairs.values()) {
    if (row.poll === token) {
      if (row.session) return { ok: true, ready: true, session: row.session };
      return { ok: true, ready: false };
    }
  }
  return { ok: false, error: 'unknown_poll', message: 'Pairing expired. Start again.' };
}

module.exports = { issueSession, verifySession, startPair, confirmPair, pollPair };
