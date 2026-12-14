'use client';
import { useEffect } from 'react';

// One quiet listener for every pointer effect on the page. Elements opt in with a class:
//   .spot    a soft light follows the pointer inside the card (reads --px, --py)
//   .tilt    the card leans a few degrees toward the pointer (reads --rx, --ry)
//   .magnet  a button drifts a few pixels toward the pointer (reads --tx, --ty)
// Desktop pointers only; nothing happens for visitors who asked for reduced motion.
export function Interactions() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let active: HTMLElement[] = [];
    const reset = (el: HTMLElement) => {
      for (const v of ['--rx', '--ry', '--tx', '--ty']) el.style.removeProperty(v);
    };

    const onMove = (e: PointerEvent) => {
      const target = e.target as Element | null;
      const hit: HTMLElement[] = [];
      for (const sel of ['.spot', '.tilt', '.magnet']) {
        const el = target?.closest<HTMLElement>(sel);
        if (el && !hit.includes(el)) hit.push(el);
      }
      for (const el of active) if (!hit.includes(el)) reset(el);
      active = hit;
      for (const el of hit) {
        const r = el.getBoundingClientRect();
        const fx = (e.clientX - r.left) / r.width; // 0 … 1
        const fy = (e.clientY - r.top) / r.height;
        if (el.classList.contains('spot')) {
          el.style.setProperty('--px', `${(fx * 100).toFixed(1)}%`);
          el.style.setProperty('--py', `${(fy * 100).toFixed(1)}%`);
        }
        if (el.classList.contains('tilt')) {
          el.style.setProperty('--rx', `${((0.5 - fy) * 5).toFixed(2)}deg`);
          el.style.setProperty('--ry', `${((fx - 0.5) * 6).toFixed(2)}deg`);
        }
        if (el.classList.contains('magnet')) {
          el.style.setProperty('--tx', `${((fx - 0.5) * 10).toFixed(1)}px`);
          el.style.setProperty('--ty', `${((fy - 0.5) * 8).toFixed(1)}px`);
        }
      }
    };
    const onLeave = () => { active.forEach(reset); active = []; };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);
  return null;
}
