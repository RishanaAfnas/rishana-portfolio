import { Briefcase } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolio';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

/**
 * Experience: Professional experience in an animated vertical career timeline.
 */
export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-[#0B1120] border-b border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            label="Professional Experience"
            title="Career Timeline"
            subtitle="Placeholder entries are provided below—update them with your actual companies, dates, and responsibilities."
          />
        </Reveal>

        <div className="relative ml-3 sm:ml-4 space-y-10">
          {/* Animated Vertical Gradient Track */}
          <div
            className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-teal-400/70 via-teal-400/20 to-white/[0.06]"
            aria-hidden="true"
          />

          {EXPERIENCE.map((item, index) => (
            <Reveal key={item.id} delay={index * 120} className="relative pl-8 sm:pl-11">
              {/* Pulsing Timeline dot */}
              <span className="absolute -left-[6px] top-7 w-3 h-3 rounded-full bg-teal-400 ring-4 ring-[#0B1120] shadow-[0_0_12px_rgba(45,212,191,0.65)]" />

              <div className="bg-[#11192C]/80 rounded-2xl border border-white/[0.07] p-6 sm:p-8 hover:border-teal-400/30 transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-50 flex items-center gap-2.5">
                      <Briefcase className="w-4 h-4 text-teal-400 hidden sm:inline" />
                      <span>{item.role}</span>
                    </h3>
                    <p className="text-sm font-medium text-teal-300/90 mt-1">
                      {item.company} &bull; {item.location}
                    </p>
                  </div>
                  <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-medium text-slate-300 w-fit">
                    {item.period}
                  </span>
                </div>

                <p className="text-sm sm:text-[15px] text-slate-400 leading-relaxed mb-5">
                  {item.description}
                </p>

                <ul className="space-y-2.5">
                  {item.highlights.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-slate-300"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-teal-400 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
