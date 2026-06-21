import React, { useState, useEffect } from 'react';
import {
  Cpu, Code2, Wrench, PenTool, Printer, Shield, GraduationCap, Mail,
  ArrowRight, Download, ExternalLink, Github, Linkedin, MapPin, Phone,
  Monitor, CheckCircle2, Award, BadgeCheck, X, Search, Menu,
} from 'lucide-react';

// Data & Components
import {
  CERTIFICATES, CERT_FILTERS, SKILL_GROUPS, TRAINING_TIMELINE, ACTIVITIES,
} from './data/portfolio';
import type { Certificate } from './data/portfolio';
import { getIcon, getCategoryStyle, getStatusStyle, getHoverColor } from './components/iconMap';
import { SkillChip } from './components/SkillChip';
import { CredentialCard } from './components/CredentialCard';
import { ActivityCard } from './components/ActivityCard';

// ─── Reusable Components ────────────────────────────────────────────────────

const Badge = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <span className={`px-3 py-1.5 rounded-full text-xs font-medium border ${className}`}>
    {children}
  </span>
);

const BentoCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <div className={`bg-white border border-slate-200/60 rounded-[2rem] p-8 shadow-sm hover:shadow-md transition-all duration-300 group relative overflow-hidden ${className}`}>
    {children}
  </div>
);

const SectionHeading = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="mb-12 md:mb-16">
    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-4">{title}</h2>
    {subtitle && <p className="text-lg text-slate-500 max-w-2xl">{subtitle}</p>}
  </div>
);

// ─── Hero Stat Cards ────────────────────────────────────────────────────────

const HERO_STATS = [
  { label: 'Embedded Systems', value: 'ESP32 · STM32 · Arduino', iconKey: 'cpu' },
  { label: 'Web Development', value: 'React · Tailwind · JS', iconKey: 'code' },
  { label: 'English Program', value: 'LKP SEIZA 2019–2021', iconKey: 'languages' },
  { label: 'Certifications', value: `${CERTIFICATES.length}+ Credentials`, iconKey: 'badgeCheck' },
];

// ─── Navigation Links ────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: 'Expertise', href: '#expertise' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Training', href: '#training' },
  { label: 'Activities', href: '#activities' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
];

// ─── Main App ───────────────────────────────────────────────────────────────

export default function App() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const filteredCerts = CERTIFICATES.filter(cert =>
    activeFilter === 'All' || cert.category === activeFilter
  );

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900 overflow-x-hidden">

      {/* ── Sticky Navigation Bar ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-white/80 backdrop-blur-xl border-b border-slate-200/60 shadow-sm shadow-slate-200/30'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 flex items-center justify-between h-16 md:h-18">
          {/* Logo / Brand */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center gap-2.5 group"
          >
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 ${
              scrolled ? 'bg-slate-900 shadow-md' : 'bg-slate-900/10'
            }`}>
              <Cpu className={`w-4.5 h-4.5 transition-colors duration-300 ${
                scrolled ? 'text-white' : 'text-slate-900'
              }`} />
            </div>
            <span className={`font-bold text-lg tracking-tight transition-colors duration-300 ${
              scrolled ? 'text-slate-900' : 'text-slate-900'
            }`}>
              Saca<span className="text-blue-600">.</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className={`px-3.5 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:bg-slate-100 ${
                  scrolled ? 'text-slate-600 hover:text-slate-900' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }}
              className="ml-2 px-5 py-2.5 bg-slate-900 text-white rounded-full text-sm font-medium hover:bg-slate-800 transition-all active:scale-95 shadow-sm"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-xl hover:bg-slate-100 transition-colors text-slate-700"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-400 ease-in-out ${
            mobileMenuOpen
              ? 'max-h-[500px] opacity-100 border-b border-slate-200/60'
              : 'max-h-0 opacity-0'
          } bg-white/95 backdrop-blur-xl`}
        >
          <div className="px-6 py-4 space-y-1">
            {NAV_LINKS.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className="block px-4 py-3 rounded-xl text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-all"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }}
              className="block mt-2 text-center px-4 py-3 bg-slate-900 text-white rounded-xl text-sm font-medium hover:bg-slate-800 transition-all"
            >
              Hire Me
            </a>
          </div>
        </div>
      </nav>

      {/* ── Modal for Certificate Preview ── */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-opacity"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="bg-white rounded-3xl overflow-hidden max-w-5xl w-full flex flex-col relative shadow-2xl transform scale-100 transition-transform duration-300 max-h-[95vh]"
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute top-4 right-4 p-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full z-10 transition-colors"
              aria-label="Close certificate preview"
            >
              <X className="w-5 h-5"/>
            </button>

            {/* PDF Viewer or Fallback Placeholder */}
            {selectedCert.pdfUrl ? (
              <div className="w-full bg-slate-100 border-b border-slate-200" style={{ height: '65vh', minHeight: '400px' }}>
                <iframe
                  src={selectedCert.pdfUrl}
                  title={`Certificate: ${selectedCert.title}`}
                  className="w-full h-full"
                  style={{ border: 'none' }}
                />
              </div>
            ) : (
              <div className="aspect-[4/3] md:aspect-[16/9] bg-gradient-to-br from-slate-100 to-slate-200 relative flex flex-col items-center justify-center p-8 text-center border-b border-slate-200">
                {(() => {
                  const ModalIcon = getIcon(selectedCert.iconKey);
                  return (
                    <div className="w-20 h-20 rounded-2xl bg-white/80 border border-slate-200/60 flex items-center justify-center mb-6 shadow-sm">
                      <ModalIcon className="w-10 h-10 text-slate-400" />
                    </div>
                  );
                })()}
                <div className="max-w-lg">
                  <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">{selectedCert.title}</h3>
                  <p className="text-lg text-slate-500 font-medium">Issued by {selectedCert.issuer}</p>
                </div>
              </div>
            )}

            <div className="p-8 bg-white overflow-y-auto">
              {/* Title (shown when PDF viewer is active, since title is not in the placeholder) */}
              {selectedCert.pdfUrl && (
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-slate-800 mb-1">{selectedCert.title}</h3>
                  <p className="text-sm text-slate-500 font-medium">Issued by {selectedCert.issuer}</p>
                </div>
              )}

              {/* Status row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Status</p>
                  {(() => {
                    const sStyle = getStatusStyle(selectedCert.status);
                    return (
                      <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-sm font-medium ${sStyle.bg} ${sStyle.text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${sStyle.dot}`} />
                        {selectedCert.status}
                      </div>
                    );
                  })()}
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Issue Date</p>
                  <p className="text-sm font-medium text-slate-700">{selectedCert.date}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Category</p>
                  <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium border ${getCategoryStyle(selectedCert.category)}`}>
                    {selectedCert.category}
                  </span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Credential ID</p>
                  {selectedCert.credentialId ? (
                    <p className="text-sm font-mono text-slate-700 bg-slate-50 px-2 py-1 rounded inline-block border border-slate-200/60">
                      {selectedCert.credentialId}
                    </p>
                  ) : (
                    <p className="text-sm text-slate-400 italic">Credential pending</p>
                  )}
                </div>
              </div>

              {/* Description */}
              {selectedCert.description && (
                <div className="pt-6 border-t border-slate-100">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Description</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{selectedCert.description}</p>
                </div>
              )}

              {/* PDF Actions */}
              {selectedCert.pdfUrl && (
                <div className="pt-6 mt-6 border-t border-slate-100 flex flex-wrap gap-3">
                  <a
                    href={selectedCert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-full text-sm font-medium transition-colors shadow-sm"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Open PDF
                  </a>
                  {selectedCert.credentialId && selectedCert.issuer.includes('Dicoding') && (
                    <a
                      href={`https://dicoding.com/certificates/${selectedCert.credentialId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium transition-colors border border-emerald-200"
                    >
                      <BadgeCheck className="w-4 h-4" />
                      Verify on Dicoding
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── 1. Hero Section ── */}
      <section className="relative pt-24 md:pt-32 pb-16 md:pb-24 px-6 max-w-[1440px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 relative z-10">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-50 text-amber-600 rounded-full text-sm font-medium border border-amber-200/50 mb-2">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                Available for Internship & Freelance
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tighter leading-[1.1]">
                Saca Setya Wardana
              </h1>
              <h2 className="text-xl md:text-2xl text-blue-600 font-medium tracking-tight">
                Electronic Systems Engineering Technology Student
              </h2>
            </div>

            <p className="text-lg md:text-xl text-slate-500 max-w-lg leading-relaxed">
              Building practical solutions across embedded systems, web development, electronics repair, and intelligent hardware.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="#projects" className="inline-flex items-center justify-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-full font-medium hover:bg-slate-800 transition-all hover:shadow-lg hover:shadow-slate-900/20 active:scale-95">
                View Projects <ArrowRight className="w-4 h-4" />
              </a>
              <a href="/cv-saca-wardana.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-full font-medium hover:bg-slate-50 hover:border-slate-300 transition-all active:scale-95">
                <Download className="w-4 h-4" /> Download CV
              </a>
              <a href="#contact" className="inline-flex items-center justify-center gap-2 bg-blue-50 text-blue-600 border border-blue-100 px-8 py-4 rounded-full font-medium hover:bg-blue-100 transition-all active:scale-95">
                Contact Me
              </a>
            </div>

            {/* Hero Stat Cards */}
            <div className="grid grid-cols-2 gap-3 pt-4">
              {HERO_STATS.map((stat) => {
                const StatIcon = getIcon(stat.iconKey);
                return (
                  <div key={stat.label} className="flex items-center gap-3 bg-white border border-slate-200/60 rounded-2xl px-4 py-3.5 shadow-sm hover:shadow-md transition-all">
                    <div className="w-9 h-9 bg-slate-100 rounded-xl flex items-center justify-center shrink-0">
                      <StatIcon className="w-4 h-4 text-slate-600" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider truncate">{stat.label}</p>
                      <p className="text-sm font-medium text-slate-700 truncate">{stat.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Profile Photo Display */}
          <div className="relative h-[400px] md:h-[600px] w-full rounded-[2.5rem] border border-slate-200/60 overflow-hidden group shadow-lg bg-slate-50 flex items-center justify-center">
            {/* Soft decorative background glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.1)_0,transparent_100%)] z-0"></div>
            <img 
              src="/saca-profile.jpg" 
              alt="Saca Setya Wardana" 
              className="w-full h-full object-cover object-center relative z-10 transition-transform duration-700 group-hover:scale-[1.03]"
            />
            {/* Elegant overlay shadow */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-transparent opacity-80 z-20 transition-opacity duration-500 group-hover:opacity-65 pointer-events-none"></div>
            
            {/* Bottom floating badge */}
            <div className="absolute bottom-6 left-6 right-6 z-30 bg-white/90 backdrop-blur-md border border-white/20 rounded-2xl p-4 shadow-xl flex items-center justify-between transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Student &amp; Developer</p>
                <p className="text-sm font-bold text-slate-800">Saca Setya Wardana</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                <Cpu className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Bento Grid Overview ── */}
      <section id="expertise" className="py-16 md:py-24 px-6 max-w-[1440px] mx-auto scroll-mt-20">
        <SectionHeading
          title="Core Expertise"
          subtitle="A multidisciplinary approach blending software engineering with hardware architecture."
        />

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[minmax(180px,auto)]">
          {/* Embedded Systems */}
          <BentoCard className="md:col-span-2 md:row-span-2 bg-slate-900 text-white border-slate-800 hover:border-slate-700">
            <div className="absolute top-0 right-0 p-8 opacity-10 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
              <Cpu className="w-32 h-32" />
            </div>
            <div className="relative z-10 flex flex-col h-full">
              <Cpu className="w-10 h-10 text-amber-500 mb-6" />
              <h3 className="text-2xl font-bold mb-3">Embedded Systems</h3>
              <p className="text-slate-400 mb-8 max-w-sm">Designing and programming microcontroller-based solutions for automation, sensing, and robotics.</p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {['ESP32', 'STM32', 'Arduino', 'Sensors', 'C/C++'].map(t => (
                  <Badge key={t} className="bg-slate-800 text-slate-300 border-slate-700">{t}</Badge>
                ))}
              </div>
            </div>
          </BentoCard>

          {/* Web Development */}
          <BentoCard className="md:col-span-1 md:row-span-2 flex flex-col">
            <Code2 className="w-8 h-8 text-blue-600 mb-6 group-hover:-translate-y-1 transition-transform" />
            <h3 className="text-xl font-bold mb-3 text-slate-900">Web Development</h3>
            <p className="text-slate-500 text-sm mb-6 flex-grow">Building responsive, modern websites and applications for freelance clients.</p>
            <div className="flex flex-wrap gap-2 mt-auto">
              {['HTML/CSS', 'JavaScript', 'React', 'Tailwind'].map(t => (
                <Badge key={t} className="bg-slate-50 text-slate-600 border-slate-200">{t}</Badge>
              ))}
            </div>
          </BentoCard>

          {/* Electronics Repair */}
          <BentoCard className="md:col-span-1 md:row-span-1">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-amber-50 rounded-xl">
                <Wrench className="w-6 h-6 text-amber-600 group-hover:rotate-12 transition-transform" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Electronics Repair</h3>
            </div>
            <p className="text-slate-500 text-sm">Mobile phones, laptops, troubleshooting, and hardware assembly.</p>
          </BentoCard>

          {/* CAD & Mechanical */}
          <BentoCard className="md:col-span-1 md:row-span-1">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-blue-50 rounded-xl">
                <PenTool className="w-6 h-6 text-blue-600 group-hover:-rotate-12 transition-transform" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">CAD Design</h3>
            </div>
            <p className="text-slate-500 text-sm">Fusion 360 & SolidWorks prototyping.</p>
          </BentoCard>

          {/* Education */}
          <BentoCard className="md:col-span-2 md:row-span-1 flex items-center gap-6">
            <div className="hidden sm:flex flex-shrink-0 w-24 h-24 bg-slate-50 rounded-2xl border border-slate-200 items-center justify-center">
              <GraduationCap className="w-10 h-10 text-slate-400 group-hover:-translate-y-1 transition-transform" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-1">State University of Malang</h3>
              <p className="text-blue-600 font-medium mb-2">B.S. Electronic Systems Engineering Tech.</p>
              <div className="flex items-center gap-3">
                <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200">GPA 3.95</Badge>
                <span className="text-slate-500 text-sm">Undergraduate Student</span>
              </div>
            </div>
          </BentoCard>

          {/* 3D Printing */}
          <BentoCard className="md:col-span-1 md:row-span-1">
            <Printer className="w-8 h-8 text-slate-700 mb-4 group-hover:-translate-y-1 transition-transform" />
            <h3 className="text-lg font-bold text-slate-900 mb-2">3D Printing</h3>
            <p className="text-slate-500 text-sm">Creality Ender 3 Pro operation & maintenance.</p>
          </BentoCard>

          {/* AI & Cyber */}
          <BentoCard className="md:col-span-1 md:row-span-1 bg-gradient-to-br from-slate-900 to-slate-800 text-white border-transparent">
            <Shield className="w-8 h-8 text-amber-500 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-lg font-bold mb-2">AI & Security</h3>
            <p className="text-slate-400 text-sm">Cybersecurity & AI Mini Camp learning paths.</p>
          </BentoCard>
        </div>
      </section>

      {/* ── 3. Featured Projects ── */}
      <section id="projects" className="py-16 md:py-24 px-6 max-w-[1440px] mx-auto scroll-mt-20">
        <SectionHeading
          title="Featured Projects"
          subtitle="Real-world applications of hardware engineering, software development, and repair documentation."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Project 1 */}
          <div className="group rounded-[2rem] bg-white border border-slate-200/60 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-2 transition-all duration-300">
            <div className="h-48 bg-slate-100 relative overflow-hidden flex items-center justify-center border-b border-slate-100">
              <Cpu className="w-16 h-16 text-slate-300 group-hover:scale-110 transition-transform duration-700" />
            </div>
            <div className="p-8">
              <div className="mb-4 flex flex-wrap gap-2">
                <Badge className="bg-amber-50 text-amber-700 border-amber-200">Hardware</Badge>
                <Badge className="bg-slate-50 text-slate-600 border-slate-200">C++</Badge>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Embedded Prototype</h3>
              <p className="text-slate-500 mb-8 line-clamp-2">Microcontroller-based sensing and automation system designed for real-time environmental monitoring.</p>
              <button className="flex items-center gap-2 text-blue-600 font-medium group/btn">
                View Case Study <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Project 2 */}
          <div className="group rounded-[2rem] bg-white border border-slate-200/60 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-2 transition-all duration-300">
            <div className="h-48 bg-slate-100 relative overflow-hidden flex items-center justify-center border-b border-slate-100">
              <Monitor className="w-16 h-16 text-slate-300 group-hover:scale-110 transition-transform duration-700" />
            </div>
            <div className="p-8">
              <div className="mb-4 flex flex-wrap gap-2">
                <Badge className="bg-blue-50 text-blue-700 border-blue-200">Web Dev</Badge>
                <Badge className="bg-slate-50 text-slate-600 border-slate-200">React</Badge>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Freelance Client Web</h3>
              <p className="text-slate-500 mb-8 line-clamp-2">Responsive, performant website engineered to meet specific business and client conversion needs.</p>
              <button className="flex items-center gap-2 text-blue-600 font-medium group/btn">
                View Case Study <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Project 3 */}
          <div className="group rounded-[2rem] bg-white border border-slate-200/60 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-2 transition-all duration-300">
            <div className="h-48 bg-slate-100 relative overflow-hidden flex items-center justify-center border-b border-slate-100">
              <Wrench className="w-16 h-16 text-slate-300 group-hover:scale-110 transition-transform duration-700" />
            </div>
            <div className="p-8">
              <div className="mb-4 flex flex-wrap gap-2">
                <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200">Documentation</Badge>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Repair Diagnostics</h3>
              <p className="text-slate-500 mb-8 line-clamp-2">Comprehensive electronics repair, diagnosis, and hardware assembly workflow documentation.</p>
              <button className="flex items-center gap-2 text-blue-600 font-medium group/btn">
                View Case Study <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Technical Skills & Tools ── */}
      <section id="skills" className="py-16 md:py-24 px-6 max-w-[1440px] mx-auto border-t border-slate-200/60 scroll-mt-20">
        <SectionHeading
          title="Technical Skills & Tools"
          subtitle="A comprehensive toolkit spanning programming, hardware, web development, and design."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          {SKILL_GROUPS.map((group) => {
            const GroupIcon = getIcon(group.iconKey);
            const hover = getHoverColor(group.hoverColor);
            return (
              <div key={group.title} className="space-y-6 group">
                <div className={`w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center transition-all ${hover.iconBg}`}>
                  <GroupIcon className={`w-6 h-6 text-slate-700 transition-colors ${hover.iconText}`} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map(skill => (
                    <SkillChip key={skill.name} skill={skill} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── 5. Training & Exposure ── */}
      <section id="training" className="py-16 md:py-24 px-6 max-w-[1440px] mx-auto bg-slate-900 text-white rounded-[3rem] my-12 mx-4 md:mx-auto scroll-mt-20">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Training & Exposure</h2>
            <p className="text-slate-400">Continuous learning paths across software, AI, and cybersecurity.</p>
          </div>

          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-slate-800">
            {TRAINING_TIMELINE.map((item, idx) => (
              <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-slate-900 bg-slate-800 group-hover:bg-blue-500 group-hover:scale-110 transition-all text-slate-400 group-hover:text-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_0_4px_#0f172a] z-10">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800 transition-colors">
                  <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                  <p className="text-slate-400 text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. Scholarships, Events & Activities ── */}
      <section id="activities" className="py-16 md:py-24 px-6 max-w-[1440px] mx-auto border-t border-slate-200/60 scroll-mt-20">
        <SectionHeading
          title="Scholarships, Events & Activities"
          subtitle="Programs, training, and activities that shape my growth as an engineer and developer."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACTIVITIES.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </div>
      </section>

      {/* ── 7. Certificates & Credentials Gallery ── */}
      <section id="certificates" className="py-16 md:py-24 px-6 max-w-[1440px] mx-auto border-t border-slate-200/60 scroll-mt-20">
        <SectionHeading
          title="Certificates & Credentials"
          subtitle="A curated collection of learning achievements, technical training, and professional development certificates."
        />

        {/* Filter Chips */}
        <div className="flex flex-wrap gap-2 mb-10">
          {CERT_FILTERS.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              aria-label={`Filter certificates by ${filter}`}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCerts.map((cert) => (
            <CredentialCard
              key={cert.id}
              cert={cert}
              onClick={() => setSelectedCert(cert)}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredCerts.length === 0 && (
          <div className="py-20 text-center bg-white rounded-[2rem] border border-dashed border-slate-300">
            <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-slate-300" />
            </div>
            <p className="text-slate-500 font-medium mb-1">No certificates found</p>
            <p className="text-sm text-slate-400">Try selecting a different category filter.</p>
          </div>
        )}
      </section>

      {/* ── 8. Contact Section ── */}
      <section id="contact" className="py-16 md:py-24 px-6 max-w-[1440px] mx-auto border-t border-slate-200/60 scroll-mt-20">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <SectionHeading
              title="Let's build something."
              subtitle="Interested in collaborating or have an internship opportunity? Reach out."
            />

            <div className="space-y-6 mt-8">
              <a href="mailto:sacabwi777@gmail.com" className="flex items-center gap-4 text-slate-600 hover:text-blue-600 transition-colors group" aria-label="Send email">
                <div className="w-12 h-12 bg-white border border-slate-200 rounded-full flex items-center justify-center group-hover:border-blue-200 group-hover:bg-blue-50 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="font-medium text-lg">sacabwi777@gmail.com</span>
              </a>
              <a href="tel:+6281246521669" className="flex items-center gap-4 text-slate-600 hover:text-blue-600 transition-colors group">
                <div className="w-12 h-12 bg-white border border-slate-200 rounded-full flex items-center justify-center group-hover:border-blue-200 group-hover:bg-blue-50 transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <span className="font-medium text-lg">+62 812-4652-1669</span>
              </a>
              <div className="flex items-center gap-4 text-slate-600 group">
                <div className="w-12 h-12 bg-white border border-slate-200 rounded-full flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="font-medium text-lg">Malang, Indonesia</span>
              </div>
            </div>

            <div className="flex gap-4 mt-12">
              <a href="https://www.linkedin.com/in/saca-setya-wardana-9655b6359" target="_blank" rel="noopener noreferrer" className="p-4 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 hover:-translate-y-1 transition-all text-slate-700" aria-label="LinkedIn profile">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="https://github.com/Saca2346" target="_blank" rel="noopener noreferrer" className="p-4 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 hover:-translate-y-1 transition-all text-slate-700" aria-label="GitHub profile">
                <Github className="w-6 h-6" />
              </a>
              <a href="#" className="p-4 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 hover:-translate-y-1 transition-all text-slate-700" aria-label="External website">
                <ExternalLink className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-slate-200/60 shadow-xl shadow-slate-200/20">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-900 px-1">Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-900 px-1">Email</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-900 px-1">Message</label>
                <textarea
                  rows={4}
                  placeholder="How can we work together?"
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none"
                ></textarea>
              </div>
              <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-medium hover:bg-slate-800 transition-colors active:scale-[0.98]">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-8 text-center text-slate-500 text-sm border-t border-slate-200/60 mt-8">
        <p>© {new Date().getFullYear()} Saca Setya Wardana. Built with React & Tailwind CSS.</p>
      </footer>

    </div>
  );
}
