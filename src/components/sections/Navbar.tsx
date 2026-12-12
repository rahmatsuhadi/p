"use client";

import { List, X } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const shellRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const closeOutside = (event: PointerEvent) => {
      if (!shellRef.current?.contains(event.target as Node)) {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("pointerdown", closeOutside);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("pointerdown", closeOutside);
    };
  }, [mobileOpen]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: route changes intentionally close the mobile menu
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header ref={shellRef} className="site-nav-shell">
      <nav className="site-nav" aria-label="Main navigation">
        <Link
          href="/"
          className="site-wordmark"
          aria-label="Rahmat Suhadi, home"
        >
          Rahmat<span>.</span>
        </Link>
        <div className="site-nav-links">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <Link href="/contact" className="site-nav-cta">
          Let’s Talk
        </Link>
        <button
          ref={menuButtonRef}
          type="button"
          className="site-menu-toggle"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={
            mobileOpen ? "Close navigation menu" : "Open navigation menu"
          }
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? (
            <X size={18} aria-hidden="true" />
          ) : (
            <List size={18} aria-hidden="true" />
          )}
          <span>Menu</span>
        </button>
      </nav>
      <nav
        id="mobile-navigation"
        className="site-mobile-menu"
        aria-label="Mobile navigation"
        hidden={!mobileOpen}
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={pathname === link.href ? "page" : undefined}
            onClick={() => setMobileOpen(false)}
          >
            {link.label}
          </Link>
        ))}
        <Link href="/contact" onClick={() => setMobileOpen(false)}>
          Let’s Talk
        </Link>
      </nav>
    </header>
  );
}
