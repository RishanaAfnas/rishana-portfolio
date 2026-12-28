import { Mail, Contact as ContactIcon, GitFork, ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import Reveal from '../components/Reveal';

/**
 * Contact: Clean contact section with LinkedIn, GitHub, and email links.
 */
export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-24 bg-[#0D1426]">
      <div
        className="pointer-events-none absolute -bottom-24 right-1/4 w-[420px] h-[420px] rounded-full bg-teal-500/[0.05] blur-[120px]"
        aria-hidden="true"
      />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-6 h-px bg-teal-400/70" />
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-400">
              Contact
            </p>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-50">
            Let&apos;s connect
          </h2>
          <p className="mt-4 text-base text-slate-400 leading-relaxed">
            I am open to discussing software development opportunities, technical collaborations, and new projects. Feel free to reach out via email or connect on LinkedIn and GitHub.
          </p>
        </Reveal>

        <Reveal delay={100} className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Email Card */}
          <a
            href={`mailto:${PROFILE.email}`}
            className="group flex items-center gap-4 p-5 rounded-2xl bg-[#11192C]/90 border border-white/[0.08] hover:border-teal-400/45 hover:-translate-y-0.5 transition-all"
          >
            <div className="w-11 h-11 rounded-xl bg-teal-500/10 border border-teal-400/20 text-teal-300 flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-500">Email</p>
              <p className="text-sm font-semibold text-slate-100 truncate group-hover:text-teal-300 transition-colors">
                {PROFILE.email}
              </p>
            </div>
          </a>

          {/* LinkedIn Card */}
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 p-5 rounded-2xl bg-[#11192C]/90 border border-white/[0.08] hover:border-teal-400/45 hover:-translate-y-0.5 transition-all"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-teal-500/10 border border-teal-400/20 text-teal-300 flex items-center justify-center shrink-0">
                <ContactIcon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">LinkedIn</p>
                <p className="text-sm font-semibold text-slate-100 group-hover:text-teal-300 transition-colors">
                  Connect on LinkedIn
                </p>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-teal-300 shrink-0" />
          </a>

          {/* GitHub Card */}
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 p-5 rounded-2xl bg-[#11192C]/90 border border-white/[0.08] hover:border-teal-400/45 hover:-translate-y-0.5 transition-all"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-teal-500/10 border border-teal-400/20 text-teal-300 flex items-center justify-center shrink-0">
                <GitFork className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">GitHub</p>
                <p className="text-sm font-semibold text-slate-100 group-hover:text-teal-300 transition-colors">
                  View Repositories
                </p>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-teal-300 shrink-0" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
