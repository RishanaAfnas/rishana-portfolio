import { ChevronRight } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolio';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

/**
 * Skills: Technical skills grouped by category in refined dark cards.
 */
export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#0D1426] border-b border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            label="Technical Skills"
            title="Tools & technologies I work with"
            subtitle="Grouped into backend, frontend, databases, and development tools for easy scanning."
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILL_GROUPS.map((group, index) => {
            const IconComponent = group.icon;
            return (
              <Reveal key={group.id} delay={index * 70}>
                <div className="group h-full bg-[#11192C]/80 rounded-2xl border border-white/[0.07] p-6 hover:border-teal-400/35 hover:-translate-y-1 transition-all duration-300">
                  <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-400/20 text-teal-300 flex items-center justify-center mb-5 group-hover:bg-teal-500/15 group-hover:scale-105 transition-all">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-100 mb-4">
                    {group.title}
                  </h3>
                  <ul className="space-y-2.5">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center gap-2.5 text-sm text-slate-400"
                      >
                        <ChevronRight className="w-3.5 h-3.5 text-teal-400/80 shrink-0" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
