import type { CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";

export interface Feature {
  icon: LucideIcon;
  title: string;
  desc: string;
}

/** Icon cards in a three-column grid. */
export default function FeatureGrid({ items }: { items: Feature[] }) {
  return (
    <div className="card-grid">
      {items.map(({ icon: Icon, title, desc }, i) => (
        <div key={title} data-reveal style={{ "--i": i % 3 } as CSSProperties}>
          <div className="feature">
            <span className="feature__icon" aria-hidden>
              <Icon size={20} strokeWidth={1.6} />
            </span>
            <h3 className="h3">{title}</h3>
            <p>{desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
