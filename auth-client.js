// ═══════════════════════════════════════════════════════════════════
// 🔑 DESKTOP AUTH CLIENT — Google sign-in via Cognito Hosted UI.
// Flow: open Cognito login in a window → user picks Google → Cognito
// redirects to a tiny loopback server we spin up → we exchange the
// code for tokens → store them → refresh when they expire.
//
// Wire in main.js:
//   const asukaAuth = require('./auth-client');
//   asukaAuth.init({ app, BrowserWindow, shell });
//   ipcMain.handle('auth-google-login', () => asukaAuth.login());
//   asukaAuth.getIdToken()   → current valid id token (auto-refreshes)
//   asukaAuth.getUser()      → { sub, email, name } | null
//   asukaAuth.logout()
//
// CONFIG — fill these with your Cognito values (public, safe):
// ═══════════════════════════════════════════════════════════════════
const http = require('http');
const https = require('https');
const dns = require('dns');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const os = require('os');

try { dns.setDefaultResultOrder('ipv4first'); } catch (_) {}

const COGNITO_DOMAIN = 'eu-north-1wpzxcs0wy.auth.eu-north-1.amazoncognito.com';
const CLIENT_ID      = '2qfspmdalv01gd3gjvmj0c5gfl';
const LOOPBACK_PORT  = 53682;                          // must be in Cognito callback URLs
const REDIRECT_URI   = `http://localhost:${LOOPBACK_PORT}/callback`;
const SCOPES         = 'openid email profile';

const TOKEN_FILE = path.join(os.homedir(), '.asuka-auth.json');
let _secretStore = null;
try { _secretStore = require('./secret-store'); } catch (_) {}

let _ctx = null;   // { app, BrowserWindow, shell }
let _tokens = null; // { id_token, access_token, refresh_token, expires_at, user }

function init(ctx) { _ctx = ctx; _load(); }

function _load() {
  try {
    if (_secretStore) {
      const sealed = _secretStore.loadAuthTokens();
      if (sealed) { _tokens = sealed; return; }
    }
  } catch (_) {}
  try {
    _tokens = JSON.parse(fs.readFileSync(TOKEN_FILE, 'utf8'));
    // migrate plaintext → safeStorage
    if (_tokens && _secretStore) {
      _secretStore.saveAuthTokens(_tokens);
      try { fs.unlinkSync(TOKEN_FILE); } catch (_) {}
    }
  } catch (e) { _tokens = null; }
}
function _save() {
  try {
    if (_secretStore && _secretStore.encryptionAvailable()) {
      _secretStore.saveAuthTokens(_tokens);
      try { fs.unlinkSync(TOKEN_FILE); } catch (_) {}
      return;
    }
  } catch (_) {}
  try { fs.writeFileSync(TOKEN_FILE, JSON.stringify(_tokens), { mode: 0o600 }); } catch (e) {}
}
function _clear() {
  try { if (_secretStore) _secretStore.clearAuthTokens(); } catch (_) {}
  try { fs.unlinkSync(TOKEN_FILE); } catch (e) {}
  _tokens = null;
}

// PKCE — protects the code exchange on public clients
function _pkce() {
  const verifier = crypto.randomBytes(32).toString('base64url');
  const challenge = crypto.createHash('sha256').update(verifier).digest('base64url');
  return { verifier, challenge };
}

function _decodeJwt(token) {
  try { return JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString('utf8')); }
  catch (e) { return {}; }
}

function _escapeHtml(s) {
  return String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function _errText(e) {
  if (!e) return 'unknown error';
  if (typeof e === 'string') return e;
  return e.message || e.error_description || e.error || String(e);
}

function _tokenOnce(params, family) {
  return new Promise((resolve, reject) => {
    const body = new URLSearchParams(params).toString();
    const headers = {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Content-Length': Buffer.byteLength(body),
      Accept: 'application/json',
    };
    const secret = process.env.COGNITO_CLIENT_SECRET || '';
    if (secret) {
      headers.Authorization = 'Basic ' + Buffer.from(CLIENT_ID + ':' + secret).toString('base64');
    }
    const req = https.request({
      method: 'POST',
      hostname: COGNITO_DOMAIN,
      path: '/oauth2/token',
      headers,
      family,
      timeout: 12000,
    }, (res) => {
      let data = '';
      res.on('data', (c) => data += c);
      res.on('end', () => {
        const raw = (data || '').trim();
        let j = {};
        try { j = raw ? JSON.parse(raw) : {}; }
        catch (e) {
          console.error('🔑 Token endpoint HTTP', res.statusCode, 'raw:', raw.slice(0, 240));
          return reject(new Error('Cognito token HTTP ' + res.statusCode + ': ' + raw.slice(0, 160)));
        }
        if (res.statusCode >= 400 || j.error) {
          console.error('🔑 Token exchange rejected:', res.statusCode, j);
          return reject(new Error((j.error || 'token_failed') + ': ' + (j.error_description || ('HTTP ' + res.statusCode))));
        }
        if (!j.id_token) {
          console.error('🔑 Token response missing id_token:', Object.keys(j));
          return reject(new Error('Cognito returned no id_token — enable openid email profile on the app client'));
        }
        resolve(j);
      });
    });
    req.setTimeout(12000, () => {
      req.destroy();
      reject(new Error('Cognito token request timed out (IPv' + family + ')'));
    });
    req.on('error', (e) => reject(new Error('Cognito token request failed: ' + _errText(e))));
    req.write(body); req.end();
  });
}

// POST to Cognito /oauth2/token. Prefer IPv4 — Cognito AAAA records hang on some Macs.
async function _tokenRequest(params) {
  try {
    return await _tokenOnce(params, 4);
  } catch (e) {
    const msg = _errText(e);
    const retryable = /timed out|EHOSTUNREACH|ENETUNREACH|ECONNRESET|ECONNREFUSED|ENOTFOUND/i.test(msg);
    if (!retryable) throw e;
    console.warn('🔑 IPv4 token request failed, retrying IPv6:', msg);
    return _tokenOnce(params, 6);
  }
}

function _storeTokens(t) {
  const user = _decodeJwt(t.id_token);
  _tokens = {
    id_token: t.id_token,
    access_token: t.access_token,
    refresh_token: t.refresh_token || (_tokens && _tokens.refresh_token),
    expires_at: Date.now() + (t.expires_in || 3600) * 1000 - 60000, // refresh 1 min early
    user: { sub: user.sub, email: user.email || null, name: user.name || user['cognito:username'] || null },
  };
  _save();
  return _tokens.user;
}

let _loginBusy = false;

function _page(title, body) {
  return `<!DOCTYPE html><html><body style="font-family:-apple-system,system-ui;background:#0a0710;color:#f3eefc;display:grid;place-items:center;height:100vh;margin:0;padding:24px;text-align:center">
  <div style="max-width:420px"><h2 style="margin:0 0 10px">${_escapeHtml(title)}</h2>
  <p style="color:#a99fc4;line-height:1.5;word-break:break-word">${_escapeHtml(body)}</p>
  <p style="color:#6e6e73;font-size:13px">You can close this tab and return to Asuka.</p></div></body></html>`;
}

// the main login flow
function login() {
  return new Promise((resolve, reject) => {
    if (!_ctx) return reject(new Error('auth not initialized'));
    if (_loginBusy) return reject(new Error('Sign-in already in progress — finish the browser window first'));
    _loginBusy = true;
    const { verifier, challenge } = _pkce();
    const state = crypto.randomBytes(16).toString('hex');
    let settled = false;
    let handled = false;
    const servers = [];

    const finish = (err, value) => {
      if (settled) return;
      settled = true;
      _loginBusy = false;
      cleanup();
      if (err) reject(err instanceof Error ? err : new Error(_errText(err)));
      else resolve(value);
    };

    const onRequest = async (req, res) => {
      const pathOnly = String(req.url || '').split('?')[0];
      if (pathOnly !== '/callback') { res.writeHead(404); res.end(); return; }
      const url = new URL(req.url, REDIRECT_URI);
      const done = (html) => {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(html);
      };
      if (handled) { done(_page('Already handled', 'This sign-in code was already used. Return to Asuka.')); return; }
      handled = true;

      const code = url.searchParams.get('code');
      const returnedState = url.searchParams.get('state');
      const err = url.searchParams.get('error');
      const errDesc = url.searchParams.get('error_description') || '';

      if (err) {
        console.error('🔑 Cognito callback error:', err, errDesc);
        done(_page('Sign-in failed', err + (errDesc ? ': ' + errDesc : '')));
        return finish(new Error(err + ': ' + errDesc));
      }
      if (returnedState !== state) {
        done(_page('Security check failed', 'The sign-in tab does not match this app. Close extra tabs and try Continue with Google once.'));
        return finish(new Error('state mismatch'));
      }
      if (!code) {
        done(_page('No code returned', 'Cognito did not send an authorization code.'));
        return finish(new Error('no code'));
      }

      try {
        console.log('🔑 Exchanging Cognito code…');
        const tokens = await _tokenRequest({
          grant_type: 'authorization_code',
          client_id: CLIENT_ID,
          code,
          redirect_uri: REDIRECT_URI,
          code_verifier: verifier,
        });
        const user = _storeTokens(tokens);
        done(_page('Signed in' + (user.name ? ', ' + user.name : ''), 'Return to Asuka — she is waking up.'));
        try { const { app } = _ctx; if (app && app.focus) app.focus({ steal: true }); } catch (e) {}
        finish(null, { ok: true, name: user.name, email: user.email, sub: user.sub });
      } catch (e) {
        const detail = _errText(e);
        console.error('🔑 Token exchange failed:', detail);
        done(_page('Sign-in error', detail));
        finish(new Error(detail));
      }
    };

    function cleanup() {
      for (const s of servers) { try { s.close(); } catch (e) {} }
    }

    function listen(host) {
      return new Promise((res, rej) => {
        const s = http.createServer(onRequest);
        s.on('error', rej);
        s.listen(LOOPBACK_PORT, host, () => { servers.push(s); res(s); });
      });
    }

    (async () => {
      try {
        await listen('127.0.0.1');
        try { await listen('::1'); } catch (_) {}
      } catch (e) {
        return finish(new Error(
          'Could not start sign-in listener on port ' + LOOPBACK_PORT + ' (' + _errText(e) + '). Close other Asuka windows and try once.'
        ));
      }
      const authParams = {
        response_type: 'code',
        client_id: CLIENT_ID,
        redirect_uri: REDIRECT_URI,
        scope: SCOPES,
        state,
        code_challenge: challenge,
        code_challenge_method: 'S256',
        identity_provider: 'Google',
      };
      const authUrl = `https://${COGNITO_DOMAIN}/oauth2/authorize?` + new URLSearchParams(authParams).toString();
      console.log('🔑 Opening Cognito in browser. Callback:', REDIRECT_URI);
      const { shell } = _ctx;
      shell.openExternal(authUrl);
    })();
  });
}

// get a valid id token, refreshing if needed
async function getIdToken() {
  if (!_tokens) return null;
  if (Date.now() < _tokens.expires_at) return _tokens.id_token;
  if (!_tokens.refresh_token) return null;
  try {
    const t = await _tokenRequest({
      grant_type: 'refresh_token',
      client_id: CLIENT_ID,
      refresh_token: _tokens.refresh_token,
    });
    _storeTokens(t);
    return _tokens.id_token;
  } catch (e) { _clear(); return null; }
}

function getUser() { return _tokens ? _tokens.user : null; }
function isLoggedIn() { return !!_tokens; }
function logout() { _clear(); }

module.exports = { init, login, getIdToken, getUser, isLoggedIn, logout };
