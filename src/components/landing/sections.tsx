// Sections that both sides of the site use, each with its own words.
import { CountUp } from '@/components/CountUp';
import { CATEGORIES, CATEGORY_GROUPS } from '@/lib/categories';
import { DICTS, type Locale } from '@/lib/i18n';
import { Photo } from './Photo';
import { photoUrl } from './photoUrl';
import { Roll } from './shared';

// "One canopy for 66 kinds of wedding pros", with small count-up tiles.
export function Stats({ locale, withPayout }: { locale: Locale; withPayout: boolean }) {
  const t = DICTS[locale];
  const rtl = locale === 'he';
  const tiles = [
    { v: <CountUp to={CATEGORY_GROUPS.length} />, l: t.stats.categories, suffix: '' },
    ...(withPayout ? [{ v: <CountUp to={48} suffix={rtl ? '' : 'h'} />, l: t.stats.paid, suffix: rtl ? ' שעות' : '' }] : []),
    { v: '1', l: t.stats.room, suffix: '' },
  ];
  return (
    <section className="reveal mx-auto max-w-[1180px] px-6 pb-10 pt-24 text-center md:pt-40">
      <h2 className="mx-auto max-w-[980px] text-[34px] font-medium leading-[1.04] tracking-[-0.035em] sm:text-[40px] md:text-[72px]">
        {t.stats.before}{rtl ? '' : ' '}<span className="text-[#9B7FD4]"><CountUp to={CATEGORIES.length} /></span> {t.stats.after}
      </h2>
      <div className={`mx-auto mt-10 grid max-w-[420px] gap-2.5 sm:flex sm:max-w-none sm:flex-wrap sm:justify-center sm:gap-3 ${tiles.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
        {tiles.map((s) => (
          <div key={s.l} className="min-w-0 rounded-2xl bg-card px-3 py-4 sm:min-w-[120px] sm:px-7">
            <div className="text-[26px] font-medium">{s.v}{s.suffix}</div>
            <div className="mt-0.5 text-[13px] text-muted">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

type Step = { n: string; title: string; body: string };

export function Steps({ steps, id }: { steps: Step[]; id?: string }) {
  return (
    <section id={id} className="mx-auto max-w-[1180px] scroll-mt-28 px-6 py-20">
      <div className="grid gap-6 lg:grid-cols-3">
        {steps.map((s, i) => (
          <div key={s.n} className="reveal-step lift tilt spot min-w-0 rounded-[28px] bg-card p-8 md:p-10 lg:p-8 xl:p-10" style={{ '--i': i } as React.CSSProperties}>
            <div className="text-[15px] text-muted">{s.n}</div>
            <h3 className="mb-3 mt-[60px] text-[26px] font-medium tracking-[-0.02em] md:text-[30px] lg:text-[24px] xl:text-[30px]">{s.title}</h3>
            <p className="m-0 text-[17px] leading-normal text-muted">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// Where each crew photo keeps its focus when the card crops it (default: faces near the top).
const PHOTO_FOCUS: Record<string, string> = { 'alice-david': '50% 88%' };

// Featured pros: real members of the crew, in their own words.
export function Crew({ locale }: { locale: Locale }) {
  const t = DICTS[locale];
  return (
    <section id="crew" className="mx-auto max-w-[1180px] scroll-mt-28 px-6 pb-10 pt-[100px]">
      <div className="reveal mb-10">
        <p className="m-0 text-[17px] text-muted">{t.featured.eyebrow}</p>
        <h2 className="mt-3 text-[34px] font-medium leading-[1.05] tracking-[-0.03em] sm:text-[40px] md:text-[56px]">{t.featured.title}</h2>
      </div>
      <div className="flex flex-col gap-8">
        {t.featured.pros.map((pro, k) => {
          const face = photoUrl(`pro-${pro.slug}-face.jpg`);
          // Optional extra work shots: pro-<slug>-work-1.jpg, -work-2.jpg, -work-3.jpg
          const work = [1, 2, 3].map((n) => photoUrl(`pro-${pro.slug}-work-${n}.jpg`)).filter((u): u is string => !!u);
          return (
            <article key={pro.slug} className={`reveal-step lift spot flex flex-col overflow-hidden rounded-[32px] bg-card md:flex-row ${k % 2 ? 'md:flex-row-reverse' : ''}`}>
              <Photo src={photoUrl(`pro-${pro.slug}.jpg`)} color="#E8DCCB" label={pro.photo} position={PHOTO_FOCUS[pro.slug] ?? '50% 22%'} className="min-h-[380px] md:min-h-[520px] md:w-[44%] md:shrink-0" />
              <div className="flex flex-col justify-between gap-10 p-8 md:p-12">
                <div>
                  <div className="flex items-center gap-3">
                    {face
                      ? <span className="size-11 shrink-0 rounded-full bg-cover bg-center" style={{ backgroundImage: `url(${face})` }} aria-hidden="true" />
                      : <span className="inline-flex size-11 items-center justify-center rounded-full bg-[#F0E2C8] text-[14px] font-semibold text-[#6B4E22]" aria-hidden="true">{pro.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}</span>}
                    <div>
                      <div className="text-[19px] font-medium">{pro.name}</div>
                      <div className="text-[15px] text-muted">{pro.role}</div>
                    </div>
                  </div>
                  <blockquote className="m-0 mt-8 text-[24px] font-medium leading-[1.3] tracking-[-0.015em] md:text-[30px]" style={{ textWrap: 'balance' }}>
                    {pro.quote}
                  </blockquote>
                  <p className="mb-0 mt-6 max-w-[560px] text-[17px] leading-relaxed text-muted">{pro.body}</p>
                  {work.length > 0 && (
                    <div className="mt-8 flex gap-3">
                      {work.map((u) => (
                        <span key={u} className="lift aspect-[3/4] w-[88px] rounded-2xl bg-cover bg-center shadow-[0_8px_20px_rgb(0_0_0/0.08)] md:w-[104px]" style={{ backgroundImage: `url(${u})` }} aria-hidden="true" />
                      ))}
                    </div>
                  )}
                </div>
                {pro.instagram && (
                  <a className="nl self-start text-[16px] !opacity-100" href={`https://www.instagram.com/${pro.instagram}/`} target="_blank" rel="noopener noreferrer" dir="ltr">
                    <Roll>{`@${pro.instagram} ↗`}</Roll>
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

// The run-sheet row that is happening "now" in the event-room preview.
const NOW_ROW = 2;

const CREW_AVATARS = [
  { i: 'NB', bg: '#F4D9C6', fg: '#6B3F22' },
  { i: 'LK', bg: '#D7E3D2', fg: '#2F4A28' },
  { i: 'AR', bg: '#E3DBF5', fg: '#45366E' },
];

// Event room preview (night section).
export function EventRoom({ locale, eyebrow, title }: { locale: Locale; eyebrow?: string; title?: string }) {
  const t = DICTS[locale];
  return (
    <section className="bg-night px-6 py-[140px] text-center text-[#F5F5F7]">
      <p className="reveal m-0 text-[19px] text-[#A1A1A6]">{eyebrow ?? t.room.eyebrow}</p>
      <h2 className="reveal mx-auto mb-16 mt-3.5 max-w-[900px] text-[34px] font-medium leading-[1.04] tracking-[-0.035em] sm:text-[40px] md:text-[64px]">{title ?? t.room.title}</h2>
      <div className="reveal-step lift spot spot-dark mx-auto flex max-w-[1000px] flex-wrap gap-8 rounded-[28px] bg-night-2 p-6 text-start md:p-8">
        <div className="min-w-0 flex-[2_1_400px]">
          <div className="mb-4 text-[15px] text-[#A1A1A6]">{t.room.header}</div>
          {t.room.rows.map(([time, what, who], i) => (
            <div key={time} className="reveal-step flex items-center gap-5 border-t border-white/[0.08] py-4 text-[16px] md:text-[17px]" style={{ '--i': i } as React.CSSProperties}>
              <span className="w-[60px] shrink-0 text-[#A1A1A6]">{time}</span>
              <span className="flex flex-1 items-center gap-2.5">{what}{i === NOW_ROW && <span className="now-dot" aria-hidden="true" />}</span>
              <span className="text-[#A1A1A6]">{who}</span>
            </div>
          ))}
        </div>
        <div className="flex min-w-0 flex-[1_1_240px] flex-col gap-3">
          <div className="rounded-[18px] bg-[#2C2C2E] p-5">
            <div className="text-[14px] text-[#A1A1A6]">{t.room.crew}</div>
            <div className="crew mt-3 flex" dir="ltr">
              {CREW_AVATARS.map((c, i) => (
                <span key={c.i} className={`inline-flex size-9 items-center justify-center rounded-full border-2 border-[#2C2C2E] text-[12px] font-semibold ${i ? '-ml-2' : ''}`} style={{ background: c.bg, color: c.fg }}>{c.i}</span>
              ))}
              <span className="-ml-2 inline-flex size-9 items-center justify-center rounded-full border-2 border-[#2C2C2E] bg-[#3A3A3C] text-[12px]">+5</span>
            </div>
          </div>
          <div className="rounded-[18px] bg-[#2C2C2E] p-5">
            <div className="text-[14px] text-[#A1A1A6]">{t.room.payments}</div>
            <div className="mt-2.5 text-[17px]">{t.room.held}</div>
            <div className="mt-3 h-1.5 rounded-[3px] bg-[#3A3A3C]"><div className="fill h-full w-[40%] rounded-[3px] bg-[linear-gradient(90deg,#9B7FD4,#C4B0FF)]" /></div>
            <div className="mt-2 text-[13px] text-[#A1A1A6]">{t.room.released}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Icons: shield, cycle, clock, star (couples); the pros side uses its own four.
const ICONS = {
  shield: 'M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6l8-3z',
  cycle: 'M4 12a8 8 0 0114-5.3M20 12a8 8 0 01-14 5.3M18 3v4h-4M6 21v-4h4',
  clock: 'M12 7v5l3 2M12 21a9 9 0 110-18 9 9 0 010 18z',
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z',
  chat: 'M4 5h16v11H9l-5 4V5z',
  card: 'M3 6h18v12H3zM3 10h18',
  scale: 'M12 4v16M5 8h14M5 8l-3 6h6l-3-6zM19 8l-3 6h6l-3-6z',
};
export type TrustIcon = keyof typeof ICONS;

export function Trust({ title, items, icons }: { title: string; items: { title: string; body: string }[]; icons: TrustIcon[] }) {
  return (
    <section className="mx-auto max-w-[1180px] px-6 pb-16 pt-[120px]">
      <h2 className="reveal mb-12 text-[34px] font-medium tracking-[-0.03em] sm:text-[40px] md:text-[56px]">{title}</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((p, i) => (
          <div key={p.title} className="reveal-step lift tilt spot min-w-0 rounded-3xl bg-card p-8" style={{ '--i': i } as React.CSSProperties}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[icons[i]]} /></svg>
            <h3 className="mb-2 mt-7 text-[21px] font-medium">{p.title}</h3>
            <p className="m-0 text-[16px] leading-normal text-muted">{p.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
