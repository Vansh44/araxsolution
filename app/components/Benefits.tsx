"use client";
const benefits = [
  {
    icon: "📍",
    title: "Local Accountability",
    desc: "Clear ownership and decision-making in Australia. You always know who is responsible and who to call.",
    accent: true,
  },
  {
    icon: "✅",
    title: "High-Quality Outcomes",
    desc: "Structured review and governance processes ensure consistency and reliability across every engagement.",
    accent: false,
  },
  {
    icon: "💰",
    title: "Cost Efficiency",
    desc: "Optimized use of resources for non-critical tasks means you get more value without inflating the budget.",
    accent: false,
  },
  {
    icon: "📈",
    title: "Scalability",
    desc: "Ability to scale delivery capacity up or down based on project demand — no hidden constraints.",
    accent: false,
  },
  {
    icon: "🔄",
    title: "Flexibility",
    desc: "Adaptive support aligned to changing project requirements across project-based or ongoing engagements.",
    accent: false,
  },
  {
    icon: "👁",
    title: "Improved Visibility",
    desc: "Better visibility and control across projects through practical reporting frameworks and dashboards.",
    accent: false,
  },
];

export default function Benefits() {
  return (
    <section
      id="benefits"
      style={{ padding: "7rem 3rem", background: "var(--navy-mid)" }}
    >
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <Eyebrow>Client Benefits</Eyebrow>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.9rem, 3vw, 2.7rem)",
            color: "var(--white)",
            marginBottom: "0.75rem",
            letterSpacing: "-0.01em",
          }}
        >
          What You Get
        </h2>
        <p
          style={{
            color: "var(--text-muted)",
            fontSize: "0.92rem",
            maxWidth: 480,
            marginBottom: "3.5rem",
            lineHeight: 1.75,
          }}
        >
          Reliable, efficient, and high-quality outcomes — with full
          transparency, control, and accountability at every stage.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1.25rem",
          }}
          className="benefits-grid"
        >
          {benefits.map((b) => (
            <BenefitCard key={b.title} {...b} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .benefits-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 560px) {
          .benefits-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function BenefitCard({
  icon,
  title,
  desc,
  accent,
}: {
  icon: string;
  title: string;
  desc: string;
  accent: boolean;
}) {
  return (
    <div
      style={{
        background: "var(--navy)",
        border: "1px solid var(--border)",
        borderTop: accent
          ? "2px solid var(--accent)"
          : "1px solid var(--border)",
        borderRadius: "10px",
        padding: "1.7rem",
        transition: "border-color 0.2s",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        if (!accent) el.style.borderColor = "var(--accent-border)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        if (!accent) el.style.borderColor = "var(--border)";
      }}
    >
      <div style={{ fontSize: "1.5rem", marginBottom: "0.9rem" }}>{icon}</div>
      <h3
        style={{
          fontSize: "0.92rem",
          fontWeight: 600,
          color: "var(--white)",
          marginBottom: "0.45rem",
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
