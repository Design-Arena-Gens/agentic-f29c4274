import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050514] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg text-white">Ahmed Elfar</p>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Digital Marketing Specialist</p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-slate-300">
          <Link href="mailto:hello@ahmedelfar.com" className="transition hover:text-white">
            Email
          </Link>
          <Link href="https://www.linkedin.com/in/ahmedelfar" className="transition hover:text-white">
            LinkedIn
          </Link>
          <Link href="https://dribbble.com" className="transition hover:text-white">
            Dribbble
          </Link>
          <Link href="https://behance.net" className="transition hover:text-white">
            Behance
          </Link>
        </div>
        <p className="text-xs text-slate-500">© {new Date().getFullYear()} Crafted with intent from Cairo.</p>
      </div>
    </footer>
  );
}
