export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-3xl ${alignClass}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-[#ffd36d]/35 bg-[#ffd36d]/12 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#ffd36d]">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#fffaf0] sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-[#d9e4ec] sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
