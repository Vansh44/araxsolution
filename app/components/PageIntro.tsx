import type { ReactNode } from "react";
import Image from "next/image";

interface PageIntroProps {
  eyebrow: string;
  title: string;
  lead?: ReactNode;
  /** Photo shown beside the copy. Without it the intro is a slim title row. */
  image?: { src: string; alt: string };
  children?: ReactNode;
}

/**
 * Opening block for inner pages. It is deliberately short so the page's
 * real content starts inside the first screen.
 */
export default function PageIntro({
  eyebrow,
  title,
  lead,
  image,
  children,
}: PageIntroProps) {
  if (image) {
    return (
      <section className="page-intro page-intro--split">
        <div className="container page-intro__inner">
          <div className="animate-fade-up">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="page-intro__title">{title}</h1>
            {lead && <p className="lead">{lead}</p>}
            {children}
          </div>
          <div className="page-intro__media animate-fade-up delay-100">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="(max-width: 960px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page-intro">
      <div className="container page-intro__inner animate-fade-up">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="page-intro__title">{title}</h1>
        </div>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
