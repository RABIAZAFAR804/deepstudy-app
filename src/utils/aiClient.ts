export type AiMode =
  | 'chat'
  | 'solver'
  | 'flashcards'
  | 'code'
  | 'mcq'
  | 'paper'
  | 'summarize';

export interface AiResponse<T = unknown> {
  text: string;
  data: T | null;
}

export class AiNotConfiguredError extends Error {
  constructor() {
    super('Live AI is not configured yet (GEMINI_API_KEY is missing on the server).');
    this.name = 'AiNotConfiguredError';
  }
}

/**
 * Calls the serverless AI endpoint. The Gemini key stays on the server;
 * the browser only ever talks to /api/ai on this same deployment.
 * Throws AiNotConfiguredError when the deployment has no key yet, so the
 * UI can fall back to its built-in demo answers and label them honestly.
 */
export async function askAi<T = unknown>(
  mode: AiMode,
  prompt: string,
  context?: string
): Promise<AiResponse<T>> {
  let response: Response;
  try {
    response = await fetch('/api/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode, prompt, context }),
    });
  } catch {
    throw new AiNotConfiguredError();
  }

  const payload = await response.json().catch(() => null);

  if (response.status === 503 && payload?.code === 'AI_NOT_CONFIGURED') {
    throw new AiNotConfiguredError();
  }
  if (!response.ok || !payload?.ok) {
    throw new Error(payload?.error || 'The AI service could not answer right now.');
  }
  return { text: payload.text as string, data: (payload.data ?? null) as T | null };
}

export async function checkAiHealth(): Promise<boolean> {
  try {
    const response = await fetch('/api/health');
    if (!response.ok) return false;
    const payload = await response.json().catch(() => null);
    return Boolean(payload?.ok && payload?.aiConfigured);
  } catch {
    return false;
  }
}
