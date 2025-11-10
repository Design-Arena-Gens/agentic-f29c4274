import { ArrowUpRightIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';
import Link from 'next/link';

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden py-28 md:py-36">
      <div className="absolute inset-0 -z-10 bg-grid-overlay opacity-80" />
      <div className="noise-bg" />
      <div className="mx-auto flex max-w-6xl flex-col-reverse items-center gap-12 px-6 md:flex-row md:items-end">
        <div className="flex-1 space-y-8">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.35em] text-slate-300">
              Digital Marketing Architect
            </span>
            <h1 className="font-display text-4xl font-semibold leading-tight text-white md:text-5xl">
              Ahmed Elfar crafts data-rich brand experiences that convert curiosity into loyal customers.
            </h1>
            <p className="max-w-xl text-base text-slate-300 md:text-lg">
              I blend performance strategy, creative direction, and experimentation to launch magnetic campaigns that accelerate growth for ambitious brands across MENA and beyond.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="mailto:hello@ahmedelfar.com"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-brand hover:text-white"
            >
              Schedule a strategy call
              <ArrowUpRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href="#work"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40"
              scroll={false}
            >
              Explore recent wins
            </Link>
          </div>
          <dl className="grid grid-cols-2 gap-6 text-left text-sm text-slate-300 sm:grid-cols-4">
            <div>
              <dt className="font-semibold text-white">7+</dt>
              <dd>years leading campaigns</dd>
            </div>
            <div>
              <dt className="font-semibold text-white">$4M+</dt>
              <dd>managed ad spend</dd>
            </div>
            <div>
              <dt className="font-semibold text-white">12</dt>
              <dd>industry verticals</dd>
            </div>
            <div>
              <dt className="font-semibold text-white">∞</dt>
              <dd>experiments launched</dd>
            </div>
          </dl>
        </div>
        <div className="relative flex w-full max-w-sm justify-center md:flex-1">
          <div className="gradient-ring relative rounded-3xl bg-white/5 p-4">
            <Image
              src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80"
              alt="Portrait of Ahmed Elfar"
              width={480}
              height={640}
              className="h-full w-full rounded-2xl object-cover"
              priority
            />
            <div className="absolute -bottom-10 left-1/2 w-64 -translate-x-1/2 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
              <p className="text-sm text-slate-200">
                "Every project starts with listening. The best ideas live where customer insight meets brave storytelling." – Ahmed Elfar
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
