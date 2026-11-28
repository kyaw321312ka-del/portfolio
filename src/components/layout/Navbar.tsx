"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Experience", href: "/experience" },
  { name: "Skills", href: "/skills" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="nav-shell container-custom" aria-label="Main navigation">
        <Link className="brand" href="/" aria-label="Kyaw Zayar Min home">
          <span className="brand-mark" aria-hidden="true">
            <svg
              aria-hidden="true"
              fill="none"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7 4v16m10-16-9 8 9 8"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.8"
              />
            </svg>
          </span>
          <span className="brand-name">Kyaw Zayar Min</span>
        </Link>

        <div className="nav-links nav-desktop-links">
          {navLinks.map((link) => (
            <Link href={link.href} key={link.href}>
              {link.name}
            </Link>
          ))}
        </div>

        <Link className="nav-contact nav-talk" href="/contact">
          Let&apos;s Talk
        </Link>

        <button
          className="nav-toggle"
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          aria-controls={isOpen ? "mobile-navigation" : undefined}
        >
          {isOpen ? (
            <X size={26} aria-hidden="true" />
          ) : (
            <Menu size={26} aria-hidden="true" />
          )}
        </button>
      </nav>

      {isOpen ? (
        <div className="nav-mobile" id="mobile-navigation">
          <div className="nav-mobile-links container-custom">
            {navLinks.map((link) => (
              <Link
                href={link.href}
                key={link.href}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
