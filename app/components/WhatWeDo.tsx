"use client";

const services = [
  {
    title: "Project Management & Coordination",
    desc: "End-to-end delivery for SCADA, control, and telemetry projects. Planning, scheduling, risk management, vendor coordination, and stakeholder reporting.",
  },
  {
    title: "Maintenance & Operational Support",
    desc: "SCADA and control systems support, maintenance coordination, incident tracking, and performance dashboards (Power BI, Excel, SCADA integration).",
  },
  {
    title: "Administrative & Document Control",
    desc: "Document control, records management, compliance tracking, invoice and timesheet administration, and governance support.",
  },
  {
    title: "Automation & Process Improvement",
    desc: "Workflow automation, process optimisation, system enhancement coordination, and efficiency improvements.",
  },
];

const sectors = [
  "Water & Wastewater",
  "Power & Renewable Energy",
  "Mining & Resources",
];

export default function WhatWeDo() {
  return (
    <section
      id="what-we-do"
      style={{ padding: "5rem 3rem", background: "var(--navy)" }}
    >
      <div style={{ margin: "0 auto", maxWidth: 1080 }}>
        <Eyebrow>Our Services</Eyebrow>
        <div
          className="what-intro"
          style={{
            alignItems: "end",
            display: "grid",
            gap: "4rem",
            gridTemplateColumns: "0.95fr 1.05fr",
            marginBottom: "3.5rem",
          }}
        >
          <h2
            style={{
              color: "var(--white)",
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.9rem, 3vw, 2.7rem)",
            }}
          >
            Services built around delivery pressure, technical accuracy, and
            clean coordination.
          </h2>
          <p
            style={{
              color: "var(--text-muted)",
              fontSize: "0.92rem",
              lineHeight: 1.75,
            }}
          >
            Our work spans project coordination, operational support, document
            control, and automation services to support business and compliance
            requirements.
          </p>
        </div>

        <div
          className="service-grid"
          style={{
            display: "grid",
            gap: "1rem",
            gridTemplateColumns: "repeat(4, 1fr)",
            marginBottom: "2.2rem",
          }}
        >
          {services.map((service, index) => (
            <article
              key={service.title}
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                borderTop:
                  index === 0
                    ? "2px solid var(--accent)"
                    : "1px solid var(--border)",
                minHeight: 260,
                padding: "1.6rem",
              }}
            >
              <span
                style={{
                  color: "var(--accent)",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                }}
              >
                0{index + 1}
              </span>
              <h3
                style={{
                  color: "var(--white)",
                  fontSize: "0.96rem",
                  lineHeight: 1.35,
                  margin: "1rem 0 0.6rem",
                }}
              >
                {service.title}
              </h3>
              <p
                style={{
                  color: "var(--text-muted)",
                  fontSize: "0.8rem",
                  lineHeight: 1.65,
                }}
              >
                {service.desc}
              </p>
            </article>
          ))}
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.7rem" }}>
          {sectors.map((sector) => (
            <span
              key={sector}
              style={{
                border: "1px solid var(--border-hover)",
                borderRadius: "999px",
                color: "var(--text-primary)",
                fontSize: "0.76rem",
                padding: "0.45rem 0.85rem",
              }}
            >
              {sector}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 980px) {
          .service-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 760px) {
          .what-intro, .service-grid { grid-template-columns: 1fr !important; }
          .service-grid article { min-height: auto !important; }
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
