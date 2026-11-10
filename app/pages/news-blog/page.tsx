import type { Metadata } from "next";
import NewsBlog from "../../components/NewsBlog";
import CtaBand from "../../components/CtaBand";

export const metadata: Metadata = {
  title: "News / Blog",
  description:
    "Insights and updates on SCADA, control systems, automation, and delivery for critical infrastructure.",
  alternates: { canonical: "/news-blog" },
};

export default function NewsBlogPage() {
  return (
    <main id="main">
      <NewsBlog />
      <CtaBand />
    </main>
  );
}
