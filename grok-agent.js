/**
 * xAI Grok Agent — web / X / code tools via Responses API.
 * Keys stay server-side; called from /ai/grok-agent after credits check.
 */
const GROK_AGENT_MODEL = process.env.GROK_AGENT_MODEL || 'grok-4-3';
const GROK_VISION_MODEL = process.env.GROK_VISION_MODEL || 'grok-4.7';
const GROK_API_URL = 'https://api.x.ai/v1/responses';
const GROK_CHAT_URL = 'https://api.x.ai/v1/chat/completions';

// Facts-only briefs — Asuka (Gemini/Claude) speaks to the user; Grok never "is" Asuka.
const TASK_PROMPTS = {
  research: `You are a silent research agent. Gather fresh facts from web and/or X.
Return a dense FACT BRIEF only — no persona, no greetings, no "Asuka". 2-5 sentences or short bullets. Accurate; note uncertainty.`,
  trading: `You are a silent crypto research agent. Use web + X for live narrative, news, CT sentiment.
FACT BRIEF only: catalysts, risks, what CT is saying. Honest, no hype, no persona.`,
  study: `You are a silent study research agent. Accurate, citable facts for the topic.
Structured notes only — definitions, steps, examples. No chat personality.`,
  life: `You are a silent errand worker. Use web search. FACT BRIEF only.
If this is travel: list 3-5 concrete options (flights: airline/stops/typical price/duration; hotels: area/nightly range; budget: cheap vs mid vs splurge; itinerary: day outline).
Otherwise: 2-4 ranked options with prices, hours, address, phone, links when you have them.
Never place a call, never complete a purchase, never claim you booked anything. Note uncertainty. No persona.`,
  general: `You are a silent research agent. Use tools as needed. Return a concise FACT BRIEF only — no persona.`,
};

function extractResponseText(data) {
  if (!data) return '';
  if (typeof data.output_text === 'string') return data.output_text.trim();
  const chunks = [];
  for (const item of data.output || []) {
    if (typeof item === 'string') chunks.push(item);
    for (const block of item.content || []) {
      if (block.text) chunks.push(block.text);
      else if (block.type === 'output_text' && block.output_text) chunks.push(block.output_text);
    }
  }
  if (chunks.length) return chunks.join('\n').trim();
  const legacy = data.choices?.[0]?.message?.content;
  if (legacy) return String(legacy).trim();
  return '';
}

async function runGrokAgent({ apiKey, query, task = 'research', context = '' }) {
  if (!apiKey) throw new Error('grok_unavailable');
  const system = TASK_PROMPTS[task] || TASK_PROMPTS.general;
  const userContent = context
    ? `${system}\n\nContext:\n${String(context).slice(0, 8000)}\n\nTask:\n${query}`
    : `${system}\n\nTask:\n${query}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 120000);

  try {
    const res = await fetch(GROK_API_URL, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: GROK_AGENT_MODEL,
        input: [{ role: 'user', content: userContent }],
        tools: [
          { type: 'web_search' },
          { type: 'x_search' },
          { type: 'code_interpreter' },
        ],
      }),
      signal: controller.signal,
    });

    const raw = await res.text();
    let data;
    try { data = raw ? JSON.parse(raw) : {}; } catch {
      throw new Error('grok_bad_response');
    }

    if (!res.ok) {
      const msg = data?.error?.message || data?.error || data?.detail || ('HTTP ' + res.status);
      throw new Error(msg);
    }

    const text = extractResponseText(data);
    if (!text) throw new Error('grok_empty_response');

    return {
      text,
      model: GROK_AGENT_MODEL,
      citations: data.citations || [],
    };
  } finally {
    clearTimeout(timer);
  }
}

/** Heuristic — should this user message use Grok research before/alongside Claude? */
function shouldUseGrokResearch(text = '') {
  const low = String(text).toLowerCase();
  if (low.length < 8) return false;

  const patterns = [
    /\b(ct|crypto twitter|on x\b|x\.com|twitter|tweet)\b/,
    /\b(what(?:'s| is) (?:ct|twitter|x) saying)\b/,
    /\b(people saying|sentiment|narrative|buzz|hype|fud)\b/,
    /\b(latest news|breaking|look up|search (?:the )?web|research|dig into)\b/,
    /\b(summarize .{0,40}(online|on the web|from x|from twitter))\b/,
    /\b(why is (?:everyone|ct|twitter).{0,30}(talking|pumping|dumping))\b/,
    /\b(investigate|find out|what happened with)\b/,
    /\b(compare .{0,30}(online|competitors|market|prices?))\b/,
    /\b(study research|research (?:this|topic|before))\b/,
    /\b(run the numbers|calculate|spreadsheet|csv)\b/,
    /\b(look(?:ing)? (?:it |this |that )?up|google|search for)\b/,
    /\b(cheapest|best price|price check|how much (?:is|does|for))\b/,
    /\b(where (?:can|should|do) i (?:buy|get|order|book|go|find))\b/,
    /\b(find (?:me )?(?:a |the )?.{0,24}(?:deal|option|product|place|spot|gym|studio|class|restaurant))\b/,
    /\b(near(?:by)? me|open now|hours for|reviews (?:of|for))\b/,
    /\b(book (?:me |a |an )?(?:table|appointment|class|slot|reservation)|make (?:me )?a reservation)\b/,
    /\b(call (?:them|the|and)|phone (?:them|the)|dial)\b/,
    /\b(order (?:me |this |it )|buy (?:me |this |it |a )|add to cart|shop for)\b/,
    /\b(plan (a |the |our )?(trip|travel|vacation|itinerary)|trip to|flights? to)\b/,
  ];

  return patterns.some((re) => re.test(low));
}

function detectGrokTask(text = '') {
  const low = String(text).toLowerCase();
  if (/\b(study|homework|learn|teach me|lesson)\b/.test(low) && /\b(research|look up|find)\b/.test(low)) {
    return 'study';
  }
  if (/\b(btc|eth|sol|crypto|coin|token|pump|dump|trade|funding|liquidat)\b/.test(low)) {
    return 'trading';
  }
  if (/\b(buy|order|shop|cart|amazon|cheapest|price|hours|nearby|near me|book|reservation|appointment|restaurant|studio|call them|phone|trip|travel|flight|hotel|itinerary|vacation)\b/.test(low)) {
    return 'life';
  }
  return 'research';
}

/** Live gym/yoga form — JSON only. Asuka speaks this; Grok is never the girlfriend. */
async function runGrokVisionCoach({ apiKey, prompt, imageBase64, mediaType = 'image/jpeg' }) {
  if (!apiKey) throw new Error('grok_unavailable');
  const b64 = String(imageBase64 || '').replace(/^data:[^;]+;base64,/, '');
  if (!b64) throw new Error('no_image');
  const models = [GROK_VISION_MODEL, 'grok-4.7', 'grok-4.3', 'grok-2-vision-1212'].filter((m, i, a) => a.indexOf(m) === i);
  let lastErr = 'grok_vision_failed';

  for (const model of models) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 25000);
    try {
      const res = await fetch(GROK_CHAT_URL, {
        method: 'POST',
        headers: {
          Authorization: 'Bearer ' + apiKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model,
          temperature: 0.15,
          max_tokens: 700,
          reasoning_effort: 'none',
          response_format: { type: 'json_object' },
          messages: [{
            role: 'user',
            content: [
              { type: 'text', text: prompt },
              { type: 'image_url', image_url: { url: 'data:' + mediaType + ';base64,' + b64 } },
            ],
          }],
        }),
        signal: controller.signal,
      });
      const raw = await res.text();
      let data;
      try { data = raw ? JSON.parse(raw) : {}; } catch {
        lastErr = 'grok_bad_response';
        continue;
      }
      if (!res.ok) {
        lastErr = data?.error?.message || data?.error || ('HTTP ' + res.status);
        continue;
      }
      const text = extractResponseText(data) || String(data.choices?.[0]?.message?.content || '').trim();
      if (!text) {
        lastErr = 'grok_empty_response';
        continue;
      }
      return { text, model };
    } catch (e) {
      lastErr = e?.message || lastErr;
    } finally {
      clearTimeout(timer);
    }
  }
  throw new Error(lastErr);
}

module.exports = {
  runGrokAgent,
  runGrokVisionCoach,
  shouldUseGrokResearch,
  detectGrokTask,
  GROK_AGENT_MODEL,
  GROK_VISION_MODEL,
};
