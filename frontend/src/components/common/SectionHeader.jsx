import Reveal from "./Reveal";

/**
 * Consistent section header: label + heading + optional description.
 * `align` can be "center" or "left".
 */
export default function SectionHeader({
  label,
  heading,
  description,
  align = "center",
}) {
  const alignment = align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <Reveal className={`flex flex-col ${alignment}`}>
      {label && (
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold-600/20 bg-gold-600/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold-600">
          {label}
        </span>
      )}
      <h2 className="font-serif text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
        {heading}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-500 sm:text-lg">
          {description}
        </p>
      )}
      <div className="mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-gold-600 to-gold-400" />
    </Reveal>
  );
}
