'use client';
import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { useAutoplay } from '@/lib/useAutoplay';

// "Find the perfect [role] here →". Changes every 4.2 s, or on click.
// The frame glides to the width of each new word while the word fades in from a blur.
export function RoleRotator({ roles }: { roles: string[] }) {
  const [i, setI] = useState(0);
  const [w, setW] = useState<number | null>(null);
  const word = useRef<HTMLSpanElement>(null);
  const next = useCallback(() => setI((n) => (n + 1) % roles.length), [roles.length]);
  useAutoplay(next, 4200);

  useLayoutEffect(() => {
    const el = word.current;
    if (!el) return;
    const measure = () => setW(el.offsetWidth);
    measure();
    // Fonts can arrive after the first paint; measure again once they do.
    document.fonts?.ready.then(measure);
  }, [i]);

  return (
    <button
      type="button"
      onClick={next}
      className="press rotator relative rounded-2xl px-5 py-3"
      aria-live="polite"
    >
      <span
        className="rotator-frame block overflow-hidden whitespace-nowrap"
        style={w === null ? undefined : { width: w }}
      >
        <span ref={word} key={roles[i]} className="anim-swap inline-block">{roles[i]}</span>
      </span>
    </button>
  );
}
