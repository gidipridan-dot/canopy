'use client';
import { useEffect, useState } from 'react';

// The frosted nav. Once the page scrolls, it settles: a little narrower, clearer glass, a softer shadow.
// `below` shows under the nav on phones only (the couples / pros switch), and sticks with it.
export function NavShell({ children, below, night = false }: { children: React.ReactNode; below?: React.ReactNode; night?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <div className={`sticky top-0 z-50 flex flex-col items-center gap-2.5 px-4 pt-4 md:px-6 md:pt-5 ${night ? 'side-pros' : ''}`}>
      <nav
        data-scrolled={scrolled || undefined}
        className="nav-shell flex w-full max-w-[1080px] items-center justify-between gap-4 rounded-full py-2.5 pe-2.5 ps-6 backdrop-blur-xl backdrop-saturate-150 md:py-3 md:pe-3 md:ps-8"
      >
        {children}
      </nav>
      {below && <div className="nav-shell rounded-full backdrop-blur-xl backdrop-saturate-150 md:hidden">{below}</div>}
    </div>
  );
}
