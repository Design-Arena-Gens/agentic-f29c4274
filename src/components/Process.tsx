import { process } from '@/lib/data';
import { SectionTitle } from './SectionTitle';

export function Process() {
  return (
    <section id="process" className="py-24">
      <div className="mx-auto max-w-6xl space-y-12 px-6">
        <SectionTitle
          eyebrow="Approach"
          heading="A growth partnership designed around your goals"
          description="From the first audit to the final optimization sprint, every step is engineered for clarity, collaboration, and momentum."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {process.map((step, index) => (
            <article
              key={step.title}
              className="relative rounded-3xl border border-white/10 bg-white/5 p-6"
            >
              <div className="absolute right-6 top-6 text-3xl font-bold text-brand">
                {String(index + 1).padStart(2, '0')}
              </div>
              <h3 className="font-display text-xl text-white">{step.title}</h3>
              <p className="mt-4 text-sm text-slate-300">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
