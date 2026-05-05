"use client";

const facts = [
  "Australian-based service provider",
  "Operated by ARAX Holdings Pty Ltd as Trustee",
  "ABN 72 524 382 619",
];

export default function WhoWeAre() {
  return (
    <section
      id="who-we-are"
      style={{ background: "var(--navy-mid)", padding: "7rem 3rem" }}
    >
      <div
        className="who-grid"
        style={{
          alignItems: "start",
          display: "grid",
          gap: "4rem",
          gridTemplateColumns: "0.9fr 1.1fr",
          margin: "0 auto",
          maxWidth: 1080,
        }}
      >
        <div>
          <Eyebrow>Who We Are</Eyebrow>
          <h2
            style={{
              color: "var(--white)",
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.9rem, 3vw, 2.7rem)",
              marginBottom: "1rem",
            }}
          >
            A practical delivery partner for complex technical environments.
          </h2>
          <p
            style={{
              color: "var(--text-muted)",
              fontSize: "0.92rem",
              lineHeight: 1.8,
            }}
          >
            ARAX Solutions Trust supports organisations that need dependable
            project execution, operational continuity, and clearer control over
            technical delivery. We work closely with client teams to reduce
            delivery risk, strengthen communication, and keep projects moving.
          </p>
        </div>

        <div
          style={{
            background: "rgba(255,255,255,0.025)",
            border: "1px solid var(--border)",
            borderRadius: "10px",
            overflow: "hidden",
          }}
        >
          {facts.map((fact, index) => (
            <div
              key={fact}
              style={{
                borderTop: index === 0 ? "none" : "1px solid var(--border)",
                display: "grid",
                gridTemplateColumns: "70px 1fr",
                minHeight: 82,
              }}
            >
              <div
                style={{
                  alignItems: "center",
                  borderRight: "1px solid var(--border)",
                  color: "var(--accent)",
                  display: "flex",
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  justifyContent: "center",
                  letterSpacing: "0.14em",
                }}
              >
                0{index + 1}
              </div>
              <div
                style={{
                  alignItems: "center",
                  color: "var(--text-primary)",
                  display: "flex",
                  fontSize: "0.9rem",
                  lineHeight: 1.55,
                  padding: "1.2rem 1.4rem",
                }}
              >
                {fact}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .who-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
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
