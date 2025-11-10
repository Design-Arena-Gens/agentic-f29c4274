import { expertise } from '@/lib/data';
import { SectionTitle } from './SectionTitle';

export function Expertise() {
  return (
    <section id="expertise" className="py-24">
      <div className="mx-auto max-w-6xl space-y-12 px-6">
        <SectionTitle
          eyebrow="Expertise"
          heading={<>
            Growth marketing built on precision,<br className="hidden md:block" />
            pace, and creativity.
          </>}
          description="Custom strategies that merge storytelling with performance to unlock measurable momentum across your funnel."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {expertise.map((item) => (
            <article
              key={item.title}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-brand hover:text-white"
            >
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand/0 via-brand/0 to-brand/0 opacity-0 transition group-hover:opacity-100" />
              <h3 className="font-display text-2xl text-white">{item.title}</h3>
              <p className="mt-4 text-sm text-slate-300">{item.description}</p>
              <ul className="mt-6 space-y-2 text-sm text-slate-200">
                {item.metrics.map((metric) => (
                  <li key={metric} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand" aria-hidden />
                    <span>{metric}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
