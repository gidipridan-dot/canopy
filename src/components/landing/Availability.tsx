'use client';
import { useState } from 'react';
import type { Dict } from '@/lib/i18n';
import { PillTabs } from '@/components/PillTabs';

type A = Dict['available'];

const TINTS = ['#D9C6FF', '#B693BC', '#C9B4FF', '#8C6A93', '#E6DAFF', '#7A55D6'];
const shekels = (n: number) => `₪${n.toLocaleString('en-US')}`;

// "Pick your date, see who is free": a small live demo. The couple picks a date and a budget,
// free pros rise to the top, booked ones fade, and pros over budget drop out of the list.
export function Availability({ a, rtl }: { a: A; rtl: boolean }) {
  const [d, setD] = useState(0);
  const [b, setB] = useState(0);
  const cap = a.caps[b];

  const rows = a.pros
    .map((p, i) => ({ ...p, i, free: !p.busy.includes(d) }))
    .filter((p) => !cap || p.price <= cap)
    .sort((x, y) => Number(y.free) - Number(x.free));
  const freeCount = rows.filter((r) => r.free).length;

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
      <div className="reveal">
        <p className="m-0 text-[17px] text-muted">{a.eyebrow}</p>
        <h2 className="mt-3 text-[34px] font-medium leading-[1.05] tracking-[-0.03em] sm:text-[40px] md:text-[56px]">{a.title}</h2>
        <p className="mt-5 max-w-[520px] text-[18px] leading-relaxed text-muted md:text-[19px]">{a.body}</p>
        <ul className="m-0 mt-8 flex list-none flex-col gap-3 p-0">
          {a.points.map((p) => (
            <li key={p} className="flex items-center gap-3 text-[17px]">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#ECE0FF] text-violet">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
              </span>
              {p}
            </li>
          ))}
        </ul>
      </div>

      <div className="reveal-step spot min-w-0 rounded-[32px] bg-card p-5 shadow-[0_30px_70px_rgb(0_0_0/0.08)] md:p-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <div className="mb-2 text-[13px] text-muted">{a.dateLabel}</div>
            <PillTabs labels={a.dates} value={d} onChange={setD} size="sm" />
          </div>
          <div className="min-w-0">
            <div className="mb-2 text-[13px] text-muted">{a.budgetLabel}</div>
            <PillTabs labels={a.budgets} value={b} onChange={setB} size="sm" />
          </div>
        </div>

        <div className="mt-6 flex items-center gap-2.5 text-[15px]" aria-live="polite">
          <span className="now-dot" aria-hidden="true" />
          <span><b className="font-medium">{freeCount}</b> {rtl ? `${a.summary}${a.dates[d]}` : `${a.summary} ${a.dates[d]}`}</span>
        </div>

        <ul key={`${d}-${b}`} className="m-0 mt-4 flex list-none flex-col gap-2 p-0">
          {rows.map((p, k) => (
            <li
              key={p.i}
              className={`tk-card flex items-center gap-3 rounded-2xl px-3 py-3 transition-opacity duration-700 sm:px-4 ${p.free ? 'bg-paper' : 'opacity-45'}`}
              style={{ '--i': k * 0.6 } as React.CSSProperties}
            >
              <span className="size-10 shrink-0 rounded-full" style={{ background: `linear-gradient(145deg, ${TINTS[p.i]}, #F2F2F2)` }} aria-hidden="true" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[16px] font-medium">{p.name}</span>
                <span className="block truncate text-[14px] text-muted">{p.role} · <span dir="ltr">{shekels(p.price)}</span></span>
              </span>
              {p.free ? (
                <span className="shrink-0 rounded-full bg-raised px-3 py-1.5 text-[13px] text-ink shadow-[0_1px_2px_rgb(0_0_0/0.06),0_6px_18px_rgb(0_0_0/0.06)]">
                  <span className="me-1.5 inline-block size-1.5 rounded-full bg-[#34C759] align-middle" aria-hidden="true" />{a.free}
                </span>
              ) : (
                <span className="shrink-0 rounded-full px-3 py-1.5 text-[13px] text-muted">{a.booked}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
