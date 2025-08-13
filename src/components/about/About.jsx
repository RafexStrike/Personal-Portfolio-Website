import { Card } from '../ui/Card';

export const About = () => {
  return (
    <section id="about" className="section-padding bg-surface/50">
      <div className="container mx-auto">
        <h2 className="section-heading">About Me</h2>
        <div className="max-w-4xl mx-auto">
          <Card className="prose prose-invert mx-auto">

            <p className="text-lg leading-relaxed mb-6">
              Hello — I'm Adnan Rafi. My programming journey began with C, C++, and Arduino programming, where I struggled to stay engaged. Eventually found my stride with JavaScript and the MERN stack. I prefer learning by explaining out loud and teaching myself concepts from first principles. I enjoy practical project work over abstract puzzles, and I focus on shipping real full-stack projects. Outside programming I enjoy reading. I bring persistence, curiosity, and a hands-on approach to every project.
            </p>

            <h3 className="text-xl font-semibold mb-4">What I Love Working On</h3>
            <ul className="space-y-2 list-none pl-0">
              <li className="flex items-center gap-2">
                <span className="text-accent">▹</span>
                Building responsive and accessible web applications
              </li>
              <li className="flex items-center gap-2">
                <span className="text-accent">▹</span>
                Creating intuitive user interfaces with modern React patterns
              </li>
              <li className="flex items-center gap-2">
                <span className="text-accent">▹</span>
                Developing full-stack features with the MERN stack
              </li>
              <li className="flex items-center gap-2">
                <span className="text-accent">▹</span>
                Optimizing performance and user experience
              </li>
            </ul>

            <div className="mt-6">
              <p className="text-gray-400 italic">
                "When I'm not coding, you'll find me exploring the latest web development trends or diving into a good book."
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
