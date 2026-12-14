'use server';
import { createClient } from '@supabase/supabase-js';
import { WAITLIST_MESSAGES, type Locale } from '@/lib/i18n';
import { sendThankYou, type Kind } from '@/lib/thankYouEmail';

export type WaitlistState = { ok: boolean; message: string } | null;

const KINDS = ['couple', 'pro', 'producer', 'venue'] as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function joinWaitlist(_prev: WaitlistState, form: FormData): Promise<WaitlistState> {
  const locale: Locale = form.get('locale') === 'he' ? 'he' : 'en';
  const m = WAITLIST_MESSAGES[locale];
  const email = String(form.get('email') ?? '').trim().toLowerCase();
  const kind = String(form.get('kind') ?? '');
  const city = String(form.get('city') ?? '').trim().slice(0, 80) || null;

  if (!EMAIL_RE.test(email) || email.length > 200) return { ok: false, message: m.badEmail };
  if (!KINDS.includes(kind as (typeof KINDS)[number])) return { ok: false, message: m.badKind };

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    // Not connected to Supabase yet (local preview). Accept so the page can be tried.
    console.warn('[waitlist] Supabase env missing; not saved:', { kind, city, locale });
    return { ok: true, message: m.preview };
  }

  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const { error } = await supabase.from('waitlist').insert({ email, kind, city, locale });
  if (error && error.code !== '23505') {
    console.error('[waitlist]', error.message);
    return { ok: false, message: m.error };
  }
  // New sign-up (not a repeat): send the thank-you email. A failed email never fails the sign-up.
  if (!error) await sendThankYou(email, locale, kind as Kind).catch((e) => console.error('[waitlist] email error', e));
  return { ok: true, message: m.ok };
}
