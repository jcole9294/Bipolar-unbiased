"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Learn", href: "#pillars" },
    { label: "Research", href: "#research" },
    { label: "AI Tools", href: "#tools" },
    { label: "Treatment", href: "#framework" },
    { label: "Find Help", href: "#providers" },
    { label: "Family", href: "#family" },
  ];

  return (
    <div
      className={`sticky top-0 z-50 bg-cream border-b border-brown/10 transition-shadow ${
        scrolled ? "shadow-md" : ""
      }`}
    >
      <nav className="max-w-[1120px] mx-auto flex items-center justify-between px-4 py-3.5 gap-6">
        <Link href="/" className="font-display text-lg font-bold text-charcoal flex items-center gap-2.5">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <circle cx="14" cy="14" r="13" stroke="#7A9E7E" strokeWidth="2" />
            <path d="M9 14c0-3 2.5-5.5 5-5.5s5 2.5 5 5.5-2.5 5.5-5 5.5" stroke="#7A9E7E" strokeWidth="2" strokeLinecap="round" />
            <circle cx="14" cy="14" r="2" fill="#7A9E7E" />
          </svg>
          Bipolar Unbiased
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-7 items-center list-none p-0">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm font-medium text-brown hover:text-sage transition-colors">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#get-started" className="bg-sage text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-sage-dark transition-colors">
              Get Started
            </a>
          </li>
        </ul>

        {/* Hamburger */}
        <button
          className="md:hidden p-1 text-charcoal"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 12h18M3 6h18M3 18h18" />
          </svg>
        </button>

        {/* Mobile menu */}
        {menuOpen && (
          <ul className="absolute top-full left-0 right-0 bg-cream p-5 border-b border-brown/10 shadow-lg z-40 flex flex-col gap-4 list-none md:hidden">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-sm font-medium text-brown hover:text-sage"
                  onClick={() => setMenuOpen(false)}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#get-started" className="bg-sage text-white px-5 py-2 rounded-full text-sm font-semibold inline-block">
                Get Started
              </a>
            </li>
          </ul>
        )}
      </nav>
    </div>
  );
}
