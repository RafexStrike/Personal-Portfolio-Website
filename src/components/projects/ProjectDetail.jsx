import { useParams, Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { projects } from '../../data/projects';

export const ProjectDetail = () => {
  const { slug } = useParams();
  const project = projects.find(p => p.slug === slug);

  if (!project) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Card className="text-center">
          <h2 className="text-2xl font-bold mb-4">Project Not Found</h2>
          <p className="text-gray-400 mb-6">The project you're looking for doesn't exist.</p>
          <Link to="/">
            <Button variant="primary">Back to Home</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <Link to="/" className="inline-block mb-8">
        <Button variant="ghost" className="!p-0">
          ← Back to Projects
        </Button>
      </Link>

      <Card>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <img
              src={project.image}
              alt={project.name}
              className="rounded-lg w-full h-auto"
              loading="lazy"
            />
          </div>

          <div>
            <h1 className="text-3xl font-bold mb-4">{project.name}</h1>
            <p className="text-gray-400 mb-6">{project.briefDescription}</p>

            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold mb-3">Key Features</h2>
                <ul className="list-none space-y-2">
                  {project.fullDescription.map((desc, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-accent mt-1">▹</span>
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-3">Tech Stack</h2>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map(tech => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-primary/20 text-primary border border-primary/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-3">Challenges & Solutions</h2>
                <p className="text-gray-400">{project.challenges}</p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-3">Future Improvements</h2>
                <p className="text-gray-400">{project.improvements}</p>
              </div>

              <div className="flex flex-wrap gap-4">
                {project.liveSite && project.liveSite !== '#' && (
                  <a
                    href={project.liveSite}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="primary">
                      Live Demo
                    </Button>
                  </a>
                )}
                <a
                  href={project.clientGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline">
                    View Code
                  </Button>
                </a>
                {project.serverApi && (
                  <a
                    href={project.serverApi}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {/* <Button variant="ghost">
                      API Docs
                    </Button> */}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
