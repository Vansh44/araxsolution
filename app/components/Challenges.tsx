import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";

interface Row {
  problem: string;
  solution: string;
}

const rows: Row[] = [
  {
    problem: "Skills & Technical Resource Gaps",
    solution: "Integrated project management with built-in capability transfer",
  },
  {
    problem: "Communication Breakdowns Across Teams",
    solution: "Single coordination layer for alignment and accountability",
  },
  {
    problem: "Delays from Complex Dependencies",
    solution: "Proactive schedule, risk, and dependency management",
  },
  {
    problem: "Fragmented Industrial Systems",
    solution: "Integration of SCADA, telemetry, and control solutions",
  },
];

export default function Challenges() {
  return (
    <section id="challenges" className="section">
      <div className="container">
        <div className="section-head section-head--split" data-reveal>
          <div>
            <p className="eyebrow">Client Challenges & Our Approach</p>
            <h2 className="h2">We Understand Your Pain Points</h2>
          </div>
          <p className="lead">
            Every challenge has a structured response. Our delivery model is
            built around the real pressures clients face every day.
          </p>
        </div>

        <div className="compare">
          <div className="compare__head">
            <span>Challenge</span>
            <span />
            <span>Our Approach</span>
          </div>

          {rows.map((r, i) => (
            <div
              key={r.problem}
              className="compare__row"
              data-reveal
              style={{ "--i": i } as CSSProperties}
            >
              <p className="compare__problem">{r.problem}</p>
              <span className="compare__arrow" aria-hidden>
                <ArrowRight size={20} strokeWidth={1.6} />
              </span>
              <p className="compare__solution">{r.solution}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
