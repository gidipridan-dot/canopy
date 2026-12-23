import { DICTS, type Locale } from '@/lib/i18n';
import { Photo } from './Photo';
import { photoUrl } from './photoUrl';
import { WeddingCarousel } from './WeddingCarousel';
import { ToolkitTabs } from './ToolkitTabs';
import { Availability } from './Availability';
import { Quotes } from './Quotes';
import { Interactions } from './Interactions';
import { Arrow, Bridge, CategoryRows, Footer, JoinSection, audienceHref } from './shared';
import { Hero } from './Hero';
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

      <Hero
        title={t.hero.title} before={t.hero.before} roles={t.hero.roles} after={t.hero.after} arrowLabel={t.hero.arrow}
        cards={t.heroCards} photos={['hero-left.jpg', 'hero-right.jpg']} photoLabel={t.hero.photo}
        other={{ href: audienceHref(locale, 'pros'), label: t.hero.proLink }}
      />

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
          <a href="#join" className="press glow shine magnet cta inline-flex items-center gap-3 rounded-full bg-white px-[30px] py-[18px] text-[18px] font-medium text-[#111]">
            {t.closing.cta} <Arrow />
          </a>
        </div>
      </section>

      <Footer locale={locale} />
    </div>
  );
}
