import { DICTS, type Locale } from '@/lib/i18n';
import { ToolkitTabs } from './ToolkitTabs';
import { Showcase } from './Showcase';
import { SidesTabs } from './SidesTabs';
import { Quotes } from './Quotes';
import { HeroDepth } from './HeroDepth';
import { Interactions } from './Interactions';
import { Arrow, BRIEF_SPOTS, BriefCard, Bridge, CategoryRows, Footer, JoinSection, SiteNav } from './shared';
import { Crew, EventRoom, Stats, Steps, Trust } from './sections';

// Sample quotes show on preview links only, never on the live site, until Gidi has real ones.
const SHOW_SAMPLE_QUOTES = process.env.VERCEL_ENV !== 'production';
// The pros' sample quotes (indexes into quotes.items): photographer, producer, DJ, venue.
const PRO_QUOTES = [1, 2, 4, 5];
// The "who it's for" tabs on this side: creatives first, then producers and venues (indexes into sides.tabs).
const PRO_SIDES = [3, 1, 2];

// The pros' front door (/pros and /he/pros), after Airbnb's "become a host" and Uber's "drive":
// its own promise (get booked, get paid), its own night look, its own steps and its own waitlist.
export function ProsLanding({ locale }: { locale: Locale }) {
  const t = DICTS[locale];
  const p = t.pro;

  return (
    <div className="relative isolate overflow-x-clip">
      {/* Night behind the nav, so the top of the page is one dark piece with the hero */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[240px] bg-night" />
      <Interactions />
      <SiteNav locale={locale} audience="pros" />

      {/* Hero, in night: jobs from couples and producers float around the promise */}
      <HeroDepth className="relative -mt-px flex min-h-[680px] flex-col items-center justify-center overflow-hidden bg-night px-6 py-24 text-center text-[#F5F5F7] md:h-[880px] md:py-0">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_45%,rgb(122_85_214/0.28),transparent_70%)]" />
        {t.briefs.map((b, i) => {
          const s = BRIEF_SPOTS[i];
          return (
            <div key={b.who} className={`depth absolute z-10 hidden xl:block ${s.pos}`} style={{ '--d': s.d } as React.CSSProperties}>
              <div className="anim-enter" style={{ animationDelay: s.enter }}>
                <div className={`anim-drift ${s.width}`} style={{ '--blur': s.blur, animationDuration: s.dur, animationDelay: s.delay } as React.CSSProperties}>
                  <BriefCard b={b} dark />
                </div>
              </div>
            </div>
          );
        })}
        <div className="depth relative z-20 flex flex-col items-center" style={{ '--d': -0.12 } as React.CSSProperties}>
          <p className="anim-rise m-0 rounded-full border border-white/15 px-4 py-1.5 text-[15px] text-[#C9B4FF]">{p.hero.eyebrow}</p>
          <h1 className="anim-rise m-0 mt-8 max-w-[880px] text-[38px] font-medium leading-[1.04] tracking-[-0.035em] sm:text-[52px] md:text-[80px]" style={{ animationDelay: '0.1s' }}>{p.hero.title}</h1>
          <p className="anim-rise mx-auto mb-0 mt-7 max-w-[600px] text-[18px] leading-relaxed text-[#A1A1A6] md:text-[21px]" style={{ animationDelay: '0.2s' }}>{p.hero.body}</p>
          <div className="anim-rise mt-12 flex flex-col items-center gap-6 sm:flex-row" style={{ animationDelay: '0.3s' }}>
            <a href="#join" className="press glow shine magnet cta inline-flex items-center gap-3 rounded-full bg-white px-8 py-[18px] text-[18px] font-medium text-ink">
              {p.hero.cta} <Arrow />
            </a>
            <a href="#how" className="text-[17px] text-[#A1A1A6] underline-offset-4 transition-colors duration-500 hover:text-white">{p.hero.secondary}</a>
          </div>
        </div>
      </HeroDepth>

      <Steps steps={p.steps} id="how" />

      <Showcase s={t.showcase} />

      {/* Who it's for on this side: creatives, producers, venues */}
      <section className="mx-auto max-w-[1180px] px-6 pb-10 pt-20 md:pt-[120px]">
        <p className="reveal m-0 text-[17px] text-muted">{p.sides.eyebrow}</p>
        <h2 className="reveal mb-10 mt-3 text-[34px] font-medium leading-[1.05] tracking-[-0.03em] sm:text-[40px] md:text-[56px]">{p.sides.title}</h2>
        <SidesTabs tabs={PRO_SIDES.map((i) => t.sides.tabs[i])} />
      </section>

      <Stats locale={locale} withPayout />
      <CategoryRows locale={locale} />

      {/* Features: the pros' three */}
      <section className="mx-auto max-w-[1180px] px-6 pb-[120px] pt-[60px]">
        <ToolkitTabs t={t.toolkit} side="pros" />
      </section>

      <EventRoom locale={locale} eyebrow={p.room.eyebrow} title={p.room.title} />

      <Crew locale={locale} />

      <Trust title={p.trust.title} items={p.trust.items} icons={['card', 'clock', 'star', 'scale']} />

      {SHOW_SAMPLE_QUOTES && <Quotes q={{ ...t.quotes, items: PRO_QUOTES.map((i) => t.quotes.items[i]) }} />}

      <JoinSection locale={locale} copy={p.join} kinds={['pro', 'producer', 'venue']} submit={p.join.submit} night />

      <Bridge locale={locale} to="couples" copy={p.toCouples} />

      <Footer locale={locale} />
    </div>
  );
}
