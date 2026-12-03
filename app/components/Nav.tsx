"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Mail, Menu, Phone, X } from "lucide-react";
import BrandMark from "./BrandMark";
import { navLinks, site } from "../lib/site";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the drawer is open: lock page scroll, close on Escape, and close
  // if the window grows past the mobile breakpoint.
  useEffect(() => {
    if (!menuOpen) return;
    const close = () => setMenuOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const desktop = window.matchMedia("(min-width: 961px)");
    document.body.classList.add("is-locked");
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      document.body.classList.remove("is-locked");
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container site-header__inner">
        <BrandMark onClick={closeMenu} />

        <nav aria-label="Main">
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="nav-link"
                  aria-current={isActive(link.href) ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <Link href="/contact" className="btn btn--dark btn--sm nav-cta">
            Contact Us
          </Link>
          <button
            type="button"
            className="nav-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`mobile-menu ${menuOpen ? "is-open" : ""}`}
        inert={!menuOpen}
      >
        <nav aria-label="Mobile" className="container">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="mobile-menu__link"
                  aria-current={isActive(link.href) ? "page" : undefined}
                  onClick={closeMenu}
                >
                  {link.label}
                  <ArrowRight size={18} strokeWidth={1.6} />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="container mobile-menu__foot">
          <Link href="/contact" className="btn btn--dark" onClick={closeMenu}>
            Contact Us
          </Link>
          <a
            className="contact-line contact-line--light"
            href={site.phone.href}
          >
            <Phone size={18} strokeWidth={1.6} />
            {site.phone.label}
          </a>
          <a
            className="contact-line contact-line--light"
            href={site.email.href}
          >
            <Mail size={18} strokeWidth={1.6} />
            {site.email.label}
          </a>
        </div>
      </div>
    </header>
  );
}
