import { motion } from 'framer-motion';
import { services } from '@/data/services';
import SectionHeading from '@/components/SectionHeading';

const accentStyles = {
  violet: 'from-violet-500/25 to-violet-500/5 text-violet-soft',
  cyan: 'from-cyan-400/25 to-cyan-400/5 text-cyan-300',
  blue: 'from-blue-600/25 to-blue-600/5 text-blue-300',
  emerald: 'from-emerald-400/25 to-emerald-400/5 text-emerald-300',
} as const;

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-28">
      <div aria-hidden className="absolute right-1/4 top-1/3 h-72 w-72 rounded-full bg-cyan-400/10 blur-[120px]" />
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Freelance Services"
          title="How I Can Help"
          subtitle="Services I am interested in offering as I continue developing my skills through academic and personal projects."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ title, description, icon: Icon, accent }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -6 }}
              className="group rounded-3xl p-6 glass-card transition-shadow duration-300 hover:shadow-glow-violet"
            >
              <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${accentStyles[accent]}`}>
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-semibold transition-colors group-hover:text-violet-soft">{title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed" style={{ color: 'var(--text-soft)' }}>{description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
