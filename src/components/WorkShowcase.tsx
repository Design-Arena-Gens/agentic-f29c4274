import { projects } from '@/lib/data';
import { SectionTitle } from './SectionTitle';

export function WorkShowcase() {
  return (
    <section id="work" className="py-24">
      <div className="mx-auto max-w-6xl space-y-12 px-6">
        <SectionTitle
          eyebrow="Selected Work"
          heading="Campaigns engineered for impact"
          description="A snapshot of multi-channel launches, rebrands, and funnel optimizations that unlocked repeatable growth."
        />
        <div className="grid gap-8">
          {projects.map((project) => (
            <article
              key={project.name}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-brand"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl text-white">{project.name}</h3>
                  <p className="text-sm text-brand-light">{project.outcome}</p>
                </div>
                <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.2em] text-slate-400">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-white/10 px-3 py-1">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <p className="mt-6 max-w-3xl text-sm text-slate-300 md:text-base">{project.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
