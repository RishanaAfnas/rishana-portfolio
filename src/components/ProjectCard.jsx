import { Layers } from 'lucide-react';

/**
 * ProjectCard: Reusable equal-size card with animated border glow and hover lift.
 */
export default function ProjectCard({ project }) {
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
        {/* Visual Preview Area */}
        <div
          className="relative h-40 border-b border-white/[0.06] bg-gradient-to-br from-[#141F36] to-[#0E1628] flex flex-col items-center justify-center p-6 text-center overflow-hidden"
        >
          {/* Subtle Hover Sheen */}
          <div
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(360px_circle_at_50%_0%,rgba(45,212,191,0.14),transparent_70%)]"
            aria-hidden="true"
          />
          <Layers className="relative w-8 h-8 text-slate-500 group-hover:text-teal-400/90 group-hover:scale-110 transition-all duration-300 mb-2" />
          <span className="relative text-xs font-medium text-slate-500">
            Project Preview Placeholder
          </span>
          {project.status === 'In Progress' && (
            <span className="absolute top-4 right-4 px-3 py-1 rounded-full text-[11px] font-semibold bg-amber-400/10 text-amber-300 border border-amber-400/25">
              In Progress
            </span>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-col flex-grow p-6 sm:p-7">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-teal-400">
              {project.category}
            </span>
          </div>

          <h3 className="text-lg font-bold text-slate-50 group-hover:text-teal-200 transition-colors mb-2.5">
            {project.title}
          </h3>

          <p className="text-sm text-slate-300 leading-relaxed mb-3">
            {project.description}
          </p>

          <p className="text-xs text-slate-500 leading-relaxed mb-6">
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
