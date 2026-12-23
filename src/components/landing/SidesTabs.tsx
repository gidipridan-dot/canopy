'use client';
import { useState } from 'react';
import type { SideTab } from '@/lib/i18n';
import { PillTabs } from '@/components/PillTabs';

const TINTS = ['#D9C6FF', '#B693BC', '#C9B4FF', '#8C6A93'];

// The pros' tabs (creatives, producers, venues): what each gets, beside a glimpse of their screen in the app.
export function SidesTabs({ tabs }: { tabs: SideTab[] }) {
  const [k, setK] = useState(0);
  const tab = tabs[k];
  return (
    <>
      <PillTabs labels={tabs.map((t) => t.label)} value={k} onChange={setK} />
      <div key={tab.label} role="tabpanel" className="anim-swap mt-8 flex flex-wrap gap-6">
        <div className="spot min-w-0 flex-[1_1_420px] rounded-[28px] bg-card p-8 md:p-12">
          <h3 className="mb-7 text-[28px] font-medium leading-[1.1] sm:text-[32px] tracking-[-0.03em] md:text-[40px]">{tab.title}</h3>
          {tab.points.map((p) => (
            <div key={p} className="flex items-center gap-3.5 border-t border-ink/[0.08] py-4 text-[17px] md:text-[19px]">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="shrink-0"><path d="M4 10.5l4 4 8-9" /></svg>
              {p}
            </div>
          ))}
        </div>
        {/* A glimpse of this pro's screen in the app. It stays light on both sides, so its colours are fixed. */}
        <div className="flex min-h-[300px] min-w-0 flex-[1_1_360px] flex-col gap-4 rounded-[28px] bg-[linear-gradient(160deg,#E9E2F7,#F6E7DF)] p-6 text-[#111] md:min-h-[360px] md:p-8">
          <p className="m-0 text-[14px] text-[#5E5470]">{tab.screen.caption}</p>
          <div className="flex flex-1 flex-col rounded-[22px] bg-white p-4 shadow-[0_24px_50px_rgb(60_40_110/0.14)] md:p-5">
            <div className="flex items-center justify-between gap-3 px-1 pb-3">
              <span className="text-[17px] font-medium tracking-[-0.01em]">{tab.screen.title}</span>
              <span className="flex gap-1" aria-hidden="true">{[0, 1, 2].map((i) => <span key={i} className="size-1.5 rounded-full bg-[#D9D4E6]" />)}</span>
            </div>
            <div className="flex flex-col gap-2">
              {tab.screen.rows.map((r, i) => (
                <div key={r.a} className="tk-card flex items-center gap-3 rounded-2xl bg-[#F6F4FA] px-3.5 py-3" style={{ '--i': i } as React.CSSProperties}>
                  <span className="hidden size-9 shrink-0 rounded-full sm:block" style={{ background: `linear-gradient(145deg, ${TINTS[i % TINTS.length]}, #F2F2F2)` }} aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] font-medium leading-snug">{r.a}</span>
                    <span className="block text-[13px] leading-snug text-[#66666B]">{r.b}</span>
                  </span>
                  <span className={`shrink-0 rounded-full px-3 py-1.5 text-[12.5px] ${r.hot ? 'bg-[#7A55D6] text-white' : 'bg-white text-[#111] shadow-[0_1px_2px_rgb(0_0_0/0.06)]'}`}>{r.tag}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
