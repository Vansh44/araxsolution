"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { blogPosts } from "../lib/blogData";
import PostCard from "./PostCard";

// `preview` is the home-page version: the latest three posts with
// "View all articles" linking to the blog page.
export default function NewsBlog({ preview = false }: { preview?: boolean }) {
  const [showAll, setShowAll] = useState(false);
  const displayedPosts = showAll ? blogPosts : blogPosts.slice(0, 3);

  return (
    <section
      id="news-blog"
      className={`section ${preview ? "section--sand" : "section--lead"}`}
    >
      <div className="container">
        <div
          className={`section-head section-head--row ${preview ? "" : "animate-fade-up"}`}
          data-reveal={preview ? "" : undefined}
        >
          <div>
            <p className="eyebrow">News / Blog</p>
            {preview ? (
              <h2 className="h2">Insights & Updates.</h2>
            ) : (
              <h1 className="page-intro__title">
                Latest industry insights and updates.
              </h1>
            )}
          </div>
          {preview && (
            <Link href="/news-blog" className="text-link">
              View all articles
              <ArrowRight size={16} strokeWidth={1.8} />
            </Link>
          )}
          {!preview && !showAll && blogPosts.length > 3 && (
            <button
              type="button"
              className="text-link"
              onClick={() => setShowAll(true)}
            >
              View all articles
              <ArrowRight size={16} strokeWidth={1.8} />
            </button>
          )}
        </div>

        <div className={preview ? "card-grid card-grid--snap" : "post-grid"}>
          {displayedPosts.map((post, i) => (
            <div
              key={post.slug}
              data-reveal
              style={{ "--i": i % 3 } as CSSProperties}
            >
              <PostCard
                post={post}
                excerpt={!preview}
                sizes={
                  preview
                    ? "(max-width: 720px) 78vw, 33vw"
                    : "(max-width: 720px) 100vw, (max-width: 960px) 50vw, 33vw"
                }
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
