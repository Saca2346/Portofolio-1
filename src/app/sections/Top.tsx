import React, { useEffect, useState } from 'react';
import { ACHIEVEMENTS, CURRENT, EDUCATION, PROJECTS, PUBLICATIONS } from '../data/portfolio';
import { Arrow, Mono } from '../components/Bits';
import { HeroTraces, UnitMarks } from '../components/Art';
import { useActiveSection, useCountUp, useScrollProgress } from '../lib/hooks';

export const NAV_LINKS = [
  { label: 'Awards', id: 'achievements' },
  { label: 'Research', id: 'current' },
  { label: 'Projects', id: 'projects' },
  { label: 'Papers', id: 'papers' },
  { label: 'Education', id: 'education' },
  { label: 'Experience', id: 'experience' },
  { label: 'Skills', id: 'skills' },
  { label: 'Activities', id: 'activities' },
  { label: 'Certificates', id: 'certificates' },
  { label: 'Contact', id: 'contact' },
];

export const goTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

// ─── Navigation ─────────────────────────────────────────────────────────────

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progress = useScrollProgress<HTMLDivElement>();
  const active = useActiveSection(NAV_LINKS.map((l) => l.id));

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [open]);

  const go = (id: string) => { setOpen(false); setTimeout(() => goTo(id), 60); };

  return (
    <>
      <nav className={`fixed top-0 inset-x-0 z-50 backdrop-blur-md transition-colors duration-300 border-b ${
        scrolled ? 'text-ink bg-paper/95 border-ink' : 'tone-terra text-ink bg-paper/0 border-transparent'
      }`}>
        <div ref={progress} className="absolute left-0 bottom-[-1px] h-[3px] w-full bg-signal origin-left" style={{ transform: 'scaleX(0)' }} aria-hidden />
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 h-14 flex items-center justify-between gap-6">
          <a
            href="#top"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center gap-3 shrink-0"
            aria-label="Back to top"
          >
            <span className="relative w-8 h-8 bg-ink text-paper flex items-center justify-center font-display italic text-[17px] leading-none">
              SW
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-signal" />
            </span>
            <span className="hidden sm:block font-mono text-[11px] uppercase tracking-[0.16em]">Saca Setya Wardana</span>
          </a>

          <div className="hidden xl:flex items-center gap-0.5">
            {NAV_LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={(e) => { e.preventDefault(); goTo(l.id); }}
                className={`relative px-2.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                  active === l.id ? 'text-ink' : 'text-mute hover:text-ink'
                }`}
              >
                {l.label}
                <span className={`absolute left-2.5 right-2.5 -bottom-0.5 h-[2px] bg-signal transition-transform duration-300 origin-left ${
                  active === l.id ? 'scale-x-100' : 'scale-x-0'
                }`} />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/cv-saca-wardana.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 border border-ink px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] hover:bg-ink hover:text-paper transition-colors"
            >
              CV <Arrow />
            </a>
            <button
              onClick={() => setOpen(true)}
              className="xl:hidden border border-ink px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] hover:bg-ink hover:text-paper transition-colors"
              aria-label="Open navigation menu"
            >
              Menu
            </button>
          </div>
        </div>
      </nav>

      {open && (
        <div className="tone-saffron fixed inset-0 z-[65] bg-paper text-ink overflow-y-auto" role="dialog" aria-modal="true" aria-label="Navigation">
          <div className="max-w-[1280px] mx-auto px-6 md:px-10">
            <div className="h-14 flex items-center justify-between">
              <Mono className="text-mute">Index</Mono>
              <button onClick={() => setOpen(false)} className="border border-ink px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] hover:bg-ink hover:text-paper transition-colors">
                Close ✕
              </button>
            </div>
            <ol className="mt-6 pb-16">
              {NAV_LINKS.map((l, i) => (
                <li key={l.id} className="border-t border-ink/30">
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => { e.preventDefault(); go(l.id); }}
                    className="flex items-baseline gap-5 py-4 group"
                  >
                    <span className="font-mono text-[11px] text-signal-deep w-6">{String(i + 1).padStart(2, '0')}</span>
                    <span className="font-display text-5xl md:text-6xl leading-none group-hover:italic group-hover:text-signal-deep transition-colors">{l.label}</span>
                  </a>
                </li>
              ))}
              <li className="border-t border-ink/30 pt-6">
                <a href="/cv-saca-wardana.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-ink text-paper px-5 py-3 font-mono text-xs uppercase tracking-[0.14em]">
                  Download CV <Arrow />
                </a>
              </li>
            </ol>
          </div>
        </div>
      )}
    </>
  );
}

// ─── Hero ───────────────────────────────────────────────────────────────────

const SPECS = [
  { k: 'Program', v: 'D4 Electronic Systems Engineering Technology' },
  { k: 'Institution', v: 'Universitas Negeri Malang' },
  { k: 'Cumulative GPA', v: '3.82 / 4.00' },
  { k: 'Next', v: 'Engineering internship, from Feb 2027' },
];

const Seal = () => (
  <div className="tone-cream text-ink absolute -left-5 md:-left-10 bottom-16 w-[104px] h-[104px] md:w-[124px] md:h-[124px] z-10" aria-hidden>
    <div className="absolute inset-0 rounded-full bg-paper border border-ink" />
    <svg viewBox="0 0 120 120" className="absolute inset-0 spin-slow">
      <defs><path id="seal-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
      <text className="font-mono" fontSize="10.5" fill="currentColor">
        <textPath href="#seal-circle" textLength="272" lengthAdjust="spacing">ENGINEERING INTERN · FROM FEB 2027 · </textPath>
      </text>
    </svg>
    <div className="absolute inset-0 flex items-center justify-center">
      <span className="font-display italic text-3xl text-signal leading-none">SW</span>
    </div>
  </div>
);

export function Hero() {
  return (
    <header id="top" className="tone-terra bg-paper text-ink relative pt-24 md:pt-32 pb-14 md:pb-20 overflow-hidden">
      <div className="absolute inset-0 sheet-grid pointer-events-none" aria-hidden />
      <div className="relative max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-end">
          <div className="lg:col-span-8 relative">
            <HeroTraces />
            <p className="hero-fade inline-flex items-center gap-2.5 border border-ink bg-paper px-3 py-1.5" style={{ ['--d' as any]: '.05s' }}>
              <span className="relative flex w-2 h-2">
                <span className="absolute inset-0 rounded-full bg-signal animate-ping opacity-60" />
                <span className="relative w-2 h-2 rounded-full bg-signal" />
              </span>
              <Mono>Open for internship · from Feb 2027</Mono>
            </p>

            <h1 className="font-display text-[clamp(4.2rem,11.6vw,9.6rem)] leading-[0.9] tracking-[-0.025em] mt-7">
              <span className="block overflow-hidden pb-[0.2em] -mb-[0.2em]">
                <span className="hero-line" style={{ ['--d' as any]: '.15s' }}>Saca Setya</span>
              </span>
              <span className="block overflow-hidden pb-[0.2em] -mb-[0.2em]">
                <span className="hero-line italic" style={{ ['--d' as any]: '.28s' }}>Wardana<span className="text-signal not-italic">.</span></span>
              </span>
            </h1>

            <div className="hero-fade mt-9 grid md:grid-cols-[1fr_auto] gap-8 items-end max-w-3xl" style={{ ['--d' as any]: '.55s' }}>
              <p className="text-lg md:text-xl leading-relaxed text-ink-2 max-w-xl">
                Computer vision for robots, embedded electronics and PCB design. Now at NYCU, Taiwan, on a robot that picks cardiac stent boxes and on optical inspection of product surfaces.
              </p>
              <div className="flex flex-col items-start gap-3 shrink-0">
                <a
                  href="#projects"
                  onClick={(e) => { e.preventDefault(); goTo('projects'); }}
                  className="group inline-flex items-center gap-3 bg-ink text-paper pl-5 pr-4 py-3 font-mono text-xs uppercase tracking-[0.14em] hover:bg-signal hover:text-on-signal transition-colors"
                >
                  View projects <Arrow className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="/cv-saca-wardana.pdf" target="_blank" rel="noopener noreferrer" className="u-link font-mono text-xs uppercase tracking-[0.14em] pb-0.5">
                  Download CV ↓
                </a>
              </div>
            </div>
          </div>

          <figure className="hero-fade lg:col-span-4 relative w-full max-w-[340px] mx-auto lg:mx-0 lg:ml-auto" style={{ ['--d' as any]: '.35s' }}>
            <div className="relative">
              <div className="absolute inset-0 translate-x-4 translate-y-4 bg-signal" aria-hidden />
              <div className="relative aspect-[4/5] bg-paper-2 overflow-hidden">
                <img src="/saca-profile.jpg" alt="Saca Setya Wardana" className="w-full h-full object-cover object-top" />
              </div>
              <Seal />
            </div>
            <figcaption className="mt-7 flex justify-between">
              <Mono className="text-mute">Fig. 01</Mono>
              <Mono className="text-mute">S. S. Wardana</Mono>
            </figcaption>
          </figure>
        </div>

        {/* Title block, like the corner of a technical drawing */}
        <dl className="hero-fade mt-14 md:mt-20 grid grid-cols-2 lg:grid-cols-[170px_repeat(4,1fr)] tone-saffron bg-paper text-ink" style={{ ['--d' as any]: '.7s' }}>
          <div className="col-span-2 lg:col-span-1 bg-ink text-paper p-4 flex lg:flex-col justify-between gap-2">
            <Mono className="text-paper">Profile sheet</Mono>
            <span className="font-display italic text-2xl leading-none">SSW — 2027</span>
          </div>
          {SPECS.map((s) => (
            <div key={s.k} className="p-4 border-t border-l border-rule lg:border-t-0 first:border-l-0 [&:nth-child(2)]:border-l-0 lg:[&:nth-child(2)]:border-l">
              <dt><Mono className="text-mute">{s.k}</Mono></dt>
              <dd className="mt-1.5 text-[15px] font-medium leading-snug">{s.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}

// ─── Marquee + stats ────────────────────────────────────────────────────────

export function Marquee() {
  const items = ACHIEVEMENTS.map((a) => `${a.label} — ${a.detail.split(/[,:]/)[0]}`);
  return (
    <div className="marquee bg-ink text-paper overflow-hidden" role="region" aria-label="Award highlights">
      <div className="marquee-track flex w-max">
        {[0, 1].map((k) => (
          <ul key={k} aria-hidden={k === 1} className="flex shrink-0 items-center py-3.5 font-mono text-xs uppercase tracking-[0.16em]">
            {items.map((t) => (
              <li key={t} className="flex items-center">
                <span className="px-7 whitespace-nowrap">{t}</span>
                <span className="text-signal-glow" aria-hidden>✦</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

const Stat = ({ to, decimals = 0, label, note, cls = '', art }: { art?: React.ReactNode; to: number; decimals?: number; label: string; note: string; cls?: string }) => {
  const [ref, val] = useCountUp(to, decimals);
  return (
    <div className={`bg-paper text-ink px-6 md:px-10 py-9 md:py-12 ${cls}`}>
      <span ref={ref} className="font-display text-[clamp(3.4rem,8vw,6.2rem)] leading-none tabular-nums">{val}</span>
      <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em]">{label}</p>
      <p className="text-sm text-mute mt-1">{note}</p>
      <div className="mt-7">{art}</div>
    </div>
  );
};

export function Stats() {
  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-4">
        <Stat to={3.82} decimals={2} label="Cumulative GPA" note="91 credits, scale 4.00" cls="tone-saffron" art={<UnitMarks kind="line" n={0} values={EDUCATION.semesters.map((s) => s.ip)} />} />
        <Stat to={ACHIEVEMENTS.length} label="Awards" note="2025 – 2026" cls="tone-peach" art={<UnitMarks kind="medals" n={ACHIEVEMENTS.length} />} />
        <Stat to={PUBLICATIONS.length} label="Papers" note="1 journal article" cls="tone-cream" art={<UnitMarks kind="sheets" n={PUBLICATIONS.length} />} />
        <Stat to={PROJECTS.length + CURRENT.length} label="Projects" note="prototype to research" cls="tone-terra" art={<UnitMarks kind="blocks" n={PROJECTS.length + CURRENT.length} />} />
      </div>
    </div>
  );
}
