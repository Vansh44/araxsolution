import type { Metadata } from "next";
import PageIntro from "../../components/PageIntro";
import WhatWeDo from "../../components/WhatWeDo";
import Challenges from "../../components/Challenges";
import CtaBand from "../../components/CtaBand";

export const metadata: Metadata = {
  title: "What We Do",
  description:
    "Project management, maintenance and operational support, document control, and automation services for SCADA, control, and telemetry systems.",
  alternates: { canonical: "/what-we-do" },
};

export default function WhatWeDoPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="What We Do"
        title="End-to-end capability across your most critical systems."
        lead="Our work spans project coordination, operational support, document control, and automation services to support business and compliance requirements across critical infrastructure sectors."
      />
      <WhatWeDo />
      <Challenges />
      <CtaBand />
    </main>
  );
}
