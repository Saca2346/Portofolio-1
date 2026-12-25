import React, { useState } from 'react';
import type { Certificate } from './data/portfolio';
import { Lightbox } from './components/Lightbox';
import { Mono } from './components/Bits';
import { Hero, Marquee, Nav, Stats } from './sections/Top';
import { Achievements, Current, Papers, Projects } from './sections/Work';
import { Education, Experience, Skills } from './sections/Profile';
import { Activities, Certificates, Contact, Footer } from './sections/More';

export default function App() {
  const [cert, setCert] = useState<Certificate | null>(null);
  const [proof, setProof] = useState<{ title: string; src: string; kicker?: string; note?: string; url?: string } | null>(null);

  return (
    <div className="grain min-h-screen bg-paper text-ink font-sans overflow-x-clip">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Achievements onView={(title, src) => setProof({ title, src })} />
        <Current />
        <Projects onView={(title, src) => setProof({ title, src, kicker: 'Figure', note: '' })} />
        <Papers />
        <Education />
        <Experience onView={(title, src, note, url) => setProof({ title, src, kicker: url ? 'Public post' : 'Photo', note, url })} />
        <Skills />
        <Activities />
        <Certificates onOpen={setCert} />
        <Contact />
      </main>
      <Footer />

      {proof && (
        <Lightbox title={proof.title} kicker={proof.kicker} src={proof.src} onClose={() => setProof(null)}>
          {proof.note !== '' && <p className="mt-3 text-sm text-mute">{proof.note ?? 'View only.'}</p>}
          {proof.url && (
            <a href={proof.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-[15px] underline underline-offset-4 hover:text-signal-deep">Open the original post</a>
          )}
        </Lightbox>
      )}

      {cert && (
        <Lightbox title={cert.title} src={cert.fileUrl} onClose={() => setCert(null)}>
          <p className="mt-1 text-[15px] text-ink-2">Issued by {cert.issuer}</p>
          <dl className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-5 border-t border-ink pt-5">
            <div><dt><Mono className="text-mute">Status</Mono></dt><dd className="mt-1.5 text-sm font-medium">{cert.status}</dd></div>
            <div><dt><Mono className="text-mute">Issue date</Mono></dt><dd className="mt-1.5 text-sm font-medium">{cert.date}</dd></div>
            <div><dt><Mono className="text-mute">Category</Mono></dt><dd className="mt-1.5 text-sm font-medium">{cert.category}</dd></div>
            <div>
              <dt><Mono className="text-mute">Credential ID</Mono></dt>
              <dd className="mt-1.5 text-sm font-mono">{cert.credentialId ?? <span className="text-mute italic font-sans">Pending</span>}</dd>
            </div>
          </dl>
          {cert.description && <p className="mt-6 text-[15px] leading-relaxed text-ink-2 max-w-prose">{cert.description}</p>}
          {cert.credentialId && cert.issuer.includes('Dicoding') && (
            <a
              href={`https://dicoding.com/certificates/${cert.credentialId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 border border-ink px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] hover:bg-ink hover:text-paper transition-colors"
            >
              Verify on Dicoding ↗
            </a>
          )}
        </Lightbox>
      )}
    </div>
  );
}
