import { motion } from 'framer-motion';
import { Github, Linkedin } from 'lucide-react';
import { profile } from '@/data/profile';

const socials = [
  { icon: Github, href: profile.socials.github, label: 'GitHub' },
  { icon: Linkedin, href: profile.socials.linkedin, label: 'LinkedIn' },
];

export default function FloatingSocials() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 2.6, duration: 0.6 }}
      className="fixed bottom-8 left-5 z-40 hidden flex-col items-center gap-4 lg:flex"
      aria-label="Social media links"
    >
      {socials.map(({ icon: Icon, href, label }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="group relative flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 hover:-translate-y-1 hover:text-violet-soft"
          style={{ color: 'var(--text-soft)' }}
        >
          <span className="absolute inset-0 rounded-full opacity-0 shadow-glow-violet transition-opacity duration-300 group-hover:opacity-100 glass-card" />
          <Icon className="relative h-[18px] w-[18px]" />
        </a>
      ))}
      <div className="h-16 w-px bg-gradient-to-b from-violet-500/60 to-transparent" />
    </motion.div>
  );
}
