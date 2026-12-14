// A photo spot. Drop real wedding photos into /public/photos (see photoUrl for names).
// Until then each spot shows its fallback colour, and the browser asks for no missing file.
export function Photo({ src, color, label, className = '', position }: { src: string | null; color: string; label: string; className?: string; position?: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`bg-cover bg-center ${className}`}
      style={{ backgroundColor: color, backgroundImage: src ? `url(${src})` : undefined, backgroundPosition: position }}
    />
  );
}
