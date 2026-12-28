import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';

const previews = PROJECTS.filter(project => project.image);

/**
 * Projects: Balanced 3-column grid with equal-size project cards.
 */
export default function Projects() {
  const dialog = useRef(null);
  const [active, setActive] = useState(0);
  const current = previews[active];

  function move(step) {
    setActive(i => (i + step + previews.length) % previews.length);
  }

  return (
    <section id="projects" className="py-24 bg-[#0D1426] border-b border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            label="Featured Projects"
            title="Systems & applications I have worked on"
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, index) => (
            <Reveal
              key={project.id}
              delay={(index % 3) * 80}
              className="flex"
            >
              <ProjectCard
                project={project}
                onPreview={() => {
                  setActive(previews.indexOf(project));
                  dialog.current.showModal();
                }}
              />
            </Reveal>
          ))}
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="preview-title"
        className="m-auto w-[95vw] max-w-screen-2xl rounded-xl bg-slate-900 text-white backdrop:bg-black/85"
        onClick={event => {
          if (event.target === event.currentTarget) dialog.current.close();
        }}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft') move(-1);
          if (event.key === 'ArrowRight') move(1);
        }}
      >
        <div className="flex items-center justify-between gap-3 px-4 py-2">
          <h3 id="preview-title" aria-live="polite" className="font-semibold text-sm sm:text-lg">
            {current.title}{current.status && ' (' + current.status + ')'}
          </h3>
          <button type="button" aria-label="Close preview" onClick={() => dialog.current.close()} className="p-3 hover:text-teal-300">
            <X />
          </button>
        </div>
        <img src={current.image} alt={current.title + ' screenshot'} className="w-full max-h-[70dvh] object-contain" />
        <div className="flex items-center justify-center gap-5 py-1">
          <button type="button" aria-label="Previous screenshot" onClick={() => move(-1)} className="p-3 hover:text-teal-300">
            <ChevronLeft />
          </button>
          <span className="text-sm">{active + 1} / {previews.length}</span>
          <button type="button" aria-label="Next screenshot" onClick={() => move(1)} className="p-3 hover:text-teal-300">
            <ChevronRight />
          </button>
        </div>
      </dialog>
    </section>
  );
}
