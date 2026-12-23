'use client';
import { useLayoutEffect, useRef, useState } from 'react';

// A row of choices on a grey track. The selected one sits on a white raised pill
// that glides from choice to choice, like an iPhone segmented control.
export function PillTabs({
  labels, value, onChange, className = '', size = 'md',
}: {
  labels: string[];
  value: number;
  onChange: (i: number) => void;
  className?: string;
  size?: 'sm' | 'md';
}) {
  const track = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ x: number; y: number; w: number; h: number } | null>(null);

  useLayoutEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      const b = el.children[value + 1] as HTMLElement | undefined; // child 0 is the pill
      if (b) setBox({ x: b.offsetLeft, y: b.offsetTop, w: b.offsetWidth, h: b.offsetHeight });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [value, labels]);

  const pad = size === 'sm' ? 'px-[18px] py-[11px] text-[15px]' : 'px-4 py-2.5 text-[15px] md:px-6 md:py-3 md:text-[16px]';

  return (
    <div ref={track} role="tablist" className={`no-scrollbar relative inline-flex max-w-full gap-1 overflow-x-auto rounded-full bg-pill p-1.5 ${className}`}>
      <span
        aria-hidden="true"
        className="pill-glide pointer-events-none absolute left-0 top-0 rounded-full bg-raised shadow-[0_1px_2px_rgb(0_0_0/0.06),0_6px_18px_rgb(0_0_0/0.08)]"
        style={box ? { width: box.w, height: box.h, translate: `${box.x}px ${box.y}px` } : { opacity: 0 }}
      />
      {labels.map((label, i) => (
        <button
          key={label} type="button" role="tab" aria-selected={i === value} onClick={() => onChange(i)}
          className={`press relative shrink-0 whitespace-nowrap rounded-full ${pad} transition-colors duration-500 ${i === value ? 'text-ink' : 'text-muted hover:text-ink'}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
