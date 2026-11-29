import { motion } from 'framer-motion';
import { GraduationCap, BookOpen } from 'lucide-react';
import { experience, type ExperienceItem } from '@/data/experience';
import SectionHeading from '@/components/SectionHeading';

const typeIcons: Record<ExperienceItem['type'], typeof GraduationCap> = {
  Education: GraduationCap,
  Training: BookOpen,
};

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div aria-hidden className="absolute left-1/4 top-1/2 h-72 w-72 rounded-full bg-violet-500/10 blur-[120px]" />
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Journey"
          title="Education & Certifications"
          subtitle="My academic journey and completed certifications."
        />

        <div className="relative">
          {/* Glowing spine */}
          <div
            aria-hidden
            className="absolute left-[19px] top-2 h-[calc(100%-16px)] w-px sm:left-1/2 sm:-translate-x-px"
            style={{ background: 'linear-gradient(to bottom, transparent, rgba(139,92,246,0.6), rgba(34,211,238,0.6), transparent)' }}
          />

          <div className="flex flex-col gap-10">
            {experience.map((item, i) => {
              const Icon = typeIcons[item.type];
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.55, delay: 0.05 }}
                  className={`relative flex gap-6 pl-12 sm:w-1/2 sm:gap-0 sm:pl-0 ${
                    left
                      ? 'sm:self-start sm:pr-12 sm:text-right'
                      : 'sm:self-end sm:pl-12'
                  }`}
                >
                  {/* Node */}
                  <div
                    className={`absolute top-1 flex h-10 w-10 items-center justify-center rounded-full border border-violet-500/50 bg-night shadow-glow-violet ${
                      left
                        ? 'left-0 sm:left-auto sm:-right-5'
                        : 'left-0 sm:-left-5'
                    }`}
                    style={{ background: 'var(--bg-soft)' }}
                  >
                    <Icon className="h-4 w-4 text-violet-soft" />
                    <span className="absolute inset-0 animate-ping rounded-full bg-violet-500/20" />
                  </div>

                  <div
                    className="group w-full rounded-2xl p-5 glass-card transition-all duration-300 hover:-translate-y-1 hover:shadow-glow-violet"
                  >
                    <span className="inline-block rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                      {item.type}
                    </span>
                    <h3 className="mt-3 font-display text-base font-semibold sm:text-lg">{item.title}</h3>
                    <p className="mt-0.5 text-[13px] text-violet-soft">
                      {item.organization} <span className="opacity-60">· {item.period}</span>
                    </p>
                    <p className="mt-2.5 text-[13px] leading-relaxed" style={{ color: 'var(--text-soft)' }}>
                      {item.description}
                    </p>
                    <ul className="mt-3 flex flex-col gap-1.5">
                      {item.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex gap-2 text-[12px] leading-relaxed"
                          style={{ color: 'var(--text-soft)' }}
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
