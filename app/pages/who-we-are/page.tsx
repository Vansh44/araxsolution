import PageHero from "../../components/PageHero";
import WhoWeAre from "../../components/WhoWeAre";
import Model from "../../components/Model";

export default function WhoWeArePage() {
  return (
    <main>
      <PageHero
        title="Simplifying Complexity. Delivering Results."
        // subtitle="ARAX Solutions Trust is an Australian-based service provider built around one belief — that complex technical environments deserve structured, accountable, and high-quality delivery."
      />
      <WhoWeAre />
      <Model />
    </main>
  );
}
