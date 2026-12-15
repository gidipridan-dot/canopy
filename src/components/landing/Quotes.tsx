import type { Dict } from '@/lib/i18n';

const TINTS = ['#D9C6FF', '#B693BC', '#C9B4FF', '#8C6A93', '#E6DAFF', '#7A55D6'];

// "What people will say": six quote cards. The words are samples for the layout, and the section
// says so. Landing shows it only on preview links, never on the live site, until real quotes arrive.
export function Quotes({ q }: { q: Dict['quotes'] }) {
  return (
    <section className="mx-auto max-w-[1180px] px-6 pb-10 pt-[100px]">
      <div className="reveal mb-12 text-center">
        <h2 className="m-0 text-[34px] font-medium leading-[1.05] tracking-[-0.03em] sm:text-[40px] md:text-[56px]">{q.title}</h2>
        <p className="mx-auto mt-4 inline-block rounded-full bg-pill px-4 py-1.5 text-[14px] text-muted">{q.note}</p>
      </div>
      <div className={`grid gap-5 sm:grid-cols-2 ${q.items.length % 3 === 0 ? 'lg:grid-cols-3' : 'mx-auto max-w-[900px]'}`}>
        {q.items.map((it, i) => (
          <figure key={i} className="reveal-step lift tilt spot m-0 flex min-w-0 flex-col justify-between rounded-[28px] bg-card p-8" style={{ '--i': i % 3 } as React.CSSProperties}>
            <blockquote className="m-0 text-[19px] leading-[1.45] tracking-[-0.01em]">“{it.quote}”</blockquote>
            <figcaption className="mt-8 flex items-center gap-3">
              <span className="size-10 shrink-0 rounded-full" style={{ background: `linear-gradient(145deg, ${TINTS[i]}, #F2F2F2)` }} aria-hidden="true" />
              <span><span className="block text-[16px] font-medium">{it.who}</span><span className="block text-[14px] text-muted">{it.role}</span></span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
