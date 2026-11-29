import { motion } from 'framer-motion';
import { BadgeCheck, ExternalLink, Maximize2 } from 'lucide-react';
import { certifications, type Certification } from '@/data/certifications';
import SectionHeading from '@/components/SectionHeading';

function CertCard({
  cert,
}: {
  cert: Certification;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-3xl glass-card transition-shadow duration-300 hover:shadow-glow-violet"
    >
      <a
        href={`/certificates/${cert.id}`}
        className="block w-full text-left"
        aria-label={`Open certificate preview for ${cert.title}`}
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={cert.image}
            alt={`Certificate preview: ${cert.title}`}
            loading="lazy"
            className="h-full w-full bg-black/10 object-contain p-2 transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
            <Maximize2 className="h-3.5 w-3.5" />
          </div>
          <div className="absolute bottom-3 left-4 right-4">
            <p className="font-mono text-[10px] uppercase tracking-widest text-cyan-300">{cert.date}</p>
          </div>
        </div>
      </a>
      <div className="p-5">
        <h3 className="font-display text-[15px] font-semibold leading-snug transition-colors group-hover:text-violet-soft">
          {cert.title}
        </h3>
        <p className="mt-1 flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-soft)' }}>
          <BadgeCheck className="h-3.5 w-3.5 text-violet-soft" />
          {cert.issuer}
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {cert.skills.map((s) => (
            <span
              key={s}
              className="rounded-full px-2 py-0.5 font-mono text-[10px] text-cyan-300"
              style={{ background: 'rgba(34,211,238,0.08)', border: '1px solid rgba(34,211,238,0.2)' }}
            >
              {s}
            </span>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <a
            href={`/certificates/${cert.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 transition-colors hover:text-violet-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
            aria-label={`Preview certificate: ${cert.title}`}
          >
            <Maximize2 className="h-3.5 w-3.5" />
            Preview Certificate
          </a>
          {cert.verifyUrl && (
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-violet-soft transition-colors hover:text-cyan-300"
            >
              Verify credential
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24 sm:py-28">
      <div aria-hidden className="absolute right-0 top-1/3 h-72 w-72 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Certifications"
          title="Credentials & Achievements"
          subtitle="A visual record of certificates earned in design, office automation, language and AI-driven software development."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <CertCard key={cert.id} cert={cert} />
          ))}
        </div>
      </div>
    </section>
  );
}
