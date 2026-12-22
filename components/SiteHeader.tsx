"use client";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import Logo from "./Logo";
import { usePathname } from "next/navigation";
import { useState, useRef } from "react";
const links = [
  ["Home", "/"],
  ["Company", "/about"],
  ["Services", "/services"],
  ["Our Projects", "/our-projects"],
  ["Gallery", "/gallery"],
  ["Reviews", "/reviews"],
  ["Contact", "/contact"],
];
export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-2">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2 sm:gap-3"
          aria-label="Visen Construction home"
        >
          <Logo />
        </Link>
        <nav
          id="primary-nav"
          aria-label="Primary"
          className={`site-nav ${open ? "mobile-open" : ""}`}
        >
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={href === pathname ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex gap-1 items-center">
          <Link
            href="/contact-book"
            onClick={() => setOpen(false)}
            className="primary small-cta"
          >
            Book Consultation
          </Link>
          <button
            ref={toggle}
            className="lg:hidden p-2"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
