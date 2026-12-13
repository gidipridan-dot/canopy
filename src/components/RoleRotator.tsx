'use client';
import { useEffect, useState } from 'react';

const ROLES = ['Wedding Photographer', 'DJ', 'Venue', 'Event Producer', 'Florist', 'Videographer', 'Chuppah Designer', 'Bar Team'];

// "Find the perfect [role] here →". Changes every 4.2 s, or on click.
export function RoleRotator() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % ROLES.length), 4200);
    return () => clearInterval(t);
  }, []);
  return (
    <button
      type="button"
      onClick={() => setI((n) => (n + 1) % ROLES.length)}
      className="press rounded-2xl border-[1.5px] border-ink bg-card px-5 py-3 shadow-[0_10px_40px_rgb(170_140_255/0.25)]"
      aria-live="polite"
    >
      <span key={ROLES[i]} className="anim-swap inline-block">{ROLES[i]}</span>
    </button>
  );
}
