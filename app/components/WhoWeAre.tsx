import {
  Award,
  Clock,
  Compass,
  Handshake,
  Lightbulb,
  ShieldCheck,
  Target,
  Telescope,
} from "lucide-react";
import FeatureGrid, { type Feature } from "./FeatureGrid";

const values: Feature[] = [
  {
    icon: ShieldCheck,
    title: "Integrity",
    desc: "Professionalism, honesty, and accountability in every engagement.",
  },
  {
    icon: Award,
    title: "Excellence",
    desc: "Highest standards of quality and continuous improvement.",
  },
  {
    icon: Clock,
    title: "Reliability",
    desc: "Dependable, responsive, and consistently on time.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    desc: "Modern technologies for smarter, efficient solutions.",
  },
  {
    icon: Handshake,
    title: "Collaboration",
    desc: "True partnership aligned with your goals and success.",
  },
  {
    icon: Target,
    title: "Customer Focus",
    desc: "Solution-oriented service delivering measurable value.",
  },
];

export default function WhoWeAre() {
  return (
    <>
      <section className="section section--lead">
        <div className="container card-grid card-grid--two">
          <div className="feature feature--statement" data-reveal>
            <span className="feature__icon" aria-hidden>
              <Compass size={20} strokeWidth={1.6} />
            </span>
            <div>
              <h2 className="feature__label">Our Mission</h2>
              <p>
                To provide structured, accountable, and high-quality delivery
                support that simplifies complexity and ensures operational
                continuity for our clients.
              </p>
            </div>
          </div>

          <div
            className="feature feature--statement"
            data-reveal
            style={{ "--i": 1 } as React.CSSProperties}
          >
            <span className="feature__icon" aria-hidden>
              <Telescope size={20} strokeWidth={1.6} />
            </span>
            <div>
              <h2 className="feature__label">Our Vision</h2>
              <p>
                To be the most trusted delivery partner in Australia for SCADA,
                control and automation critical infrastructure projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow">Our Core Values</p>
          </div>
          <FeatureGrid items={values} />
        </div>
      </section>
    </>
  );
}
