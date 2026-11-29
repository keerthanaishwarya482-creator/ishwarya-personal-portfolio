import { motion } from 'framer-motion';
import { FileText, Download, Eye } from 'lucide-react';
import { profile } from '@/data/profile';
import { resumeDetails } from '@/data/resumeDetails';
import SectionHeading from '@/components/SectionHeading';
import { generateResumePdf } from '@/lib/resume';

/** Resume preview and matching browser-generated PDF. */
export default function ResumeSection() {
  return (
    <section id="resume" className="relative py-24 sm:py-28">
      <div aria-hidden className="absolute left-1/3 top-1/4 h-72 w-72 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Resume"
          title="Grab A Copy"
          subtitle="A snapshot of my career objective, education, skills and projects — generated live from this portfolio and downloaded as a PDF."
        />
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="glass-card overflow-hidden rounded-3xl"
        >
          <div className="border-b p-6 sm:p-8" style={{ borderColor: 'var(--border)' }}>
            <div className="mb-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-violet-soft">
              <Eye className="h-3.5 w-3.5" />
              Preview — {profile.resumeFileName} · {profile.resumeVersion}
            </div>
            <div className="rounded-2xl p-6 text-left" style={{ background: 'var(--bg)', border: '1px solid var(--border)' }}>
              <div className="flex flex-col justify-between gap-3 sm:flex-row">
                <div>
                  <p className="font-display text-xl font-bold">{profile.name}</p>
                  <p className="text-sm text-violet-soft">{resumeDetails.title}</p>
                </div>
                <div className="text-left font-mono text-[10px] leading-relaxed sm:text-right" style={{ color: 'var(--text-soft)' }}>
                  <p>{profile.location}</p>
                  <p>{profile.email}</p>
                  <p><a className="underline" href={profile.socials.github} target="_blank" rel="noreferrer">GitHub</a> · <a className="underline" href={profile.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></p>
                </div>
              </div>

              <div className="mt-5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-cyan-300">Career Objective</p>
                <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--text-soft)' }}>{resumeDetails.objective}</p>
              </div>

              <div className="mt-5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-cyan-300">Education</p>
                <p className="mt-2 text-xs font-semibold">{resumeDetails.education.degree}</p>
                <p className="text-xs" style={{ color: 'var(--text-soft)' }}>{resumeDetails.education.institution} · {resumeDetails.education.status}</p>
              </div>

              <div className="mt-5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-cyan-300">Technical Skills</p>
                <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
                  {resumeDetails.skills.map((group) => (
                    <p key={group.category} className="text-xs leading-relaxed" style={{ color: 'var(--text-soft)' }}>
                      <span className="font-semibold" style={{ color: 'var(--text)' }}>{group.category}:</span> {group.items.join(', ')}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-cyan-300">Certifications</p>
                <ul className="mt-2 list-disc space-y-1 pl-4">
                  {resumeDetails.certifications.map((item) => <li key={item} className="text-xs leading-relaxed" style={{ color: 'var(--text-soft)' }}>{item}</li>)}
                </ul>
              </div>

              <div className="mt-5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-cyan-300">Projects</p>
                <div className="mt-2 flex flex-col gap-3">
                  {resumeDetails.projects.map((project) => (
                    <div key={project.name}>
                      <p className="text-xs font-semibold">{project.name}</p>
                      <ul className="mt-1 list-disc space-y-0.5 pl-4">
                        {project.bullets.map((bullet) => <li key={bullet} className="text-xs leading-relaxed" style={{ color: 'var(--text-soft)' }}>{bullet}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-cyan-300">Strengths</p>
                  <ul className="mt-2 list-disc pl-4 text-xs leading-relaxed" style={{ color: 'var(--text-soft)' }}>
                    {resumeDetails.strengths.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-cyan-300">Career Interests</p>
                  <ul className="mt-2 list-disc pl-4 text-xs leading-relaxed" style={{ color: 'var(--text-soft)' }}>
                    {resumeDetails.interests.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 p-6 sm:flex-row">
            <p className="flex items-center gap-3 text-left">
              <span className="flex h-12 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-blue-600 text-white shadow-glow-violet"><FileText className="h-5 w-5" /></span>
              <span>
                <span className="block font-display text-sm font-semibold">{profile.resumeFileName}</span>
                <span className="block text-xs" style={{ color: 'var(--text-soft)' }}>Auto-generated from this portfolio · always up to date</span>
              </span>
            </p>
            <button type="button" onClick={generateResumePdf} className="btn-primary shrink-0">
              <Download className="h-4 w-4" />
              Download Resume
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
