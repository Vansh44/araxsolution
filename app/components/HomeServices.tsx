import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ServiceShowcase from "./ServiceShowcase";

// Home-page overview of the services detailed on /what-we-do.
export default function HomeServices() {
  return (
    <section className="section section--sand">
      <div className="container">
        <div className="section-head section-head--row" data-reveal>
          <div>
            <p className="eyebrow">Our Services</p>
            <h2 className="h2">
              Services built around delivery pressure, technical accuracy, and
              clean coordination.
            </h2>
          </div>
          <Link href="/what-we-do" className="text-link">
            What We Do
            <ArrowRight size={16} strokeWidth={1.8} />
          </Link>
        </div>

        <ServiceShowcase />
      </div>
    </section>
  );
}
