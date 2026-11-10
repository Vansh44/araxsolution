import type { Metadata } from "next";
import Contact from "../../components/Contact";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Tell us about your project, system, or delivery challenge and we will be in touch within one business day.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main id="main">
      <Contact />
    </main>
  );
}
