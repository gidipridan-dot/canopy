import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { CATEGORIES } from '@/lib/categories';
import { CATEGORY_NAMES_HE } from '@/lib/categoryNamesHe';
import { ROLE_ICONS } from '@/lib/roleIcons';
import { DICTS, homeOf, type Brief, type Locale } from '@/lib/i18n';
import { shortName, toSegments } from '@/lib/sentence';
import { WaitlistForm } from '@/components/WaitlistForm';
import type { Kind } from '@/lib/thankYouEmail';
import { photoUrl } from './photoUrl';
import { NavShell } from './NavShell';

// Canopy has two front doors, like Airbnb's "find a stay" and "become a host":
//   couples  → /      and /he       (find and book a team)
//   pros     → /pros  and /he/pros  (get booked, run the event, get paid)
export type Audience = 'couples' | 'pros';

export const audienceHref = (locale: Locale, a: Audience) => {
  const home = homeOf(locale);
  return a === 'couples' ? home : `${home === '/' ? '' : home}/pros`;
};

// Nova-style link hover: the word rolls up and out through a soft blur while a copy rolls in from below.
export const Roll = ({ children }: { children: string }) => (
  <span className="roll">
    <span>{children}</span>
    <span aria-hidden="true">{children}</span>
  </span>
);

export const Arrow = ({ size = 22 }: { size?: number }) => (
  <svg className="arw rtl:-scale-x-100" width={size} height={(size * 14) / 22} viewBox="0 0 22 14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M1 7h18M14 2l5 5-5 5" /></svg>
);

// Where each floating brief sits in the hero. Logical start/end, so Hebrew mirrors them.
// d = depth: 1 is close to the viewer (sharp, moves most), lower is further back (softer, moves less).
export const BRIEF_SPOTS = [
  { pos: 'start-[7%] top-[40px]', width: 'w-[300px]', d: 0.45, blur: '2.5px', dur: '26s', delay: '-4s', enter: '0.9s' },
  { pos: 'end-[4%] top-[150px]', width: 'w-[270px]', d: 0.3, blur: '3px', dur: '31s', delay: '-11s', enter: '1.2s' },
  { pos: 'start-[20%] bottom-[110px]', width: 'w-[330px]', d: 1, blur: '1px', dur: '24s', delay: '-2s', enter: '0.6s' },
  { pos: 'end-[12%] bottom-[60px]', width: 'w-[320px]', d: 0.8, blur: '1.5px', dur: '28s', delay: '-8s', enter: '0.75s' },
  { pos: 'end-[36%] bottom-[4px]', width: 'w-[290px]', d: 0.6, blur: '2px', dur: '34s', delay: '-15s', enter: '1.05s' },
];

// A sentence card: facts in dark ink, connecting words in grey. Light on the couples side, dark on the pros side.
export function BriefCard({ b, dark = false }: { b: Brief; dark?: boolean }) {
  return (
    <div className={`lift tilt spot rounded-[18px] px-6 py-5 text-start ${dark ? 'spot-dark bg-night-2 text-[#F5F5F7] shadow-[0_10px_40px_rgb(0_0_0/0.5)]' : 'bg-card shadow-[0_6px_24px_rgb(0_0_0/0.06)]'}`}>
      <div className="flex items-center gap-2.5 text-[15px]">
        <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold" style={{ background: b.tint, color: b.ink }}>{b.initials}</span>
        <span>{b.who}{b.meta && <span className={dark ? 'text-[#A1A1A6]' : 'text-muted'}> · {b.meta}</span>}</span>
      </div>
      <p className="mt-3 text-[16px] leading-snug">
        {toSegments(b.parts).map((s, i) => <span key={i} className={s.muted ? (dark ? 'text-[#A1A1A6]' : 'text-muted') : ''}>{s.text}</span>)}
      </p>
    </div>
  );
}

// The two-door switch: "Getting married | For pros". The current side sits on the raised pill.
function AudienceSwitch({ locale, audience, night, className = '' }: { locale: Locale; audience: Audience; night: boolean; className?: string }) {
  const t = DICTS[locale].audience;
  return (
    <nav aria-label={t.label} className={`gap-1 rounded-full p-1 ${night ? 'bg-white/[0.08]' : 'bg-black/[0.05]'} ${className}`}>
      {(['couples', 'pros'] as const).map((a) => {
        const on = a === audience;
        return (
          <Link
            key={a} href={audienceHref(locale, a)} aria-current={on ? 'page' : undefined}
            className={`press whitespace-nowrap rounded-full px-4 py-2 text-[15px] transition-colors duration-500 ${on
              ? (night ? 'bg-white text-ink shadow-[0_6px_18px_rgb(0_0_0/0.35)]' : 'bg-white text-ink shadow-[0_1px_2px_rgb(0_0_0/0.06),0_6px_18px_rgb(0_0_0/0.08)]')
              : (night ? 'text-[#A1A1A6] hover:text-white' : 'text-muted hover:text-ink')}`}
          >
            {t[a]}
          </Link>
        );
      })}
    </nav>
  );
}

export function SiteNav({ locale, audience }: { locale: Locale; audience: Audience }) {
  const t = DICTS[locale];
  const rtl = locale === 'he';
  const night = audience === 'pros';
  const other: Locale = rtl ? 'en' : 'he';
  const join = audience === 'pros' ? t.pro.nav : t.nav;
  return (
    <>
      <NavShell tone={night ? 'night' : 'light'}>
        <Link href={audienceHref(locale, audience)} aria-label="Canopy" dir="ltr" className="flex items-center gap-2">
          <Logo />
          {night && <span className="hidden rounded-full border border-white/20 px-2 py-0.5 text-[12px] text-[#C9B4FF] sm:inline">{t.pro.badge}</span>}
        </Link>
        <AudienceSwitch locale={locale} audience={audience} night={night} className="hidden md:inline-flex" />
        <div className="flex items-center gap-5 text-[16px] md:gap-7 md:text-[17px]">
          <a className="nl hidden lg:inline-block" href="#how"><Roll>{t.nav.how}</Roll></a>
          <Link className="nl" href={audienceHref(other, audience)} hrefLang={other} lang={other} aria-label={t.nav.otherLabel}><Roll>{t.nav.other}</Roll></Link>
          <a className={`press glow shine magnet rounded-full px-5 py-3 font-medium md:px-7 md:py-3.5 ${night ? 'bg-white text-ink' : 'bg-ink text-white'}`} href="#join">
            <span className="md:hidden">{join.joinShort}</span><span className="hidden md:inline">{join.join}</span>
          </a>
        </div>
      </NavShell>
      {/* On phones the switch gets its own row under the nav, so both doors are always visible. */}
      <div className={`flex justify-center px-4 pt-3 md:hidden ${night ? 'bg-night' : ''}`}>
        <AudienceSwitch locale={locale} audience={audience} night={night} className="inline-flex" />
      </div>
    </>
  );
}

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

// Marquee speed in pixels per second: slow enough to read every name as it passes.
const MARQUEE_PX_PER_S = 18;
const loopSeconds = (words: string[], pxPerChar: number, gap: number) =>
  `${Math.round(words.reduce((n, w) => n + w.length * pxPerChar + gap, 0) / MARQUEE_PX_PER_S)}s`;

// Two rows of roles drifting in opposite directions, pausing on hover.
export function CategoryRows({ locale }: { locale: Locale }) {
  const rtl = locale === 'he';
  const name = (slug: string, en: string) => (rtl ? CATEGORY_NAMES_HE[slug] ?? en : shortName(en));
  const ranked = [...CATEGORIES].sort((a, b) => popularity(a.slug) - popularity(b.slug));
  const rows = [ranked.filter((_, k) => k % 2 === 0), ranked.filter((_, k) => k % 2 === 1)];
  return (
    <section className="py-20" aria-label={DICTS[locale].stats.categoriesLabel}>
      <div className="marquee-mask flex flex-col gap-6" dir="ltr">
        {rows.map((row, r) => (
          <div key={r} className={`marquee ${r ? 'reverse' : ''}`} style={{ animationDuration: loopSeconds(row.map((c) => name(c.slug, c.name)), 15, 116) }}>
            {[...row, ...row].map((c, i) => {
              const photo = photoUrl(`cat-${c.slug}.jpg`);
              const [g1, g2] = TILE_GRADIENTS[(i + r * 3) % TILE_GRADIENTS.length];
              return (
                <span key={i} aria-hidden={i >= row.length} className="cat flex items-center gap-4 whitespace-nowrap pe-12">
                  {photo
                    ? <span className="cat-tile size-[60px] shrink-0 rounded-[14px] bg-cover bg-center" style={{ backgroundImage: `url(${photo})` }} />
                    : (
                      <span className="cat-tile flex size-[60px] shrink-0 items-center justify-center rounded-[16px] text-ink/75 shadow-[inset_0_1px_0_rgb(255_255_255/0.7),0_6px_16px_rgb(0_0_0/0.05)]" style={{ background: `linear-gradient(145deg, ${g1}, ${g2})` }}>
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ROLE_ICONS[c.slug] ?? '' }} />
                      </span>
                    )}
                  <span dir="auto" className="text-[28px] tracking-[-0.02em]">{name(c.slug, c.name)}</span>
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}

type JoinCopy = { eyebrow: string; title: string; body: string };

// The waitlist card. Each side has its own: couples sign up as a couple,
// pros choose between creative or crew, producer and venue.
export function JoinSection({ locale, copy, kinds, submit, night = false }: { locale: Locale; copy: JoinCopy; kinds: Kind[]; submit?: string; night?: boolean }) {
  const t = DICTS[locale];
  return (
    <section id="join" className="mx-auto max-w-[1180px] scroll-mt-28 px-6 pb-28 pt-16">
      <div className={`reveal spot rounded-[36px] px-6 py-20 text-center md:px-12 ${night ? 'spot-dark bg-night text-[#F5F5F7]' : 'bg-card'}`}>
        <p className={`text-[17px] ${night ? 'text-[#A1A1A6]' : 'text-muted'}`}>{copy.eyebrow}</p>
        <h2 className="mb-5 mt-3.5 text-[36px] font-medium tracking-[-0.035em] sm:text-[44px] md:text-[64px]">{copy.title}</h2>
        <p className={`mx-auto mb-10 max-w-[560px] text-[19px] leading-relaxed ${night ? 'text-[#A1A1A6]' : 'text-muted'}`}>{copy.body}</p>
        <WaitlistForm locale={locale} t={t.join.form} kinds={kinds} submit={submit} night={night} />
      </div>
    </section>
  );
}

type BridgeCopy = { eyebrow: string; title: string; body: string; cta: string };

// The door to the other side, near the end of each page ("Become a host" / "Find a stay").
export function Bridge({ locale, to, copy }: { locale: Locale; to: Audience; copy: BridgeCopy }) {
  const night = to === 'pros';
  return (
    <section className="mx-auto max-w-[1180px] px-6 pb-16">
      <Link
        href={audienceHref(locale, to)}
        className={`reveal lift spot cta group flex flex-col gap-8 rounded-[36px] p-8 md:flex-row md:items-end md:justify-between md:p-14 ${night ? 'spot-dark bg-night text-[#F5F5F7]' : 'bg-[linear-gradient(160deg,#E9E2F7,#F6E7DF)] text-ink'}`}
      >
        <div className="max-w-[640px]">
          <p className={`m-0 text-[17px] ${night ? 'text-[#C9B4FF]' : 'text-[#6B5A8E]'}`}>{copy.eyebrow}</p>
          <h2 className="mb-4 mt-3 text-[32px] font-medium leading-[1.05] tracking-[-0.03em] sm:text-[40px] md:text-[52px]">{copy.title}</h2>
          <p className={`m-0 text-[18px] leading-relaxed ${night ? 'text-[#A1A1A6]' : 'text-muted'}`}>{copy.body}</p>
        </div>
        <span className={`inline-flex shrink-0 items-center gap-3 self-start rounded-full px-7 py-4 text-[17px] font-medium md:self-auto ${night ? 'bg-white text-ink' : 'bg-ink text-white'}`}>
          {copy.cta} <Arrow />
        </span>
      </Link>
    </section>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  const t = DICTS[locale];
  return (
    <footer className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-4 border-t border-black/[0.08] px-6 pb-12 pt-8 text-[15px] text-muted">
      <span className="text-ink" dir="ltr"><Logo /></span>
      <span className="flex gap-5">
        <Link className="nl" href={audienceHref(locale, 'couples')}><Roll>{t.audience.couples}</Roll></Link>
        <Link className="nl" href={audienceHref(locale, 'pros')}><Roll>{t.audience.pros}</Roll></Link>
      </span>
      <span>{t.footer.launching}</span>
      <a className="nl" href="mailto:hi@itscanopy.com" dir="ltr"><Roll>hi@itscanopy.com</Roll></a>
    </footer>
  );
}
