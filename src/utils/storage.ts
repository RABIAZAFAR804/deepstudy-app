/**
 * Tiny versioned localStorage persistence.
 * DeepStudy has no account database: a student's progress, posts and
 * summaries are saved on their own device so a refresh does not wipe them.
 * Bump STORAGE_VERSION when the saved shape changes incompatibly.
 */
const STORAGE_VERSION = 'v1';

export function loadSaved<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(`deepstudy:${STORAGE_VERSION}:${key}`);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function saveSaved(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(`deepstudy:${STORAGE_VERSION}:${key}`, JSON.stringify(value));
  } catch {
    // Storage full or blocked (private mode): the app keeps working in memory.
  }
}
