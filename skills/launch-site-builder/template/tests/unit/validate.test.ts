import { describe, expect, it } from 'vitest';
import { MESSAGES, sanitiseTools, validateEmail, validateWaitlist } from '../../src/ui/waitlist/validate';

describe('validateEmail', () => {
  it('requires a value', () => {
    expect(validateEmail('')).toBe(MESSAGES.emailEmpty);
    expect(validateEmail('   ')).toBe(MESSAGES.emailEmpty);
    expect(validateEmail(undefined)).toBe(MESSAGES.emailEmpty);
  });

  it.each(['name@', '@example.com', 'name@example', 'na me@example.com', 'name@@example.com', 'name@example.c', 'name@-example.com'])(
    'rejects %s',
    (v) => expect(validateEmail(v)).toBe(MESSAGES.emailInvalid),
  );

  it.each(['name@example.com', ' Name.Surname+tag@sub.example.co.uk ', 'a@b.io'])('accepts %s', (v) => expect(validateEmail(v)).toBeNull());

  it('rejects addresses over 254 characters', () => {
    expect(validateEmail(`${'a'.repeat(250)}@example.com`)).toBe(MESSAGES.emailInvalid);
  });
});

describe('validateWaitlist', () => {
  it('normalises the email to lowercase and keeps only known tools', () => {
    const r = validateWaitlist({ email: ' Ada@Example.COM ', tools: ['kiro', 'kiro', 'nope', 'copilot'], company: '' });
    expect(r).toEqual({ ok: true, value: { email: 'ada@example.com', tools: ['kiro', 'copilot'], company: '' } });
  });

  it('accepts a single tool string (form posts)', () => {
    expect(sanitiseTools('bedrock')).toEqual(['bedrock']);
  });

  it('returns the field error', () => {
    expect(validateWaitlist({ email: 'x' })).toEqual({ ok: false, field: 'email', message: MESSAGES.emailInvalid });
  });
});
