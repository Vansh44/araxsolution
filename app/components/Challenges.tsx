"use client";
const rows = [
  {
    problem: "Skills shortage — technical & project management",
    solution:
      "Integrated project management and technical oversight with built-in capability transfer",
  },
  {
    problem: "Communication gaps between internal teams & contractors",
    solution:
      "Single coordination layer ensuring clear communication, alignment, and accountability",
  },
  {
    problem: "Strict timelines and complex project dependencies",
    solution:
      "Structured governance with proactive risk, schedule, and dependency management",
  },
  {
    problem: "Unclear or evolving scope of work",
    solution:
      "Defined scope, controlled change management, and proactive planning",
  },
  {
    problem: 'Frequent updates to "as-is" documentation',
    solution:
      "Continuous validation and alignment of drawings, schematics, and system status",
  },
  {
    problem: "Lack of reporting and dashboards",
    solution:
      "Implementation of practical reporting frameworks and operational dashboards",
  },
  {
    problem: "Cost overruns due to variations",
    solution:
      "Improved scope clarity, coordination, and early issue resolution",
  },
  {
    problem: "Fragmented and non-integrated systems",
    solution:
      "Alignment and integration of SCADA, telemetry, and control solutions",
  },
  {
    problem: "Limited in-house capability",
    solution: "Training, documentation, and structured knowledge transfer",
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

        {/* Table */}
        <div
          style={{
            border: "1px solid var(--border)",
            borderRadius: "10px",
            overflow: "hidden",
          }}
        >
          {/* Header */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 36px 1fr",
              background: "var(--navy-surface)",
              padding: "0.7rem 1.4rem",
              fontSize: "0.68rem",
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--text-faint)",
              borderBottom: "1px solid var(--border)",
            }}
          >
            <span>Challenge</span>
            <span />
            <span>Our Approach</span>
          </div>

          {rows.map((r, i) => (
            <div
              key={i}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 36px 1fr",
                alignItems: "center",
                borderTop: i === 0 ? "none" : "1px solid var(--border)",
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.background =
                  "rgba(255,255,255,0.02)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.background =
                  "transparent")
              }
            >
              <div
                style={{
                  padding: "1.1rem 1.4rem",
                  fontSize: "0.84rem",
                  color: "var(--text-primary)",
                  fontWeight: 500,
                  lineHeight: 1.5,
                  borderRight: "1px solid var(--border)",
                }}
              >
                {r.problem}
              </div>
              <div
                style={{
                  textAlign: "center",
                  color: "var(--accent)",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                }}
              >
                →
              </div>
              <div
                style={{
                  padding: "1.1rem 1.4rem",
                  fontSize: "0.83rem",
                  color: "var(--text-muted)",
                  lineHeight: 1.55,
                  borderLeft: "1px solid var(--border)",
                }}
              >
                {r.solution}
              </div>
            </div>
          ))}
        </div>
      </div>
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
