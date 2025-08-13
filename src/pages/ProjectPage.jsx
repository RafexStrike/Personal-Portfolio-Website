import { ProjectDetail } from '../components/projects/ProjectDetail';
import { SEO } from '../utils/seo';

export const ProjectPage = () => {
  return (
    <>
      <SEO title="Project Details" />
      <ProjectDetail />
    </>
  );
};
