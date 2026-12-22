import Link from 'next/link';
import { RoleRotator } from '@/components/RoleRotator';
import type { Brief } from '@/lib/i18n';
import { Photo } from './Photo';
import { photoUrl } from './photoUrl';
import { HeroDepth } from './HeroDepth';
import { Arrow, BRIEF_SPOTS, BriefCard } from './shared';
import { Roll } from './Roll';

type Props = {
  title: string;
  before: string;
  roles: string[];
  after: string;
  arrowLabel: string;
  cards: Brief[];
  photos: [string, string];
  photoLabel: string;
  other: { href: string; label: string };
};

// The hero, in one composition for both sides, so switching between couples and pros never jumps:
// same photos frame, same floating cards, same headline size, same rotating line.
// Only the words, the cards and the photos change.
export function Hero({ title, before, roles, after, arrowLabel, cards, photos, photoLabel, other }: Props) {
  return (
    <HeroDepth className="relative flex min-h-[640px] flex-col items-center justify-center px-6 py-24 text-center md:h-[900px] md:py-0">
      <div className="depth absolute start-0 top-[300px] hidden lg:block" style={{ '--d': 0.7 } as React.CSSProperties}>
        <div className="anim-enter" style={{ animationDelay: '0.45s' }}>
          <Photo src={photoUrl(photos[0])} color="#D9D4CC" label={photoLabel} className="h-[520px] w-[260px] rounded-e-[20px]" />
        </div>
      </div>
      <div className="depth absolute end-0 top-[420px] hidden lg:block" style={{ '--d': 0.55 } as React.CSSProperties}>
        <div className="anim-enter" style={{ animationDelay: '0.7s' }}>
          <Photo src={photoUrl(photos[1])} color="#CFD6DD" label={photoLabel} className="h-[480px] w-[220px] rounded-s-[20px]" />
        </div>
      </div>
      {cards.map((b, i) => {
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
        <h1 className="anim-rise m-0 max-w-[900px] text-[36px] font-medium leading-[1.04] tracking-[-0.035em] sm:text-[48px] md:text-[76px]">{title}</h1>
        <div className="anim-rise cta mt-14 flex flex-col items-center justify-center gap-4 text-[22px] sm:flex-row sm:flex-wrap md:text-[26px]" style={{ animationDelay: '0.25s' }}>
          <span className="text-muted">{before}</span>
          <RoleRotator roles={roles} />
          {/* On a phone the line stacks, so a long role never pushes words off screen */}
          <span className="inline-flex items-center gap-4">
            <span className="text-muted">{after}</span>
            <a href="#join" aria-label={arrowLabel} className="inline-flex">
              <svg className="arw rtl:-scale-x-100" width="40" height="24" viewBox="0 0 40 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M2 12h34M26 3l10 9-10 9" /></svg>
            </a>
          </span>
        </div>
        {/* The quiet door to the other side, like Airbnb's "Become a host" */}
        <Link href={other.href} className="anim-rise nl cta mt-12 inline-flex items-center gap-2 text-[16px]" style={{ animationDelay: '0.45s' }}>
          <Roll>{other.label}</Roll> <Arrow size={16} />
        </Link>
      </div>
    </HeroDepth>
  );
}
