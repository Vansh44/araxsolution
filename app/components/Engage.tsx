"use client";

import React from "react";
import {
  ClipboardCheck,
  CalendarClock,
  Shuffle,
  LucideIcon,
  Check,
} from "lucide-react";

interface Model {
  icon: LucideIcon;
  title: string;
  desc: string;
  points: string[];
}

const models: Model[] = [
  {
    icon: ClipboardCheck,
    title: "Project-Based Delivery",
    desc: "Defined scope, milestones, and governance for a specific project. Best for complex or time-bound initiatives.",
    points: [
      "Fixed scope & milestone tracking",
      "Dedicated project governance",
      "End-to-end delivery accountability",
      "Structured close-out & handover",
    ],
  },
  {
    icon: CalendarClock,
    title: "Monthly Service Engagement",
    desc: "Ongoing, predictable support under a structured monthly arrangement with clear deliverables and reporting.",
    points: [
      "Defined monthly deliverables",
      "Regular reporting & reviews",
      "Consistent resource allocation",
      "Scalable as needs evolve",
    ],
  },
  {
    icon: Shuffle,
    title: "Short or Long-Term Assignments",
    desc: "Flexible duration assignments to fill capability gaps, provide surge support, or embed expertise as needed.",
    points: [
      "Rapid mobilisation capability",
      "Surge & backfill support",
      "Embedded team expertise",
      "Flexible exit & transition",
    ],
  },
];

export default function Engage() {
  return (
    <section id="engage" style={{ padding: "7rem 3rem" }}>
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

                {/* Divider */}
                <div style={{ height: "1px", background: "var(--border)" }} />

                {/* Points */}
                <ul
                  style={{
                    listStyle: "none",
                    margin: 0,
                    padding: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.5rem",
                  }}
                >
                  {m.points.map((pt) => (
                    <li
                      key={pt}
                      style={{
                        fontSize: "0.78rem",
                        color: "var(--text-primary)",
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "0.55rem",
                        lineHeight: 1.5,
                      }}
                    >
                      <span
                        style={{
                          display: "grid",
                          placeItems: "center",
                          width: 16,
                          height: 16,
                          borderRadius: "50%",
                          background: "rgba(0,200,160,0.12)",
                          flexShrink: 0,
                          marginTop: "0.05rem",
                        }}
                      >
                        <Check size={10} color="var(--accent)" strokeWidth={2.5} />
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Operating Principle */}
        <div
          style={{
            background: "rgba(0,200,160,0.05)",
            border: "1px solid var(--accent-border)",
            borderRadius: "14px",
            padding: "3rem",
            maxWidth: 780,
            margin: "0 auto",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Decorative quote mark */}
          <span
            aria-hidden
            style={{
              position: "absolute",
              top: "-1rem",
              left: "2rem",
              fontFamily: "var(--font-display)",
              fontSize: "8rem",
              color: "rgba(0,200,160,0.07)",
              lineHeight: 1,
              userSelect: "none",
              pointerEvents: "none",
            }}
          >
            &ldquo;
          </span>

          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.05rem, 2vw, 1.3rem)",
              color: "var(--white)",
              lineHeight: 1.6,
              fontStyle: "italic",
              marginBottom: "1.5rem",
              position: "relative",
            }}
          >
            Deliver locally accountable outcomes through structured execution
            and scalable support capability — without compromising quality,
            transparency, or control.
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.75rem",
            }}
          >
            <div
              style={{
                height: "1px",
                width: 32,
                background: "var(--accent-border)",
              }}
            />
            <cite
              style={{
                fontSize: "0.68rem",
                color: "var(--text-muted)",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                fontStyle: "normal",
              }}
            >
              ARAX Solutions Trust · Operating Principle
            </cite>
            <div
              style={{
                height: "1px",
                width: 32,
                background: "var(--accent-border)",
              }}
            />
          </div>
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