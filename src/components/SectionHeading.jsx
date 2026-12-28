

/**
 * Reusable section heading with refined typography and teal accent label.
 */
export default function SectionHeading({ label, title, subtitle }) {
  return (
    <div className="max-w-2xl mb-14">
      <div className="inline-flex items-center gap-2 mb-3">
        <span className="w-6 h-px bg-teal-400/70" />
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-400">
          {label}
        </p>
      </div>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-50 leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base text-slate-400 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
