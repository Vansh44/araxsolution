import Hero from "./components/Hero";
import HomeSectors from "./components/HomeSectors";
import HomeServices from "./components/HomeServices";
import HomeDelivery from "./components/HomeDelivery";
import WorkWithUs from "./components/WorkWithUs";
import NewsBlog from "./components/NewsBlog";
import CtaBand from "./components/CtaBand";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <HomeSectors />
      <HomeServices />
      <HomeDelivery />
      <WorkWithUs />
      <NewsBlog preview />
      <CtaBand />
    </main>
  );
}
