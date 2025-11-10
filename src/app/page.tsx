import { About } from '@/components/About';
import { Collaboration } from '@/components/Collaboration';
import { Expertise } from '@/components/Expertise';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { Navigation } from '@/components/Navigation';
import { Process } from '@/components/Process';
import { Testimonials } from '@/components/Testimonials';
import { WorkShowcase } from '@/components/WorkShowcase';

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      <Navigation />
      <main className="pt-24">
        <Hero />
        <About />
        <Expertise />
        <WorkShowcase />
        <Testimonials />
        <Process />
        <Collaboration />
      </main>
      <Footer />
    </div>
  );
}
