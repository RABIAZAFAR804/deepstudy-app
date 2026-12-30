// Shared helpers for DeepStudy serverless functions.
// The Gemini key lives only in server environment variables (Vercel),
// never in the browser bundle.

export const AI_MODES = {
  chat:
    'You are DeepStudy AI, an academic copilot for BSCS, MDCAT and MS/PhD students. ' +
    'Answer accurately and step by step. Use markdown headings, bullet points and code blocks where helpful. ' +
    'If you are unsure, say so instead of inventing facts, formulas or references.',
  solver:
    'You are an academic problem solver. Reply with ONLY a JSON object, no markdown fences, shaped exactly as: ' +
    '{"title": string, "steps": [{"stepNum": number, "heading": string, "detail": string, "formulaOrCode": string}], ' +
    '"summary": string, "commonTraps": string}. Give 3-5 correct steps for the exact problem asked.',
  flashcards:
    'You create active-recall flashcards. Reply with ONLY a JSON array, no markdown fences, of 6 objects shaped exactly as: ' +
    '[{"front": string, "back": string, "subject": string}]. Questions must be specific to the topic, answers concise and correct.',
  code:
    'You explain code and analyse complexity. Reply with ONLY a JSON object, no markdown fences, shaped exactly as: ' +
    '{"explanation": [string], "timeComplexity": string, "spaceComplexity": string, "edgeCases": [string], "optimizations": string}. ' +
    'Analyse the exact code provided, not a generic example.',
  mcq:
    'You write one MDCAT-style multiple choice question. Reply with ONLY a JSON object, no markdown fences, shaped exactly as: ' +
    '{"question": string, "options": [string, string, string, string], "correctIndex": number (0-3), ' +
    '"explanation": string, "pmdcRef": string}. The question must match the requested subject and topic and have exactly one correct option.',
  paper:
    'You summarise academic papers. Reply with ONLY a JSON object, no markdown fences, shaped exactly as: ' +
    '{"researchQuestion": string, "methodology": string, "coreInnovation": string, "complexitySummary": string, "bibtex": string}. ' +
    'If you do not know the paper, say that plainly in researchQuestion instead of inventing results.',
  summarize:
    'You turn lecture notes into study material. Reply in markdown with key takeaways, a short synthesis, ' +
    'common exam traps and 3 active-recall questions with answers. Base everything only on the text provided.',
};

export const STRUCTURED_MODES = new Set(['solver', 'flashcards', 'code', 'mcq', 'paper']);

export function aiModel() {
  return process.env.GEMINI_MODEL || 'gemini-2.5-flash';
}

export function aiConfigured() {
  return Boolean(process.env.GEMINI_API_KEY);
}

// Best-effort per-instance rate limit. Serverless instances are short-lived,
// so this slows abuse; it is not a billing-grade quota.
const hits = new Map();
export function rateLimited(key, limit = 20, windowMs = 60_000) {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > limit;
}

export function clientKey(req) {
  const forwarded = req.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded) return forwarded.split(',')[0].trim();
  return req.socket?.remoteAddress || 'unknown';
}

export function readBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return req.body;
}

export function parseStructured(text) {
  const cleaned = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    return null;
  }
}

export async function callGemini({ mode, prompt, context }) {
  const system = AI_MODES[mode];
  const fullPrompt = context ? `${context}\n\n${prompt}` : prompt;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(aiModel())}:generateContent`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': process.env.GEMINI_API_KEY,
    },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: 'user', parts: [{ text: fullPrompt }] }],
      generationConfig: {
        temperature: 0.4,
        maxOutputTokens: 2048,
        ...(STRUCTURED_MODES.has(mode) ? { responseMimeType: 'application/json' } : {}),
      },
    }),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    const error = new Error(`Gemini request failed (${response.status})`);
    error.status = response.status === 429 ? 429 : 502;
    error.detail = detail.slice(0, 300);
    throw error;
  }

  const payload = await response.json();
  const text = (payload?.candidates?.[0]?.content?.parts || [])
    .map((part) => part.text || '')
    .join('')
    .trim();

  if (!text) {
    const error = new Error('Gemini returned an empty response');
    error.status = 502;
    throw error;
  }
  return text;
}
