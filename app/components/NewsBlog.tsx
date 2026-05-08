"use client";

import Link from "next/link";

const posts = [
  {
    title: "Managing SCADA Upgrade Projects in the Water Sector",
    date: "May 2025",
    excerpt: "Insights into navigating complex SCADA system upgrades with minimal operational downtime and strict compliance tracking.",
    link: "#",
  },
  {
    title: "Why Document Control is the Silent Risk in Industrial Projects",
    date: "April 2025",
    excerpt: "Exploring how poorly managed drawings, schematics, and 'as-is' documentation lead to massive cost overruns and compliance failures.",
    link: "#",
  },
  {
    title: "Building Operational Dashboards That Actually Get Used",
    date: "March 2025",
    excerpt: "A practical guide to implementing reporting frameworks that focus on clarity, accuracy, and true operational value.",
    link: "#",
  },
];

export default function NewsBlog() {
  return (
    <section id="news-blog" style={{ padding: "5rem 3rem" }}>
      <div style={{ margin: "0 auto", maxWidth: 1080 }}>
        <div
          style={{
            alignItems: "end",
            display: "flex",
            flexWrap: "wrap",
            gap: "2rem",
            justifyContent: "space-between",
            marginBottom: "3.5rem",
          }}
        >
          <div>
            <Eyebrow>News / Blog</Eyebrow>
            <h2
              style={{
                color: "var(--white)",
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.9rem, 3vw, 2.7rem)",
              }}
            >
              Insights & Updates.
            </h2>
          </div>
          <Link
            href="#"
            style={{
              color: "var(--accent)",
              fontSize: "0.85rem",
              fontWeight: 600,
              letterSpacing: "0.05em",
              textDecoration: "none",
              textTransform: "uppercase",
              paddingBottom: "0.3rem",
              borderBottom: "1px solid var(--accent-border)",
            }}
          >
            View all articles →
          </Link>
        </div>

        <div
          className="blog-grid"
          style={{
            display: "grid",
            gap: "1.5rem",
            gridTemplateColumns: "repeat(3, 1fr)",
          }}
        >
          {posts.map((post) => (
            <article
              key={post.title}
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                display: "flex",
                flexDirection: "column",
                minHeight: 320,
                padding: "2rem",
                transition: "transform 0.2s, border-color 0.2s",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "var(--border-hover)";
                el.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "var(--border)";
                el.style.transform = "translateY(0)";
              }}
            >
              <span
                style={{
                  color: "var(--text-faint)",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  marginBottom: "1rem",
                  textTransform: "uppercase",
                }}
              >
                {post.date}
              </span>
              <h3
                style={{
                  color: "var(--white)",
                  fontSize: "1.1rem",
                  lineHeight: 1.4,
                  marginBottom: "1rem",
                }}
              >
                {post.title}
              </h3>
              <p
                style={{
                  color: "var(--text-muted)",
                  flexGrow: 1,
                  fontSize: "0.85rem",
                  lineHeight: 1.65,
                  marginBottom: "2rem",
                }}
              >
                {post.excerpt}
              </p>
              <Link
                href={post.link}
                style={{
                  color: "var(--accent)",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  textDecoration: "none",
                  textTransform: "uppercase",
                  marginTop: "auto",
                }}
              >
                Read more →
              </Link>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .blog-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 680px) {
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
