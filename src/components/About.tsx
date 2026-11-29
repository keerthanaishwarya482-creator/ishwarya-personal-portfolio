import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, Heart, Target, Code2, Download } from 'lucide-react';
import { profile } from '@/data/profile';
import profilePhoto from '@/assets/final_ishu.png';
import { generateResumePdf } from '@/lib/resume';
import SectionHeading from '@/components/SectionHeading';

function AnimatedStat({ value, label }: { value: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const duration = 1600;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setDisplay(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <div ref={ref} className="glass-card rounded-2xl p-5 text-center transition-shadow duration-300 hover:shadow-glow-violet">
      <div className="font-display text-3xl font-bold text-gradient sm:text-4xl">{display}</div>
      <div className="mt-1 text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-soft)' }}>
        {label}
      </div>
    </div>
  );
}

const infoCards = [
  { icon: GraduationCap, title: 'Education', text: profile.about.education },
  { icon: Heart, title: 'Interests', text: profile.about.interests },
  { icon: Code2, title: 'Philosophy', text: profile.about.philosophy },
  { icon: Target, title: 'Career Goals', text: profile.about.goals },
];

export default function About() {
  const resume = () => generateResumePdf();

  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div aria-hidden className="absolute right-0 top-24 h-72 w-72 rounded-full bg-violet-500/10 blur-[110px]" />
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="The Story Behind The Code"
          subtitle="A Computer Science student who cares as much about the why as the how."
        />

        <div className="grid items-center gap-12 lg:grid-cols-[2fr_3fr]">
          {/* Profile photo */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto w-full max-w-xs"
          >
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-violet-500 via-blue-600 to-cyan-400 opacity-60 blur-xl animate-pulse-glow" />
            <div className="group relative overflow-hidden rounded-3xl border border-violet-500/30 shadow-card">
              <img
                src={profilePhoto}
                alt={`Portrait of ${profile.name}`}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="font-display text-lg font-semibold text-white">{profile.name}</p>
                <p className="text-xs text-cyan-300">{profile.title}</p>
              </div>
            </div>
            <div className="glass-card absolute -right-4 -top-4 rounded-2xl px-4 py-2.5 animate-float-slow shadow-glow-violet">
              <p className="font-mono text-[10px] uppercase tracking-widest text-cyan-300">Based in</p>
              <p className="font-display text-sm font-semibold">{profile.location}</p>
            </div>
            <div className="glass-card absolute -left-5 bottom-16 rounded-2xl px-4 py-2.5 animate-float-medium">
              <p className="font-mono text-[10px] uppercase tracking-widest text-violet-soft">Status</p>
              <p className="font-display text-sm font-semibold">Interested in Freelance Services</p>
            </div>
          </motion.div>

          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-base leading-relaxed sm:text-lg" style={{ color: 'var(--text-soft)' }}>
              {profile.about.intro}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {infoCards.map(({ icon: Icon, title, text }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="glass-card rounded-2xl p-4 transition-shadow duration-300 hover:shadow-glow-blue"
                >
                  <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/25 to-blue-600/25 text-violet-soft">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-sm font-semibold">{title}</h3>
                  <p className="mt-1 text-[13px] leading-relaxed" style={{ color: 'var(--text-soft)' }}>
                    {text}
                  </p>
                </motion.div>
              ))}
            </div>

            <button type="button" onClick={resume} className="btn-secondary mt-8">
              <Download className="h-4 w-4" />
              Download Resume
            </button>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {profile.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <AnimatedStat value={stat.value} label={stat.label} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
