"use client";
const navLinks = [
  { label: "Our Model", href: "#model" },
  { label: "Challenges", href: "#challenges" },
  { label: "Benefits", href: "#benefits" },
  { label: "Engage", href: "#engage" },
];

const services = [
  "Project Management",
  "SCADA & Control Systems",
  "Automation",
  "Technical Support",
];

export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--navy-mid)",
        borderTop: "1px solid var(--border)",
        padding: "3.5rem 3rem 2rem",
      }}
    >
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr",
            gap: "3rem",
            paddingBottom: "2.5rem",
            borderBottom: "1px solid var(--border)",
          }}
          className="footer-inner"
        >
          {/* Brand */}
          <div>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.1rem",
                color: "var(--white)",
                marginBottom: "0.5rem",
              }}
            >
              ARAX <span style={{ color: "var(--accent)" }}>Solutions</span>{" "}
              Trust
            </p>
            <p
              style={{
                fontSize: "0.8rem",
                color: "var(--text-muted)",
                marginBottom: "0.3rem",
              }}
            >
              Simplifying Complexity. Delivering Results.
            </p>
            <p style={{ fontSize: "0.72rem", color: "var(--text-faint)" }}>
              ARAX Holdings Pty Ltd ATF ARAX Solutions Trust
              <br />
              ABN: 72 524 382 619
            </p>
          </div>

          {/* Company */}
          <div>
            <p
              style={{
                fontSize: "0.68rem",
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "var(--text-faint)",
                marginBottom: "1rem",
              }}
            >
              Company
            </p>
            <ul style={{ listStyle: "none" }}>
              {navLinks.map((l) => (
                <li key={l.href} style={{ marginBottom: "0.5rem" }}>
                  <a
                    href={l.href}
                    style={{
                      textDecoration: "none",
                      color: "var(--text-muted)",
                      fontSize: "0.83rem",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) =>
                      ((e.target as HTMLElement).style.color = "var(--accent)")
                    }
                    onMouseLeave={(e) =>
                      ((e.target as HTMLElement).style.color =
                        "var(--text-muted)")
                    }
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p
              style={{
                fontSize: "0.68rem",
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "var(--text-faint)",
                marginBottom: "1rem",
              }}
            >
              Services
            </p>
            <ul style={{ listStyle: "none" }}>
              {services.map((s) => (
                <li key={s} style={{ marginBottom: "0.5rem" }}>
                  <span
                    style={{ fontSize: "0.83rem", color: "var(--text-muted)" }}
                  >
                    {s}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: "1.5rem",
            fontSize: "0.75rem",
            color: "var(--text-faint)",
            flexWrap: "wrap",
            gap: "0.5rem",
          }}
        >
          <span>
            © {new Date().getFullYear()} ARAX Holdings Pty Ltd ATF ARAX
            Solutions Trust. All rights reserved.
          </span>
          <span style={{ color: "var(--accent)" }}>
            Australia-Led · Globally Capable
          </span>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-inner { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
      `}</style>
    </footer>
  );
}
