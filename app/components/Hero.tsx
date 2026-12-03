import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { InfrastructureScene } from "./art/InfraArt";

const focus = [
  "Project clarity",
  "Operational continuity",
  "High-quality results",
];

export default function Hero() {
  return (
    <section id="home" className="hero" data-anim>
      <div className="container hero__inner">
        <div className="hero__copy on-dark">
          <p className="eyebrow animate-fade-up">
            Australian-Based · SCADA · Control · Telemetry
          </p>

          <h1 className="display animate-fade-up delay-100">
            Simplifying
            <br />
            <span className="accent">Complexity.</span>
            <br />
            Delivering Results.
          </h1>

          <p className="lead animate-fade-up delay-200">
            ARAX Solutions Trust helps clients simplify complex project,
            automation, SCADA, control, and telemetry environments with
            practical coordination, technical support, and reliable delivery.
          </p>

          <div className="btn-row animate-fade-up delay-300">
            <Link href="/what-we-do" className="btn btn--light">
              What We Do
              <ArrowRight size={16} strokeWidth={2} />
            </Link>
            <Link href="/who-we-are" className="btn btn--outline-light">
              Who We Are
            </Link>
          </div>
        </div>

        <div className="hero__art">
          <InfrastructureScene draw />
        </div>
      </div>

      <div className="hero-strip">
        <ul className="container hero-strip__list">
          <li className="hero-strip__item">
            <span className="hero-strip__label">Focus</span>
            Simplifying Complexity.
          </li>
          {focus.map((item) => (
            <li key={item} className="hero-strip__item">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
