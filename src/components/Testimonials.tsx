import { testimonials } from '@/lib/data';
import { SectionTitle } from './SectionTitle';

export function Testimonials() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl space-y-12 px-6">
        <SectionTitle
          eyebrow="Partnerships"
          heading="Leaders who trust Ahmed with their growth"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.author}
              className="rounded-3xl border border-white/10 bg-white/5 p-6"
            >
              <blockquote className="text-sm text-slate-200 md:text-base">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-6 text-xs uppercase tracking-[0.2em] text-slate-400">
                {testimonial.author}
                <br />
                <span className="text-[10px] normal-case tracking-[0.1em] text-slate-500">
                  {testimonial.role}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
