
import Link from "next/link";

const footerLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-forest text-surface">

      <div className="mx-auto max-w-7xl px-5 pb-8 pt-16 md:px-8 md:pt-20">

        {/* FOOTER MAIN */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/20 pb-12 md:grid-cols-2 lg:grid-cols-3">

          {/* BRAND */}
          <div>
            <Link
              href="/"
              className="font-heading text-3xl font-bold tracking-tight"
            >
              Interior<span className="text-gold">.</span>Studio
            </Link>

            <p className="mt-5 max-w-sm text-base leading-relaxed text-surface/75">
              Thoughtfully designed spaces that bring beauty,
              comfort and functionality together.
            </p>

            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 font-heading text-sm font-bold text-gold transition hover:gap-4"
            >
              Start a Project <span>↗</span>
            </Link>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="mb-6 font-heading text-lg font-bold">
              Explore
            </h3>

            <ul className="space-y-4">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-surface/75 transition hover:text-gold"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="mb-6 font-heading text-lg font-bold">
              Let's Connect
            </h3>

            <p className="max-w-xs text-sm leading-relaxed text-surface/75">
              Have a space in mind? We'd love to hear about
              your ideas and help bring them to life.
            </p>

            <a
              href="mailto:hello@example.com"
              className="mt-5 inline-block text-sm font-medium text-gold transition hover:text-surface"
            >
              hello@example.com
            </a>

            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex rounded-full border border-surface/40 px-6 py-3 font-heading text-sm font-semibold transition hover:border-gold hover:bg-gold hover:text-ink"
              >
                Book a Consultation
              </Link>
            </div>
          </div>

        </div>

        {/* FOOTER BOTTOM */}
        <div className="flex flex-col justify-between gap-4 pt-7 text-sm text-surface/65 md:flex-row md:items-center">

          <p>
            © 2026 Interior Studio. All rights reserved.
          </p>

          <p>
            Designed with intention. Built for living.
          </p>

          <p>
    Designed & Developed by{" "}
    <a
      href="https://www.dynnova.io/"
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-gold transition hover:text-surface"
    >
      DYNNOVA SOFTWARES PRIVATE LIMITED
    </a>
  </p>

        </div>

      </div>

    </footer>
  );
}
