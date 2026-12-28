import { PROJECTS } from '../data/portfolio';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';

/**
 * Projects: Balanced 3-column grid with equal-size project cards.
 */
export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-[#0D1426] border-b border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            label="Featured Projects"
            title="Systems & applications I have worked on"
            subtitle="A balanced showcase of enterprise platforms, business management systems, and my ongoing personal learning project."
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, index) => (
            <Reveal
              key={project.id}
              delay={(index % 3) * 80}
              className="flex"
            >
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
