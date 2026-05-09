"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "Who We Are", href: "/who-we-are" },
  { label: "What We Do", href: "/what-we-do" },
  { label: "Work With Us", href: "/work-with-us" },
  { label: "News / Blog", href: "/news-blog" },
  // { label: "Contact", href: "/contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "1.1rem 3rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: scrolled ? "rgba(11,23,36,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled
          ? "1px solid var(--border)"
          : "1px solid transparent",
        transition: "background 0.4s, border-color 0.4s, backdrop-filter 0.4s",
      }}
    >
      <Link href="/" style={{ textDecoration: "none" }}>
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "1.15rem",
            color: "var(--white)",
          }}
        >
          ARAX <span style={{ color: "var(--accent)" }}>Solutions</span> Trust
        </span>
      </Link>

      <ul
        className="desktop-nav"
        style={{ display: "flex", gap: "2rem", listStyle: "none" }}
      >
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                style={{
                  color: isActive ? "var(--accent)" : "var(--text-muted)",
                  fontSize: "0.76rem",
                  fontWeight: isActive ? 600 : 500,
                  letterSpacing: "0.1em",
                  textDecoration: "none",
                  textTransform: "uppercase",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(event) =>
                  ((event.target as HTMLElement).style.color = "var(--accent)")
                }
                onMouseLeave={(event) =>
                  ((event.target as HTMLElement).style.color = isActive
                    ? "var(--accent)"
                    : "var(--text-muted)")
                }
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>

      <Link
        href="/contact"
        style={{
          background: "var(--accent)",
          borderRadius: "3px",
          color: "var(--navy)",
          fontSize: "0.78rem",
          fontWeight: 600,
          letterSpacing: "0.08em",
          padding: "0.5rem 1.4rem",
          textDecoration: "none",
          textTransform: "uppercase",
        }}
      >
        Contact Us
      </Link>

      <style>{`
        @media (max-width: 860px) {
          .desktop-nav { display: none !important; }
        }
      `}</style>
    </nav>
  );
}
