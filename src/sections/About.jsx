import { PROFILE } from '../data/portfolio';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

/**
 * About: Brief professional background with refined dark surface card.
 */
export default function About() {
  return (
    <section id="about" className="py-24 bg-[#0B1120] border-b border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            label="About Me"
            title="Building software for payments and commerce"
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-8 space-y-5 text-base sm:text-[17px] text-slate-400 leading-relaxed" delay={80}>
            {PROFILE.about.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal className="lg:col-span-4 lg:-mt-28 bg-[#11192C]/90 rounded-2xl border border-white/[0.08] p-7 space-y-5" delay={160}>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">
              Quick Profile
            </h3>
            <dl className="space-y-4 text-sm">
              <div className="flex justify-between gap-4 border-b border-white/[0.06] pb-3">
                <dt className="text-slate-500">Role</dt>
                <dd className="font-medium text-slate-100 text-right">{PROFILE.title}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-white/[0.06] pb-3">
                <dt className="text-slate-500">Location</dt>
                <dd className="font-medium text-slate-100 text-right">{PROFILE.location}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-white/[0.06] pb-3">
                <dt className="text-slate-500">Experience</dt>
                <dd className="font-medium text-slate-100 text-right">{PROFILE.experience}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Core Stack</dt>
                <dd className="font-medium text-teal-300 text-right">PHP &amp; Laravel</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
