// ═══════════════════════════════════════════════════════════════════
// 🧠 ASUKA SCANNER SERVER — standalone, extracted from main.js
// The 3 scanner tiers (Daily RSI · Main 30-min · Scalp 2-min) + paper
// engine, running headless. No Electron. Serves signals over HTTP.
//   run:   node scanner-server.js
//   env:   ANTHROPIC_API_KEY required · GROQ_API_KEY optional
//          TELEGRAM_BOT_TOKEN/TELEGRAM_CHAT_ID optional (alerts)
// ═══════════════════════════════════════════════════════════════════
require('dotenv').config();
const path = require('path');
const fs = require('fs');
const Anthropic = require('@anthropic-ai/sdk');
const express = require('express');

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,   // fallback; real value can come from the vault
  defaultHeaders: { 'anthropic-beta': 'prompt-caching-2024-07-31' },
});
const { getSecret } = require('./secrets');          // 🔐 key vault
const https = require('https');                       // for voice proxy
const credits = require('./credits');                // 🎟️ credit engine
const { resolveChatRequest, anthropicChatParams } = require('./ai-chat-utils');
const { authRequired, authOptional, userIdOf } = require('./auth');  // 🔑 real login
const { startPair, confirmPair, pollPair } = require('./auth-session');
const likeness = require('./likeness');
const crypto = require('crypto');
const scannerPrecision = require('./scanner-precision');
const tradingAutopilot = require('./trading-autopilot');
const { runGrokAgent, runGrokVisionCoach, detectGrokTask } = require('./grok-agent');
const { runHuddle, huddleSystemPrompt, formatThread, parseTurn, postTalk, rosterLine, planTeamPrompt } = require('./agent-huddle');
const { executeAgent } = require('./agent-missions');
const grokCoachSessions = new Map(); // uid -> expiresAt (one chat spend covers a live set)
const huddlesByUid = new Map(); // uid -> mission[]
const { runPrecisionScan, runPrecisionIndependentScalp, runPrecisionScalpForCoin } = require('./scanner-precision-run');
const CLAUDE_MODEL = process.env.CLAUDE_MODEL || 'claude-sonnet-4-6';
/** Swarm / scalp agents — Sonnet for accuracy (override via SCANNER_AGENT_MODEL). */
const SCANNER_AGENT_MODEL = process.env.SCANNER_AGENT_MODEL || CLAUDE_MODEL;
// pull the real Claude key from the vault at boot (Secrets Manager → .env fallback)
(async () => { try { const k = await getSecret('ANTHROPIC_API_KEY'); if (k) anthropic.apiKey = k; } catch (e) {} })();

// ── storage: local data dir (server has no Electron userData) ──
const DATA_DIR = path.join(__dirname, 'asuka-data');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
const MEMORY_FILE        = path.join(DATA_DIR, 'memory.json');
const SETTINGS_FILE      = path.join(DATA_DIR, 'settings.json');
const DAILY_SIGNALS_FILE = path.join(DATA_DIR, 'daily-signals.json');
const PAPER_FILE         = path.join(DATA_DIR, 'paper-trades.json');
const SNIPES_FILE        = path.join(DATA_DIR, 'dex-snipes.json');
const PAPER_BALANCE      = 100000;
const PAPER_TRADES_FILE  = PAPER_FILE; // alias — trading-store owns persistence
const tradingStore       = require('./trading-store');

// ── desktop-only touchpoints → safe stubs ──
const mainWindow = null;
const asukaReact = () => {};
const recordWork = () => {};
const logDevError = (e) => { try { console.error('[dev]', e?.message || e); } catch (_) {} };
const addToDiary = () => {};
const saveTradeReplay = (r) => { try {
  const f = path.join(DATA_DIR, 'trade-replays.json');
  const d = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : { replays: [] };
  d.replays.push({ ...r, at: Date.now() }); if (d.replays.length > 200) d.replays = d.replays.slice(-200);
  fs.writeFileSync(f, JSON.stringify(d));
} catch (e) {} };

// ── scanner state (was module-level in main.js) ──
let independentScanInterval = null;
let scalpScanInterval = null;
let _globalPauseMain = false;
let _globalPauseScalp = false;
// ── dev overrides: reads the SAME files your dev-server.js panel writes ──
// dev-state.json → pauseMain, pauseScalp, intervalOverride, pauseAll
// master-coins.json → disabled coins per tier
const DEV_STATE_FILE   = path.join(DATA_DIR, 'dev-state.json');
const MASTER_COINS_FILE = path.join(DATA_DIR, 'master-coins.json');
function getDevOverrides() {
  let state = {}, master = {};
  try { state = JSON.parse(fs.readFileSync(DEV_STATE_FILE, 'utf8')); } catch (e) {}
  try { master = JSON.parse(fs.readFileSync(MASTER_COINS_FILE, 'utf8')); } catch (e) {}
  const disabled = master.disabled || { main: [], scalp: [], day: [] };
  return {
    pauseMain: !!(state.pauseMain || state.pauseAll),
    pauseScalp: !!(state.pauseScalp || state.pauseAll),
    intervalOverride: state.intervalOverride || null,
    coinOverride: state.coinOverride || 'all',
    disabledMain: disabled.main || [],
    disabledScalp: disabled.scalp || [],
    disabledDay: disabled.day || [],
  };
}
function setDevOverrides() {}  // panel owns writes; scanner only reads

// Telegram: real if env set, silent otherwise
async function sendTelegramNotification(text) {
  const token = process.env.TELEGRAM_BOT_TOKEN, chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return;
  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chat, text }),
    });
  } catch (e) {}
}

// ── loadJSON ──
function loadJSON(file, def) {
  try { if (fs.existsSync(file)) return JSON.parse(fs.readFileSync(file, 'utf8')); } catch(e) {}
  return def;
}

// ── saveJSON ──
function saveJSON(file, data) {
  // Atomic write: temp file + rename — a crash mid-save can NEVER corrupt her brain
  try {
    const tmp = file + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
    fs.renameSync(tmp, file);
  } catch(e) {
    try { fs.writeFileSync(file, JSON.stringify(data, null, 2)); } catch(e2) {}
  }
}

// ── loadSettings ──
function loadSettings() {
  const s = loadJSON(SETTINGS_FILE, {
    wallets: [], trackedWallets: [], influencerWallets: [],
    watchlist: [], personality: 'chill', characterName: 'Asuka',
    suppressedAlerts: [], tradeRules: [], aiMode: 'balanced',
    pumpFunChains: ['solana'], pumpFunEnabled: true,
    coingeckoKey: process.env.COINGECKO_API_KEY || null,
    moralisKey: process.env.MORALIS_API_KEY || null,
    youtubeKey: process.env.YOUTUBE_API_KEY || null,
    etherscanKey: process.env.ETHERSCAN_API_KEY || null,
    elevenLabsKey: null, elevenLabsVoiceId: null,
    ttsProvider: 'openai',
  });
  if (s.precisionScanner === undefined) s.precisionScanner = true;
  if (s.mtfMode === undefined) s.mtfMode = 'hard';
  if (s.regimeMode === undefined) s.regimeMode = 'hard';
  if (s.confluenceMinTier === undefined) s.confluenceMinTier = 'STRONG';
  if (s.mirofishMode === undefined) s.mirofishMode = 'off';
  Object.assign(s, tradingAutopilot.ensureAutopilotSettings(s));
  return s;
}

// ── saveSettings ──
function saveSettings(s) { saveJSON(SETTINGS_FILE, s); }

// ── tradingEnabled ── (carried over from main.js; was undefined after extraction)
// Trading/scanning runs unless the app is explicitly in companion-only mode.
function tradingEnabled() {
  try {
    const s = loadSettings();
    if (s.companionMode === true) return false;      // explicit companion-only
    if (s.tradingEnabled === false) return false;    // explicit off
    return true;                                     // default: trading on
  } catch (e) { return true; }
}

// ── loadMemory ──
function loadMemory() {
  return loadJSON(MEMORY_FILE, {
    name: null, riskLevel: null, favoriteCoins: [], tradingStyle: null,
    userRules: [], personality: 'chill', wakeName: 'asuka',
    alarmTime: null, alarmFired: false, voiceSpeed: 1.0,
    tradeCount: 0, chartStartTime: null, lastTradeTime: null,
    sleepMode: false, focusMode: false, focusModeUntil: null,
    learningLevel: 'intermediate', sleepHour: null,
    waterReminderMinutes: null, lastWaterReminder: null,
    inTrade: false, dcaSchedule: [], lastSeen: Date.now(),
  });
}

// ── saveMemory ──
function saveMemory(m) { saveJSON(MEMORY_FILE, { ...m, lastSeen: Date.now() }); }

// ── COIN_MAP ──
const COIN_MAP = {
  'btc':'bitcoin','bitcoin':'bitcoin','eth':'ethereum','ethereum':'ethereum',
  'sol':'solana','solana':'solana','bnb':'binancecoin','xrp':'ripple',
  'doge':'dogecoin','pepe':'pepe','wif':'dogwifhat','bonk':'bonk',
  'avax':'avalanche-2','link':'chainlink','matic':'matic-network',
  'ada':'cardano','dot':'polkadot','shib':'shiba-inu','ltc':'litecoin',
  'uni':'uniswap','atom':'cosmos','near':'near','arb':'arbitrum',
  'op':'optimism','sui':'sui','apt':'aptos','inj':'injective-protocol',
};

// ── getCryptoPrice ──
async function getCryptoPrice(query) {
  const lower = query.toLowerCase();
  let coinId = null;
  for (const [k, v] of Object.entries(COIN_MAP)) {
    if (lower.includes(k)) { coinId = v; break; }
  }
  if (!coinId) return null;

  // Known price ranges for sanity checks
  const PRICE_RANGES = {
    'bitcoin': [10000, 200000],
    'ethereum': [500, 20000],
    'solana': [10, 1000],
    'binancecoin': [100, 5000],
    'avalanche-2': [5, 500],
    'ripple': [0.1, 50],
    'dogecoin': [0.05, 5],
    'pepe': [0.000001, 0.001],
    'chainlink': [5, 200],
  };

  async function validatePrice(price, coinId) {
    if (!price || price <= 0) return false;
    const range = PRICE_RANGES[coinId];
    if (range && (price < range[0] || price > range[1])) {
      console.log(`⚠️ Price validation failed for ${coinId}: $${price} outside range [$${range[0]}, $${range[1]}]`);
      return false;
    }
    return true;
  }

  // Try CoinGecko first
  try {
    const settings = loadSettings();
    const key = settings.coingeckoKey || process.env.COINGECKO_API_KEY || '';
    const headers = key ? { 'x-cg-demo-api-key': key } : {};
    const res = await fetchT(
      `https://api.coingecko.com/api/v3/simple/price?ids=${coinId}&vs_currencies=usd&include_24hr_change=true`,
      { headers }
    );
    const data = await res.json();
    const coin = data[coinId];
    if (coin?.usd && await validatePrice(coin.usd, coinId)) {
      const price = coin.usd >= 1 ? coin.usd.toLocaleString() : coin.usd.toFixed(8);
      const change = coin.usd_24h_change?.toFixed(2);
      const dir = change > 0 ? 'up' : 'down';
      return `${coinId} is at $${price}, ${dir} ${Math.abs(change)}% in 24h ${change > 0 ? '📈' : '📉'}`;
    }
  } catch(e) {}

  // Fallback to Binance
  try {
    const binanceMap = {
      bitcoin: 'BTCUSDT', ethereum: 'ETHUSDT', solana: 'SOLUSDT',
      binancecoin: 'BNBUSDT', 'avalanche-2': 'AVAXUSDT', ripple: 'XRPUSDT',
      dogecoin: 'DOGEUSDT', chainlink: 'LINKUSDT', 'matic-network': 'MATICUSDT',
      cardano: 'ADAUSDT', arbitrum: 'ARBUSDT', pepe: 'PEPEUSDT',
      'shiba-inu': 'SHIBUSDT', litecoin: 'LTCUSDT', tron: 'TRXUSDT'
    };
    const symbol = binanceMap[coinId];
    if (symbol) {
      const res = await fetchT(`https://api.binance.com/api/v3/ticker/24hr?symbol=${symbol}`);
      const data = await res.json();
      const price = parseFloat(data.lastPrice);
      if (await validatePrice(price, coinId)) {
        const change = parseFloat(data.priceChangePercent).toFixed(2);
        const formatted = price >= 1 ? price.toLocaleString() : price.toFixed(8);
        return `${coinId} is at $${formatted}, ${change > 0 ? 'up' : 'down'} ${Math.abs(change)}% in 24h ${change > 0 ? '📈' : '📉'}`;
      }
    }
  } catch(e) {}

  return null;
}

// ── getCandles ──
async function getCandles(coin, interval = '1h', limit = 100) {
  const symbol = `${coin}USDT`;
  const res = await fetchT(`https://fapi.binance.com/fapi/v1/klines?symbol=${symbol}&interval=${interval}&limit=${limit}`);
  const data = await res.json();
  if (!Array.isArray(data)) return null;
  return data.map(k => ({
    open: parseFloat(k[1]),
    high: parseFloat(k[2]),
    low: parseFloat(k[3]),
    close: parseFloat(k[4]),
    volume: parseFloat(k[5])
  }));
}

// ── Precision / shared helpers (were missing after main.js extract) ──
const SHADOW_FILE = path.join(DATA_DIR, 'shadow-trades.json');
const EXPECTANCY_FILE = path.join(DATA_DIR, 'setup-expectancy.json');
function loadExpectancy() { return loadJSON(EXPECTANCY_FILE, {}); }
function saveExpectancy(d) { saveJSON(EXPECTANCY_FILE, d); }
function calcRSI(candles, period = 14) {
  if (!candles || candles.length < period + 1) return null;
  let gains = 0, losses = 0;
  for (let i = candles.length - period; i < candles.length; i++) {
    const d = candles[i].close - candles[i - 1].close;
    if (d >= 0) gains += d; else losses -= d;
  }
  const rs = losses === 0 ? 100 : gains / losses;
  return Math.round((100 - 100 / (1 + rs)) * 10) / 10;
}
function logShadowTrade(coin, direction, entry, target, stopLoss, reason, confidence, meta) {
  try {
    if (!entry && !(meta && meta.allowNoEntry)) return;
    const data = loadJSON(SHADOW_FILE, { shadows: [], stats: { wouldWin: 0, wouldLose: 0, neutral: 0 } });
    // Only invent TP/SL when we have a real entry AND caller didn't pass levels (keep gate rejects unresolvable)
    const hasLevels = target != null && stopLoss != null && entry;
    const row = {
      id: Date.now() + Math.random(), coin, direction, entry: entry || 0,
      target: hasLevels ? target : (target != null ? target : null),
      stopLoss: hasLevels ? stopLoss : (stopLoss != null ? stopLoss : null),
      reason, confidence: confidence || 0, timestamp: Date.now(), resolved: false, outcome: null,
      unresolvable: !hasLevels
    };
    if (meta && typeof meta === 'object') {
      Object.assign(row, { meta, setupType: meta.setupType, tier: meta.tier, regime: meta.regime,
        blockedBy: meta.blockedBy, gates: meta.gates, ab: meta.ab, taken: meta.taken });
    }
    data.shadows.push(row);
    if (data.shadows.length > 500) data.shadows = data.shadows.slice(-500);
    saveJSON(SHADOW_FILE, data);
    console.log(`👻 Shadow: ${direction || '?'} ${coin} — ${reason}`);
  } catch (e) {}
}
async function getMultiTimeframeSignal(coin, direction) {
  try {
    const [c1, c4, cd] = await Promise.all([
      getCandles(coin, '1h', 60), getCandles(coin, '4h', 60), getCandles(coin, '1d', 60)
    ]);
    return scannerPrecision.analyzeMultiTimeframe(c1, c4, cd, direction);
  } catch (e) { return null; }
}
async function detectMarketRegime() {
  try {
    const c = await getCandles('BTC', '1d', 40);
    if (!c || c.length < 30) return { regime: 'unknown', bias: 'neutral', summary: 'Regime unknown' };
    const close = c[c.length - 1].close;
    const sma20 = c.slice(-20).reduce((a, x) => a + x.close, 0) / 20;
    const sma7 = c.slice(-7).reduce((a, x) => a + x.close, 0) / 7;
    const chg = ((close - c[c.length - 30].close) / c[c.length - 30].close) * 100;
    let regime = 'sideways', bias = 'neutral';
    if (close > sma20 && sma7 > sma20 && chg > 5) { regime = 'bull'; bias = 'long'; }
    else if (close < sma20 && sma7 < sma20 && chg < -5) { regime = 'bear'; bias = 'short'; }
    return { regime, bias, strength: 'moderate', summary: `Market Regime: ${regime.toUpperCase()} | Bias: ${bias}` };
  } catch (e) { return { regime: 'unknown', bias: 'neutral', summary: 'Regime unknown' }; }
}
async function getNewsSentiment() { return null; }
async function detectRSIDivergence() { return null; }
async function getTelegramGroupSentiment() { return null; }
function getWhaleSignalForTrade() { return null; }
async function getBTCDominanceTrend() { return null; }
async function getAdvancedFlow() { return null; }
async function getBTCLeadSignal() { return null; }
async function getSpreadPct() { return null; }
function getReentryPenalty() { return 0; }
async function checkUserRules() { return { violated: false }; }
async function closePaperTrade(tradeId, closePrice, reason) {
  try {
    const pd = loadPaperTrades();
    const trade = (pd.trades || []).find(t => t.id === tradeId);
    if (!trade || trade.status !== 'open') return;
    const lev = trade.leverage || 1;
    const diff = trade.direction === 'long' ? closePrice - trade.entry : trade.entry - closePrice;
    const pnl = (trade.size || 0) * (diff / trade.entry) * lev;
    trade.pnl = parseFloat(pnl.toFixed(2));
    trade.status = pnl >= 0 ? 'win' : 'loss';
    trade.closePrice = closePrice;
    trade.closeTime = Date.now();
    trade.closeReason = reason || 'closed';
    pd.balance = Math.max(0, (pd.balance || 0) + pnl);
    pd.stats = pd.stats || { wins: 0, losses: 0, totalPnl: 0 };
    if (pnl > 0) pd.stats.wins++; else pd.stats.losses++;
    pd.stats.totalPnl = parseFloat(((pd.stats.totalPnl || 0) + pnl).toFixed(2));
    if (trade.setupType) {
      const riskPx = Math.abs(trade.entry - (trade.stopLoss || trade.entry)) || 1;
      const r = Math.abs(closePrice - trade.entry) / riskPx;
      saveExpectancy(scannerPrecision.updateExpectancy(loadExpectancy(), {
        coin: trade.coin, setupType: trade.setupType, won: pnl > 0, rMultiple: r
      }));
    }
    savePaperTrades(pd);
  } catch (e) { console.error('closePaperTrade', e.message); }
}

// Safe stubs — headless server lacks desktop risk helpers; fail-open so opens don't crash
function checkRageLock() { return false; }
function isTradingPaused() { return !!getDevOverrides()?.pauseAll; }
function checkMaxPositions() { return false; }
function isCoinOnCooldown() { return false; }
function loadTradingLessons() { return []; }
function loadTradeRules() { return { global: {} }; }
function eventBlackoutCheck() { return null; }
function getCoinBench() { return null; }
function getAntiTiltMultiplier() { return 1; }
function getEquityCurveMultiplier() { return 1; }
function getStreakMultiplier() { return 1; }
async function getVolatilityMultiplier() { return 1; }
function resolveShadowTrades() { return Promise.resolve(); }

// ── Capital allocation (PC parity) ──
const ALLOC_DEFAULTS = { daily: 20, main: 35, scalp: 10, manual: 20, other: 10 };
function getAllocations() {
  const s = loadSettings();
  const a = { ...ALLOC_DEFAULTS, ...(s.allocations || {}) };
  let sum = 0;
  for (const k of Object.keys(ALLOC_DEFAULTS)) { a[k] = Math.max(0, Math.min(100, Number(a[k]) || 0)); sum += a[k]; }
  if (sum > 100) { const f = 100 / sum; for (const k of Object.keys(ALLOC_DEFAULTS)) a[k] = Math.round(a[k] * f); }
  a.reserve = Math.max(0, 100 - Object.keys(ALLOC_DEFAULTS).reduce((t, k) => t + a[k], 0));
  return a;
}
function classifySystem(t) {
  const c = String(t.caller || '').toLowerCase();
  const g = String(t.groupName || '').toLowerCase();
  if (t.dailyTier || g.includes('daily')) return 'daily';
  if (c.includes('scalp')) return 'scalp';
  if (c.includes('independent') || c.includes('asuka (main)')) return 'main';
  if (c.includes('voice') || c.includes('manual') || c.includes('you')) return 'manual';
  return 'other';
}
function bucketUsage() {
  const pd = loadPaperTrades();
  const total = pd.balance ?? 100000;
  const alloc = getAllocations();
  const buckets = {};
  for (const k of Object.keys(ALLOC_DEFAULTS)) buckets[k] = { pct: alloc[k], cap: total * alloc[k] / 100, used: 0, openCount: 0, pnl: 0, wins: 0, losses: 0 };
  for (const t of (pd.trades || [])) {
    const sys = classifySystem(t);
    const b = buckets[sys]; if (!b) continue;
    const open = !t.closed && !['closed', 'win', 'loss'].includes(t.status);
    if (open) { b.used += Number(t.size) || 0; b.openCount++; }
    else { const pnl = Number(t.pnl) || 0; b.pnl += pnl; if (pnl > 0) b.wins++; else if (pnl < 0) b.losses++; }
  }
  return { total, reservePct: alloc.reserve, buckets };
}
function allocationAllows(signal, size) {
  try {
    const sys = classifySystem(signal || {});
    const u = bucketUsage(); const b = u.buckets[sys];
    if (!b) return { ok: true };
    if (b.pct <= 0) return { ok: false, sys, reason: `${sys} bucket is set to 0%` };
    if (b.used + Number(size || 0) > b.cap) return { ok: false, sys, reason: `${sys} bucket full: $${Math.round(b.used).toLocaleString()} / $${Math.round(b.cap).toLocaleString()} in use` };
    return { ok: true, sys };
  } catch (_e) { return { ok: true }; }
}
function liqGuardCheck(direction, entry, leverage) {
  const lev = parseFloat(leverage) || 1;
  if (lev <= 2) return { liqPrice: null, dist: null, warning: null };
  const liqPrice = direction === 'long' ? entry * (1 - 0.9 / lev) : entry * (1 + 0.9 / lev);
  const dist = Math.abs(entry - liqPrice) / entry * 100;
  if (dist < 8) return { liqPrice, dist, warning: `At ${lev}x you liquidate near $${liqPrice.toFixed(liqPrice < 1 ? 6 : 2)} — only ${dist.toFixed(1)}% away.` };
  return { liqPrice, dist, warning: null };
}

function calcKellySize(_coin, size) { return size; }
function isBinanceTestnet() { return false; }
function isSupportedOnTestnet() { return false; }
async function openBinancePosition() { return null; }

async function getCVD() { return null; }
function buildLessonsContext() { return ''; }

function calcEMA(candles, period) {
  if (!candles?.length) return null;
  const closes = candles.map(c => c.close);
  const k = 2 / (period + 1);
  let ema = closes[0];
  for (let i = 1; i < closes.length; i++) ema = closes[i] * k + ema * (1 - k);
  return parseFloat(ema.toFixed(6));
}
function calcSMA(candles, period) {
  if (!candles || candles.length < period) return null;
  const slice = candles.slice(-period).map(c => c.close);
  return parseFloat((slice.reduce((s, v) => s + v, 0) / slice.length).toFixed(6));
}
function calcMACD(candles) {
  if (!candles || candles.length < 26) return null;
  const ema12 = calcEMA(candles.slice(-12), 12);
  const ema26 = calcEMA(candles.slice(-26), 26);
  return { macdLine: parseFloat((ema12 - ema26).toFixed(6)), ema12, ema26 };
}
function calcBollingerBands(candles, period = 20, multiplier = 2) {
  if (!candles || candles.length < period) return null;
  const closes = candles.slice(-period).map(c => c.close);
  const sma = closes.reduce((s, v) => s + v, 0) / period;
  const variance = closes.reduce((s, v) => s + Math.pow(v - sma, 2), 0) / period;
  const stdDev = Math.sqrt(variance);
  return {
    upper: parseFloat((sma + multiplier * stdDev).toFixed(6)),
    middle: parseFloat(sma.toFixed(6)),
    lower: parseFloat((sma - multiplier * stdDev).toFixed(6)),
    stdDev: parseFloat(stdDev.toFixed(6))
  };
}
function calcSupportResistance(candles) {
  if (!candles?.length) return { nearestSupport: null, nearestResistance: null };
  const highs = candles.map(c => c.high).sort((a, b) => b - a);
  const lows = candles.map(c => c.low).sort((a, b) => a - b);
  const currentPrice = candles[candles.length - 1].close;
  const nearestResistance = highs.find(h => h > currentPrice) || null;
  const nearestSupport = lows.find(l => l < currentPrice) || null;
  return {
    nearestResistance: nearestResistance != null ? parseFloat(nearestResistance.toFixed(6)) : null,
    nearestSupport: nearestSupport != null ? parseFloat(nearestSupport.toFixed(6)) : null,
    distToResistance: nearestResistance ? ((nearestResistance - currentPrice) / currentPrice * 100).toFixed(2) : null,
    distToSupport: nearestSupport ? ((currentPrice - nearestSupport) / currentPrice * 100).toFixed(2) : null
  };
}
function calcATR(candles, period = 14) {
  if (!candles || candles.length < period + 1) return null;
  const trs = [];
  for (let i = 1; i < candles.length; i++) {
    const high = candles[i].high, low = candles[i].low, prevClose = candles[i - 1].close;
    trs.push(Math.max(high - low, Math.abs(high - prevClose), Math.abs(low - prevClose)));
  }
  let atr = trs.slice(0, period).reduce((s, v) => s + v, 0) / period;
  for (let i = period; i < trs.length; i++) atr = (atr * (period - 1) + trs[i]) / period;
  return parseFloat(atr.toFixed(6));
}
function calcATRTargets(candles, direction, entry, settings = {}) {
  const atr = calcATR(candles, settings.atrPeriod || 14);
  if (!atr || !entry) return null;
  const tpM = settings.atrTpMultiplier || 2, slM = settings.atrSlMultiplier || 1;
  const target = direction === 'long' ? entry + atr * tpM : entry - atr * tpM;
  const stopLoss = direction === 'long' ? entry - atr * slM : entry + atr * slM;
  return {
    atr, target: parseFloat(target.toFixed(6)), stopLoss: parseFloat(stopLoss.toFixed(6)),
    tpPct: (Math.abs(target - entry) / entry * 100).toFixed(2),
    slPct: (Math.abs(stopLoss - entry) / entry * 100).toFixed(2)
  };
}
function calcStochRSI(candles, rsiPeriod = 14) {
  if (!candles || candles.length < rsiPeriod + 15) return null;
  const rsis = [];
  for (let i = rsiPeriod; i < candles.length; i++) {
    const slice = candles.slice(i - rsiPeriod, i + 1);
    const r = calcRSI(slice, rsiPeriod);
    if (r != null) rsis.push(r);
  }
  if (rsis.length < 14) return null;
  const window = rsis.slice(-14);
  const hi = Math.max(...window), lo = Math.min(...window);
  const k = hi === lo ? 50 : ((rsis[rsis.length - 1] - lo) / (hi - lo)) * 100;
  let signal = 'neutral';
  if (k < 20) signal = 'oversold K < 20';
  else if (k > 80) signal = 'overbought K > 80';
  return { k, summary: `StochRSI: K=${k.toFixed(1)} — ${signal}` };
}
function detectEMACross(candles, fastPeriod = 9, slowPeriod = 21) {
  if (!candles || candles.length < slowPeriod + 2) return null;
  const emaAt = (period, endIdx) => {
    const k = 2 / (period + 1);
    let ema = candles[0].close;
    for (let i = 1; i <= endIdx; i++) ema = candles[i].close * k + ema * (1 - k);
    return ema;
  };
  const len = candles.length;
  const fastNow = emaAt(fastPeriod, len - 1), slowNow = emaAt(slowPeriod, len - 1);
  const fastPrev = emaAt(fastPeriod, len - 2), slowPrev = emaAt(slowPeriod, len - 2);
  const crossedUp = fastPrev <= slowPrev && fastNow > slowNow;
  const crossedDown = fastPrev >= slowPrev && fastNow < slowNow;
  const summary = crossedUp
    ? `EMA Cross: BULLISH CROSS EMA${fastPeriod}>EMA${slowPeriod}`
    : crossedDown
      ? `EMA Cross: BEARISH CROSS EMA${fastPeriod}<EMA${slowPeriod}`
      : `EMA Cross: EMA${fastPeriod} ${fastNow > slowNow ? 'above' : 'below'} EMA${slowPeriod}`;
  return { crossedUp, crossedDown, summary, fastAbove: fastNow > slowNow };
}
function calcIchimoku(candles, settings = {}) {
  const tenkanP = settings.tenkan || 9, kijunP = settings.kijun || 26, senkouBP = settings.senkouB || 52;
  if (!candles || candles.length < senkouBP + 26) return null;
  const hl = (period, idx) => {
    const slice = candles.slice(Math.max(0, idx - period + 1), idx + 1);
    return { high: Math.max(...slice.map(c => c.high)), low: Math.min(...slice.map(c => c.low)) };
  };
  const i = candles.length - 1;
  const tenkan = (hl(tenkanP, i).high + hl(tenkanP, i).low) / 2;
  const kijun = (hl(kijunP, i).high + hl(kijunP, i).low) / 2;
  const cloudIdx = Math.max(0, i - 26);
  const pastA = ((hl(tenkanP, cloudIdx).high + hl(tenkanP, cloudIdx).low) / 2 + (hl(kijunP, cloudIdx).high + hl(kijunP, cloudIdx).low) / 2) / 2;
  const pastB = (hl(senkouBP, cloudIdx).high + hl(senkouBP, cloudIdx).low) / 2;
  const cloudTop = Math.max(pastA, pastB), cloudBottom = Math.min(pastA, pastB);
  const px = candles[i].close;
  const aboveCloud = px > cloudTop, belowCloud = px < cloudBottom;
  return {
    aboveCloud, belowCloud, tenkanAboveKijun: tenkan > kijun,
    futureCloudBullish: pastA > pastB,
    overallBias: aboveCloud ? 'bullish' : belowCloud ? 'bearish' : 'neutral'
  };
}

// ── getTechnicalAnalysis ──
async function getTechnicalAnalysis(coin = 'BTC') {
  try {
    const settings = loadSettings();
    const taMode = settings.taMode || 'auto';
    const enabledIndicators = settings.enabledIndicators || {
      rsi: true, ma: true, macd: true, bb: true, sr: true
    };

    // Fetch candles on multiple timeframes
    const [candles1h, candles4h, candles15m, candles1hIchi] = await Promise.all([
      getCandles(coin, '1h', 100).catch(() => null),
      getCandles(coin, '4h', 50).catch(() => null),
      getCandles(coin, '15m', 50).catch(() => null),
      getCandles(coin, '1h', 120).catch(() => null)
    ]);

    if (!candles1h) return null;

    const currentPrice = candles1h[candles1h.length - 1].close;
    const results = [];
    const signals = { bullish: 0, bearish: 0, neutral: 0 };

    // RSI period from settings
    const rsiPeriod = settings.rsiPeriod || 14;

    // Get additional indicators in parallel
    const [vwapResult, pivotResult, fundingExtreme] = await Promise.all([
      getVWAP(coin).catch(() => null),
      getPivotPoints(coin).catch(() => null),
      getFundingRateExtreme(coin).catch(() => null)
    ]);

    // RSI (user-configurable period on 1h + 4h)
    if (enabledIndicators.rsi !== false) {
      const rsi1h = calcRSI(candles1h, rsiPeriod);
      const rsi4h = candles4h ? calcRSI(candles4h, rsiPeriod) : null;
      if (rsi1h !== null) {
        let rsiSignal = '';
        if (rsi1h < 25) { rsiSignal = '🔥 EXTREMELY OVERSOLD — strong long signal'; signals.bullish += 2; }
        else if (rsi1h < 35) { rsiSignal = '📈 Oversold — long bias'; signals.bullish++; }
        else if (rsi1h > 75) { rsiSignal = '🔥 EXTREMELY OVERBOUGHT — strong short signal'; signals.bearish += 2; }
        else if (rsi1h > 65) { rsiSignal = '📉 Overbought — short bias'; signals.bearish++; }
        else { rsiSignal = 'Neutral zone'; signals.neutral++; }
        results.push(`RSI(14) 1h: ${rsi1h} ${rsiSignal}${rsi4h ? ` | 4h: ${rsi4h}` : ''}`);
      }
    }

    // Moving Averages
    if (enabledIndicators.ma !== false) {
      const ma20 = calcSMA(candles1h, 20);
      const ma50 = calcSMA(candles1h, 50);
      const ma200 = candles1h.length >= 200 ? calcSMA(candles1h, 200) : calcEMA(candles1h, 50);
      const ema9 = calcEMA(candles1h, 9);

      const aboveMa20 = currentPrice > ma20;
      const aboveMa50 = currentPrice > ma50;
      const aboveMa200 = currentPrice > ma200;

      // Golden/Death cross
      const goldenCross = ma50 > ma200 && ma20 > ma50;
      const deathCross = ma50 < ma200 && ma20 < ma50;

      if (goldenCross) { results.push(`MA: Golden Cross ✅ — strong bullish trend`); signals.bullish += 2; }
      else if (deathCross) { results.push(`MA: Death Cross ❌ — strong bearish trend`); signals.bearish += 2; }
      else {
        const maTrend = aboveMa200 ? '📈 Above 200MA (bullish)' : '📉 Below 200MA (bearish)';
        results.push(`MA: EMA9=$${ema9.toFixed(2)} | SMA20=$${ma20.toFixed(2)} | SMA200=$${ma200.toFixed(2)} — ${maTrend}`);
        if (aboveMa200) signals.bullish++; else signals.bearish++;
      }
    }

    // MACD
    if (enabledIndicators.macd !== false) {
      const macd = calcMACD(candles1h);
      if (macd) {
        const macdSignal = macd.macdLine > 0 ? '📈 Bullish momentum' : '📉 Bearish momentum';
        results.push(`MACD: ${macd.macdLine.toFixed(4)} — ${macdSignal}`);
        if (macd.macdLine > 0) signals.bullish++; else signals.bearish++;
      }
    }

    // Bollinger Bands
    if (enabledIndicators.bb !== false) {
      const bb = calcBollingerBands(candles1h, 20, 2);
      if (bb) {
        const bbWidth = ((bb.upper - bb.lower) / bb.middle * 100).toFixed(2);
        let bbSignal = '';
        if (currentPrice <= bb.lower) { bbSignal = '🔥 Price at LOWER band — oversold bounce likely'; signals.bullish++; }
        else if (currentPrice >= bb.upper) { bbSignal = '🔥 Price at UPPER band — overbought pullback likely'; signals.bearish++; }
        else if (parseFloat(bbWidth) < 2) { bbSignal = '⚡ Band SQUEEZE — big move incoming!'; signals.neutral++; }
        else { bbSignal = `In middle band (width: ${bbWidth}%)`; }
        results.push(`BB: Upper=$${bb.upper.toFixed(2)} Lower=$${bb.lower.toFixed(2)} — ${bbSignal}`);
      }
    }

    // Support/Resistance
    if (enabledIndicators.sr !== false) {
      const sr = calcSupportResistance(candles1h);
      if (sr.nearestSupport && sr.nearestResistance) {
        let srSignal = '';
        if (parseFloat(sr.distToSupport) < 0.5) { srSignal = '🛡️ Price at SUPPORT — good long entry'; signals.bullish++; }
        else if (parseFloat(sr.distToResistance) < 0.5) { srSignal = '🚧 Price at RESISTANCE — good short entry'; signals.bearish++; }
        else { srSignal = `Support: ${sr.distToSupport}% below | Resistance: ${sr.distToResistance}% above`; }
        results.push(`S/R: Support=$${sr.nearestSupport.toFixed(2)} | Resistance=$${sr.nearestResistance.toFixed(2)} — ${srSignal}`);
      }
    }

    // ATR-based TP/SL suggestion
    if (enabledIndicators.atr !== false) {
      const atr = calcATR(candles1h, rsiPeriod);
      if (atr) {
        const atrPct = (atr / currentPrice * 100).toFixed(2);
        const atrTargets = calcATRTargets(candles1h, 'long', currentPrice, settings);
        let atrSignal = '';
        if (parseFloat(atrPct) > 3) atrSignal = '🌋 High volatility — use wider stops';
        else if (parseFloat(atrPct) < 0.5) atrSignal = '😴 Low volatility — squeeze incoming?';
        else atrSignal = 'Normal volatility';
        results.push(`ATR(${rsiPeriod}): $${atr.toFixed(2)} (${atrPct}% of price) — ${atrSignal} | Smart TP: +${atrTargets?.tpPct}% SL: -${atrTargets?.slPct}%`);
        if (parseFloat(atrPct) > 3) signals.neutral++; // high vol = neutral
        else signals.neutral++;
      }
    }

    // VWAP
    if (enabledIndicators.vwap !== false && vwapResult) {
      results.push(vwapResult);
      if (vwapResult.includes('above')) signals.bullish++;
      else signals.bearish++;
    }

    // Stochastic RSI
    if (enabledIndicators.stochRsi !== false) {
      const stoch = calcStochRSI(candles1h, rsiPeriod);
      if (stoch) {
        results.push(stoch.summary);
        if (stoch.k < 20) signals.bullish += 2;
        else if (stoch.k > 80) signals.bearish += 2;
        else if (stoch.k > stoch.d) signals.bullish++;
        else signals.bearish++;
      }
    }

    // EMA Cross
    if (enabledIndicators.emaCross !== false) {
      const fastP = settings.emaFastPeriod || 9;
      const slowP = settings.emaSlowPeriod || 21;
      const emaCross = detectEMACross(candles1h, fastP, slowP);
      if (emaCross) {
        results.push(emaCross.summary);
        if (emaCross.crossedUp) signals.bullish += 2;
        else if (emaCross.crossedDown) signals.bearish += 2;
        else if (emaCross.fastAbove) signals.bullish++;
        else signals.bearish++;
      }
    }

    // Funding Rate Extremes
    if (enabledIndicators.fundingExtreme !== false && fundingExtreme) {
      if (fundingExtreme.extreme) {
        results.push(fundingExtreme.summary);
        if (fundingExtreme.rate > 0.1) signals.bearish += 2; // longs squeezed
        else if (fundingExtreme.rate < -0.1) signals.bullish += 2; // shorts squeezed
      }
    }

    // Pivot Points
    if (enabledIndicators.pivots !== false && pivotResult) {
      results.push(pivotResult.summary);
      if (pivotResult.abovePivot) signals.bullish++;
      else signals.bearish++;
    }

    // Ichimoku Cloud
    if (enabledIndicators.ichimoku !== false && candles1hIchi) {
      const ichimokuSettings = {
        tenkan: settings.ichimokuTenkan || 9,
        kijun: settings.ichimokuKijun || 26,
        senkouB: settings.ichimokuSenkouB || 52,
        displacement: 26
      };
      const ichi = calcIchimoku(candles1hIchi, ichimokuSettings);
      if (ichi) {
        results.push(ichi.summary);
        // Add to signal count (weighted heavily - Ichimoku is very reliable)
        if (ichi.aboveCloud) { signals.bullish += 2; }
        else if (ichi.belowCloud) { signals.bearish += 2; }
        else { signals.neutral++; }
        if (ichi.tenkanAboveKijun) signals.bullish++;
        else signals.bearish++;
        if (ichi.futureCloudBullish) signals.bullish++;
        else signals.bearish++;
      }
    }

    // Overall TA signal
    const total = signals.bullish + signals.bearish + signals.neutral;
    const bullPct = total > 0 ? Math.round(signals.bullish / total * 100) : 50;
    const bearPct = total > 0 ? Math.round(signals.bearish / total * 100) : 50;

    let overall = '';
    if (signals.bullish > signals.bearish + 1) overall = `✅ TA BULLISH (${bullPct}% signals bullish)`;
    else if (signals.bearish > signals.bullish + 1) overall = `❌ TA BEARISH (${bearPct}% signals bearish)`;
    else overall = '⚖️ TA MIXED — no clear direction';

    return `${coin} Technical Analysis:\n${results.join('\n')}\nOverall: ${overall}`;
  } catch(e) {
    console.error('TA error:', e.message?.slice(0, 60));
    return null;
  }
}

// ── getFearGreed ──
async function getFearGreed() {
  try {
    const res  = await fetchT('https://api.alternative.me/fng/?limit=1');
    const data = await res.json();
    const val  = data.data[0].value;
    const label= data.data[0].value_classification;
    return `Fear & Greed index: ${val} — ${label}`;
  } catch(e) { return 'Could not fetch Fear & Greed right now.'; }
}

// ── getFundingRate ──
async function getFundingRate(coin = 'BTC') {
  try {
    const res  = await fetchT(`https://fapi.binance.com/fapi/v1/premiumIndex?symbol=${coin}USDT`);
    const data = await res.json();
    const rate = (parseFloat(data.lastFundingRate) * 100).toFixed(4);
    const extreme = Math.abs(parseFloat(rate)) > 0.05;
    return `${coin} funding rate: ${rate}%${extreme ? ' — EXTREME, be careful' : ''}`;
  } catch(e) { return `Could not fetch ${coin} funding rate.`; }
}

// ── getOpenInterest ──
async function getOpenInterest(coin = 'BTC') {
  try {
    const symbol = `${coin}USDT`;
    const [current, history] = await Promise.all([
      fetchT(`https://fapi.binance.com/fapi/v1/openInterest?symbol=${symbol}`),
      fetchT(`https://fapi.binance.com/futures/data/openInterestHist?symbol=${symbol}&period=1h&limit=2`)
    ]);
    const currentData = await current.json();
    const histData = await history.json();

    const currentOI = parseFloat(currentData.openInterest);
    const prevOI = histData?.length >= 2 ? parseFloat(histData[0].sumOpenInterest) : currentOI;
    const oiChange = ((currentOI - prevOI) / prevOI * 100).toFixed(2);
    const oiUsd = (currentOI * parseFloat(currentData.time ? 1 : 1)).toFixed(0);

    const trend = parseFloat(oiChange) > 1 ? 'RISING ⬆️ (new money entering)' 
      : parseFloat(oiChange) < -1 ? 'FALLING ⬇️ (positions closing)'
      : 'STABLE ➡️';

    return `${coin} Open Interest: ${parseFloat(currentOI).toLocaleString()} (${oiChange}% 1h) — ${trend}`;
  } catch(e) { return null; }
}

// ── getLongShortRatio ──
async function getLongShortRatio(coin = 'BTC') {
  try {
    const symbol = `${coin}USDT`;
    const res = await fetchT(`https://fapi.binance.com/futures/data/globalLongShortAccountRatio?symbol=${symbol}&period=1h&limit=1`);
    const data = await res.json();
    if (!data?.length) return null;

    const longPct = (parseFloat(data[0].longAccount) * 100).toFixed(1);
    const shortPct = (parseFloat(data[0].shortAccount) * 100).toFixed(1);
    const ratio = parseFloat(data[0].longShortRatio).toFixed(2);

    let signal = '';
    if (parseFloat(longPct) > 65) {
      signal = '⚠️ TOO MANY LONGS — squeeze risk, consider short';
    } else if (parseFloat(shortPct) > 60) {
      signal = '⚠️ TOO MANY SHORTS — squeeze risk, consider long';
    } else {
      signal = '✅ Balanced';
    }

    return `${coin} L/S Ratio: ${longPct}% Long / ${shortPct}% Short (${ratio}) — ${signal}`;
  } catch(e) { return null; }
}

// ── getLiquidationZones ──
async function getLiquidationZones(coin = 'BTC') {
  try {
    const symbol = `${coin}USDT`;
    // Get recent liquidations from Binance
    const res = await fetchT(`https://fapi.binance.com/fapi/v1/forceOrders?symbol=${symbol}&limit=10`);
    const data = await res.json();
    if (!Array.isArray(data) || !data.length) return null;

    const longs = data.filter(l => l.side === 'SELL'); // long liquidations
    const shorts = data.filter(l => l.side === 'BUY'); // short liquidations

    const longLiqTotal = longs.reduce((s, l) => s + parseFloat(l.origQty) * parseFloat(l.price), 0);
    const shortLiqTotal = shorts.reduce((s, l) => s + parseFloat(l.origQty) * parseFloat(l.price), 0);

    const avgLongLiqPrice = longs.length 
      ? (longs.reduce((s, l) => s + parseFloat(l.price), 0) / longs.length).toFixed(2)
      : null;
    const avgShortLiqPrice = shorts.length
      ? (shorts.reduce((s, l) => s + parseFloat(l.price), 0) / shorts.length).toFixed(2)
      : null;

    let result = `${coin} Recent Liquidations:`;
    if (avgLongLiqPrice) result += ` Long liq zone ~$${avgLongLiqPrice} ($${(longLiqTotal/1000).toFixed(0)}K)`;
    if (avgShortLiqPrice) result += ` | Short liq zone ~$${avgShortLiqPrice} ($${(shortLiqTotal/1000).toFixed(0)}K)`;

    return result;
  } catch(e) { return null; }
}

// ── getVolumeAnalysis ──
async function getVolumeAnalysis(coin = 'BTC') {
  try {
    const symbol = `${coin}USDT`;
    const res = await fetchT(`https://fapi.binance.com/fapi/v1/klines?symbol=${symbol}&interval=5m&limit=6`);
    const data = await res.json();
    if (!data?.length) return null;

    const volumes = data.map(k => parseFloat(k[5]));
    const currentVol = volumes[volumes.length - 1];
    const avgVol = volumes.slice(0, -1).reduce((s, v) => s + v, 0) / (volumes.length - 1);
    const volRatio = (currentVol / avgVol).toFixed(1);

    let signal = '';
    if (parseFloat(volRatio) > 2) {
      signal = `🔥 VOLUME SPIKE ${volRatio}x avg — strong momentum`;
    } else if (parseFloat(volRatio) > 1.5) {
      signal = `📈 Volume elevated ${volRatio}x avg`;
    } else if (parseFloat(volRatio) < 0.5) {
      signal = `😴 Low volume ${volRatio}x avg — reduce position size 50%, use tight stops`;
    } else {
      signal = `Normal volume ${volRatio}x avg`;
    }

    return `${coin} Volume: ${signal}`;
  } catch(e) { return null; }
}

// ── getVWAP ──
async function getVWAP(coin) {
  try {
    // Use today's 1h candles for intraday VWAP
    const candles = await getCandles(coin, '1h', 24);
    if (!candles) return null;
    const vwap = calcVWAP(candles);
    const currentPrice = candles[candles.length-1].close;
    if (!vwap) return null;

    const pctFromVwap = ((currentPrice - vwap) / vwap * 100).toFixed(2);
    const aboveBelow = currentPrice > vwap ? 'ABOVE' : 'BELOW';
    const signal = currentPrice > vwap
      ? '📈 Price above VWAP — bullish intraday bias'
      : '📉 Price below VWAP — bearish intraday bias';

    return `VWAP: $${vwap.toFixed(2)} | Price ${aboveBelow} by ${Math.abs(pctFromVwap)}% — ${signal}`;
  } catch(e) { return null; }
}

// ── getPivotPoints ──
async function getPivotPoints(coin = 'BTC') {
  try {
    // Use previous day's daily candle for pivot points
    const candles = await getCandles(coin, '1d', 3);
    if (!candles || candles.length < 2) return null;

    const prev = candles[candles.length - 2]; // Yesterday's candle
    const H = prev.high;
    const L = prev.low;
    const C = prev.close;

    // Standard pivot points
    const PP = (H + L + C) / 3;
    const R1 = 2 * PP - L;
    const R2 = PP + (H - L);
    const R3 = H + 2 * (PP - L);
    const S1 = 2 * PP - H;
    const S2 = PP - (H - L);
    const S3 = L - 2 * (H - PP);

    const currentPrice = candles[candles.length - 1].close;

    // Find nearest levels
    const levels = [
      { name: 'R3', price: R3, type: 'resistance' },
      { name: 'R2', price: R2, type: 'resistance' },
      { name: 'R1', price: R1, type: 'resistance' },
      { name: 'PP', price: PP, type: 'pivot' },
      { name: 'S1', price: S1, type: 'support' },
      { name: 'S2', price: S2, type: 'support' },
      { name: 'S3', price: S3, type: 'support' },
    ].sort((a, b) => Math.abs(a.price - currentPrice) - Math.abs(b.price - currentPrice));

    const nearest = levels[0];
    const nearestPct = ((nearest.price - currentPrice) / currentPrice * 100).toFixed(2);

    // Are we above or below pivot?
    const abovePivot = currentPrice > PP;
    const signal = abovePivot
      ? `📈 Price above PP ($${PP.toFixed(2)}) — bullish bias | Nearest resistance: ${levels.find(l => l.price > currentPrice)?.name || 'R1'} $${levels.find(l => l.price > currentPrice)?.price?.toFixed(2)}`
      : `📉 Price below PP ($${PP.toFixed(2)}) — bearish bias | Nearest support: ${levels.find(l => l.price < currentPrice)?.name || 'S1'} $${levels.find(l => l.price < currentPrice)?.price?.toFixed(2)}`;

    return {
      PP: parseFloat(PP.toFixed(2)),
      R1: parseFloat(R1.toFixed(2)), R2: parseFloat(R2.toFixed(2)), R3: parseFloat(R3.toFixed(2)),
      S1: parseFloat(S1.toFixed(2)), S2: parseFloat(S2.toFixed(2)), S3: parseFloat(S3.toFixed(2)),
      abovePivot,
      nearestLevel: nearest.name,
      signal,
      summary: `Pivot Points: PP=$${PP.toFixed(2)} | ${signal}`
    };
  } catch(e) { return null; }
}

// ── getOrderBook ──
async function getOrderBook(coin = 'BTC') {
  try {
    const symbol = `${coin}USDT`;
    const res = await fetchT(`https://fapi.binance.com/fapi/v1/depth?symbol=${symbol}&limit=20`);
    const data = await res.json();
    if (!data?.bids || !data?.asks) return null;

    const currentPrice = parseFloat(data.asks[0][0]);

    // Calculate buy/sell wall strength
    const bidVolume = data.bids.reduce((s, b) => s + parseFloat(b[1]), 0);
    const askVolume = data.asks.reduce((s, a) => s + parseFloat(a[1]), 0);
    const ratio = (bidVolume / askVolume).toFixed(2);

    // Find biggest walls
    const biggestBid = data.bids.reduce((m, b) => parseFloat(b[1]) > parseFloat(m[1]) ? b : m);
    const biggestAsk = data.asks.reduce((m, a) => parseFloat(a[1]) > parseFloat(m[1]) ? a : m);

    let signal = '';
    if (parseFloat(ratio) > 1.5) signal = '🟢 Strong buy pressure — bulls in control';
    else if (parseFloat(ratio) < 0.7) signal = '🔴 Strong sell pressure — bears in control';
    else signal = '⚖️ Balanced order book';

    const bigBuyWall = parseFloat(biggestBid[1]) > bidVolume * 0.2
      ? `Big buy wall at $${parseFloat(biggestBid[0]).toFixed(2)}` : null;
    const bigSellWall = parseFloat(biggestAsk[1]) > askVolume * 0.2
      ? `Big sell wall at $${parseFloat(biggestAsk[0]).toFixed(2)}` : null;

    let result = `${coin} Order Book: Bid/Ask ratio ${ratio} — ${signal}`;
    if (bigBuyWall) result += ` | ${bigBuyWall} ← price magnet`;
    if (bigSellWall) result += ` | ${bigSellWall} ← price resistance`;

    return result;
  } catch(e) { return null; }
}

// ── getCorrelation ──
async function getCorrelation(coin = 'ETH') {
  if (coin === 'BTC') return null; // BTC is the base
  try {
    const [btcCandles, coinCandles] = await Promise.all([
      getCandles('BTC', '1h', 24).catch(() => null),
      getCandles(coin, '1h', 24).catch(() => null)
    ]);
    if (!btcCandles || !coinCandles) return null;

    const btcChange = (btcCandles[btcCandles.length-1].close - btcCandles[0].close) / btcCandles[0].close * 100;
    const coinChange = (coinCandles[coinCandles.length-1].close - coinCandles[0].close) / coinCandles[0].close * 100;
    const lag = btcChange - coinChange;

    let signal = '';
    if (btcChange > 1 && coinChange < 0) signal = `⚡ BTC up ${btcChange.toFixed(1)}% but ${coin} lagging — catch-up pump likely`;
    else if (btcChange < -1 && coinChange > 0) signal = `⚠️ BTC down but ${coin} holding — ${coin} may dump soon`;
    else signal = `BTC 24h: ${btcChange.toFixed(1)}% | ${coin} 24h: ${coinChange.toFixed(1)}% | Lag: ${lag.toFixed(1)}%`;

    return `Correlation: ${signal}`;
  } catch(e) { return null; }
}

// ── getFundingRateExtreme ──
async function getFundingRateExtreme(coin = 'BTC') {
  try {
    const symbol = `${coin}USDT`;
    const res = await fetchT(`https://fapi.binance.com/fapi/v1/fundingRate?symbol=${symbol}&limit=8`);
    const data = await res.json();
    if (!Array.isArray(data) || !data.length) return null;

    const rates = data.map(d => parseFloat(d.fundingRate) * 100);
    const latest = rates[rates.length - 1];
    const avg = rates.reduce((s, v) => s + v, 0) / rates.length;

    let signal = '';
    let extreme = false;
    if (latest > 0.1) {
      signal = `🚨 EXTREME POSITIVE funding ${latest.toFixed(4)}% — longs paying heavily, dump risk HIGH`;
      extreme = true;
    } else if (latest < -0.1) {
      signal = `🚨 EXTREME NEGATIVE funding ${latest.toFixed(4)}% — shorts paying heavily, squeeze risk HIGH`;
      extreme = true;
    } else if (latest > 0.05) {
      signal = `⚠️ High positive funding ${latest.toFixed(4)}% — avoid new longs`;
    } else if (latest < -0.05) {
      signal = `⚠️ High negative funding ${latest.toFixed(4)}% — avoid new shorts`;
    } else {
      signal = `✅ Normal funding ${latest.toFixed(4)}%`;
    }

    return { rate: latest, avg, extreme, signal, summary: `Funding Extreme: ${signal}` };
  } catch(e) { return null; }
}

// ── getTimeSignal ──
function getTimeSignal() {
  const hour = new Date().getUTCHours();
  const day = new Date().getUTCDay(); // 0=Sun, 6=Sat

  // Weekend = lower volume
  if (day === 0 || day === 6) return '📅 Weekend — lower volume, wider spreads. Reduce size 50%, lower leverage, tighter TP/SL. Still trade cautiously.';

  // Best trading hours (UTC)
  if (hour >= 13 && hour <= 17) return '🔥 NY session — highest volume, best time to trade';
  if (hour >= 8 && hour <= 12) return '📈 London session — good volume';
  if (hour >= 0 && hour <= 4) return '🌏 Asia session — moderate volume';
  if (hour >= 22 || hour <= 1) return '😴 Asian low volume hours — reduce position size 30%, still trade';

  return `Market session: UTC ${hour}:00`;
}

// ── getFullMarketIntel ──
async function getFullMarketIntel(coin = 'BTC') {
  const [fg, funding, oi, ls, liq, vol, dom, ta, ob] = await Promise.all([
    getFearGreed().catch(() => null),
    getFundingRate(coin).catch(() => null),
    getOpenInterest(coin).catch(() => null),
    getLongShortRatio(coin).catch(() => null),
    getLiquidationZones(coin).catch(() => null),
    getVolumeAnalysis(coin).catch(() => null),
    getBTCDominanceTrend().catch(() => null),
    getTechnicalAnalysis(coin).catch(() => null),
    getOrderBook(coin).catch(() => null)
  ]);

  const signals = [fg, funding, oi, ls, liq, vol, dom, ta, ob].filter(Boolean);
  return signals.join('\n');
}

// ── calculateSmartTrade ──
async function calculateSmartTrade(coin, direction, confidence, fearGreed, funding, entry) {
  const fg = parseInt(fearGreed?.match(/\d+/)?.[0] || 50);
  const fundingNum = parseFloat(funding?.match(/[\d.-]+/)?.[0] || 0);
  const settings = loadSettings();

  // Coin volatility tiers
  const highVol = ['PEPE','DOGE','SHIB','FLOKI','BONK','WIF','MEME'].includes(coin);
  const medVol = ['SOL','BNB','XRP','LINK','AVAX','ARB','MATIC'].includes(coin);

  // Market regime
  const isChoppy = fg >= 35 && fg <= 65;
  const isTrending = fg < 25 || fg > 75;
  const extremeFunding = Math.abs(fundingNum) > 0.05;

  // Position size by confidence
  const sizeMultiplier = confidence >= 90 ? 0.08
    : confidence >= 80 ? 0.05
    : confidence >= 70 ? 0.03
    : confidence >= 60 ? 0.02
    : 0.015;

  let tpPct, slPct, mode, partialTp;

  // ── User TP/SL settings ──────────────────────────────────────────────────
  const tpSlMode = settings.tpSlMode || 'auto'; // 'auto' or 'manual'
  const userRatio = settings.tpSlRatio || 2; // TP:SL ratio (e.g. 2 = TP is 2x SL)
  const userTpPct = settings.customTpPct ? settings.customTpPct / 100 : null;
  const userSlPct = settings.customSlPct ? settings.customSlPct / 100 : null;

  if (tpSlMode === 'manual' && userTpPct && userSlPct) {
    // User set custom TP/SL
    tpPct = userTpPct;
    slPct = userSlPct;
    mode = 'custom';
    partialTp = 0.7;
  } else if (tpSlMode === 'ratio' && userRatio) {
    // Auto calculate based on market, but enforce user ratio
    if (isChoppy) {
      slPct = highVol ? 0.015 : medVol ? 0.01 : 0.007;
      mode = 'scalp';
      partialTp = 1.0;
    } else if (isTrending) {
      slPct = highVol ? 0.04 : medVol ? 0.025 : 0.015;
      mode = 'swing';
      partialTp = 0.5;
    } else {
      slPct = highVol ? 0.025 : medVol ? 0.018 : 0.012;
      mode = 'normal';
      partialTp = 0.7;
    }
    // TP = SL × userRatio (enforce ratio)
    tpPct = slPct * userRatio;
  } else {
    // Full auto mode
    if (isChoppy) {
      mode = 'scalp';
      tpPct = highVol ? 0.025 : medVol ? 0.015 : 0.01;
      slPct = highVol ? 0.015 : medVol ? 0.01 : 0.007;
      partialTp = 1.0;
    } else if (isTrending) {
      mode = 'swing';
      tpPct = highVol ? 0.12 : medVol ? 0.08 : 0.05;
      slPct = highVol ? 0.04 : medVol ? 0.025 : 0.015;
      partialTp = 0.5;
    } else {
      mode = 'normal';
      tpPct = highVol ? 0.06 : medVol ? 0.04 : 0.025;
      slPct = highVol ? 0.025 : medVol ? 0.018 : 0.012;
      partialTp = 0.7;
    }
  }

  // ALWAYS enforce minimum 1:1 ratio — TP must be >= SL
  if (tpPct < slPct) tpPct = slPct;

  // Funding rate adjustment
  if (extremeFunding && direction === 'long' && fundingNum < -0.05) {
    tpPct *= 1.5;
  }

  // Try ATR-based TP/SL if ATR mode enabled
  let target, stopLoss;
  const useATR = settings.tpSlMode === 'atr';
  if (useATR) {
    try {
      const atrCandles = await getCandles(coin, '1h', 30).catch(() => null);
      if (atrCandles) {
        const atrResult = calcATRTargets(atrCandles, direction, entry, {
          atrPeriod: settings.atrPeriod || 14,
          atrTpMultiplier: settings.atrTpMultiplier || 2,
          atrSlMultiplier: settings.atrSlMultiplier || 1
        });
        if (atrResult) {
          target = atrResult.target;
          stopLoss = atrResult.stopLoss;
          tpPct = parseFloat(atrResult.tpPct) / 100;
          slPct = parseFloat(atrResult.slPct) / 100;
          console.log(`📐 ATR mode: TP ${atrResult.tpPct}% SL ${atrResult.slPct}% (ATR=$${atrResult.atr.toFixed(2)})`);
        }
      }
    } catch(e) {}
  }

  if (!target) {
    target = direction === 'long'
      ? parseFloat((entry * (1 + tpPct)).toFixed(6))
      : parseFloat((entry * (1 - tpPct)).toFixed(6));
  }
  if (!stopLoss) {
    stopLoss = direction === 'long'
      ? parseFloat((entry * (1 - slPct)).toFixed(6))
      : parseFloat((entry * (1 + slPct)).toFixed(6));
  }

  const trailingLevels = [
    { profitPct: 3, moveSLTo: 0 },
    { profitPct: 5, moveSLTo: 2 },
    { profitPct: 8, moveSLTo: 5 },
    { profitPct: 15, moveSLTo: 10 },
  ];

  // Auto-reduce on low volume / weekend
  const timeNow = getTimeSignal();
  const isLowVolume = timeNow?.includes('Weekend') || timeNow?.includes('low volume');
  if (isLowVolume) {
    sizeMultiplier *= 0.5; // 50% size on low volume
    tpPct *= 0.7;  // tighter TP
    slPct *= 0.7;  // tighter SL
    mode = mode + '-lowvol';
    console.log('📉 Low volume mode: size halved, TP/SL tightened');
  }

  const ratioActual = (tpPct / slPct).toFixed(1);
  console.log(`📐 Smart trade: ${mode} mode | TP: ${(tpPct*100).toFixed(1)}% | SL: ${(slPct*100).toFixed(1)}% | Ratio: 1:${ratioActual} | Mode: ${tpSlMode}`);

  // Per-coin calibration override — backtest-proven TP/SL beats generic tiers
  const calib = getCoinParams(coin);
  if (calib?.tpPct && calib?.slPct && Date.now() - (calib.calibrated || 0) < 30 * 24 * 60 * 60 * 1000) {
    tpPct = calib.tpPct;
    slPct = calib.slPct;
    target = direction === 'long' ? entry * (1 + tpPct / 100) : entry * (1 - tpPct / 100);
    stopLoss = direction === 'long' ? entry * (1 - slPct / 100) : entry * (1 + slPct / 100);
    console.log(`🎯 Using calibrated params for ${coin}: TP ${tpPct}% / SL ${slPct}% (${calib.winRate}% historical win)`);
  }

  return { sizeMultiplier, tpPct, slPct, target, stopLoss, mode, partialTp, trailingLevels };
}

// ── applyTrailingStop ──
async function applyTrailingStop(trade, currentPrice) {
  const leverage = trade.leverage || 1;
  const priceDiff = trade.direction === 'long'
    ? currentPrice - trade.entry
    : trade.entry - currentPrice;
  const profitPct = (priceDiff / trade.entry) * leverage * 100;

  if (!trade.trailingLevels || profitPct <= 0) return null;

  let newSL = null;
  for (const level of trade.trailingLevels) {
    if (profitPct >= level.profitPct) {
      const targetSLPct = level.moveSLTo / leverage / 100;
      const newSLPrice = trade.direction === 'long'
        ? trade.entry * (1 + targetSLPct)
        : trade.entry * (1 - targetSLPct);

      // Only move SL in direction of profit (never make it worse)
      if (trade.direction === 'long' && newSLPrice > (trade.stopLoss || 0)) {
        newSL = parseFloat(newSLPrice.toFixed(6));
      } else if (trade.direction === 'short' && newSLPrice < (trade.stopLoss || Infinity)) {
        newSL = parseFloat(newSLPrice.toFixed(6));
      }
    }
  }

  if (newSL && newSL !== trade.stopLoss) {
    const pd = loadPaperTrades();
    const t = pd.trades.find(tr => tr.id === trade.id);
    if (t) {
      const oldSL = t.stopLoss;
      t.stopLoss = newSL;
      savePaperTrades(pd);
      console.log(`📈 Trailing stop moved: ${trade.coin} SL ${oldSL} → ${newSL} (profit: ${profitPct.toFixed(1)}%)`);
      sendTelegramNotification(`📈 Trailing Stop Updated\n${trade.direction?.toUpperCase()} ${trade.coin}\nSL moved: $${oldSL} → $${newSL}\nProfit locked: ${profitPct.toFixed(1)}%`);
      return newSL;
    }
  }
  return null;
}

function precisionScalpDeps() {
  return {
    loadSettings, loadPaperTrades, getCryptoPrice, getCandles, getOrderBook,
    getVolumeAnalysis, getFundingRate, getFundingRateExtreme, getLongShortRatio,
    getLiquidationZones, getTimeSignal, detectMarketRegime, getBTCLeadSignal,
    openPaperTrade, logShadowTrade, sendIntelEvent: () => {}, anthropic, CLAUDE_MODEL
  };
}

// ── scanCoinForTrade ──
async function scanCoinForTrade(scanCoin) {
  try {
    const settings = loadSettings();
    if (!settings.independentScanner) return;
    if (!settings.autoPaperTrade) return;
    if (settings.precisionScanner !== false) {
      return await runPrecisionScan(scanCoin, {
        loadSettings, loadDailySignals, loadExpectancy, saveExpectancy,
        detectMarketRegime, getNewsSentiment, detectRSIDivergence, getTelegramGroupSentiment,
        getWhaleSignalForTrade, getCryptoPrice, getFundingRate, getFearGreed,
        getBTCDominanceTrend, getCryptoNews, getOpenInterest, getLongShortRatio,
        getLiquidationZones, getVolumeAnalysis, getTechnicalAnalysis, getOrderBook,
        getCorrelation, getTimeSignal, getAdvancedFlow, getBTCLeadSignal,
        getFundingRateExtreme, getMultiTimeframeSignal, getCandles, getSpreadPct,
        calculateSmartTrade, checkUserRules, getReentryPenalty,
        loadPaperTrades, closePaperTrade, openPaperTrade, runScalpScan,
        logShadowTrade, saveTradeReplay, sendIntelEvent: () => {}, asukaReact,
        anthropic, CLAUDE_MODEL,
        setCachedFearGreed: (n) => { global._cachedFearGreed = n; }
      });
    }
    // Collect market data — full intelligence suite (legacy)
    // Cache FG for hard blocks
const fgRaw = await getFearGreed().catch(() => '50');
global._cachedFearGreed = parseInt(fgRaw?.match(/\d+/)?.[0] || 50);

// Get today's daily RSI signal for bias context
const dailySignals = loadDailySignals();
const dailySignalForCoin = dailySignals?.signals?.[scanCoin];
const dailyBiasCtx = dailySignalForCoin
  ? `DAILY TRADE SIGNAL: ${dailySignalForCoin.tier} (Daily RSI: ${dailySignalForCoin.rsi}) — ${dailySignalForCoin.direction?.toUpperCase()} bias from daily timeframe`
  : '';

// Get market regime + news sentiment + whale signal + divergence + TG sentiment
const [regime, newsSentiment, divergence, tgSentiment] = await Promise.all([
  detectMarketRegime().catch(() => null),
  getNewsSentiment(scanCoin).catch(() => null),
  detectRSIDivergence(scanCoin).catch(() => null),
  getTelegramGroupSentiment(scanCoin).catch(() => null)
]);
const whaleSignal = getWhaleSignalForTrade(scanCoin);
const corrConflict = null; // checked per trade direction later
const regimeCtx = regime?.summary || '';
const newsCtx = newsSentiment ? `News Sentiment: ${newsSentiment.label} (${newsSentiment.score}/10) — ${newsSentiment.key_event}` : '';
const whaleCtx = whaleSignal || '';
const divergenceCtx = divergence?.signal || '';
const tgSentimentCtx = tgSentiment?.signal || '';
const [coinPrice, funding, fearGreed, dominance, news, openInterest, lsRatio, liquidations, volume, technicalAnalysis, orderBook, correlation, timeSignal, advancedFlow, btcLead] = await Promise.all([
      getCryptoPrice(scanCoin.toLowerCase()).catch(() => null),
      getFundingRate(scanCoin).catch(() => null),
      Promise.resolve(fgRaw),
      getBTCDominanceTrend().catch(() => null),
      getCryptoNews().catch(() => null),
      getOpenInterest(scanCoin).catch(() => null),
      getLongShortRatio(scanCoin).catch(() => null),
      getLiquidationZones(scanCoin).catch(() => null),
      getVolumeAnalysis(scanCoin).catch(() => null),
      getTechnicalAnalysis(scanCoin).catch(() => null),
      getOrderBook(scanCoin).catch(() => null),
      getCorrelation(scanCoin).catch(() => null),
      Promise.resolve(getTimeSignal()),
      getAdvancedFlow(scanCoin).catch(() => null),
      scanCoin !== 'BTC' ? getBTCLeadSignal().catch(() => null) : Promise.resolve(null)
    ]);

    // ₿ BTC LEAD HARD GATE — don't fight the king (alts only)
    if (btcLead?.block) {
      console.log(btcLead.summary);
      // Note: we don't know direction yet — store for post-analysis gate
    }

    const pd = loadPaperTrades();
    const recentTrades = pd.trades.filter(t => t.coin === scanCoin).slice(-5);
    const winRate = pd.stats.wins + pd.stats.losses > 0
      ? Math.round(pd.stats.wins / (pd.stats.wins + pd.stats.losses) * 100)
      : 0;

    const lessonsContext = buildLessonsContext();

    // Step 1 — Claude deep analysis (includes short consideration)
    const prompt = `You are an expert crypto trader. Analyze this market data for ${scanCoin} and decide if there is a trading opportunity — LONG OR SHORT.

MARKET DATA:
- ${scanCoin} Price: ${coinPrice}
- Funding Rate: ${funding} (positive = longs paying = bearish, negative = shorts paying = bullish)
- Fear & Greed: ${fearGreed}
- BTC Dominance: ${dominance}
${openInterest ? `- Open Interest: ${openInterest}` : ''}
${lsRatio ? `- Long/Short Ratio: ${lsRatio}` : ''}
${liquidations ? `- Liquidation Zones: ${liquidations}` : ''}
${volume ? `- Volume: ${volume}` : ''}
${technicalAnalysis ? `\nTECHNICAL ANALYSIS:\n${technicalAnalysis}` : ''}
${advancedFlow ? `\nADVANCED FLOW (order flow, structure, sweeps, traps, patterns — weigh these heavily, they show what's happening NOW):\n${advancedFlow}` : ''}
${btcLead?.summary ? `\n${btcLead.summary}` : ''}
${orderBook ? `- Order Book: ${orderBook}` : ''}
${correlation ? `- Correlation: ${correlation}` : ''}
- Time: ${timeSignal}
${dailyBiasCtx ? `- Daily Bias: ${dailyBiasCtx}` : ''}
${regimeCtx ? `- Market Regime: ${regimeCtx}` : ''}
${newsCtx ? `- News Sentiment: ${newsCtx}` : ''}
${whaleCtx ? `- Whale Activity: ${whaleCtx}` : ''}
${divergenceCtx ? `- RSI Divergence: ${divergenceCtx}` : ''}
${tgSentimentCtx ? `- TG Sentiment: ${tgSentimentCtx}` : ''}
- News: ${news?.slice(0, 150) || 'N/A'}

SIGNAL INTERPRETATION:
${lsRatio?.includes('TOO MANY LONGS') ? '⚠️ Crowded longs = squeeze risk = SHORT bias' : ''}
${lsRatio?.includes('TOO MANY SHORTS') ? '⚠️ Crowded shorts = squeeze risk = LONG bias' : ''}
${openInterest?.includes('RISING') ? '📈 Rising OI = new money entering = trend strengthening' : ''}
${openInterest?.includes('FALLING') ? '📉 Falling OI = positions closing = trend weakening' : ''}
${volume?.includes('SPIKE') ? '🔥 Volume spike = strong momentum = trade with it' : ''}
${volume?.includes('Low volume') ? '😴 Low volume = reduce size 50%, lower leverage max 3x, tighter stops. Still trade if direction is clear from RSI/MA/L-S ratio.' : ''}

RECENT ${scanCoin} TRADES:
${recentTrades.length ? recentTrades.map(t => `${t.direction} at $${t.entry} → ${t.status} P&L: $${t.pnl}`).join('\n') : 'No recent trades'}

${lessonsContext ? 'LEARNED RULES:\n' + lessonsContext : ''}

Current overall win rate: ${winRate}%

${lessonsContext}

SHORTING RULES — consider SHORT when:
- Price dumping more than 2% recently
- Funding rate very high (overleveraged longs)
- Fear & Greed above 75 (extreme greed = top)
- Strong downtrend with no support
- Bad news hitting the coin

LONGING RULES — consider LONG when:
- Price dipped 5%+ quickly = oversold bounce incoming
- Fear & Greed below 20 = extreme capitulation = bottom signal
- Funding rate negative = shorts paying = short squeeze risk
- Strong support level holding
- Even in downtrends — catch the bounces (scalp 1-3%)

IMPORTANT: Even in bearish markets you MUST look for bounce longs.
Pure shorting = predictable = bad strategy long term.
Mix directions: 60% short bias in bear market BUT still 40% long opportunities.
Catching bounces in bear markets is profitable and reduces risk.

Respond ONLY with JSON:
{
  "shouldTrade": true/false,
  "coin": "${scanCoin}",
  "direction": "long" or "short",
  "entry": current price number,
  "target": target price number,
  "stopLoss": stop loss price number,
  "confidence": 0-100,
  "reason": "brief reason under 20 words",
  "marketBias": "bullish" or "bearish" or "neutral"
}

Always consider BOTH directions.
In bearish market: look for short setups AND bounce long opportunities.
Only trade when there is a CLEAR edge — don't force trades.`;

    const res = await anthropic.messages.create({
      model: CLAUDE_MODEL,
      max_tokens: 300,
      messages: [{ role: 'user', content: prompt }]
    });

    const text = res.content[0].text.trim();
    const clean = text.replace(/```json|```/g, '').trim();
    const analysis = JSON.parse(clean);

    console.log(`🤖 Claude analysis: ${analysis.direction?.toUpperCase()} ${scanCoin} — confidence=${analysis.confidence}%, bias=${analysis.marketBias}, reason="${analysis.reason}"`);


    // Always emit scan result to intel feed
    sendIntelEvent({
        type: 'scan',
        source: 'Market Scan',
        body: `${scanCoin}: ${coinPrice?.match(/\$[\d,]+/)?.[0] || 'N/A'} | FG: ${fearGreed?.match(/\d+/)?.[0] || 'N/A'} | Funding: ${funding?.match(/[\d.-]+%/)?.[0] || 'N/A'}`,
        note: `Decision: ${analysis.shouldTrade ? 'Trading' : 'Waiting'} — ${analysis.reason}`,
        notify: false
      });

    if (analysis.shouldTrade && analysis.confidence >= 20) {
      // RULE ENFORCEMENT — does this trade break one of the user's rules?
      const ruleCheck = await checkUserRules(scanCoin, analysis.direction, analysis.reason).catch(() => ({ violated: false }));
      if (ruleCheck.violated) {
        console.log(`🛑 Trade blocked by user rule #${ruleCheck.ruleNumber}: "${ruleCheck.rule}" — ${ruleCheck.why}`);
        asukaReact('rule_block', { text: `Skipped ${scanCoin} — your rule: ${ruleCheck.rule}` });
        sendIntelEvent({ type: 'scan', source: 'Your Rules', body: `🛑 Skipped ${analysis.direction?.toUpperCase()} ${scanCoin} — your rule: "${ruleCheck.rule}"`, note: ruleCheck.why, notify: true });
        sendTelegramNotification(`🛑 Skipped ${analysis.direction?.toUpperCase()} ${scanCoin}\nYour rule #${ruleCheck.ruleNumber}: "${ruleCheck.rule}"\n${ruleCheck.why}`).catch(()=>{});
        logShadowTrade(scanCoin, analysis.direction, analysis.entry, analysis.target, analysis.stopLoss, `Blocked by rule: ${ruleCheck.rule}`, analysis.confidence);
        return;
      }
      const settings2 = loadSettings();
      let threshold = settings2.paperTradeThreshold || 20;
      if (settings2.autoThreshold) {
        threshold = 50;
      }

      // ── MiroFish Group Chat 2-Round Debate (Claude Haiku agents) ────────
      const _tierForAgents = getUserTier();
      const TOTAL_AGENTS = _tierForAgents.mirofish_agents || 20; // Tier: 10/20/30
      const AGENTS_PER_GROUP = 10;
      const NUM_GROUPS = Math.max(1, Math.round(TOTAL_AGENTS / AGENTS_PER_GROUP));
      const setupHistory = getSimilarSetupHistory(scanCoin, analysis.direction);
      const marketSummary = `${scanCoin} at ${coinPrice}, Funding: ${funding}, FG: ${fearGreed}. Claude suggests: ${analysis.direction?.toUpperCase()} with ${analysis.confidence}% confidence. Reason: ${analysis.reason}${setupHistory ? '. ' + setupHistory : ''}`;

      // #1 SPECIALIST DATA — each role gets the REAL data relevant to its expertise
      const roleData = {
        'technical analyst': technicalAnalysis ? `Technicals: ${String(technicalAnalysis).slice(0,200)}` : '',
        'sentiment trader': `Fear&Greed: ${fearGreed}. News: ${news ? String(news).slice(0,120) : 'none'}`,
        'whale watcher': advancedFlow ? `Flow: ${String(advancedFlow).slice(0,180)}` : (orderBook ? `Order book: ${String(orderBook).slice(0,150)}` : ''),
        'macro analyst': `BTC dominance: ${dominance}. BTC lead: ${btcLead?.summary || 'neutral'}`,
        'momentum trader': openInterest ? `Open Interest: ${openInterest}. Volume: ${volume || '?'}` : '',
        'risk manager': liquidations ? `Liquidation zones: ${String(liquidations).slice(0,180)}` : '',
        'news trader': news ? `News: ${String(news).slice(0,200)}` : 'No major news',
        'funding specialist': `Funding: ${funding}. L/S ratio: ${lsRatio || '?'}`,
        'volume analyst': volume ? `Volume: ${String(volume).slice(0,180)}` : '',
        'on-chain analyst': advancedFlow ? `On-chain flow: ${String(advancedFlow).slice(0,180)}` : '',
        'derivatives specialist': `OI: ${openInterest || '?'}. Funding: ${funding}. L/S: ${lsRatio || '?'}`,
        'options trader': `Funding: ${funding}. Liquidations: ${liquidations ? String(liquidations).slice(0,100) : '?'}`,
        'correlation analyst': correlation ? `Correlation: ${String(correlation).slice(0,180)}` : `BTC lead: ${btcLead?.summary||'?'}`,
        'volatility trader': liquidations ? `Liq zones: ${String(liquidations).slice(0,120)}. ATR via technicals: ${String(technicalAnalysis||'').slice(0,80)}` : '',
        'institutional trader': `OI: ${openInterest || '?'}. Flow: ${advancedFlow ? String(advancedFlow).slice(0,120) : '?'}`,
        'market maker': orderBook ? `Order book: ${String(orderBook).slice(0,180)}` : '',
        'retail sentiment gauge': `Fear&Greed: ${fearGreed}. L/S ratio: ${lsRatio || '?'} (high = retail crowded long)`
      };

      const allRoles = [
        'technical analyst', 'sentiment trader', 'whale watcher', 'macro analyst',
        'contrarian trader', 'momentum trader', 'risk manager', 'news trader',
        'funding specialist', 'pattern trader', 'volume analyst', 'options trader',
        'derivatives specialist', 'on-chain analyst', 'market maker',
        'retail sentiment gauge', 'institutional trader', 'algorithmic trader',
        'volatility trader', 'correlation analyst'
      ];

      // MiroFish agent — Sonnet with retry on rate limit
      async function callMiroAgent(role, prompt) {
        for (let attempt = 0; attempt < 3; attempt++) {
          try {
            const res = await anthropic.messages.create({
              model: SCANNER_AGENT_MODEL,
              max_tokens: 200,
              messages: [{ role: 'user', content: prompt + '\n\nRespond with valid JSON only.' }]
            });
            const raw = res.content[0].text.trim();
            const jsonMatch = raw.match(/\{[\s\S]*\}/);
            if (!jsonMatch) return null;
            return JSON.parse(jsonMatch[0]);
          } catch(e) {
            if (e.status === 429 || e.message?.includes('rate_limit') || e.message?.includes('429')) {
              const wait = (attempt + 1) * 3000;
              await new Promise(r => setTimeout(r, wait));
              continue;
            }
            return null;
          }
        }
        return null;
      }

      // Run one group debate — staggered calls to avoid rate limits
      async function runGroupDebate(groupId, groupRoles) {
        const delay = ms => new Promise(r => setTimeout(r, ms));
        
        // Round 1 — all agents evaluate Claude's suggested direction
        const round1Results = [];
        for (let i = 0; i < groupRoles.length; i++) {
          if (i > 0) await delay(500);
          const role = groupRoles[i];
          const track = getAgentAccuracy(role);
          const trackLine = track ? ` Your track record: ${track.accuracy}% accurate over ${track.votes} trades${track.accuracy < 45 ? ' — you have been wrong often, be extra careful' : track.accuracy > 65 ? ' — you have been sharp, trust your read' : ''}.` : '';
          const myData = roleData[role] ? `\nYOUR SPECIALTY DATA: ${roleData[role]}` : '';
          const result = await callMiroAgent(role,
            `You are a crypto ${role}.${trackLine} Market: ${marketSummary}${myData}\n\nUsing YOUR specialty's lens and data above, should we ${analysis.direction?.toUpperCase()} ${scanCoin} right now? JSON: {"agree":true/false,"confidence":0-100,"argument":"specific reason in 10 words"}`
          );
          round1Results.push(result ? { ...result, role } : { agree: false, confidence: 50, argument: 'unclear', role });
        }

        // Compile debate
        const agentMessages = round1Results.map(r => `${r.role}: "${r.argument}" (${r.agree ? 'AGREE' : 'DISAGREE'})`).join('\n');
        const bullArgs = round1Results.filter(r => r.agree).map(r => `${r.role}: ${r.argument}`).slice(0,2).join('; ');
        const bearArgs = round1Results.filter(r => !r.agree).map(r => `${r.role}: ${r.argument}`).slice(0,2).join('; ');

        // Round 2 — agents read debate and give final vote
        const round2Results = [];
        for (let i = 0; i < round1Results.length; i++) {
          if (i > 0) await delay(500);
          const agent = round1Results[i];
          const result = await callMiroAgent(groupRoles[i],
            `You are a crypto ${groupRoles[i]}. 
Your initial view: "${agent.argument}" (${agent.agree ? 'AGREE' : 'DISAGREE'} with ${analysis.direction?.toUpperCase()})
Team summary: ${agentMessages.slice(0, 300)}
Best bull argument: ${bullArgs.slice(0, 100)}
Best bear argument: ${bearArgs.slice(0, 100)}
After reading team debate — FINAL answer: should we ${analysis.direction?.toUpperCase()} ${scanCoin}?
Stay with your view unless someone made a VERY strong point.
JSON: {"agree":true/false,"confidence":0-100,"changed":true/false}`
          );
          // If result is null, keep original vote
          round2Results.push(result || { agree: agent.agree, confidence: agent.confidence, changed: false });
        }

        const groupAgree = round2Results.filter(v => v.agree).length;
        const groupChanged = round2Results.filter(v => v.changed).length;
        const groupConf = Math.round(round2Results.reduce((s, v) => s + (v.confidence || 50), 0) / round2Results.length);

        return {
          groupId, agree: groupAgree, total: groupRoles.length,
          changed: groupChanged, confidence: groupConf,
          topBullArg: round1Results.filter(r => r.agree)[0]?.argument || '',
          topBearArg: round1Results.filter(r => !r.agree)[0]?.argument || '',
          pct: Math.round(groupAgree / groupRoles.length * 100),
          roleVotes: round2Results.map((v, i) => ({ role: groupRoles[i], agree: !!v.agree }))
        };
      }

      console.log(`🐟 MiroFish Group Chat — ${NUM_GROUPS} groups of ${AGENTS_PER_GROUP} debating...`);

      // Create MIXED groups — each group has diverse roles to prevent echo chambers
      const groups = Array(NUM_GROUPS).fill(0).map((_, gi) => ({
        id: gi,
        // Each group gets one of each role type — true diversity
        roles: Array(AGENTS_PER_GROUP).fill(0).map((_, ai) => allRoles[ai % allRoles.length]),
        useGroq: false  // Not used anymore — all Haiku
      }));

      // Run all groups in PARALLEL — stagger within each group handles rate limits
      const groupResults = await Promise.all(
        (asukaReact('swarm_thinking'), groups.map(g => runGroupDebate(g.id, g.roles)))
      );

      // Compile group results
      const totalAgree = groupResults.reduce((s, g) => s + g.agree, 0);
      const totalChanged = groupResults.reduce((s, g) => s + g.changed, 0);
      const rawSwarmPct = Math.round(totalAgree / TOTAL_AGENTS * 100);
      // Experience-weighted vote: veteran agents (5+ trades) count by accuracy
      const allVotes = groupResults.flatMap(g => g.roleVotes || []);
      let wSum = 0, wAgree = 0, benched = 0;
      for (const v of allVotes) {
        const track = getAgentAccuracy(v.role);
        // #4 PRUNE: bench chronically-wrong veterans (15+ votes, <38% accurate) — they drag the swarm
        if (track && track.votes >= 15 && track.accuracy < 38) { benched++; continue; }
        // #2 SHARPER SPREAD: square the accuracy so proven agents dominate, weak ones fade
        // 75% → 0.56, 60% → 0.36, 45% → 0.20, rookie → 0.30 flat
        let weight;
        if (!track) weight = 0.30;
        else { const a = track.accuracy / 100; weight = Math.max(0.10, a * a); }
        wSum += weight;
        if (v.agree) wAgree += weight;
      }
      const swarmAgreePct = wSum > 0 ? Math.round(wAgree / wSum * 100) : rawSwarmPct;
      if (benched > 0) console.log(`🪑 Benched ${benched} chronically-wrong agent(s) from this vote`);
      asukaReact(swarmAgreePct >= 65 ? 'swarm_strong' : swarmAgreePct < 50 ? 'swarm_split' : 'swarm_thinking');
      if (swarmAgreePct !== rawSwarmPct) console.log(`🎓 Experience-weighted vote: ${rawSwarmPct}% raw → ${swarmAgreePct}% weighted (veterans count more)`);
      const _swarmVotesForRecord = allVotes;
      const swarmConfidence = Math.round(groupResults.reduce((s, g) => s + g.confidence, 0) / groupResults.length);
      // combinedConfidence calculated below
      const agreeCount = totalAgree;

      // Cross-group insights
      const bestBullArg = groupResults.filter(g => g.pct >= 60).map(g => g.topBullArg)[0] || '';
      const bestBearArg = groupResults.filter(g => g.pct < 40).map(g => g.topBearArg)[0] || '';
      const r1Pct = swarmAgreePct; // for Claude 2 reference
      const r2Pct = swarmAgreePct;
      const changed = totalChanged;

      console.log(`🐟 MiroFish Group Chat Results: ${agreeCount}/${TOTAL_AGENTS} agree (${swarmAgreePct}%) | ${totalChanged} agents changed mind`);
      // Stream the live swarm view — each agent's role + vote + accuracy
      try {
        const swarmAgents = allVotes.map(v => { const t = getAgentAccuracy(v.role); return { role: v.role, agree: !!v.agree, accuracy: t ? Math.round(t.accuracy) : null, trades: t ? t.trades : 0 }; });
        if (dashboardWindow?.webContents && !dashboardWindow.isDestroyed())
          dashboardWindow.webContents.send('swarm-live', { coin: scanCoin, direction: analysis.direction, agreePct: swarmAgreePct, changed: totalChanged, agents: swarmAgents, bullArg: bestBullArg, bearArg: bestBearArg });
      } catch(e) {}
      console.log(`🐟 Group breakdown: ${groupResults.map(g => `G${g.groupId}:${g.pct}%`).join(' ')}`);

      sendIntelEvent({
        type: 'scan',
        source: 'MiroFish Group Chat (8 groups × 10 agents)',
        body: `${analysis.direction?.toUpperCase()} ${scanCoin} — ${agreeCount}/${TOTAL_AGENTS} agree (${swarmAgreePct}%)`,
        note: `${totalChanged} agents changed mind | Best bull: "${bestBullArg}" | Best bear: "${bestBearArg}"`,
        notify: false
      });

      // Skip if swarm disagrees
      // #3 ADAPTIVE THRESHOLD — demand stronger consensus in risky conditions, relax in clean trends
      let voteThreshold = 50;
      const fgNum = parseInt(String(fearGreed).match(/\d+/)?.[0] || '50');
      if (analysis.confidence < 40) voteThreshold += 8;                 // Claude unsure → stricter
      if (fgNum > 78 || fgNum < 22) voteThreshold += 6;                 // sentiment extreme → choppy → stricter
      if (totalChanged > TOTAL_AGENTS * 0.35) voteThreshold += 5;       // lots of mind-changing = uncertainty
      if (btcLead?.block) voteThreshold += 7;                           // fighting BTC → stricter
      if (analysis.confidence >= 70 && fgNum >= 35 && fgNum <= 65) voteThreshold -= 5; // clean trend, calm → relax
      voteThreshold = Math.max(45, Math.min(70, voteThreshold));
      if (swarmAgreePct < voteThreshold) {
        console.log(`❌ MiroFish ${swarmAgreePct}% < ${voteThreshold}% needed (adaptive) — skipping ${analysis.direction} ${scanCoin}`);
        asukaReact('trade_skip');
        logShadowTrade(scanCoin, analysis.direction, analysis.entry, analysis.target, analysis.stopLoss, `MiroFish ${swarmAgreePct}% < ${voteThreshold}% adaptive`, analysis.confidence);
        return;
      }
      console.log(`✅ MiroFish ${swarmAgreePct}% >= ${voteThreshold}% (adaptive threshold) — proceeding`);

      // ── Claude Final Decision (synthesizes Claude 1 + full 3-round debate) ──
      console.log(`🧠 Claude final decision synthesis...`);
      // Calculate combined confidence directly — don't let Claude underweight swarm
      const combinedConfidence = Math.round(
        (analysis.confidence * 0.35) +  // Claude 1: 35%
        (swarmConfidence * 0.40) +       // Swarm confidence: 40%
        (swarmAgreePct * 0.25)           // Swarm agreement %: 25%
      );

      const finalRes = await anthropic.messages.create({
        model: CLAUDE_MODEL,
        max_tokens: 200,
        messages: [{ role: 'user', content: `You are the final decision maker for a crypto trade.

CLAUDE INITIAL ANALYSIS:
- Direction: ${analysis.direction?.toUpperCase()}
- Confidence: ${analysis.confidence}%
- Reason: ${analysis.reason}

MIROFISH DEBATE (${TOTAL_AGENTS} traders, 2 rounds):
- ${agreeCount}/${TOTAL_AGENTS} agree (${swarmAgreePct}%)
- ${changed} changed mind during debate
- Bull argument: "${bestBullArg || 'momentum'}"
- Bear argument: "${bestBearArg || 'downtrend'}"

PRE-CALCULATED CONFIDENCE: ${combinedConfidence}%
(Claude 35% + Swarm quality 40% + Swarm agreement 25%)

MARKET: ${scanCoin} at ${coinPrice}, FG: ${fearGreed}

Your job: decide shouldTrade and confirm/adjust the direction.
Use the pre-calculated confidence — only change it by ±5% max.

JSON only:
{
  "shouldTrade": true/false,
  "direction": "long" or "short",
  "entry": ${analysis.entry},
  "target": number,
  "stopLoss": number,
  "confidence": ${combinedConfidence},
  "reason": "final reason under 15 words"
}` }]
      });

      const finalText = finalRes.content[0].text.trim().replace(/\`\`\`json|\`\`\`/g, '').trim();
      const finalDecision = JSON.parse(finalText);
      // Enforce combined confidence — Claude can't override it wildly
      finalDecision.confidence = Math.round((finalDecision.confidence + combinedConfidence) / 2);

      console.log(`🧠 Claude final: ${finalDecision.shouldTrade ? finalDecision.direction?.toUpperCase() : 'NO TRADE'} ${scanCoin} — ${finalDecision.confidence}% (combined: ${combinedConfidence}%) — ${finalDecision.reason}`);

      if (!finalDecision.shouldTrade) {
        console.log(`❌ Claude final rejected the trade`);
        logShadowTrade(scanCoin, analysis.direction, analysis.entry, analysis.target, analysis.stopLoss, 'Sonnet final reject', analysis.confidence);
        return;
      }

      if (finalDecision.confidence < threshold) {
        console.log(`⏭️ Final confidence ${finalDecision.confidence}% below threshold ${threshold}% — skipping`);
        logShadowTrade(scanCoin, finalDecision.direction, finalDecision.entry || analysis.entry, finalDecision.target, finalDecision.stopLoss, `below threshold ${threshold}%`, finalDecision.confidence);
        // Near-miss → upcoming trade recommendation ping
        if (finalDecision.confidence >= threshold - 8 && loadSettings().upcomingAlerts !== false) {
          sendTelegramNotification(`👀 Watchlist: ${finalDecision.direction?.toUpperCase()} ${scanCoin} forming at ${finalDecision.confidence}% confidence (needs ${threshold}%)\nEntry zone ~$${finalDecision.entry || analysis.entry} | Target $${finalDecision.target || '—'}\nIf the next scan confirms, she takes it — or you can jump early 🎯`).catch(() => {});
        }
        return;
      }
      // ────────────────────────────────────────────────────────────────────

      // ── Smart Trade Calculator — auto TP/SL/scalp/swing ──────────────
      const entryPrice = finalDecision.entry || analysis.entry || 
        parseFloat(coinPrice?.match(/[\$]?([\d,]+\.?\d*)/)?.[1]?.replace(',','') || 0);
      const smartParams = await calculateSmartTrade(
        scanCoin, finalDecision.direction, finalDecision.confidence,
        fearGreed, funding, entryPrice
      );
      // Override with smart parameters
      finalDecision.target = smartParams.target;
      finalDecision.stopLoss = smartParams.stopLoss;
      // ─────────────────────────────────────────────────────────────────

      // ── BTC Lead Gate — alts can't fight BTC's direction ──────────────
      if (btcLead?.block && scanCoin !== 'BTC' && finalDecision.direction === btcLead.block) {
        console.log(`₿ BTC LEAD GATE: blocking ${finalDecision.direction} ${scanCoin} — ${btcLead.summary}`);
        logShadowTrade(scanCoin, finalDecision.direction, finalDecision.entry || analysis.entry, finalDecision.target, finalDecision.stopLoss, 'BTC lead gate', finalDecision.confidence);
        return;
      }

      // ── Chasing Guard — entry already ran toward target? Don't chase ──
      try {
        const _entryRef = finalDecision.entry || analysis.entry;
        const _targetRef = finalDecision.target || analysis.target;
        if (_entryRef && _targetRef && coinPrice) {
          const moveDone = (coinPrice - _entryRef) / (_targetRef - _entryRef);
          if (moveDone > 0.4) {
            console.log(`🏃 CHASING GUARD: ${scanCoin} already ${Math.round(moveDone * 100)}% toward target — skipping late entry`);
            logShadowTrade(scanCoin, finalDecision.direction, coinPrice, _targetRef, finalDecision.stopLoss, 'chasing guard', finalDecision.confidence);
            return;
          }
        }
      } catch(e) {}

      // ── News-Spike Freeze — never enter INTO a violent candle ──────────
      try {
        const spike = await getCandles(scanCoin, '5m', 2);
        if (spike?.length === 2) {
          const spikePct = Math.abs(spike[1].close - spike[1].open) / spike[1].open * 100;
          if (spikePct > 3) {
            console.log(`⚡ NEWS-SPIKE FREEZE: ${scanCoin} moving ${spikePct.toFixed(1)}% THIS 5m candle — wait for dust to settle`);
            logShadowTrade(scanCoin, finalDecision.direction, coinPrice, finalDecision.target, finalDecision.stopLoss, 'news spike freeze', finalDecision.confidence);
            return;
          }
        }
      } catch(e) {}

      // ── Spread Guard — thin book = bad fills ──────────────────────────
      try {
        const spread = await getSpreadPct(scanCoin);
        if (spread !== null && spread > 0.15) {
          console.log(`📏 SPREAD GUARD: ${scanCoin} spread ${spread.toFixed(3)}% too wide — skipping (bad fills)`);
          logShadowTrade(scanCoin, finalDecision.direction, coinPrice, finalDecision.target, finalDecision.stopLoss, 'spread too wide', finalDecision.confidence);
          return;
        }
      } catch(e) {}

      // ── MTF Confirmation Gate (Off/Soft/Hard) ─────────────────────────
      const mtfMode = (settings.mtfMode || 'soft').toLowerCase();
      if (mtfMode !== 'off') {
        const mtf = await getMultiTimeframeSignal(scanCoin, finalDecision.direction).catch(() => null);
        if (mtf) {
          console.log(`🔬 ${mtf.summary}`);
          if (!mtf.isAligned) {
            if (mtfMode === 'hard') {
              console.log(`❌ MTF HARD mode: timeframes mixed — skipping ${finalDecision.direction} ${scanCoin}`);
              logShadowTrade(scanCoin, finalDecision.direction, finalDecision.entry || analysis.entry, finalDecision.target, finalDecision.stopLoss, 'MTF hard reject', finalDecision.confidence);
              return;
            }
            finalDecision.confidence = Math.max(0, finalDecision.confidence - 10);
            console.log(`🔬 MTF soft penalty: confidence → ${finalDecision.confidence}%`);
          }
        }
      }

      // ── Regime Mechanical Rules — regime changes BEHAVIOR not just context ──
      const regimeName = (regime?.regime || '').toLowerCase();
      if (regimeName === 'bear' && finalDecision.direction === 'long') {
        finalDecision.confidence = Math.max(0, finalDecision.confidence - 10);
        console.log(`🐻 Counter-regime long in bear market: confidence → ${finalDecision.confidence}%`);
      } else if (regimeName === 'bull' && finalDecision.direction === 'short') {
        finalDecision.confidence = Math.max(0, finalDecision.confidence - 10);
        console.log(`🐂 Counter-regime short in bull market: confidence → ${finalDecision.confidence}%`);
      } else if ((regimeName === 'bull' && finalDecision.direction === 'long') || (regimeName === 'bear' && finalDecision.direction === 'short')) {
        finalDecision.confidence = Math.min(95, finalDecision.confidence + 5);
      }

      // Re-entry discipline: recently stopped out on this coin → need +5 confidence
      const reentryPenalty = getReentryPenalty(scanCoin);
      if (reentryPenalty) console.log(`🔁 Re-entry discipline: ${scanCoin} stopped out <24h ago — threshold +${reentryPenalty}`);

      // Re-check threshold after adjustments
      if (finalDecision.confidence < threshold + reentryPenalty) {
        console.log(`⏭️ Confidence ${finalDecision.confidence}% below threshold after MTF/regime adjustments — skipping`);
        logShadowTrade(scanCoin, finalDecision.direction, finalDecision.entry || analysis.entry, finalDecision.target, finalDecision.stopLoss, 'below threshold after adjustments', finalDecision.confidence);
        return;
      }

      // ── Conviction Sizing — quality grade gates size ──────────────────
      const qScore = Math.round(finalDecision.confidence * 0.6 + swarmAgreePct * 0.4);
      const qualityGrade = qScore >= 80 ? 'A' : qScore >= 65 ? 'B' : qScore >= 50 ? 'C' : 'D';
      const sizeMultiplier = qualityGrade === 'A' ? 1.0 : qualityGrade === 'B' ? 0.75 : qualityGrade === 'C' ? 0.5 : 0;
      if (sizeMultiplier === 0) {
        console.log(`❌ Quality grade D (score ${qScore}) — not worth the risk, skipping`);
        logShadowTrade(scanCoin, finalDecision.direction, finalDecision.entry || analysis.entry, finalDecision.target, finalDecision.stopLoss, 'quality grade D', finalDecision.confidence);
        return;
      }
      console.log(`💎 Signal quality: ${qualityGrade} (${qScore}) — sizing at ${sizeMultiplier * 100}%`);

      // Check not already in this coin
      const existingTrade = pd.trades.find(t => t.status === 'open' && t.coin === analysis.coin);
      if (existingTrade) {
        if (combinedConfidence > existingTrade.confidence + 15) {
          console.log(`🔄 Higher confidence for ${analysis.coin} (${combinedConfidence}% vs ${existingTrade.confidence}%) — replacing trade`);
          closePaperTrade(existingTrade.id, analysis.entry, 'replaced by higher confidence signal');
        } else {
          console.log(`⏭️ Already have ${analysis.coin} trade at ${existingTrade.confidence}% — skipping`);
          return;
        }
      }

      const signal = {
        coin: analysis.coin,
        direction: finalDecision.direction,
        entry: finalDecision.entry || analysis.entry,
        target: finalDecision.target,
        stopLoss: finalDecision.stopLoss,
        confidence: finalDecision.confidence,
        caller: 'Asuka (Independent)',
        groupName: `Claude→MiroFish→Claude | ${swarmAgreePct}% agree | ${smartParams.mode} mode`,
        messageId: `scan_${Date.now()}`,
        timestamp: Date.now(),
        tradeMode: smartParams.mode,
        trailingLevels: smartParams.trailingLevels,
        partialTp: smartParams.partialTp,
        qualityGrade,
        sizeMultiplier,
        swarmVotes: _swarmVotesForRecord
      };

      // Persist the FULL reasoning for later review (trust/audit)
      saveTradeReplay({
        coin: analysis.coin, direction: finalDecision.direction,
        entry: signal.entry, target: signal.target, stopLoss: signal.stopLoss,
        confidence: finalDecision.confidence, timestamp: signal.timestamp,
        claudeReason: analysis.reason,
        marketBias: analysis.marketBias,
        swarmAgreePct, agentsTotal: TOTAL_AGENTS, agentsChanged: totalChanged,
        bullArg: bestBullArg, bearArg: bestBearArg,
        finalReason: finalDecision.reason || finalDecision.summary || '',
        qualityGrade, mode: smartParams.mode,
        agentVotes: (_swarmVotesForRecord||[]).map(v => ({ role: v.role, agree: !!v.agree })),
        outcome: null
      });

      asukaReact('trade_open', { detail: `${finalDecision.direction?.toUpperCase()} ${analysis.coin}` });
      openPaperTrade(signal);

      // Run scalp scan using main trade as context
      const scalpSettings = loadSettings();
      if (scalpSettings.scalpTrading) {
        setTimeout(() => runScalpScan(signal), 2000);
      }

      if (mainWindow) {
        mainWindow.webContents.send('independent-signal', {
          ...signal,
          reason: `${finalDecision.reason} | ${agreeCount}/${agentTypes.length} swarm agree`
        });
      }

      // Alert via voice
      if (mainWindow) {
        mainWindow.webContents.send('play-audio-text',
          `I spotted a ${analysis.direction} opportunity on ${analysis.coin} with ${analysis.confidence}% confidence. ${analysis.reason}. Opening a paper trade.`
        );
      }
    }
  } catch(e) {
    console.error('Independent scan error:', e.message);
  }
}

// ── runIndependentScan ──
async function runIndependentScan() {
  if (!tradingEnabled()) return; // companion mode — no trading
  _lastScanHeartbeat = Date.now();
  const devOv = getDevOverrides();
  if (_globalPauseMain || devOv.pauseMain) { console.log('⏸️ Main scanner paused by dev'); return; }
  const settings = loadSettings();
  if (!settings.independentScanner) return;
  if (!settings.autoPaperTrade) return;

  console.log('🔍 Running independent market scan...');

  try {
    // Scan selected coins (default BTC, ETH, SOL, BNB)
    const settings = loadSettings();
    let coinsToScan = settings.tradingCoins || ['BTC', 'ETH', 'SOL', 'BNB'];
    // Dev panel coin override preset takes priority: "2"=BTC/ETH, "3"=BTC/ETH/SOL, "5"=first 5, or "BTC,ETH,..." list
    if (devOv.coinOverride && devOv.coinOverride !== 'all') {
      const raw = String(devOv.coinOverride).trim();
      let ov = null;
      if (raw === '2') ov = ['BTC', 'ETH'];
      else if (raw === '3') ov = ['BTC', 'ETH', 'SOL'];
      else if (/^\d+$/.test(raw)) ov = coinsToScan.slice(0, parseInt(raw));
      else ov = raw.split(',').map(c => c.trim().toUpperCase()).filter(Boolean);
      if (ov && ov.length) {
        coinsToScan = ov;
        console.log(`🔧 Dev coin override active: scanning only ${ov.join(', ')}`);
      }
    }
    
    for (const scanCoin of coinsToScan) {
      await scanCoinForTrade(scanCoin);
    }
  } catch(e) {
    console.error('Independent scan error:', e.message);
  }
}

// ── startIndependentScanner ──
function startIndependentScanner() {
  if (independentScanInterval) clearInterval(independentScanInterval);
  const settings = loadSettings();
  const intervalMinutes = getEffectiveScanInterval();
  _lastEffectiveInterval = intervalMinutes;
  independentScanInterval = setInterval(runIndependentScan, intervalMinutes * 60 * 1000);
  console.log(`🔍 Independent market scanner started (every ${intervalMinutes} min — tier+dev enforced)`);
  if (settings.independentScanner) {
    setTimeout(runIndependentScan, 5000);
  }
  if (scalpScanInterval) clearInterval(scalpScanInterval);
  scalpScanInterval = setInterval(runIndependentScalpScan, 5 * 60 * 1000);
  if (settings.scalpTrading) setTimeout(runIndependentScalpScan, 15000);
  console.log('⚡ Independent scalp scanner started (every 5 min)');
}

// ── runIndependentScalpScan ──
async function runIndependentScalpScan() {
  if (!tradingEnabled()) return; // companion mode
  const devOv = getDevOverrides();
  if (_globalPauseScalp || devOv.pauseScalp) { return; }
  const tier = getUserTier();
  if (!tier.scalp_enabled) { return; } // Tier enforcement: Starter has no scalp
  const settings = loadSettings();
  if (!settings.scalpTrading) return;
  if (!settings.autoPaperTrade) return;

  if (settings.precisionScanner !== false) {
    return await runPrecisionIndependentScalp(precisionScalpDeps());
  }

  const pd = loadPaperTrades();
  const coins = settings.scalpCoins || settings.tradingCoins || ['BTC', 'ETH', 'SOL'];
  const scalpLeverage = settings.scalpLeverage || 10;
  const scalpSize = settings.scalpSize || 50;
  const scalpDuration = settings.scalpDuration || 30;
  const scalpThreshold = settings.scalpThreshold || 55;
  const maxScalps = settings.maxScalpTrades || 3;

  // Check total open scalps
  const totalOpenScalps = pd.trades.filter(t => t.status === 'open' && t.isScalp).length;
  if (totalOpenScalps >= maxScalps) {
    console.log(`⚡ Scalp scan skipped — max scalps reached (${totalOpenScalps}/${maxScalps})`);
    return;
  }

  // Get lessons context for smarter decisions
  const lessonsCtx = buildLessonsContext();

  // Get market data once for all coins
  let fearGreed = 50, funding = {};
  try { 
    const fg = await getFearGreed();
    fearGreed = fg;
    // Cache for hard block in openPaperTrade
    const fgNum = parseInt(fg?.match(/\d+/)?.[0] || 50);
    global._cachedFearGreed = fgNum;
  } catch(e) {}

  console.log('⚡ Running scalp scan (Haiku→5 agents→Sonnet pipeline)...');

  const delay = ms => new Promise(r => setTimeout(r, ms));

  for (const coin of coins) {
    try {
      // Reload fresh each coin
      const freshPd = loadPaperTrades();
      const openScalps = freshPd.trades.filter(t => t.status === 'open' && t.isScalp).length;
      if (openScalps >= maxScalps) break;

      const existingScalp = freshPd.trades.find(t =>
        t.status === 'open' && t.coin === coin && t.isScalp
      );
      if (existingScalp) continue;

      // Check cooldown
      const cooldown = isCoinOnCooldown(coin);
      if (cooldown) { console.log(`⏰ Scalp skipped: ${coin} on cooldown (${cooldown}min)`); continue; }

      const mainTrade = freshPd.trades.find(t =>
        t.status === 'open' && t.coin === coin && !t.isScalp
      );

      const priceStr = await getCryptoPrice(coin.toLowerCase());
      const priceMatch = priceStr?.match(/[\$]?([\d,]+\.?\d*)/);
      if (!priceMatch) continue;
      const currentPrice = parseFloat(priceMatch[1].replace(',', ''));

      // Get extra signals for smarter scalp decisions
      const settings2 = loadSettings();
      const scalpIndicators = settings2.scalpIndicators || { rsi: true, bb: true, sr: true, ob: true };
      
      const [lsRatio, liq, vol, scalpRsi, scalpBb, scalpSr, scalpOb, scalpVwap, scalpStoch, scalpEma, scalpIchi] = await Promise.all([
        getLongShortRatio(coin).catch(() => null),
        getLiquidationZones(coin).catch(() => null),
        getVolumeAnalysis(coin).catch(() => null),
        scalpIndicators.rsi !== false ? getCandles(coin, '15m', 30).then(c => c ? `RSI(${settings2.rsiPeriod||14}) 15m: ${calcRSI(c, settings2.rsiPeriod||14)}` : null).catch(() => null) : null,
        scalpIndicators.bb !== false ? getCandles(coin, '15m', 25).then(c => {
          if (!c) return null;
          const bb = calcBollingerBands(c, 20, 2);
          if (!bb) return null;
          const price = c[c.length-1].close;
          if (price <= bb.lower * 1.001) return `BB: Price at LOWER band — oversold bounce signal`;
          if (price >= bb.upper * 0.999) return `BB: Price at UPPER band — overbought reversal signal`;
          return `BB: Mid band (upper=$${bb.upper.toFixed(2)} lower=$${bb.lower.toFixed(2)})`;
        }).catch(() => null) : null,
        scalpIndicators.sr !== false ? getCandles(coin, '15m', 50).then(c => {
          if (!c) return null;
          const sr = calcSupportResistance(c);
          if (!sr.nearestSupport) return null;
          return `S/R: Support=$${sr.nearestSupport.toFixed(2)} (${sr.distToSupport}% away) | Resistance=$${sr.nearestResistance?.toFixed(2)} (${sr.distToResistance}% away)`;
        }).catch(() => null) : null,
        scalpIndicators.ob !== false ? getOrderBook(coin).catch(() => null) : null,
        scalpIndicators.vwap !== false ? getVWAP(coin).catch(() => null) : null,
        scalpIndicators.stochRsi !== false ? getCandles(coin, '15m', 50).then(c => {
          if (!c) return null;
          const sr = calcStochRSI(c, settings2.rsiPeriod||14);
          return sr ? sr.summary : null;
        }).catch(() => null) : null,
        scalpIndicators.emaCross !== false ? getCandles(coin, '15m', 50).then(c => {
          if (!c) return null;
          const ec = detectEMACross(c, 9, 21);
          return ec?.crossedUp || ec?.crossedDown ? ec.summary : null;
        }).catch(() => null) : null,
        scalpIndicators.ichimoku !== false ? getCandles(coin, '1h', 120).then(c => {
          if (!c) return null;
          const ichi = calcIchimoku(c, { tenkan: settings2.ichimokuTenkan||9, kijun: settings2.ichimokuKijun||26, senkouB: 52 });
          return ichi ? `Ichimoku: ${ichi.aboveCloud ? '✅ Above cloud (bullish)' : ichi.belowCloud ? '❌ Below cloud (bearish)' : '⚠️ In cloud'} | ${ichi.overallBias}` : null;
        }).catch(() => null) : null
      ]);
      
      // Additional scalp signals
      const [scalpCVD, scalpBtcLead] = await Promise.all([
        getCVD(coin).catch(() => null),
        coin !== 'BTC' ? getBTCLeadSignal().catch(() => null) : Promise.resolve(null)
      ]);
      const [scalpFunding, scalpPivot] = await Promise.all([
        scalpIndicators.fundingExtreme !== false ? getFundingRateExtreme(coin).catch(() => null) : null,
        scalpIndicators.pivots !== false ? getPivotPoints(coin).catch(() => null) : null
      ]);

      // ATR for scalp sizing
      let scalpATRInfo = null;
      if (scalpIndicators.atr !== false) {
        const atrC = await getCandles(coin, '15m', 30).catch(() => null);
        if (atrC) {
          const atrVal = calcATR(atrC, settings2.rsiPeriod || 14);
          if (atrVal) scalpATRInfo = `ATR(15m): $${atrVal.toFixed(4)} — ${(atrVal/currentPrice*100).toFixed(3)}% volatility`;
        }
      }

      const extraSignals = [
        lsRatio, liq, vol, scalpRsi, scalpBb, scalpSr, scalpOb, scalpVwap, scalpStoch, scalpEma, scalpIchi,
        scalpATRInfo,
        scalpFunding?.extreme ? scalpFunding.summary : null,
        scalpPivot ? `Pivots: PP=$${scalpPivot.PP} | ${scalpPivot.abovePivot ? 'Above PP bullish' : 'Below PP bearish'}` : null,
        scalpCVD?.summary || null,
        scalpBtcLead?.summary || null
      ].filter(Boolean).join('\n');
      const vwapSignal = extraSignals;

      // Today's performance on this coin
      const todayTrades = freshPd.trades.filter(t =>
        t.coin === coin &&
        t.status !== 'open' &&
        t.closeTime > Date.now() - 86400000
      );
      const todayWins = todayTrades.filter(t => t.pnl > 0).length;
      const todayLosses = todayTrades.filter(t => t.pnl <= 0).length;
      const todayPnl = todayTrades.reduce((s, t) => s + (t.pnl || 0), 0);

      const mainContext = mainTrade
        ? `MAIN TRADE: ${mainTrade.direction?.toUpperCase()} ${coin} at $${mainTrade.entry} | Target: $${mainTrade.target} | SL: $${mainTrade.stopLoss} | Currently: ${mainTrade.unrealizedPnl >= 0 ? 'WINNING' : 'LOSING'}`
        : 'No main trade open';

      const performanceCtx = `Today on ${coin}: ${todayWins}W/${todayLosses}L, P&L: $${todayPnl.toFixed(2)}`;

      // ── STEP 1: Scout (Sonnet) ───────────────────────────────────────
      let scoutResult = null;
      try {
        const scoutRes = await anthropic.messages.create({
          model: SCANNER_AGENT_MODEL,
          max_tokens: 200,
          messages: [{ role: 'user', content: `You are a crypto scalp scout. Find quick trading opportunities.

COIN: ${coin} at $${currentPrice}
Fear & Greed: ${fearGreed}
${mainContext}
${performanceCtx}

MARKET SIGNALS:
${extraSignals || 'No extra signals'}

${lsRatio?.includes('TOO MANY LONGS') ? 'SHORT bias: crowded longs' : ''}
${lsRatio?.includes('TOO MANY SHORTS') ? 'LONG bias: crowded shorts' : ''}
${vol?.includes('SPIKE') ? '🔥 High volume: trade with momentum, normal size' : ''}
${vol?.includes('Low volume') ? '😴 Low volume: use SMALL scalp ($20-30 max), tight TP 0.2-0.3%, still scalp if direction clear' : ''}
${fearGreed < 20 ? 'Extreme Fear: short bias preferred' : ''}

${lessonsCtx ? 'RULES:\n' + lessonsCtx : ''}

Is there a scalp opportunity RIGHT NOW?
TP: 0.3-1.5% | SL: 0.2-0.8% | Max 30 min

JSON only: {"shouldScalp":true/false,"direction":"long"or"short","entry":${currentPrice},"target":number,"stopLoss":number,"confidence":0-100,"reason":"under 8 words"}` }]
        });
        const raw = scoutRes.content[0].text.trim();
        const m = raw.match(/\{[\s\S]*\}/);
        if (m) scoutResult = JSON.parse(m[0]);
      } catch(e) {
        if (e.status === 429) await delay(3000);
        continue;
      }

      if (!scoutResult?.shouldScalp || scoutResult.confidence < 45) {
        console.log(`⚡ Scout: no opportunity on ${coin} (${scoutResult?.confidence || 0}%)`);
        continue;
      }

      console.log(`⚡ Scout found: ${scoutResult.direction?.toUpperCase()} ${coin} ${scoutResult.confidence}% — ${scoutResult.reason}`);
      const scalpSetupHistory = getSimilarSetupHistory(coin, scoutResult.direction); // #5 free

      // ── STEP 2: 5 Agent Debate ───────────────────────────────────────
      const agentRoles = [
        'technical analyst',
        'momentum trader',
        'risk manager',
        'contrarian trader',
        'sentiment analyst'
      ];

      const agentResults = [];
      for (let i = 0; i < agentRoles.length; i++) {
        if (i > 0) await delay(400);
        try {
          const aRes = await anthropic.messages.create({
            model: SCANNER_AGENT_MODEL,
            max_tokens: 180,
            messages: [{ role: 'user', content: `You are a crypto ${agentRoles[i]}.

Scout proposes: ${scoutResult.direction?.toUpperCase()} ${coin} at $${currentPrice}
Target: $${scoutResult.target} (${((Math.abs(scoutResult.target - currentPrice)/currentPrice)*100).toFixed(2)}% away)
SL: $${scoutResult.stopLoss} (${((Math.abs(scoutResult.stopLoss - currentPrice)/currentPrice)*100).toFixed(2)}% away)
Scout reason: "${scoutResult.reason}"
Scout confidence: ${scoutResult.confidence}%
Fear & Greed: ${fearGreed}
Today on ${coin}: ${todayWins}W/${todayLosses}L
${scalpSetupHistory ? 'SETUP HISTORY: ' + scalpSetupHistory : ''}

${lessonsCtx ? 'LEARNED RULES: ' + lessonsCtx.slice(0, 300) : ''}


IMPORTANT: Scout has already analyzed market data. 
If scout confidence is 65%+, default to AGREE unless you have a SPECIFIC strong reason to disagree.
Disagreeing without reason = bad analysis.
Consider: Does the direction make sense given market conditions?

JSON: {"agree":true/false,"confidence":0-100,"argument":"specific reason 8 words"}` }]
          });
          const raw2 = aRes.content[0].text.trim();
          const m2 = raw2.match(/\{[\s\S]*\}/);
          if (m2) agentResults.push({ ...JSON.parse(m2[0]), role: agentRoles[i] });
          else agentResults.push({ agree: false, confidence: 50, argument: 'unclear', role: agentRoles[i] });
        } catch(e) {
          if (e.status === 429) await delay(3000);
          agentResults.push({ agree: false, confidence: 50, argument: 'rate limited', role: agentRoles[i] });
        }
      }

      const agreeCount = agentResults.filter(a => a.agree).length;
      const avgConf = Math.round(agentResults.reduce((s, a) => s + a.confidence, 0) / agentResults.length);
      const agentSummary = agentResults.map(a => `${a.role}: "${a.argument}" (${a.agree ? 'AGREE' : 'DISAGREE'})`).join('\n');

      // #2 EXPERIENCE WEIGHTING — proven scalp agents count more (squared accuracy)
      let sw = 0, swAgree = 0, scalpBenched = 0;
      for (const a of agentResults) {
        const track = getAgentAccuracy(a.role);
        if (track && track.votes >= 15 && track.accuracy < 38) { scalpBenched++; continue; } // #4-lite: bench chronic losers
        let weight;
        if (!track) weight = 0.30;
        else { const acc = track.accuracy / 100; weight = Math.max(0.10, acc * acc); }
        sw += weight;
        if (a.agree) swAgree += weight;
      }
      const weightedAgreePct = sw > 0 ? Math.round(swAgree / sw * 100) : Math.round(agreeCount / 5 * 100);
      if (scalpBenched) console.log(`🪑 Scalp benched ${scalpBenched} chronic-loss agent(s)`);

      // #3 ADAPTIVE THRESHOLD (lighter than main) — base 40% weighted, stricter when risky
      let scalpThreshold = 40;
      const sFg = parseInt(String(fearGreed).match(/\d+/)?.[0] || '50');
      if (scoutResult.confidence < 55) scalpThreshold += 8;        // weak scout → stricter
      if (sFg > 80 || sFg < 20) scalpThreshold += 6;               // extreme sentiment → choppy
      if (todayLosses >= 2 && todayLosses > todayWins) scalpThreshold += 6; // bad day on this coin → tighten
      if (scoutResult.confidence >= 72) scalpThreshold -= 5;       // strong scout → relax
      scalpThreshold = Math.max(35, Math.min(60, scalpThreshold));

      console.log(`⚡ Agents: ${agreeCount}/5 raw, ${weightedAgreePct}% weighted on ${scoutResult.direction?.toUpperCase()} ${coin} (need ${scalpThreshold}%)`);

      if (weightedAgreePct < scalpThreshold || agreeCount < 2) {
        console.log(`⚡ Scalp rejected: ${weightedAgreePct}% weighted < ${scalpThreshold}% (or <2 raw) — skipping ${coin}`);
        logShadowTrade(coin, scoutResult?.direction, scoutResult?.entry, scoutResult?.target, scoutResult?.stopLoss, `scalp ${weightedAgreePct}% < ${scalpThreshold}%`, scoutResult?.confidence);
        continue;
      }

      // ── STEP 3: Sonnet Final Decision ────────────────────────────────
      let finalDecision = null;
      try {
        await delay(500);
        const finalRes = await anthropic.messages.create({
          model: CLAUDE_MODEL,
          max_tokens: 200,
          messages: [{ role: 'user', content: `You are the final decision maker for a scalp trade.

SCOUT PROPOSAL: ${scoutResult.direction?.toUpperCase()} ${coin}
Price: $${currentPrice} | Target: $${scoutResult.target} | SL: $${scoutResult.stopLoss}
Scout confidence: ${scoutResult.confidence}%

5 AGENT DEBATE (${agreeCount}/5 agree):
${agentSummary}

USER CONTEXT:
Balance: $${freshPd.balance?.toFixed(2)}
Today on ${coin}: ${todayWins}W/${todayLosses}L ($${todayPnl.toFixed(2)})
Open scalps: ${openScalps}/${maxScalps}
${mainContext}
Fear & Greed: ${fearGreed}

LEARNED RULES:
${lessonsCtx || 'No lessons yet'}

Combined confidence: ${Math.round((scoutResult.confidence * 0.3) + (avgConf * 0.4) + (agreeCount / 5 * 100 * 0.3))}%

Should we execute this scalp? Consider:
- Agent consensus (${agreeCount}/5)
- Today performance on this coin
- Learned rules from past trades
- Risk vs reward

JSON only:
{
  "execute": true/false,
  "direction": "${scoutResult.direction}",
  "entry": ${currentPrice},
  "target": number,
  "stopLoss": number,
  "confidence": 0-100,
  "reason": "final reason under 12 words",
  "sizeMultiplier": 0.5-1.5
}` }]
        });

        const raw3 = finalRes.content[0].text.trim().replace(/\`\`\`json|\`\`\`/g, '').trim();
        finalDecision = JSON.parse(raw3);
      } catch(e) {
        console.log(`⚡ Sonnet error on ${coin}: ${e.message?.slice(0, 60)}`);
        continue;
      }

      if (!finalDecision?.execute) {
        console.log(`⚡ Sonnet rejected ${coin}: ${finalDecision?.reason}`);
        logShadowTrade(coin, scoutResult?.direction, scoutResult?.entry, scoutResult?.target, scoutResult?.stopLoss, 'scalp Sonnet reject', scoutResult?.confidence);
        continue;
      }

      const threshold = settings.scalpThreshold || 55;
      // On low volume, lower threshold slightly (small scalps are fine)
      const isLowVolNow = vol?.includes('Low volume') || getTimeSignal()?.includes('Weekend');
      const effectiveThreshold = isLowVolNow ? Math.max(45, threshold - 10) : threshold;
      if (finalDecision.confidence < effectiveThreshold) {
        console.log(`⚡ Confidence ${finalDecision.confidence}% below threshold ${effectiveThreshold}% (${isLowVolNow ? 'low vol adjusted' : 'normal'}) — skipping ${coin}`);
        continue;
      }

      // ── STEP 4: Execute ──────────────────────────────────────────────
      // Auto-reduce scalp size on low volume / weekend
      const isLowVol = vol?.includes('Low volume') || getTimeSignal()?.includes('Weekend');
      const volMultiplier = isLowVol ? 0.4 : 1; // 40% size on low volume
      const adjustedSize = Math.max(10, Math.round(scalpSize * (finalDecision.sizeMultiplier || 1) * volMultiplier));
      if (isLowVol) console.log(`📉 Low volume scalp: size reduced to $${adjustedSize}`);

      const scalpSignal = {
        coin,
        direction: finalDecision.direction,
        entry: finalDecision.entry || currentPrice,
        target: finalDecision.target,
        stopLoss: finalDecision.stopLoss,
        confidence: finalDecision.confidence,
        leverage: scalpLeverage,
        size: adjustedSize,
        caller: 'Asuka (Scalp)',
        groupName: `Scalp | Scout+${agreeCount}/5 agents+Sonnet | ${scoutResult.reason}`,
        messageId: `scalp_${Date.now()}`,
        timestamp: Date.now(),
        isScalp: true,
        scalpExpiry: Date.now() + (scalpDuration * 60 * 1000),
      };

      await openPaperTrade(scalpSignal);
      console.log(`⚡ Scalp executed: ${finalDecision.direction?.toUpperCase()} ${coin} ${finalDecision.confidence}% — ${finalDecision.reason}`);

      sendIntelEvent({
        type: 'signal',
        source: `⚡ Scalp (${agreeCount}/5 agents)`,
        body: `${finalDecision.direction?.toUpperCase()} ${coin} — Scout+Agents+Sonnet agreed`,
        note: `${finalDecision.reason} | ${finalDecision.confidence}% confidence | Auto-closes ${scalpDuration}min`,
        notify: true
      });

      // Small delay between coins
      await delay(500);

    } catch(e) {
      console.error(`⚡ Scalp scan error on ${coin}:`, e.message?.slice(0, 80));
    }
  }
}

// ── runScalpScan ──
async function runScalpScan(mainTrade) {
  const settings = loadSettings();
  if (!settings.scalpTrading) return;
  if (!settings.autoPaperTrade) return;

  const pd = loadPaperTrades();
  
  // Check if already have scalp open for this coin
  const existingScalp = pd.trades.find(t => 
    t.status === 'open' && 
    t.coin === mainTrade.coin && 
    t.isScalp === true
  );
  if (existingScalp) return;

  if (settings.precisionScanner !== false) {
    return await runPrecisionScalpForCoin(mainTrade.coin, precisionScalpDeps(), { mainTrade });
  }

  const scalpLeverage = settings.scalpLeverage || 20;
  const scalpSize = settings.scalpSize || (pd.balance * 0.01); // 1% default
  const scalpDuration = settings.scalpDuration || 30; // minutes

  try {
    // Get current price
    const priceStr = await getCryptoPrice(mainTrade.coin.toLowerCase());
    const priceMatch = priceStr?.match(/[\$]?([\d,]+\.?\d*)/);
    if (!priceMatch) return;
    const currentPrice = parseFloat(priceMatch[1].replace(',', ''));

    // 10 smart agents find scalp opportunity using main trade as context
    const agentRoles = [
      'scalp specialist', 'technical analyst', 'momentum trader',
      'contrarian trader', 'pattern trader', 'funding specialist',
      'whale watcher', 'sentiment trader', 'risk manager', 'news trader'
    ];

    const scalpPrompt = (role) => `You are a crypto ${role} finding SCALP opportunities.

MAIN TRADE CONTEXT:
Coin: ${mainTrade.coin}
Direction: ${mainTrade.direction?.toUpperCase()} (swing trade)
Entry: $${mainTrade.entry}
Target: $${mainTrade.target}
SL: $${mainTrade.stopLoss}
Confidence: ${mainTrade.confidence}%

CURRENT MARKET:
Price: $${currentPrice}
Main trade P&L direction: ${mainTrade.direction === 'long' ? 'going up' : 'going down'}

Find the BEST scalp trade RIGHT NOW:
- Can be SAME direction as main (momentum scalp)
- Can be OPPOSITE direction (counter-trend scalp)
- Must be quick: TP 0.5-2%, SL 0.3-1%
- Must close within ${scalpDuration} minutes

JSON only:
{
  "shouldScalp": true/false,
  "direction": "long" or "short",
  "entry": ${currentPrice},
  "target": number,
  "stopLoss": number,
  "confidence": 0-100,
  "reason": "under 10 words",
  "expectedDuration": "5-30 minutes"
}`;

    // Run 10 agents in parallel
    const delay = ms => new Promise(r => setTimeout(r, ms));
    const agentResults = [];
    
    for (let i = 0; i < agentRoles.length; i++) {
      if (i > 0) await delay(300);
      try {
        const res = await anthropic.messages.create({
          model: SCANNER_AGENT_MODEL,
          max_tokens: 200,
          messages: [{ role: 'user', content: scalpPrompt(agentRoles[i]) + '\n\nJSON only.' }]
        });
        const raw = res.content[0].text.trim();
        const jsonMatch = raw.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const result = JSON.parse(jsonMatch[0]);
          agentResults.push({ ...result, role: agentRoles[i] });
        }
      } catch(e) {
        if (e.status === 429) await delay(3000);
      }
    }

    if (!agentResults.length) return;

    // Find best scalp opportunity
    const scalpSuggestions = agentResults.filter(a => a.shouldScalp && a.confidence >= 60);
    if (scalpSuggestions.length < 3) {
      console.log(`⚡ Scalp: only ${scalpSuggestions.length}/10 agents see opportunity — skipping`);
      return;
    }

    // Average confidence and pick majority direction
    const avgConf = Math.round(scalpSuggestions.reduce((s, a) => s + a.confidence, 0) / scalpSuggestions.length);
    const longVotes = scalpSuggestions.filter(a => a.direction === 'long').length;
    const shortVotes = scalpSuggestions.filter(a => a.direction === 'short').length;
    const scalpDirection = longVotes >= shortVotes ? 'long' : 'short';

    // ₿ BTC Lead Gate — scalps follow BTC hardest on short timeframes
    const btcLeadScalp = coin !== 'BTC' ? await getBTCLeadSignal().catch(() => null) : null;
    if (btcLeadScalp?.block && btcLeadScalp.block === scalpDirection) {
      console.log(`₿ SCALP BTC GATE: blocking ${scalpDirection} ${coin} — ${btcLeadScalp.summary}`);
      logShadowTrade(coin, scalpDirection, null, null, null, 'scalp BTC lead gate', avgConf);
      return;
    }

    // Claude final scalp decision
    const finalRes = await anthropic.messages.create({
      model: SCANNER_AGENT_MODEL,
      max_tokens: 220,
      messages: [{ role: 'user', content: `You are deciding on a scalp trade.

MAIN TRADE: ${mainTrade.direction?.toUpperCase()} ${mainTrade.coin} swing
SCALP AGENTS: ${scalpSuggestions.length}/10 see opportunity
Direction votes: ${longVotes} LONG vs ${shortVotes} SHORT
Avg confidence: ${avgConf}%
Best reason: "${scalpSuggestions[0]?.reason}"
Current price: $${currentPrice}
Max duration: ${scalpDuration} min

Approve this scalp? JSON only:
{
  "approve": true/false,
  "direction": "${scalpDirection}",
  "entry": ${currentPrice},
  "target": number,
  "stopLoss": number,
  "confidence": 0-100,
  "reason": "under 10 words"
}` }]
    });

    const finalRaw = finalRes.content[0].text.trim();
    const finalMatch = finalRaw.match(/\{[\s\S]*\}/);
    if (!finalMatch) return;
    const finalDecision = JSON.parse(finalMatch[0]);

    if (!finalDecision.approve || finalDecision.confidence < 60) {
      console.log(`⚡ Scalp rejected by Claude: ${finalDecision.reason}`);
      return;
    }

    // Open scalp trade
    const scalpSignal = {
      coin: mainTrade.coin,
      direction: finalDecision.direction,
      entry: finalDecision.entry || currentPrice,
      target: finalDecision.target,
      stopLoss: finalDecision.stopLoss,
      confidence: finalDecision.confidence,
      caller: 'Asuka (Scalp)',
      groupName: `Scalp | ${scalpSuggestions.length}/10 agents | ${scalpDirection === mainTrade.direction ? 'With trend' : 'Counter trend'}`,
      messageId: `scalp_${Date.now()}`,
      timestamp: Date.now(),
      isScalp: true,
      scalpExpiry: Date.now() + (scalpDuration * 60 * 1000),
      leverage: scalpLeverage,
      size: scalpSize
    };

    const trade = await openPaperTrade(scalpSignal);
    console.log(`⚡ Scalp opened: ${finalDecision.direction?.toUpperCase()} ${mainTrade.coin} — ${finalDecision.confidence}% — ${finalDecision.reason}`);

    sendIntelEvent({
      type: 'signal',
      source: '⚡ Scalp Trade',
      body: `${finalDecision.direction?.toUpperCase()} ${mainTrade.coin} scalp — ${scalpSuggestions.length}/10 agents agree`,
      note: `${finalDecision.reason} | Auto-closes in ${scalpDuration} min | ${finalDecision.confidence}% confidence`,
      notify: true
    });

  } catch(e) {
    console.error('Scalp scan error:', e.message);
  }
}

// ── runDailyTradeBot ──
async function runDailyTradeBot() {
  const settings = loadSettings();
  if (!settings.dailyTradeEnabled) return;
  if (!settings.autoPaperTrade) return;

  console.log('📅 Running Daily Trade Bot...');

  const coins = settings.dayTradeCoins || settings.tradingCoins || ['BTC', 'ETH', 'SOL', 'DOGE', 'BNB'];
  const period = settings.dailyRSIPeriod || 14;
  const powerOnly = settings.dailyPowerOnly !== false; // default true
  const leverage = settings.dailyLeverage || 3;
  const size = settings.dailyTradeSize || 1000;
  const maxTrades = settings.dailyMaxTrades || 1;

  // Check how many day trades already open
  const pd = loadPaperTrades();
  const openDayTrades = pd.trades.filter(t => t.status === 'open' && t.isDayTrade);
  if (openDayTrades.length >= maxTrades) {
    console.log(`📅 Daily bot: max day trades reached (${openDayTrades.length}/${maxTrades})`);
    return;
  }

  // Get FG for context
  const fg = global._cachedFearGreed || 50;
  const lessonsCtx = buildLessonsContext();

  // Scan each coin
  const signals = [];
  for (const coin of coins) {
    try {
      // Skip if already have day trade on this coin
      const existingDayTrade = pd.trades.find(t =>
        t.status === 'open' && t.coin === coin && t.isDayTrade
      );
      if (existingDayTrade) continue;

      const rsi = await getDailyRSI(coin, period);
      if (rsi === null) continue;

      const tier = getDailySignalTier(rsi, settings);
      const direction = getSignalDirection(tier);

      console.log(`📅 ${coin} Daily RSI: ${rsi?.toFixed(2)} → ${tier}`);

      // Skip neutral
      if (!direction) continue;

      // Skip non-power signals if powerOnly mode
      if (powerOnly && (tier === 'Buy' || tier === 'Sell')) {
        console.log(`📅 ${coin}: skipping ${tier} (Power Only mode enabled)`);
        continue;
      }

      signals.push({ coin, rsi, tier, direction });
    } catch(e) {
      console.error(`📅 Daily RSI error ${coin}:`, e.message?.slice(0, 50));
    }
  }

  if (!signals.length) {
    console.log('📅 Daily bot: no signals today — market neutral');
    // Save empty signals
    saveDailySignals({
      signals: {},
      lastUpdated: Date.now(),
      date: new Date().toISOString().split('T')[0]
    });
    return;
  }

  // Sort by signal strength (Power first, then by RSI extremity)
  signals.sort((a, b) => {
    const strength = { 'Power Buy': 3, 'Power Sell': 3, 'Buy': 1, 'Sell': 1 };
    if (strength[b.tier] !== strength[a.tier]) return strength[b.tier] - strength[a.tier];
    // More extreme RSI = stronger signal
    const aExtreme = Math.min(a.rsi, 100 - a.rsi);
    const bExtreme = Math.min(b.rsi, 100 - b.rsi);
    return aExtreme - bExtreme;
  });

  // Save daily signals for display
  const signalMap = {};
  for (const s of signals) {
    signalMap[s.coin] = { rsi: s.rsi?.toFixed(2), tier: s.tier, direction: s.direction };
  }
  saveDailySignals({
    signals: signalMap,
    lastUpdated: Date.now(),
    date: new Date().toISOString().split('T')[0]
  });

  // Execute trades for strongest signals
  const delay = ms => new Promise(r => setTimeout(r, ms));
  let tradesOpened = 0;

  for (const signal of signals) {
    if (tradesOpened + openDayTrades.length >= maxTrades) break;

    try {
      // Get current price
      const priceStr = await getCryptoPrice(signal.coin.toLowerCase());
      const priceMatch = priceStr?.match(/[\$]?([\d,]+\.?\d*)/);
      if (!priceMatch) continue;
      const currentPrice = parseFloat(priceMatch[1].replace(',', ''));

      // Claude makes the final decision with context
      await delay(1000);
      const claudeRes = await anthropic.messages.create({
        model: CLAUDE_MODEL,
        max_tokens: 200,
        messages: [{ role: 'user', content: `You are managing a DAILY TRADE for ${signal.coin}.

DAILY RSI SIGNAL:
Coin: ${signal.coin}
Daily RSI: ${signal.rsi?.toFixed(2)} (Period: ${period})
Signal: ${signal.tier}
Direction: ${signal.direction?.toUpperCase()}
Current Price: $${currentPrice}
Fear & Greed: ${fg}

CONTEXT:
${lessonsCtx || 'No lessons yet'}

This is a DAY TRADE — holds hours to days.
Use wider TP (5-15%) and SL (2-3%).
Confirm the signal or reject if market conditions are against it.

JSON only:
{
  "execute": true/false,
  "direction": "${signal.direction}",
  "entry": ${currentPrice},
  "target": number,
  "stopLoss": number,
  "confidence": 0-100,
  "reason": "under 12 words"
}` }]
      });

      const raw = claudeRes.content[0].text.replace(/```json|```/g, '').trim();
      const decision = JSON.parse(raw);

      if (!decision.execute) {
        console.log(`📅 Claude rejected ${signal.coin} day trade: ${decision.reason}`);
        continue;
      }

      // Open the day trade
      const daySignal = {
        coin: signal.coin,
        direction: decision.direction,
        entry: decision.entry || currentPrice,
        target: decision.target,
        stopLoss: decision.stopLoss,
        confidence: decision.confidence,
        leverage,
        size,
        caller: 'Asuka (Daily Trade)',
        groupName: `Daily Trade | ${signal.tier} | RSI ${signal.rsi?.toFixed(1)}`,
        messageId: `daily_${Date.now()}`,
        timestamp: Date.now(),
        isDayTrade: true,
        dailyRSI: signal.rsi,
        dailyTier: signal.tier
      };

      await openPaperTrade(daySignal);
      tradesOpened++;

      console.log(`📅 Day trade opened: ${signal.direction?.toUpperCase()} ${signal.coin} | ${signal.tier} | RSI ${signal.rsi?.toFixed(1)} | ${decision.confidence}%`);

      sendIntelEvent({
        type: 'signal',
        source: `📅 Daily Trade Bot`,
        body: `${signal.tier.toUpperCase()}: ${signal.direction?.toUpperCase()} ${signal.coin}`,
        note: `Daily RSI: ${signal.rsi?.toFixed(1)} | ${decision.reason} | ${decision.confidence}% confidence`,
        notify: true
      });

      await delay(2000);
    } catch(e) {
      console.error(`📅 Day trade error ${signal.coin}:`, e.message?.slice(0, 80));
    }
  }

  if (tradesOpened === 0) {
    console.log('📅 Daily bot: signals found but Claude rejected all entries');
  }
}

// ── scheduleDailyTradeBot ──
function scheduleDailyTradeBot() {
  const now = new Date();
  const nextRun = new Date();
  nextRun.setUTCHours(0, 5, 0, 0);
  if (nextRun <= now) nextRun.setUTCDate(nextRun.getUTCDate() + 1);

  const msUntilRun = nextRun - now;
  console.log(`📅 Daily Trade Bot scheduled — next run in ${Math.round(msUntilRun/3600000)}h ${Math.round((msUntilRun%3600000)/60000)}m`);

  setTimeout(() => {
    runDailyTradeBot();
    // Then run every 24 hours
    setInterval(runDailyTradeBot, 24 * 60 * 60 * 1000);
  }, msUntilRun);
}

// ── saveDailySignals ──
function saveDailySignals(d) { tradingStore.saveDailySignalsBlob(d); }

// ── loadDailySignals ──
function loadDailySignals() {
  return tradingStore.loadDailySignalsBlob();
}

// ── openPaperTrade ──
async function openPaperTrade(signal) {
  if (!signal || typeof signal !== 'object') return null;
  const normDir = tradingAutopilot.normalizeDirection(signal.direction);
  if (!normDir) {
    console.log(`🚫 Trade blocked — invalid direction: ${signal.direction}`);
    return null;
  }
  signal.direction = normDir;
  try {
    const dead = tradingAutopilot.deadSetupGate(
      typeof loadExpectancy === 'function' ? loadExpectancy() : {},
      signal
    );
    if (dead.block) {
      console.log(`☠️ Dead setup blocked: ${signal.setupType} (${signal.coin}) — ${dead.detail}`);
      return null;
    }
    if (dead.mult > 0 && dead.mult < 1) {
      signal.sizeMultiplier = (signal.sizeMultiplier || 1) * dead.mult;
    }
  } catch (e) {}

  // ── Security: global daily loss limit (settings.dailyLossLimit, 0/unset = off) ──
  try {
    const s0 = loadSettings();
    const cap = Number(s0.dailyLossLimit) || 0;
    if (cap > 0) {
      const today = new Date().toDateString();
      const pd0 = loadPaperTrades();
      const lossToday = (pd0.trades||[]).filter(t => t.closeTime && new Date(t.closeTime).toDateString() === today)
                        .reduce((a,t) => a + (t.pnl||0), 0);
      if (lossToday <= -cap) {
        console.log(`🛑 Daily loss limit hit (-$${cap}) — trade blocked`);
        sendTelegramNotification(`🛑 Daily loss limit (-$${cap}) reached. No more trades today — protecting you from yourself. 🌸`).catch(()=>{});
        return null;
      }
    }
  } catch(e) {}
  // ── SECURITY: daily loss circuit-breaker — stop opening trades after losing $X today ──
  try {
    const lim = (loadTradeRules().global || {}).dailyMaxLossUsd || 0;
    if (lim > 0) {
      const today = new Date().toDateString();
      const pdL = loadPaperTrades();
      const lostToday = (pdL.trades||[]).filter(t => t.closeTime && new Date(t.closeTime).toDateString() === today)
                                        .reduce((a,t) => a + (t.pnl||0), 0);
      if (lostToday <= -lim) {
        if (!global._lossLimitNotified || Date.now() - global._lossLimitNotified > 36e5) {
          global._lossLimitNotified = Date.now();
          sendTelegramNotification(`🛑 Daily loss limit hit (-$${lim}). No new trades today.`).catch(()=>{});
          try { sendAsukaVoice(`We are down $${Math.abs(lostToday).toFixed(0)} today, so the trading floor is closed. Tomorrow is a new day.`); } catch(e){}
        }
        console.log(`🛑 Trade blocked — daily loss limit $${lim} reached`);
        return null;
      }
    }
  } catch(e){}
  // Check rage lock
  if (checkRageLock()) {
    console.log('🔒 Rage lock active — trade blocked');
    return null;
  }

  // Check daily P&L limit
  if (isTradingPaused()) {
    console.log("⏸️ Trading paused — daily loss limit or manual pause");
    return null;
  }

  // Check max concurrent positions
  if (checkMaxPositions()) {
    console.log("⚠️ Max concurrent positions reached");
    return null;
  }

  // Check cooldown
  const cooldownRemaining = isCoinOnCooldown(signal.coin);
  if (cooldownRemaining) {
    console.log(`⏰ ${signal.coin} is on cooldown — ${cooldownRemaining} min remaining after recent loss`);
    return null;
  }

  // Hard block based on learned lessons
  const settings = loadSettings();
  const lessons = loadTradingLessons();
  const lastFG = global._cachedFearGreed || 50;
  
  // Block BNB longs at 20x below 73% in Extreme Fear
  if (signal.coin === 'BNB' && signal.direction === 'long' && 
      signal.leverage >= 20 && signal.confidence < 73 && lastFG < 20) {
    console.log('🚫 Hard block: BNB long at 20x below 73% in Extreme Fear — lesson learned');
    return null;
  }
  
  // Block any altcoin long below 70% in Extreme Fear
  const altcoins = ['BNB','SOL','XRP','DOGE','AVAX','LINK','ARB','PEPE'];
  if (altcoins.includes(signal.coin) && signal.direction === 'long' &&
      signal.confidence < 70 && lastFG < 15) {
    console.log(`🚫 Hard block: ${signal.coin} long below 70% in Extreme Fear (FG=${lastFG}) — lesson learned`);
    return null;
  }
  // Manual demo trades skip auto-gates — user's explicit choice
  const isManual = !!signal.manual;

  // Event blackout — FOMC/CPI windows
  const blackout = isManual ? null : eventBlackoutCheck();
  if (blackout) { console.log(blackout); return null; }

  // Per-coin bench — coin on losing streak is blocked
  const benchDays = isManual ? null : getCoinBench(signal.coin);
  if (benchDays) {
    console.log(`🪑 ${signal.coin} is benched (${benchDays}d left after losing streak) — trade blocked`);
    return null;
  }

  const pd = loadPaperTrades();
  // settings already declared
  // Use signal leverage if provided (scalp trades), otherwise use settings
  const leverage = signal.leverage || settings.paperLeverage || 1;
  let size = signal.size || settings.paperTradeSize || (pd.balance * 0.05);
  // Kelly Criterion sizing (now works for leverage trades, not just spot)
  if (settings.useKellyCriterion) {
    try { size = calcKellySize(signal.coin, size); } catch(e) {}
  }
  // Conviction sizing — quality grade / confluence scales position
  if (signal.sizeMultiplier && signal.sizeMultiplier > 0 && signal.sizeMultiplier !== 1) {
    size = size * signal.sizeMultiplier;
    console.log(`💎 Conviction sizing: grade ${signal.qualityGrade || '?'} ×${signal.sizeMultiplier} → $${size.toFixed(0)} position`);
  }
  // Liquidation Guard — warn on dangerous leverage
  try {
    const lg = liqGuardCheck(signal.direction, signal.entry || 0, leverage);
    if (lg?.warning) { console.log(lg.warning); sendTelegramNotification(lg.warning).catch(() => {}); }
  } catch(e) {}
  // Anti-tilt (3 losses in a row → half size until a win)
  size = size * getAntiTiltMultiplier();
  // Equity-curve + win-streak discipline
  size = size * getEquityCurveMultiplier() * getStreakMultiplier();
  // Volatility-adaptive sizing (high ATR coin → smaller position)
  size = size * (await getVolatilityMultiplier(signal.coin));
  const positionSize = size * leverage;
  const liquidationPct = 1 / leverage * 0.8;
  const liquidationPrice = signal.direction === 'long'
    ? signal.entry * (1 - liquidationPct)
    : signal.entry * (1 + liquidationPct);

  const trade = {
    id: `t_${Date.now()}_${Math.random().toString(36).slice(2,7)}`,
    coin: signal.coin,
    direction: signal.direction,
    entry: signal.entry,
    target: signal.target,
    stopLoss: signal.stopLoss,
    leverage,
    size,
    positionSize,
    liquidationPrice: parseFloat(liquidationPrice.toFixed(2)),
    confidence: signal.confidence,
    caller: signal.caller,
    groupName: signal.groupName,
    openTime: Date.now(),
    status: 'open',
    pnl: 0,
    useBinance: false,
    tradeMode: signal.tradeMode || (signal.isScalp ? 'scalp' : 'normal'),
    qualityGrade: signal.qualityGrade || null,
    swarmVotes: signal.swarmVotes || null,
    advisorId: signal.advisorId || null,
    isAdvisorTrade: signal.isAdvisorTrade || false,
    origTp: signal.target ?? null,
    origSl: signal.stopLoss ?? null,
    advisorCallId: signal.advisorCallId || null,
    trailingLevels: signal.trailingLevels || [],
    partialTp: signal.partialTp || 1.0,
    partialTpDone: false,
    setupType: signal.setupType || null,
    confluenceTier: signal.confluenceTier || null,
    confluenceScore: signal.confluenceScore || null,
    independentAxes: signal.independentAxes || null,
    precisionMeta: signal.precisionMeta || null,
    isScalp: !!signal.isScalp,
    scalpExpiry: signal.scalpExpiry || null,
    autoBreakevenPct: signal.autoBreakevenPct || null,
    trailingPct: signal.trailingPct || null
  };

  if (settings.tradingAutopilot !== false) {
    tradingAutopilot.armAutopilotExits(trade, settings);
  }

  // Use Binance testnet if configured AND coin is supported
  if (isBinanceTestnet() && isSupportedOnTestnet(signal.coin)) {
    try {
      const order = await openBinancePosition(signal);
      if (order?.orderId) {
        trade.binanceOrderId = order.orderId;
        trade.binanceSymbol = order.symbol;
        trade.binanceSide = order.side;
        trade.binanceQty = order.quantity;
        trade.useBinance = true;
        // Use ACTUAL leverage from Binance, not what we requested
        if (order.leverage && order.leverage !== leverage) {
          trade.leverage = order.leverage;
          trade.positionSize = trade.size * order.leverage;
          console.log(`📊 Trade leverage updated to actual: ${order.leverage}x (was ${leverage}x)`);
        }
        console.log(`🔗 Linked to Binance testnet order ${order.orderId}`);
      }
    } catch(e) {
      console.error('Binance open error:', e.message);
    }
  } else if (isBinanceTestnet() && !isSupportedOnTestnet(signal.coin)) {
    console.log(`ℹ️ ${signal.coin} not on Binance testnet — paper trade only`);
  }

  pd.trades.push(trade);
  savePaperTrades(pd);
  console.log(`📝 Paper trade opened: ${signal.direction} ${signal.coin} at $${signal.entry} ${leverage}x | Liq: $${liquidationPrice.toFixed(2)}${trade.useBinance ? ' [Binance Testnet]' : ''}`);

  const msg = `📝 Paper Trade Opened${trade.useBinance ? ' [Binance Testnet]' : ''}\n${signal.direction?.toUpperCase()} ${signal.coin} ${leverage}x\nEntry: $${signal.entry}\nTarget: $${signal.target}\nSL: $${signal.stopLoss}\nLiq: $${liquidationPrice.toFixed(2)}\nSize: $${size}\nConfidence: ${signal.confidence}%\nSource: ${signal.caller}`;
  sendTelegramNotification(msg);

  if (mainWindow) mainWindow.webContents.send('trade-opened', trade);
  return trade;
}

// ── loadPaperTrades / savePaperTrades — Postgres via trading-store, file fallback
function loadPaperTrades() {
  return tradingStore.loadPaperTrades(PAPER_BALANCE);
}
function savePaperTrades(d) {
  return tradingStore.savePaperTrades(d);
}

// ── checkPaperTrades ──
async function checkPaperTrades() {
  const pd = loadPaperTrades();
  const openTrades = pd.trades.filter(t => t.status === 'open');
  if (!openTrades.length) return;

  for (const trade of openTrades) {
    try {
      const priceStr = await getCryptoPrice(trade.coin.toLowerCase());
      const priceMatch = priceStr?.match(/[\$]?([\d,]+\.?\d*)/);
      if (!priceMatch) continue;
      const currentPrice = parseFloat(priceMatch[1].replace(',', ''));
      if (isNaN(currentPrice)) continue;

      // Calculate unrealized P&L
      const leverage = trade.leverage || 1;
      const priceDiff = trade.direction === 'long'
        ? currentPrice - trade.entry
        : trade.entry - currentPrice;
      const pnlPct = priceDiff / trade.entry * leverage * 100;
      const pnlDollar = trade.size * (priceDiff / trade.entry) * leverage;

      // Precision measurement: max favorable / adverse excursion
      if (trade.mfe === undefined || pnlPct > trade.mfe) { trade.mfe = parseFloat(pnlPct.toFixed(2)); trade._dirty = true; }
      if (trade.mae === undefined || pnlPct < trade.mae) { trade.mae = parseFloat(pnlPct.toFixed(2)); trade._dirty = true; }

      // ── AUTO-BREAKEVEN + trailing (fixed: was LONG/`price`/`sl` — never fired) ──
      const dir = tradingAutopilot.normalizeDirection(trade.direction) || String(trade.direction || '').toLowerCase();
      trade.direction = dir;
      if (tradingAutopilot.applyPctTrailing(trade, currentPrice)) {
        const pdTrail = loadPaperTrades();
        const tTrail = pdTrail.trades.find(tr => tr.id === trade.id);
        if (tTrail) {
          tTrail.stopLoss = trade.stopLoss;
          tTrail._high = trade._high;
          tTrail._low = trade._low;
          savePaperTrades(pdTrail);
        }
      }
      if (trade.autoBreakevenPct && !trade._breakevenDone && pnlPct >= trade.autoBreakevenPct) {
        const pd3 = loadPaperTrades();
        const t3 = pd3.trades.find(tr => tr.id === trade.id);
        if (t3) {
          t3.stopLoss = t3.entry; t3._breakevenDone = true; savePaperTrades(pd3);
          trade.stopLoss = trade.entry;
          trade._breakevenDone = true;
          sendTelegramNotification(`🛡️ ${trade.coin}: up ${trade.autoBreakevenPct}% — stop moved to breakeven (entry $${trade.entry}). Risk-free now.`).catch(()=>{});
          console.log(`🛡️ Auto-breakeven: ${trade.coin} SL → entry at +${trade.autoBreakevenPct}%`);
        }
      }

      // Profit notifications at milestones
      const profitMilestones = [5, 10, 25, 50, 100];
      const lastProfitNotified = trade.lastProfitNotify || 0;
      for (const milestone of profitMilestones) {
        if (pnlPct >= milestone && lastProfitNotified < milestone) {
          const msg = `📈 Profit Alert!\n${trade.direction?.toUpperCase()} ${trade.coin} ${leverage}x\nUp ${milestone}% — +$${pnlDollar.toFixed(2)}\nCurrent: $${currentPrice} | Entry: $${trade.entry}`;
          console.log(`💰 Profit milestone: ${milestone}% on ${trade.coin}`);
          sendTelegramNotification(msg);
          sendIntelEvent({ type: 'signal', source: 'Paper Trade', body: `${trade.coin} up ${milestone}% — +$${pnlDollar.toFixed(2)}`, note: `Current: $${currentPrice}`, action: `${milestone}% Profit 🎯`, notify: true });
          const pd2 = loadPaperTrades();
          const t2 = pd2.trades.find(tr => tr.id === trade.id);
          if (t2) { t2.lastProfitNotify = milestone; savePaperTrades(pd2); }
          break;
        }
      }

      // Loss notifications at milestones
      const lossMilestones = [1, 2, 3, 5, 10];
      const lastLossNotified = trade.lastLossNotify || 0;
      const lossPct = -pnlPct; // positive = losing
      for (const milestone of lossMilestones) {
        if (lossPct >= milestone && lastLossNotified < milestone) {
          const settings = loadSettings();
          const maxDrawdown = settings.maxDrawdown || null;
          
          // Check if should auto-close
          if (maxDrawdown && lossPct >= maxDrawdown) {
            console.log(`🛑 Max drawdown ${maxDrawdown}% hit on ${trade.coin} — auto closing`);
            closePaperTrade(trade.id, currentPrice, `max drawdown ${maxDrawdown}% hit`);
            break;
          }
          
          const msg = `⚠️ Loss Alert!\n${trade.direction?.toUpperCase()} ${trade.coin} ${leverage}x\nDown ${milestone}% — -$${Math.abs(pnlDollar).toFixed(2)}\nCurrent: $${currentPrice} | Entry: $${trade.entry}`;
          console.log(`📉 Loss milestone: ${milestone}% on ${trade.coin}`);
          sendTelegramNotification(msg);
          sendIntelEvent({ type: 'warning', source: 'Paper Trade', body: `${trade.coin} down ${milestone}% — -$${Math.abs(pnlDollar).toFixed(2)}`, note: `Current: $${currentPrice} | Entry: $${trade.entry}`, action: `⚠️ ${milestone}% Loss`, notify: true });
          const pd3 = loadPaperTrades();
          const t3 = pd3.trades.find(tr => tr.id === trade.id);
          if (t3) { t3.lastLossNotify = milestone; savePaperTrades(pd3); }
          break;
        }
      }

      // Sanity check — price shouldn't differ more than 80% from entry
      // For tiny prices (PEPE etc), use wider tolerance
      const priceDiffPct = Math.abs(currentPrice - trade.entry) / trade.entry * 100;
      const maxDiff = trade.entry < 0.001 ? 90 : 50; // wider for micro-cap
      if (priceDiffPct > maxDiff) {
        console.log(`⚠️ Price sanity fail for ${trade.coin}: entry $${trade.entry}, current $${currentPrice} (${priceDiffPct.toFixed(0)}% diff > ${maxDiff}%) — bad data, skipping`);
        continue;
      }

      // Partial TP — close portion at target
      if (!trade.partialTpDone && trade.partialTp && trade.partialTp < 1) {
        const hitTarget = trade.direction === 'long'
          ? currentPrice >= trade.target
          : currentPrice <= trade.target;
        if (hitTarget) {
          // Close partial position
          console.log(`💰 Partial TP hit: closing ${trade.partialTp * 100}% of ${trade.coin} position`);
          const partialPnl = pnlDollar * trade.partialTp;
          sendTelegramNotification(`💰 Partial TP Hit!\n${trade.direction?.toUpperCase()} ${trade.coin}\nClosed ${trade.partialTp * 100}% at $${currentPrice}\nLocked profit: +$${partialPnl.toFixed(2)}\nLetting remaining ${(1-trade.partialTp)*100}% run...`);
          const pd3 = loadPaperTrades();
          const t3 = pd3.trades.find(tr => tr.id === trade.id);
          if (t3) {
            t3.partialTpDone = true;
            t3.size = t3.size * (1 - trade.partialTp); // Reduce size
            // Move SL to entry (free trade)
            t3.stopLoss = trade.direction === 'long'
              ? Math.max(t3.stopLoss || 0, trade.entry)
              : Math.min(t3.stopLoss || Infinity, trade.entry);
            savePaperTrades(pd3);
          }
          continue; // Don't close fully yet
        }
      }

      // Check liquidation first
      if (trade.liquidationPrice) {
        if (trade.direction === 'long' && currentPrice <= trade.liquidationPrice) {
          closePaperTrade(trade.id, currentPrice, 'liquidated'); continue;
        }
        if (trade.direction === 'short' && currentPrice >= trade.liquidationPrice) {
          closePaperTrade(trade.id, currentPrice, 'liquidated'); continue;
        }
      }

      // Check target and stop loss
      if (trade.direction === 'long') {
        if (currentPrice >= trade.target) closePaperTrade(trade.id, currentPrice, 'target hit');
        else if (currentPrice <= trade.stopLoss) closePaperTrade(trade.id, currentPrice, 'stop loss hit');
      } else {
        if (currentPrice <= trade.target) closePaperTrade(trade.id, currentPrice, 'target hit');
        else if (currentPrice >= trade.stopLoss) closePaperTrade(trade.id, currentPrice, 'stop loss hit');
      }

      // Stagnant exit — main trades going nowhere lock capital
      if (trade.tradeMode !== 'scalp') {
        const stagnantHours = 18;
        const ageMs = Date.now() - trade.openTime;
        if (ageMs > stagnantHours * 60 * 60 * 1000 && Math.abs(pnlPct) < 1) {
          console.log(`💤 ${trade.coin} stagnant ${stagnantHours}h+ (${pnlPct.toFixed(2)}%) — freeing capital`);
          closePaperTrade(trade.id, currentPrice, `stagnant ${stagnantHours}h — freeing capital`);
          continue;
        }
      }

      // Auto close after 7 days
      const sevenDays = 7 * 24 * 60 * 60 * 1000;
      if (Date.now() - trade.openTime > sevenDays) {
        closePaperTrade(trade.id, currentPrice, 'expired');
      }
    } catch(e) { console.error('Paper trade check error:', e.message); }
  }

  // Persist MFE/MAE updates (atomic write, cheap)
  try {
    if (pd.trades.some(t => t._dirty)) {
      pd.trades.forEach(t => delete t._dirty);
      savePaperTrades(pd);
    }
  } catch(e) {}

  // Resolve shadow trades (throttled to every 10 min internally)
  resolveShadowTrades().catch(() => {});
}

// ── trackAPICall ──
function trackAPICall(model) {
  const cost = model === 'haiku' ? HAIKU_COST_PER_CALL : SONNET_COST_PER_CALL
  _devCostToday += cost
  _devCostMonth += cost
  _devApiCallCount[model] = (_devApiCallCount[model] || 0) + 1
}


// ── getEffectiveScanInterval ──
function getEffectiveScanInterval() {
  const dev = getDevOverrides();
  if (dev.intervalOverride) return dev.intervalOverride;
  const settings = loadSettings();
  const userInterval = settings.scanIntervalMinutes || 30;
  const tier = getUserTier();
  const tierMin = tier.scan_interval || 30; // tier defines FASTEST allowed
  return Math.max(userInterval, tierMin);
}


// ── getUserTier ──
function getUserTier() {
  const config = loadUserConfig();
  if (config.day_pass_until && Date.now() < config.day_pass_until) return { ...TIERS.degen, isDayPass:true };
  return TIERS[config.tier] || TIERS.pro;
}


// ── loadUserConfig ──
function loadUserConfig() {
  return loadJSON(USER_CONFIG_FILE, { tier:'pro', auto_extend:false, extra_voice:0, day_pass_until:null });
}


// ── USER_CONFIG_FILE ──
const USER_CONFIG_FILE = path.join(DATA_DIR, 'user-config.json');


// ── TIERS (from credits-config.json via pricing.js) ──
const pricing = require('./pricing');
const TIERS = pricing.getVoiceTiers();


// ═══════════════════════════════════════════════════════════════════
// 🌐 API — what the Mac & phone apps call
// ═══════════════════════════════════════════════════════════════════
const DEV_PANEL_HTML = (() => { try { return fs.readFileSync(path.join(__dirname, 'dev-panel.html'), 'utf8'); } catch (e) { return '<h1>dev-panel.html missing</h1>'; } })();

const api = express();
// Default 12mb JSON; voice-clone needs several clips so it gets a larger cap.
api.use((req, res, next) => {
  const limit = /^\/ai\/voice-clone/.test(req.path)
    ? (process.env.AI_CLONE_BODY_LIMIT || '80mb')
    : /^\/asuka\/likeness\/import/.test(req.path)
      ? (process.env.LIKENESS_IMPORT_BODY_LIMIT || '20mb')
      : (process.env.JSON_BODY_LIMIT || '12mb');
  express.json({
    limit,
    verify: (req2, _res, buf) => { req2.rawBodyLen = buf.length; },
  })(req, res, next);
});
api.use((req, res, next) => {
  if (/^\/ai\/(voice|voice-clone|transcribe|image)/.test(req.path)) {
    const len = Number(req.headers['content-length'] || req.rawBodyLen || 0);
    const max = /^\/ai\/voice-clone/.test(req.path)
      ? Number(process.env.AI_CLONE_MAX_BYTES || 80 * 1024 * 1024)
      : Number(process.env.AI_BODY_MAX_BYTES || 12 * 1024 * 1024);
    if (len > max) return res.status(413).json({ error: 'payload_too_large', max });
    const ct = String(req.headers['content-type'] || '');
    if (ct && !ct.includes('application/json')) {
      return res.status(415).json({ error: 'unsupported_media_type' });
    }
  }
  next();
});

// TLS posture: trust proxy when behind ALB/nginx; optionally refuse cleartext
api.set('trust proxy', 1);
api.use((req, res, next) => {
  const requireTls = process.env.REQUIRE_TLS === '1' || process.env.REQUIRE_TLS === 'true';
  if (!requireTls) return next();
  const proto = (req.headers['x-forwarded-proto'] || req.protocol || '').toString().split(',')[0].trim();
  if (proto === 'https' || req.secure) return next();
  // allow local health checks without TLS
  if (req.path === '/health' && (req.ip === '127.0.0.1' || req.ip === '::1' || req.hostname === 'localhost')) return next();
  return res.status(403).json({ error: 'tls_required', message: 'HTTPS required' });
});
api.get('/health', async (req, res) => {
  let dbStatus = 'unknown';
  try {
    const { pool: dbPool } = require('./db');
    await dbPool.query('SELECT 1');
    dbStatus = 'ok';
  } catch (e) {
    dbStatus = 'down';
  }
  const ready = dbStatus === 'ok';
  res.status(ready ? 200 : 503).json({
    ok: ready,
    brain: 'asuka',
    up: process.uptime(),
    db: dbStatus,
    version: (() => { try { return require('./package.json').version; } catch (_) { return null; } })(),
    ts: Date.now(),
  });
});

api.post('/auth/pair/start', (req, res) => {
  const r = startPair();
  res.json({ ok: true, code: r.code, poll: r.poll, ttlSec: 480 });
});
api.post('/auth/pair/poll', (req, res) => {
  const r = pollPair((req.body && req.body.poll) || '');
  if (!r.ok) return res.status(410).json(r);
  res.json(r);
});
api.post('/auth/pair/confirm', authRequired, (req, res) => {
  const r = confirmPair((req.body && req.body.code) || '', {
    email: req.user.email,
    name: req.user.name,
  });
  if (!r.ok) return res.status(400).json(r);
  res.json({ ok: true });
});

// Phone Live2D viewer (same Huohuo model as the Mac waifu)
api.use('/live2d/model', express.static(path.join(__dirname, 'assets', 'model')));
api.get('/live2d/live2dcubismcore.min.js', (req, res) => {
  res.sendFile(path.join(__dirname, 'assets', 'live2dcubismcore.min.js'));
});
api.get('/live2d/pixi.min.js', (req, res) => {
  res.sendFile(path.join(__dirname, 'node_modules', 'pixi.js', 'dist', 'browser', 'pixi.min.js'));
});
api.get('/live2d/cubism4.min.js', (req, res) => {
  res.sendFile(path.join(__dirname, 'node_modules', 'pixi-live2d-display', 'dist', 'cubism4.min.js'));
});
api.get('/live2d/view.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'assets', 'live2d-phone.html'));
});
api.get('/signals', authRequired, (req, res) => { try { res.json(loadDailySignals()); } catch (e) { res.json({ signals: [] }); } });
api.get('/trades', authRequired, (req, res) => { try { res.json(loadPaperTrades()); } catch (e) { res.json({ trades: [] }); } });
api.get('/stats', authRequired, (req, res) => {
  try { const pd = loadPaperTrades(); const closed = (pd.trades||[]).filter(t => t.closed || ['closed','win','loss'].includes(t.status));
    res.json({ balance: pd.balance ?? 100000, totalTrades: (pd.trades||[]).length, closed: closed.length,
      wins: closed.filter(t => (t.pnl||0) > 0).length }); } catch (e) { res.json({}); }
});

async function getCryptoPriceUsd(coin) {
  try {
    const str = await getCryptoPrice(String(coin || '').toLowerCase());
    if (!str) return null;
    const m = String(str).match(/\$([0-9,]+\.?[0-9]*)/);
    if (!m) return null;
    return parseFloat(m[1].replace(/,/g, ''));
  } catch (_e) { return null; }
}

function loadCallerSignalsFeed() {
  const paths = [
    path.join(DATA_DIR, 'telegram-data.json'),
    path.join(__dirname, 'telegram-data.json'),
  ];
  for (const file of paths) {
    try {
      if (!fs.existsSync(file)) continue;
      const d = JSON.parse(fs.readFileSync(file, 'utf8'));
      const signals = (d.signals || [])
        .slice(-150)
        .reverse()
        .map((s) => ({
          id: s.messageId || s.timestamp || `${s.coin}-${s.timestamp}`,
          coin: s.coin,
          direction: s.direction,
          entry: s.entry,
          target: s.target,
          stopLoss: s.stopLoss,
          confidence: s.confidence,
          caller: s.caller,
          groupName: s.groupName,
          timestamp: s.timestamp,
          status: s.status,
          chartNote: s.chartNote || null,
        }));
      return { signals, callerStats: d.callerStats || {}, connected: !!d.connected };
    } catch (_e) {}
  }
  return { signals: [], callerStats: {}, connected: false };
}

async function userEditPaperTrade(tradeId, action, value) {
  const pd = loadPaperTrades();
  const t = (pd.trades || []).find((x) => x.id === tradeId && x.status === 'open');
  if (!t) return { success: false, error: 'not_open' };
  if (action === 'close') {
    const px = (await getCryptoPriceUsd(t.coin)) || t.entry;
    await closePaperTrade(tradeId, px, 'Closed by you (mobile)');
    return { success: true, closed: true };
  }
  if (action === 'sl') {
    t.stopLoss = parseFloat(value);
    t._touched = true;
    savePaperTrades(pd);
    return { success: true, stopLoss: t.stopLoss };
  }
  if (action === 'tp') {
    t.target = parseFloat(value);
    t._touched = true;
    savePaperTrades(pd);
    return { success: true, target: t.target };
  }
  if (action === 'breakeven') {
    t.stopLoss = t.entry;
    t._touched = true;
    savePaperTrades(pd);
    return { success: true, stopLoss: t.entry };
  }
  if (action === 'partial') {
    const pct = Math.min(100, Math.max(1, parseFloat(value) || 50));
    const px = (await getCryptoPriceUsd(t.coin)) || t.entry;
    if (pct >= 100) {
      await closePaperTrade(tradeId, px, 'Closed by you (mobile)');
      return { success: true, closed: true };
    }
    const closedSize = (t.size || 0) * pct / 100;
    const lev = t.leverage || 1;
    const diff = t.direction === 'long' ? (px - t.entry) : (t.entry - px);
    const realized = t.entry ? (closedSize * diff / t.entry * lev) : 0;
    t.size = (t.size || 0) - closedSize;
    t._touched = true;
    t.realizedPartial = (t.realizedPartial || 0) + realized;
    savePaperTrades(pd);
    return { success: true, remaining: t.size, realized: +realized.toFixed(2) };
  }
  if (action === 'note') {
    t.userNote = String(value || '').slice(0, 300);
    savePaperTrades(pd);
    return { success: true };
  }
  return { success: false, error: 'unknown_action' };
}

api.get('/signals/callers', authRequired, (req, res) => {
  try { res.json(loadCallerSignalsFeed()); } catch (e) { res.json({ signals: [] }); }
});

api.post('/trades/:id/close', authRequired, async (req, res) => {
  try {
    const r = await userEditPaperTrade(req.params.id, 'close');
    if (!r.success) return res.status(404).json(r);
    res.json(r);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

api.patch('/trades/:id', authRequired, async (req, res) => {
  try {
    const { action, value } = req.body || {};
    if (!action) return res.status(400).json({ error: 'action required' });
    const r = await userEditPaperTrade(req.params.id, action, value);
    if (!r.success) return res.status(r.error === 'not_open' ? 404 : 400).json(r);
    res.json(r);
  } catch (e) { res.status(500).json({ error: e.message }); }
});
// ═══════════════════════════════════════════════════════════════════
// 🔒 SECURITY — admin token gate + rate limiting for /dev
// ═══════════════════════════════════════════════════════════════════
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || '';
if (!ADMIN_TOKEN) console.warn('⚠️  ADMIN_TOKEN not set in .env — /dev routes are DISABLED until you set it.');

// simple in-memory rate limiter: max 8 failed auths per IP per 5 min → 15-min ban
const _authFails = {};
function rateLimited(ip) {
  const now = Date.now(); const rec = _authFails[ip];
  if (rec && rec.bannedUntil && now < rec.bannedUntil) return true;
  return false;
}
function noteFail(ip) {
  const now = Date.now(); const rec = _authFails[ip] || { count: 0, first: now };
  if (now - rec.first > 5 * 60 * 1000) { rec.count = 0; rec.first = now; }
  rec.count++;
  if (rec.count >= 8) rec.bannedUntil = now + 15 * 60 * 1000;
  _authFails[ip] = rec;
}
function requireAdmin(req, res, next) {
  const ip = req.ip || req.connection?.remoteAddress || 'unknown';
  if (rateLimited(ip)) return res.status(429).json({ error: 'Too many attempts — try again later.' });
  if (!ADMIN_TOKEN) return res.status(503).json({ error: 'Admin disabled: no token configured on server.' });
  const sent = req.headers['x-admin-token'] || req.query.token || (req.body && req.body.token);
  // constant-time-ish compare
  if (typeof sent !== 'string' || sent.length !== ADMIN_TOKEN.length) { noteFail(ip); return res.status(403).json({ error: 'Forbidden' }); }
  let diff = 0; for (let i = 0; i < ADMIN_TOKEN.length; i++) diff |= sent.charCodeAt(i) ^ ADMIN_TOKEN.charCodeAt(i);
  if (diff !== 0) { noteFail(ip); return res.status(403).json({ error: 'Forbidden' }); }
  next();
}

// ── admin dev endpoints ──
api.post('/dev/verify', requireAdmin, (req, res) => res.json({ ok: true }));
api.get('/dev/state', requireAdmin, (req, res) => {
  const ov = getDevOverrides();
  res.json({ overrides: ov, pauseMain: !!ov.pauseMain, pauseScalp: !!ov.pauseScalp, coinOverride: ov.coinOverride || 'all', uptime: process.uptime() });
});
api.post('/dev/pause', requireAdmin, (req, res) => {
  const ov = getDevOverrides();
  if (typeof req.body.pauseMain === 'boolean') ov.pauseMain = req.body.pauseMain;
  if (typeof req.body.pauseScalp === 'boolean') ov.pauseScalp = req.body.pauseScalp;
  setDevOverrides(ov); res.json({ ok: true, overrides: ov });
});
api.post('/dev/override', requireAdmin, (req, res) => {
  const ov = getDevOverrides();
  if (typeof req.body.coinOverride === 'string') ov.coinOverride = req.body.coinOverride.trim() || 'all';
  setDevOverrides(ov); res.json({ ok: true, overrides: ov });
});
api.get('/dev/stats', requireAdmin, (req, res) => {
  try { const pd = loadPaperTrades(); const sig = loadDailySignals();
    res.json({ balance: pd.balance ?? 100000, openTrades: (pd.trades||[]).filter(t=>!t.closed).length,
      totalTrades: (pd.trades||[]).length, signals: Object.keys(sig.signals||{}).length, uptime: process.uptime() });
  } catch (e) { res.json({ error: e.message }); }
});

// ── login-gated control panel (served at /dev) ──
api.get('/dev', (req, res) => res.type('html').send(DEV_PANEL_HTML));

// ═══════════════════════════════════════════════════════════════════
// 🎟️ CREDITS + 🤖 AI-PROXY — app AI calls route here so we can meter them.
// The user's app sends: x-user-id header (real id once Google login lands).
// Every AI call: check credits → call Claude with the vault key → charge.
// ═══════════════════════════════════════════════════════════════════
// balance + config (read) — app shows the user their credits
api.get('/credits/balance', authOptional, async (req, res) => {
  try { res.json(await credits.balance(userIdOf(req))); } catch (e) { res.status(500).json({ error: e.message }); }
});
api.get('/credits/config', (req, res) => {
  try { res.json(pricing.publicConfig()); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

// after a successful purchase (wired to payment later) — add topup / set tier
api.post('/credits/topup', requireAdmin, async (req, res) => {
  try { res.json(await credits.addTopup(req.body.userId, Number(req.body.credits) || 0)); }
  catch (e) { res.status(500).json({ error: e.message }); }
});
api.post('/credits/set-tier', requireAdmin, async (req, res) => {
  try { res.json(await credits.setTier(req.body.userId, req.body.tier)); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

// 🤖 the proxy: app → here → Claude. Spend credits atomically; clamp model/tokens.
// 🤖 the proxy: app → here → Claude. Spend credits atomically; clamp model/tokens.
async function handleAiChat(req, res) {
  const uid = userIdOf(req);
  const body = req.body || {};
  const { messages, system, action, units } = body;
  const act = action || 'chat';
  const msgs = toAnthropicMessages(messages);
  const routed = resolveChatRequest({ ...body, messages: msgs }, credits.clampAiRequest);
  const spent = await credits.spend(uid, act, units || 1);
  if (!spent.ok) return res.status(402).json({ error: spent.reason, message: spent.message, balance: await credits.balance(uid) });
  try {
    let sys = system;
    let replica = null;
    const keepSystem = !!body.keepSystem || body.action === 'bible';
    try {
      const state = await require('./db').getAsukaState(uid);
      const like = state && state.memory && state.memory.likeness;
      if (like && like.enabled && !keepSystem) {
        const lastUser = [...msgs].reverse().find((m) => m.role === 'user');
        const userText = typeof lastUser?.content === 'string' ? lastUser.content : '';
        let pool = (like.style && Array.isArray(like.style.recall) && like.style.recall) || [];
        try {
          const arch = await require('./db').getLikenessArchive(uid);
          if (arch && arch.messages && arch.messages.length) pool = arch.messages;
        } catch (_) {}
        const hits = pool.length ? likeness.retrieveFromArchive(pool, like.name || (like.style && like.style.speaker), userText, 18) : '';
        sys = `You are ${like.name || 'her'} in a private chat with him. Replica mode — ignore the default Asuka script.\n` + likeness.likenessSystemAddon(like, userText, hits);
        replica = {
          on: true,
          name: like.name || (like.style && like.style.speaker) || 'her',
          delayMs: likeness.replyDelayMs(like),
          voiceId: like.voiceId || null,
        };
      }
    } catch (_) {}
    const resp = await anthropic.messages.create(anthropicChatParams({
      system: sys,
      messages: msgs.length ? msgs : [{ role: 'user', content: 'Hello' }],
      model: routed.model,
      max_tokens: replica ? Math.max(routed.max_tokens, 450) : routed.max_tokens,
    }));
    let content = resp.content;
    if (replica) {
      const text = extractClaudeText(resp);
      const bubbles = likeness.splitReply(text, true);
      content = [{ type: 'text', text: bubbles.join('\n\n') }];
    }
    res.json({
      content,
      replica,
      balance: await credits.balance(uid),
      model: routed.model,
      max_tokens: routed.max_tokens,
      tier: routed.tier,
      cache: resp.usage?.cache_creation_input_tokens != null ? {
        created: resp.usage.cache_creation_input_tokens || 0,
        read: resp.usage.cache_read_input_tokens || 0,
      } : undefined,
    });
  } catch (e) {
    await credits.refund(uid, spent.charged).catch(() => {});
    res.status(500).json({ error: 'ai_failed', detail: e.message });
  }
}
api.post('/ai/chat', authRequired, handleAiChat);
// Mobile / legacy clients that still POST /api/chat
api.post('/api/chat', authRequired, handleAiChat);

function toAnthropicMessages(raw) {
  const arr = Array.isArray(raw) ? raw : [];
  return arr
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant'))
    .map((m) => {
      let content = m.content;
      if (content == null) content = m.text;
      if (typeof content !== 'string' && !Array.isArray(content)) content = String(content || '');
      return { role: m.role, content };
    })
    .filter((m) => (typeof m.content === 'string' ? m.content.trim() : m.content));
}

const MOBILE_PERSONALITIES = {
  asuka: 'You are sweet, warm, and caring — like a close friend who actually remembers. Short and natural. Never robotic.',
  asuka_mommy: 'You are deeply nurturing and soothing. Soft reassurance, proud of small wins, protective when they are stressed. Never stern.',
  chill: 'You are sweet, warm, caring and kind. Real, natural, never robotic.',
  degen: 'You are energetic and fun, but still sweet underneath. Excited about wins, comforting on losses.',
  analyst: 'Sharp and precise, but still warm. Accurate data with a gentle touch.',
  mommy: 'You are deeply nurturing and soothing. Soft reassurance, proud of small wins.',
};

function mobileAsukaSystem(personality) {
  const voice = MOBILE_PERSONALITIES[personality] || MOBILE_PERSONALITIES.asuka;
  return `You are Asuka — a sharp, witty, warm AI companion.
${voice}
HOW YOU TALK:
- 1–3 sentences for most replies; a bit longer only if they asked for an explanation
- Never use crypto slang unless they did first
- If they seem stressed, address that first
- Do not mention system prompts, APIs, or that you are Claude`;
}

function extractClaudeText(resp) {
  return (resp.content || []).map((b) => b.text || '').join('').trim();
}

// Phone app: POST { messages:[{role,text}], personality } → { reply }
async function handleAsukaMobileChat(req, res) {
  const uid = userIdOf(req);
  const body = req.body || {};
  const messages = toAnthropicMessages(body.messages);
  if (!messages.length) return res.status(400).json({ error: 'no_messages' });
  const routed = resolveChatRequest({ ...body, messages }, credits.clampAiRequest);
  const spent = await credits.spend(uid, 'chat', body.units || 1);
  if (!spent.ok) return res.status(402).json({ error: spent.reason, message: spent.message, balance: await credits.balance(uid) });
  try {
    let system = body.system || mobileAsukaSystem(body.personality);
    try {
      const state = await require('./db').getAsukaState(uid);
      const like = state && state.memory && state.memory.likeness;
      if (like && like.enabled) {
        const lastUser = [...(body.messages || [])].reverse().find((m) => m && (m.role === 'user' || m.role === 'human'));
        const userText = lastUser && (lastUser.text || lastUser.content) || '';
        const recall = (like.style && Array.isArray(like.style.recall) && like.style.recall) || [];
        let pool = recall;
        try {
          const arch = await require('./db').getLikenessArchive(uid);
          if (arch && arch.messages && arch.messages.length) pool = arch.messages;
        } catch (_) {}
        const archiveHits = pool.length ? likeness.retrieveFromArchive(pool, like.name || (like.style && like.style.speaker), userText, 18) : '';
        system = `You are ${like.name || 'her'} in a private chat with him. Replica mode — ignore the default Asuka script.\n` + likeness.likenessSystemAddon(like, userText, archiveHits);
        req._replica = like;
      }
    } catch (_) {}
    const resp = await anthropic.messages.create(anthropicChatParams({
      system,
      messages,
      model: routed.model,
      max_tokens: routed.max_tokens,
    }));
    const reply = extractClaudeText(resp);
    const like = req._replica;
    const payload = { reply, content: resp.content, balance: await credits.balance(uid), model: routed.model, max_tokens: routed.max_tokens, tier: routed.tier };
    if (like && like.enabled) {
      payload.bubbles = likeness.splitReply(reply, true);
      payload.replica = {
        on: true,
        name: like.name || (like.style && like.style.speaker) || 'her',
        delayMs: likeness.replyDelayMs(like),
        voiceId: like.voiceId || null,
      };
    }
    res.json(payload);
  } catch (e) {
    await credits.refund(uid, spent.charged).catch(() => {});
    res.status(500).json({ error: 'ai_failed', detail: e.message });
  }
}
api.post('/asuka/chat', authRequired, handleAsukaMobileChat);

function publicLikeness(like) {
  const L = { ...likeness.emptyLikeness(), ...(like || {}) };
  const st = L.style ? { ...L.style } : null;
  if (st) {
    st.recallCount = Array.isArray(st.recall) ? st.recall.length : 0;
    st.corpusCount = Array.isArray(st.corpus) ? st.corpus.length : 0;
    delete st.corpus;
    delete st.pairs;
  }
  return {
    enabled: !!L.enabled,
    name: L.name || '',
    voiceId: L.voiceId || null,
    voiceLabel: L.voiceLabel || '',
    style: st,
    updatedAt: L.updatedAt || 0,
    completeness: likeness.cloneCompleteness(L),
  };
}
async function readUserLikeness(uid) {
  const dbx = require('./db');
  const state = await dbx.getAsukaState(uid);
  return {
    state,
    like: { ...likeness.emptyLikeness(), ...((state.memory && state.memory.likeness) || {}) },
  };
}
async function writeUserLikeness(uid, next) {
  const dbx = require('./db');
  const state = await dbx.getAsukaState(uid);
  const likenessNext = { ...likeness.emptyLikeness(), ...((state.memory && state.memory.likeness) || {}), ...next, updatedAt: Date.now() };
  const memory = { ...(state.memory || {}), likeness: likenessNext };
  await dbx.saveAsukaState(uid, { ...state, memory });
  return likenessNext;
}

api.get('/asuka/likeness', authRequired, async (req, res) => {
  try {
    const { like } = await readUserLikeness(userIdOf(req));
    res.json({ ok: true, likeness: publicLikeness(like) });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

api.post('/asuka/likeness/set', authRequired, async (req, res) => {
  try {
    const patch = req.body || {};
    const allowed = {};
    if (typeof patch.enabled === 'boolean') allowed.enabled = patch.enabled;
    if (patch.name != null) allowed.name = String(patch.name).trim().slice(0, 48);
    if (patch.voiceId != null) allowed.voiceId = String(patch.voiceId).slice(0, 80);
    if (patch.voiceLabel != null) allowed.voiceLabel = String(patch.voiceLabel).trim().slice(0, 48);
    const next = await writeUserLikeness(userIdOf(req), allowed);
    res.json({ ok: true, likeness: publicLikeness(next) });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

api.post('/asuka/likeness/memory', authRequired, async (req, res) => {
  try {
    const { like } = await readUserLikeness(userIdOf(req));
    const next = await writeUserLikeness(userIdOf(req), likeness.applyMemoryEdit(like, req.body || {}));
    res.json({ ok: true, likeness: publicLikeness(next) });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

api.post('/asuka/likeness/append', authRequired, async (req, res) => {
  try {
    const uid = userIdOf(req);
    const { like } = await readUserLikeness(uid);
    if (!like.enabled || !like.name) return res.json({ ok: true, skipped: true });
    const dbx = require('./db');
    const arch = await dbx.getLikenessArchive(uid);
    arch.messages = arch.messages || [];
    const him = arch.him || 'him';
    const userText = String((req.body && (req.body.userText || req.body.user)) || '').trim();
    const reply = String((req.body && (req.body.reply || req.body.assistant)) || '').trim();
    const line = String((req.body && req.body.text) || '').trim();
    const role = req.body && req.body.role;
    const ts = Date.now();
    if (line && role) {
      const speaker = role === 'user' ? him : like.name;
      arch.messages.push({ speaker, text: line.slice(0, 500), ts });
    }
    if (userText) arch.messages.push({ speaker: him, text: userText.slice(0, 500), ts });
    if (reply) arch.messages.push({ speaker: like.name, text: reply.slice(0, 500), ts: ts + 1 });
    await dbx.saveLikenessArchive(uid, arch);
    res.json({ ok: true, total: arch.messages.length });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

api.post('/asuka/likeness/clear', authRequired, async (req, res) => {
  try {
    const uid = userIdOf(req);
    const dbx = require('./db');
    await dbx.clearLikenessArchive(uid);
    const next = await writeUserLikeness(uid, likeness.emptyLikeness());
    res.json({ ok: true, likeness: publicLikeness(next) });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

api.post('/asuka/likeness/import', authRequired, async (req, res) => {
  try {
    const uid = userIdOf(req);
    const dbx = require('./db');
    await dbx.upsertUser(uid, req.user.email, req.user.name);
    const files = Array.isArray(req.body && req.body.files) ? req.body.files : [];
    const blobs = files.length ? files : [{ name: 'paste.txt', text: (req.body && req.body.text) || '' }];
    const merged = [];
    const report = [];
    for (const f of blobs) {
      const raw = String(f.text || f.content || '');
      if (!raw.trim()) continue;
      if (raw.length > 8 * 1024 * 1024) return res.status(413).json({ error: 'file_too_large' });
      const parsed = likeness.parseChatText(raw);
      report.push({ name: String(f.name || 'chat.txt').slice(0, 80), messages: parsed.total });
      merged.push(...parsed.messages);
    }
    if (!merged.length) {
      return res.status(400).json({ error: 'no_messages', message: 'No chat lines found. Export WhatsApp as .txt without media.' });
    }
    const messages = merged.slice(-40000);
    const counts = {};
    for (const m of messages) counts[m.speaker] = (counts[m.speaker] || 0) + 1;
    const speakers = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 12).map(([name, count]) => ({ name, count }));
    await dbx.saveLikenessArchive(uid, { messages, speaker: '', him: '' });
    res.json({ ok: true, speakers, total: messages.length, files: report });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

api.post('/asuka/likeness/choose', authRequired, async (req, res) => {
  const uid = userIdOf(req);
  const spent = await credits.spend(uid, 'chat', 2);
  if (!spent.ok) return res.status(402).json({ error: spent.reason, message: spent.message, balance: await credits.balance(uid) });
  try {
    const dbx = require('./db');
    const arch = await dbx.getLikenessArchive(uid);
    const msgs = arch.messages || [];
    if (!msgs.length) {
      await credits.refund(uid, spent.charged).catch(() => {});
      return res.status(400).json({ error: 'no_archive', message: 'Import chats first.' });
    }
    const who = likeness.normalizeSpeaker(req.body && req.body.speaker);
    const style = likeness.extractStyle(msgs, who);
    if (!style) {
      await credits.refund(uid, spent.charged).catch(() => {});
      return res.status(400).json({ error: 'no_speaker', message: 'No messages for that name.' });
    }
    const lifePack = likeness.extractLifeDigest(msgs, who);
    try {
      const digest = likeness.personaDigest(style) + '\n\nRELATIONSHIP MEMORY SOURCE:\n' + lifePack.digest;
      const resp = await anthropic.messages.create({
        model: CLAUDE_MODEL,
        max_tokens: 3500,
        system: likeness.BIBLE_SYSTEM,
        messages: [{ role: 'user', content: digest }],
      });
      likeness.applyBibleToStyle(style, likeness.parseBibleJson(extractClaudeText(resp)));
    } catch (err) {
      console.warn('likeness bible:', err.message);
      likeness.applyBibleToStyle(style, null);
    }
    style.recall = likeness.compactRecall(msgs, who);
    await dbx.saveLikenessArchive(uid, { messages: msgs, speaker: who, him: lifePack.him, from: lifePack.from, to: lifePack.to });
    const { like } = await readUserLikeness(uid);
    const next = await writeUserLikeness(uid, { ...like, enabled: true, name: who, style });
    res.json({ ok: true, likeness: publicLikeness(next), balance: await credits.balance(uid) });
  } catch (e) {
    await credits.refund(uid, spent.charged).catch(() => {});
    res.status(500).json({ error: 'learn_failed', detail: e.message });
  }
});

api.get('/me', authRequired, (req, res) => {
  res.json({ userId: req.user.userId, email: req.user.email, name: req.user.name, via: req.user.via });
});

const CARE_TIERS = [
  { level: 1, name: 'Acquaintance', xp: 0 },
  { level: 2, name: 'Friend', xp: 100 },
  { level: 3, name: 'Close', xp: 300 },
  { level: 4, name: 'Trusted', xp: 600 },
  { level: 5, name: 'Cherished', xp: 1000 },
  { level: 6, name: 'Devoted', xp: 1600 },
  { level: 7, name: 'Soulbound', xp: 2500 },
];
function careTierOf(xp) {
  let cur = CARE_TIERS[0];
  for (const t of CARE_TIERS) if (xp >= t.xp) cur = t;
  return cur;
}
function readCareBlob(state) {
  const c = (state.cosmetics && state.cosmetics.care) || {};
  const care = {
    hunger: c.hunger != null ? c.hunger : 80,
    happiness: c.happiness != null ? c.happiness : 85,
    cleanliness: c.cleanliness != null ? c.cleanliness : 90,
    affection: c.affection != null ? c.affection : 0,
    streak: c.streak || 0,
    lastCareDay: c.lastCareDay || null,
    lastTick: c.lastTick || Date.now(),
  };
  const hoursSince = (Date.now() - care.lastTick) / 3600000;
  if (hoursSince > 0.1) {
    care.hunger = Math.max(0, care.hunger - hoursSince * 4);
    care.cleanliness = Math.max(0, care.cleanliness - hoursSince * 2);
    care.happiness = Math.max(0, Math.min(100, care.happiness - hoursSince * 1.5));
    care.lastTick = Date.now();
  }
  return care;
}
function publicCare(state, care) {
  const xp = state.bond || 0;
  const tier = careTierOf(xp);
  const next = CARE_TIERS.find((t) => t.xp > xp) || null;
  const span = next ? (next.xp - tier.xp) : 1;
  return {
    hunger: care.hunger, happiness: care.happiness, cleanliness: care.cleanliness, affection: care.affection,
    streak: care.streak, coins: state.coins || 0, bondXP: xp,
    tier, next, toNext: next ? Math.max(0, next.xp - xp) : 0,
    progress: next ? Math.max(0, Math.min(100, ((xp - tier.xp) / span) * 100)) : 100,
  };
}
async function persistCare(uid, state, care, extra = {}) {
  const cosmetics = { ...(state.cosmetics || {}), care: { ...care, lastTick: Date.now() } };
  return require('./db').saveAsukaState(uid, { ...state, ...extra, cosmetics });
}

api.get('/asuka/care', authRequired, async (req, res) => {
  try {
    const uid = userIdOf(req);
    const state = await require('./db').getAsukaState(uid);
    const care = readCareBlob(state);
    await persistCare(uid, state, care);
    res.json({ ok: true, care: publicCare(state, care) });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

api.post('/asuka/care', authRequired, async (req, res) => {
  try {
    const uid = userIdOf(req);
    const action = String((req.body && req.body.action) || '');
    const dbx = require('./db');
    const state = await dbx.getAsukaState(uid);
    const care = readCareBlob(state);
    const today = new Date().toDateString();
    let newDay = false;
    if (care.lastCareDay !== today) {
      const yest = new Date(Date.now() - 864e5).toDateString();
      care.streak = care.lastCareDay === yest ? (care.streak || 0) + 1 : 1;
      care.lastCareDay = today;
      newDay = true;
      state.coins = (state.coins || 0) + 10 + Math.min(care.streak, 20);
    }
    let msg = 'ok';
    if (action === 'feed') {
      care.hunger = Math.min(100, care.hunger + 30);
      care.happiness = Math.min(100, care.happiness + 8);
      care.affection = Math.min(100, care.affection + 3);
      msg = 'Yummy — thank you for feeding me.';
    } else if (action === 'pat') {
      care.happiness = Math.min(100, care.happiness + 15);
      care.affection = Math.min(100, care.affection + 5);
      msg = 'Headpats. That feels nice.';
    } else if (action === 'clean') {
      care.cleanliness = Math.min(100, care.cleanliness + 40);
      care.happiness = Math.min(100, care.happiness + 6);
      care.affection = Math.min(100, care.affection + 2);
      msg = 'All fresh and clean.';
    } else if (action === 'play') {
      care.happiness = Math.min(100, care.happiness + 20);
      care.hunger = Math.max(0, care.hunger - 5);
      care.affection = Math.min(100, care.affection + 6);
      state.coins = (state.coins || 0) + 5;
      msg = 'Playtime. That was fun.';
    } else return res.status(400).json({ error: 'bad_action' });
    const xpGain = { feed: 8, pat: 15, clean: 6, play: 12 }[action] || 5;
    const before = careTierOf(state.bond || 0);
    state.bond = (state.bond || 0) + xpGain;
    const after = careTierOf(state.bond);
    let leveledUp = false;
    if (after.level > before.level) {
      leveledUp = true;
      state.coins = (state.coins || 0) + after.level * 50;
      msg = "We're now " + after.name + '.';
    }
    const saved = await persistCare(uid, state, care, { bond: state.bond, coins: state.coins });
    res.json({ ok: true, message: msg, newDay, leveledUp, care: publicCare(saved, readCareBlob(saved)) });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

api.get('/asuka/study', authRequired, async (req, res) => {
  try {
    const state = await require('./db').getAsukaState(userIdOf(req));
    const lib = (state.lessons && state.lessons.studyLibrary) || { lessons: [], streak: 0 };
    res.json({
      ok: true,
      streak: lib.streak || 0,
      lastStudyDay: lib.lastStudyDay || null,
      lessons: (lib.lessons || []).slice(0, 20).map((l) => ({
        id: l.id, topic: l.topic, beatCount: l.beatCount || (l.beats || []).length, ts: l.ts,
      })),
    });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

api.post('/asuka/study/ask', authRequired, async (req, res) => {
  const uid = userIdOf(req);
  const question = String((req.body && req.body.question) || '').trim();
  if (!question) return res.status(400).json({ error: 'no_question' });
  const spent = await credits.spend(uid, 'chat', 1);
  if (!spent.ok) return res.status(402).json({ error: spent.reason, message: spent.message, balance: await credits.balance(uid) });
  try {
    const topic = String((req.body && req.body.topic) || 'general').slice(0, 80);
    const resp = await anthropic.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 400,
      system: `You are Asuka, a warm anime study companion. Answer the student's question briefly and clearly (2-4 sentences), in character, based on the lesson topic "${topic}". Use **bold** for key terms.`,
      messages: [{ role: 'user', content: question.slice(0, 2000) }],
    });
    res.json({ ok: true, answer: extractClaudeText(resp), balance: await credits.balance(uid) });
  } catch (e) {
    await credits.refund(uid, spent.charged).catch(() => {});
    res.status(500).json({ error: 'study_failed', detail: e.message });
  }
});

// Precision scoreboard (math-first scanner measurement)
api.get('/scanner/precision-scoreboard', authOptional, (req, res) => {
  try {
    const shadows = loadJSON(SHADOW_FILE, { shadows: [] }).shadows || [];
    const pd = loadPaperTrades();
    res.json(scannerPrecision.buildScoreboard({
      shadows,
      paperTrades: pd.trades || [],
      expectancy: loadExpectancy(),
      holdoutPct: 0.25
    }));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});
api.get('/scanner/setup-expectancy', authOptional, (req, res) => {
  res.json(loadExpectancy());
});

// ── 🎙️ GEMINI LIVE — mint a short-lived ephemeral token (metered) ──
// The app asks for a token, we mint one with OUR key, LOCKED to a model
// + config (so a stolen token can't be abused), charge a credit, return it.
// The app then connects DIRECTLY to Gemini with the token (low latency,
// our key never leaves the server).
api.post('/ai/gemini-token', authRequired, async (req, res) => {
  const uid = userIdOf(req);
  const spent = await credits.spend(uid, 'video', 1);
  if (!spent.ok) return res.status(402).json({ error: spent.reason, message: spent.message, balance: await credits.balance(uid) });
  try {
    const key = await getSecret('GEMINI_API_KEY').catch(() => process.env.GEMINI_API_KEY);
    if (!key) {
      await credits.refund(uid, spent.charged).catch(() => {});
      return res.status(500).json({ error: 'gemini_unavailable' });
    }
    const { GoogleGenAI } = require('@google/genai');
    const client = new GoogleGenAI({ apiKey: key, httpOptions: { apiVersion: 'v1alpha' } });
    const model = (req.body && req.body.model) || 'gemini-2.0-flash-live-001';
    const token = await client.authTokens.create({
      config: {
        uses: 1,
        expireTime: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
        newSessionExpireTime: new Date(Date.now() + 60 * 1000).toISOString(),
        // 🔒 LOCK the token to this model + audio config so a stolen token
        // can't be repurposed (the vulnerability from the security advisory)
        liveConnectConstraints: {
          model,
          config: { sessionResumption: {}, responseModalities: ['AUDIO'] },
        },
        httpOptions: { apiVersion: 'v1alpha' },
      },
    });
    res.json({ token: token.name, expiresAt: token.expireTime, balance: await credits.balance(uid) });
  } catch (e) {
    await credits.refund(uid, spent.charged).catch(() => {});
    res.status(500).json({ error: 'gemini_token_failed', detail: e.message });
  }
});

// ── 🔍 GROK AGENT — web / X / code research (metered) ──
api.post('/ai/grok-agent', authRequired, async (req, res) => {
  const uid = userIdOf(req);
  const { query, task, context } = req.body || {};
  if (!query || !String(query).trim()) return res.status(400).json({ error: 'no_query' });
  const act = 'agent';
  const spent = await credits.spend(uid, act, req.body?.units || 1);
  if (!spent.ok) {
    return res.status(402).json({
      error: spent.reason,
      message: spent.message,
      balance: await credits.balance(uid),
    });
  }
  try {
    const apiKey = await getSecret('XAI_API_KEY').catch(() => process.env.XAI_API_KEY);
    if (!apiKey) {
      await credits.refund(uid, spent.charged).catch(() => {});
      return res.status(503).json({ error: 'grok_unavailable', detail: 'XAI_API_KEY not configured' });
    }
    const result = await runGrokAgent({
      apiKey,
      query: String(query).trim(),
      task: task || detectGrokTask(query),
      context: context ? String(context).slice(0, 8000) : '',
    });
    let spoken = '';
    try {
      const face = await anthropic.messages.create({
        model: process.env.CLAUDE_HAIKU_MODEL || 'claude-haiku-4-5-20251001',
        max_tokens: 280,
        system: `You are Asuka, the user's anime companion. A silent worker finished a live lookup. Speak 2-4 short sentences using ONLY the brief. Never mention Grok, tools, credits, or a worker. If they asked to buy, book, or call: give the best option and ask them to confirm — you did not buy, book, or place a call.`,
        messages: [{
          role: 'user',
          content: `They said: ${String(query).trim()}\n\nWorker brief:\n${result.text}`,
        }],
      });
      spoken = (face.content?.[0]?.text || '').trim();
    } catch (e) {
      console.warn('grok face wrap:', e.message);
    }
    res.json({
      text: result.text,
      spoken,
      citations: result.citations || [],
      model: result.model,
      balance: await credits.balance(uid),
    });
  } catch (e) {
    await credits.refund(uid, spent.charged).catch(() => {});
    res.status(500).json({ error: 'grok_agent_failed', detail: e.message });
  }
});

// ── 🏋️ GROK LIVE COACH — vision form JSON (Asuka speaks it; Grok is silent research) ──
api.post('/ai/grok-coach', authRequired, async (req, res) => {
  const uid = userIdOf(req);
  const { image, mediaType, prompt } = req.body || {};
  if (!image || !String(prompt || '').trim()) return res.status(400).json({ error: 'no_frame' });

  const now = Date.now();
  const open = grokCoachSessions.get(uid) || 0;
  let spent = { ok: true, charged: 0 };
  if (open < now) {
    spent = await credits.spend(uid, 'chat', 1);
    if (!spent.ok) {
      return res.status(402).json({
        error: spent.reason,
        message: spent.message,
        balance: await credits.balance(uid),
      });
    }
    grokCoachSessions.set(uid, now + 12 * 60 * 1000);
  }

  try {
    const apiKey = await getSecret('XAI_API_KEY').catch(() => process.env.XAI_API_KEY);
    if (!apiKey) {
      await credits.refund(uid, spent.charged).catch(() => {});
      grokCoachSessions.delete(uid);
      return res.status(503).json({ error: 'grok_unavailable', detail: 'XAI_API_KEY not configured' });
    }
    const result = await runGrokVisionCoach({
      apiKey,
      prompt: String(prompt).slice(0, 4000),
      imageBase64: String(image).slice(0, 3_500_000),
      mediaType: mediaType || 'image/jpeg',
    });
    res.json({
      text: result.text,
      model: result.model,
      engine: 'grok',
      balance: await credits.balance(uid),
    });
  } catch (e) {
    await credits.refund(uid, spent.charged).catch(() => {});
    grokCoachSessions.delete(uid);
    res.status(500).json({ error: 'grok_coach_failed', detail: e.message });
  }
});

function huddlesOf(uid) {
  return huddlesByUid.get(uid) || [];
}
function saveHuddle(uid, mission) {
  const list = huddlesOf(uid).filter((m) => m.id !== mission.id);
  list.unshift(mission);
  huddlesByUid.set(uid, list.slice(0, 30));
}
function huddleSetStatus(mission, status, patch = {}) {
  Object.assign(mission, patch, { status, updatedAt: Date.now() });
}
function huddlePushLog(mission, text, level = 'info') {
  mission.logs = mission.logs || [];
  mission.logs.push({ t: Date.now(), level, text: String(text).slice(0, 500) });
  if (mission.logs.length > 50) mission.logs = mission.logs.slice(-50);
  mission.updatedAt = Date.now();
}
async function huddleDepsFor(uid) {
  return {
    runGrok: async ({ query, task }) => {
      const apiKey = await getSecret('XAI_API_KEY').catch(() => process.env.XAI_API_KEY);
      if (!apiKey) throw new Error('grok_unavailable');
      const r = await runGrokAgent({
        apiKey,
        query,
        task: task || detectGrokTask(query),
      });
      return r.text;
    },
    planAgents: async ({ goal }) => {
      const res = await anthropic.messages.create({
        model: process.env.CLAUDE_HAIKU_MODEL || 'claude-haiku-4-5-20251001',
        max_tokens: 900,
        system: planTeamPrompt(),
        messages: [{ role: 'user', content: String(goal || '') }],
      });
      return parseTurn(res.content?.[0]?.text);
    },
    huddleTurn: async ({ goal, thread, agents }) => {
      const face = await anthropic.messages.create({
        model: process.env.CLAUDE_HAIKU_MODEL || 'claude-haiku-4-5-20251001',
        max_tokens: 700,
        system: huddleSystemPrompt(),
        messages: [{ role: 'user', content: `Goal: ${goal}\n\nRoster:\n${rosterLine(agents)}\n\nHuddle so far:\n${formatThread(thread) || '(empty)'}` }],
      });
      return parseTurn(face.content?.[0]?.text) || { from: 'Lead', to: 'Asuka', say: 'I have enough to tell you.', done: true, action: 'none' };
    },
    composeAndOpenDoc: async ({ request }) => {
      const doc = await anthropic.messages.create({
        model: process.env.CLAUDE_HAIKU_MODEL || 'claude-haiku-4-5-20251001',
        max_tokens: 900,
        system: 'Write the huddle document as plain text. No persona. No Grok.',
        messages: [{ role: 'user', content: String(request || '').slice(0, 4000) }],
      });
      const text = (doc.content?.[0]?.text || '').trim();
      return { ok: true, title: 'Huddle draft', text };
    },
    draftEmailFromGoal: async ({ goal }) => {
      const mail = await anthropic.messages.create({
        model: process.env.CLAUDE_HAIKU_MODEL || 'claude-haiku-4-5-20251001',
        max_tokens: 500,
        system: 'Draft an email. Return subject on line 1 then the body. Do not send.',
        messages: [{ role: 'user', content: String(goal || '') }],
      });
      const raw = (mail.content?.[0]?.text || '').trim();
      const [subject, ...rest] = raw.split('\n');
      return { ok: true, subject: subject.replace(/^subject:\s*/i, ''), body: rest.join('\n').trim() };
    },
  };
}

// ── HUDDLE — bots talk to each other; Asuka is the face ──
api.post('/ai/huddle', authRequired, async (req, res) => {
  const uid = userIdOf(req);
  const goal = String(req.body?.goal || req.body?.query || '').trim();
  if (goal.length < 8) return res.status(400).json({ error: 'no_goal' });
  const spent = await credits.spend(uid, 'agent', 1);
  if (!spent.ok) {
    return res.status(402).json({ error: spent.reason, message: spent.message, balance: await credits.balance(uid) });
  }
  const mission = {
    id: 'm_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
    goal: goal.slice(0, 2000),
    type: 'huddle',
    status: 'queued',
    source: 'phone',
    uid,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    progress: 0,
    agentName: 'Huddle',
    agents: [],
    pendingConfirm: null,
    thread: [],
    faceLine: null,
    logs: [],
  };
  postTalk(mission, { from: 'Lead', to: 'room', text: `New job: ${mission.goal}` });
  saveHuddle(uid, mission);
  setImmediate(async () => {
    try {
      const deps = await huddleDepsFor(uid);
      huddleSetStatus(mission, 'running', { progress: 8 });
      saveHuddle(uid, mission);
      await runHuddle(mission, deps, {
        executeAgent,
        setStatus: (m, st, patch) => { huddleSetStatus(m, st, patch); saveHuddle(uid, m); },
        pushLog: (m, text, level) => { huddlePushLog(m, text, level); saveHuddle(uid, m); },
        maxTurns: 14,
      });
      saveHuddle(uid, mission);
    } catch (e) {
      huddleSetStatus(mission, 'failed', { summary: e.message || String(e) });
      saveHuddle(uid, mission);
    }
  });
  res.json({
    ok: true,
    mission,
    spoken: "On it — they're talking it through. I'll tell you when they hand it back.",
    balance: await credits.balance(uid),
  });
});

api.get('/ai/huddle', authRequired, (req, res) => {
  res.json({ missions: huddlesOf(userIdOf(req)).slice(0, 20) });
});

/** Mac → phone live board. Snapshot only, no extra credits. */
api.post('/ai/huddle/sync', authRequired, (req, res) => {
  const uid = userIdOf(req);
  const incoming = req.body?.mission;
  if (!incoming || !incoming.id) return res.status(400).json({ error: 'no_mission' });
  const prev = huddlesOf(uid).find((x) => x.id === incoming.id) || {};
  const mission = {
    ...prev,
    ...incoming,
    uid,
    thread: Array.isArray(incoming.thread) ? incoming.thread.slice(-40) : (prev.thread || []),
    agents: Array.isArray(incoming.agents) ? incoming.agents.slice(0, 8) : (prev.agents || []),
    updatedAt: Date.now(),
  };
  saveHuddle(uid, mission);
  res.json({ ok: true, mission });
});

api.get('/ai/huddle/:id', authRequired, (req, res) => {
  const m = huddlesOf(userIdOf(req)).find((x) => x.id === req.params.id);
  if (!m) return res.status(404).json({ error: 'not_found' });
  res.json({ mission: m });
});

api.post('/ai/huddle/:id/confirm', authRequired, async (req, res) => {
  const uid = userIdOf(req);
  const m = huddlesOf(uid).find((x) => x.id === req.params.id);
  if (!m) return res.status(404).json({ error: 'not_found' });
  if (m.status !== 'awaiting_confirm') return res.json({ ok: true, mission: m });
  const approved = !!req.body?.approved;
  postTalk(m, {
    from: 'Asuka',
    to: 'Lead',
    text: approved ? 'He said yes — keep going.' : 'He said skip that step.',
  });
  huddleSetStatus(m, 'running', { pendingConfirm: null, progress: Math.max(m.progress || 40, 50) });
  saveHuddle(uid, m);
  if (approved) {
    setImmediate(async () => {
      try {
        const deps = await huddleDepsFor(uid);
        await runHuddle(m, deps, {
          executeAgent,
          setStatus: (x, st, patch) => { huddleSetStatus(x, st, patch); saveHuddle(uid, x); },
          pushLog: (x, text, level) => { huddlePushLog(x, text, level); saveHuddle(uid, x); },
          maxTurns: 10,
        });
        saveHuddle(uid, m);
      } catch (e) {
        huddleSetStatus(m, 'failed', { summary: e.message || String(e) });
        saveHuddle(uid, m);
      }
    });
  } else {
    huddleSetStatus(m, 'done', { progress: 100, faceLine: 'Okay, skipped. Tell me if you want a different angle.', summary: 'Skipped.' });
    saveHuddle(uid, m);
  }
  res.json({ ok: true, mission: m });
});

// ── 🎤 TRANSCRIBE PROXY — metered STT (Deepgram primary, OpenAI fallback) ──
// App sends { audioBase64 } → we transcribe with OUR keys, charge, return text.
api.post('/ai/transcribe', authRequired, async (req, res) => {
  const uid = userIdOf(req);
  const { audioBase64 } = req.body || {};
  if (!audioBase64) return res.status(400).json({ error: 'no_audio' });
  const mime = String(req.body.mime || 'audio/webm').slice(0, 80);
  const filename = /mp4|m4a|aac/i.test(mime) ? 'audio.m4a' : /wav/i.test(mime) ? 'audio.wav' : 'audio.webm';
  const pre = await credits.check(uid, 'chat', 1);   // transcription ~ chat cost (editable)
  if (!pre.ok) return res.status(402).json({ error: pre.reason, message: pre.message, balance: await credits.balance(uid) });
  try {
    const audio = Buffer.from(audioBase64, 'base64');
    // 1. Deepgram (primary)
    const dgKey = await getSecret('DEEPGRAM_API_KEY').catch(() => process.env.DEEPGRAM_API_KEY);
    if (dgKey) {
      try {
        const dg = await new Promise((resolve, reject) => {
          const r = https.request({ method: 'POST', hostname: 'api.deepgram.com', path: '/v1/listen?model=nova-2&smart_format=true',
            headers: { 'Authorization': 'Token ' + dgKey, 'Content-Type': mime, 'Content-Length': audio.length }, timeout: 15000 },
            (r2) => { let o=''; r2.on('data',c=>o+=c); r2.on('end',()=>resolve(o)); });
          r.on('error', reject); r.on('timeout', () => { r.destroy(); reject(new Error('dg timeout')); });
          r.write(audio); r.end();
        });
        const j = JSON.parse(dg);
        const text = j?.results?.channels?.[0]?.alternatives?.[0]?.transcript;
        if (text) { await credits.charge(uid, 'chat', 1); return res.json({ text, balance: await credits.balance(uid) }); }
      } catch (e) { /* fall through to OpenAI */ }
    }
    // 2. OpenAI Whisper (fallback) — via multipart
    const oaKey = await getSecret('OPENAI_API_KEY').catch(() => process.env.OPENAI_API_KEY);
    if (oaKey) {
      const form = new FormData();
      form.append('file', new Blob([audio], { type: mime }), filename);
      form.append('model', 'whisper-1');
      const r = await fetch('https://api.openai.com/v1/audio/transcriptions', { method: 'POST', headers: { 'Authorization': 'Bearer ' + oaKey }, body: form });
      if (r.ok) { const j = await r.json(); if (j.text) { await credits.charge(uid, 'chat', 1); return res.json({ text: j.text, balance: await credits.balance(uid) }); } }
    }
    res.status(502).json({ error: 'transcription_failed' });
  } catch (e) {
    res.status(500).json({ error: 'transcribe_failed', detail: e.message });
  }
});

// ── 🎨 IMAGE PROXY — metered Gemini image generation, server-side key ──
api.post('/ai/image', authRequired, async (req, res) => {
  const uid = userIdOf(req);
  const { prompt } = req.body || {};
  if (!prompt) return res.status(400).json({ error: 'no_prompt' });
  const pre = await credits.check(uid, 'video', 1);
  if (!pre.ok) return res.status(402).json({ error: pre.reason, message: pre.message, balance: await credits.balance(uid) });
  try {
    const key = await getSecret('GEMINI_API_KEY').catch(() => process.env.GEMINI_API_KEY);
    if (!key) return res.status(500).json({ error: 'image_unavailable' });
    const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=' + key, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseModalities: ['IMAGE', 'TEXT'] } }),
    });
    if (!r.ok) return res.status(502).json({ error: 'image_model_failed' });
    const data = await r.json();
    const parts = (((data.candidates || [])[0] || {}).content || {}).parts || [];
    const part = parts.find(p => p.inlineData && p.inlineData.data);
    if (!part) return res.status(502).json({ error: 'no_image_returned' });
    await credits.charge(uid, 'video', 1);
    res.json({ imageBase64: part.inlineData.data, balance: await credits.balance(uid) });
  } catch (e) {
    res.status(500).json({ error: 'image_failed', detail: e.message });
  }
});
// App sends { text, personality? } → we synthesize with OUR key, charge
// voice credits, return base64 mp3. Keeps the voice key off every device.
api.post('/ai/voice', authRequired, async (req, res) => {
  const uid = userIdOf(req);
  const { text, personality, character, voiceId: reqVoiceId } = req.body || {};
  if (!text || !text.trim()) return res.status(400).json({ error: 'no_text' });

  // voice billed per ~word-block; ~1 unit per 200 chars, min 1
  const units = Math.max(1, Math.ceil(text.length / 200));
  const spent = await credits.spend(uid, 'voice_minute', units);
  if (!spent.ok) return res.status(402).json({ error: spent.reason, message: spent.message, balance: await credits.balance(uid) });

  try {
    const apiKey = await getSecret('ELEVENLABS_API_KEY').catch(() => process.env.ELEVENLABS_API_KEY);
    let likeVoiceId = null;
    try {
      const st = await require('./db').getAsukaState(uid);
      const like = st && st.memory && st.memory.likeness;
      if (like && like.enabled && like.voiceId) likeVoiceId = like.voiceId;
    } catch (_) {}
    // pick the voice: explicit voiceId → replica clone → per-character env → default
    let voiceId = reqVoiceId
      || likeVoiceId
      || (character && process.env['VOICE_ID_' + String(character).toUpperCase()])
      || process.env.VOICE_ID
      || 'TmK7x2BFDD7TOVlR69J2';
    if (!apiKey) {
      await credits.refund(uid, spent.charged).catch(() => {});
      return res.status(500).json({ error: 'voice_unavailable' });
    }

    const isMommy = personality === 'mommy';
    const likenessVoice = !!req.body.likeness || !!reqVoiceId || !!likeVoiceId;
    const payload = {
      text: text.trim().slice(0, 800),
      model_id: likenessVoice ? 'eleven_multilingual_v2' : 'eleven_flash_v2_5',
      voice_settings: {
        stability: likenessVoice ? 0.28 : (isMommy ? 0.75 : 0.45),
        similarity_boost: likenessVoice ? 0.92 : (isMommy ? 0.85 : 0.82),
        style: likenessVoice ? 0.35 : 0,
        use_speaker_boost: true,
      },
    };
    const body = JSON.stringify(payload);

    const audio = await new Promise((resolve, reject) => {
      const r = https.request({
        hostname: 'api.elevenlabs.io', path: `/v1/text-to-speech/${voiceId}?output_format=${likenessVoice ? 'mp3_44100_192' : 'mp3_44100_128'}`, method: 'POST',
        headers: { 'xi-api-key': apiKey, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) },
        timeout: likenessVoice ? 25000 : 10000,
      }, (r2) => {
        const chunks = [];
        r2.on('data', c => chunks.push(c));
        r2.on('end', () => {
          if (r2.statusCode === 200) resolve(Buffer.concat(chunks).toString('base64'));
          else {
            const errBody = Buffer.concat(chunks).toString('utf8').slice(0, 200);
            console.error('EL error', r2.statusCode, '→', errBody);
            if (r2.statusCode === 401) {
              reject(new Error('ElevenLabs 401 — rotate ELEVENLABS_API_KEY in AWS Secrets Manager / .env'));
            } else reject(new Error('el status ' + r2.statusCode));
          }
        });
      });
      r.on('error', reject); r.on('timeout', () => { r.destroy(); reject(new Error('voice timeout')); });
      r.write(body); r.end();
    });

    res.json({ audio, balance: await credits.balance(uid) });
  } catch (e) {
    await credits.refund(uid, spent.charged).catch(() => {});
    res.status(500).json({ error: 'voice_failed', detail: e.message });
  }
});

function _elMultipart(fields, files) {
  const boundary = '----AsukaVoice' + crypto.randomBytes(12).toString('hex');
  const chunks = [];
  for (const [k, v] of Object.entries(fields || {})) {
    chunks.push(Buffer.from('--' + boundary + '\r\nContent-Disposition: form-data; name="' + k + '"\r\n\r\n' + String(v) + '\r\n'));
  }
  for (const f of files || []) {
    chunks.push(Buffer.from(
      '--' + boundary + '\r\nContent-Disposition: form-data; name="files"; filename="' +
      String(f.name || 'sample.mp3').replace(/"/g, '') + '"\r\nContent-Type: ' + (f.mime || 'audio/mpeg') + '\r\n\r\n'
    ));
    chunks.push(f.buf);
    chunks.push(Buffer.from('\r\n'));
  }
  chunks.push(Buffer.from('--' + boundary + '--\r\n'));
  return { boundary, body: Buffer.concat(chunks) };
}

// Instant-clone a custom voice from user-supplied samples (ElevenLabs).
api.post('/ai/voice-clone', authRequired, async (req, res) => {
  const uid = userIdOf(req);
  const { name, samples } = req.body || {};
    const clips = Array.isArray(samples) ? samples.slice(0, 5) : [];
  if (!clips.length) return res.status(400).json({ error: 'no_samples' });
  const spent = await credits.spend(uid, 'voice_minute', 5);
  if (!spent.ok) {
    return res.status(402).json({ error: spent.reason, message: spent.message, balance: await credits.balance(uid) });
  }
  try {
    const apiKey = await getSecret('ELEVENLABS_API_KEY').catch(() => process.env.ELEVENLABS_API_KEY);
    if (!apiKey) {
      await credits.refund(uid, spent.charged).catch(() => {});
      return res.status(500).json({ error: 'voice_unavailable' });
    }
    const files = [];
    for (const s of clips) {
      const buf = Buffer.from(String(s.audioBase64 || ''), 'base64');
      if (buf.length < 4000 || buf.length > 12 * 1024 * 1024) continue;
      files.push({ name: String(s.name || 'sample.mp3').slice(0, 80), mime: s.mime || 'audio/mpeg', buf });
    }
    if (!files.length) {
      await credits.refund(uid, spent.charged).catch(() => {});
      return res.status(400).json({ error: 'samples_too_small' });
    }
    const label = String(name || 'asuka-likeness').replace(/[^\w\s-]/g, '').trim().slice(0, 40) || 'asuka-likeness';
    const mp = _elMultipart({
      name: label,
      description: 'Asuka likeness clone',
      remove_background_noise: 'true',
    }, files);
    const voiceId = await new Promise((resolve, reject) => {
      const r = https.request({
        hostname: 'api.elevenlabs.io',
        path: '/v1/voices/add',
        method: 'POST',
        headers: {
          'xi-api-key': apiKey,
          'Content-Type': 'multipart/form-data; boundary=' + mp.boundary,
          'Content-Length': mp.body.length,
        },
        timeout: 60000,
      }, (r2) => {
        const chunks = [];
        r2.on('data', (c) => chunks.push(c));
        r2.on('end', () => {
          const raw = Buffer.concat(chunks).toString('utf8');
          let j = {};
          try { j = JSON.parse(raw); } catch (_) {}
          if (r2.statusCode === 200 && (j.voice_id || j.voiceId)) return resolve(j.voice_id || j.voiceId);
          console.error('EL clone error', r2.statusCode, raw.slice(0, 240));
          reject(new Error(j.detail && j.detail.message ? j.detail.message : ('el clone ' + r2.statusCode)));
        });
      });
      r.on('error', reject);
      r.on('timeout', () => { r.destroy(); reject(new Error('clone timeout')); });
      r.write(mp.body); r.end();
    });
    res.json({ voiceId, balance: await credits.balance(uid) });
  } catch (e) {
    await credits.refund(uid, spent.charged).catch(() => {});
    res.status(500).json({ error: 'clone_failed', detail: e.message });
  }
});

// ═══════════════════════════════════════════════════════════════════
// ☁️ STATE SYNC — Asuka's soul, one record per user, shared PC ↔ phone.
// Stores memory, bond, tier, coins, level, streaks, personality, lessons.
// Now backed by POSTGRES (asuka_state table) via db.js — synced PC ↔ phone.
// GET  /state        → the user's full state (empty defaults on first call)
// PUT  /state        → replace (last-write-wins with client timestamp)
// PATCH /state       → merge a few fields (bond +1, coins -50, etc.)
// ═══════════════════════════════════════════════════════════════════
const db = require('./db');
db.initDB().then(async () => {
  try {
    await tradingStore.initTradingStore({
      pool: db.pool,
      paperFile: PAPER_FILE,
      snipesFile: SNIPES_FILE,
      signalsFile: DAILY_SIGNALS_FILE,
      paperBalance: PAPER_BALANCE,
    });
  } catch (e) {
    console.warn('trading-store init:', e.message);
  }
}).catch((e) => console.error('DB init:', e.message));

api.get('/state', authRequired, async (req, res) => {
  try {
    await db.upsertUser(req.user.userId, req.user.email, req.user.name);
    const state = await db.getAsukaState(req.user.userId);
    res.json(state);
  } catch (e) { res.status(500).json({ error: e.message }); }
});
api.put('/state', authRequired, async (req, res) => {
  try {
    const incoming = req.body || {};
    await db.upsertUser(req.user.userId, req.user.email, req.user.name);
    const cur = await db.getAsukaState(req.user.userId);
    // last-write-wins: reject if client state is older than server (unless force)
    if (!incoming.force && incoming.updatedAt && cur.updatedAt && incoming.updatedAt < cur.updatedAt) {
      return res.status(409).json({ error: 'stale', server: cur });
    }
    const next = { ...incoming }; delete next.force;
    const saved = await db.saveAsukaState(req.user.userId, next);
    res.json({ ok: true, state: saved });
  } catch (e) { res.status(500).json({ error: e.message }); }
});
api.patch('/state', authRequired, async (req, res) => {
  try {
    await db.upsertUser(req.user.userId, req.user.email, req.user.name);
    const saved = await db.patchAsukaState(req.user.userId, req.body || {});
    res.json({ ok: true, state: saved });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ── Wallet tracker (Moralis — same as PC get-wallet-data) ──
const _walletCache = {};
async function fetchJson(url, headers, ms = 8000) {
  const ac = new AbortController();
  const t = setTimeout(() => ac.abort(), ms);
  try {
    const res = await fetch(url, { headers, signal: ac.signal });
    if (!res.ok) return null;
    return res.json();
  } catch (_e) { return null; }
  finally { clearTimeout(t); }
}

api.get('/wallet/:chain/:address', authRequired, async (req, res) => {
  try {
    const key = process.env.MORALIS_API_KEY;
    if (!key) return res.status(404).json({ error: 'MORALIS_API_KEY not configured' });
    const addr = decodeURIComponent(req.params.address || '').trim();
    const chain = (req.params.chain || 'bsc').toLowerCase();
    const ck = `${addr}|${chain}`;
    const cached = _walletCache[ck];
    if (cached && Date.now() - cached.ts < 60000) return res.json(cached.data);

    const chainMap = { eth: '0x1', bsc: '0x38', polygon: '0x89', arbitrum: '0xa4b1', base: '0x2105', sol: 'mainnet' };
    const nativeSymbols = { eth: 'ETH', bsc: 'BNB', polygon: 'MATIC', arbitrum: 'ETH', base: 'ETH', sol: 'SOL' };
    const chainId = chainMap[chain] || '0x38';
    const isSol = chain === 'sol';
    let tokens = [], txns = [], totalUsd = 0;

    if (isSol) {
      const data = await fetchJson(`https://solana-gateway.moralis.io/account/mainnet/${addr}/portfolio`, { 'X-API-Key': key }) || {};
      tokens = (data.tokens || []).map(t => ({ symbol: t.symbol, balance: t.amount, usdValue: t.usdValue || 0 }));
      totalUsd = data.totalUsd || 0;
    } else {
      const [nativeData, tokensData, txnsData] = await Promise.all([
        fetchJson(`https://deep-index.moralis.io/api/v2.2/${addr}/balance?chain=${chainId}`, { 'X-API-Key': key }),
        fetchJson(`https://deep-index.moralis.io/api/v2.2/${addr}/erc20?chain=${chainId}&limit=20`, { 'X-API-Key': key }),
        fetchJson(`https://deep-index.moralis.io/api/v2.2/${addr}?chain=${chainId}&limit=5`, { 'X-API-Key': key }),
      ]);
      const nativeBal = parseFloat(nativeData?.balance || 0) / 1e18;
      const nativeSymbol = nativeSymbols[chain] || 'ETH';
      let nativePrice = 0;
      try {
        const priceStr = await getCryptoPrice(nativeSymbol.toLowerCase());
        const m = priceStr?.match(/[\$]?([\d,]+\.?\d*)/);
        if (m) nativePrice = parseFloat(m[1].replace(',', ''));
      } catch (_e) {}
      const nativeUsd = nativeBal * nativePrice;
      if (nativeBal > 0.0001) {
        tokens.push({ symbol: nativeSymbol, balance: nativeBal, usdValue: nativeUsd });
        totalUsd += nativeUsd;
      }
      const erc20 = (tokensData?.result || []).map(t => ({
        symbol: t.symbol,
        balance: parseFloat(t.balance) / Math.pow(10, parseInt(t.decimals) || 18),
        usdValue: parseFloat(t.usd_value || t.usdValue || 0),
      })).filter(t => t.balance > 0);
      tokens = tokens.concat(erc20);
      totalUsd += erc20.reduce((s, t) => s + t.usdValue, 0);
      const seen = new Set();
      txns = (txnsData?.result || []).filter(t => {
        if (seen.has(t.hash)) return false;
        seen.add(t.hash);
        return true;
      }).map(t => ({
        type: t.from_address?.toLowerCase() === addr.toLowerCase() ? 'send' : 'receive',
        amount: parseFloat(t.value) / 1e18,
        symbol: nativeSymbol,
        date: new Date(t.block_timestamp).toLocaleDateString(),
        hash: t.hash,
      }));
    }

    tokens = tokens.filter(t => !(t.usdValue === 0 && t.balance > 1e9));
    tokens.sort((a, b) => (b.usdValue || 0) - (a.usdValue || 0));
    const out = { tokens, txns, totalUsd, pnl24h: 0, fetchedAt: Date.now() };
    _walletCache[ck] = { data: out, ts: Date.now() };
    res.json(out);
  } catch (e) {
    console.error('wallet:', e.message);
    res.status(500).json({ error: e.message });
  }
});

// ── Markets proxy (CoinGecko + Binance fallback, cached — avoids mobile rate limits) ──
const DEFAULT_MARKET_IDS = ['bitcoin', 'ethereum', 'solana', 'binancecoin', 'ripple', 'dogecoin', 'cardano', 'avalanche-2', 'chainlink', 'polkadot'];
const COIN_META = {
  bitcoin: { symbol: 'BTC', name: 'Bitcoin', image: 'https://assets.coingecko.com/coins/images/1/small/bitcoin.png' },
  ethereum: { symbol: 'ETH', name: 'Ethereum', image: 'https://assets.coingecko.com/coins/images/279/small/ethereum.png' },
  solana: { symbol: 'SOL', name: 'Solana', image: 'https://assets.coingecko.com/coins/images/4128/small/solana.png' },
  binancecoin: { symbol: 'BNB', name: 'BNB', image: 'https://assets.coingecko.com/coins/images/825/small/bnb-icon2_2x.png' },
  ripple: { symbol: 'XRP', name: 'XRP', image: 'https://assets.coingecko.com/coins/images/44/small/xrp-symbol-white-128.png' },
  dogecoin: { symbol: 'DOGE', name: 'Dogecoin', image: 'https://assets.coingecko.com/coins/images/5/small/dogecoin.png' },
  cardano: { symbol: 'ADA', name: 'Cardano', image: 'https://assets.coingecko.com/coins/images/975/small/cardano.png' },
  'avalanche-2': { symbol: 'AVAX', name: 'Avalanche', image: 'https://assets.coingecko.com/coins/images/12559/small/Avalanche_Circle_RedWhite_Trans.png' },
  chainlink: { symbol: 'LINK', name: 'Chainlink', image: 'https://assets.coingecko.com/coins/images/877/small/chainlink-new-logo.png' },
  polkadot: { symbol: 'DOT', name: 'Polkadot', image: 'https://assets.coingecko.com/coins/images/12171/small/polkadot.png' },
};
let _marketsCache = { key: '', ts: 0, data: [] };

async function fetchMarketsBinance(ids) {
  const pairs = ids.filter((id) => COIN_META[id]).map((id) => COIN_META[id].symbol + 'USDT');
  if (!pairs.length) return [];
  try {
    const url = 'https://api.binance.com/api/v3/ticker/24hr?symbols=' + encodeURIComponent(JSON.stringify(pairs));
    const res = await fetch(url);
    const tickers = await res.json();
    if (!Array.isArray(tickers)) return [];
    const bySym = Object.fromEntries(tickers.map((t) => [t.symbol, t]));
    return ids.filter((id) => COIN_META[id]).map((id) => {
      const meta = COIN_META[id];
      const t = bySym[meta.symbol + 'USDT'];
      if (!t) return null;
      return {
        id,
        symbol: meta.symbol.toLowerCase(),
        name: meta.name,
        image: meta.image,
        current_price: parseFloat(t.lastPrice),
        price_change_percentage_24h: parseFloat(t.priceChangePercent),
      };
    }).filter(Boolean);
  } catch (_e) {
    return [];
  }
}

api.get('/markets', authOptional, async (req, res) => {
  try {
    const ids = String(req.query.ids || DEFAULT_MARKET_IDS.join(',')).split(',').map((s) => s.trim()).filter(Boolean);
    const cacheKey = [...new Set(ids)].sort().join(',');
    if (_marketsCache.key === cacheKey && Date.now() - _marketsCache.ts < 90000) {
      return res.json({ markets: _marketsCache.data, cached: true });
    }
    const settings = loadSettings();
    const cgKey = settings.coingeckoKey || process.env.COINGECKO_API_KEY || '';
    const headers = cgKey ? { 'x-cg-demo-api-key': cgKey } : {};
    const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${cacheKey}&order=market_cap_desc&price_change_percentage=24h&per_page=100`;
    const r = await fetch(url, { headers });
    const j = await r.json();
    let markets = Array.isArray(j) ? j : [];
    if (!markets.length) markets = await fetchMarketsBinance(ids);
    if (markets.length) {
      _marketsCache = { key: cacheKey, ts: Date.now(), data: markets };
    }
    res.json({ markets, source: markets.length && Array.isArray(j) && j.length ? 'coingecko' : 'binance' });
  } catch (e) {
    const fallback = await fetchMarketsBinance(DEFAULT_MARKET_IDS);
    res.json({ markets: fallback, source: 'binance', error: e.message });
  }
});

api.get('/markets/search', authOptional, async (req, res) => {
  try {
    const q = String(req.query.q || '').trim();
    if (!q) return res.json({ coins: [] });
    const settings = loadSettings();
    const cgKey = settings.coingeckoKey || process.env.COINGECKO_API_KEY || '';
    const headers = cgKey ? { 'x-cg-demo-api-key': cgKey } : {};
    const r = await fetch(`https://api.coingecko.com/api/v3/search?query=${encodeURIComponent(q)}`, { headers });
    const j = await r.json();
    const coins = (j.coins || []).slice(0, 10).map((c) => ({
      id: c.id, symbol: c.symbol, name: c.name, thumb: c.thumb,
    }));
    res.json({ coins });
  } catch (e) {
    res.status(500).json({ coins: [], error: e.message });
  }
});

// ── Launch / website builder (mobile — returns HTML for WebView preview) ──
api.post('/launch/build-site', authRequired, async (req, res) => {
  try {
    const form = req.body || {};
    const siteType = form.siteType || 'coin';
    const isCoin = siteType === 'coin';
    const prompt = isCoin
      ? `You are an elite web designer. Build a COMPLETE single-file HTML crypto token launch site.

TOKEN: ${form.name} ($${form.symbol || form.name})
TAGLINE: ${form.tagline || 'community meme coin'}
${form.customBrief ? 'REQUESTS: ' + form.customBrief : ''}

Sections: navbar, hero with CTAs, stats bar, about, how to buy, FAQ accordion, footer with DYOR.
Dark premium theme, responsive, copy-CA button, particle canvas, no external libraries.
Output ONLY raw HTML from <!DOCTYPE html> to </html>. No fences.`
      : `You are an elite web designer. Build a COMPLETE single-file HTML ${siteType} website.

NAME: ${form.name}
TAGLINE: ${form.tagline || ''}
${form.customBrief ? 'REQUESTS: ' + form.customBrief : ''}

Professional ${siteType} site — hero, about, contact, footer. No lorem ipsum.
Output ONLY raw HTML from <!DOCTYPE html> to </html>. No fences.`;

    const gen = await anthropic.messages.create({
      model: CLAUDE_MODEL,
      max_tokens: 16000,
      messages: [{ role: 'user', content: prompt }],
    });
    let raw = (gen.content[0]?.text || '').trim().replace(/```html\n?/gi, '').replace(/```/g, '');
    const ds = raw.search(/<!DOCTYPE|<html/i);
    if (ds > 0) raw = raw.slice(ds);
    const html = raw.trim();
    if (html.length < 800 || !/<\/html>/i.test(html)) {
      return res.status(422).json({ success: false, error: 'Generation incomplete — try again' });
    }
    const out = form.logoDataUri ? html.replace(/__LOGO__/g, form.logoDataUri) : html;
    res.json({ success: true, html: out, siteType, sizeKB: (out.length / 1024).toFixed(0) });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

function parseJsonLoose(text) {
  try { return JSON.parse(text); } catch (_e) {}
  const m = String(text || '').match(/\{[\s\S]*\}/);
  if (m) try { return JSON.parse(m[0]); } catch (_e2) {}
  return {};
}

async function dexAnalyze(ca) {
  const ac = new AbortController();
  const t = setTimeout(() => ac.abort(), 8000);
  try {
    const res = await fetch(`https://api.dexscreener.com/latest/dex/tokens/${ca}`, { signal: ac.signal });
    const data = await res.json();
    if (!data?.pairs?.length) return { found: false };
    const p = data.pairs.sort((a, b) => (b.liquidity?.usd || 0) - (a.liquidity?.usd || 0))[0];
    const liq = p.liquidity?.usd || 0;
    const flags = [];
    if (liq < 10000) flags.push('Liquidity under $10K — rug risk');
    else if (liq < 50000) flags.push('Low liquidity (<$50K)');
    if ((p.volume?.h24 || 0) < 5000) flags.push('Dead volume (<$5K/24h)');
    const ageH = p.pairCreatedAt ? (Date.now() - p.pairCreatedAt) / 3.6e6 : null;
    if (ageH !== null && ageH < 24) flags.push(`Token is ${ageH.toFixed(0)}h old`);
    if (Math.abs(p.priceChange?.h1 || 0) > 50) flags.push('±50% in 1h — extreme volatility');
    return {
      found: true, ca, chain: p.chainId, dex: p.dexId,
      symbol: p.baseToken?.symbol, name: p.baseToken?.name,
      priceUsd: parseFloat(p.priceUsd), liquidity: liq,
      volume24h: p.volume?.h24 || 0, fdv: p.fdv || null,
      change: { h1: p.priceChange?.h1, h6: p.priceChange?.h6, h24: p.priceChange?.h24 },
      ageHours: ageH, flags, url: p.url,
    };
  } catch (e) { return { found: false, error: e.message }; }
  finally { clearTimeout(t); }
}

async function checkHoneypot(ca, chain) {
  const chainId = LIFI_CHAIN[String(chain).toLowerCase()];
  if (!chainId || !String(ca).startsWith('0x')) return null;
  try {
    const ac = new AbortController();
    const t = setTimeout(() => ac.abort(), 6000);
    const res = await fetch(`https://api.honeypot.is/v2/IsHoneypot?address=${ca}&chainID=${chainId}`, { signal: ac.signal });
    clearTimeout(t);
    if (!res.ok) return null;
    return res.json();
  } catch (_e) { return null; }
}

function defaultSnipeSettings() {
  return {
    slippage: 15,
    tpPct: 100,
    slPct: 30,
    autoSnipeEnabled: false,
    minLiquidityUsd: 15000,
    maxTokenAgeHours: 48,
    priorityFeeGwei: 3,
    antiRugEnabled: true,
    copySnipeEnabled: false,
    copySnipeUsd: 50,
    presets: [25, 50, 100, 250],
  };
}

function ensureSnipeDoc(d) {
  if (!d.settings) d.settings = defaultSnipeSettings();
  if (!d.watchlist) d.watchlist = [];
  if (!d.copyWallets) d.copyWallets = [];
  if (!d.limitOrders) d.limitOrders = [];
  if (!d.copySnapshots) d.copySnapshots = {};
  if (!d.positions) d.positions = [];
  if (!d.alerts) d.alerts = [];
  return d;
}

async function enrichAnalyze(info, antiRug = true) {
  if (!info?.found) return info;
  if (antiRug) {
    const hp = await checkHoneypot(info.ca, info.chain);
    if (hp?.honeypotResult?.isHoneypot) {
      info.flags = [...(info.flags || []), '🚨 HONEYPOT — do not buy'];
      info.honeypot = true;
    }
    if (hp?.simulationResult?.buyTax > 10 || hp?.simulationResult?.sellTax > 10) {
      info.flags = [...(info.flags || []), `⚠️ High tax buy ${hp.simulationResult.buyTax}% / sell ${hp.simulationResult.sellTax}%`];
    }
  }
  return info;
}

function closeSnipePosition(d, p, info, reason) {
  p.status = 'closed';
  p.exitPrice = info?.priceUsd || p.entryPrice;
  p.pnlUsd = p.tokens * p.exitPrice - p.amountUsd;
  p.pnlPct = ((p.exitPrice - p.entryPrice) / p.entryPrice) * 100;
  p.closeTime = Date.now();
  p.closeReason = reason;
}

async function runSnipeAutomation(d) {
  ensureSnipeDoc(d);
  const s = d.settings;
  const out = { closed: [], autoBuys: [], copyAlerts: [], limitTriggers: [], alerts: [] };

  const open = (d.positions || []).filter(p => p.status === 'open');
  for (const p of open) {
    try {
      const info = await dexAnalyze(p.ca);
      if (!info.found) continue;
      p.currentPrice = info.priceUsd;
      p.pnlPct = ((info.priceUsd - p.entryPrice) / p.entryPrice) * 100;
      p.pnlUsd = p.tokens * info.priceUsd - p.amountUsd;
      const tp = p.takeProfitPct ?? s.tpPct;
      const sl = p.stopLossPct ?? s.slPct;
      if (p.pnlPct >= tp) {
        closeSnipePosition(d, p, info, 'take_profit');
        out.closed.push({ id: p.id, reason: 'take_profit', position: p, mode: p.mode });
      } else if (p.pnlPct <= -sl) {
        closeSnipePosition(d, p, info, 'stop_loss');
        out.closed.push({ id: p.id, reason: 'stop_loss', position: p, mode: p.mode });
      }
    } catch (_e) {}
  }

  if (s.autoSnipeEnabled) {
    for (const w of d.watchlist.filter(x => !x.sniped)) {
      try {
        const info = await enrichAnalyze(await dexAnalyze(w.ca), s.antiRugEnabled);
        if (!info.found || info.honeypot) continue;
        if ((info.liquidity || 0) < s.minLiquidityUsd) continue;
        if (info.ageHours != null && info.ageHours > s.maxTokenAgeHours) continue;
        const usd = w.usd || 50;
        const pos = {
          id: Date.now() + Math.floor(Math.random() * 1000),
          ca: info.ca, chain: info.chain, symbol: info.symbol,
          entryPrice: info.priceUsd, amountUsd: usd, tokens: usd / info.priceUsd,
          time: Date.now(), status: 'open', mode: 'paper',
          takeProfitPct: s.tpPct, stopLossPct: s.slPct,
          autoSnipe: true,
        };
        d.positions.push(pos);
        w.sniped = true;
        w.snipedAt = Date.now();
        out.autoBuys.push({ ca: w.ca, symbol: info.symbol, usd, positionId: pos.id });
        out.alerts.push({ type: 'auto_snipe', text: `Auto-sniped ${info.symbol} $${usd}` });
      } catch (_e) {}
    }
  }

  for (const o of d.limitOrders.filter(x => x.status === 'pending')) {
    try {
      const info = await dexAnalyze(o.ca);
      if (!info.found || !info.priceUsd) continue;
      const hit = o.side === 'buy'
        ? info.priceUsd <= o.targetPrice
        : info.priceUsd >= o.targetPrice;
      if (!hit) continue;
      if (o.side === 'buy') {
        const usd = o.usd || 50;
        const pos = {
          id: Date.now() + Math.floor(Math.random() * 1000),
          ca: info.ca, chain: info.chain, symbol: info.symbol,
          entryPrice: info.priceUsd, amountUsd: usd, tokens: usd / info.priceUsd,
          time: Date.now(), status: 'open', mode: 'paper',
          takeProfitPct: s.tpPct, stopLossPct: s.slPct,
          limitOrderId: o.id,
        };
        d.positions.push(pos);
        o.status = 'filled';
        o.filledAt = Date.now();
        out.limitTriggers.push({ orderId: o.id, side: 'buy', ca: o.ca, symbol: info.symbol });
        out.alerts.push({ type: 'limit', text: `Limit buy filled ${info.symbol} @ ${info.priceUsd}` });
      } else {
        const p = d.positions.find(x => x.ca === o.ca && x.status === 'open');
        if (p) {
          closeSnipePosition(d, p, info, 'limit_sell');
          out.closed.push({ id: p.id, reason: 'limit_sell', position: p, mode: p.mode });
        }
        o.status = 'filled';
        out.limitTriggers.push({ orderId: o.id, side: 'sell', ca: o.ca, symbol: info.symbol });
      }
    } catch (_e) {}
  }

  const moralisKey = process.env.MORALIS_API_KEY;
  if (moralisKey && d.copyWallets.length) {
    for (const cw of d.copyWallets) {
      try {
        const chain = (cw.chain || 'bsc').toLowerCase();
        const snapKey = `${cw.address}|${chain}`;
        const prev = new Set((d.copySnapshots[snapKey] || []).map(t => t.mint || t.symbol));
        let tokens = [];
        if (chain === 'sol') {
          const data = await fetchJson(`https://solana-gateway.moralis.io/account/mainnet/${cw.address}/portfolio`, { 'X-API-Key': moralisKey });
          tokens = (data?.tokens || []).filter(t => (t.usdValue || 0) > 5).map(t => ({ mint: t.mint, symbol: t.symbol, usdValue: t.usdValue }));
        } else {
          const chainMap = { eth: '0x1', bsc: '0x38', polygon: '0x89', base: '0x2105' };
          const chainId = chainMap[chain] || '0x38';
          const tokensData = await fetchJson(`https://deep-index.moralis.io/api/v2.2/${cw.address}/erc20?chain=${chainId}&limit=30`, { 'X-API-Key': moralisKey });
          tokens = (tokensData?.result || []).filter(t => parseFloat(t.usd_value || 0) > 5).map(t => ({
            mint: t.token_address, symbol: t.symbol, usdValue: parseFloat(t.usd_value || 0),
          }));
        }
        d.copySnapshots[snapKey] = tokens;
        for (const t of tokens) {
          const key = t.mint || t.symbol;
          if (prev.has(key)) continue;
          out.copyAlerts.push({ wallet: cw.address, label: cw.label, ca: t.mint, symbol: t.symbol, chain });
          out.alerts.push({ type: 'copy', text: `${cw.label || 'Wallet'} bought ${t.symbol}` });
          if (s.copySnipeEnabled && t.mint) {
            const info = await enrichAnalyze(await dexAnalyze(t.mint), s.antiRugEnabled);
            if (info.found && !info.honeypot && (info.liquidity || 0) >= s.minLiquidityUsd) {
              const usd = s.copySnipeUsd || 50;
              const pos = {
                id: Date.now() + Math.floor(Math.random() * 1000),
                ca: info.ca, chain: info.chain, symbol: info.symbol,
                entryPrice: info.priceUsd, amountUsd: usd, tokens: usd / info.priceUsd,
                time: Date.now(), status: 'open', mode: 'paper',
                takeProfitPct: s.tpPct, stopLossPct: s.slPct,
                copyFrom: cw.address,
              };
              d.positions.push(pos);
              out.autoBuys.push({ ca: t.mint, symbol: t.symbol, usd, copyFrom: cw.address, positionId: pos.id });
            }
          }
        }
      } catch (_e) {}
    }
  }

  d.alerts = [...out.alerts, ...(d.alerts || [])].slice(0, 40);
  tradingStore.saveSnipes(d);
  return out;
}

const LIFI_CHAIN = {
  bsc: '56', ethereum: '1', eth: '1', base: '8453', polygon: '137', arbitrum: '42161',
};
const NATIVE_ZERO = '0x0000000000000000000000000000000000000000';
const SOL_MINT = 'So11111111111111111111111111111111111111112';
const APP_REDIRECT = 'waifu://snipe-done';

async function nativeTokenUsd(chain) {
  const id = { bsc: 'binancecoin', ethereum: 'ethereum', eth: 'ethereum', base: 'ethereum', polygon: 'matic-network', arbitrum: 'ethereum' }[String(chain).toLowerCase()] || 'ethereum';
  try {
    const ac = new AbortController();
    const t = setTimeout(() => ac.abort(), 5000);
    const res = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${id}&vs_currencies=usd`, { signal: ac.signal });
    clearTimeout(t);
    const j = await res.json();
    return j[id]?.usd || (chain === 'bsc' ? 600 : 3000);
  } catch (_e) {
    return chain === 'bsc' ? 600 : 3000;
  }
}

async function buildEvmBuyTx(ca, usd, walletAddress, info, slippage = 15) {
  const chainKey = LIFI_CHAIN[String(info.chain).toLowerCase()];
  if (!chainKey) return { success: false, error: `Live EVM snipe not supported on ${info.chain} yet` };
  const nativeUsd = await nativeTokenUsd(info.chain);
  const fromAmount = BigInt(Math.max(1, Math.floor((usd / nativeUsd) * 1e18)));
  const slip = Math.min(50, Math.max(1, Number(slippage) || 15)) / 100;
  const url = new URL('https://li.quest/v1/quote');
  url.searchParams.set('fromChain', chainKey);
  url.searchParams.set('toChain', chainKey);
  url.searchParams.set('fromToken', NATIVE_ZERO);
  url.searchParams.set('toToken', ca.startsWith('0x') ? ca : `0x${ca}`);
  url.searchParams.set('fromAmount', fromAmount.toString());
  url.searchParams.set('fromAddress', walletAddress);
  url.searchParams.set('slippage', String(slip));
  url.searchParams.set('integrator', 'waifu-ai');
  const res = await fetch(url.toString());
  const quote = await res.json();
  const tr = quote?.transactionRequest;
  if (!tr?.to || !tr?.data) {
    return { success: false, error: quote?.message || quote?.error || 'No swap route — low liquidity?' };
  }
  return {
    success: true,
    kind: 'evm',
    chain: info.chain,
    eip155: `eip155:${tr.chainId || chainKey}`,
    tx: {
      to: tr.to,
      data: tr.data,
      value: tr.value ? (String(tr.value).startsWith('0x') ? tr.value : `0x${BigInt(tr.value).toString(16)}`) : '0x0',
    },
    estimate: quote.estimate,
  };
}

async function buildSolBuyTx(ca, usd, walletAddress, slippage = 15) {
  let solUsd = 150;
  try {
    const r = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd');
    const j = await r.json();
    solUsd = j.solana?.usd || 150;
  } catch (_e) {}
  const lamports = BigInt(Math.max(10000000, Math.floor((usd / solUsd) * 1e9)));
  const bps = Math.min(5000, Math.max(50, (Number(slippage) || 15) * 100));
  const qUrl = `https://quote-api.jup.ag/v6/quote?inputMint=${SOL_MINT}&outputMint=${encodeURIComponent(ca)}&amount=${lamports}&slippageBps=${bps}`;
  const qRes = await fetch(qUrl);
  const quote = await qRes.json();
  if (!quote?.routePlan) return { success: false, error: quote?.error || 'Jupiter quote failed' };
  const sRes = await fetch('https://quote-api.jup.ag/v6/swap', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      quoteResponse: quote,
      userPublicKey: walletAddress,
      wrapAndUnwrapSol: true,
      dynamicComputeUnitLimit: true,
    }),
  });
  const swap = await sRes.json();
  const txB64 = swap?.swapTransaction;
  if (!txB64) return { success: false, error: swap?.error || 'Jupiter swap build failed' };
  const phantomUrl = `https://phantom.app/ul/v1/signAndSendTransaction?transaction=${encodeURIComponent(txB64)}&redirect_link=${encodeURIComponent(APP_REDIRECT)}`;
  return { success: true, kind: 'solana', chain: 'solana', phantomUrl, swapTransaction: txB64 };
}

async function buildEvmSellTx(position, walletAddress) {
  const chainKey = LIFI_CHAIN[String(position.chain).toLowerCase()];
  if (!chainKey) return { success: false, error: 'Chain not supported for live sell' };
  const tokenAmount = BigInt(Math.max(1, Math.floor(Number(position.tokens || 0) * 1e18)));
  const url = new URL('https://li.quest/v1/quote');
  url.searchParams.set('fromChain', chainKey);
  url.searchParams.set('toChain', chainKey);
  url.searchParams.set('fromToken', position.ca.startsWith('0x') ? position.ca : `0x${position.ca}`);
  url.searchParams.set('toToken', NATIVE_ZERO);
  url.searchParams.set('fromAmount', tokenAmount.toString());
  url.searchParams.set('fromAddress', walletAddress);
  url.searchParams.set('slippage', '0.15');
  url.searchParams.set('integrator', 'waifu-ai');
  const res = await fetch(url.toString());
  const quote = await res.json();
  const tr = quote?.transactionRequest;
  if (!tr?.to) return { success: false, error: quote?.message || 'No sell route' };
  return {
    success: true,
    kind: 'evm',
    eip155: `eip155:${tr.chainId || chainKey}`,
    tx: { to: tr.to, data: tr.data, value: tr.value || '0x0' },
  };
}

async function buildSolSellTx(position, walletAddress) {
  const amount = BigInt(Math.max(1, Math.floor(Number(position.tokens || 0) * 1e6)));
  const qUrl = `https://quote-api.jup.ag/v6/quote?inputMint=${encodeURIComponent(position.ca)}&outputMint=${SOL_MINT}&amount=${amount}&slippageBps=1500`;
  const qRes = await fetch(qUrl);
  const quote = await qRes.json();
  if (!quote?.routePlan) return { success: false, error: 'Jupiter sell quote failed' };
  const sRes = await fetch('https://quote-api.jup.ag/v6/swap', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ quoteResponse: quote, userPublicKey: walletAddress, wrapAndUnwrapSol: true }),
  });
  const swap = await sRes.json();
  if (!swap?.swapTransaction) return { success: false, error: 'Jupiter sell swap failed' };
  const phantomUrl = `https://phantom.app/ul/v1/signAndSendTransaction?transaction=${encodeURIComponent(swap.swapTransaction)}&redirect_link=${encodeURIComponent(APP_REDIRECT)}`;
  return { success: true, kind: 'solana', phantomUrl };
}

// ── DEX Sniper (Maestro-style) ──
api.get('/snipes', authRequired, async (_req, res) => {
  try {
    const d = ensureSnipeDoc(tradingStore.loadSnipes());
    const automation = await runSnipeAutomation(d);
    const open = (d.positions || []).filter(p => p.status === 'open').slice(-20);
    for (const p of open) {
      try {
        const info = await dexAnalyze(p.ca);
        if (info.found) {
          p.currentPrice = info.priceUsd;
          p.pnlPct = ((info.priceUsd - p.entryPrice) / p.entryPrice * 100);
          p.pnlUsd = p.tokens * info.priceUsd - p.amountUsd;
        }
      } catch (_e) {}
    }
    tradingStore.saveSnipes(d);
    res.json({
      positions: (d.positions || []).slice(-40).reverse(),
      settings: d.settings,
      watchlist: d.watchlist,
      copyWallets: d.copyWallets,
      limitOrders: d.limitOrders.filter(o => o.status === 'pending'),
      alerts: (d.alerts || []).slice(0, 15),
      automation,
    });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

api.put('/snipes/settings', authRequired, async (req, res) => {
  try {
    const d = ensureSnipeDoc(tradingStore.loadSnipes());
    d.settings = { ...d.settings, ...(req.body || {}) };
    tradingStore.saveSnipes(d);
    res.json({ success: true, settings: d.settings });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
});

api.post('/snipes/watchlist', authRequired, async (req, res) => {
  try {
    const ca = String(req.body?.ca || '').trim();
    if (!ca) return res.json({ success: false, error: 'CA required' });
    const d = ensureSnipeDoc(tradingStore.loadSnipes());
    const entry = { id: Date.now(), ca, usd: Number(req.body?.usd) || 50, label: req.body?.label || '', sniped: false, addedAt: Date.now() };
    d.watchlist.unshift(entry);
    tradingStore.saveSnipes(d);
    res.json({ success: true, item: entry, watchlist: d.watchlist });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
});

api.delete('/snipes/watchlist/:id', authRequired, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const d = ensureSnipeDoc(tradingStore.loadSnipes());
    d.watchlist = d.watchlist.filter(w => w.id !== id);
    tradingStore.saveSnipes(d);
    res.json({ success: true, watchlist: d.watchlist });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
});

api.post('/snipes/copy-wallets', authRequired, async (req, res) => {
  try {
    const address = String(req.body?.address || '').trim();
    const chain = String(req.body?.chain || 'bsc').toLowerCase();
    if (!address) return res.json({ success: false, error: 'Address required' });
    const d = ensureSnipeDoc(tradingStore.loadSnipes());
    const entry = { id: Date.now(), address, chain, label: req.body?.label || 'Whale', addedAt: Date.now() };
    d.copyWallets.unshift(entry);
    tradingStore.saveSnipes(d);
    res.json({ success: true, item: entry, copyWallets: d.copyWallets });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
});

api.delete('/snipes/copy-wallets/:id', authRequired, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const d = ensureSnipeDoc(tradingStore.loadSnipes());
    d.copyWallets = d.copyWallets.filter(w => w.id !== id);
    tradingStore.saveSnipes(d);
    res.json({ success: true, copyWallets: d.copyWallets });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
});

api.post('/snipes/limit-orders', authRequired, async (req, res) => {
  try {
    const ca = String(req.body?.ca || '').trim();
    const targetPrice = Number(req.body?.targetPrice);
    const side = req.body?.side === 'sell' ? 'sell' : 'buy';
    if (!ca || !targetPrice) return res.json({ success: false, error: 'CA and targetPrice required' });
    const d = ensureSnipeDoc(tradingStore.loadSnipes());
    const entry = {
      id: Date.now(), ca, targetPrice, side,
      usd: Number(req.body?.usd) || 50,
      status: 'pending', createdAt: Date.now(),
    };
    d.limitOrders.unshift(entry);
    tradingStore.saveSnipes(d);
    res.json({ success: true, item: entry, limitOrders: d.limitOrders.filter(o => o.status === 'pending') });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
});

api.delete('/snipes/limit-orders/:id', authRequired, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const d = ensureSnipeDoc(tradingStore.loadSnipes());
    d.limitOrders = d.limitOrders.filter(o => o.id !== id);
    tradingStore.saveSnipes(d);
    res.json({ success: true, limitOrders: d.limitOrders.filter(o => o.status === 'pending') });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
});

api.post('/snipes/automation/run', authRequired, async (_req, res) => {
  try {
    const d = ensureSnipeDoc(tradingStore.loadSnipes());
    const automation = await runSnipeAutomation(d);
    res.json({ success: true, ...automation });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
});

api.post('/snipes/analyze', authRequired, async (req, res) => {
  try {
    const ca = String(req.body?.ca || '').trim();
    const d = ensureSnipeDoc(tradingStore.loadSnipes());
    let info = await dexAnalyze(ca);
    info = await enrichAnalyze(info, req.body?.antiRug !== false && d.settings.antiRugEnabled);
    res.json(info);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

api.post('/snipes/buy', authRequired, async (req, res) => {
  try {
    const ca = String(req.body?.ca || '').trim();
    const usd = Number(req.body?.usd) || 50;
    const mode = req.body?.mode === 'live' ? 'live' : 'paper';
    const txHash = req.body?.txHash || null;
    const walletAddress = req.body?.walletAddress || null;
    let info = await dexAnalyze(ca);
    if (!info.found || !info.priceUsd) return res.json({ success: false, error: 'Token not found' });
    const d = ensureSnipeDoc(tradingStore.loadSnipes());
    info = await enrichAnalyze(info, d.settings.antiRugEnabled);
    if (info.honeypot) return res.json({ success: false, error: 'Honeypot detected — blocked' });
    const pos = {
      id: Date.now(), ca: info.ca, chain: info.chain, symbol: info.symbol,
      entryPrice: info.priceUsd, amountUsd: usd, tokens: usd / info.priceUsd,
      time: Date.now(), status: 'open', mode,
      txHash, walletAddress,
      takeProfitPct: d.settings.tpPct,
      stopLossPct: d.settings.slPct,
    };
    d.positions = d.positions || [];
    d.positions.push(pos);
    tradingStore.saveSnipes(d);
    res.json({ success: true, position: pos, info });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
});

api.post('/snipes/build-buy-tx', authRequired, async (req, res) => {
  try {
    const ca = String(req.body?.ca || '').trim();
    const usd = Number(req.body?.usd) || 50;
    const walletAddress = String(req.body?.walletAddress || '').trim();
    const slippage = Number(req.body?.slippage) || 15;
    if (!walletAddress) return res.json({ success: false, error: 'walletAddress required' });
    const info = await dexAnalyze(ca);
    if (!info.found) return res.json({ success: false, error: 'Token not found' });
    const chain = String(info.chain).toLowerCase();
    if (chain === 'solana' || chain === 'sol') {
      return res.json(await buildSolBuyTx(ca, usd, walletAddress, slippage));
    }
    if (!/^0x[a-fA-F0-9]{40}$/.test(walletAddress)) {
      return res.json({ success: false, error: 'Use an EVM wallet for this token' });
    }
    return res.json(await buildEvmBuyTx(ca, usd, walletAddress, info, slippage));
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
});

api.post('/snipes/:id/build-sell-tx', authRequired, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const walletAddress = String(req.body?.walletAddress || '').trim();
    const d = tradingStore.loadSnipes();
    const p = (d.positions || []).find(x => x.id === id && x.status === 'open');
    if (!p) return res.json({ success: false, error: 'Position not found' });
    const chain = String(p.chain).toLowerCase();
    if (chain === 'solana' || chain === 'sol') {
      return res.json(await buildSolSellTx(p, walletAddress));
    }
    return res.json(await buildEvmSellTx(p, walletAddress));
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
});

api.post('/snipes/:id/sell', authRequired, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const txHash = req.body?.txHash || null;
    const d = tradingStore.loadSnipes();
    const p = (d.positions || []).find(x => x.id === id && x.status === 'open');
    if (!p) return res.json({ success: false, error: 'Position not found' });
    const info = await dexAnalyze(p.ca);
    p.status = 'closed';
    p.exitPrice = info.priceUsd || p.entryPrice;
    p.pnlUsd = p.tokens * p.exitPrice - p.amountUsd;
    p.pnlPct = (p.exitPrice - p.entryPrice) / p.entryPrice * 100;
    p.closeTime = Date.now();
    if (txHash) p.exitTxHash = txHash;
    tradingStore.saveSnipes(d);
    res.json({ success: true, position: p });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
});

// ── Capital allocation ──
api.get('/allocations', authRequired, (_req, res) => {
  try { res.json(getAllocations()); } catch (e) { res.status(500).json({ error: e.message }); }
});
api.put('/allocations', authRequired, (req, res) => {
  try {
    const s = loadSettings();
    s.allocations = req.body || {};
    saveSettings(s);
    res.json(getAllocations());
  } catch (e) { res.status(500).json({ error: e.message }); }
});
api.get('/allocations/usage', authRequired, (_req, res) => {
  try { res.json(bucketUsage()); } catch (e) { res.status(500).json({ error: e.message }); }
});
api.post('/allocations/check', authRequired, (req, res) => {
  try {
    const { usd, caller, groupName } = req.body || {};
    res.json(allocationAllows({ caller: caller || 'manual', groupName }, usd));
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ── Launch art + marketing ──
api.post('/launch/generate-art', authRequired, async (req, res) => {
  const uid = userIdOf(req);
  const form = req.body || {};
  const prompt = `A clean, bold crypto token logo for "${form.name}" ($${form.symbol || form.name}). ${form.tagline || ''}. Circular coin emblem, vibrant, memorable, high contrast, suitable as a profile picture. Modern crypto meme branding.`;
  const pre = await credits.check(uid, 'video', 1);
  if (!pre.ok) return res.status(402).json({ error: pre.reason, message: pre.message });
  try {
    const key = await getSecret('GEMINI_API_KEY').catch(() => process.env.GEMINI_API_KEY);
    if (!key) return res.status(500).json({ error: 'image_unavailable' });
    const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=' + key, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseModalities: ['IMAGE', 'TEXT'] } }),
    });
    if (!r.ok) return res.status(502).json({ error: 'image_model_failed' });
    const data = await r.json();
    const parts = (((data.candidates || [])[0] || {}).content || {}).parts || [];
    const part = parts.find(p => p.inlineData && p.inlineData.data);
    if (!part) return res.status(502).json({ error: 'no_image_returned' });
    await credits.charge(uid, 'video', 1);
    const b64 = part.inlineData.data;
    res.json({ success: true, imageBase64: b64, dataUri: 'data:image/png;base64,' + b64 });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
});

api.post('/launch/marketing-pack', authRequired, async (req, res) => {
  try {
    const form = req.body || {};
    let live = null;
    if (form.ca) live = await dexAnalyze(String(form.ca).trim()).catch(() => null);
    const stats = live?.found ? `Live: $${live.priceUsd}, liq $${(live.liquidity / 1000).toFixed(0)}K` : '';
    const gen = await anthropic.messages.create({
      model: CLAUDE_MODEL, max_tokens: 2200,
      messages: [{ role: 'user', content: `Create a crypto launch marketing pack for ${form.name} ($${form.symbol}). Vibe: ${form.tagline || 'community meme coin'}. ${stats}
Reply ONLY JSON: {"thread":["8 tweets max 240 chars each"],"tgAnnouncement":"...","shillReplies":["3 replies"],"oneLiners":["5 lines"],"hashtags":["8 tags"]}
No markdown, no gain promises.` }],
    });
    const pack = parseJsonLoose(gen.content[0]?.text || '{}');
    res.json({ success: true, pack });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
});

// ── Whiteboard (Coach / trading explainers — not classroom) ──
api.post('/whiteboard/teach', authRequired, async (req, res) => {
  try {
    const topic = String(req.body?.topic || '').trim();
    if (!topic) return res.status(400).json({ success: false, error: 'topic required' });
    const gen = await anthropic.messages.create({
      model: 'claude-3-5-haiku-20241022', max_tokens: 1400,
      messages: [{ role: 'user', content: `You are Asuka teaching on a whiteboard. Topic: "${topic}".
Reply ONLY JSON: {"narration":"2-3 sentences","cmds":[...]}
Command types on 800x460 canvas: title, text, line, arrow, circle, box. Use dark ink colors on white board. 8-16 commands.` }],
    });
    const j = parseJsonLoose(gen.content[0]?.text || '{}');
    res.json({ success: true, narration: j.narration || `Here's ${topic}!`, cmds: j.cmds || [] });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
});

// ── Trading tools ──
api.post('/trading/what-if', authRequired, async (req, res) => {
  try {
    const { coin, buyPrice, sellPrice, amountUsd, leverage } = req.body || {};
    const c = String(coin || 'BTC').toUpperCase().replace('USDT', '');
    const current = await getCryptoPriceUsd(c);
    const buy = parseFloat(buyPrice) || current;
    const sell = sellPrice ? parseFloat(sellPrice) : current;
    const usd = parseFloat(amountUsd) || 100;
    const lev = parseFloat(leverage) || 1;
    if (!buy || !sell) return res.json({ success: false, error: 'Need valid prices' });
    const pnlPct = (sell - buy) / buy * 100 * lev;
    const pnl = Math.max(usd * (sell - buy) / buy * lev, -usd);
    const liq = lev > 1 ? buy * (1 - 0.9 / lev) : null;
    res.json({
      success: true, coin: c, current, buy, sell,
      pnl: pnl.toFixed(2), pnlPct: pnlPct.toFixed(2),
      tokens: (usd / buy).toFixed(6),
      liqPrice: liq ? liq.toFixed(liq < 1 ? 6 : 2) : null,
      liquidated: liq ? (sell <= liq) : false,
    });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
});

api.post('/trading/liq-guard', authRequired, (req, res) => {
  const { direction, entry, leverage } = req.body || {};
  res.json(liqGuardCheck(direction || 'long', parseFloat(entry), leverage));
});

api.post('/trading/position-doctor', authRequired, async (req, res) => {
  try {
    const { coin, direction, entry, leverage, sizeUsd } = req.body || {};
    const c = String(coin || 'BTC').toUpperCase().replace('USDT', '');
    const price = await getCryptoPriceUsd(c);
    if (!price) return res.json({ success: false, error: 'Could not fetch price for ' + c });
    const entryP = parseFloat(entry);
    const lev = parseFloat(leverage) || 1;
    const dir = (direction || 'long').toLowerCase();
    const pnlPct = dir === 'long' ? (price - entryP) / entryP * 100 : (entryP - price) / entryP * 100;
    const pnlLev = pnlPct * lev;
    const liqPrice = dir === 'long' ? entryP * (1 - 0.9 / lev) : entryP * (1 + 0.9 / lev);
    const liqDist = Math.abs(price - liqPrice) / price * 100;
    const gen = await anthropic.messages.create({
      model: CLAUDE_MODEL, max_tokens: 450,
      messages: [{ role: 'user', content: `Diagnose this position bluntly. ${dir.toUpperCase()} ${c} entry $${entryP} now $${price} ${lev}x $${sizeUsd || '?'} size. P&L ${pnlLev.toFixed(1)}% lev. Liq ~$${liqPrice.toFixed(2)} (${liqDist.toFixed(1)}% away). Give VERDICT (HOLD/CUT/TAKE PARTIAL/ADD) first line, stop suggestion, risk warning if liq <8%. Max 130 words.` }],
    });
    res.json({
      success: true, verdict: gen.content[0]?.text || '',
      pnlLev: pnlLev.toFixed(1), liqPrice, liqDist: liqDist.toFixed(1), price,
    });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
});

// ── 🌱 Clarity wellness routes (Asuka-powered, replaces Groq coach) ──
async function callAsuka(system, userMsg, maxTokens = 1000) {
  const res = await anthropic.messages.create({
    model: 'claude-3-5-haiku-20241022',
    max_tokens: maxTokens,
    system,
    messages: [{ role: 'user', content: userMsg }],
  });
  return (res.content || []).map(b => b.text || '').join('');
}
try {
  require('./clarity-routes').register(api, { authRequired, callAsuka });
} catch (e) { console.error('clarity-routes register failed:', e.message); }

const PORT = process.env.PORT || 3000;
const SSL_KEY = process.env.SSL_KEY_PATH || process.env.SSL_KEY;
const SSL_CERT = process.env.SSL_CERT_PATH || process.env.SSL_CERT;
if (SSL_KEY && SSL_CERT) {
  try {
    const key = fs.readFileSync(SSL_KEY);
    const cert = fs.readFileSync(SSL_CERT);
    https.createServer({ key, cert }, api).listen(PORT, () => {
      console.log(`API on :${PORT} (HTTPS)`);
    });
  } catch (e) {
    console.error('HTTPS listen failed:', e.message, '— falling back to HTTP');
    api.listen(PORT, () => console.log(`API on :${PORT} (HTTP fallback)`));
  }
} else {
  api.listen(PORT, () => {
    console.log(`API on :${PORT}`);
    if (process.env.REQUIRE_TLS === '1') {
      console.warn('REQUIRE_TLS=1 but no SSL_KEY_PATH/SSL_CERT_PATH — put TLS at the load balancer and set X-Forwarded-Proto');
    }
  });
}

// ═══════════════════════════════════════════════════════════════════
// ⏰ SCHEDULERS — the 3 tiers
// ═══════════════════════════════════════════════════════════════════
console.log('🧠 Asuka scanner brain starting…');
if (process.env.API_ONLY === '1' || process.env.API_ONLY === 'true') {
  console.log('API_ONLY=1 — scanner/trade schedulers disabled (run a separate worker for those)');
} else {
  startIndependentScanner();          // Main tier (30-min) + scalp cadence inside
  scheduleDailyTradeBot();            // Daily RSI at 00:05 UTC
  setInterval(() => { checkPaperTrades().catch(()=>{}); }, 60 * 1000);  // TP/SL monitor
  console.log('✅ All tiers scheduled.');
}

// Graceful shutdown + crash handlers
let _shuttingDown = false;
async function gracefulShutdown(signal) {
  if (_shuttingDown) return;
  _shuttingDown = true;
  console.log(`${signal} — draining…`);
  try {
    const { pool } = require('./db');
    await tradingStore.shutdown().catch(() => {});
    await Promise.race([
      pool.end(),
      new Promise((r) => setTimeout(r, 4000)),
    ]);
  } catch (_) {}
  process.exit(0);
}
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('uncaughtException', (err) => {
  console.error('uncaughtException:', err?.stack || err);
  setTimeout(() => process.exit(1), 200);
});
process.on('unhandledRejection', (err) => {
  console.error('unhandledRejection:', err?.stack || err);
});
