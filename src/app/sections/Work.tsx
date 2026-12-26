import React from 'react';
import { ACHIEVEMENTS, CURRENT, PROJECTS, PUBLICATIONS } from '../data/portfolio';
import type { Project } from '../data/portfolio';
import {
  Activity, BellRing, BrainCircuit, Camera, ClipboardList, Cpu, Crosshair, Droplets, Fan, Flame, Grab, LayoutDashboard, ListChecks, Navigation, Power, Route, Ruler, ScanSearch, Send, ShieldCheck, Tags, Timer, Truck, ToggleRight, Waves, Wind,
} from 'lucide-react';
import { ArmArt, CaseArt, MedalArt, PapersArt, RankMedal } from '../components/Art';
import { Arrow, ArrowUpRight, Mono, Reveal, SectionShell } from '../components/Bits';

// ─── 01 Achievements ────────────────────────────────────────────────────────

export function Achievements({ onView }: { onView: (title: string, src: string) => void }) {
  return (
    <SectionShell art={<MedalArt />} id="achievements" index="01" total="10" title={<>Awards &amp; <em>recognition</em></>} intro="Competition results with their certificate numbers. Open a row to see the certificate.">
      <ul className="border-t border-ink">
        {ACHIEVEMENTS.map((a, i) => (
          <Reveal as="li" key={a.label} delay={i * 70}>
            <button
              type="button"
              disabled={!a.proof}
              onClick={() => a.proof && onView(`${a.label}, ${a.detail}`, a.proof)}
              className="group w-full text-left grid grid-cols-[1fr_96px] md:grid-cols-[48px_1fr_auto_172px] gap-x-6 gap-y-2 items-center py-6 md:py-7 px-1 md:px-3 border-b border-rule hover:bg-paper-2 transition-colors disabled:cursor-default"
              aria-label={a.proof ? `View certificate: ${a.label}, ${a.detail}` : undefined}
            >
              <span className="hidden md:block"><RankMedal label={a.label} /></span>
              <span className="min-w-0">
                <span className="block font-display text-[1.9rem] md:text-[2.25rem] leading-[1.02] group-hover:italic transition-all">{a.label}</span>
                <span className="block mt-2 text-[15px] text-ink-2">{a.detail}</span>
                <span className="md:hidden block mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-mute">{a.date}</span>
              </span>
              <span className="hidden md:block text-right">
                <span className="block font-mono text-[11px] uppercase tracking-[0.14em]">{a.date}</span>
                {a.number && <span className="block mt-1.5 font-mono text-[11px] text-mute max-w-[210px] ml-auto leading-snug">{a.number}</span>}
              </span>
              {a.proof ? (
                <span
                  className="no-save relative block aspect-[1.42/1] w-full overflow-hidden border border-ink/40 bg-paper-2"
                  onContextMenu={(e) => e.preventDefault()}
                >
                  <img
                    src={a.proof}
                    alt=""
                    loading="lazy"
                    draggable={false}
                    className="w-full h-full object-cover grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-[1.06] transition duration-500"
                  />
                  <span className="absolute right-0 bottom-0 bg-ink text-paper px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    View ↗
                  </span>
                </span>
              ) : <span />}
            </button>
          </Reveal>
        ))}
      </ul>
    </SectionShell>
  );
}

// ─── 03 Projects ────────────────────────────────────────────────────────────
// Three case studies, visuals first, then: outcome, role, objective, results, what is still open.
// Everything else stays a compact card.

type View = (title: string, src: string) => void;

const Figure = ({ im, tag, onView, className = '', h, cover = false }: {
  cover?: boolean;
  im: NonNullable<Project['images']>[number]; tag: string; onView: View; className?: string; h: string;
}) => (
  <figure className={`min-w-0 flex flex-col ${className}`}>
    <button
      type="button"
      onClick={() => onView(im.caption, im.src)}
      aria-label={`Enlarge figure: ${im.caption}`}
      className="group/fig block w-full border border-rule bg-white overflow-hidden"
      style={im.bg ? { background: im.bg } : undefined}
    >
      <img src={im.src} alt={im.alt} loading="lazy" className={`w-full ${h} ${cover ? 'object-cover' : 'object-contain'} transition-transform duration-500 group-hover/fig:scale-[1.03]`} />
    </button>
    <figcaption className="mt-2 text-[13px] leading-snug text-mute">
      <span className="font-mono text-ink">{tag}</span>&ensp;{im.caption}
    </figcaption>
  </figure>
);

const Fact = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="border-t border-ink pt-3">
    <dt className="text-[13px] font-medium text-signal-deep">{label}</dt>
    <dd className="mt-1.5 text-[15px] leading-relaxed text-ink-2">{children}</dd>
  </div>
);

/** Each case opens with its own colour plate, the same plates as on the GitHub profile. */
const PLATES = ['tone-terra', 'tone-maroon', 'tone-saffron', 'tone-terra'];

const ICONS = { Activity, BellRing, BrainCircuit, Camera, ClipboardList, Cpu, Crosshair, Droplets, Fan, Flame, Grab, LayoutDashboard, ListChecks, Navigation, Power, Route, Ruler, ScanSearch, Send, ShieldCheck, Tags, Timer, Truck, ToggleRight, Waves, Wind };

/** From input to output, in the order the signal travels. */
const Chain = ({ steps }: { steps: NonNullable<Project['chain']> }) => (
  <ol className="chain mt-6 grid sm:grid-flow-col sm:auto-cols-fr border border-rule bg-paper-2">
    {steps.map((s) => {
      const I = ICONS[s.icon as keyof typeof ICONS];
      return (
        <li key={s.label} className="relative flex sm:flex-col items-center sm:text-center gap-4 sm:gap-3 px-4 py-4 sm:py-6">
          <span className="grid place-items-center w-12 h-12 shrink-0 rounded-full bg-signal text-on-signal"><I className="w-6 h-6" strokeWidth={1.7} aria-hidden /></span>
          <span><span className="block font-display text-[1.35rem] leading-none">{s.label}</span><span className="block mt-1.5 text-[13px] leading-snug text-ink-2">{s.part}</span></span>
        </li>
      );
    })}
  </ol>
);

function CaseStudy({ p, n, onView }: { p: Project; n: number; onView: View }) {
  const [lead, ...rest] = p.images ?? [];
  return (
    <Reveal as="article" className="pb-16 md:pb-24 last:pb-0" aria-labelledby={`case-${n}`}>
      <div className={`${PLATES[(n - 1) % PLATES.length]} bg-paper text-ink flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 md:px-7 py-4`}>
        <span className="font-display text-[1.9rem] md:text-[2.3rem] leading-none">{p.name}</span>
        <span className="text-[14px] font-medium">{p.tag}</span>
      </div>
      <h3 id={`case-${n}`} className="font-display text-[clamp(2.1rem,4.1vw,3.4rem)] leading-[1] tracking-[-0.01em] mt-8 max-w-[20ch] text-balance">{p.title}</h3>
      <p className="mt-4 text-lg leading-relaxed text-ink-2 max-w-[58ch]">{p.description}</p>
      <p className="mt-4 inline-flex items-center gap-2 text-[14px] font-medium text-signal-deep">
        <span className="w-1.5 h-1.5 bg-signal shrink-0" aria-hidden /> {p.status}
      </p>

      {lead && <Figure cover im={lead} tag={`${n}a`} onView={onView} h="h-[260px] sm:h-[380px] lg:h-[460px]" className="mt-8" />}
      {p.chain && <Chain steps={p.chain} />}
      {rest.length > 0 && (
        <div className={`mt-4 grid gap-4 ${rest.length > 1 ? 'sm:grid-cols-2' : ''}`}>
          {rest.map((im, k) => (
            <Figure key={im.src} im={im} tag={`${n}${String.fromCharCode(98 + k)}`} onView={onView} h={rest.length > 1 ? 'h-[240px] md:h-[280px]' : 'h-[300px] md:h-[380px]'} />
          ))}
        </div>
      )}

      <dl className="mt-8 grid md:grid-cols-2 gap-x-8 gap-y-6">
        {p.role && <Fact label="My role">{p.role}</Fact>}
        {p.objective && <Fact label="Objective">{p.objective}</Fact>}
        {p.results && (
          <Fact label="Result">
            <ul className="space-y-2">
              {p.results.map((r) => <li key={r} className="pl-4 relative before:absolute before:left-0 before:top-[0.65em] before:w-1.5 before:h-px before:bg-ink">{r}</li>)}
            </ul>
          </Fact>
        )}
        <div className="space-y-6">
          {p.open && <Fact label="Still open">{p.open}</Fact>}
          <Fact label="Built with">{p.stack.join(', ')}</Fact>
          {p.url && <Fact label="Source code"><a href={p.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-signal-deep">{p.url.replace('https://', '')}</a></Fact>}
        </div>
      </dl>
    </Reveal>
  );
}

export function Projects({ onView }: { onView: View }) {
  const cases = PROJECTS.filter((p) => p.featured);
  const more = PROJECTS.filter((p) => !p.featured);
  return (
    <SectionShell art={<CaseArt />} id="projects" index="03" total="10" title={<>Selected <em>projects</em></>} intro="Four case studies: what each one does, what I did, and what is not proven yet. Open a figure to enlarge it.">
      {cases.map((p, i) => <CaseStudy key={p.name} p={p} n={i + 1} onView={onView} />)}

      <div className="mt-16 md:mt-24">
        <h3 className="font-display text-3xl md:text-4xl leading-none">More work</h3>
        <ul className="mt-6 grid sm:grid-cols-2 border-t border-l border-ink">
          {more.map((p) => (
            <li key={p.name} className="border-r border-b border-ink flex flex-col sm:last:odd:col-span-2">
              {p.images?.[0] && (
                <button type="button" onClick={() => onView(`${p.name}: ${p.images![0].caption}`, p.images![0].src)} aria-label={`Enlarge figure: ${p.name}`} className="block border-b border-ink bg-white overflow-hidden" style={{ background: p.images[0].bg }}>
                  <img src={p.images[0].src} alt={p.images[0].alt} loading="lazy" className="w-full h-52 object-contain hover:scale-[1.03] transition-transform duration-500" />
                </button>
              )}
              <div className="p-6 flex flex-col flex-1">
                <p className="text-[13px] text-mute">{p.name}</p>
                <h4 className="font-display text-[1.7rem] leading-[1.05] mt-2 text-balance">{p.title}</h4>
                <p className="mt-2.5 text-[13px] font-medium text-signal-deep">{p.status}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{p.description}</p>
                <p className="mt-auto pt-5 text-[13px] text-mute">{p.stack.join(', ')}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </SectionShell>
  );
}

// ─── 02 Current research ────────────────────────────────────────────────────

export function Current() {
  return (
    <SectionShell tone="tone-saffron" art={<ArmArt />} id="current" index="02" total="10" title={<>Current <em>research</em></>} intro="My two projects at NYCU, Taiwan. I describe my role only; technical details wait for my supervisor's approval.">
      <div className="space-y-14 md:space-y-20">
        {CURRENT.map((c) => (
          <Reveal as="article" key={c.name}>
            <div className="bg-ink text-paper flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 md:px-7 py-4">
              <span className="font-display text-[1.9rem] md:text-[2.3rem] leading-none">{c.name}</span>
              <span className="text-[14px] font-medium">{c.tag}</span>
            </div>
            <h3 className="font-display text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.02] tracking-[-0.01em] mt-7 max-w-[22ch] text-balance">{c.title}</h3>
            <p className="mt-4 text-lg leading-relaxed text-ink-2 max-w-[58ch]">{c.description}</p>
            <Chain steps={c.chain} />
            <dl className="mt-7"><Fact label="My role">{c.role}</Fact></dl>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}

// ─── 04 Papers ──────────────────────────────────────────────────────────────

export function Papers() {
  return (
    <SectionShell tone="tone-peach" art={<PapersArt />} id="papers" index="04" total="10" title={<>Papers &amp; <em>publications</em></>}>
      <ol className="border-t border-ink">
        {PUBLICATIONS.map((p, i) => (
          <Reveal as="li" key={p.title} delay={i * 60} className="grid md:grid-cols-[110px_1fr] gap-x-8 gap-y-3 py-7 border-b border-rule">
            <div className="flex md:flex-col items-baseline md:items-start gap-3 md:gap-2">
              <span className="font-display text-5xl leading-none text-ink/25">{p.year}</span>
              <Mono className={p.kind === 'Journal article' ? 'bg-ink text-paper px-2 py-1' : 'border border-ink/40 px-2 py-1'}>{p.kind}</Mono>
            </div>
            <div className="min-w-0">
              <h3 className="font-display text-[1.45rem] md:text-[1.7rem] leading-[1.15]">{p.title}</h3>
              <p className="mt-2.5 text-sm text-ink-2 leading-relaxed">{p.authors}</p>
              <p className="mt-1 text-sm text-mute italic">{p.venue}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                {p.note && (
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-signal-deep">
                    <span className="w-1.5 h-1.5 bg-signal" aria-hidden /> {p.note}
                  </span>
                )}
                {p.url && (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="u-link inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] pb-0.5">
                    DOI <ArrowUpRight />
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </SectionShell>
  );
}
