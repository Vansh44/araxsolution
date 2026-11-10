import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageIntro from "../../components/PageIntro";
import WorkWithUs from "../../components/WorkWithUs";
import Engage from "../../components/Engage";
import CtaBand from "../../components/CtaBand";

export const metadata: Metadata = {
  title: "Work With Us",
  description:
    "Project-based delivery, monthly service engagements, and short or long-term assignments — structured with clear scope and governance.",
  alternates: { canonical: "/work-with-us" },
};

export default function WorkWithUsPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="Work With Us"
        title="Flexible engagement. Accountable delivery."
        lead="Each engagement is structured with clear scope definition, delivery responsibilities, and governance alignment."
        image={{
          src: "/images/site/work-with-us.jpg",
          alt: "Two people shaking hands outside an office building",
        }}
      >
        <Link href="/contact" className="btn btn--dark">
          Tell us about your project
          <ArrowRight size={16} strokeWidth={2} />
        </Link>
      </PageIntro>
      <Engage />
      <WorkWithUs sand />
      <CtaBand />
    </main>
  );
}
