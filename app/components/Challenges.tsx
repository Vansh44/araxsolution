"use client";

import React from "react";
import {
  Users,
  MessageSquareWarning,
  GitBranch,
  Layers,
  BarChart2,
  GraduationCap,
  ArrowRight,
  LucideIcon,
} from "lucide-react";

interface Row {
  icon: LucideIcon;
  problem: string;
  solution: string;
}

const rows: Row[] = [
  {
    icon: Users,
    problem: "Skills & Technical Resource Gaps",
    solution:
      "Integrated project management and technical oversight with built-in capability transfer",
  },
  {
    icon: MessageSquareWarning,
    problem: "Communication Breakdowns Across Teams",
    solution:
      "A single coordination layer ensuring alignment, accountability, and smooth execution",
  },
  {
    icon: GitBranch,
    problem: "Delays from Complex Dependencies",
    solution:
      "Structured governance with proactive schedule, risk, and dependency management",
  },
  {
    icon: Layers,
    problem: "Fragmented Industrial Systems",
    solution:
      "Alignment and integration of SCADA, telemetry, and control solutions",
  },
  {
    icon: BarChart2,
    problem: "Poor Visibility & Reporting",
    solution:
      "Continuous validation and alignment of drawings, schematics, and system status",
  },
  {
    icon: GraduationCap,
    problem: "Limited Internal Capability",
    solution:
      "Training, documentation, and structured knowledge transfer for long-term sustainability",
  },
];

export default function Challenges() {
  return (
    <section
      id="challenges"
      style={{
        padding: "7rem 3rem",
        background: "var(--navy-mid)",
      }}
    >
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <Eyebrow>Client Challenges & Our Approach</Eyebrow>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.9rem, 3vw, 2.7rem)",
            color: "var(--white)",
            marginBottom: "0.75rem",
            letterSpacing: "-0.01em",
          }}
        >
          We Understand Your Pain Points
        </h2>
        <p
          style={{
            color: "var(--text-muted)",
            fontSize: "0.92rem",
            maxWidth: 520,
            marginBottom: "3rem",
            lineHeight: 1.75,
          }}
        >
          Every challenge has a structured response. Our delivery model is built
          around the real pressures clients face every day.
        </p>

        {/* Column headers */}
        <div
          className="challenges-header"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 48px 1fr",
            padding: "0 1.4rem 0.6rem",
            fontSize: "0.68rem",
            fontWeight: 600,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "var(--text-faint)",
          }}
        >
          <span>Challenge</span>
          <span />
          <span>Our Approach</span>
        </div>

        {/* Rows */}
        <div
          style={{
            border: "1px solid var(--border)",
            borderRadius: "12px",
            overflow: "hidden",
          }}
        >
          {rows.map((r, i) => {
            const IconComponent = r.icon;
            return (
              <div
                key={i}
                className="challenge-row"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 48px 1fr",
                  alignItems: "center",
                  borderTop: i === 0 ? "none" : "1px solid var(--border)",
                  transition: "background 0.18s",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.background = "rgba(0,200,160,0.03)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.background = "transparent";
                }}
              >
                {/* Problem */}
                <div
                  style={{
                    padding: "1.2rem 1.4rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.9rem",
                    borderRight: "1px solid var(--border)",
                  }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "8px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid var(--border)",
                      display: "grid",
                      placeItems: "center",
                      flexShrink: 0,
                    }}
                  >
                    <IconComponent
                      size={16}
                      color="var(--text-muted)"
                      strokeWidth={1.5}
                    />
                  </div>
                  <span
                    style={{
                      fontSize: "0.84rem",
                      color: "var(--text-primary)",
                      fontWeight: 500,
                      lineHeight: 1.45,
                    }}
                  >
                    {r.problem}
                  </span>
                </div>

                {/* Arrow */}
                <div
                  style={{
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background: "rgba(0,200,160,0.1)",
                      border: "1px solid var(--accent-border)",
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    <ArrowRight size={13} color="var(--accent)" strokeWidth={2} />
                  </div>
                </div>

                {/* Solution */}
                <div
                  style={{
                    padding: "1.2rem 1.4rem",
                    borderLeft: "1px solid var(--border)",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.9rem",
                  }}
                >
                  <span
                    style={{
                      color: "var(--text-primary)",
                      fontSize: "0.83rem",
                      lineHeight: 1.6,
                    }}
                  >
                    {r.solution}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .challenges-header { display: none !important; }
          .challenge-row {
            grid-template-columns: 1fr !important;
            gap: 0 !important;
          }
          .challenge-row > div {
            border-right: none !important;
            border-left: none !important;
            border-top: 1px solid var(--border);
          }
          .challenge-row > div:first-child { border-top: none !important; }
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