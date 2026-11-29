// POST /api/waitlist and map every outcome to a user-facing result.
import type { Tool } from './validate';

export type SubmitResult =
  | { kind: 'success' }
  | { kind: 'duplicate' }
  | { kind: 'field'; field: 'email'; message: string }
  | { kind: 'rate' }
  | { kind: 'unavailable' }
  | { kind: 'failed' };

export const CLIENT_MESSAGES = {
  duplicate: 'That email is already on the list.',
  rate: 'Too many attempts. Try again in a minute.',
  failed: 'We couldn’t add you. Check your connection and try again.',
  unavailable: 'Sign-ups aren’t open on this preview yet. Nothing was sent.',
} as const;

export async function submitWaitlist(data: { email: string; tools: Tool[]; company: string }): Promise<SubmitResult> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10000);
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}api/waitlist`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
      signal: ctrl.signal,
    });
    if (res.status === 201 || res.status === 200) return { kind: 'success' };
    if (res.status === 409) return { kind: 'duplicate' };
    if (res.status === 429) return { kind: 'rate' };
    // Static hosting (e.g. a GitHub Pages preview) has no waitlist function.
    if (res.status === 404 || res.status === 405 || res.status === 501) return { kind: 'unavailable' };
    if (res.status === 422) {
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      return { kind: 'field', field: 'email', message: body.error || 'Enter an email address like name@example.com.' };
    }
    return { kind: 'failed' };
  } catch {
    return { kind: 'failed' };
  } finally {
    clearTimeout(timer);
  }
}
