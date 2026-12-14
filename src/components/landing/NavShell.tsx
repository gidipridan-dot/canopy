'use client';
import { useEffect, useState } from 'react';

// The frosted nav. Once the page scrolls, it settles: a little narrower, clearer glass, a softer shadow.
export function NavShell({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <div className="sticky top-0 z-50 flex justify-center px-4 pt-4 md:px-6 md:pt-5">
      <nav
        data-scrolled={scrolled || undefined}
        className="nav-shell flex w-full max-w-[1080px] items-center justify-between gap-4 rounded-full py-2.5 pe-2.5 ps-6 backdrop-blur-xl backdrop-saturate-150 md:py-3 md:pe-3 md:ps-8"
      >
        {children}
      </nav>
    </div>
  );
}
