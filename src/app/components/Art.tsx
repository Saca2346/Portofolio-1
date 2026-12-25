import React, { useState } from 'react';
import { useInView } from '../lib/hooks';

/* Line illustrations. They use the section tokens, so each one follows its colour block. */
const ink = 'var(--color-ink)', sig = 'var(--color-signal)', p2 = 'var(--color-paper-2)', glow = 'var(--color-signal-glow)', paper = 'var(--color-paper)';

const Frame = ({ children, box = '0 0 240 200' }: { children: React.ReactNode; box?: string }) => (
  <svg viewBox={box} className="w-full h-auto overflow-visible" fill="none" stroke={ink} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" aria-hidden>{children}</svg>
);

export const MedalArt = () => (
  <Frame>
    <path d="M78 6h34l22 62-30 14z" fill={sig} /><path d="M162 6h-34l-22 62 30 14z" fill={p2} />
    <circle cx="120" cy="128" r="58" strokeWidth="9" strokeDasharray="7 8.18" strokeLinecap="butt" className="art-spin" />
    <circle cx="120" cy="128" r="52" fill={glow} /><circle cx="120" cy="128" r="40" />
    <path d="M120 100l8.2 17.7 19.4 2.4-14.300 13.300 3.700 19.200-17-9.500-17 9.500 3.700-19.200-14.300-13.300 19.400-2.400z" fill={paper} />
  </Frame>
);

export const CaseArt = () => <img src="/art/case.svg" alt="" width={252} height={214} className="w-full h-auto" loading="lazy" />;

export const PapersArt = () => (
  <Frame>
    <path d="M78 22h112v142H78z" fill={p2} transform="rotate(9 134 93)" /><path d="M58 24h112v142H58z" fill={p2} transform="rotate(3 114 95)" />
    <path d="M42 26h112v148H42z" fill={paper} />
    <path d="M56 44h62M56 54h84" strokeWidth="4" /><path d="M56 68h84M56 77h84M56 86h54" strokeWidth="1.500" />
    <path d="M58 98v56h82" /><path d="M66 146c14-4 18-34 32-36s18 18 38-6" stroke={sig} strokeWidth="3.500" className="art-draw" pathLength={1} />
  </Frame>
);

export const GaugeArt = () => (
  <Frame>
    <path d="M106 168h28v26h-28zM92 194h56" fill={p2} /><circle cx="120" cy="92" r="80" fill={p2} /><circle cx="120" cy="92" r="70" fill={paper} />
    <path d="M162 134a59 59 0 0 0 11-68" stroke={sig} strokeWidth="9" strokeLinecap="butt" />
    {Array.from({ length: 11 }, (_, i) => { const a = (135 + i * 27) * Math.PI / 180, r = i % 5 ? 56 : 51; return <path key={i} d={`M${120 + 63 * Math.cos(a)} ${92 + 63 * Math.sin(a)}L${120 + r * Math.cos(a)} ${92 + r * Math.sin(a)}`} />; })}
    <g className="art-needle" style={{ transformOrigin: '120px 92px' }}><path d="M120 104l-5-12 5-50 5 50z" fill={ink} /></g><circle cx="120" cy="92" r="6" fill={sig} />
    <text x="120" y="136" textAnchor="middle" fontSize="14" fill={ink} stroke="none" className="font-mono">mA</text>
  </Frame>
);

export const ScopeArt = () => (
  <Frame>
    <rect x="8" y="26" width="224" height="140" rx="8" fill={p2} /><rect x="22" y="40" width="142" height="110" fill={paper} />
    <path d="M50.400 40v110M78.800 40v110M107.200 40v110M135.600 40v110M22 67.500h142M22 95h142M22 122.500h142" strokeWidth="1" opacity=".35" />
    <path d="M22 95c9-44 18-44 28 0s18 44 28 0 18-44 28 0 18 44 28 0 18-44 30-6" stroke={sig} strokeWidth="4" className="art-draw" pathLength={1} />
    <circle cx="198" cy="64" r="16" fill={glow} /><path d="M198 64l7-10" /><circle cx="184" cy="104" r="7" /><circle cx="212" cy="104" r="7" />
    <circle cx="184" cy="136" r="8" fill={paper} /><circle cx="212" cy="136" r="8" fill={paper} /><circle cx="184" cy="136" r="2" fill={ink} /><circle cx="212" cy="136" r="2" fill={ink} /><path d="M40 166v12M200 166v12" strokeWidth="6" />
  </Frame>
);

export const ArmArt = () => (
  <Frame>
    <path d="M12 190h216" /><path d="M36 190l8-26h52l8 26z" fill={ink} /><rect x="152" y="160" width="58" height="30" fill={sig} /><path d="M152 172h58" />
    <g className="art-arm" style={{ transformOrigin: '70px 150px' }}>
      <path d="M70 150L92 66" stroke={ink} strokeWidth="28" /><path d="M70 150L92 66" stroke={p2} strokeWidth="23" />
      <path d="M92 66l82 22" stroke={ink} strokeWidth="23" /><path d="M92 66l82 22" stroke={p2} strokeWidth="18" />
      <path d="M176 88v26M163 134v-16h27v16" strokeWidth="6" />
      <circle cx="92" cy="66" r="19" fill={glow} /><circle cx="92" cy="66" r="6" fill={ink} /><circle cx="176" cy="88" r="13" fill={paper} /><circle cx="176" cy="88" r="4" fill={ink} />
    </g>
    <circle cx="70" cy="150" r="22" fill={glow} /><circle cx="70" cy="150" r="7" fill={ink} />
  </Frame>
);

const PINS = [70, 86, 102, 118, 134];
export const ChipArt = () => (
  <Frame>
    {PINS.map((y, i) => <g key={y}><path d={`M78 ${y}H${50 - i * 5}L${30 - i * 5} ${y + (i - 2) * 14}`} /><circle cx={27 - i * 5} cy={y + (i - 2) * 14 + (i - 2)} r="4" fill={i === 1 ? sig : paper} /><path d={`M162 ${y}h${28 + i * 5}l20 ${(i - 2) * 14}`} /><circle cx={213 + i * 5} cy={y + (i - 2) * 15} r="4" fill={i === 3 ? sig : paper} /></g>)}
    {[94, 107, 120, 133, 146].map((x) => <path key={x} d={`M${x} 60V38M${x} 144v22`} strokeWidth="4" />)}
    <rect x="78" y="58" width="84" height="88" fill={ink} /><circle cx="90" cy="70" r="4" fill={glow} stroke="none" /><rect x="98" y="80" width="44" height="44" fill={sig} stroke={paper} />
  </Frame>
);

/** Places from the profile: home, university, research internship. */
export const RouteArt = () => (
  <Frame box="0 0 240 230">
    <path d="M182 200H120L84 164V78l34-34h40" strokeWidth="7" stroke={p2} /><path d="M182 200H120L84 164V78l34-34h40" strokeDasharray="5 7" className="art-flow" />
    <circle cx="182" cy="200" r="10" fill={sig} /><circle cx="84" cy="136" r="10" fill={glow} /><circle cx="158" cy="44" r="10" fill={paper} /><circle cx="158" cy="44" r="4" fill={ink} />
    <g fill={ink} stroke="none" fontSize="14" fontWeight="600"><text x="182" y="224" textAnchor="middle">Banyuwangi</text><text x="102" y="141">Malang, UM</text><text x="158" y="24" textAnchor="middle">Hsinchu, NYCU</text></g>
  </Frame>
);

export const SealArt = () => (
  <Frame>
    <path d="M18 20h184v124H18z" fill={p2} /><path d="M28 30h164v104H28z" strokeWidth="1.500" /><path d="M66 52h88" strokeWidth="5" /><path d="M50 72h120M62 84h96M38 116h52" strokeWidth="1.500" />
    <path d="M150 142l-8 48 24-14 24 14-8-48" fill={sig} /><circle cx="166" cy="124" r="32" fill={glow} /><circle cx="166" cy="124" r="23" fill={paper} /><path d="M156 124l7 8 14-16" strokeWidth="4" />
  </Frame>
);

export const PlugArt = () => (
  <Frame>
    <path d="M0 100h26" strokeWidth="6" /><g className="art-plug"><path d="M26 74h34c16 0 24 12 24 26s-8 26-24 26H26z" fill={glow} /><path d="M84 88h24M84 112h24" strokeWidth="6" /></g>
    <path d="M214 74h-34c-16 0-30 8-30 26s14 26 30 26h34z" fill={p2} /><path d="M150 88h14M150 112h14" strokeWidth="6" /><path d="M214 100h26" strokeWidth="6" />
    <path d="M129 58v-18M112 62l-9-14M146 62l9-14M129 142v18M112 138l-9 14M146 138l9 14" stroke={sig} strokeWidth="3.500" className="art-blink" />
  </Frame>
);

/** Board traces between the name and the portrait. */
export const HeroTraces = () => (
  <svg viewBox="0 0 330 400" className="hidden xl:block absolute right-[-26px] top-2 w-[330px] h-[400px] pointer-events-none" fill="none" stroke="var(--color-ink)" strokeWidth="2" aria-hidden>
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i}>
        <path d={`M196 ${128 + i * 20}h${34 + i * 9}l${30 - i * 4} ${(i - 2) * 26}H330`} opacity=".6" />
        <path d={`M196 ${128 + i * 20}h${34 + i * 9}l${30 - i * 4} ${(i - 2) * 26}H330`} stroke="var(--color-signal)" strokeWidth="4" strokeDasharray="16 260" className="trace-pulse" style={{ animationDelay: `${i * -0.9}s` }} />
        <path d={`M${106 + i * 18} 118V${72 - (i % 2) * 22}l${(i - 2) * 9} -22`} opacity=".6" /><circle cx={106 + i * 18 + (i - 2) * 9} cy={45 - (i % 2) * 22} r="5" />
        <path d={`M${106 + i * 18} 222v${30 + (i % 2) * 20}l${(i - 2) * 9} 22`} opacity=".6" /><circle cx={106 + i * 18 + (i - 2) * 9} cy={279 + (i % 2) * 20} r="5" />
      </g>
    ))}
    <rect x="90" y="116" width="106" height="108" fill="var(--color-signal)" stroke="none" /><rect x="102" y="128" width="82" height="84" stroke="#3a0f0b" /><circle cx="113" cy="139" r="4" fill="#3a0f0b" stroke="none" />
    <path d="M118 170h12l8-20 12 40 8-20h12" stroke="#3a0f0b" strokeWidth="4" strokeLinejoin="round" />
  </svg>
);

/** One mark per item, so the picture shows the same number as the text. */
export const UnitMarks = ({ kind, n, values }: { kind: 'line' | 'medals' | 'sheets' | 'blocks'; n: number; values?: number[] }) => (
  <svg viewBox="0 0 150 90" className="w-[104px] md:w-[150px] h-auto" fill="none" stroke={ink} strokeWidth="2" aria-hidden>
    {kind === 'line' && values && (() => { const pt = values.map((v, i) => [10 + i * 32, 78 - (v - 3.5) * 132]); return <><path d={'M' + pt.map((p) => p.join(' ')).join('L')} strokeWidth="3" />{pt.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="7" fill={i === pt.length - 1 ? sig : p2} />)}</>; })()}
    {kind === 'medals' && Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${18 + i * 28} 0)`}><path d="M-7 12h14l-3 34h-8z" fill={i % 2 ? p2 : sig} /><circle cy="58" r="12" fill={glow} /></g>)}
    {kind === 'sheets' && Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${6 + i * 36} ${i % 2 ? 22 : 12})`}><path d="M0 0h20l9 9v44H0z" fill={i ? p2 : glow} /><path d="M6 20h16M6 28h16M6 36h10" strokeWidth="1.500" /></g>)}
    {kind === 'blocks' && Array.from({ length: n }, (_, i) => <rect key={i} x={24 + (i % 3) * 32} y={2 + Math.floor(i / 3) * 29} width="26" height="23" fill={i < 4 ? sig : 'none'} />)}
  </svg>
);

const RANK: Record<string, [string, string]> = { gold: ['#f6b13d', '1'], silver: ['#d8d3cb', '2'], bronze: ['#cf8450', '3'], none: ['none', ''] };
export const RankMedal = ({ label }: { label: string }) => {
  const k = /gold|1st/i.test(label) ? 'gold' : /silver/i.test(label) ? 'silver' : /3rd/i.test(label) ? 'bronze' : 'none';
  return (
    <svg viewBox="0 0 48 60" className="w-9 md:w-11 h-auto" stroke={ink} strokeWidth="2" strokeLinejoin="round" aria-hidden>
      <path d="M10 2h12l4 22-9 6z" fill={sig} /><path d="M38 2H26l-4 22 9 6z" fill={p2} /><circle cx="24" cy="40" r="17" fill={k === 'none' ? p2 : RANK[k][0]} />
      {k === 'none' ? <path d="M17 40l5 6 10-11" fill="none" strokeWidth="3" /> : <text x="24" y="47" textAnchor="middle" fontSize="20" fill="#3a0f0b" stroke="none" className="font-display">{RANK[k][1]}</text>}
    </svg>
  );
};

/** A small, honest demo: a two-wire level transmitter, scaled 4 to 20 mA. */
export function LoopDemo() {
  const [level, setLevel] = useState(62);
  const [broken, setBroken] = useState(false);
  const [ref, seen] = useInView<HTMLDivElement>(0.3);
  const mA = broken ? 0 : 4 + 0.16 * level;
  const state = broken ? 'Wire break: below 3.6 mA' : level < 20 ? 'Low-level alarm' : level > 90 ? 'High-level alarm' : 'Normal';
  const bad = state !== 'Normal';
  const h = 1.3 * (seen ? level : 0);
  return (
    <div ref={ref} className="tone-saffron bg-paper text-ink mt-5 grid md:grid-cols-[1.35fr_1fr] gap-8 p-6 md:p-9">
      <svg viewBox="0 0 420 220" className="w-full h-auto" fill="none" stroke={ink} strokeWidth="2.500" strokeLinejoin="round" role="img" aria-label={`Tank level ${level} percent, loop current ${mA.toFixed(1)} milliampere, ${state}`}>
        <rect x="14" y="40" width="110" height="150" rx="6" fill={p2} /><rect x="16" y={188 - h} width="106" height={h} fill={sig} stroke="none" className="transition-all duration-500" />
        <rect x="14" y="40" width="110" height="150" rx="6" /><path d="M124 158h16M34 24h70M69 24v16" />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M14 ${188 - i * 32.500}h10`} />)}
        <circle cx="166" cy="158" r="26" fill={paper} /><text x="166" y="164" textAnchor="middle" fontSize="18" fill={ink} stroke="none" className="font-mono">LT</text>
        <path d={broken ? 'M166 132V60h54M262 60h38' : 'M166 132V60h134'} strokeDasharray="9 7" className={broken ? '' : 'art-flow'} /><path d="M192 158h108" />
        {broken && <path d="M228 48l24 24M252 48l-24 24" stroke={sig} strokeWidth="5" />}
        <rect x="300" y="30" width="106" height="160" fill={ink} /><rect x="314" y="46" width="78" height="46" fill={paper} stroke="none" />
        <text x="353" y="70" textAnchor="middle" fontSize="22" fill={ink} stroke="none" className="font-mono">{mA.toFixed(1)}</text><text x="353" y="85" textAnchor="middle" fontSize="11" fill={ink} stroke="none" className="font-mono">mA</text>
        <circle cx="332" cy="118" r="8" fill={bad ? 'none' : p2} stroke={paper} /><circle cx="374" cy="118" r="8" fill={bad ? sig : 'none'} stroke={paper} /><text x="353" y="172" textAnchor="middle" fontSize="16" fill={paper} stroke="none" className="font-mono">PLC</text>
      </svg>
      <div className="flex flex-col">
        <h3 className="font-display text-3xl leading-none">Try a 4–20 mA loop</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-2">Move the tank level and watch the signal. 0% is 4 mA, 100% is 20 mA, so a broken wire can never look like an empty tank.</p>
        <label className="mt-5 block text-[14px] font-medium" htmlFor="loop-level">Tank level: <span className="font-mono">{level}%</span></label>
        <input id="loop-level" type="range" min={0} max={100} value={level} onChange={(e) => setLevel(+e.target.value)} className="loop-range mt-2 w-full" />
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <button type="button" onClick={() => setBroken((b) => !b)} aria-pressed={broken} className="bg-ink text-paper px-4 py-2.5 text-[14px] font-medium hover:bg-signal hover:text-on-signal transition-colors">{broken ? 'Reconnect the wire' : 'Break the wire'}</button>
          <p aria-live="polite" className={`text-[14px] font-medium ${bad ? 'text-signal-deep' : ''}`}>{state}</p>
        </div>
        <p className="mt-auto pt-5 text-[13px] text-mute">Simulation in the browser. Alarms at 20% and 90%.</p>
      </div>
    </div>
  );
}
