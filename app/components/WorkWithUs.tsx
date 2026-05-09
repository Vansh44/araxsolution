"use client";

import Link from "next/link";

const whyArax = [
  "Local accountability, global efficiency",
  "Rapid integration into existing client environments",
  "Built-in knowledge transfer and documentation",
  "Strong safety, compliance, and quality focus",
];

export default function WorkWithUs() {
  return (
    <section
      id="work-with-us"
      style={{ background: "var(--navy-mid)", padding: "5rem 3rem" }}
    >
      <div style={{ margin: "0 auto", maxWidth: 1080 }}>
        <div
          style={{
            display: "grid",
            gap: "4rem",
            gridTemplateColumns: "1fr 1fr",
            alignItems: "center",
          }}
          className="work-content"
        >
          <div>
            <Eyebrow>Why ARAX</Eyebrow>
            <h2
              style={{
                color: "var(--white)",
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.9rem, 3vw, 2.7rem)",
                marginBottom: "1.5rem",
              }}
            >
              Partnering for success.
            </h2>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {whyArax.map((item, index) => (
                <li
                  key={index}
                  style={{
                    color: "var(--text-primary)",
                    fontSize: "0.95rem",
                    marginBottom: "1rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.8rem",
                  }}
                >
                  <span style={{ color: "var(--accent)" }}>✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div
            style={{
              background: "rgba(255,255,255,0.025)",
              border: "1px solid var(--border)",
              borderRadius: "10px",
              padding: "3rem",
              textAlign: "center",
            }}
          >
            <h3
              style={{
                color: "var(--white)",
                fontSize: "1.4rem",
                marginBottom: "1rem",
                fontFamily: "var(--font-display)",
              }}
            >
              Ready to streamline your delivery?
            </h3>
            <p
              style={{
                color: "var(--text-muted)",
                fontSize: "0.9rem",
                marginBottom: "2rem",
              }}
            >
              Whether you need end-to-end project execution or flexible
              resourcing, we are ready to assist.
            </p>
            <Link
              href="/contact"
              style={{
                display: "inline-block",
                background: "var(--accent)",
                borderRadius: "3px",
                color: "var(--navy)",
                fontSize: "0.85rem",
                fontWeight: 600,
                letterSpacing: "0.05em",
                padding: "0.9rem 2rem",
                textDecoration: "none",
                textTransform: "uppercase",
                transition: "opacity 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.opacity = "0.9")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.opacity = "1")
              }
            >
              Tell us about your project →
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .work-content { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p
      style={{
        color: "var(--accent)",
        fontSize: "0.68rem",
        fontWeight: 600,
        letterSpacing: "0.18em",
        marginBottom: "0.75rem",
        textTransform: "uppercase",
      }}
    >
      {children}
    </p>
  );
}
