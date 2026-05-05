"use client";

const posts = [
  {
    label: "Delivery Note",
    title: "Reducing delivery risk in SCADA and telemetry projects",
    desc: "How clearer scope, reporting cadence, and stakeholder alignment can protect technical projects from avoidable drift.",
  },
  {
    label: "Operations",
    title: "Why document control matters in live operational environments",
    desc: "Reliable records help teams maintain continuity, respond faster, and make better decisions as systems evolve.",
  },
  {
    label: "Insights",
    title: "Dashboards that support action, not just reporting",
    desc: "Practical visibility should make risk, progress, blockers, and ownership easier to understand at a glance.",
  },
];

export default function NewsBlog() {
  return (
    <section id="news-blog" style={{ padding: "7rem 3rem" }}>
      <div style={{ margin: "0 auto", maxWidth: 1080 }}>
        <Eyebrow>News / Blog</Eyebrow>
        <h2
          style={{
            color: "var(--white)",
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.9rem, 3vw, 2.7rem)",
            marginBottom: "0.75rem",
          }}
        >
          Practical thinking for project and operational teams.
        </h2>
        <p
          style={{
            color: "var(--text-muted)",
            fontSize: "0.92rem",
            lineHeight: 1.75,
            marginBottom: "3.5rem",
            maxWidth: 520,
          }}
        >
          A place for updates, field notes, and useful perspectives from ARAX
          Solutions Trust.
        </p>

        <div
          className="blog-grid"
          style={{
            display: "grid",
            gap: "1.25rem",
            gridTemplateColumns: "repeat(3, 1fr)",
          }}
        >
          {posts.map((post) => (
            <article
              key={post.title}
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                minHeight: 260,
                padding: "1.8rem",
              }}
            >
              <span
                style={{
                  color: "var(--accent)",
                  fontSize: "0.68rem",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                }}
              >
                {post.label}
              </span>
              <h3
                style={{
                  color: "var(--white)",
                  fontSize: "1rem",
                  lineHeight: 1.4,
                  margin: "1rem 0 0.7rem",
                }}
              >
                {post.title}
              </h3>
              <p
                style={{
                  color: "var(--text-muted)",
                  fontSize: "0.82rem",
                  lineHeight: 1.65,
                }}
              >
                {post.desc}
              </p>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .blog-grid { grid-template-columns: 1fr !important; }
          .blog-grid article { min-height: auto !important; }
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
