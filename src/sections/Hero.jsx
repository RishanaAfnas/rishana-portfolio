import { useState, useRef } from 'react';
import { MapPin, Download, ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import MagneticButton from '../components/MagneticButton';

/**
 * Hero: Visually striking dark hero section with interactive grid, cursor-following glow,
 * smooth headline reveal, and magnetic action buttons.
 */
export default function Hero() {
  const heroRef = useRef(null);
  const [cursor, setCursor] = useState({ x: 50, y: 35, active: false });

  const handleMouseMove = (e) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCursor({ x, y, active: true });
  };

  const handleMouseLeave = () => {
    setCursor((prev) => ({ ...prev, active: false }));
  };

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-[#0B1120] border-b border-white/[0.06] py-20 sm:py-28 lg:py-32"
    >
      {/* Subtle Interactive Grid Background */}
      <div
        className="pointer-events-none absolute inset-0 hero-grid opacity-40"
        aria-hidden="true"
      />

      {/* Cursor-Following Radial Glow */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: cursor.active ? 1 : 0.45,
          background: `radial-gradient(560px circle at ${cursor.x}% ${cursor.y}%, rgba(45, 212, 191, 0.13), transparent 60%)`
        }}
        aria-hidden="true"
      />

      {/* Ambient Base Lighting */}
      <div
        className="pointer-events-none absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full bg-teal-500/[0.07] blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-sky-500/[0.04] blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Intro & CTAs */}
          <div className="lg:col-span-7 space-y-7">
            <div className="hero-reveal hero-reveal-1 inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-slate-300 text-xs font-medium tracking-wide">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              <MapPin className="w-3.5 h-3.5 text-teal-400" />
              <span>{PROFILE.location}</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-6xl lg:text-[4.5rem] font-bold tracking-tight text-slate-50 leading-[1.08]">
                <span className="block hero-reveal hero-reveal-2">
                  {PROFILE.name}
                </span>
                <span className="block hero-reveal hero-reveal-3 mt-2 text-2xl sm:text-3xl lg:text-4xl font-medium text-teal-300/95 tracking-tight">
                  {PROFILE.title}
                </span>
              </h1>
            </div>

            <p className="hero-reveal hero-reveal-4 font-body text-base sm:text-lg text-slate-300/90 leading-[1.75] tracking-[0.01em] max-w-2xl font-normal">
              {PROFILE.experienceSummary} {PROFILE.tagline}
            </p>

            {/* Action Buttons with Subtle Magnetic Hover */}
            <div className="hero-reveal hero-reveal-5 flex flex-wrap items-center gap-4 pt-2">
              <MagneticButton>
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-teal-400 text-[#0B1120] text-sm font-semibold hover:bg-teal-300 transition-all shadow-lg shadow-teal-500/15"
                >
                  <span>View Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href={PROFILE.resumeUrl}
                  onClick={(e) => {
                    if (PROFILE.resumeUrl === '#resume-placeholder') {
                      e.preventDefault();
                      const contactEl = document.getElementById('resume-notice');
                      if (contactEl) contactEl.classList.remove('hidden');
                    }
                  }}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-white/[0.04] text-slate-100 text-sm font-semibold border border-white/[0.12] hover:border-teal-400/50 hover:bg-white/[0.07] transition-all"
                >
                  <Download className="w-4 h-4 text-teal-300" />
                  <span>Download Resume</span>
                </a>
              </MagneticButton>
            </div>

            <p
              id="resume-notice"
              className="hidden text-xs text-teal-200 bg-teal-500/10 border border-teal-400/25 rounded-md px-3.5 py-2 inline-block"
            >
              Placeholder: Replace <code className="text-teal-300">PROFILE.resumeUrl</code> with your actual PDF resume link.
            </p>
          </div>

          {/* Right Column: Floating Animated Developer Code Card */}
          <div className="hidden lg:block lg:col-span-5 hero-reveal hero-reveal-4">
            <div className="relative hero-float">
              {/* Soft Ambient Glow Behind Card */}
              <div
                className="pointer-events-none absolute -inset-4 rounded-3xl bg-teal-400/10 blur-2xl"
                aria-hidden="true"
              />

              <div className="relative rounded-2xl border border-white/[0.1] bg-[#0F172A]/90 backdrop-blur-xl shadow-2xl overflow-hidden">
                {/* Editor Top Bar */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.07] bg-white/[0.02]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="font-mono-accent text-[11px] text-slate-400">
                    developer.php
                  </span>
                </div>

                {/* Code Snippet */}
                <pre className="p-6 font-mono-accent text-[13px] leading-relaxed text-slate-300 overflow-x-auto">
                  <code>
                    <span className="text-teal-400">class</span>{' '}
                    <span className="text-sky-300">Developer</span>
                    {' {\n'}
                    {'  '}
                    <span className="text-teal-400">public string</span>{' '}
                    <span className="text-slate-100">$name</span> ={' '}
                    <span className="text-emerald-300">&apos;{PROFILE.name}&apos;</span>;{'\n'}
                    {'  '}
                    <span className="text-teal-400">public string</span>{' '}
                    <span className="text-slate-100">$location</span> ={' '}
                    <span className="text-emerald-300">&apos;{PROFILE.location}&apos;</span>;{'\n'}
                    {'  '}
                    <span className="text-teal-400">public array</span>{' '}
                    <span className="text-slate-100">$stack</span> = [{'\n'}
                    {'    '}
                    <span className="text-emerald-300">&apos;PHP&apos;</span>,{' '}
                    <span className="text-emerald-300">&apos;Laravel&apos;</span>,{'\n'}
                    {'    '}
                    <span className="text-emerald-300">&apos;React&apos;</span>,{' '}
                    <span className="text-emerald-300">&apos;MySQL&apos;</span>,{'\n'}
                    {'  '}];{'\n\n'}
                    {'  '}
                    <span className="text-teal-400">public function</span>{' '}
                    <span className="text-sky-300">focus</span>() {'{\n'}
                    {'    '}
                    <span className="text-teal-400">return</span>{' '}
                    <span className="text-emerald-300">&apos;Clean, scalable APIs&apos;</span>;
                    <span className="inline-block w-2 h-4 ml-1 align-middle bg-teal-400 animate-pulse" />
                    {'\n  }\n}'}
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
