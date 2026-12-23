import { DICTS, type Locale } from '@/lib/i18n';
import { ToolkitTabs } from './ToolkitTabs';
import { Showcase } from './Showcase';
import { SidesTabs } from './SidesTabs';
import { Quotes } from './Quotes';
import { Interactions } from './Interactions';
import { Bridge, CategoryRows, Footer, JoinSection, audienceHref } from './shared';
import { Hero } from './Hero';
import { Crew, EventRoom, Stats, Steps, Trust } from './sections';

// Sample quotes show on preview links only, never on the live site, until Gidi has real ones.
const SHOW_SAMPLE_QUOTES = process.env.VERCEL_ENV !== 'production';
// The pros' sample quotes (indexes into quotes.items): photographer, producer, DJ, venue.
const PRO_QUOTES = [1, 2, 4, 5];
// The "who it's for" tabs on this side: creatives first, then producers and venues (indexes into sides.tabs).
const PRO_SIDES = [3, 1, 2];

// The pros' front door (/pros and /he/pros), after Airbnb's "become a host" and Uber's "drive".
// Same header and same compositions as the couples' page, so switching sides never jumps (Gidi),
// with its own promise (get booked, get paid), its own steps and its own waitlist.
export function ProsLanding({ locale }: { locale: Locale }) {
  const t = DICTS[locale];
  const p = t.pro;

  return (
    <div className="side-pros side-pros-page overflow-x-clip bg-paper">
      <Interactions />

      {/* Same composition as the couples' hero; the words, cards and photos are the pros' own */}
      <Hero
        title={p.hero.title} before={p.hero.before} roles={p.hero.roles} after={p.hero.after} arrowLabel={p.hero.cta}
        cards={t.briefs} photos={['wedding-3.jpg', 'wedding-4.jpg']} photoLabel={t.hero.photo}
        other={{ href: audienceHref(locale, 'couples'), label: p.hero.coupleLink }}
      />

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

      <JoinSection locale={locale} copy={p.join} kinds={['pro', 'producer', 'venue']} submit={p.join.submit} />

      <Bridge locale={locale} to="couples" copy={p.toCouples} />

      <Footer locale={locale} />
    </div>
  );
}
