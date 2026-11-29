import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FolderKanban, Mail, ChevronDown } from 'lucide-react';
import { profile } from '@/data/profile';
import LazyHeroScene from '@/components/three/LazyHeroScene';
import MagneticButton from '@/components/MagneticButton';
import { generateResumePdf } from '@/lib/resume';

function useTypewriter(words: string[], speed = 75, pause = 1600) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    let timeout: number;

    if (!deleting && text === word) {
      timeout = window.setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === '') {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
    } else {
      timeout = window.setTimeout(
        () => {
          setText(word.slice(0, text.length + (deleting ? -1 : 1)));
        },
        deleting ? speed / 2 : speed
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, speed, pause]);

  return text;
}

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export default function Hero() {
  const typed = useTypewriter(profile.roles);

  const resume = () => generateResumePdf();

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Background grid */}
      <div
        aria-hidden
        className="absolute inset-0 bg-grid-lines"
        style={{ backgroundSize: '56px 56px', maskImage: 'radial-gradient(ellipse 75% 60% at 50% 40%, black 30%, transparent 75%)', WebkitMaskImage: 'radial-gradient(ellipse 75% 60% at 50% 40%, black 30%, transparent 75%)' }}
      />
      {/* Ambient glow blobs */}
      <div aria-hidden className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-violet-500/20 blur-[130px]" />
      <div aria-hidden className="absolute -right-24 bottom-1/4 h-80 w-80 rounded-full bg-blue-600/20 blur-[120px]" />
      <div aria-hidden className="absolute left-1/3 top-10 h-64 w-64 rounded-full bg-cyan-400/10 blur-[110px]" />

      {/* 3D universe */}
      <LazyHeroScene />

      {/* Floating code fragments */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
        <span className="absolute left-[12%] top-[30%] animate-float-slow font-mono text-xs text-violet-soft/40">&lt;developer /&gt;</span>
        <span className="absolute right-[14%] top-[24%] animate-float-medium font-mono text-xs text-cyan-300/40">const passion = 'code';</span>
        <span className="absolute bottom-[28%] left-[18%] animate-float-medium font-mono text-xs text-blue-400/40">git push origin main</span>
        <span className="absolute bottom-[34%] right-[16%] animate-float-slow font-mono text-xs text-violet-soft/40">{'() => ship();'}</span>
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-5 pt-24 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.4, duration: 0.6 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 font-mono text-xs tracking-wide text-violet-soft"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
          </span>
          Interested in Freelance Services
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 0.7 }}
          className="font-display text-5xl font-bold leading-[1.12] sm:text-6xl lg:text-7xl"
        >
          Hi, I'm{' '}
          <span className="text-gradient">{profile.name}</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.65, duration: 0.7 }}
          className="mt-5 font-display text-xl font-medium sm:text-2xl"
        >
          <span className="text-cyan-300">&lt;</span>
          <span className="font-mono text-lg sm:text-xl" style={{ color: 'var(--text)' }}>{typed}</span>
          <span className="animate-pulse text-violet-soft">▍</span>
          <span className="text-cyan-300">/&gt;</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.8, duration: 0.7 }}
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed sm:text-lg"
          style={{ color: 'var(--text-soft)' }}
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.95, duration: 0.7 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            onClick={() => scrollTo('projects')}
            className="btn-primary"
            ariaLabel="Explore my projects"
          >
            <FolderKanban className="h-4 w-4" />
            Explore My Projects
          </MagneticButton>
          <MagneticButton onClick={resume} className="btn-secondary" ariaLabel="Download my resume">
            Download My Resume
          </MagneticButton>
          <MagneticButton onClick={() => scrollTo('contact')} className="btn-secondary" ariaLabel="Contact me">
            <Mail className="h-4 w-4" />
            Contact Me
          </MagneticButton>
        </motion.div>
      </div>

      <motion.button
        type="button"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.4 }}
        onClick={() => scrollTo('about')}
        aria-label="Scroll down to about section"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-1" style={{ color: 'var(--text-soft)' }}>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <ChevronDown className="h-5 w-5 animate-scroll-hint text-violet-soft" />
        </div>
      </motion.button>
    </section>
  );
}
