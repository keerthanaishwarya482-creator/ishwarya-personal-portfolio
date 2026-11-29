import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, MessageCircle, Send, X, Sparkles } from 'lucide-react';
import { profile } from '@/data/profile';
import { skillCategories } from '@/data/skills';
import { projects } from '@/data/projects';

type Message = { id: number; from: 'bot' | 'user'; text: string };

type Intent = {
  id: string;
  trigger: string;
  keywords: string[];
  reply: string;
};

const intents: Intent[] = [
  {
    id: 'intro',
    trigger: 'Introduce yourself',
    keywords: ['intro', 'about', 'who', 'yourself'],
    reply: `${profile.name} is a ${profile.title} based in ${profile.location}. ${profile.about.intro} Check the About section for the full story.`,
  },
  {
    id: 'skills',
    trigger: 'What are your skills?',
    keywords: ['skill', 'tech', 'stack', 'technology', 'technologies', 'tools', 'language'],
    reply: `Core strengths: ${skillCategories
      .map((c) => `${c.title} (${c.skills.map((s) => s.name).join(', ')})`)
      .join(' | ')}. These are technologies explored and used across academic and personal projects.`,
  },
  {
    id: 'projects',
    trigger: 'Tell me about your projects',
    keywords: ['project', 'work', 'built', 'build', 'portfolio', 'apps', 'applications'],
    reply: projects.length > 0
      ? `Featured projects include ${projects.map((p) => p.title).join(', ')}. Open the Projects section to filter by category and view details for each.`
      : 'The Projects section features five projects: Student Achievement Management System, MetalWise, Micro-Budgeting Tool for Small Business, Career Compass and Ishwarya Creative Portfolio.',
  },
  {
    id: 'experience',
    trigger: 'What is your experience?',
    keywords: ['experience', 'education', 'study', 'career', 'internship', 'background', 'degree'],
    reply: `${profile.name} is currently pursuing the second year of B.Sc. Computer Science at Bon Secours College for Women, Autonomous, Thanjavur. The portfolio lists education and four certifications; it does not claim professional employment or internship experience.`,
  },
  {
    id: 'contact',
    trigger: 'How can I contact you?',
    keywords: ['contact', 'email', 'hire', 'reach', 'message', 'touch'],
    reply: `Email ${profile.email} or use the contact form in the Contact section. You can also connect via GitHub or LinkedIn.`,
  },
  {
    id: 'resume',
    trigger: 'Download resume',
    keywords: ['resume', 'cv', 'download'],
    reply: 'Use the "Download My Resume" button in the hero or About section to grab the latest resume PDF.',
  },
  {
    id: 'navigate',
    trigger: 'Help me navigate',
    keywords: ['navigate', 'help', 'where', 'find', 'menu'],
    reply: 'Use the menu at the top to jump to any section: About, Skills, Services, Projects, Education & Certifications, Resume and Contact. Or tap one of the suggestion chips below.',
  },
];

const suggestedQuestions = intents.slice(0, 5).map((i) => i.trigger);

function matchIntent(input: string): Intent | null {
  const text = input.toLowerCase();
  let best: { intent: Intent; score: number } | null = null;
  for (const intent of intents) {
    const score = intent.keywords.reduce((acc, kw) => (text.includes(kw) ? acc + 1 : acc), 0);
    if (score > 0 && (!best || score > best.score)) best = { intent, score };
  }
  return best?.intent ?? null;
}

const fallbackReply = `I'm a guided FAQ assistant for ${profile.firstName}'s portfolio, so I may have missed that one. Try asking about skills, projects, education, certifications or contact info — or use the Contact section to reach out directly.`;

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      from: 'bot',
      text: `Hi! I'm ${profile.firstName}'s assistant — a predefined FAQ bot (no external AI service is connected). Ask about skills, projects, education, certifications or how to get in touch.`,
    },
  ]);
  const idRef = useRef(1);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || typing) return;
    setMessages((m) => [...m, { id: idRef.current++, from: 'user', text: trimmed }]);
    setInput('');
    setTyping(true);
    window.setTimeout(
      () => {
        const intent = matchIntent(trimmed);
        setMessages((m) => [
          ...m,
          { id: idRef.current++, from: 'bot', text: intent ? intent.reply : fallbackReply },
        ]);
        setTyping(false);
      },
      700 + Math.random() * 600
    );
  };

  return (
    <>
      {/* Floating launcher */}
      <motion.button
        type="button"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 3, type: 'spring', stiffness: 260, damping: 20 }}
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close chat assistant' : 'Open chat assistant'}
        aria-expanded={open}
        className="fixed bottom-24 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full text-white shadow-glow-violet"
        style={{ background: 'linear-gradient(135deg, #7c3aed, #2563eb)' }}
      >
        <span className="absolute inset-0 animate-pulse-glow rounded-full bg-violet-500/50 blur-md" />
        {open ? <X className="relative h-6 w-6" /> : <MessageCircle className="relative h-6 w-6" />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            role="dialog"
            aria-label="Portfolio chat assistant"
            className="fixed bottom-[168px] right-5 z-50 flex h-[480px] w-[min(92vw,360px)] flex-col overflow-hidden rounded-3xl border shadow-card glass-card sm:bottom-[160px]"
            style={{ borderColor: 'var(--border)', background: 'var(--bg-soft)' }}
          >
            {/* Header */}
            <div
              className="flex items-center gap-3 border-b p-4"
              style={{ borderColor: 'var(--border)', background: 'linear-gradient(100deg, rgba(139,92,246,0.14), rgba(37,99,235,0.14))' }}
            >
              <span
                className="relative flex h-10 w-10 items-center justify-center rounded-full text-white"
                style={{ background: 'linear-gradient(135deg, #7c3aed, #2563eb)' }}
              >
                <Bot className="h-5 w-5" />
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-400" />
              </span>
              <div className="flex-1">
                <p className="font-display text-sm font-semibold">Portfolio Assistant</p>
                <p className="text-[11px] text-emerald-400">Predefined FAQ mode · online</p>
              </div>
              <Sparkles className="h-4 w-4 text-cyan-300" />
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                      msg.from === 'user'
                        ? 'rounded-br-sm bg-gradient-to-r from-violet-500 to-blue-600 text-white'
                        : 'rounded-bl-sm glass-card'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="flex gap-1 rounded-2xl rounded-bl-sm glass-card px-4 py-3">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="h-1.5 w-1.5 animate-bounce rounded-full bg-violet-soft"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Suggestions */}
            <div className="flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none]">
              {suggestedQuestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => send(q)}
                  className="shrink-0 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1.5 text-[11px] text-violet-soft transition-colors hover:bg-violet-500/20"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              className="flex items-center gap-2 border-t p-3"
              style={{ borderColor: 'var(--border)' }}
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                aria-label="Chat message"
                className="flex-1 rounded-full border bg-transparent px-4 py-2.5 text-[13px] outline-none transition-all placeholder:opacity-50 focus:border-violet-500/60"
                style={{ borderColor: 'var(--border)' }}
              />
              <button
                type="submit"
                aria-label="Send message"
                disabled={!input.trim() || typing}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white transition-opacity disabled:opacity-50"
                style={{ background: 'linear-gradient(135deg, #7c3aed, #2563eb)' }}
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
