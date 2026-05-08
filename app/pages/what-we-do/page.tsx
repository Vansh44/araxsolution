import PageHero from "../../components/PageHero";
import WhatWeDo from "../../components/WhatWeDo";
import Challenges from "../../components/Challenges";

export default function WhatWeDoPage() {
  return (
    <main>
      <PageHero
        title="End-to-end capability across your most critical systems."
      />
      <WhatWeDo />
      <Challenges />
    </main>
  );
}
