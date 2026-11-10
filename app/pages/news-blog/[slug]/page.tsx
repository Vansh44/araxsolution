import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { blogPosts } from "../../../lib/blogData";
import PostCard from "../../../components/PostCard";
import CtaBand from "../../../components/CtaBand";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/news-blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  };
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const more = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <main id="main">
      <div className="article">
        <article className="container">
          <div className="article__inner">
            <Link href="/news-blog" className="back-link">
              <ArrowLeft size={16} strokeWidth={1.8} />
              Back to Blog
            </Link>

            <header>
              <div className="post-meta">
                <span>{post.date}</span>
                <span className="post-meta__dot" aria-hidden />
                <span>{post.ERT}</span>
              </div>
              <h1 className="article__title">{post.title}</h1>
              <p className="lead">{post.excerpt}</p>
            </header>

            <div className="article__image">
              <Image
                src={post.image}
                alt=""
                fill
                priority
                sizes="(max-width: 840px) 100vw, 760px"
              />
            </div>

            <div
              className="prose"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>
        </article>
      </div>

      {more.length > 0 && (
        <section className="section section--sand">
          <div className="container">
            <div className="section-head" data-reveal>
              <p className="eyebrow">News / Blog</p>
              <h2 className="h2">Insights & Updates.</h2>
            </div>
            <div className="card-grid card-grid--snap">
              {more.map((p, i) => (
                <div
                  key={p.slug}
                  data-reveal
                  style={{ "--i": i } as CSSProperties}
                >
                  <PostCard
                    post={p}
                    excerpt={false}
                    sizes="(max-width: 720px) 78vw, 33vw"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </main>
  );
}
