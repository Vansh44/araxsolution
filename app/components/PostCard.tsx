import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BlogPost } from "../lib/blogData";

export default function PostCard({
  post,
  excerpt = true,
  sizes = "(max-width: 720px) 100vw, (max-width: 960px) 50vw, 33vw",
}: {
  post: BlogPost;
  excerpt?: boolean;
  sizes?: string;
}) {
  return (
    <Link href={`/news-blog/${post.slug}`} className="post-card">
      <div className="post-card__media">
        <Image src={post.image} alt="" fill sizes={sizes} />
      </div>
      <div className="post-card__body">
        <div className="post-meta">
          <span>{post.date}</span>
          <span className="post-meta__dot" aria-hidden />
          <span>{post.ERT}</span>
        </div>
        <h3 className="h3">{post.title}</h3>
        {excerpt && <p className="post-card__excerpt">{post.excerpt}</p>}
        <div className="post-card__foot">
          Read more
          <span className="arrow-circle" aria-hidden>
            <ArrowRight size={16} strokeWidth={1.8} />
          </span>
        </div>
      </div>
    </Link>
  );
}
