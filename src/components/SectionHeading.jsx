export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  accent = 'crimson',
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const eyebrowColors = {
    crimson: 'text-rose-300 border-rose-500/35 bg-rose-500/12',
    violet: 'text-rose-300 border-rose-500/35 bg-rose-500/12',
    emerald: 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10',
    amber: 'text-amber-300 border-amber-500/30 bg-amber-500/10',
    blue: 'text-sky-300 border-sky-500/30 bg-sky-500/10',
  }[accent] || 'text-rose-300 border-rose-500/35 bg-rose-500/12';

  return (
    <div className={`max-w-3xl ${alignClass}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${eyebrowColors}`}
        >
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
