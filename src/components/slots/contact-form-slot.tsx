import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import contactMarkup from '@/owner/contact-form-markup.html?raw';

const SUPABASE_URL = 'https://pxwbumtpnzbbqzqhnsow.supabase.co';
const TABLE = 'contact_submissions';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_ygJmP8Ua8zjVOS2Sb6oFcg_0U0YzA7L';

const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const isValidPhone = (phone: string) => /^\+?[0-9\s\-().]{7,20}$/.test(phone);

export function ContactFormSlot() {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (success) {
      successRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [success]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const form = event.currentTarget;
    const getVal = (sel: string) =>
      (form.querySelector(sel) as HTMLInputElement | HTMLTextAreaElement | null)?.value.trim() ?? '';
    const consentEl = form.querySelector('#f-consent') as HTMLInputElement | null;

    const name = getVal('#f-name');
    const email = getVal('#f-email');
    const phone = getVal('#f-phone') || null;
    const company = getVal('#f-company');
    const role = getVal('#f-role');
    const use_case = getVal('#f-usecase');
    const consent = Boolean(consentEl?.checked);

    if (!name || !email || !company || !role || !use_case) {
      setError('Please fill in all required fields.');
      return;
    }
    if (!consent) {
      setError('You must accept the consent statement to submit this form.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (phone && !isValidPhone(phone)) {
      setError('Please enter a valid phone number.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/${TABLE}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: SUPABASE_PUBLISHABLE_KEY,
          Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          company,
          role,
          use_case,
          consented_at: new Date().toISOString(),
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        setError(
          errData?.message ||
            'Something went wrong. Please try again or email us at contact@lawglitch.com.',
        );
        return;
      }

      setSuccess(true);
      form.reset();
    } catch {
      setError(
        'Network error. Please check your connection and try again, or email us at contact@lawglitch.com.',
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div
        ref={successRef}
        className="glass-panel owner-contact p-8 text-center"
        data-owner-slot="contact-form"
      >
        <h3 className="text-xl font-medium text-[var(--text)]">Message received</h3>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Thank you for reaching out. We will get back to you shortly, or you can email us at{' '}
          <a className="text-primary underline" href="mailto:contact@lawglitch.com">
            contact@lawglitch.com
          </a>
          .
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => setSuccess(false)}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <div className="glass-panel owner-contact" data-owner-slot="contact-form">
      <form id="contact-form" onSubmit={handleSubmit}>
        <div dangerouslySetInnerHTML={{ __html: contactMarkup }} />
        {error && (
          <p className="mb-4 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-sm text-red-300">
            {error}
          </p>
        )}
        <Button variant="brass" type="submit" className="w-full" disabled={submitting}>
          {submitting ? 'Sending...' : 'Send Message'}
        </Button>
      </form>
    </div>
  );
}
