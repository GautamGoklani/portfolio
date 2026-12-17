import type { Metadata } from 'next';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import Projects from '@/components/portfolio/Projects';
import Hero from '@/components/portfolio/Hero';
import About from '@/components/portfolio/About';
import Experience from '@/components/portfolio/Experience';
import GraphicDesign from '@/components/portfolio/GraphicDesign';
import Skills from '@/components/portfolio/Skills';
import Education from '@/components/portfolio/Education';
import Contact from '@/components/portfolio/Contact';
import { getWebSiteSchema, jsonLd } from '@/lib/structured-data';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
    languages: { 'x-default': '/' },
  },
};

const schemas = jsonLd([getWebSiteSchema()]);

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schemas }} />
      <SiteHeader />
      <main id="main">
        <Hero />
        <Projects />
        <Experience />
        <About>
          <Skills />
          <Education />
        </About>
        <GraphicDesign />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
