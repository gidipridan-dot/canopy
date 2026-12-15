import Link from 'next/link';
import { RoleRotator } from '@/components/RoleRotator';
import { DICTS, type Locale } from '@/lib/i18n';
import { Photo } from './Photo';
import { photoUrl } from './photoUrl';
import { WeddingCarousel } from './WeddingCarousel';
import { ToolkitTabs } from './ToolkitTabs';
import { Availability } from './Availability';
import { Quotes } from './Quotes';
import { HeroDepth } from './HeroDepth';
import { Interactions } from './Interactions';
import { Arrow, BRIEF_SPOTS, BriefCard, Bridge, CategoryRows, Footer, JoinSection, Roll, SiteNav, audienceHref } from './shared';
import { Crew, EventRoom, Stats, Steps, Trust } from './sections';

// Sample quotes show on preview links only, never on the live site, until Gidi has real ones.
const SHOW_SAMPLE_QUOTES = process.env.VERCEL_ENV !== 'production';
// Which sample quotes belong to which side (indexes into quotes.items).
const COUPLE_QUOTES = [0, 3];

// The couples' front door (/ and /he): find and book a whole wedding team.
// The pros' side lives at /pros (ProsLanding.tsx). Both share the nav switch between them.
export function Landing({ locale }: { locale: Locale }) {
  const t = DICTS[locale];
  const rtl = locale === 'he';

  return (
    <div className="overflow-x-clip">
      <Interactions />
      <SiteNav locale={locale} audience="couples" />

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
        {t.heroCards.map((b, i) => {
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
          {/* The quiet door to the other side, like Airbnb's "Become a host" */}
          <Link href={audienceHref(locale, 'pros')} className="anim-rise nl cta mt-12 inline-flex items-center gap-2 text-[16px]" style={{ animationDelay: '0.45s' }}>
            <Roll>{t.hero.proLink}</Roll> <Arrow size={16} />
          </Link>
        </div>
      </HeroDepth>

      {/* Pick a date, see who is free: the couples' first reason to come */}
      <section id="availability" className="mx-auto max-w-[1180px] scroll-mt-28 px-6 pb-10 pt-[100px] md:pt-[140px]">
        <Availability a={t.available} rtl={rtl} />
      </section>

      <Stats locale={locale} withPayout={false} />
      <CategoryRows locale={locale} />

      <Steps steps={t.steps} id="how" />

      {/* 3D wedding carousel with crew credits */}
      <section className="overflow-hidden px-6 pb-10 pt-[120px]">
        <div className="reveal mx-auto max-w-[1180px] text-center">
          <p className="m-0 text-[17px] text-muted">{t.weddings.eyebrow}</p>
          <h2 className="mt-3 text-[34px] font-medium sm:text-[40px] leading-[1.05] tracking-[-0.03em] md:text-[56px]">{t.weddings.title}</h2>
        </div>
        <WeddingCarousel items={t.weddings.items} photos={t.weddings.items.map((_, i) => photoUrl(`wedding-${i + 1}.jpg`))} rtl={rtl} prevLabel={t.weddings.prev} nextLabel={t.weddings.next} photoLabel={t.hero.photo} />
      </section>

      <Crew locale={locale} />

      {/* Features: the couples' three */}
      <section className="mx-auto max-w-[1180px] px-6 pb-[120px] pt-[100px]">
        <ToolkitTabs t={t.toolkit} side="couples" />
      </section>

      <EventRoom locale={locale} />

      <Trust title={t.trust.title} items={t.trust.items} icons={['shield', 'cycle', 'star', 'chat']} />

      {SHOW_SAMPLE_QUOTES && <Quotes q={{ ...t.quotes, items: COUPLE_QUOTES.map((i) => t.quotes.items[i]) }} />}

      <JoinSection locale={locale} copy={t.join} kinds={['couple']} />

      <Bridge locale={locale} to="pros" copy={t.toPros} />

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

      <Footer locale={locale} />
    </div>
  );
}
