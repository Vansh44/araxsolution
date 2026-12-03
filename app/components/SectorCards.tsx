import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectorArt } from "./art/InfraArt";
import { sectors } from "../lib/services";

/**
 * The three sectors as cards.
 * - `photo`: photograph with the label over it, linking to `href` (home page).
 * - `art`: the line illustrations with a caption (What We Do).
 */
export default function SectorCards({
  variant,
  href,
}: {
  variant: "photo" | "art";
  href?: string;
}) {
  if (variant === "photo") {
    return (
      <div className="card-grid card-grid--snap">
        {sectors.map((s, i) => (
          <div key={s.label} data-reveal style={{ "--i": i } as CSSProperties}>
            <Link
              href={href ?? "/what-we-do"}
              className="sector-card sector-card--photo"
            >
              <div className="sector-card__media">
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  sizes="(max-width: 720px) 78vw, 33vw"
                />
              </div>
              <div className="sector-card__foot">
                <h3 className="sector-card__label">{s.label}</h3>
                <span className="arrow-circle" aria-hidden>
                  <ArrowRight size={16} strokeWidth={1.8} />
                </span>
              </div>
            </Link>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="card-grid card-grid--snap" data-anim>
      {sectors.map((s, i) => (
        <div key={s.label} data-reveal style={{ "--i": i } as CSSProperties}>
          <div className="sector-card">
            <div className="sector-card__art">
              <SectorArt sector={s.art} />
            </div>
            <div className="sector-card__foot">
              <h3 className="sector-card__label">{s.label}</h3>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
