import { ReactNode } from 'react';

export function SectionTitle({ eyebrow, heading, description }: {
  eyebrow: string;
  heading: ReactNode;
  description?: string;
}) {
  return (
    <div className="space-y-3">
      <span className="inline-flex rounded-full border border-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl font-semibold text-white md:text-4xl">{heading}</h2>
      {description && <p className="max-w-2xl text-sm text-slate-300 md:text-base">{description}</p>}
    </div>
  );
}
