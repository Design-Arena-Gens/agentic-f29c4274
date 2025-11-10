import { ArrowRightIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import { SectionTitle } from './SectionTitle';

export function Collaboration() {
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-5xl rounded-[40px] border border-brand/30 bg-gradient-to-br from-brand/20 via-purple-500/10 to-transparent px-6 py-16 text-center shadow-[0_0_40px_rgba(47,76,255,0.2)]">
        <SectionTitle
          eyebrow="Let\'s Collaborate"
          heading="Ready to co-create your next breakthrough?"
          description="Whether you\'re launching, scaling, or reinventing, Ahmed brings the strategy, structure, and storytelling to move faster without losing the magic."
        />
        <div className="mt-10 flex flex-col items-center justify-center gap-4 md:flex-row">
          <Link
            href="mailto:hello@ahmedelfar.com"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-brand hover:text-white"
          >
            Book a discovery call
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
          <Link
            href="/Ahmed-Elfar-CV.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40"
          >
            Download CV
          </Link>
        </div>
        <p className="mt-6 text-xs uppercase tracking-[0.2em] text-slate-300">
          Cairo · Dubai · Remote Partnerships Worldwide
        </p>
      </div>
    </section>
  );
}
