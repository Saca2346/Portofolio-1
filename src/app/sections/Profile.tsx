import React from 'react';
import { EDUCATION, EXPERIENCE, FOCUS, SKILL_GROUPS } from '../data/portfolio';
import { Mono, Reveal, SectionShell } from '../components/Bits';
import { ArmArt, ChipArt, GaugeArt, LoopDemo, ScopeArt } from '../components/Art';
import { SkillChip } from '../components/SkillChip';
import { useInView } from '../lib/hooks';

// ─── 04 Focus ───────────────────────────────────────────────────────────────

const Tick = () => (
  <svg viewBox="0 0 20 20" className="w-[18px] h-[18px] shrink-0 mt-[3px]" fill="none" aria-hidden>
    <rect x="1" y="1" width="18" height="18" stroke="currentColor" strokeWidth="1.3" />
    <path d="M5 10.5l3.4 3.4L15 6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
  </svg>
);
const Open = () => (
  <svg viewBox="0 0 20 20" className="w-[18px] h-[18px] shrink-0 mt-[3px]" fill="none" aria-hidden>
    <rect x="1" y="1" width="18" height="18" stroke="currentColor" strokeWidth="1.3" strokeDasharray="3 2.5" />
  </svg>
);

export function Focus() {
  return (
    <SectionShell tone="tone-terra" art={<GaugeArt />} id="focus" index="04" total="10" title={<>Maintenance <em>focus</em></>} intro={FOCUS.intro}>
      <div className="grid md:grid-cols-2 border border-ink">
        <Reveal className="bg-ink text-paper p-7 md:p-9">
          <Mono className="text-signal-glow">In hand</Mono>
          <ul className="mt-6 space-y-4">
            {FOCUS.have.map((x) => (
              <li key={x} className="flex gap-3 text-[15px] leading-snug"><Tick />{x}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={100} className="p-7 md:p-9 border-t md:border-t-0 md:border-l border-ink">
          <Mono className="text-signal-deep">On the study plan</Mono>
          <ul className="mt-6 space-y-4 text-ink-2">
            {FOCUS.learning.map((x) => (
              <li key={x} className="flex gap-3 text-[15px] leading-snug"><Open />{x}</li>
            ))}
          </ul>
        </Reveal>
      </div>
      <LoopDemo />
    </SectionShell>
  );
}

// ─── 05 Education ───────────────────────────────────────────────────────────

const GpaChart = () => {
  const [ref, seen] = useInView<HTMLDivElement>(0.3);
  const W = 440, H = 220, L = 34, R = 18, T = 34, B = 40;
  const lo = 3.5, hi = 4.0;
  const data = EDUCATION.semesters;
  const x = (i: number) => L + 16 + (i * (W - L - R - 32)) / (data.length - 1);
  const y = (v: number) => T + ((hi - v) / (hi - lo)) * (H - T - B);
  const d = data.map((s, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(s.ip).toFixed(1)}`).join(' ');
  const grid = [3.5, 3.6, 3.7, 3.8, 3.9, 4.0];
  return (
    <div ref={ref} className={seen ? 'in' : ''}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto"
        role="img"
        aria-label={`Semester GPA: ${data.map((s) => `${s.label} ${s.ip.toFixed(2)}`).join(', ')}`}
      >
        {grid.map((g) => (
          <g key={g}>
            <line x1={L} x2={W - R} y1={y(g)} y2={y(g)} stroke="var(--color-rule)" strokeWidth="1" strokeDasharray={g === lo ? undefined : '2 4'} />
            <text x={L - 8} y={y(g) + 3.5} textAnchor="end" fontSize="11" className="font-mono" fill="var(--color-mute)">{g.toFixed(1)}</text>
          </g>
        ))}
        <path d={d} pathLength={1} fill="none" stroke="var(--color-ink)" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" className="draw-path" />
        {data.map((s, i) => (
          <g key={s.label} className="pop-dot" style={{ transitionDelay: `${0.35 + i * 0.28}s` }}>
            <circle cx={x(i)} cy={y(s.ip)} r="5.5" fill={i === data.length - 1 ? 'var(--color-signal)' : 'var(--color-paper)'} stroke="var(--color-ink)" strokeWidth="2" />
            <text x={x(i)} y={y(s.ip) - 14} textAnchor="middle" fontSize="13.5" fontWeight="500" className="font-mono" fill="var(--color-ink)">{s.ip.toFixed(2)}</text>
            <text x={x(i)} y={H - 12} textAnchor="middle" fontSize="12" className="font-mono" fill="var(--color-mute)">{s.label}</text>
          </g>
        ))}
      </svg>
    </div>
  );
};

export function Education() {
  return (
    <SectionShell art={<ScopeArt />} id="education" index="05" total="10" title={<>Education &amp; <em>coursework</em></>}>
      <div className="grid xl:grid-cols-[1.05fr_1fr] gap-12 xl:gap-14">
        <Reveal>
          <Mono className="text-signal-deep">{EDUCATION.period}</Mono>
          <h3 className="font-display text-3xl leading-tight mt-2">{EDUCATION.school}</h3>
          <p className="text-[15px] text-ink-2 mt-2 max-w-md">{EDUCATION.program}</p>

          <div className="mt-8 flex items-end gap-x-10 gap-y-4 flex-wrap">
            <div>
              <Mono className="text-mute">Cumulative GPA</Mono>
              <p className="font-display text-[6.5rem] leading-[0.85] mt-2">
                {EDUCATION.gpa}<span className="text-2xl text-mute font-sans"> / 4.00</span>
              </p>
            </div>
            <div className="pb-1">
              <Mono className="text-mute">Credits earned</Mono>
              <p className="font-display text-5xl leading-none mt-2">
                {EDUCATION.credits}<span className="text-lg text-mute font-sans"> SKS</span>
              </p>
            </div>
          </div>

          <div className="mt-10 border-t border-ink pt-5">
            <Mono className="text-mute">GPA per semester</Mono>
            <div className="mt-3"><GpaChart /></div>
            <p className="text-xs text-mute mt-2">Axis starts at 3.50. Source: official study record (Rekap Hasil Studi), Nov 2026.</p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <Mono className="text-mute">Coursework relevant to E&amp;I maintenance</Mono>
          <ul className="mt-5 border-t border-ink">
            {EDUCATION.courses.map((c) => (
              <li key={c.name} className="flex items-baseline gap-3 py-3 border-b border-rule">
                <span className="text-[15px]">{c.name}</span>
                <span className="flex-1 border-b border-dotted border-ink/30 -translate-y-[3px]" aria-hidden />
                <span className={`font-mono text-sm ${c.grade === 'A' ? 'font-medium text-signal-deep' : 'text-ink-2'}`}>{c.grade}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </SectionShell>
  );
}

// ─── 06 Experience ──────────────────────────────────────────────────────────

export function Experience({ onView }: { onView: (title: string, src: string, credit: string, url?: string) => void }) {
  return (
    <SectionShell tone="tone-saffron" art={<ArmArt />} id="experience" index="06" total="10" title={<>Hands-on <em>experience</em></>}>
      <ol>
        {EXPERIENCE.map((e, i) => (
          <Reveal as="li" key={e.role} delay={i * 80} className="grid md:grid-cols-[190px_1fr] gap-x-10 gap-y-3 pb-12 last:pb-0">
            <div className="md:text-right md:pt-2">
              <Mono className="text-signal-deep">{e.date}</Mono>
              <p className="text-sm text-ink-2 mt-1.5 leading-snug">{e.org}</p>
            </div>
            <div className="relative border-l border-ink pl-7 md:pl-10">
              <span className="absolute -left-[6px] top-3 w-[11px] h-[11px] bg-signal border border-ink" aria-hidden />
              <h3 className="font-display text-[1.9rem] md:text-[2.2rem] leading-[1.05]">{e.role}</h3>
              <ul className="mt-5 space-y-3">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-ink-2">
                    <span className="font-mono text-signal-deep select-none">—</span>{p}
                  </li>
                ))}
              </ul>
              {e.evidence && (
                <div className="mt-7 grid grid-cols-2 gap-4 max-w-[560px]">
                  {e.evidence.map((v) => (
                    <figure key={v.src} className={v.wide ? 'col-span-2' : undefined}>
                      <button type="button" onClick={() => onView(v.title, v.src, v.credit, v.url)} aria-label={`Enlarge photo: ${v.title}`} className="group block w-full border border-ink overflow-hidden">
                        <img src={v.src} alt={v.title} loading="lazy" className={`w-full ${v.wide ? 'aspect-[32/15]' : 'aspect-[4/5]'} object-cover transition-transform duration-500 group-hover:scale-[1.03]`} />
                      </button>
                      <figcaption className="mt-2 text-[13px] leading-snug text-mute">
                        <span className="text-ink">{v.title}</span><br />
                        {v.url ? <a href={v.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink">{v.credit}</a> : v.credit}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </ol>
    </SectionShell>
  );
}

// ─── 07 Skills ──────────────────────────────────────────────────────────────

export function Skills() {
  return (
    <SectionShell art={<ChipArt />} id="skills" index="07" total="10" title={<>Skills &amp; <em>tools</em></>} intro="Hover or tap an asterisk for how deep I take that tool.">
      <div className="grid sm:grid-cols-2 gap-x-12 gap-y-12">
        {SKILL_GROUPS.map((g, gi) => (
          <Reveal key={g.title} delay={(gi % 2) * 80}>
            <div className="flex items-baseline gap-3 border-b border-ink pb-2.5">
              <Mono className="text-signal-deep">{String.fromCharCode(65 + gi)}</Mono>
              <h3 className="font-display text-2xl leading-none">{g.title}</h3>
            </div>
            <ul className="flex flex-wrap gap-2 mt-5">
              {g.skills.map((s) => <SkillChip key={s.name} skill={s} />)}
            </ul>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
