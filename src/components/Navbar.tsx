import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { profile } from '@/data/profile';
import { useActiveSection, useScrolled } from '@/hooks/usePortfolio';
import ThemeToggle from '@/components/ThemeToggle';

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({
  theme,
  onToggleTheme,
}: {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}) {
  const scrolled = useScrolled(30);
  const active = useActiveSection(links.map((l) => l.id));
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const goTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[95] focus:rounded-lg focus:bg-violet-500 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <motion.header
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.6, ease: 'easeOut' }}
        className={`fixed left-0 right-0 top-0 z-[60] transition-all duration-300 ${
          scrolled ? 'py-2.5' : 'py-5'
        }`}
        style={
          scrolled
            ? {
                background: 'var(--glass-header, rgba(5,5,16,0.72))',
                backdropFilter: 'blur(18px)',
                WebkitBackdropFilter: 'blur(18px)',
                borderBottom: '1px solid var(--border)',
              }
            : { background: 'transparent' }
        }
      >
        <nav
          className="mx-auto flex max-w-6xl items-center justify-between px-5 lg:px-8"
          aria-label="Primary"
        >
          <button
            type="button"
            onClick={() => goTo('home')}
            className="group flex items-center gap-3"
            aria-label="Go to top"
          >
            <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-600 font-display text-sm font-bold text-white shadow-glow-violet transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
              {profile.logoInitials}
            </span>
            <span className="hidden font-display text-base font-semibold tracking-tight sm:block">
              {profile.name}
              <span className="text-gradient">.</span>
            </span>
          </button>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => goTo(link.id)}
                  aria-current={active === link.id ? 'true' : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors duration-200 ${
                    active === link.id
                      ? 'text-violet-soft'
                      : 'hover:text-violet-soft'
                  }`}
                  style={active !== link.id ? { color: 'var(--text-soft)' } : undefined}
                >
                  {link.label}
                  {active === link.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full border border-violet-500/40 bg-violet-500/10"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="glass-card flex h-10 w-10 items-center justify-center rounded-full lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-[72px] z-[59] rounded-2xl p-4 lg:hidden glass-card"
            style={{ background: 'var(--bg-soft)' }}
          >
            <ul className="flex flex-col gap-1">
              {links.map((link, i) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <button
                    type="button"
                    onClick={() => goTo(link.id)}
                    className={`w-full rounded-xl px-4 py-3 text-left font-display text-sm font-medium transition-colors ${
                      active === link.id ? 'bg-violet-500/15 text-violet-soft' : ''
                    }`}
                    style={active !== link.id ? { color: 'var(--text)' } : undefined}
                  >
                    {link.label}
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
