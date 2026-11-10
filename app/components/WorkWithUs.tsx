import { MapPin, ShieldCheck, Zap } from "lucide-react";
import FeatureGrid, { type Feature } from "./FeatureGrid";

const whyArax: Feature[] = [
  {
    icon: MapPin,
    title: "Local Accountability",
    desc: "Australia-led engagement with clear ownership at every stage.",
  },
  {
    icon: Zap,
    title: "Rapid Integration",
    desc: "Embed quickly with minimal onboarding overhead.",
  },
  {
    icon: ShieldCheck,
    title: "Safety, Compliance & Quality",
    desc: "Strong focus on standards, governance, and getting it right.",
  },
];

/** "Why ARAX" — used on the home page and on /work-with-us. */
export default function WorkWithUs({ sand = false }: { sand?: boolean }) {
  return (
    <section
      id="work-with-us"
      className={`section ${sand ? "section--sand" : ""}`}
    >
      <div className="container">
        <div className="section-head section-head--split" data-reveal>
          <div>
            <p className="eyebrow">Why ARAX</p>
            <h2 className="h2">Partnering for success.</h2>
          </div>
          <p className="lead">
            We integrate into your environment, take ownership of delivery, and
            leave your team stronger than we found it.
          </p>
        </div>

        <FeatureGrid items={whyArax} />
      </div>
    </section>
  );
}
