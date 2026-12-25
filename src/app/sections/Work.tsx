import React from 'react';
import { ACHIEVEMENTS, PROJECTS, PUBLICATIONS } from '../data/portfolio';
import { Arrow, ArrowUpRight, Mono, Reveal, SectionShell } from '../components/Bits';

// ─── 01 Achievements ────────────────────────────────────────────────────────

export function Achievements({ onView }: { onView: (title: string, src: string) => void }) {
  return (
    <SectionShell id="achievements" index="01" total="10" title={<>Awards &amp; <em>recognition</em></>} intro="Competition results with their certificate numbers. Open a row to see the certificate.">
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
              <span className="hidden md:block font-mono text-xs text-mute">{String(i + 1).padStart(2, '0')}</span>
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

// ─── 02 Projects ────────────────────────────────────────────────────────────

const SPANS = [
  'lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7',
  'lg:col-span-6', 'lg:col-span-6', 'lg:col-span-12',
];

export function Projects() {
  return (
    <SectionShell id="projects" index="02" total="10" title={<>Selected <em>projects</em></>} intro="Each project carries its real status: prototype, competition result or ongoing research.">
      <div className="grid grid-cols-12 gap-4">
        {PROJECTS.map((p, i) => {
          const dark = i === PROJECTS.length - 1;
          return (
            <Reveal key={p.title} delay={(i % 2) * 90} className={`col-span-12 md:col-span-6 ${SPANS[i] ?? 'lg:col-span-6'}`}>
              <article
                className={`group relative h-full flex flex-col p-6 md:p-8 border border-ink overflow-hidden transition-colors duration-300 ${
                  dark ? 'bg-ink text-paper' : 'bg-paper hover:bg-ink hover:text-paper'
                }`}
              >
                <span aria-hidden className="outline-num absolute -right-3 -bottom-10 font-display text-[11rem] leading-none opacity-[0.2] select-none pointer-events-none">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex items-center justify-between gap-4 relative">
                  <Mono className="opacity-60">P-{String(i + 1).padStart(2, '0')}</Mono>
                  <Mono className="opacity-60 text-right">{p.tag}</Mono>
                </div>
                {dark && (
                  <span aria-hidden className="hidden md:flex absolute right-10 top-1/2 -translate-y-1/2 rotate-[-6deg] flex-col items-center border-2 border-signal-glow text-signal-glow px-5 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-center leading-relaxed">
                    <span>Details withheld</span>
                    <span className="opacity-70 text-[10px]">pending supervisor approval</span>
                  </span>
                )}
                <h3 className="relative font-display text-[1.9rem] md:text-[2.2rem] leading-[1.02] mt-8 max-w-[22ch]">{p.title}</h3>
                <p className={`relative mt-3 flex items-start gap-2 font-mono text-[11px] uppercase tracking-[0.12em] ${
                  dark ? 'text-signal-glow' : 'text-signal-deep group-hover:text-signal-glow'
                } transition-colors`}>
                  <span className="mt-[5px] w-1.5 h-1.5 bg-current shrink-0" aria-hidden />
                  {p.status}
                </p>
                <p className="relative mt-5 text-[15px] leading-relaxed opacity-80 max-w-[52ch]">{p.description}</p>
                <p className="relative mt-auto pt-7 font-mono text-[11px] tracking-[0.04em] opacity-70 leading-relaxed">
                  {p.stack.join('  /  ')}
                </p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}

// ─── 03 Papers ──────────────────────────────────────────────────────────────

export function Papers() {
  return (
    <SectionShell id="papers" index="03" total="10" title={<>Papers &amp; <em>publications</em></>}>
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
