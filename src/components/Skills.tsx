import { motion } from 'framer-motion';
import { MonitorSmartphone, ServerCog, Database, Wrench } from 'lucide-react';
import { skillCategories, type Skill } from '@/data/skills';
import SectionHeading from '@/components/SectionHeading';

const categoryIcons: Record<string, typeof ServerCog> = {
  frontend: MonitorSmartphone,
  backend: ServerCog,
  database: Database,
  tools: Wrench,
};

function SkillTag({ skill }: { skill: Skill }) {
  return (
    <span className="rounded-full border border-violet-500/25 bg-violet-500/10 px-3 py-2 text-xs font-medium text-violet-soft transition-colors hover:border-cyan-400/40 hover:bg-cyan-400/10">
      {skill.name}
    </span>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div aria-hidden className="absolute left-0 top-1/3 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="My Digital Arsenal"
          subtitle="Technologies explored and used across my academic and personal projects."
        />

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {skillCategories.map((category, ci) => {
            const Icon = categoryIcons[category.id] ?? Wrench;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 36, rotateX: 8 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: ci * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="group glass-card relative overflow-hidden rounded-3xl p-6 transition-shadow duration-300 hover:shadow-glow-violet"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br from-violet-500/20 to-cyan-400/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
                <div className="relative">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-blue-600 text-white shadow-glow-violet transition-transform duration-500 group-hover:rotate-[360deg]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold">{category.title}</h3>
                  <p className="mb-5 mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-soft)' }}>
                    {category.blurb}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <SkillTag key={skill.name} skill={skill} />
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
