"use client";

import React from "react";

const values = [
  { icon: "🛡️", title: "Integrity" },
  { icon: "⭐", title: "Excellence" },
  { icon: "🤝", title: "Reliability" },
  { icon: "💡", title: "Innovation" },
  { icon: "🔗", title: "Collaboration" },
  { icon: "🎯", title: "Customer Focus" },
];

export default function WhoWeAre() {
  return (
    <section style={{ background: "var(--navy-mid)", padding: "5rem 3rem" }}>
      <div style={{ margin: "0 auto", maxWidth: 1080 }}>
        
        {/* About Section */}
        <div
          className="who-about"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "4rem",
            marginBottom: "5rem",
            alignItems: "center",
          }}
        >
          <div>
            <Eyebrow>About Us</Eyebrow>
            <h2
              style={{
                color: "var(--white)",
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.9rem, 3vw, 2.7rem)",
                marginBottom: "1.2rem",
              }}
            >
              Dependable delivery for complex technical environments.
            </h2>
            <p
              style={{
                color: "var(--text-muted)",
                fontSize: "0.95rem",
                lineHeight: 1.8,
              }}
            >
              Operated by ARAX Holdings Pty Ltd as Trustee, we specialise in
              project management, automation, and technical support for SCADA,
              control, and telemetry systems. Based in Springfield Lakes,
              Queensland, we serve clients across water & wastewater, power &
              renewables, and mining sectors.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gap: "1.5rem",
            }}
          >
            {/* Mission & Vision */}
            <div
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                padding: "1.8rem",
              }}
            >
              <h3
                style={{
                  color: "var(--accent)",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: "0.5rem",
                }}
              >
                Our Mission
              </h3>
              <p
                style={{
                  color: "var(--text-primary)",
                  fontSize: "0.9rem",
                  lineHeight: 1.6,
                }}
              >
                To provide structured, accountable, and high-quality delivery
                support that simplifies complexity and ensures operational
                continuity for our clients.
              </p>
            </div>

            <div
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                padding: "1.8rem",
              }}
            >
              <h3
                style={{
                  color: "var(--accent)",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: "0.5rem",
                }}
              >
                Our Vision
              </h3>
              <p
                style={{
                  color: "var(--text-primary)",
                  fontSize: "0.9rem",
                  lineHeight: 1.6,
                }}
              >
                To be the most trusted delivery partner in Australia for
                automation, control, and critical infrastructure projects.
              </p>
            </div>
          </div>
        </div>

        {/* Values Grid */}
        <div>
          <Eyebrow>Our Core Values</Eyebrow>
          <div
            className="values-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1.2rem",
            }}
          >
            {values.map((v) => (
              <div
                key={v.title}
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid var(--border)",
                  borderRadius: "8px",
                  padding: "1.6rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.background =
                    "rgba(255,255,255,0.04)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.background =
                    "rgba(255,255,255,0.02)")
                }
              >
                <div style={{ fontSize: "1.6rem" }}>{v.icon}</div>
                <div
                  style={{
                    color: "var(--white)",
                    fontSize: "0.95rem",
                    fontWeight: 600,
                  }}
                >
                  {v.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .who-about { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
          .values-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 500px) {
          .values-grid { grid-template-columns: 1fr !important; }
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
