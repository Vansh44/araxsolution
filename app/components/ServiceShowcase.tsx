"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { services } from "../lib/services";

/**
 * Compact services overview: a tab list on one side, the matching
 * photo on the other. Hover, tap, focus or arrow keys switch service.
 */
export default function ServiceShowcase() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const last = services.length - 1;
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? index === last
          ? 0
          : index + 1
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? index === 0
            ? last
            : index - 1
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="showcase" data-reveal>
      <div
        className="showcase__list"
        role="tablist"
        aria-label="Our services"
        aria-orientation="vertical"
      >
        {services.map((service, i) => (
          <button
            key={service.title}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`service-tab-${i}`}
            aria-selected={i === active}
            aria-controls="service-panel"
            tabIndex={i === active ? 0 : -1}
            className="showcase__tab"
            onClick={() => setActive(i)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            <span className="showcase__num">0{i + 1}</span>
            <span className="showcase__title">{service.title}</span>
            <ArrowRight
              className="showcase__arrow"
              size={18}
              strokeWidth={1.6}
              aria-hidden
            />
            <span className="showcase__more">
              <span className="showcase__desc">
                <span>{service.desc}</span>
              </span>
            </span>
          </button>
        ))}
      </div>

      <div
        className="media-frame showcase__stage"
        role="tabpanel"
        id="service-panel"
        aria-labelledby={`service-tab-${active}`}
      >
        {services.map((service, i) => (
          <div
            key={service.title}
            className={`showcase__visual ${i === active ? "is-active" : ""}`}
          >
            <Image
              src={service.image}
              alt={i === active ? service.alt : ""}
              fill
              sizes="(max-width: 720px) 100vw, 50vw"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
