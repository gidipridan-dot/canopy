'use client';
import { useEffect } from 'react';

// Calls `step` every `ms`, unless the visitor asked for reduced motion. Paused while `paused` is true.
export function useAutoplay(step: () => void, ms: number, paused = false) {
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(step, ms);
    return () => clearInterval(t);
  }, [step, ms, paused]);
}
