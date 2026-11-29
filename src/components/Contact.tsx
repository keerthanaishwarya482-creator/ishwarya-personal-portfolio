import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, Github, Linkedin, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { profile } from '@/data/profile';
import profilePhoto from '@/assets/final_ishu.png';
import SectionHeading from '@/components/SectionHeading';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';

type Status = 'idle' | 'sending' | 'success' | 'error';

const initialForm = { name: '', email: '', subject: '', message: '' };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const socials = [
  { icon: Github, href: profile.socials.github, label: 'GitHub' },
  { icon: Linkedin, href: profile.socials.linkedin, label: 'LinkedIn' },
];

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<Partial<typeof initialForm>>({});
  const [status, setStatus] = useState<Status>('idle');

  const set = (key: keyof typeof initialForm) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((err) => ({ ...err, [key]: undefined }));
    setStatus('idle');
  };

  const validate = () => {
    const next: Partial<typeof initialForm> = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!form.email.trim()) next.email = 'Please enter your email address.';
    else if (!emailPattern.test(form.email)) next.email = 'That email address looks invalid.';
    if (!form.subject.trim()) next.subject = 'Please add a subject.';
    if (!form.message.trim()) next.message = 'Please write a message.';
    if (form.message.trim() && form.message.length > 5000) next.message = 'Message is too long (max 5000 characters).';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    if (!isSupabaseConfigured || !supabase) {
      setStatus('error');
      return;
    }
    setStatus('sending');
    try {
      const { error } = await supabase.from('contact_messages').insert({
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
      });
      if (error) {
        setStatus('error');
      } else {
        setStatus('success');
        setForm(initialForm);
      }
    } catch {
      setStatus('error');
    }
  };

  const inputClass = (hasError?: string) =>
    `w-full rounded-xl border bg-transparent px-4 py-3 text-sm outline-none transition-all duration-300 placeholder:opacity-50 focus:border-violet-500/60 focus:shadow-glow-blue ${
      hasError ? 'border-red-500/70' : ''
    }`;
  const borderStyle = { borderColor: 'var(--border)' };

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div aria-hidden className="absolute right-1/4 bottom-0 h-80 w-80 rounded-full bg-violet-500/10 blur-[130px]" />
      <div className="mx-auto max-w-5xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build Something Together"
          subtitle="Interested in a project or collaboration? I’m open to discussing freelance website services while continuing to build my experience."
        />

        <div className="grid gap-8 lg:grid-cols-[2fr_3fr]">
          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-4"
          >
            <div className="glass-card rounded-3xl p-6">
              <div className="mb-6 flex items-center gap-3">
                <img src={profilePhoto} alt={`Portrait of ${profile.name}`} className="h-14 w-14 rounded-2xl border border-violet-500/40 object-cover" />
                <div>
                  <p className="font-display text-sm font-semibold">{profile.name}</p>
                  <p className="text-xs text-cyan-300">{profile.title}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-600 text-white shadow-glow-violet">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest" style={{ color: 'var(--text-soft)' }}>Email</p>
                  <a href={`mailto:${profile.email}`} className="text-sm font-medium transition-colors hover:text-violet-soft">
                    {profile.email}
                  </a>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-600 text-white shadow-glow-violet">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest" style={{ color: 'var(--text-soft)' }}>Location</p>
                  <p className="text-sm font-medium">{profile.location}</p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${label} profile`}
                    className="glass-card inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-300 hover:-translate-y-1 hover:text-violet-soft hover:shadow-glow-violet"
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </a>
                ))}
              </div>
            </div>
            <div className="glass-card rounded-3xl p-6">
              <p className="font-display text-sm font-semibold">Response time</p>
              <p className="mt-1 text-[13px] leading-relaxed" style={{ color: 'var(--text-soft)' }}>
                For freelance, collaboration or project enquiries, please send a message or email me directly.
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            onSubmit={onSubmit}
            noValidate
            aria-busy={status === 'sending'}
            className="glass-card rounded-3xl p-6 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium" style={{ color: 'var(--text-soft)' }}>
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={set('name')}
                  placeholder="Jane Smith"
                  className={inputClass(errors.name)}
                  style={borderStyle}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium" style={{ color: 'var(--text-soft)' }}>
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={set('email')}
                  placeholder="jane@example.com"
                  className={inputClass(errors.email)}
                  style={borderStyle}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
              </div>
            </div>
            <div className="mt-4">
              <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium" style={{ color: 'var(--text-soft)' }}>
                Subject *
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={form.subject}
                onChange={set('subject')}
                placeholder="Project inquiry"
                className={inputClass(errors.subject)}
                style={borderStyle}
                aria-invalid={Boolean(errors.subject)}
              />
              {errors.subject && <p className="mt-1 text-xs text-red-400">{errors.subject}</p>}
            </div>
            <div className="mt-4">
              <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium" style={{ color: 'var(--text-soft)' }}>
                Message *
              </label>
              <textarea
                id="contact-message"
                value={form.message}
                onChange={set('message')}
                placeholder="Tell me about your project..."
                rows={5}
                maxLength={5000}
                required
                aria-describedby="contact-message-count"
                className={`${inputClass(errors.message)} resize-none`}
                style={borderStyle}
                aria-invalid={Boolean(errors.message)}
              />
              <div className="mt-1 flex justify-between gap-3">
                {errors.message ? <p className="text-xs text-red-400">{errors.message}</p> : <span />}
                <span id="contact-message-count" className="text-[11px]" style={{ color: 'var(--text-soft)' }}>{form.message.length}/5000 characters</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn-primary mt-6 w-full justify-center disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === 'sending' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Send Message
                </>
              )}
            </button>

            {status === 'success' && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400"
                role="status"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                Message sent successfully! I'll get back to you soon.
              </motion.p>
            )}
            {status === 'error' && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400"
                role="alert"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                {!isSupabaseConfigured ? 'The contact form is not connected yet. Please email me directly using the address above.' : 'Something went wrong sending your message. Please try again or email me directly.'}
              </motion.p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
