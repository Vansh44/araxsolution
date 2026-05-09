"use client";

import React from "react";
import {
  Shield,
  Star,
  Handshake,
  Lightbulb,
  Link2,
  Target,
  LucideIcon,
} from "lucide-react";

interface Value {
  icon: LucideIcon;
  title: string;
  desc: string;
}

const values: Value[] = [
  {
    icon: Shield,
    title: "Integrity",
    desc: "We conduct our business with professionalism, honesty, and accountability, always acting in the best interests of our clients.",
  },
  {
    icon: Star,
    title: "Excellence",
    desc: "Committed to the highest standards, ensuring quality, consistency, and continuous improvement to maximise client value.",
  },
  {
    icon: Handshake,
    title: "Reliability",
    desc: "Dependable, responsive, and timely — consistently meeting commitments and exceeding client expectations.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    desc: "We embrace modern technologies and forward-thinking approaches to deliver smarter, more efficient solutions.",
  },
  {
    icon: Link2,
    title: "Collaboration",
    desc: "We work as a true partner — understanding client needs, aligning with their goals, and contributing to their success.",
  },
  {
    icon: Target,
    title: "Customer Focus",
    desc: "Proactive, responsive, and solution-oriented — ensuring our services deliver measurable value for money.",
  },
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

          <div style={{ display: "grid", gap: "1.5rem" }}>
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
            {values.map((v) => {
              const IconComponent = v.icon;
              return (
                <div
                  key={v.title}
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                    padding: "1.6rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "1rem",
                    transition: "background 0.2s, border-color 0.2s, transform 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = "rgba(255,255,255,0.04)";
                    el.style.borderColor = "var(--accent)";
                    el.style.transform = "translateY(-4px)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = "rgba(255,255,255,0.02)";
                    el.style.borderColor = "var(--border)";
                    el.style.transform = "translateY(0)";
                  }}
                >
                  <div
                    style={{
                      background: "rgba(0,200,160,0.1)",
                      width: 52,
                      height: 52,
                      borderRadius: "10px",
                      display: "grid",
                      placeItems: "center",
                      flexShrink: 0,
                    }}
                  >
                    <IconComponent size={24} color="var(--accent)" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p
                      style={{
                        color: "var(--white)",
                        fontWeight: 600,
                        fontSize: "1rem",
                        marginBottom: "0.4rem",
                      }}
                    >
                      {v.title}
                    </p>
                    <p
                      style={{
                        color: "var(--text-muted)",
                        fontSize: "0.85rem",
                        lineHeight: 1.6,
                        margin: 0,
                      }}
                    >
                      {v.desc}
                    </p>
                  </div>
                </div>
              );
            })}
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