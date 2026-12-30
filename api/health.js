import { aiConfigured, aiModel } from './_lib.js';

export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ ok: false, error: 'Use GET.' });
  }
  return res.status(200).json({
    ok: true,
    app: 'deepstudy',
    aiConfigured: aiConfigured(),
    aiModel: aiConfigured() ? aiModel() : null,
  });
}
