'use client';
import { useMemo, useState } from 'react';
import { parsePost, isComplete } from '@/lib/parsePost';
import { categoryBySlug } from '@/lib/categories';

const fmt = (iso: string) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}`;

export function FeedComposer() {
  const [text, setText] = useState('Looking for a photographer in Tel Aviv 10-15 March');
  const p = useMemo(() => parsePost(text), [text]);
  const role = p.categorySlug ? categoryBySlug(p.categorySlug)?.name ?? null : null;
  const dates = p.startDate ? (p.endDate && p.endDate !== p.startDate ? `${fmt(p.startDate)}–${fmt(p.endDate)}` : fmt(p.startDate)) : null;
  const chips: [string | null, string][] = [[role, '+ Role'], [p.city, '+ Location'], [dates, '+ Dates']];

  return (
    <div className="rounded-[26px] bg-paper p-4">
      <label htmlFor="post" className="block px-1 pb-2 text-[13px] text-muted">Your post</label>
      <textarea
        id="post" rows={2} value={text} onChange={(e) => setText(e.target.value)} dir="auto"
        className="w-full resize-none rounded-2xl bg-white p-4 text-[17px] outline-none focus:outline-2 focus:outline-violet"
      />
      <div className="mt-3 flex flex-wrap gap-2" aria-live="polite">
        {chips.map(([value, empty]) => (
          <span key={empty} className={`anim-swap rounded-full px-3 py-1.5 text-[14px] ${value ? 'bg-ink text-white' : 'border-[1.5px] border-dashed border-black/25 text-muted'}`}>
            {value ?? empty}
          </span>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="text-[14px] text-muted">
          {isComplete(p) ? 'Ready. Matching free pros goes live with the app.' : 'Add a role, place and date to reach the right pros.'}
        </span>
        <button disabled className="rounded-full bg-ink px-5 py-2.5 text-[15px] font-medium text-white opacity-40">Post</button>
      </div>
    </div>
  );
}
