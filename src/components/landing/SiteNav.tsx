'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLayoutEffect, useRef, useState } from 'react';
import { Logo } from '@/components/Logo';
import { DICTS, type Locale } from '@/lib/i18n';
import { Roll } from './Roll';
import { NavShell } from './NavShell';

import { audienceHref, type Audience } from './audience';

// Which landing page a path is, if any (the nav only shows on the two landing pages).
const audienceOf = (path: string): Audience | null => {
  const p = path.replace(/^\/he(?=\/|$)/, '').replace(/\/$/, '') || '/';
  return p === '/' ? 'couples' : p === '/pros' ? 'pros' : null;
};

// "Getting married | For pros". The white pill glides to the side you are on.
// The nav lives in the layout, so it stays put while the page under it changes.
function AudienceSwitch({ locale, audience, className = '' }: { locale: Locale; audience: Audience; className?: string }) {
  const t = DICTS[locale].audience;
  const track = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ x: number; w: number } | null>(null);
  const k = audience === 'pros' ? 1 : 0;

  useLayoutEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      const b = el.children[k + 1] as HTMLElement | undefined; // child 0 is the pill
      if (b && b.offsetWidth) setBox({ x: b.offsetLeft, w: b.offsetWidth });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [k]);

  return (
    <div ref={track} role="navigation" aria-label={t.label} className={`relative gap-1 rounded-full bg-ink/[0.06] p-1 ${className}`}>
      <span
        aria-hidden="true"
        className="pill-glide pointer-events-none absolute left-0 top-1 bottom-1 rounded-full bg-raised shadow-[0_1px_2px_rgb(0_0_0/0.06),0_6px_18px_rgb(0_0_0/0.08)]"
        style={box ? { width: box.w, translate: `${box.x}px 0` } : { opacity: 0 }}
      />
      {(['couples', 'pros'] as const).map((a) => (
        <Link
          key={a} href={audienceHref(locale, a)} aria-current={a === audience ? 'page' : undefined} scroll
          className={`press relative whitespace-nowrap rounded-full px-4 py-2 text-[15px] transition-colors duration-500 ${a === audience ? 'text-ink' : 'text-muted hover:text-ink'}`}
        >
          {t[a]}
        </Link>
      ))}
    </div>
  );
}

// One header for both sides: same size, same buttons, same places. Only the pill moves and the colours turn to night on the pros side.
export function SiteNav({ locale }: { locale: Locale }) {
  const audience = audienceOf(usePathname() ?? '/');
  if (!audience) return null;
  const t = DICTS[locale];
  const other: Locale = locale === 'he' ? 'en' : 'he';
  return (
    <NavShell night={audience === 'pros'} below={<AudienceSwitch locale={locale} audience={audience} className="inline-flex" />}>
      <Link href={audienceHref(locale, audience)} aria-label="Canopy" dir="ltr"><Logo /></Link>
      <AudienceSwitch locale={locale} audience={audience} className="hidden md:inline-flex" />
      <div className="flex items-center gap-5 text-[16px] md:gap-7 md:text-[17px]">
        <a className="nl hidden lg:inline-block" href="#how"><Roll>{t.nav.how}</Roll></a>
        <Link className="nl" href={audienceHref(other, audience)} hrefLang={other} lang={other} aria-label={t.nav.otherLabel}><Roll>{t.nav.other}</Roll></Link>
        <a className="press glow shine magnet rounded-full bg-ink px-5 py-3 font-medium text-on-ink md:px-7 md:py-3.5" href="#join">
          <span className="md:hidden">{t.nav.joinShort}</span><span className="hidden md:inline">{t.nav.join}</span>
        </a>
      </div>
    </NavShell>
  );
}
