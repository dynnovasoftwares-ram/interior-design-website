
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}) {
  const alignment =
    align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <div className={`max-w-3xl ${alignment}`}>

      {eyebrow && (
        <span className="mb-4 inline-block font-heading text-xs font-bold uppercase tracking-[0.15em] text-burgundy">
          {eyebrow}
        </span>
      )}

      <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-ink md:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
          {description}
        </p>
      )}

    </div>
  );
}
