"use client";

import React from "react";
import {
  ClipboardCheck,
  CalendarClock,
  Shuffle,
  LucideIcon,
} from "lucide-react";

interface Model {
  icon: LucideIcon;
  title: string;
  desc: string;
}

const models: Model[] = [
  {
    icon: ClipboardCheck,
    title: "Project-Based Delivery",
    desc: "Defined scope, milestones, and governance for complex or time-bound initiatives.",
  },
  {
    icon: CalendarClock,
    title: "Monthly Service Engagement",
    desc: "Predictable support with clear deliverables and regular reporting.",
  },
  {
    icon: Shuffle,
    title: "Short or Long-Term Assignments",
    desc: "Flexible assignments to fill capability gaps or provide surge support.",
  },
];

export default function Engage() {
  return (
    <section
      id="engage"
      style={{ padding: "5rem 3rem", background: "var(--navy-mid)" }}
    >
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <Eyebrow>Engagement Approach</Eyebrow>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.9rem, 3vw, 2.7rem)",
            color: "var(--white)",
            marginBottom: "0.75rem",
            letterSpacing: "-0.01em",
          }}
        >
          Flexible Models, Tailored to You
        </h2>
        <p
          style={{
            color: "var(--text-muted)",
            fontSize: "0.92rem",
            maxWidth: 500,
            marginBottom: "3.5rem",
            lineHeight: 1.75,
          }}
        >
          Each engagement is structured with clear scope definition, delivery
          responsibilities, and governance alignment.
        </p>

        {/* Engagement cards */}
        <div
          className="engage-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1.25rem",
            marginBottom: "4rem",
          }}
        >
          {models.map((m) => {
            const IconComponent = m.icon;
            return (
              <div
                key={m.title}
                style={{
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid var(--border)",
                  borderRadius: "12px",
                  padding: "2rem 1.8rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.1rem",
                  transition:
                    "border-color 0.22s, background 0.22s, transform 0.2s",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "var(--accent-border)";
                  el.style.background = "rgba(0,200,160,0.04)";
                  el.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "var(--border)";
                  el.style.background = "rgba(255,255,255,0.025)";
                  el.style.transform = "translateY(0)";
                }}
              >
                {/* Icon */}
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: "10px",
                    background: "rgba(0,200,160,0.1)",
                    border: "1px solid var(--accent-border)",
                    display: "grid",
                    placeItems: "center",
                    flexShrink: 0,
                  }}
                >
                  <IconComponent
                    size={22}
                    color="var(--accent)"
                    strokeWidth={1.5}
                  />
                </div>

                {/* Text */}
                <div>
                  <h3
                    style={{
                      fontSize: "0.95rem",
                      fontWeight: 600,
                      color: "var(--white)",
                      marginBottom: "0.5rem",
                      lineHeight: 1.35,
                    }}
                  >
                    {m.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.81rem",
                      color: "var(--text-muted)",
                      lineHeight: 1.65,
                      margin: 0,
                    }}
                  >
                    {m.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .engage-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p
      style={{
        fontSize: "0.68rem",
        fontWeight: 600,
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        color: "var(--accent)",
        marginBottom: "0.75rem",
      }}
    >
      {children}
    </p>
  );
}
