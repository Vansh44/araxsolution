"use client";

const steps = [
  {
    title: "Define the need",
    desc: "We clarify the scope, stakeholders, constraints, risks, and expected outcomes before delivery begins.",
  },
  {
    title: "Coordinate the work",
    desc: "We align project tasks, vendors, documentation, reporting, and communication across the delivery environment.",
  },
  {
    title: "Validate the outcome",
    desc: "We keep quality, visibility, and practical handover at the centre of the engagement.",
  },
];

export default function WorkWithUs() {
  return (
    <section
      id="work-with-us"
      style={{ background: "var(--navy-mid)", padding: "7rem 3rem" }}
    >
      <div style={{ margin: "0 auto", maxWidth: 1080 }}>
        <Eyebrow>Work With Us</Eyebrow>
        <h2
          style={{
            color: "var(--white)",
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.9rem, 3vw, 2.7rem)",
            marginBottom: "0.75rem",
          }}
        >
          Flexible support for project-based and ongoing work.
        </h2>
        <p
          style={{
            color: "var(--text-muted)",
            fontSize: "0.92rem",
            lineHeight: 1.75,
            marginBottom: "3.5rem",
            maxWidth: 560,
          }}
        >
          ARAX can support defined projects, monthly service arrangements, or
          short and long-term assignments where added capability is needed.
        </p>

        <div
          className="work-grid"
          style={{
            border: "1px solid var(--border)",
            borderRadius: "10px",
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            overflow: "hidden",
          }}
        >
          {steps.map((step, index) => (
            <article
              key={step.title}
              style={{
                background:
                  index === 1
                    ? "rgba(0,184,156,0.08)"
                    : "rgba(255,255,255,0.02)",
                borderLeft: index === 0 ? "none" : "1px solid var(--border)",
                padding: "2rem",
              }}
            >
              <span
                style={{
                  color: "var(--accent)",
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                }}
              >
                STEP 0{index + 1}
              </span>
              <h3
                style={{
                  color: "var(--white)",
                  fontSize: "1rem",
                  margin: "1rem 0 0.55rem",
                }}
              >
                {step.title}
              </h3>
              <p
                style={{
                  color: "var(--text-muted)",
                  fontSize: "0.82rem",
                  lineHeight: 1.65,
                }}
              >
                {step.desc}
              </p>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .work-grid { grid-template-columns: 1fr !important; }
          .work-grid article { border-left: none !important; border-top: 1px solid var(--border); }
          .work-grid article:first-child { border-top: none !important; }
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
