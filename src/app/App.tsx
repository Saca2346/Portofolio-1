import React, { useState, useEffect } from 'react';
import {
  Cpu, ArrowRight, Download, ExternalLink, Github, Linkedin, MapPin, Phone,
  Mail, CheckCircle2, BadgeCheck, X, Search, Menu, Trophy, Circle, Eye, FileText,
} from 'lucide-react';

// Data & Components
import {
  CERTIFICATES, CERT_FILTERS, SKILL_GROUPS, TRAINING_TIMELINE, ACTIVITIES,
  PROJECTS, FOCUS, ACHIEVEMENTS, EXPERIENCE, PAPERS, OWNER_AUTHOR_NAME,
} from './data/portfolio';
import type { Certificate } from './data/portfolio';
import { getIcon, getCategoryStyle, getStatusStyle } from './components/iconMap';
import { SkillChip } from './components/SkillChip';
import { CredentialCard } from './components/CredentialCard';
import { ActivityCard } from './components/ActivityCard';

// ─── Reusable pieces ────────────────────────────────────────────────────────

const Tag = ({ children, tone = 'plain' }: { children: React.ReactNode; tone?: 'plain' | 'accent' | 'ink' }) => {
  const tones = {
    plain: 'bg-white text-slate-600 border-slate-300',
    accent: 'bg-orange-50 text-orange-700 border-orange-300',
    ink: 'bg-slate-900 text-white border-slate-900',
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-medium border ${tones[tone]}`}>
      {children}
    </span>
  );
};

const Section = ({
  id, index, title, subtitle, children,
}: { id: string; index: string; title: string; subtitle?: string; children: React.ReactNode }) => (
  <section id={id} className="scroll-mt-16 px-6 py-14 md:py-20 max-w-[1200px] mx-auto">
    <div className="flex items-baseline gap-4 border-b-2 border-slate-900 pb-3 mb-8">
      <span className="font-mono text-sm text-orange-600 font-semibold">{index}</span>
      <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">{title}</h2>
    </div>
    {subtitle && <p className="text-slate-600 max-w-2xl -mt-4 mb-8">{subtitle}</p>}
    {children}
  </section>
);


// ─── View-only certificate viewer ───────────────────────────────────────────
// Shows a certificate without download controls. This only removes the normal ways to save it;
// it cannot stop screenshots or someone who inspects the page.

const ProtectedViewer = ({ src, title }: { src: string; title: string }) => {
  const isPdf = src.toLowerCase().endsWith('.pdf');
  const block = (e: React.SyntheticEvent) => e.preventDefault();
  return (
    <div className="no-save relative w-full bg-slate-100 border-b border-slate-200" onContextMenu={block}>
      {isPdf ? (
        <>
          <iframe
            src={`${src}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
            title={`Certificate: ${title}`}
            className="w-full"
            style={{ border: 'none', height: '65vh', minHeight: '400px' }}
          />
          <div className="absolute inset-0" onContextMenu={block} />
        </>
      ) : (
        <img
          src={src}
          alt={title}
          draggable={false}
          onDragStart={block}
          className="w-full max-h-[65vh] object-contain mx-auto"
        />
      )}
    </div>
  );
};

// ─── Navigation ─────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: 'Achievements', href: '#achievements' },
  { label: 'Papers', href: '#papers' },
  { label: 'Projects', href: '#projects' },
  { label: 'Focus', href: '#focus' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Activities', href: '#activities' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
];

// ─── Main App ───────────────────────────────────────────────────────────────

export default function App() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [viewer, setViewer] = useState<{ title: string; src: string } | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const filteredCerts = CERTIFICATES.filter(
    (cert) => activeFilter === 'All' || cert.category === activeFilter,
  );

  const SPECS = [
    { k: 'Program', v: 'D4 Electronic Systems Engineering Technology' },
    { k: 'Institution', v: 'Universitas Negeri Malang' },
    { k: 'GPA', v: '3.82 / 4.00' },
    { k: 'Target', v: 'E&I Maintenance internship, Feb–May 2027' },
  ];

  return (
    <div className="min-h-screen bg-[#F4F5F6] text-slate-900 font-sans selection:bg-orange-200 selection:text-slate-900 overflow-x-hidden">

      {/* ── Navigation ── */}
      <nav
        className={`fixed top-0 inset-x-0 z-40 bg-[#F4F5F6]/95 backdrop-blur border-b transition-colors ${
          scrolled ? 'border-slate-300' : 'border-transparent'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-6 h-14 flex items-center justify-between">
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center gap-2"
          >
            <span className="w-7 h-7 rounded bg-slate-900 text-white flex items-center justify-center">
              <Cpu className="w-4 h-4" />
            </span>
            <span className="font-mono text-sm font-semibold tracking-tight">SACA<span className="text-orange-600">/</span>WARDANA</span>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className="px-3 py-1.5 rounded text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/cv-saca-wardana.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 px-4 py-1.5 bg-slate-900 text-white rounded text-sm font-medium hover:bg-orange-600 transition-colors"
            >
              CV
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded hover:bg-slate-200 text-slate-700"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-300 px-6 py-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className="block py-2.5 text-sm text-slate-700 border-b border-slate-100 last:border-0"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* ── Certificate Modal ── */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="bg-white rounded-lg overflow-hidden max-w-5xl w-full flex flex-col relative shadow-2xl max-h-[95vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute top-3 right-3 p-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded z-10"
              aria-label="Close certificate preview"
            >
              <X className="w-5 h-5" />
            </button>

            {selectedCert.pdfUrl ? (
              <ProtectedViewer src={selectedCert.pdfUrl} title={selectedCert.title} />
            ) : (
              <div className="aspect-[16/9] bg-slate-100 flex flex-col items-center justify-center p-8 text-center border-b border-slate-200">
                {(() => {
                  const ModalIcon = getIcon(selectedCert.iconKey);
                  return (
                    <div className="w-16 h-16 rounded bg-white border border-slate-200 flex items-center justify-center mb-5">
                      <ModalIcon className="w-8 h-8 text-slate-400" />
                    </div>
                  );
                })()}
                <h3 className="text-2xl font-bold text-slate-800 mb-1">{selectedCert.title}</h3>
                <p className="text-slate-500">Issued by {selectedCert.issuer}</p>
              </div>
            )}

            <div className="p-6 bg-white overflow-y-auto">
              {selectedCert.pdfUrl && (
                <div className="mb-5">
                  <h3 className="text-xl font-bold text-slate-800 mb-1">{selectedCert.title}</h3>
                  <p className="text-sm text-slate-500">Issued by {selectedCert.issuer}</p>
                </div>
              )}

              <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-5">
                <div>
                  <p className="font-mono text-[11px] text-slate-400 uppercase tracking-wider mb-1">Status</p>
                  {(() => {
                    const sStyle = getStatusStyle(selectedCert.status);
                    return (
                      <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-sm font-medium ${sStyle.bg} ${sStyle.text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${sStyle.dot}`} />
                        {selectedCert.status}
                      </div>
                    );
                  })()}
                </div>
                <div>
                  <p className="font-mono text-[11px] text-slate-400 uppercase tracking-wider mb-1">Issue date</p>
                  <p className="text-sm font-medium text-slate-700">{selectedCert.date}</p>
                </div>
                <div>
                  <p className="font-mono text-[11px] text-slate-400 uppercase tracking-wider mb-1">Category</p>
                  <span className={`inline-flex px-2.5 py-1 rounded text-xs font-medium border ${getCategoryStyle(selectedCert.category)}`}>
                    {selectedCert.category}
                  </span>
                </div>
                <div>
                  <p className="font-mono text-[11px] text-slate-400 uppercase tracking-wider mb-1">Credential ID</p>
                  {selectedCert.credentialId ? (
                    <p className="text-sm font-mono text-slate-700 bg-slate-50 px-2 py-1 rounded inline-block border border-slate-200">
                      {selectedCert.credentialId}
                    </p>
                  ) : (
                    <p className="text-sm text-slate-400 italic">Credential pending</p>
                  )}
                </div>
              </div>

              {selectedCert.description && (
                <div className="pt-5 border-t border-slate-100">
                  <p className="font-mono text-[11px] text-slate-400 uppercase tracking-wider mb-2">Description</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{selectedCert.description}</p>
                </div>
              )}

              {selectedCert.pdfUrl && (
                <div className="pt-5 mt-5 border-t border-slate-100 flex flex-wrap gap-3">
                  {selectedCert.credentialId && selectedCert.issuer.includes('Dicoding') && (
                    <a
                      href={`https://dicoding.com/certificates/${selectedCert.credentialId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded text-sm font-medium border border-emerald-200"
                    >
                      <BadgeCheck className="w-4 h-4" /> Verify on Dicoding
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Achievement certificate viewer ── */}
      {viewer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60" onClick={() => setViewer(null)}>
          <div className="bg-white rounded-lg overflow-hidden max-w-4xl w-full relative shadow-2xl max-h-[95vh]" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setViewer(null)} className="absolute top-3 right-3 p-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded z-10" aria-label="Close">
              <X className="w-5 h-5" />
            </button>
            <ProtectedViewer src={viewer.src} title={viewer.title} />
            <div className="p-4">
              <h3 className="font-bold text-slate-900">{viewer.title}</h3>
              <p className="text-xs text-slate-400 mt-1">View only.</p>
            </div>
          </div>
        </div>
      )}

      {/* ── Hero ── */}
      <header className="pt-24 md:pt-28 pb-10 px-6 max-w-[1200px] mx-auto">
        <div className="grid lg:grid-cols-[1.25fr_1fr] gap-10 lg:gap-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-slate-700 bg-white border border-slate-300 rounded px-2.5 py-1 mb-6">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              OPEN FOR INTERNSHIP · FEB–MAY 2027
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[1.02] text-slate-900">
              Saca Setya<br />Wardana
            </h1>
            <p className="mt-4 text-lg md:text-xl text-orange-600 font-semibold tracking-tight">
              Electronic Systems Engineering · E&amp;I Maintenance
            </p>
            <p className="mt-5 text-lg text-slate-600 max-w-xl leading-relaxed">
              Electronics repair, PLC automation, embedded monitoring and computer-vision inspection: from the sensor in the field to a dashboard you can read, with safety first.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                onClick={(e) => { e.preventDefault(); handleNavClick('#projects'); }}
                className="inline-flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded font-medium hover:bg-orange-600 transition-colors"
              >
                View projects <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/cv-saca-wardana.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-slate-800 border border-slate-300 px-6 py-3 rounded font-medium hover:border-slate-900 transition-colors"
              >
                <Download className="w-4 h-4" /> Download CV
              </a>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded font-medium text-slate-700 hover:text-orange-600 transition-colors"
              >
                Contact
              </a>
            </div>
          </div>

          {/* Photo with drawing-style corner marks */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-slate-900" />
            <div className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-slate-900" />
            <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-slate-900" />
            <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-slate-900" />
            <div className="aspect-[4/5] bg-slate-200 overflow-hidden rounded-sm">
              <img
                src="/saca-profile.jpg"
                alt="Saca Setya Wardana"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Spec strip */}
        <dl className="mt-12 grid grid-cols-2 lg:grid-cols-4 border border-slate-300 bg-white rounded divide-slate-300 divide-x divide-y lg:divide-y-0">
          {SPECS.map((s) => (
            <div key={s.k} className="p-4">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-1">{s.k}</dt>
              <dd className="text-sm font-semibold text-slate-800 leading-snug">{s.v}</dd>
            </div>
          ))}
        </dl>
      </header>

      {/* ── 01 Achievements ── */}
      <Section id="achievements" index="01" title="Achievements">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ACHIEVEMENTS.map((a) => (
            <div key={a.label} className="bg-white border border-slate-300 rounded p-5 flex flex-col">
              <Trophy className="w-5 h-5 text-orange-600 mb-4" />
              <h3 className="font-bold text-slate-900 leading-snug">{a.label}</h3>
              <p className="text-sm text-slate-600 mt-2">{a.detail}</p>
              {a.number && <p className="font-mono text-[11px] text-slate-500 mt-3 break-words">{a.number}</p>}
              <div className="mt-auto pt-4 flex items-center justify-between">
                <p className="font-mono text-xs text-slate-400">{a.date}</p>
                {a.proof && (
                  <button
                    onClick={() => setViewer({ title: a.label, src: a.proof! })}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-orange-700 hover:text-slate-900"
                  >
                    <Eye className="w-3.5 h-3.5" /> View certificate
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── 02 Papers ── */}
      <Section
        id="papers"
        index="02"
        title="Papers"
        subtitle="Competition and conference manuscripts behind the results above. None is listed as a journal publication until it is officially published."
      >
        <ol className="divide-y divide-slate-200 border-y border-slate-300 bg-white">
          {PAPERS.map((p) => {
            const [before, after] = p.authors.split(OWNER_AUTHOR_NAME);
            return (
              <li key={p.title} className="flex gap-4 p-5">
                <FileText className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <h3 className="font-bold text-slate-900 leading-snug">{p.title}</h3>
                  <p className="text-sm text-slate-600 mt-1">
                    {after === undefined ? p.authors : (<>{before}<span className="font-semibold text-slate-900">{OWNER_AUTHOR_NAME}</span>{after}</>)}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 mt-3">
                    <span className="font-mono text-xs text-slate-500">{p.venue} · {p.year}</span>
                    {p.result && <Tag tone="accent">{p.result}</Tag>}
                    <Tag>{p.status}</Tag>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </Section>

      {/* ── 03 Projects ── */}
      <Section
        id="projects"
        index="03"
        title="Projects"
        subtitle="Each project carries its real status: prototype, competition result, or ongoing research."
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROJECTS.map((project) => {
            const ProjectIcon = getIcon(project.iconKey);
            return (
              <article
                key={project.title}
                className="group flex flex-col bg-white border border-slate-300 rounded hover:border-slate-900 transition-colors"
              >
                <div className="flex items-center justify-between px-5 pt-5">
                  <div className="w-10 h-10 rounded bg-slate-100 group-hover:bg-orange-50 flex items-center justify-center transition-colors">
                    <ProjectIcon className="w-5 h-5 text-slate-600 group-hover:text-orange-600 transition-colors" />
                  </div>
                  <Tag>{project.tag}</Tag>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-slate-900 leading-snug mb-2">{project.title}</h3>
                  <div className="mb-3"><Tag tone="accent">{project.status}</Tag></div>
                  <p className="text-sm text-slate-600 leading-relaxed flex-1">{project.description}</p>
                  <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-slate-100">
                    {project.stack.map((s) => <Tag key={s}>{s}</Tag>)}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      {/* ── 04 Focus ── */}
      <Section id="focus" index="04" title={FOCUS.title} subtitle={FOCUS.intro}>
        <div className="grid md:grid-cols-2 gap-5">
          <div className="bg-white border border-slate-300 rounded p-6">
            <h3 className="font-mono text-xs uppercase tracking-wider text-slate-500 mb-4">Already done</h3>
            <ul className="space-y-3 text-slate-700">
              {FOCUS.have.map((x) => (
                <li key={x} className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />{x}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white border border-dashed border-slate-400 rounded p-6">
            <h3 className="font-mono text-xs uppercase tracking-wider text-slate-500 mb-4">Currently learning</h3>
            <ul className="space-y-3 text-slate-700">
              {FOCUS.learning.map((x) => (
                <li key={x} className="flex gap-3">
                  <Circle className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />{x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* ── 05 Experience ── */}
      <Section id="experience" index="05" title="Experience">
        <div className="space-y-5">
          {EXPERIENCE.map((e) => (
            <div key={e.role} className="grid md:grid-cols-[220px_1fr] gap-3 md:gap-8 bg-white border border-slate-300 rounded p-6">
              <div>
                <p className="font-mono text-xs text-orange-600 font-semibold">{e.date}</p>
                <p className="text-sm text-slate-500 mt-1">{e.org}</p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{e.role}</h3>
                <ul className="space-y-2 text-slate-600 text-sm leading-relaxed">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-3"><span className="mt-2 w-1.5 h-1.5 bg-slate-900 shrink-0" />{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── 06 Skills ── */}
      <Section id="skills" index="06" title="Technical Skills & Tools">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_GROUPS.map((group) => {
            const GroupIcon = getIcon(group.iconKey);
            return (
              <div key={group.title} className="bg-white border border-slate-300 rounded p-5">
                <div className="flex items-center gap-3 mb-4">
                  <GroupIcon className="w-5 h-5 text-orange-600" />
                  <h3 className="font-bold text-slate-900">{group.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => <SkillChip key={skill.name} skill={skill} />)}
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* ── 07 Activities & Scholarships ── */}
      <Section
        id="activities"
        index="07"
        title="Scholarships, Events & Activities"
        subtitle="Scholarships, programs and training that shaped my growth as an engineer."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ACTIVITIES.map((activity) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              onViewProof={(a) => setViewer({ title: a.title, src: a.proof! })}
            />
          ))}
        </div>

        <div className="mt-10">
          <h3 className="font-mono text-xs uppercase tracking-wider text-slate-500 mb-4">Training &amp; exposure</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-300 border border-slate-300 rounded overflow-hidden">
            {TRAINING_TIMELINE.map((item) => (
              <div key={item.title} className="bg-white p-4">
                <p className="font-semibold text-slate-900 text-sm">{item.title}</p>
                <p className="text-xs text-slate-500 mt-1">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── 08 Certificates ── */}
      <Section
        id="certificates"
        index="08"
        title="Certificates & Credentials"
        subtitle="Open a card to preview the certificate or verify it with the issuer."
      >
        <div className="flex flex-wrap gap-2 mb-8">
          {CERT_FILTERS.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              aria-label={`Filter certificates by ${filter}`}
              className={`px-4 py-1.5 rounded text-sm font-medium border transition-colors ${
                activeFilter === filter
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-600 border-slate-300 hover:border-slate-900'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCerts.map((cert) => (
            <CredentialCard key={cert.id} cert={cert} onClick={() => setSelectedCert(cert)} />
          ))}
        </div>

        {filteredCerts.length === 0 && (
          <div className="py-16 text-center bg-white rounded border border-dashed border-slate-300">
            <Search className="w-8 h-8 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500 font-medium">No certificates found</p>
            <p className="text-sm text-slate-400">Try a different category.</p>
          </div>
        )}
      </Section>

      {/* ── 09 Contact ── */}
      <Section id="contact" index="09" title="Contact">
        <div className="grid lg:grid-cols-2 gap-10">
          <div>
            <p className="text-xl text-slate-800 font-semibold max-w-md">
              Looking for an E&amp;I Maintenance internship, February to May 2027. Reach out for opportunities or collaboration.
            </p>
            <div className="mt-8 space-y-4">
              <a href="mailto:sacabwi777@gmail.com" className="flex items-center gap-4 text-slate-700 hover:text-orange-600 transition-colors" aria-label="Send email">
                <span className="w-11 h-11 bg-white border border-slate-300 rounded flex items-center justify-center"><Mail className="w-5 h-5" /></span>
                <span className="font-medium">sacabwi777@gmail.com</span>
              </a>
              <a href="tel:+6281246521669" className="flex items-center gap-4 text-slate-700 hover:text-orange-600 transition-colors">
                <span className="w-11 h-11 bg-white border border-slate-300 rounded flex items-center justify-center"><Phone className="w-5 h-5" /></span>
                <span className="font-medium">+62 812-4652-1669</span>
              </a>
              <div className="flex items-center gap-4 text-slate-700">
                <span className="w-11 h-11 bg-white border border-slate-300 rounded flex items-center justify-center"><MapPin className="w-5 h-5" /></span>
                <span className="font-medium">Banyuwangi / Malang, Indonesia</span>
              </div>
            </div>
            <div className="flex gap-3 mt-8">
              <a href="https://www.linkedin.com/in/saca-setya-wardana-9655b6359" target="_blank" rel="noopener noreferrer" className="p-3 bg-white border border-slate-300 rounded hover:border-slate-900 transition-colors" aria-label="LinkedIn profile">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://github.com/Saca2346" target="_blank" rel="noopener noreferrer" className="p-3 bg-white border border-slate-300 rounded hover:border-slate-900 transition-colors" aria-label="GitHub profile">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          <form
            className="bg-white border border-slate-300 rounded p-6 space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const name = String(f.get('name') || '');
              const email = String(f.get('email') || '');
              const message = String(f.get('message') || '');
              const subject = encodeURIComponent(`Message from ${name || 'portfolio visitor'}`);
              const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
              window.location.href = `mailto:sacabwi777@gmail.com?subject=${subject}&body=${body}`;
            }}
          >
            {[
              { label: 'Name', name: 'name', type: 'text', ph: 'Your name' },
              { label: 'Email', name: 'email', type: 'email', ph: 'you@example.com' },
            ].map((f) => (
              <div key={f.name} className="space-y-1.5">
                <label className="font-mono text-[11px] uppercase tracking-wider text-slate-500">{f.label}</label>
                <input
                  type={f.type}
                  name={f.name}
                  required
                  placeholder={f.ph}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded focus:outline-none focus:border-slate-900 focus:ring-2 focus:ring-orange-500/20"
                />
              </div>
            ))}
            <div className="space-y-1.5">
              <label className="font-mono text-[11px] uppercase tracking-wider text-slate-500">Message</label>
              <textarea
                rows={4}
                name="message"
                required
                placeholder="How can we work together?"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded focus:outline-none focus:border-slate-900 focus:ring-2 focus:ring-orange-500/20 resize-none"
              />
            </div>
            <button className="w-full py-3 bg-slate-900 text-white rounded font-medium hover:bg-orange-600 transition-colors">
              Send via email
            </button>
            <p className="text-xs text-slate-400 text-center">Opens your email app with the message pre-filled.</p>
          </form>
        </div>
      </Section>

      <footer className="border-t border-slate-300 mt-8">
        <div className="max-w-[1200px] mx-auto px-6 py-6 flex flex-col sm:flex-row justify-between gap-2 text-xs text-slate-500 font-mono">
          <p>© {new Date().getFullYear()} Saca Setya Wardana</p>
          <p>React · Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}
