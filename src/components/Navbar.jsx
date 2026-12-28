import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE, NAV_LINKS } from '../data/portfolio';

export default function Navbar({ activeSection }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0B1120]/80 backdrop-blur-xl border-b border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Name */}
          <a
            href="#home"
            className="text-base font-semibold tracking-tight text-slate-50 flex items-center gap-3 group"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-teal-500/10 border border-teal-400/30 text-teal-300 text-xs font-bold tracking-wider group-hover:bg-teal-500/20 transition-colors">
              RM
            </span>
            <span className="group-hover:text-teal-300 transition-colors">
              {PROFILE.name}
            </span>
          </a>

          {/* Desktop Navigation with Active Indicator */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={'#' + link.id}
                  className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? 'text-teal-300'
                      : 'text-slate-400 hover:text-slate-50'
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute left-3.5 right-3.5 bottom-1 h-[2px] rounded-full bg-teal-400 transition-all duration-300 ${
                      isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-slate-300 hover:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-teal-400/60"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div className="md:hidden border-t border-white/[0.06] bg-[#0B1120]/95 backdrop-blur-xl">
          <div className="px-4 py-3 space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={'#' + link.id}
                  onClick={handleLinkClick}
                  className={`block px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-teal-500/10 text-teal-300 border border-teal-400/20'
                      : 'text-slate-300 hover:bg-white/[0.05] hover:text-teal-300'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
