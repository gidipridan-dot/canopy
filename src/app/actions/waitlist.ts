'use server';
import { createClient } from '@supabase/supabase-js';

export type WaitlistState = { ok: boolean; message: string } | null;

const KINDS = ['couple', 'pro', 'producer', 'venue'] as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function joinWaitlist(_prev: WaitlistState, form: FormData): Promise<WaitlistState> {
  const email = String(form.get('email') ?? '').trim().toLowerCase();
  const kind = String(form.get('kind') ?? '');
  const city = String(form.get('city') ?? '').trim().slice(0, 80) || null;

  if (!EMAIL_RE.test(email) || email.length > 200) return { ok: false, message: 'Please enter a valid email.' };
  if (!KINDS.includes(kind as (typeof KINDS)[number])) return { ok: false, message: 'Please choose who you are.' };

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    // Not connected to Supabase yet (local preview). Accept so the page can be tried.
    console.warn('[waitlist] Supabase env missing; not saved:', { email, kind, city });
    return { ok: true, message: "You're on the list. (Preview mode: not saved yet.)" };
  }

  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const { error } = await supabase.from('waitlist').insert({ email, kind, city });
  if (error && error.code !== '23505') {
    console.error('[waitlist]', error.message);
    return { ok: false, message: 'Something went wrong. Please try again.' };
  }
  return { ok: true, message: "You're on the list. We'll be in touch before the Tel Aviv launch." };
}
