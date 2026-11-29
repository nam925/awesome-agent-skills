// Shared waitlist rules. Imported by the browser form and by the API handler,
// so the client and the server can never disagree about what is valid.

export const TOOLS = ['kiro', 'bedrock', 'copilot', 'claude', 'openai', 'other'] as const;
export type Tool = (typeof TOOLS)[number];

export const EMAIL_MAX = 254;

export const MESSAGES = {
  emailEmpty: 'Enter your email address.',
  emailInvalid: 'Enter an email address like name@example.com.',
} as const;

// Practical, not RFC-complete: one @, no spaces, a domain with a dot and a
// 2+ letter final label, no leading/trailing dots in the domain.
const EMAIL_RE = /^[^\s@]+@(?!-)[^\s@.]+(?:\.[^\s@.]+)*\.[A-Za-z]{2,}$/;

export function normaliseEmail(raw: unknown): string {
  return typeof raw === 'string' ? raw.trim() : '';
}

/** Returns an error message, or null when the email is valid. */
export function validateEmail(raw: unknown): string | null {
  const email = normaliseEmail(raw);
  if (!email) return MESSAGES.emailEmpty;
  if (email.length > EMAIL_MAX || !EMAIL_RE.test(email)) return MESSAGES.emailInvalid;
  return null;
}

export function sanitiseTools(raw: unknown): Tool[] {
  const list = Array.isArray(raw) ? raw : typeof raw === 'string' && raw ? [raw] : [];
  const out = new Set<Tool>();
  for (const t of list) if ((TOOLS as readonly string[]).includes(String(t))) out.add(t as Tool);
  return [...out];
}

export interface WaitlistInput {
  email: string;
  tools: Tool[];
  company: string;
}

export type ValidationResult =
  | { ok: true; value: WaitlistInput }
  | { ok: false; field: 'email'; message: string };

export function validateWaitlist(body: Record<string, unknown>): ValidationResult {
  const message = validateEmail(body.email);
  if (message) return { ok: false, field: 'email', message };
  return {
    ok: true,
    value: {
      email: normaliseEmail(body.email).toLowerCase(),
      tools: sanitiseTools(body.tools),
      company: typeof body.company === 'string' ? body.company : '',
    },
  };
}
