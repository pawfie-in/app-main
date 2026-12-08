// SectionHeading.jsx — Consistent heading style used across Pawfie.in sections.

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  centered = false,
  light = false,
}) {
  return (
    <div className={`mb-10 ${centered ? 'text-center' : ''}`}>
      {eyebrow && (
        <p
          className={`text-xs font-bold uppercase tracking-[0.18em] mb-2.5 ${
            light ? 'text-[#FCAECB]' : 'text-[#77001E]'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-2xl md:text-3xl lg:text-4xl font-bold mb-3 tracking-tight ${
          light ? 'text-white' : 'text-[#2B1018]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-base md:text-lg max-w-2xl leading-relaxed ${
            centered ? 'mx-auto' : ''
          } ${light ? 'text-white/90' : 'text-[#6A4853]'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
