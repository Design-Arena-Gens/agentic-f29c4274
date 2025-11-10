'use client';

import { Bars3Icon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

const links = [
  { href: '#about', label: 'About' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#work', label: 'Work' },
  { href: '#process', label: 'Process' },
  { href: '#contact', label: 'Collaborate' }
];

export function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[rgba(5,5,20,0.75)] backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="#" className="font-display text-lg font-semibold tracking-wide text-white">
          Ahmed Elfar
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-slate-200 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-white"
              scroll={false}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="mailto:hello@ahmedelfar.com"
            className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-brand hover:text-white"
          >
            Let\'s Build
          </Link>
        </nav>
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white md:hidden"
          onClick={() => setOpen((prev) => !prev)}
        >
          <Bars3Icon className="h-5 w-5" />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="border-t border-white/10 bg-[rgba(5,5,20,0.95)] md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-6 text-sm text-slate-200">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-white/5 px-4 py-2 text-center transition hover:bg-white/5"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="mailto:hello@ahmedelfar.com"
                onClick={() => setOpen(false)}
                className={clsx(
                  'rounded-full px-4 py-2 text-center text-sm font-semibold transition',
                  'bg-white text-slate-900 hover:bg-brand hover:text-white'
                )}
              >
                Let\'s Build
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
