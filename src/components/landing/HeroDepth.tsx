'use client';
import { useEffect, useRef } from 'react';

// The hero's "moving through space" feel. Writes three slow, eased numbers on the hero:
//   --mx, --my  where the pointer is, from -1 to 1 (desktop only)
//   --sy        how far the page has scrolled past the hero, in px
// Each floating layer reads them with its own depth (--d), so near layers move more than far ones.
// Nothing moves for visitors who asked for reduced motion.
export function HeroDepth({ className = '', children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const target = { x: 0, y: 0 };
    const now = { x: 0, y: 0, s: window.scrollY };
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const loop = () => {
      // Ease toward the target a little every frame: slow and calm, never snappy.
      now.x += (target.x - now.x) * 0.035;
      now.y += (target.y - now.y) * 0.035;
      now.s += (Math.min(window.scrollY, 1200) - now.s) * 0.12;
      el.style.setProperty('--mx', now.x.toFixed(4));
      el.style.setProperty('--my', now.y.toFixed(4));
      el.style.setProperty('--sy', now.s.toFixed(1));
      raf = requestAnimationFrame(loop);
    };
    // Only animate while the hero is on screen.
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(loop);
    });
    io.observe(el);
    if (finePointer) window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return <section ref={ref} className={className}>{children}</section>;
}
