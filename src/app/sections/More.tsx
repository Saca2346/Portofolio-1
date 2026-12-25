import React, { useState } from 'react';
import { ACTIVITIES, CERTIFICATES, CERT_FILTERS, TRAINING_TIMELINE } from '../data/portfolio';
import type { Certificate } from '../data/portfolio';
import { PlugArt, RouteArt, SealArt } from '../components/Art';
import { getIcon } from '../components/iconMap';
import { Arrow, ArrowUpRight, Mono, Reveal, SectionShell } from '../components/Bits';

// ─── 08 Activities ──────────────────────────────────────────────────────────

const IconBox = ({ k, className = '' }: { k: string; className?: string }) => {
  const I = getIcon(k);
  return <span className={`grid place-items-center w-8 h-8 bg-signal text-on-signal ${className}`} aria-hidden><I className="w-[18px] h-[18px]" /></span>;
};

const LIVE = new Set(['Ongoing', 'Awardee']);

export function Activities() {
  return (
    <SectionShell tone="tone-peach" art={<RouteArt />} id="activities" index="08" total="10" title={<>Scholarships &amp; <em>activities</em></>} intro="Scholarships, programs and training that shaped how I work.">
      <ul className="border-t border-ink">
        {ACTIVITIES.map((a, i) => (
          <Reveal as="li" key={a.id} delay={(i % 3) * 50} className="grid md:grid-cols-[150px_1fr_150px] gap-x-8 gap-y-2 py-6 border-b border-rule">
            <Mono className="text-mute pt-1">{a.date}</Mono>
            <div className="min-w-0 relative pl-12">
              <IconBox k={a.iconKey} className="absolute left-0 top-0" />
              <h3 className="text-lg font-medium leading-snug">{a.title}</h3>
              <p className="text-sm text-ink-2 mt-0.5">{a.organizer}</p>
              <p className="text-sm text-mute mt-2.5 max-w-[60ch] leading-relaxed">{a.description}</p>
            </div>
            <div className="md:text-right md:pt-1.5">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em]">
                <span className={`w-1.5 h-1.5 ${LIVE.has(a.status) ? 'bg-signal' : 'bg-ink/40'}`} aria-hidden />
                {a.status}
              </span>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-mute mt-1">{a.type}</p>
            </div>
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-14">
        <Mono className="text-mute">Training &amp; exposure</Mono>
        <ul className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-ink">
          {TRAINING_TIMELINE.map((t) => (
            <li key={t.title} className="p-5 border-r border-b border-ink">
              <p className="font-medium text-[15px]">{t.title}</p>
              <p className="text-sm text-mute mt-1.5 leading-relaxed">{t.description}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </SectionShell>
  );
}

// ─── 09 Certificates ────────────────────────────────────────────────────────

export function Certificates({ onOpen }: { onOpen: (c: Certificate) => void }) {
  const [filter, setFilter] = useState<string>('All');
  const list = CERTIFICATES.filter((c) => filter === 'All' || c.category === filter);
  return (
    <SectionShell art={<SealArt />} id="certificates" index="09" total="10" title={<>Certificates &amp; <em>credentials</em></>} intro="Open a row to preview the certificate or verify it with the issuer.">
      <div role="tablist" aria-label="Filter certificates by category" className="flex flex-wrap gap-x-6 gap-y-2 border-b border-ink pb-3">
        {CERT_FILTERS.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`relative pb-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${filter === f ? 'text-ink' : 'text-mute hover:text-ink'}`}
          >
            {f}
            <span className={`absolute left-0 right-0 bottom-0 h-[2px] bg-signal transition-transform duration-300 origin-left ${filter === f ? 'scale-x-100' : 'scale-x-0'}`} />
          </button>
        ))}
        <span className="ml-auto font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
          {String(list.length).padStart(2, '0')} / {String(CERTIFICATES.length).padStart(2, '0')}
        </span>
      </div>

      <ul>
        {list.map((c) => (
          <li key={c.id}>
            <button
              onClick={() => onOpen(c)}
              className="group w-full text-left grid md:grid-cols-[130px_1fr_130px_28px] gap-x-6 gap-y-1 items-baseline py-4 px-1 md:px-3 border-b border-rule hover:bg-paper-2 transition-colors"
              aria-label={`View certificate: ${c.title}`}
            >
              <span className="font-mono text-[11px] text-mute">{c.date}</span>
              <span className="min-w-0 block relative pl-12">
                <IconBox k={c.iconKey} className="absolute left-0 top-0.5" />
                <span className="block text-[16px] font-medium leading-snug group-hover:underline decoration-signal decoration-2 underline-offset-4">{c.title}</span>
                <span className="block text-sm text-ink-2 mt-0.5">{c.issuer}</span>
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-mute md:text-right">{c.category}</span>
              <ArrowUpRight className="hidden md:block justify-self-end opacity-30 group-hover:opacity-100 group-hover:text-signal-deep transition-opacity" />
            </button>
          </li>
        ))}
      </ul>
      {list.length === 0 && (
        <p className="py-14 text-center font-display italic text-3xl text-mute">No certificates in this category yet.</p>
      )}
    </SectionShell>
  );
}

// ─── 10 Contact ─────────────────────────────────────────────────────────────

const EMAIL = 'saca.setya.2409357@students.um.ac.id';

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <label className="block">
    <Mono className="text-mute">{label}</Mono>
    {children}
  </label>
);

const inputCls =
  'mt-1 w-full bg-transparent border-0 border-b border-ink/50 px-0 py-2.5 text-base focus:outline-none focus:border-signal focus:border-b-2 placeholder:text-ink/60 rounded-none';

export function Contact() {
  return (
    <SectionShell tone="tone-terra" art={<PlugArt />} id="contact" index="10" total="10" title={<>Let&rsquo;s <em>talk</em></>}>
      <Reveal>
        <p className="font-display text-[clamp(2rem,4vw,3.1rem)] leading-[1.08] max-w-[22ch]">
          Looking for an E&amp;I maintenance internship, <em className="text-signal-deep">February to May 2027</em>.
        </p>
        <a
          href={`mailto:${EMAIL}`}
          className="group mt-8 inline-flex items-center gap-4 font-display text-[clamp(1.25rem,3.1vw,2.3rem)] leading-none border-b-2 border-ink pb-2 hover:text-signal-deep hover:border-signal transition-colors break-all"
        >
          {EMAIL}
          <Arrow className="w-7 h-7 shrink-0 group-hover:translate-x-1.5 transition-transform" />
        </a>
      </Reveal>

      <div className="mt-14 grid md:grid-cols-[1fr_1.1fr] gap-12">
        <Reveal delay={80}>
          <dl className="border-t border-ink">
            {[
              { k: 'Phone', v: '+62 812-4652-1669', href: 'tel:+6281246521669' },
              { k: 'Based in', v: 'Banyuwangi / Malang, Indonesia' },
              { k: 'LinkedIn', v: 'saca-setya-wardanaa', href: 'https://www.linkedin.com/in/saca-setya-wardanaa-9655b6359/', ext: true },
              { k: 'GitHub', v: 'Saca2346', href: 'https://github.com/Saca2346', ext: true },
            ].map((r) => (
              <div key={r.k} className="grid grid-cols-[96px_1fr] gap-4 py-4 border-b border-rule items-baseline">
                <dt><Mono className="text-mute">{r.k}</Mono></dt>
                <dd className="text-[15px]">
                  {r.href ? (
                    <a href={r.href} {...(r.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="u-link inline-flex items-center gap-1.5 pb-0.5">
                      {r.v}{r.ext && <ArrowUpRight />}
                    </a>
                  ) : r.v}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={160}>
          <form
            className="space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const name = String(f.get('name') || '');
              const email = String(f.get('email') || '');
              const message = String(f.get('message') || '');
              const subject = encodeURIComponent(`Message from ${name || 'portfolio visitor'}`);
              const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
              window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
            }}
          >
            <Field label="Name"><input name="name" type="text" required placeholder="Your name" className={inputCls} /></Field>
            <Field label="Email"><input name="email" type="email" required placeholder="you@example.com" className={inputCls} /></Field>
            <Field label="Message"><textarea name="message" rows={4} required placeholder="How can we work together?" className={`${inputCls} resize-none`} /></Field>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
              <button className="group inline-flex items-center gap-3 bg-ink text-paper pl-5 pr-4 py-3 font-mono text-xs uppercase tracking-[0.14em] hover:bg-signal hover:text-on-signal transition-colors">
                Send via email <Arrow className="group-hover:translate-x-1 transition-transform" />
              </button>
              <span className="text-xs text-mute">Opens your email app with the message pre-filled.</span>
            </div>
          </form>
        </Reveal>
      </div>
    </SectionShell>
  );
}

// ─── Footer ─────────────────────────────────────────────────────────────────

export function Footer() {
  return (
    <footer className="tone-saffron bg-paper text-ink overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 pt-14 md:pt-20">
        <p className="font-display italic text-[clamp(3rem,17vw,15.5rem)] leading-[0.82] tracking-[-0.03em] whitespace-nowrap -mb-[0.06em] select-none">
          Saca Wardana
        </p>
      </div>
      <div className="border-t border-ink/30 mt-8">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <Mono className="text-mute">© {new Date().getFullYear()} Saca Setya Wardana</Mono>
          <Mono className="text-mute">React · Tailwind · set in Instrument Serif and IBM Plex</Mono>
          <a
            href="#top"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="font-mono text-[11px] uppercase tracking-[0.14em] hover:text-signal-deep transition-colors"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
