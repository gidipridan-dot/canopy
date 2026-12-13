'use client';
import { useCallback, useState } from 'react';
import { useAutoplay } from '@/lib/useAutoplay';

// "Find the perfect [role] here →". Changes every 4.2 s, or on click.
export function RoleRotator({ roles }: { roles: string[] }) {
  const [i, setI] = useState(0);
  const next = useCallback(() => setI((n) => (n + 1) % roles.length), [roles.length]);
  useAutoplay(next, 4200);
  return (
    <button
      type="button"
      onClick={next}
      className="press rounded-2xl border-[1.5px] border-ink bg-card px-5 py-3 shadow-[0_10px_40px_rgb(170_140_255/0.25)]"
      aria-live="polite"
    >
      <span key={roles[i]} className="anim-swap inline-block">{roles[i]}</span>
    </button>
  );
}
