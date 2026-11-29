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
        <span className="inline-flex items-center gap-2 rounded-full border border-[#2ee8b7]/35 bg-[#2ee8b7]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#2ee8b7]">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-blue-100/80 sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
