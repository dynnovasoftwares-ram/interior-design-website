
import Link from "next/link";

export default function Button({
  children,
  href = "/contact",
  variant = "primary",
  className = "",
}) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-heading text-sm font-bold transition-all duration-300 hover:-translate-y-1";

  const variants = {
    primary:
      "bg-forest text-surface hover:bg-burgundy",

    secondary:
      "border-2 border-ink bg-transparent text-ink hover:bg-ink hover:text-surface",

    gold:
      "bg-gold text-ink hover:bg-burgundy hover:text-surface",
  };

  return (
    <Link
      href={href}
      className={`${baseStyles} ${variants[variant] || variants.primary} ${className}`}
    >
      {children}
    </Link>
  );
}
