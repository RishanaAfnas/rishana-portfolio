import { PROFILE } from '../data/portfolio';

const currentYear = new Date().getFullYear();

/**
 * Footer: Minimal dark footer.
 */
export default function Footer() {
  return (
    <footer className="bg-[#0B1120] border-t border-white/[0.06] py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <p>
          &copy; {currentYear} {PROFILE.name}. All rights reserved.
        </p>
        <p>Built with React &amp; Tailwind CSS</p>
      </div>
    </footer>
  );
}
