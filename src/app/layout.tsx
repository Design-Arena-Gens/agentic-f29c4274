import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import './globals.css';

const display = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-display'
});

const body = Inter({
  subsets: ['latin'],
  variable: '--font-body'
});

export const metadata: Metadata = {
  title: 'Ahmed Elfar | Digital Marketing Specialist',
  description:
    'Portfolio website for Ahmed Elfar, a data-driven digital marketing specialist crafting memorable brand experiences and high-performing campaigns.'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-screen bg-[#050514] text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
