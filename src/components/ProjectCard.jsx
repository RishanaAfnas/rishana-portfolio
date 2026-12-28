import { Layers, Maximize2, CalendarDays } from 'lucide-react';

/**
 * ProjectCard: Reusable equal-size card with animated border glow and hover lift.
 */
export default function ProjectCard({ project, onPreview }) {
  return (
    <article
      className="project-card group relative flex flex-col w-full rounded-2xl p-[1px] overflow-hidden transition-transform duration-300 hover:-translate-y-1"
    >
      {/* Animated Border Layer */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/[0.1] via-white/[0.04] to-white/[0.06] group-hover:from-teal-400/60 group-hover:via-sky-400/20 group-hover:to-teal-400/40 transition-all duration-500"
        aria-hidden="true"
      />

      {/* Inner Card Surface */}
      <div className="relative flex flex-col flex-grow rounded-[15px] bg-[#11192C] overflow-hidden">
        {project.image ? (
          <button
            type="button"
            aria-label={'Enlarge preview of ' + project.title}
            aria-haspopup="dialog"
            onClick={onPreview}
            className="relative aspect-[2.18] w-full overflow-hidden bg-white cursor-zoom-in focus-visible:outline-offset-[-4px] focus-visible:outline-teal-500"
          >
            <img
              src={project.image}
              alt=""
              loading="lazy"
              className="w-full h-full object-contain motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:scale-105"
            />
            <Maximize2 className="absolute bottom-2 right-2 p-1.5 w-7 h-7 rounded-md bg-slate-950/75 text-white pointer-events-none" />
          </button>
        ) : (
          <div className="aspect-[2.18] grid place-items-center bg-gradient-to-br from-teal-900/40 to-slate-950 border-b border-white/10">
            {project.id === 'eventpro' ? (
              <CalendarDays className="w-12 h-12 text-teal-300" />
            ) : (
              <Layers className="w-12 h-12 text-teal-300" />
            )}
          </div>
        )}

        {/* Content */}
        <div className="flex flex-col flex-grow p-6 sm:p-7">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-2.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-teal-400">
              {project.category}
            </span>
            {project.status && (
              <span className="rounded-full bg-white/5 px-2.5 py-1 text-xs text-slate-200">
                {project.status}
              </span>
            )}
          </div>

          <h3 className="text-lg font-bold text-slate-50 group-hover:text-teal-200 transition-colors mb-2.5">
            {project.title}
          </h3>

          <p className="text-sm text-slate-300 leading-relaxed mb-3">
            {project.description}
          </p>

          <p className="text-sm text-slate-400 leading-relaxed mb-6">
            {project.details}
          </p>

          {/* Refined Technology Badges */}
          <div className="mt-auto pt-4 border-t border-white/[0.06] flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.07] text-slate-300 text-xs font-medium tracking-wide group-hover:border-teal-400/20 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
