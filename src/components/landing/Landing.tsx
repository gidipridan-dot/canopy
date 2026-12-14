import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { RoleRotator } from '@/components/RoleRotator';
import { CountUp } from '@/components/CountUp';
import { WaitlistForm } from '@/components/WaitlistForm';
import { CATEGORIES, CATEGORY_GROUPS } from '@/lib/categories';
import { CATEGORY_NAMES_HE } from '@/lib/categoryNamesHe';
import { ROLE_ICONS } from '@/lib/roleIcons';
import { DICTS, type Brief, type Locale } from '@/lib/i18n';
import { shortName, toSegments } from '@/lib/sentence';
import { Photo } from './Photo';
import { photoUrl } from './photoUrl';
import { SidesTabs } from './SidesTabs';
import { WeddingCarousel } from './WeddingCarousel';
import { ToolkitTabs } from './ToolkitTabs';
import { Availability } from './Availability';
import { Showcase } from './Showcase';
import { Quotes } from './Quotes';

// Sample quotes show on preview links only, never on the live site, until Gidi has real ones.
const SHOW_SAMPLE_QUOTES = process.env.VERCEL_ENV !== 'production';
import { HeroDepth } from './HeroDepth';
import { Interactions } from './Interactions';
import { NavShell } from './NavShell';

// Where each floating brief sits in the hero. Logical start/end, so Hebrew mirrors them.
// d = depth: 1 is close to the viewer (sharp, moves most), lower is further back (softer, moves less).
const BRIEF_SPOTS = [
  { pos: 'start-[7%] top-[40px]', width: 'w-[300px]', d: 0.45, blur: '2.5px', dur: '26s', delay: '-4s', enter: '0.9s' },
  { pos: 'end-[4%] top-[150px]', width: 'w-[270px]', d: 0.3, blur: '3px', dur: '31s', delay: '-11s', enter: '1.2s' },
  { pos: 'start-[20%] bottom-[110px]', width: 'w-[330px]', d: 1, blur: '1px', dur: '24s', delay: '-2s', enter: '0.6s' },
  { pos: 'end-[12%] bottom-[60px]', width: 'w-[320px]', d: 0.8, blur: '1.5px', dur: '28s', delay: '-8s', enter: '0.75s' },
  { pos: 'end-[36%] bottom-[4px]', width: 'w-[290px]', d: 0.6, blur: '2px', dur: '34s', delay: '-15s', enter: '1.05s' },
];

// Where each crew photo keeps its focus when the card crops it (default: faces near the top).
const PHOTO_FOCUS: Record<string, string> = { 'alice-david': '50% 88%' };

// Marquee speed in pixels per second: slow enough to read every name as it passes.
const MARQUEE_PX_PER_S = 18;
// A loop's length is estimated from the text, so every row drifts at the same calm pace however long it is.
const loopSeconds = (words: string[], pxPerChar: number, gap: number) =>
  `${Math.round(words.reduce((n, w) => n + w.length * pxPerChar + gap, 0) / MARQUEE_PX_PER_S)}s`;

// Order of the category rows: the roles couples hire most come first (Gidi's call, from experience).
// Roles not listed keep their order from categories.ts, after these.
const POPULAR = [
  'photographer', 'videographer-filmmaker', 'dj', 'venue-manager', 'caterer', 'event-producer-production-manager',
  'wedding-planner', 'florist', 'event-designer-set-designer', 'makeup-artist', 'hair-stylist', 'bridal-gown-designer',
  'grooms-suit-tailor', 'officiant', 'bar-service-mixologist', 'live-band', 'singer', 'wedding-cake-pastry-chef',
  'chuppah-designer', 'day-of-coordinator', 'lighting-designer', 'sound-engineer-av-technician', 'drone-operator',
  'social-media-content-creator', 'photo-booth', 'ceremony-musicians', 'mc-host', 'jeweler', 'invitation-stationery-designer',
  'kashrut-supervisor', 'dessert-table', 'coffee-cart-barista', 'waitstaff', 'furniture-and-equipment-rentals',
  'special-effects', 'party-hype-team-dance-leaders',
];
const popularity = (slug: string) => {
  const k = POPULAR.indexOf(slug);
  return k === -1 ? POPULAR.length + CATEGORIES.findIndex((c) => c.slug === slug) : k;
};

// Category tiles: a soft gradient with the role's own line icon (src/lib/roleIcons.ts).
// A photo at public/photos/cat-<role slug>.jpg replaces the icon for that role.
const TILE_GRADIENTS = [
  ['#EDE4FF', '#D9C6FF'], ['#F6E7DF', '#EBCFC2'], ['#E4EEE0', '#CFDFC8'], ['#F3EAD6', '#E6D2AA'],
  ['#E3E9F2', '#C9D5E6'], ['#F4E1E6', '#E7C3CD'], ['#ECE7E1', '#D9D0C6'],
];


const TRUST_ICONS = [
  'M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6l8-3z',
  'M4 12a8 8 0 0114-5.3M20 12a8 8 0 01-14 5.3M18 3v4h-4M6 21v-4h4',
  'M12 7v5l3 2M12 21a9 9 0 110-18 9 9 0 010 18z',
  'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z',
];

// The run-sheet row that is happening "now" in the event-room preview.
const NOW_ROW = 2;

const CREW = [
  { i: 'NB', bg: '#F4D9C6', fg: '#6B3F22' },
  { i: 'LK', bg: '#D7E3D2', fg: '#2F4A28' },
  { i: 'AR', bg: '#E3DBF5', fg: '#45366E' },
];

function BriefCard({ b }: { b: Brief }) {
  return (
    <div className="lift tilt spot rounded-[18px] bg-card px-6 py-5 text-start shadow-[0_6px_24px_rgb(0_0_0/0.06)]">
      <div className="flex items-center gap-2.5 text-[15px]">
        <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold" style={{ background: b.tint, color: b.ink }}>{b.initials}</span>
        <span>{b.who}{b.meta && <span className="text-muted"> · {b.meta}</span>}</span>
      </div>
      <p className="mt-3 text-[16px] leading-snug">
        {toSegments(b.parts).map((s, i) => <span key={i} className={s.muted ? 'text-muted' : ''}>{s.text}</span>)}
      </p>
    </div>
  );
}

// Nova-style link hover: the word rolls up and out through a soft blur while a copy rolls in from below.
const Roll = ({ children }: { children: string }) => (
  <span className="roll">
    <span>{children}</span>
    <span aria-hidden="true">{children}</span>
  </span>
);

const Arrow = ({ size = 22 }: { size?: number }) => (
  <svg className="arw rtl:-scale-x-100" width={size} height={(size * 14) / 22} viewBox="0 0 22 14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M1 7h18M14 2l5 5-5 5" /></svg>
);

export function Landing({ locale }: { locale: Locale }) {
  const t = DICTS[locale];
  const rtl = locale === 'he';
  const name = (slug: string, en: string) => (rtl ? CATEGORY_NAMES_HE[slug] ?? en : shortName(en));
  // Most-hired roles first, dealt alternately so both rows open with them.
  const ranked = [...CATEGORIES].sort((a, b) => popularity(a.slug) - popularity(b.slug));
  const rows = [ranked.filter((_, k) => k % 2 === 0), ranked.filter((_, k) => k % 2 === 1)];

  return (
    <div className="overflow-x-clip">
      {/* Sticky frosted nav */}
      <Interactions />
      <NavShell>
          <Link href={rtl ? '/he' : '/'} aria-label="Canopy" dir="ltr"><Logo /></Link>
          <div className="flex items-center gap-5 text-[16px] md:gap-8 md:text-[17px]">
            <a className="nl hidden md:inline-block" href="#how"><Roll>{t.nav.how}</Roll></a>
            <a className="nl hidden md:inline-block" href="#join"><Roll>{t.nav.pros}</Roll></a>
            <Link className="nl" href={rtl ? '/' : '/he'} hrefLang={rtl ? 'en' : 'he'} lang={rtl ? 'en' : 'he'} aria-label={t.nav.otherLabel}><Roll>{t.nav.other}</Roll></Link>
            <a className="press glow shine magnet rounded-full bg-ink px-5 py-3 font-medium text-white md:px-7 md:py-3.5" href="#join">
              <span className="md:hidden">{t.nav.joinShort}</span><span className="hidden md:inline">{t.nav.join}</span>
            </a>
          </div>
      </NavShell>

      {/* Hero */}
      <HeroDepth className="relative flex min-h-[640px] flex-col items-center justify-center px-6 py-24 text-center md:h-[900px] md:py-0">
        <div className="depth absolute start-0 top-[300px] hidden lg:block" style={{ '--d': 0.7 } as React.CSSProperties}>
          <div className="anim-enter" style={{ animationDelay: '0.45s' }}>
            <Photo src={photoUrl('hero-left.jpg')} color="#D9D4CC" label={t.hero.photo} className="h-[520px] w-[260px] rounded-e-[20px]" />
          </div>
        </div>
        <div className="depth absolute end-0 top-[420px] hidden lg:block" style={{ '--d': 0.55 } as React.CSSProperties}>
          <div className="anim-enter" style={{ animationDelay: '0.7s' }}>
            <Photo src={photoUrl('hero-right.jpg')} color="#CFD6DD" label={t.hero.photo} className="h-[480px] w-[220px] rounded-s-[20px]" />
          </div>
        </div>
        {t.briefs.map((b, i) => {
          const s = BRIEF_SPOTS[i];
          return (
            <div key={b.who} className={`depth absolute z-10 hidden xl:block ${s.pos}`} style={{ '--d': s.d } as React.CSSProperties}>
              <div className="anim-enter" style={{ animationDelay: s.enter }}>
                <div className={`anim-drift ${s.width}`} style={{ '--blur': s.blur, animationDuration: s.dur, animationDelay: s.delay } as React.CSSProperties}>
                  <BriefCard b={b} />
                </div>
              </div>
            </div>
          );
        })}
        <div className="depth relative z-20 flex flex-col items-center" style={{ '--d': -0.12 } as React.CSSProperties}>
          <h1 className="anim-rise m-0 max-w-[900px] text-[36px] font-medium leading-[1.04] tracking-[-0.035em] sm:text-[48px] md:text-[76px]">{t.hero.title}</h1>
          <div className="anim-rise cta mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap text-[22px] md:text-[26px]" style={{ animationDelay: '0.25s' }}>
            <span className="text-muted">{t.hero.before}</span>
            <RoleRotator roles={t.hero.roles} />
            {/* On a phone the line stacks, so a long role never pushes words off screen */}
            <span className="inline-flex items-center gap-4">
              <span className="text-muted">{t.hero.after}</span>
              <a href="#join" aria-label={t.hero.arrow} className="inline-flex">
                <svg className="arw rtl:-scale-x-100" width="40" height="24" viewBox="0 0 40 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M2 12h34M26 3l10 9-10 9" /></svg>
              </a>
            </span>
          </div>
        </div>
      </HeroDepth>

      {/* Count-up stats + cities */}
      <section className="reveal mx-auto max-w-[1180px] px-6 pb-10 pt-24 text-center md:pt-40">
        <h2 className="mx-auto max-w-[980px] text-[34px] font-medium sm:text-[40px] leading-[1.04] tracking-[-0.035em] md:text-[72px]">
          {t.stats.before}{rtl ? '' : ' '}<span className="text-[#9B7FD4]"><CountUp to={CATEGORIES.length} /></span> {t.stats.after}
        </h2>
        <div className="mx-auto mt-10 grid max-w-[420px] grid-cols-3 gap-2.5 sm:flex sm:max-w-none sm:flex-wrap sm:justify-center sm:gap-3">
          {[
            { v: <CountUp to={CATEGORY_GROUPS.length} />, l: t.stats.categories },
            { v: <CountUp to={48} suffix={rtl ? '' : 'h'} />, l: t.stats.paid, suffix: rtl ? ' שעות' : '' },
            { v: '1', l: t.stats.room },
          ].map((s) => (
            <div key={s.l} className="min-w-0 rounded-2xl bg-card px-3 py-4 sm:min-w-[120px] sm:px-7">
              <div className="text-[26px] font-medium">{s.v}{s.suffix}</div>
              <div className="mt-0.5 text-[13px] text-muted">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      <Showcase s={t.showcase} />

      {/* Category rows, opposite directions, slow drift, pause on hover */}
      <section className="py-20" aria-label={t.stats.categoriesLabel}>
        <div className="marquee-mask flex flex-col gap-6" dir="ltr">
          {rows.map((row, r) => (
            <div key={r} className={`marquee ${r ? 'reverse' : ''}`} style={{ animationDuration: loopSeconds(row.map((c) => name(c.slug, c.name)), 15, 116) }}>
              {[...row, ...row].map((c, i) => (
                <span key={i} aria-hidden={i >= row.length} className="cat flex items-center gap-4 whitespace-nowrap pe-12">
                  {(() => {
                    const photo = photoUrl(`cat-${c.slug}.jpg`);
                    if (photo) return <span className="cat-tile size-[60px] shrink-0 rounded-[14px] bg-cover bg-center" style={{ backgroundImage: `url(${photo})` }} />;
                    const [g1, g2] = TILE_GRADIENTS[(i + r * 3) % TILE_GRADIENTS.length];
                    return (
                      <span className="cat-tile flex size-[60px] shrink-0 items-center justify-center rounded-[16px] text-ink/75 shadow-[inset_0_1px_0_rgb(255_255_255/0.7),0_6px_16px_rgb(0_0_0/0.05)]" style={{ background: `linear-gradient(145deg, ${g1}, ${g2})` }}>
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ROLE_ICONS[c.slug] ?? '' }} />
                      </span>
                    );
                  })()}
                  <span dir="auto" className="text-[28px] tracking-[-0.02em]">{name(c.slug, c.name)}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Every side of the day */}
      <section id="how" className="mx-auto max-w-[1180px] scroll-mt-28 px-6 pb-10 pt-20 md:pt-[120px]">
        <p className="reveal m-0 text-[17px] text-muted">{t.sides.eyebrow}</p>
        <h2 className="reveal mb-10 mt-3 text-[34px] font-medium sm:text-[40px] leading-[1.05] tracking-[-0.03em] md:text-[56px]">{t.sides.title}</h2>
        <SidesTabs tabs={t.sides.tabs} />
      </section>

      {/* Three steps */}
      <section className="mx-auto max-w-[1180px] px-6 py-20">
        <div className="grid gap-6 lg:grid-cols-3">
          {t.steps.map((s, i) => (
            <div key={s.n} className="reveal-step lift tilt spot min-w-0 rounded-[28px] bg-card p-8 md:p-10 lg:p-8 xl:p-10" style={{ '--i': i } as React.CSSProperties}>
              <div className="text-[15px] text-muted">{s.n}</div>
              <h3 className="mb-3 mt-[60px] text-[26px] md:text-[30px] lg:text-[24px] xl:text-[30px] font-medium tracking-[-0.02em]">{s.title}</h3>
              <p className="m-0 text-[17px] leading-normal text-muted">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3D wedding carousel with crew credits */}
      <section className="overflow-hidden px-6 pb-10 pt-[120px]">
        <div className="reveal mx-auto max-w-[1180px] text-center">
          <p className="m-0 text-[17px] text-muted">{t.weddings.eyebrow}</p>
          <h2 className="mt-3 text-[34px] font-medium sm:text-[40px] leading-[1.05] tracking-[-0.03em] md:text-[56px]">{t.weddings.title}</h2>
        </div>
        <WeddingCarousel items={t.weddings.items} photos={t.weddings.items.map((_, i) => photoUrl(`wedding-${i + 1}.jpg`))} rtl={rtl} prevLabel={t.weddings.prev} nextLabel={t.weddings.next} photoLabel={t.hero.photo} />
      </section>

      {/* Featured pro: a real member of the crew, in their own words */}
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

      {/* Pick a date, see who is free: no more "is the date open?" messages */}
      <section id="availability" className="mx-auto max-w-[1180px] scroll-mt-28 px-6 pb-10 pt-[100px]">
        <Availability a={t.available} rtl={rtl} />
      </section>

      {/* Features: a do-it-all app, for couples and for pros */}
      <section className="mx-auto max-w-[1180px] px-6 pb-[120px] pt-[100px]">
        <ToolkitTabs t={t.toolkit} />
      </section>

      {/* Event room preview (night section) */}
      <section className="bg-night px-6 py-[140px] text-center text-[#F5F5F7]">
        <p className="reveal m-0 text-[19px] text-[#A1A1A6]">{t.room.eyebrow}</p>
        <h2 className="reveal mx-auto mb-16 mt-3.5 max-w-[900px] text-[34px] font-medium sm:text-[40px] leading-[1.04] tracking-[-0.035em] md:text-[64px]">{t.room.title}</h2>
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
                {CREW.map((c, i) => (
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

      {/* Safety promises */}
      <section className="mx-auto max-w-[1180px] px-6 pb-16 pt-[120px]">
        <h2 className="reveal mb-12 text-[34px] font-medium sm:text-[40px] tracking-[-0.03em] md:text-[56px]">{t.trust.title}</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.trust.items.map((p, i) => (
            <div key={p.title} className="reveal-step lift tilt spot min-w-0 rounded-3xl bg-card p-8" style={{ '--i': i } as React.CSSProperties}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d={TRUST_ICONS[i]} /></svg>
              <h3 className="mb-2 mt-7 text-[21px] font-medium">{p.title}</h3>
              <p className="m-0 text-[16px] leading-normal text-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {SHOW_SAMPLE_QUOTES && <Quotes q={t.quotes} />}

      {/* Waitlist */}
      <section id="join" className="mx-auto max-w-[1180px] scroll-mt-28 px-6 pb-28 pt-16">
        <div className="reveal spot rounded-[36px] bg-card px-6 py-20 text-center md:px-12">
          <p className="text-[17px] text-muted">{t.join.eyebrow}</p>
          <h2 className="mb-5 mt-3.5 text-[36px] sm:text-[44px] font-medium tracking-[-0.035em] md:text-[64px]">{t.join.title}</h2>
          <p className="mx-auto mb-10 max-w-[560px] text-[19px] leading-relaxed text-muted">{t.join.body}</p>
          <WaitlistForm locale={locale} t={t.join.form} />
        </div>
      </section>

      {/* Closing full-width photo that slowly zooms out as it scrolls past */}
      <section className="relative flex h-[560px] items-end overflow-hidden md:h-[720px]">
        <Photo src={photoUrl('closing.jpg')} color="#3A3632" label={t.closing.photo} className="zoom absolute inset-0" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0/0)_30%,rgb(0_0_0/0.35)_60%,rgb(0_0_0/0.72)_100%)]" />
        <div className="reveal-end relative mx-auto flex w-full max-w-[1180px] flex-wrap items-end justify-between gap-6 px-6 pb-20 text-white">
          <h2 className="m-0 max-w-[700px] text-[34px] font-medium sm:text-[40px] leading-[1.04] tracking-[-0.035em] [text-shadow:0_2px_24px_rgb(0_0_0/0.35)] md:text-[64px]">{t.closing.title}</h2>
          <a href="#join" className="press glow shine magnet cta inline-flex items-center gap-3 rounded-full bg-white px-[30px] py-[18px] text-[18px] font-medium text-ink">
            {t.closing.cta} <Arrow />
          </a>
        </div>
      </section>

      <footer className="mx-auto flex max-w-[1180px] flex-wrap justify-between gap-4 border-t border-black/[0.08] px-6 pb-12 pt-8 text-[15px] text-muted">
        <span className="text-ink" dir="ltr"><Logo /></span>
        <span>{t.footer.launching}</span>
        <a className="nl" href="mailto:hi@itscanopy.com" dir="ltr"><Roll>hi@itscanopy.com</Roll></a>
      </footer>
    </div>
  );
}
