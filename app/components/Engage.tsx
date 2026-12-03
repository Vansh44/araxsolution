import { CalendarRange, KanbanSquare, Users } from "lucide-react";
import FeatureGrid, { type Feature } from "./FeatureGrid";

const models: Feature[] = [
  {
    icon: KanbanSquare,
    title: "Project-Based Delivery",
    desc: "Defined scope, milestones, and governance for complex or time-bound initiatives.",
  },
  {
    icon: CalendarRange,
    title: "Monthly Service Engagement",
    desc: "Predictable support with clear deliverables and regular reporting.",
  },
  {
    icon: Users,
    title: "Short or Long-Term Assignments",
    desc: "Flexible assignments to fill capability gaps or provide surge support.",
  },
];

export default function Engage() {
  return (
    <section id="engage" className="section section--lead">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Engagement Approach</p>
          <h2 className="h2">Flexible Models, Tailored to You</h2>
        </div>

        <FeatureGrid items={models} />
      </div>
    </section>
  );
}
