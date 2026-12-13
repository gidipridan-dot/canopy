'use client';
import { useState } from 'react';
import type { SideTab } from '@/lib/i18n';

// "Built for every side of the day": a pill switcher with a white raised pill for the selected side.
export function SidesTabs({ tabs }: { tabs: SideTab[] }) {
  const [k, setK] = useState(0);
  const tab = tabs[k];
  return (
    <>
      <div role="tablist" className="inline-flex flex-wrap gap-1.5 rounded-full bg-pill p-1.5">
        {tabs.map((t, i) => (
          <button
            key={t.label} type="button" role="tab" aria-selected={i === k} onClick={() => setK(i)}
            className={`press rounded-full px-4 py-2.5 text-[15px] md:px-6 md:py-3 md:text-[16px] transition-colors duration-300 ${i === k ? 'bg-ink text-white' : 'text-ink'}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div key={tab.label} role="tabpanel" className="anim-swap mt-8 flex flex-wrap gap-6">
        <div className="min-w-0 flex-[1_1_420px] rounded-[28px] bg-card p-8 md:p-12">
          <h3 className="mb-7 text-[32px] font-medium leading-[1.1] tracking-[-0.03em] md:text-[40px]">{tab.title}</h3>
          {tab.points.map((p) => (
            <div key={p} className="flex items-center gap-3.5 border-t border-black/[0.08] py-4 text-[17px] md:text-[19px]">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="shrink-0"><path d="M4 10.5l4 4 8-9" /></svg>
              {p}
            </div>
          ))}
        </div>
        <div className="flex min-h-[300px] min-w-0 flex-[1_1_360px] flex-col justify-end gap-3 rounded-[28px] bg-[linear-gradient(160deg,#E9E2F7,#F6E7DF)] p-8 md:min-h-[360px] md:p-10">
          {[[tab.chipA, tab.chipAMeta], [tab.chipB, tab.chipBMeta]].map(([a, b]) => (
            <div key={a} className="lift flex justify-between gap-4 rounded-2xl bg-white px-5 py-[18px] text-[15px]">
              <span>{a}</span><span className="text-muted">{b}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
