'use client';
import { useCallback, useState } from 'react';
import { useAutoplay } from '@/lib/useAutoplay';
import { Photo } from './Photo';

type Item = { title: string; credit: string };
const TINTS = ['#D9D4CC', '#CFD8CF', '#E3DBF5', '#F0E2C8', '#CFD6DD'];

// 3D wedding carousel: the centre photo faces you, neighbours turn away. Advances every 6.5 s.
// Photos: /public/photos/wedding-1.jpg … wedding-5.jpg (fallback colours until then).
export function WeddingCarousel({ items, photos, rtl, prevLabel, nextLabel, photoLabel }: { items: Item[]; photos: (string | null)[]; rtl: boolean; prevLabel: string; nextLabel: string; photoLabel: string }) {
  const n = items.length;
  const [cur, setCur] = useState(0);
  const [hover, setHover] = useState(false);
  const next = useCallback(() => setCur((c) => (c + 1) % n), [n]);
  const prev = () => setCur((c) => (c + n - 1) % n);
  useAutoplay(next, 6500, hover);
  const sign = rtl ? -1 : 1;

  return (
    <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className="relative mt-16 h-[440px] [perspective:1400px] md:h-[520px]">
        {items.map((it, i) => {
          let d = (((i - cur) % n) + n) % n;
          if (d > n / 2) d -= n;
          const a = Math.abs(d);
          const x = d * sign;
          return (
            <div
              key={it.title}
              aria-hidden={d !== 0}
              className="cf absolute left-1/2 top-0 -ml-[130px] w-[260px] md:-ml-[160px] md:w-[320px]"
              style={{
                transform: `translateX(calc(${x} * var(--cf-step))) rotateY(${-x * 32}deg) scale(${1 - a * 0.14})`,
                zIndex: 10 - a,
                opacity: a >= 2 ? 0.55 : 1,
              }}
            >
              <Photo src={photos[i]} color={TINTS[i % TINTS.length]} label={photoLabel} className="lift h-[340px] rounded-[20px] shadow-[0_30px_60px_rgb(0_0_0/0.18)] md:h-[420px]" />
              <div className="mt-4 transition-opacity duration-1000" style={{ opacity: d === 0 ? 1 : 0 }}>
                <div className="text-[17px] font-medium">{it.title}</div>
                <div className="mt-1 text-[14px] text-muted">{it.credit}</div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-2 flex justify-center">
        <div dir="ltr" className="flex gap-1 rounded-full bg-pill p-1">
          <button type="button" onClick={rtl ? next : prev} aria-label={rtl ? nextLabel : prevLabel} className="press flex h-11 w-12 items-center justify-center rounded-full">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button type="button" onClick={rtl ? prev : next} aria-label={rtl ? prevLabel : nextLabel} className="press flex h-11 w-12 items-center justify-center rounded-full">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
