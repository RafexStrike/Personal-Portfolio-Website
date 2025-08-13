import { Link as ScrollLink } from 'react-scroll';
import { Button } from '../ui/Button';
import { siteConfig } from '../../utils/siteConfig';

export const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center pt-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Hi, I'm{' '}
              <span className="gradient-text">
                {siteConfig.name}
              </span>
            </h1>
            <h2 className="text-xl md:text-2xl text-gray-400 mb-8">
              {siteConfig.title}
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto lg:mx-0">
              Crafting modern web experiences with React and the MERN stack. Let's build something amazing together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <ScrollLink to="projects" smooth={true} offset={-70} duration={500}>
                <Button variant="primary" className="w-full sm:w-auto">
                  View Projects
                </Button>
              </ScrollLink>
              <ScrollLink to="contact" smooth={true} offset={-70} duration={500}>
                <Button variant="outline" className="w-full sm:w-auto">
                  Contact Me
                </Button>
              </ScrollLink>
            </div>
          </div>
          <div className="order-first lg:order-last flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <img
                src="https://i.postimg.cc/xT7qj1KV/formal-dp1687098306233.jpg" 
                alt={siteConfig.name}
                className="rounded-full object-cover shadow-2xl"
                loading="lazy"
              />
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/20 to-accent/20 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
