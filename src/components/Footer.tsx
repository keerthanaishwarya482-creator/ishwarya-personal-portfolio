import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { profile } from '@/data/profile';

const quickLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

const socials = [
  { icon: Github, href: profile.socials.github, label: 'GitHub' },
  { icon: Linkedin, href: profile.socials.linkedin, label: 'LinkedIn' },
];

export default function Footer() {
  const goTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="relative border-t" style={{ borderColor: 'var(--border)' }}>
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/60 to-transparent" />
      <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-600 font-display text-sm font-bold text-white shadow-glow-violet">
                {profile.logoInitials}
              </span>
              <span className="font-display text-base font-semibold">{profile.name}</span>
            </div>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed" style={{ color: 'var(--text-soft)' }}>
              {profile.title} — {profile.tagline}
            </p>
          </div>

          <nav aria-label="Footer">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-violet-soft">Quick Links</h3>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => goTo(link.id)}
                    className="text-[13px] transition-colors hover:text-violet-soft"
                    style={{ color: 'var(--text-soft)' }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-violet-soft">Connect</h3>
            <div className="mt-4 flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="glass-card flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 hover:-translate-y-1 hover:text-violet-soft hover:shadow-glow-violet"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="btn-secondary mt-6"
              aria-label="Back to top"
            >
              <ArrowUp className="h-4 w-4" />
              Back to Top
            </button>
          </div>
        </div>

        <div
          className="mt-12 border-t pt-6 text-center text-xs"
          style={{ borderColor: 'var(--border)', color: 'var(--text-soft)' }}
        >
          © {new Date().getFullYear()} {profile.name}. Built with React, Three.js and Framer Motion.
        </div>
      </div>
    </footer>
  );
}
