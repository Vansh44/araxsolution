"use client";

const contactItems = [
  {
    label: "Legal entity",
    value: "ARAX Holdings Pty Ltd ATF ARAX Solutions Trust",
  },
  { label: "ABN", value: "72 524 382 619" },
  {
    label: "Focus",
    value:
      "Project management, automation, SCADA, control, and telemetry support",
  },
  {
    label: "Enquiries",
    value: "Preferred email and phone details can be added here.",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      style={{ background: "var(--navy-mid)", padding: "7rem 3rem" }}
    >
      <div
        className="contact-grid"
        style={{
          alignItems: "start",
          display: "grid",
          gap: "4rem",
          gridTemplateColumns: "0.95fr 1.05fr",
          margin: "0 auto",
          maxWidth: 1080,
        }}
      >
        <div>
          <Eyebrow>Contact Us</Eyebrow>
          <h2
            style={{
              color: "var(--white)",
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.9rem, 3vw, 2.7rem)",
              marginBottom: "1rem",
            }}
          >
            Start with the project, system, or delivery challenge.
          </h2>
          <p
            style={{
              color: "var(--text-muted)",
              fontSize: "0.92rem",
              lineHeight: 1.75,
              marginBottom: "2rem",
            }}
          >
            Share what you are trying to deliver, where capability is stretched,
            and what needs clearer coordination. ARAX can help shape the right
            support model from there.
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
          {contactItems.map((item, index) => (
            <div
              key={item.label}
              style={{
                borderTop: index === 0 ? "none" : "1px solid var(--border)",
                padding: "1.25rem 1.5rem",
              }}
            >
              <p
                style={{
                  color: "var(--text-faint)",
                  fontSize: "0.68rem",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  marginBottom: "0.35rem",
                  textTransform: "uppercase",
                }}
              >
                {item.label}
              </p>
              <p
                style={{
                  color: "var(--text-primary)",
                  fontSize: "0.9rem",
                  lineHeight: 1.55,
                }}
              >
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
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
