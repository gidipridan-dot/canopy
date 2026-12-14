'use client';
import { useActionState } from 'react';
import { joinWaitlist, type WaitlistState } from '@/app/actions/waitlist';
import type { Dict, Locale } from '@/lib/i18n';

const KINDS = ['couple', 'pro', 'producer', 'venue'] as const;

export function WaitlistForm({ locale, t }: { locale: Locale; t: Dict['join']['form'] }) {
  const [state, action, pending] = useActionState<WaitlistState, FormData>(joinWaitlist, null);
  if (state?.ok) {
    return <p className="anim-swap text-[19px]" role="status">{state.message}</p>;
  }
  return (
    <form action={action} className="mx-auto flex w-full max-w-[640px] flex-col gap-3">
      <input type="hidden" name="locale" value={locale} />
      <fieldset className="flex flex-wrap justify-center gap-2">
        <legend className="sr-only">{t.who}</legend>
        {KINDS.map((k, i) => (
          <label key={k} className="press cursor-pointer">
            <input type="radio" name="kind" value={k} defaultChecked={i === 0} className="peer sr-only" />
            <span className="block rounded-full bg-pill px-4 py-2.5 text-[15px] transition-[background-color,color,box-shadow] duration-500 text-muted peer-checked:bg-white peer-checked:text-ink peer-checked:shadow-[0_1px_2px_rgb(0_0_0/0.06),0_6px_18px_rgb(0_0_0/0.08)] peer-focus-visible:outline-2 peer-focus-visible:outline-violet">
              {t.options[k]}
            </span>
          </label>
        ))}
      </fieldset>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="email">{t.email}</label>
        <input id="email" name="email" type="email" required autoComplete="email" placeholder={t.emailPh} dir="ltr"
          className="h-14 rounded-full sm:flex-1 border border-black/10 bg-white px-6 text-[17px] outline-none transition-[border-color,box-shadow] duration-500 focus:border-violet focus:shadow-[0_0_0_5px_rgb(201_180_255/0.35)] rtl:text-right" />
        <label className="sr-only" htmlFor="city">{t.city}</label>
        <input id="city" name="city" placeholder={t.cityPh} dir="auto" autoComplete="address-level2"
          className="h-14 rounded-full border border-black/10 bg-white px-6 text-[17px] outline-none transition-[border-color,box-shadow] duration-500 focus:border-violet focus:shadow-[0_0_0_5px_rgb(201_180_255/0.35)] sm:w-48" />
        <button disabled={pending} className="press glow shine h-14 shrink-0 whitespace-nowrap rounded-full bg-ink px-8 text-[17px] font-medium text-white disabled:opacity-60">
          {pending ? t.pending : t.submit}
        </button>
      </div>
      {state && !state.ok && <p className="text-[15px] text-red-700" role="alert">{state.message}</p>}
    </form>
  );
}
