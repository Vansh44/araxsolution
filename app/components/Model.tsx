import type { CSSProperties } from "react";
import { Check } from "lucide-react";

interface Pillar {
  num: string;
  title: string;
  desc: string;
  points: string[];
}

export const pillars: Pillar[] = [
  {
    num: "01",
    title: "Australia-Led Client Engagement",
    desc: "Direct access to experienced professionals who understand your operational environment.",
    points: [
      "Client relationship management & communication",
      "Project governance and reporting",
      "Technical oversight and solution alignment",
    ],
  },
  {
    num: "02",
    title: "Extended Delivery Capability",
    desc: "Scalable support for repeatable tasks without compromising governance.",
    points: [
      "Documentation and administrative support",
      "Data processing and reporting assistance",
      "Automation and workflow development support",
    ],
  },
  {
    num: "03",
    title: "Governance & Quality Assurance",
    desc: "Structured frameworks ensuring quality, accuracy, and compliance.",
    points: [
      "Australia-based final validation of all outputs",
      "Defined QA checkpoints throughout delivery",
      "Standardized templates and delivery processes",
    ],
  },
];

/** The three delivery pillars as connected steps. */
export function PillarSteps({ detailed = false }: { detailed?: boolean }) {
  return (
    <ol className="steps">
      {pillars.map((p, i) => (
        <li
          key={p.num}
          className="step"
          data-reveal
          style={{ "--i": i } as CSSProperties}
        >
          <span className="step__marker" aria-hidden>
            {p.num}
          </span>
          <h3 className="h3">{p.title}</h3>
          <p>{p.desc}</p>
          {detailed && (
            <ul className="check-list">
              {p.points.map((pt) => (
                <li key={pt}>
                  <Check size={16} strokeWidth={2} aria-hidden />
                  {pt}
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}

export default function Model() {
  return (
    <section id="model" className="section">
      <div className="container">
        <div className="section-head section-head--split" data-reveal>
          <div>
            <p className="eyebrow">Delivery Model Structure</p>
            <h2 className="h2">How We Deliver</h2>
          </div>
          <p className="lead">
            Three interlocking pillars — local leadership, scalable execution,
            and rigorous governance — form the backbone of every engagement.
          </p>
        </div>

        <PillarSteps detailed />
      </div>
    </section>
  );
}
