import { ArrowLeft, BadgeCheck, ExternalLink } from 'lucide-react';
import type { Certification } from '@/data/certifications';

export default function CertificatePreviewPage({ cert }: { cert: Certification }) {
  return (
    <main className="relative min-h-screen overflow-hidden px-5 py-10 sm:px-8 sm:py-14">
      <div aria-hidden className="pointer-events-none absolute left-1/4 top-0 h-80 w-80 rounded-full bg-violet-500/10 blur-[130px]" />
      <div className="relative mx-auto max-w-6xl">
        <a href="/#certifications" className="btn-secondary mb-8">
          <ArrowLeft className="h-4 w-4" />
          Back to Certifications
        </a>

        <header className="mb-7">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-cyan-300">Certificate Preview</p>
          <h1 className="mt-2 font-display text-2xl font-bold sm:text-3xl">{cert.title}</h1>
          <p className="mt-2 flex flex-wrap items-center gap-2 text-sm" style={{ color: 'var(--text-soft)' }}>
            <BadgeCheck className="h-4 w-4 text-violet-soft" />
            {cert.issuer} <span aria-hidden>·</span> {cert.date}
          </p>
        </header>

        <section className="glass-card overflow-hidden rounded-3xl p-3 sm:p-5" aria-label={`${cert.title} full-size image`}>
          <img src={cert.image} alt={`Full certificate: ${cert.title}`} className="mx-auto max-h-[78vh] w-full rounded-2xl bg-black/10 object-contain" />
        </section>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {cert.skills.map((skill) => (
              <span key={skill} className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 font-mono text-[10px] text-cyan-300">{skill}</span>
            ))}
          </div>
          {cert.verifyUrl && (
            <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              Verify Credential <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </main>
  );
}
