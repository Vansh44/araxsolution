import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PillarSteps } from "./Model";

// Home-page summary of the delivery model detailed on /who-we-are.
export default function HomeDelivery() {
  return (
    <section className="section section--dark">
      <div className="container">
        <div className="section-head section-head--row" data-reveal>
          <div>
            <p className="eyebrow">Delivery Model Structure</p>
            <h2 className="h2">How We Deliver</h2>
          </div>
          <Link href="/who-we-are" className="text-link">
            Who We Are
            <ArrowRight size={16} strokeWidth={1.8} />
          </Link>
        </div>

        <PillarSteps />
      </div>
    </section>
  );
}
