import { Hero } from '../components/hero/Hero';
import { About } from '../components/about/About';
import { Skills } from '../components/skills/Skills';
import { Projects } from '../components/projects/Projects';
import { Contact } from '../components/contact/Contact';
import { SEO } from '../utils/seo';
import { siteConfig } from '../utils/siteConfig';

export const Home = () => {
  return (
    <>
      <SEO />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </>
  );
};
