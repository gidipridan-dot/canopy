'use client';
import { useActionState } from 'react';
import { joinWaitlist, type WaitlistState } from '@/app/actions/waitlist';

const OPTIONS = [
  { value: 'couple', label: "We're getting married" },
  { value: 'pro', label: "I'm a creative or crew" },
  { value: 'producer', label: "I'm a producer or planner" },
  { value: 'venue', label: 'I run a venue' },
];

export function WaitlistForm() {
  const [state, action, pending] = useActionState<WaitlistState, FormData>(joinWaitlist, null);
  if (state?.ok) {
    return <p className="anim-swap text-[19px]" role="status">{state.message}</p>;
  }
  return (
    <form action={action} className="mx-auto flex w-full max-w-[640px] flex-col gap-3">
      <fieldset className="flex flex-wrap justify-center gap-2">
        <legend className="sr-only">Who are you?</legend>
        {OPTIONS.map((o, i) => (
          <label key={o.value} className="press cursor-pointer">
            <input type="radio" name="kind" value={o.value} defaultChecked={i === 0} className="peer sr-only" />
            <span className="block rounded-full bg-pill px-4 py-2.5 text-[15px] transition-colors duration-300 peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-violet">
              {o.label}
            </span>
          </label>
        ))}
      </fieldset>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@example.com"
          className="h-14 flex-1 rounded-full border border-black/10 bg-white px-6 text-[17px] outline-none focus:border-violet" />
        <label className="sr-only" htmlFor="city">City</label>
        <input id="city" name="city" placeholder="City (optional)"
          className="h-14 rounded-full border border-black/10 bg-white px-6 text-[17px] outline-none focus:border-violet sm:w-48" />
        <button disabled={pending} className="press glow h-14 shrink-0 whitespace-nowrap rounded-full bg-ink px-8 text-[17px] font-medium text-white disabled:opacity-60">
          {pending ? 'Joining…' : 'Join the waitlist'}
        </button>
      </div>
      {state && !state.ok && <p className="text-[15px] text-red-700" role="alert">{state.message}</p>}
    </form>
  );
}
