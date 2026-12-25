import React from 'react';
import { useInView } from '../lib/hooks';

type RevealProps = {
  as?: any;
  delay?: number;
  className?: string;
  children?: React.ReactNode;
} & Record<string, any>;

/** Fades and lifts its children in when scrolled into view. */
export const Reveal = ({ as: Tag = 'div', delay = 0, className = '', children, ...rest }: RevealProps) => {
  const [ref, seen] = useInView<HTMLElement>(0.12);
  return (
    <Tag
      ref={ref}
      className={`reveal ${seen ? 'in' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export const Mono = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <span className={`font-mono text-[11px] uppercase tracking-[0.14em] ${className}`}>{children}</span>
);

export const SectionShell = ({
  id, index, total, title, intro, art, tone = '', children,
}: {
  tone?: '' | 'tone-terra' | 'tone-saffron' | 'tone-peach'; id: string; index: string; total: string; title: React.ReactNode; intro?: string; art?: React.ReactNode; children: React.ReactNode;
}) => (
  <section id={id} className={`scroll-mt-14 bg-paper text-ink ${tone}`}>
    <div className="ruler" aria-hidden />
    <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-16 md:py-24 grid lg:grid-cols-[290px_1fr] gap-8 lg:gap-16">
      <header className="lg:sticky lg:top-24 self-start">
        <Reveal>
          <p className="flex items-center gap-3">
            <Mono className="text-signal-deep">{index}</Mono>
            <span className="h-px w-8 bg-ink/40" />
            <Mono className="text-mute">{total}</Mono>
          </p>
          <h2 className="font-display text-[clamp(2.6rem,4.6vw,3.7rem)] leading-[0.95] tracking-[-0.01em] mt-4 [&_em]:italic [&_em]:text-signal-deep">
            {title}
          </h2>
          {intro && <p className="mt-5 text-[15px] leading-relaxed text-ink-2 max-w-[30ch]">{intro}</p>}
          {art && <div className="art mt-8 lg:mt-12 w-40 lg:w-[232px]">{art}</div>}
        </Reveal>
      </header>
      <div className="min-w-0">{children}</div>
    </div>
  </section>
);

export const Arrow = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 16 16" fill="none" className={`w-4 h-4 ${className}`} aria-hidden>
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
  </svg>
);

export const ArrowUpRight = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 16 16" fill="none" className={`w-3.5 h-3.5 ${className}`} aria-hidden>
    <path d="M4 12L12 4M6 4h6v6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
  </svg>
);
