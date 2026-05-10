"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { blogPosts } from "../lib/blogData";

export default function NewsBlog() {
  const [showAll, setShowAll] = useState(false);
  const displayedPosts = showAll ? blogPosts : blogPosts.slice(0, 3);
  return (
    <section
      id="news-blog"
      style={{ padding: "5rem 3rem", background: "var(--navy-mid)" }}
    >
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
          {!showAll && blogPosts.length > 3 && (
            <button
              onClick={() => setShowAll(true)}
              style={{
                color: "var(--accent)",
                fontSize: "0.85rem",
                fontWeight: 600,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                background: "none",
                border: "none",
                borderBottom: "1px solid var(--accent-border)",
                cursor: "pointer",
                padding: 0,
                paddingBottom: "0.3rem",
              }}
            >
              View all articles →
            </button>
          )}
        </div>

        <div
          className="blog-grid"
          style={{
            display: "grid",
            gap: "1.5rem",
            gridTemplateColumns: "repeat(3, 1fr)",
          }}
        >
          {displayedPosts.map((post, i) => (
            <article
              key={post.slug + i}
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                display: "flex",
                flexDirection: "column",
                minHeight: 320,
                transition: "transform 0.2s, border-color 0.2s",
                overflow: "hidden",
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
              <div
                style={{ position: "relative", width: "100%", height: "200px" }}
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 680px) 100vw, (max-width: 960px) 50vw, 33vw"
                  style={{
                    objectFit: "cover",
                    borderBottom: "1px solid var(--border)",
                  }}
                />
              </div>
              <div
                style={{
                  padding: "1.5rem",
                  display: "flex",
                  flexDirection: "column",
                  flexGrow: 1,
                }}
              >
                <span
                  style={{
                    color: "var(--text-faint)",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    marginBottom: "0.8rem",
                    textTransform: "uppercase",
                  }}
                >
                  {post.date}
                </span>
                <h3
                  style={{
                    color: "var(--white)",
                    fontSize: "1.05rem",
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
                    marginBottom: "1.5rem",
                  }}
                >
                  {post.excerpt}
                </p>
                <p
                  style={{
                    color: "var(--text-muted)",
                    flexGrow: 1,
                    fontSize: "0.85rem",
                    lineHeight: 1.65,
                    marginBottom: "1.5rem",
                  }}
                >
                  {post.ERT}
                </p>
                <Link
                  href={`/news-blog/${post.slug}`}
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
              </div>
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
