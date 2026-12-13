export function CanopyMark({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={(size * 112) / 120} viewBox="0 0 120 112" fill="none" stroke="currentColor" strokeWidth={12} aria-hidden="true">
      <path d="M12 112V44Q60 2 108 44V112" />
      <path d="M12 46H108" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <CanopyMark />
      <span className="text-[24px] font-semibold tracking-[-0.04em]">canopy</span>
    </span>
  );
}
