// ═══════════════════════════════════════════════════════════════════
// 🔑 AUTH — verifies Cognito (Google login) tokens on each request.
// Turns the app's bearer token into a TRUSTED user id + email, so the
// credit engine and state sync are tied to a real logged-in person.
//
//   const { authRequired, authOptional, userIdOf } = require('./auth');
//   api.post('/ai/chat', authRequired, handler)   // 401 if no valid token
//   api.get('/something', authOptional, handler)   // sets req.user if present
//
// Env needed (public identifiers, safe in .env):
//   COGNITO_USER_POOL_ID   e.g. eu-north-1_WpZxCS0WY
//   COGNITO_CLIENT_ID      e.g. 5jopcf7b68tqe38cehuq6vv92a
//   AWS_REGION             e.g. eu-north-1
// ═══════════════════════════════════════════════════════════════════
const { CognitoJwtVerifier } = require('aws-jwt-verify');
const { OAuth2Client } = require('google-auth-library');
const { verifySession } = require('./auth-session');

const POOL_ID   = process.env.COGNITO_USER_POOL_ID || '';
// accept one or more client IDs (comma-separated) — desktop + web + mobile
const CLIENT_IDS = (process.env.COGNITO_CLIENT_ID || '').split(',').map(s => s.trim()).filter(Boolean);
// Google client IDs accepted from the mobile app's native sign-in (comma-separated)
const GOOGLE_CLIENT_IDS = (process.env.GOOGLE_CLIENT_IDS || '').split(',').map(s => s.trim()).filter(Boolean);
const googleClient = new OAuth2Client();

let verifier = null;
if (POOL_ID && CLIENT_IDS.length) {
  verifier = CognitoJwtVerifier.create({
    userPoolId: POOL_ID,
    clientId: CLIENT_IDS.length === 1 ? CLIENT_IDS[0] : CLIENT_IDS,
    tokenUse: 'id',
  });
  console.log('🔑 Cognito verifier ready for pool', POOL_ID, '· clients:', CLIENT_IDS.length);
} else {
  console.warn('⚠️  COGNITO_USER_POOL_ID / COGNITO_CLIENT_ID not set — auth is in TEST MODE (x-user-id header trusted).');
}
if (GOOGLE_CLIENT_IDS.length) console.log('🔑 Google token verification ready · clients:', GOOGLE_CLIENT_IDS.length);

const IS_PROD = process.env.NODE_ENV === 'production' || process.env.REQUIRE_AUTH === '1' || process.env.REQUIRE_AUTH === 'true';
if (IS_PROD && !verifier && !GOOGLE_CLIENT_IDS.length) {
  console.error('🛑 REQUIRE_AUTH/production set but no Cognito/Google verifiers — refusing to start with open auth');
  process.exit(1);
}

// unify identity across desktop (Cognito) + mobile (Google) by EMAIL.
// Same person, same email → same userId everywhere → same Asuka + data.
function idFromEmail(email) { return 'u_' + Buffer.from(String(email).toLowerCase().trim()).toString('base64url'); }

function extractToken(req) {
  const h = req.headers['authorization'] || '';
  if (h.startsWith('Bearer ')) return h.slice(7).trim();
  return req.headers['x-id-token'] || null;
}

function emailVerified(claim) {
  return claim === true || claim === 'true';
}

// Cognito often omits email_verified on Google/Apple Hosted UI unless you map the
// IdP attribute. Those providers only federate verified emails.
function federatedVerifiedEmail(payload) {
  if (!payload) return false;
  let ids = payload.identities;
  if (typeof ids === 'string') {
    try { ids = JSON.parse(ids); } catch (_) { ids = []; }
  }
  if (!Array.isArray(ids)) ids = ids ? [ids] : [];
  if (ids.some((id) => /^(Google|SignInWithApple|Apple)$/i.test(String((id && (id.providerName || id.providerType)) || '')))) {
    return true;
  }
  return /^(Google|SignInWithApple|Apple)_/i.test(String(payload['cognito:username'] || ''));
}

// try verifying a token as Cognito first, then Google
async function verifyAnyToken(token) {
  const sess = verifySession(token);
  if (sess) return sess;
  // 1. Cognito (desktop / web)
  if (verifier) {
    try {
      const p = await verifier.verify(token);
      return {
        email: p.email || null,
        name: p.name || p['cognito:username'] || null,
        emailVerified: emailVerified(p.email_verified) || federatedVerifiedEmail(p),
        via: 'cognito',
      };
    } catch (e) { if (process.env.AUTH_DEBUG) console.warn('🔑 cognito verify failed:', e.message); }
  }
  // 2. Google native (mobile)
  if (GOOGLE_CLIENT_IDS.length) {
    try {
      const ticket = await googleClient.verifyIdToken({ idToken: token, audience: GOOGLE_CLIENT_IDS });
      const p = ticket.getPayload();
      return {
        email: p.email || null,
        name: p.name || null,
        emailVerified: emailVerified(p.email_verified),
        via: 'google',
      };
    } catch (e) { if (process.env.AUTH_DEBUG) console.warn('🔑 google verify failed:', e.message); }
  }
  return null;
}

// resolve a user object from the request, or null
async function resolveUser(req) {
  // TEST MODE: no verifiers configured → trust x-user-id (dev only; blocked in production above)
  if (!verifier && !GOOGLE_CLIENT_IDS.length) {
    if (IS_PROD) return null;
    const uid = req.headers['x-user-id'];
    return uid ? { userId: uid, email: null, testMode: true } : null;
  }
  const token = extractToken(req);
  if (!token) return null;
  const v = await verifyAnyToken(token);
  if (!v) { if (process.env.AUTH_DEBUG) console.warn('🔑 token not verified by any provider'); return null; }
  if (!v.email) { if (process.env.AUTH_DEBUG) console.warn('🔑 token verified but NO email claim — via', v.via); return null; }
  // Identity is keyed by email — never accept unverified emails (account takeover angle)
  if (!v.emailVerified) {
    if (process.env.AUTH_DEBUG) console.warn('🔑 email_verified !== true — rejecting', v.via, v.email);
    return null;
  }
  return {
    userId: idFromEmail(v.email),                // SAME id on desktop + mobile (keyed by email)
    email: v.email,
    name: v.name,
    via: v.via,
    emailVerified: true,
  };
}

// middleware: hard-require a valid login
async function authRequired(req, res, next) {
  const token = extractToken(req);
  if (token && (verifier || GOOGLE_CLIENT_IDS.length)) {
    const v = await verifyAnyToken(token);
    if (v && v.email && !v.emailVerified) {
      return res.status(403).json({
        error: 'email_unverified',
        message: 'Verify your email, then sign in again.',
      });
    }
  }
  const user = await resolveUser(req);
  if (!user) return res.status(401).json({ error: 'unauthorized', message: 'Please sign in.' });
  req.user = user;
  next();
}

// middleware: attach user if present, but don't block
async function authOptional(req, res, next) {
  req.user = await resolveUser(req);
  next();
}

// helper for non-middleware spots
function userIdOf(req) {
  if (req.user && req.user.userId) return req.user.userId;
  // Never honor client-supplied x-user-id when verifiers exist or in production
  if (IS_PROD || verifier || GOOGLE_CLIENT_IDS.length) return 'anon';
  return req.headers['x-user-id'] || 'anon';
}

module.exports = { authRequired, authOptional, userIdOf, resolveUser };
