import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, Search, X } from 'lucide-react';
import { projects, projectCategories, type Project } from '@/data/projects';
import SectionHeading from '@/components/SectionHeading';
import { TiltCard, CategoryBadge, ExternalLinks } from '@/components/shared';

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <TiltCard
      onClick={onOpen}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl glass-card shadow-card"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={project.image ?? ''}
          alt={`Preview artwork for ${project.title}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute left-4 top-4">
          <CategoryBadge category={project.category} />
        </div>
        <div className="absolute bottom-3 right-3 flex h-9 items-center gap-2 rounded-full bg-black/50 px-4 text-xs font-medium text-white opacity-0 backdrop-blur transition-all duration-300 group-hover:opacity-100">
          <Eye className="h-3.5 w-3.5" />
          View Details
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-semibold transition-colors group-hover:text-violet-soft">
            {project.title}
          </h3>
          <ExternalLinks repo={project.repo} demo={project.demo} />
        </div>
        <p className="mt-2 flex-1 text-[13px] leading-relaxed" style={{ color: 'var(--text-soft)' }}>
          {project.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full px-2.5 py-1 font-mono text-[10px] text-cyan-300"
              style={{ background: 'rgba(34,211,238,0.08)', border: '1px solid rgba(34,211,238,0.2)' }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </TiltCard>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<string>('All Projects');
  const [search, setSearch] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchRef.current?.focus();
      }
      if (event.key === 'Escape' && document.activeElement === searchRef.current) {
        setSearch('');
        searchRef.current?.blur();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = filter === 'All Projects' || project.category === filter;
      const searchable = [project.title, project.description, project.longDescription, ...project.stack].join(' ').toLowerCase();
      return matchesCategory && (!query || searchable.includes(query));
    });
  }, [filter, search]);

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div aria-hidden className="absolute right-10 top-1/4 h-72 w-72 rounded-full bg-cyan-400/10 blur-[120px]" />
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Things I've Built"
          subtitle="Explore five academic and personal projects, their technologies and source code."
        />

        <div className="mx-auto mb-6 flex max-w-xl items-center gap-3 rounded-full border px-4 py-3 glass-card" style={{ borderColor: 'var(--border)' }}>
          <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--text-soft)' }} />
          <input
            ref={searchRef}
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search projects or technologies…"
            aria-label="Search projects and technologies"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:opacity-60"
          />
          {search && <button type="button" onClick={() => setSearch('')} aria-label="Clear project search" className="rounded-full p-1 transition-colors hover:text-violet-soft"><X className="h-4 w-4" /></button>}
          <span className="hidden font-mono text-[10px] sm:inline" style={{ color: 'var(--text-soft)' }}>Ctrl K</span>
        </div>
        <p className="mb-5 text-center text-xs" style={{ color: 'var(--text-soft)' }} aria-live="polite">{filtered.length} of {projects.length} projects</p>

        {/* Filters */}
        <div className="mb-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Project category filter">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={filter === cat}
              onClick={() => setFilter(cat)}
              className={`relative rounded-full px-5 py-2 font-display text-[13px] font-medium transition-all duration-300 ${
                filter === cat
                  ? 'text-white'
                  : 'glass-card hover:text-violet-soft'
              }`}
              style={filter !== cat ? { color: 'var(--text-soft)' } : undefined}
            >
              {filter === cat && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-500 to-blue-600 shadow-glow-violet"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
              >
                <ProjectCard project={project} onOpen={() => window.location.assign(`/projects/${project.id}`)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {projects.length > 0 && filtered.length === 0 && (
          <p className="py-16 text-center" style={{ color: 'var(--text-soft)' }}>
            No projects match your search or selected category.
          </p>
        )}
      </div>

    </section>
  );
}
