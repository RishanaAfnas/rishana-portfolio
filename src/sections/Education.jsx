import { GraduationCap, Award } from 'lucide-react';
import { EDUCATION, CERTIFICATIONS } from '../data/portfolio';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

/**
 * Education: Education and certifications section in dark surface cards.
 */
export default function Education() {
  return (
    <section id="education" className="py-24 bg-[#0B1120] border-b border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            label="Credentials"
            title="Education & Certifications"
            subtitle="Update these placeholders with your academic degree and any relevant certifications."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Education Column */}
          <Reveal delay={60}>
            <h3 className="flex items-center gap-2.5 text-lg font-semibold text-slate-100 mb-5">
              <GraduationCap className="w-5 h-5 text-teal-400" />
              <span>Education</span>
            </h3>
            <div className="space-y-4">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.id}
                  className="bg-[#11192C]/80 rounded-2xl border border-white/[0.07] p-6 hover:border-teal-400/25 transition-colors"
                >
                  <p className="text-xs font-semibold text-teal-400 mb-1.5">
                    {edu.period}
                  </p>
                  <h4 className="text-base font-bold text-slate-100">
                    {edu.degree}
                  </h4>
                  <p className="text-sm text-slate-400 mt-1">{edu.institution}</p>
                  <p className="text-xs text-slate-500 mt-3">{edu.details}</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Certifications Column */}
          <Reveal delay={140}>
            <h3 className="flex items-center gap-2.5 text-lg font-semibold text-slate-100 mb-5">
              <Award className="w-5 h-5 text-teal-400" />
              <span>Certifications</span>
            </h3>
            <div className="space-y-4">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="bg-[#11192C]/80 rounded-2xl border border-white/[0.07] p-6 flex items-center justify-between gap-4 hover:border-teal-400/25 transition-colors"
                >
                  <div>
                    <h4 className="text-base font-bold text-slate-100">
                      {cert.title}
                    </h4>
                    <p className="text-sm text-slate-400 mt-0.5">{cert.issuer}</p>
                  </div>
                  <span className="text-xs font-medium px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-slate-300 shrink-0">
                    {cert.year}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
