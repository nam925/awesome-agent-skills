// 2.8 Waitlist form: validation on blur and submit, live re-validation once an
// error has shown, focus management, sending state and every server outcome.
import { sanitiseTools, validateEmail } from './validate';
import { CLIENT_MESSAGES, submitWaitlist, type SubmitResult } from './client';

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]!);

export function initWaitlistForm(opts: { onSuccess?: () => void } = {}) {
  const form = document.querySelector<HTMLFormElement>('form[data-waitlist]');
  if (!form) return;
  const email = form.querySelector<HTMLInputElement>('#email')!;
  const emailError = form.querySelector<HTMLElement>('#email-error')!;
  const formError = form.querySelector<HTMLElement>('[data-form-error]')!;
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const status = document.querySelector<HTMLElement>('[data-form-status]')!;
  const honeypot = form.querySelector<HTMLInputElement>('#company')!;
  const buttonLabel = button.textContent!.trim();
  let errorShown = false;
  let sending = false;

  function showEmailError(message: string | null) {
    if (message) {
      emailError.innerHTML = '';
      emailError.textContent = message;
      emailError.hidden = false;
      email.setAttribute('aria-invalid', 'true');
      errorShown = true;
    } else {
      emailError.hidden = true;
      emailError.textContent = '';
      email.removeAttribute('aria-invalid');
    }
  }

  function showFormError(message: string | null) {
    formError.textContent = message ?? '';
    formError.hidden = !message;
  }

  email.addEventListener('blur', () => {
    // Don't nag on an untouched empty field when focus just passes through.
    if (!email.value.trim() && !errorShown) return;
    showEmailError(validateEmail(email.value));
  });

  email.addEventListener('input', () => {
    if (errorShown) showEmailError(validateEmail(email.value));
    if (!formError.hidden) showFormError(null);
  });

  function setSending(on: boolean) {
    sending = on;
    button.textContent = on ? 'Joining…' : buttonLabel;
    if (on) button.setAttribute('aria-disabled', 'true');
    else button.removeAttribute('aria-disabled');
  }

  function finish(message: string) {
    form!.hidden = true;
    status.innerHTML = message;
    status.setAttribute('tabindex', '-1');
    status.focus({ preventScroll: true });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (sending) return;
    showFormError(null);
    const message = validateEmail(email.value);
    showEmailError(message);
    if (message) {
      email.focus();
      return;
    }
    const value = email.value.trim();
    const tools = sanitiseTools([...form.querySelectorAll<HTMLInputElement>('input[name="tools"]:checked')].map((i) => i.value));
    setSending(true);
    const result: SubmitResult = await submitWaitlist({ email: value, tools, company: honeypot.value });
    setSending(false);

    switch (result.kind) {
      case 'success':
        finish(`You’re on the list. We’ll email <strong>${escapeHtml(value)}</strong> when pre-orders open.`);
        opts.onSuccess?.();
        break;
      case 'duplicate':
        finish(escapeHtml(CLIENT_MESSAGES.duplicate));
        break;
      case 'field':
        showEmailError(result.message);
        email.focus();
        break;
      case 'rate':
        showFormError(CLIENT_MESSAGES.rate);
        break;
      case 'unavailable':
        showFormError(CLIENT_MESSAGES.unavailable);
        break;
      default:
        showFormError(CLIENT_MESSAGES.failed);
    }
  });
}
