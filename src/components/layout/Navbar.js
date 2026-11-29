
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/95 backdrop-blur-md">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">

        {/* BRAND LOGO */}
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="font-heading text-2xl font-bold tracking-tight text-ink"
        >
          Interior<span className="text-burgundy">.</span>Studio
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {navigation.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`font-heading text-sm font-medium transition-colors duration-200 hover:text-burgundy ${
                  isActive ? "text-burgundy" : "text-ink"
                }`}
              >
                {item.name}
              </Link>
            );
          })}

          <Link
            href="/contact"
            className="rounded-full bg-forest px-6 py-3 font-heading text-sm font-bold text-surface transition-all duration-300 hover:-translate-y-1 hover:bg-burgundy"
          >
            Let's Talk <span aria-hidden="true">↗</span>
          </Link>
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition hover:bg-surface md:hidden"
        >
          <span className="text-2xl leading-none">
            {menuOpen ? "×" : "☰"}
          </span>
        </button>

      </div>

      {/* MOBILE NAVIGATION */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-line bg-bg transition-all duration-300 md:hidden ${
          menuOpen
            ? "max-h-96 opacity-100"
            : "max-h-0 border-transparent opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <nav className="mx-auto flex max-w-7xl flex-col px-5 py-4">

          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              className={`border-b border-line py-4 font-heading text-base transition-colors hover:text-burgundy ${
                pathname === item.href
                  ? "font-bold text-burgundy"
                  : "text-ink"
              }`}
            >
              {item.name}
            </Link>
          ))}

          <Link
            href="/contact"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
            className="mt-5 rounded-full bg-forest px-6 py-4 text-center font-heading font-bold text-surface transition hover:bg-burgundy"
          >
            Let's Talk ↗
          </Link>

        </nav>
      </div>

    </header>
  );
}
