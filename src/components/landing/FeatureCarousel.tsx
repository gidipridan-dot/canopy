'use client';
import { useState } from 'react';
import type { Dict } from '@/lib/i18n';
import { toSegments } from '@/lib/sentence';

type F = Dict['features'];

const Screen = ({ children }: { children: React.ReactNode }) => (
  <div className="flex h-[300px] flex-col justify-center rounded-[28px] bg-night-2 p-7 shadow-[0_30px_60px_rgb(0_0_0/0.16)]">{children}</div>
);

// Features carousel: the selected card is full size, the others shrink and fade. Track slides on pick.
export function FeatureCarousel({ f, rtl }: { f: F; rtl: boolean }) {
  const [k, setK] = useState(0);
  const cards = [
    {
      title: f.smart.title, body: f.smart.body,
      screen: (
        <Screen>
          <div dir="auto" className="rounded-[14px] bg-[#2C2C2E] p-3.5 text-[14px] text-[#F5F5F7]">{f.smart.post}</div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {f.smart.chips.map((c) => <span key={c} className="rounded-full bg-[#F5F5F7] px-2.5 py-1.5 text-[12px] text-ink">{c}</span>)}
          </div>
          <div className="mt-4 flex items-center gap-2 text-[13px] text-[#C9B8F0]"><span className="size-2 rounded-full bg-[#A082FF]" />{f.smart.free}</div>
        </Screen>
      ),
    },
    {
      title: f.room.title, body: f.room.body,
      screen: (
        <Screen>
          <div className="flex flex-col gap-2 text-[14px] text-[#F5F5F7]">
            {f.room.rows.map(([a, b]) => (
              <div key={a} className="flex justify-between rounded-xl bg-[#2C2C2E] p-3"><span>{a}</span><span className="text-[#A1A1A6]">{b}</span></div>
            ))}
          </div>
        </Screen>
      ),
    },
    {
      title: f.pay.title, body: f.pay.body,
      screen: (
        <Screen>
          <div className="rounded-[18px] bg-[#ECE0FF] p-4 text-ink">
            <div className="text-[12px] text-[#5E5470]">{f.pay.held}</div>
            <div className="text-[32px] font-semibold tracking-[-0.03em]">{f.pay.amount}</div>
            <div className="mt-2.5 flex justify-between rounded-[10px] bg-white p-2.5 text-[13px]"><span>{f.pay.who}</span><span>{f.pay.date}</span></div>
          </div>
        </Screen>
      ),
    },
    {
      title: f.brief.title, body: f.brief.body,
      screen: (
        <Screen>
          <p className="m-0 text-[18px] leading-[1.35] text-[#F5F5F7]">
            {toSegments(f.brief.parts).map((s, i) => <span key={i} className={s.muted ? 'text-[#A1A1A6]' : ''}>{s.text}</span>)}
          </p>
          <div className="mt-4 flex items-center justify-between">
            <span className="rounded-lg bg-[#3A3A3C] px-2.5 py-1.5 text-[12px] text-[#F5F5F7]">{f.brief.rate}</span>
            <span className="rounded-full bg-[#F5F5F7] px-3 py-[7px] text-[12px] text-ink">{f.brief.cta}</span>
          </div>
        </Screen>
      ),
    },
  ];

  return (
    <>
      <div className="reveal flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="m-0 text-[17px] text-muted">{f.eyebrow}</p>
          <h2 className="mt-3 text-[40px] font-medium leading-[1.05] tracking-[-0.03em] md:text-[56px]">{f.title}</h2>
        </div>
        <div role="tablist" className="flex flex-wrap gap-1.5">
          {f.tabs.map((t, i) => (
            <button
              key={t} type="button" role="tab" aria-selected={i === k} onClick={() => setK(i)}
              className={`press rounded-full px-[18px] py-[11px] text-[15px] transition-colors duration-300 ${i === k ? 'bg-lilac-strong text-ink' : 'bg-pill text-ink'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="trk mt-14 flex gap-7" style={{ transform: `translateX(calc(${(rtl ? 1 : -1) * k} * var(--fc-step)))` }}>
        {cards.map((c, i) => (
          <div
            key={c.title}
            className="fc w-[300px] flex-none sm:w-[340px]"
            style={{ transform: `scale(${i === k ? 1 : 0.92})`, opacity: i === k ? 1 : 0.45 }}
          >
            {c.screen}
            <h3 className="mb-1.5 mt-[22px] text-[22px] font-medium">{c.title}</h3>
            <p className="m-0 text-[16px] leading-normal text-muted">{c.body}</p>
          </div>
        ))}
      </div>
    </>
  );
}
