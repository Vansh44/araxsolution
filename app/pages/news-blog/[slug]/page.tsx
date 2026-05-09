import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "../../../lib/blogData";

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const post = blogPosts.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    notFound();
  }

  return (
    <main
      style={{
        background: "var(--navy)",
        minHeight: "100vh",
        paddingTop: "6rem",
        paddingBottom: "6rem",
      }}
    >
      <article
        style={{
          maxWidth: 800,
          margin: "0 auto",
          padding: "0 2rem",
        }}
      >
        <div style={{ marginBottom: "2rem" }}>
          <Link
            href="/news-blog"
            style={{
              color: "var(--accent)",
              textDecoration: "none",
              fontSize: "0.85rem",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            ← Back to Blog
          </Link>
        </div>

        <header style={{ marginBottom: "3rem" }}>
          <div
            style={{
              color: "var(--text-faint)",
              fontSize: "0.85rem",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: "1rem",
            }}
          >
            {post.date}
          </div>
          <h1
            style={{
              color: "var(--white)",
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              lineHeight: 1.15,
              marginBottom: "1.5rem",
            }}
          >
            {post.title}
          </h1>
          <p
            style={{
              color: "var(--text-muted)",
              fontSize: "1.1rem",
              lineHeight: 1.7,
            }}
          >
            {post.excerpt}
          </p>
        </header>

        <div
          style={{
            position: "relative",
            width: "100%",
            height: "400px",
            marginBottom: "3rem",
            borderRadius: "10px",
            overflow: "hidden",
            border: "1px solid var(--border)",
          }}
        >
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 800px) 100vw, 800px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <div
          className="blog-content"
          style={{
            color: "var(--text-primary)",
            fontSize: "1.05rem",
            lineHeight: 1.8,
          }}
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </article>

      <style>{`
        .blog-content h2 {
          color: var(--white);
          font-family: var(--font-display);
          font-size: 1.8rem;
          margin-top: 2.5rem;
          margin-bottom: 1rem;
        }
        .blog-content h3 {
          color: var(--white);
          font-family: var(--font-display);
          font-size: 1.4rem;
          margin-top: 2rem;
          margin-bottom: 0.8rem;
        }
        .blog-content p {
          margin-bottom: 1.5rem;
        }
        .blog-content ul {
          margin-bottom: 1.5rem;
          padding-left: 1.5rem;
          list-style-type: disc;
        }
        .blog-content li {
          margin-bottom: 0.5rem;
        }
        .blog-content strong {
          color: var(--white);
          font-weight: 600;
        }
      `}</style>
    </main>
  );
}
