import {
  AI_MODES,
  STRUCTURED_MODES,
  aiConfigured,
  callGemini,
  clientKey,
  parseStructured,
  rateLimited,
  readBody,
} from './_lib.js';

const MAX_PROMPT_CHARS = 12_000;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Use POST.' });
  }

  if (!aiConfigured()) {
    return res.status(503).json({
      ok: false,
      code: 'AI_NOT_CONFIGURED',
      error:
        'Live AI is not configured yet. Set GEMINI_API_KEY in Vercel Project Settings > Environment Variables (Production), then redeploy.',
    });
  }

  if (rateLimited(clientKey(req))) {
    return res
      .status(429)
      .json({ ok: false, code: 'RATE_LIMITED', error: 'Too many AI requests. Wait a minute and try again.' });
  }

  const { mode = 'chat', prompt, context } = readBody(req);

  if (!AI_MODES[mode]) {
    return res.status(400).json({ ok: false, error: `Unknown AI mode: ${mode}` });
  }
  if (typeof prompt !== 'string' || !prompt.trim()) {
    return res.status(400).json({ ok: false, error: 'A non-empty prompt is required.' });
  }
  if (prompt.length > MAX_PROMPT_CHARS || (typeof context === 'string' && context.length > 2_000)) {
    return res.status(413).json({ ok: false, error: 'Prompt is too long.' });
  }

  try {
    const text = await callGemini({
      mode,
      prompt: prompt.trim(),
      context: typeof context === 'string' ? context.trim() : undefined,
    });
    const data = STRUCTURED_MODES.has(mode) ? parseStructured(text) : null;
    return res.status(200).json({ ok: true, mode, text, data });
  } catch (error) {
    return res.status(error.status || 502).json({
      ok: false,
      code: 'AI_UPSTREAM_ERROR',
      error: 'The AI service could not answer right now. Please try again.',
    });
  }
}
