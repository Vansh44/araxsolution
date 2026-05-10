"use client";

const navLinks = [
  { label: "Who We Are", href: "who-we-are" },
  { label: "What We Do", href: "what-we-do" },
  { label: "Work With Us", href: "work-with-us" },
  { label: "News / Blog", href: "news-blog" },
  { label: "Contact Us", href: "contact" },
];

const services = [
  "Project Management",
  "SCADA & Control Systems",
  "Automation",
  "Technical Support",
  "Document Control",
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
          className="footer-inner"
          style={{
            borderBottom: "1px solid var(--border)",
            display: "grid",
            gap: "3rem",
            gridTemplateColumns: "2fr 1fr 1fr",
            paddingBottom: "2.5rem",
          }}
        >
          <div>
            <p
              style={{
                color: "var(--white)",
                fontFamily: "var(--font-display)",
                fontSize: "1.1rem",
                marginBottom: "0.5rem",
              }}
            >
              ARAX <span style={{ color: "var(--accent)" }}>Solutions</span>{" "}
              Trust
            </p>
            <p
              style={{
                color: "var(--text-muted)",
                fontSize: "0.8rem",
                marginBottom: "0.3rem",
              }}
            >
              Simplifying Complexity. Delivering Results.
            </p>
            <p style={{ color: "var(--text-faint)", fontSize: "0.72rem" }}>
              ARAX Holdings Pty Ltd ATF ARAX Solutions Trust
              <br />
              ABN: 72 524 382 619
            </p>
          </div>

          <div>
            <FooterHeading>Company</FooterHeading>
            <ul style={{ listStyle: "none" }}>
              {navLinks.map((link) => (
                <FooterLink key={link.href} href={link.href}>
                  {link.label}
                </FooterLink>
              ))}
            </ul>
          </div>

          <div>
            <FooterHeading>Services</FooterHeading>
            <ul style={{ listStyle: "none" }}>
              {services.map((service) => (
                <li key={service} style={{ marginBottom: "0.5rem" }}>
                  <span
                    style={{ color: "var(--text-muted)", fontSize: "0.83rem" }}
                  >
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          style={{
            alignItems: "center",
            color: "var(--text-faint)",
            display: "flex",
            flexWrap: "wrap",
            fontSize: "0.75rem",
            gap: "0.5rem",
            justifyContent: "space-between",
            paddingTop: "1.5rem",
          }}
        >
          <span>
            © {new Date().getFullYear()} ARAX Holdings Pty Ltd ATF ARAX
            Solutions Trust. All rights reserved.
          </span>
          <span style={{ color: "var(--accent)" }}>
            Australian-Based · Technology Focused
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

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <p
      style={{
        color: "var(--text-faint)",
        fontSize: "0.68rem",
        fontWeight: 600,
        letterSpacing: "0.14em",
        marginBottom: "1rem",
        textTransform: "uppercase",
      }}
    >
      {children}
    </p>
  );
}

function FooterLink({
  children,
  href,
}: {
  children: React.ReactNode;
  href: string;
}) {
  return (
    <li style={{ marginBottom: "0.5rem" }}>
      <a
        href={href}
        style={{
          color: "var(--text-muted)",
          fontSize: "0.83rem",
          textDecoration: "none",
        }}
      >
        {children}
      </a>
    </li>
  );
}
