import type { Dict } from '@/lib/i18n';
import { Photo } from './Photo';
import { photoUrl } from './photoUrl';

// Small work cards floating around the centre card, each slightly tilted and at its own depth.
// Positions are logical (start/end) so Hebrew mirrors them. Hidden on small screens, where only the centre card shows.
const FLOATERS = [
  { file: 'wedding-2.jpg', pos: 'start-[2%] top-[6%]', size: 'w-[190px] h-[240px]', rot: '-8deg', blur: '1.5px', dur: '27s', delay: '-3s' },
  { file: 'hero-left.jpg', pos: 'start-[14%] bottom-[2%]', size: 'w-[170px] h-[210px]', rot: '6deg', blur: '2.5px', dur: '31s', delay: '-12s' },
  { file: 'wedding-3.jpg', pos: 'end-[3%] top-[2%]', size: 'w-[200px] h-[250px]', rot: '7deg', blur: '2px', dur: '29s', delay: '-7s' },
  { file: 'wedding-4.jpg', pos: 'end-[15%] bottom-[4%]', size: 'w-[160px] h-[200px]', rot: '-5deg', blur: '3px', dur: '33s', delay: '-18s' },
  { file: 'hero-right.jpg', pos: 'start-[24%] top-[-2%]', size: 'w-[120px] h-[150px]', rot: '4deg', blur: '4px', dur: '35s', delay: '-9s' },
  { file: 'wedding-5.jpg', pos: 'end-[26%] top-[-4%]', size: 'w-[110px] h-[140px]', rot: '-6deg', blur: '4px', dur: '30s', delay: '-22s' },
];

// "A stage for every creative": one wedding in the middle with its credit, more work floating around it.
export function Showcase({ s }: { s: Dict['showcase'] }) {
  return (
    <section className="overflow-hidden px-6 pb-10 pt-[100px] md:pt-[140px]">
      <div className="reveal mx-auto max-w-[760px] text-center">
        <h2 className="m-0 text-[34px] font-medium leading-[1.05] tracking-[-0.03em] sm:text-[40px] md:text-[56px]">{s.title}</h2>
        <p className="mx-auto mt-5 max-w-[600px] text-[18px] leading-relaxed text-muted md:text-[19px]">{s.body}</p>
      </div>

      <div className="relative mx-auto mt-14 flex max-w-[1180px] justify-center md:h-[620px] md:items-center">
        {FLOATERS.map((f) => (
          <div key={f.file} aria-hidden="true" className={`absolute hidden md:block ${f.pos}`} style={{ rotate: f.rot }}>
            <div className="anim-drift" style={{ '--blur': f.blur, animationDuration: f.dur, animationDelay: f.delay } as React.CSSProperties}>
              <Photo src={photoUrl(f.file)} color="#D8D2CA" label="" className={`${f.size} rounded-[20px] shadow-[0_24px_50px_rgb(0_0_0/0.14)]`} />
            </div>
          </div>
        ))}

        {/* Centre card: the work and who made it */}
        <figure className="reveal-step lift relative z-10 m-0 w-full max-w-[360px] rounded-[30px] bg-raised p-3 shadow-[0_40px_80px_rgb(0_0_0/0.16)]">
          <Photo src={photoUrl('wedding-1.jpg')} color="#D8D2CA" label={s.photo} className="aspect-[4/5] w-full rounded-[22px]" />
          <figcaption className="flex items-center gap-3 px-2 pb-2 pt-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ink text-[13px] font-semibold text-on-ink" dir="ltr">FAM</span>
            <span className="min-w-0">
              <span className="block truncate text-[16px] font-medium">{s.cardTitle}</span>
              <span className="block truncate text-[14px] text-muted"><span dir="ltr">{s.who}</span> · {s.role}</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
