'use client';
import { useState } from 'react';
import type { Dict } from '@/lib/i18n';
import { toSegments } from '@/lib/sentence';
import { PillTabs } from '@/components/PillTabs';

type T = Dict['toolkit'];

// A dark phone screen inside a light card, like a glimpse of the app.
function Phone({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto h-[300px] w-full max-w-[250px] overflow-hidden rounded-t-[38px] border-[7px] border-b-0 border-[#1C1C1E] bg-[#0B0B0C] px-4 pt-9 text-[#F5F5F7] shadow-[0_30px_60px_rgb(0_0_0/0.18)]">
      <span className="absolute left-1/2 top-2.5 h-[18px] w-[70px] -translate-x-1/2 rounded-full bg-black" aria-hidden="true" />
      {children}
    </div>
  );
}

const Check = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);

// "A do-it-all app": a For couples / For pros toggle, three features each, every one with a small phone mockup.
export function ToolkitTabs({ t }: { t: T }) {
  const [k, setK] = useState(0);

  const couples = [
    {
      title: t.post.title, body: t.post.body,
      screen: (
        <Phone>
          <div className="text-[15px] font-medium">{t.post.ask}</div>
          <div className="mt-4 flex flex-col gap-2">
            {t.post.checks.map((c) => (
              <div key={c} className="flex items-center gap-2.5 rounded-xl bg-[#1C1C1E] px-3 py-2.5 text-[13px]">
                <span className="flex size-5 items-center justify-center rounded-full bg-[#C9B4FF] text-ink"><Check /></span>{c}
              </div>
            ))}
          </div>
        </Phone>
      ),
    },
    {
      title: t.chat.title, body: t.chat.body,
      screen: (
        <Phone>
          <div className="flex items-center gap-2.5 border-b border-white/10 pb-3">
            <span className="size-8 rounded-full bg-[linear-gradient(145deg,#8C6A93,#B693BC)]" />
            <span><span className="block text-[13px] font-medium">{t.chat.who}</span><span className="block text-[11px] text-[#A1A1A6]">{t.chat.meta}</span></span>
          </div>
          <div className="mt-4 flex flex-col gap-2.5 text-[12.5px] leading-snug">
            <div className="max-w-[85%] self-start rounded-2xl rounded-ss-md bg-[#2C2C2E] px-3 py-2">{t.chat.them}</div>
            <div className="max-w-[85%] self-end rounded-2xl rounded-se-md bg-[#7A55D6] px-3 py-2">{t.chat.you}</div>
          </div>
        </Phone>
      ),
    },
    {
      title: t.crews.title, body: t.crews.body,
      screen: (
        <Phone>
          <div className="text-[11px] uppercase tracking-[0.08em] text-[#C9B4FF]">{t.crews.spot}</div>
          <div className="mt-3 flex flex-col gap-2">
            {t.crews.labels.map((l, i) => (
              <div key={l} className="flex items-center justify-between rounded-xl bg-[#1C1C1E] px-3 py-2.5">
                <span className="flex items-center gap-2.5 text-[13px]">
                  <span className="flex" dir="ltr">
                    {[0, 1, 2].map((j) => <span key={j} className={`size-6 rounded-full border-2 border-[#1C1C1E] ${j ? '-ml-2' : ''}`} style={{ background: ['#D9C6FF', '#B693BC', '#8C6A93', '#C9B4FF', '#7A55D6'][(i + j) % 5] }} />)}
                  </span>
                  {l}
                </span>
                <span className="rounded-full bg-[#F5F5F7] px-2.5 py-1 text-[11px] text-ink">{t.crews.view}</span>
              </div>
            ))}
          </div>
        </Phone>
      ),
    },
  ];

  const pros = [
    {
      title: t.brief.title, body: t.brief.body,
      screen: (
        <Phone>
          <div className="rounded-2xl bg-[#1C1C1E] p-4">
            <p className="m-0 text-[16px] leading-[1.35]">
              {toSegments(t.brief.parts).map((s, i) => <span key={i} className={s.muted ? 'text-[#A1A1A6]' : ''}>{s.text}</span>)}
            </p>
            <div className="mt-4 flex items-center justify-between gap-2">
              <span className="rounded-lg bg-[#3A3A3C] px-2 py-1 text-[11px]">{t.brief.rate}</span>
              <span className="rounded-full bg-[#F5F5F7] px-2.5 py-1 text-[11px] text-ink">{t.brief.cta}</span>
            </div>
          </div>
        </Phone>
      ),
    },
    {
      title: t.pay.title, body: t.pay.body,
      screen: (
        <Phone>
          <div className="rounded-2xl bg-[#ECE0FF] p-4 text-ink">
            <div className="text-[12px] text-[#5E5470]">{t.pay.label}</div>
            <div className="text-[30px] font-semibold tracking-[-0.03em]">{t.pay.amount}</div>
            <div className="mt-2 flex justify-between rounded-[10px] bg-white px-2.5 py-2 text-[12px]"><span>{t.pay.who}</span><span>{t.pay.date}</span></div>
          </div>
          <div className="mt-3 h-1.5 rounded-full bg-[#2C2C2E]"><div className="h-full w-full rounded-full bg-[linear-gradient(90deg,#9B7FD4,#C4B0FF)]" /></div>
        </Phone>
      ),
    },
    {
      title: t.credit.title, body: t.credit.body,
      screen: (
        <Phone>
          <div className="flex flex-col items-center text-center">
            <span className="size-14 rounded-full bg-[linear-gradient(145deg,#D9C6FF,#7A55D6)]" />
            <span className="mt-2 text-[14px] font-medium">{t.credit.name}</span>
            <span className="text-[11px] text-[#A1A1A6]">{t.credit.role}</span>
          </div>
          <div className="mt-4 flex flex-col gap-1.5">
            {t.credit.stats.map(([label, val]) => (
              <div key={label} className="flex justify-between rounded-xl bg-[#1C1C1E] px-3 py-2 text-[12px]"><span className="text-[#A1A1A6]">{label}</span><span>{val}</span></div>
            ))}
          </div>
        </Phone>
      ),
    },
  ];

  const cards = k ? pros : couples;

  return (
    <>
      <div className="reveal flex flex-col items-center text-center">
        <p className="m-0 text-[17px] text-muted">{t.eyebrow}</p>
        <h2 className="mb-8 mt-3 max-w-[760px] text-[34px] font-medium leading-[1.05] tracking-[-0.03em] sm:text-[40px] md:text-[56px]">{t.title}</h2>
        <PillTabs labels={t.tabs} value={k} onChange={setK} />
      </div>
      <div key={k} className="mt-12 grid gap-6 lg:grid-cols-3">
        {cards.map((c, i) => (
          <div key={c.title} className="tk-card lift spot flex min-w-0 flex-col overflow-hidden rounded-[28px] bg-card" style={{ '--i': i } as React.CSSProperties}>
            <div className="p-7 pb-6">
              <h3 className="m-0 text-[22px] font-medium tracking-[-0.02em]">{c.title}</h3>
              <p className="mb-0 mt-2 text-[16px] leading-normal text-muted">{c.body}</p>
            </div>
            <div className="mt-auto px-7">{c.screen}</div>
          </div>
        ))}
      </div>
    </>
  );
}
