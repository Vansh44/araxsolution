"use client";
const models = [
  {
    icon: "📋",
    title: "Project-Based Delivery",
    desc: "Defined scope, milestones, and governance for a specific project. Best for complex or time-bound initiatives.",
  },
  {
    icon: "📅",
    title: "Monthly Service Engagement",
    desc: "Ongoing, predictable support under a structured monthly arrangement with clear deliverables and reporting.",
  },
  {
    icon: "⚡",
    title: "Short or Long-Term Assignments",
    desc: "Flexible duration assignments to fill capability gaps, provide surge support, or embed expertise as needed.",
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
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1.25rem",
            marginBottom: "4rem",
          }}
          className="engage-grid"
        >
          {models.map((m) => (
            <EngageCard key={m.title} {...m} />
          ))}
        </div>

        {/* Principle */}
        <div
          style={{
            background: "var(--accent-dim)",
            border: "1px solid var(--accent-border)",
            borderLeft: "3px solid var(--accent)",
            borderRadius: "10px",
            padding: "2.5rem 3rem",
            maxWidth: 780,
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.05rem, 2vw, 1.35rem)",
              color: "var(--white)",
              lineHeight: 1.55,
              fontStyle: "italic",
              marginBottom: "1.2rem",
            }}
          >
            &ldquo;Deliver locally accountable outcomes through structured
            execution and scalable support capability — without compromising
            quality, transparency, or control.&rdquo;
          </p>
          <cite
            style={{
              fontSize: "0.7rem",
              color: "var(--text-muted)",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              fontStyle: "normal",
            }}
          >
            ARAX Solutions Trust · Operating Principle
          </cite>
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

function EngageCard({
  icon,
  title,
  desc,
}: {
  icon: string;
  title: string;
  desc: string;
}) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.025)",
        border: "1px solid var(--border)",
        borderRadius: "10px",
        padding: "2rem 1.8rem",
        textAlign: "center",
        transition: "border-color 0.2s, background 0.2s",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "var(--accent-border)";
        el.style.background = "var(--accent-dim)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "var(--border)";
        el.style.background = "rgba(255,255,255,0.025)";
      }}
    >
      <div style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>{icon}</div>
      <h3
        style={{
          fontSize: "0.92rem",
          fontWeight: 600,
          color: "var(--white)",
          marginBottom: "0.5rem",
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontSize: "0.81rem",
          color: "var(--text-muted)",
          lineHeight: 1.65,
        }}
      >
        {desc}
      </p>
    </div>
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
