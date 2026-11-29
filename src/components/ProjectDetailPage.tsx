import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import type { Project } from '@/data/projects';
import { CategoryBadge, ExternalLinks } from '@/components/shared';

export default function ProjectDetailPage({ project }: { project: Project }) {
  return (
    <main className="min-h-screen bg-night text-paper">
      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        <a
          href="/#projects"
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:border-violet-400/50 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Projects
        </a>

        <article className="overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b1d] shadow-2xl">
          <div className="relative aspect-[16/9] overflow-hidden">
            <img src={project.image ?? ''} alt={`Preview artwork for ${project.title}`} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8">
              <CategoryBadge category={project.category} />
              <h1 className="mt-3 max-w-3xl font-display text-2xl font-bold text-white sm:text-4xl">{project.title}</h1>
            </div>
          </div>

          <div className="p-6 sm:p-9">
            <div className="mb-6 flex items-center justify-between gap-4">
              <span className="font-mono text-sm text-cyan-300">{project.year}</span>
              <ExternalLinks repo={project.repo} demo={project.demo} />
            </div>
            <p className="text-base leading-8 text-slate-300">{project.longDescription}</p>

            <h2 className="mb-4 mt-8 font-display text-sm font-semibold uppercase tracking-wider text-violet-soft">Technology Stack</h2>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span key={tech} className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.08] px-4 py-2 font-mono text-xs text-cyan-300">{tech}</span>
              ))}
            </div>

            {project.repo && (
              <a href={project.repo} target="_blank" rel="noopener noreferrer" className="mt-9 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:brightness-110">
                View GitHub Repository <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </article>
      </div>
    </main>
  );
}
