import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { RoleRotator } from '@/components/RoleRotator';
import { CountUp } from '@/components/CountUp';
import { WaitlistForm } from '@/components/WaitlistForm';
import { CATEGORIES, CATEGORY_GROUPS } from '@/lib/categories';

// Photos: drop real wedding photos into /public/photos with these names.
// Until then each spot shows its fallback colour.
function Photo({ src, color, className = '' }: { src: string; color: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label="Wedding photo"
      className={`bg-cover bg-center ${className}`}
      style={{ backgroundColor: color, backgroundImage: `url(${src})` }}
    />
  );
}

type Brief = { who: string; meta?: string; initials: string; tint: string; ink: string; parts: [string, string, string, string?, string?] };

// Sample briefs for the hero. Sentence style: dark words are facts, grey words connect them.
const BRIEFS: (Brief & { pos: string; delay: string; width: string })[] = [
  { who: 'Maya & Tom', initials: 'MT', tint: '#F4D9C6', ink: '#6B3F22', parts: ['Wedding Photographer', 'needed in', 'Tel Aviv', 'on', '06/12.'], pos: 'left-[7%] top-[40px]', delay: '-1s', width: 'w-[300px]' },
  { who: 'Port Loft', meta: 'Venue', initials: 'PL', tint: '#D7E3D2', ink: '#2F4A28', parts: ['Saturday 14/09', 'just opened for', 'bookings.'], pos: 'right-[4%] top-[150px]', delay: '-3s', width: 'w-[270px]' },
  { who: 'Noa Ben-David', meta: 'Event Producer', initials: 'NB', tint: '#E3DBF5', ink: '#45366E', parts: ['DJ', 'needed in', 'Jaffa', 'on', '18/10.'], pos: 'left-[20%] bottom-[110px]', delay: '-5s', width: 'w-[320px]' },
  { who: 'Lior Katz', meta: 'Photographer, Director', initials: 'LK', tint: '#F5E3B8', ink: '#5C4510', parts: ['Super 8 Filmmaker', 'needed for a', 'garden wedding.'], pos: 'right-[13%] bottom-[40px]', delay: '-2s', width: 'w-[320px]' },
];

function BriefCard({ b }: { b: Brief }) {
  const [a, mid, c, mid2, d] = b.parts;
  return (
    <div className="lift rounded-[18px] bg-card px-6 py-5 text-left shadow-[0_6px_24px_rgb(0_0_0/0.06)]">
      <div className="flex items-center gap-2.5 text-[15px]">
        <span className="inline-flex size-8 items-center justify-center rounded-full text-[12px] font-semibold" style={{ background: b.tint, color: b.ink }}>{b.initials}</span>
        <span>{b.who}{b.meta && <span className="text-muted"> · {b.meta}</span>}</span>
      </div>
      <p className="mt-3 text-[16px] leading-snug">
        {a} <span className="text-muted">{mid}</span> {c}{mid2 && <> <span className="text-muted">{mid2}</span> {d}</>}
      </p>
    </div>
  );
}

const CITIES = ['Tel Aviv', 'Jaffa', 'Herzliya', 'Caesarea', 'Jerusalem', 'Haifa', 'The Sharon', 'Then: Italy', 'Greece', 'Portugal'];
const TINTS = ['#D9D4CC', '#CFD6DD', '#E4D7CF', '#CFD8CF', '#E3DBF5', '#F0E2C8', '#F2C9C4', '#D7E3D2'];

const SIDES = [
  { title: 'Couples', line: 'Your whole team, in one place.', points: ['A curated team that has worked together before', 'One budget, one timeline, one chat', 'Payments held safely until delivery'] },
  { title: 'Producers', line: 'Your back office, finally.', points: ['Build a crew in minutes', 'Live run sheets and call times', 'Pay the whole crew in one tap'] },
  { title: 'Venues', line: 'Fill your open dates.', points: ['Couples who match your venue', 'A calendar that sells open dates', 'Manage your preferred vendors'] },
  { title: 'Creatives', line: 'Your stage, and your next job.', points: ['A portfolio made for weddings', 'Briefs from couples and producers', 'Paid within 48 hours of the event'] },
];

const PROMISES = [
  { title: 'Protected payments', body: 'Deposits are held until the work is delivered.' },
  { title: 'Replacement guarantee', body: 'If a booked pro cancels, we find one of the same level.' },
  { title: 'Paid in 48 hours', body: 'Pros get paid right after the event. No chasing.' },
  { title: 'Verified reviews', body: 'Only couples who booked here can leave a review.' },
];

export default function Home() {
  const half = Math.ceil(CATEGORIES.length / 2);
  const rowA = CATEGORIES.slice(0, half);
  const rowB = CATEGORIES.slice(half);

  return (
    <div className="overflow-x-clip">
      {/* Sticky frosted nav */}
      <div className="sticky top-0 z-50 flex justify-center px-6 pt-5">
        <nav className="flex w-full max-w-[1080px] items-center justify-between gap-4 rounded-full bg-[rgb(228_228_228/0.72)] py-3 pl-8 pr-3 shadow-[0_8px_30px_rgb(0_0_0/0.06)] backdrop-blur-xl backdrop-saturate-150">
          <Logo />
          <div className="flex flex-wrap items-center gap-8 text-[17px]">
            <a className="hidden opacity-60 md:inline transition-opacity hover:opacity-100" href="#how">How it works</a>
            <Link className="hidden opacity-60 md:inline transition-opacity hover:opacity-100" href="/feed">Feed preview</Link>
            <a className="hidden opacity-60 md:inline transition-opacity hover:opacity-100" href="#pros">For pros</a>
            <a className="press glow rounded-full bg-ink px-7 py-3.5 font-medium text-white" href="#join">Join</a>
          </div>
        </nav>
      </div>

      {/* Hero */}
      <section className="relative flex min-h-[640px] flex-col py-24 md:h-[900px] md:py-0 items-center justify-center px-6 text-center">
        <Photo src="/photos/hero-left.jpg" color="#D9D4CC" className="absolute left-0 top-[300px] hidden h-[520px] w-[260px] rounded-r-[20px] lg:block" />
        <Photo src="/photos/hero-right.jpg" color="#CFD6DD" className="absolute right-0 top-[420px] hidden h-[480px] w-[220px] rounded-l-[20px] lg:block" />
        {BRIEFS.map((b) => (
          <div key={b.who} className={`anim-bob absolute hidden xl:block ${b.pos}`} style={{ animationDelay: b.delay }}>
            <div className={b.width}><BriefCard b={b} /></div>
          </div>
        ))}
        <h1 className="anim-rise m-0 max-w-[900px] text-[44px] font-medium leading-[1.04] tracking-[-0.035em] md:text-[76px]">
          Bringing Couples, Venues and Creatives Under One Canopy
        </h1>
        <div className="anim-rise mt-14 flex flex-wrap items-center justify-center gap-4 text-[22px] md:text-[26px]" style={{ animationDelay: '0.15s' }}>
          <span className="text-muted">Find the perfect</span>
          <RoleRotator />
          <span className="text-muted">here</span>
          <a href="#join" aria-label="Join the waitlist" className="transition-transform duration-500 hover:translate-x-1.5">
            <svg width="40" height="24" viewBox="0 0 40 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M2 12h34M26 3l10 9-10 9" /></svg>
          </a>
        </div>
      </section>

      {/* Count-up stats + cities */}
      <section className="reveal mx-auto max-w-[1180px] px-6 pb-10 pt-40 text-center">
        <h2 className="mx-auto max-w-[980px] text-[40px] font-medium leading-[1.04] tracking-[-0.035em] md:text-[72px]">
          One canopy for <span className="text-[#9B7FD4]"><CountUp to={CATEGORIES.length} /></span> kinds of wedding pros
        </h2>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {[
            { v: <CountUp to={CATEGORY_GROUPS.length} />, l: 'Categories' },
            { v: <CountUp to={48} suffix="h" />, l: 'To get paid' },
            { v: '1', l: 'Room for the whole day' },
          ].map((s) => (
            <div key={s.l} className="min-w-[120px] rounded-2xl bg-card px-7 py-4">
              <div className="text-[26px] font-medium">{s.v}</div>
              <div className="mt-0.5 text-[13px] text-muted">{s.l}</div>
            </div>
          ))}
        </div>
        <p className="mb-5 mt-[72px] text-[14px] text-muted">Launching in</p>
        <div className="marquee-mask">
          <div className="marquee">
            {[...CITIES, ...CITIES].map((c, i) => <span key={i} className="whitespace-nowrap pr-16 text-[22px] text-muted">{c}</span>)}
          </div>
        </div>
      </section>

      {/* Category rows, opposite directions */}
      <section className="py-20" aria-label="Categories">
        <div className="marquee-mask flex flex-col gap-6">
          {[rowA, rowB].map((row, r) => (
            <div key={r} className={`marquee ${r ? 'reverse' : ''}`}>
              {[...row, ...row].map((c, i) => (
                <span key={i} className="flex items-center gap-4 whitespace-nowrap pr-12">
                  <span className="size-[52px] shrink-0 rounded-xl" style={{ background: TINTS[(i + r * 3) % TINTS.length] }} />
                  <span className="text-[28px] tracking-[-0.02em]">{c.name}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Every side of the day */}
      <section id="how" className="mx-auto max-w-[1180px] px-6 py-20">
        <p className="reveal text-[17px] text-muted">One canopy. Everyone on it.</p>
        <h2 className="reveal mb-10 mt-3 text-[40px] font-medium leading-[1.05] tracking-[-0.03em] md:text-[56px]">Built for every side of the day.</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {SIDES.map((s) => (
            <div key={s.title} className="lift rounded-[28px] bg-card p-10">
              <div className="text-[15px] text-muted">{s.title}</div>
              <h3 className="mb-6 mt-2 text-[30px] font-medium tracking-[-0.02em]">{s.line}</h3>
              <ul className="m-0 list-none p-0">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 border-t border-black/[0.08] py-3.5 text-[17px]">
                    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 10.5l4 4 8-9" /></svg>{p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Safety promises */}
      <section className="mx-auto max-w-[1180px] px-6 pb-16 pt-24">
        <h2 className="reveal mb-12 text-[40px] font-medium tracking-[-0.03em] md:text-[56px]">Safer for everyone.</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROMISES.map((p) => (
            <div key={p.title} className="lift rounded-3xl bg-card p-8">
              <h3 className="mb-2 text-[21px] font-medium">{p.title}</h3>
              <p className="m-0 text-[16px] leading-relaxed text-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Waitlist */}
      <section id="join" className="mx-auto max-w-[1180px] px-6 pb-28 pt-16">
        <div id="pros" className="rounded-[36px] bg-card px-6 py-20 text-center md:px-12">
          <p className="text-[17px] text-muted">Photographers, DJs, producers, venues, florists, crew, and couples</p>
          <h2 className="mb-5 mt-3.5 text-[44px] font-medium tracking-[-0.035em] md:text-[64px]">Be first under the canopy.</h2>
          <p className="mx-auto mb-10 max-w-[560px] text-[19px] leading-relaxed text-muted">
            We are opening in Tel Aviv with a curated roster. Join the waitlist and we will reach out before launch.
          </p>
          <WaitlistForm />
        </div>
      </section>

      <footer className="mx-auto flex max-w-[1180px] flex-wrap justify-between gap-4 border-t border-black/[0.08] px-6 pb-12 pt-8 text-[15px] text-muted">
        <span className="text-ink"><Logo /></span>
        <span>Launching in Tel Aviv · Coming worldwide</span>
        <a href="mailto:hi@itscanopy.com">hi@itscanopy.com</a>
      </footer>
    </div>
  );
}
