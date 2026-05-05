"use client";
const pillars = [
  {
    num: "01",
    icon: "🇦🇺",
    title: "Australia-Led Client Engagement",
    desc: "All client engagement, decision-making, and accountability are led from Australia — ensuring direct access to experienced professionals who understand your operational environment.",
    points: [
      "Client relationship management & communication",
      "Project governance and reporting",
      "Technical oversight and solution alignment",
      "Quality assurance and delivery validation",
    ],
  },
  {
    num: "02",
    icon: "🌐",
    title: "Extended Delivery Capability",
    desc: "Scalable support for defined non-critical and repeatable tasks, enhancing efficiency without compromising governance or quality.",
    points: [
      "Documentation and administrative support",
      "Data processing and reporting assistance",
      "Drafting and formatting technical outputs",
      "Automation and workflow development support",
    ],
  },
  {
    num: "03",
    icon: "🔒",
    title: "Governance & Quality Assurance",
    desc: "A structured framework ensures all deliverables meet required standards for quality, accuracy, and compliance across every engagement.",
    points: [
      "Australia-based final validation of all outputs",
      "Defined QA checkpoints throughout delivery",
      "Standardized templates and delivery processes",
      "Risk and issue management embedded in delivery",
    ],
  },
];

export default function Model() {
  return (
    <section id="model" style={{ padding: "7rem 3rem" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <Eyebrow>Delivery Model Structure</Eyebrow>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.9rem, 3vw, 2.7rem)",
            color: "var(--white)",
            marginBottom: "0.75rem",
            letterSpacing: "-0.01em",
          }}
        >
          How We Deliver
        </h2>
        <p
          style={{
            color: "var(--text-muted)",
            fontSize: "0.92rem",
            maxWidth: 520,
            marginBottom: "3.5rem",
            lineHeight: 1.75,
          }}
        >
          Three interlocking pillars — local leadership, scalable execution, and
          rigorous governance — form the backbone of every engagement.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1.25rem",
          }}
          className="model-grid"
        >
          {pillars.map((p) => (
            <PillarCard key={p.num} {...p} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .model-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function PillarCard({
  num,
  icon,
  title,
  desc,
  points,
}: {
  num: string;
  icon: string;
  title: string;
  desc: string;
  points: string[];
}) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.025)",
        border: "1px solid var(--border)",
        borderRadius: "10px",
        padding: "2rem 1.8rem",
        position: "relative",
        overflow: "hidden",
        transition: "border-color 0.25s, transform 0.2s",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "var(--accent-border)";
        el.style.transform = "translateY(-3px)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "var(--border)";
        el.style.transform = "translateY(0)";
      }}
    >
      {/* Ghost number */}
      <span
        aria-hidden
        style={{
          position: "absolute",
          top: "-0.5rem",
          right: "1rem",
          fontFamily: "var(--font-display)",
          fontSize: "5.5rem",
          color: "rgba(255,255,255,0.022)",
          lineHeight: 1,
          userSelect: "none",
          pointerEvents: "none",
        }}
      >
        {num}
      </span>

      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: "8px",
          background: "var(--accent-dim)",
          border: "1px solid var(--accent-border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1.2rem",
          marginBottom: "1.2rem",
        }}
      >
        {icon}
      </div>

      <h3
        style={{
          fontSize: "0.95rem",
          fontWeight: 600,
          color: "var(--white)",
          marginBottom: "0.7rem",
          lineHeight: 1.35,
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontSize: "0.82rem",
          color: "var(--text-muted)",
          lineHeight: 1.65,
          marginBottom: "1.2rem",
        }}
      >
        {desc}
      </p>

      <ul style={{ listStyle: "none" }}>
        {points.map((pt) => (
          <li
            key={pt}
            style={{
              fontSize: "0.78rem",
              color: "var(--text-primary)",
              padding: "0.28rem 0 0.28rem 1rem",
              position: "relative",
              lineHeight: 1.5,
            }}
          >
            <span
              aria-hidden
              style={{
                position: "absolute",
                left: 0,
                color: "var(--accent)",
                fontSize: "0.7rem",
                top: "0.38rem",
              }}
            >
              →
            </span>
            {pt}
          </li>
        ))}
      </ul>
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
