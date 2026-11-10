import type { Metadata } from "next";
import PageIntro from "../../components/PageIntro";
import WhoWeAre from "../../components/WhoWeAre";
import Model from "../../components/Model";
import CtaBand from "../../components/CtaBand";

export const metadata: Metadata = {
  title: "Who We Are",
  description:
    "An Australian-based delivery partner for SCADA, control, and telemetry environments across the water, power, and mining sectors.",
  alternates: { canonical: "/who-we-are" },
};

export default function WhoWeArePage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="Who We Are"
        title="Dependable delivery for complex technical environments."
        lead="We specialise in project management, automation, and technical support for SCADA, control, and telemetry systems — serving clients across water, power, and mining sectors from Queensland."
        image={{
          src: "/images/site/who-we-are.jpg",
          alt: "Aerial view of a solar farm",
        }}
      />
      <WhoWeAre />
      <Model />
      <CtaBand />
    </main>
  );
}
