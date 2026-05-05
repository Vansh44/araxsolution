import Nav from "./components/Nav";
import Hero from "./components/Hero";
import WhoWeAre from "./components/WhoWeAre";
import WhatWeDo from "./components/WhatWeDo";
import WorkWithUs from "./components/WorkWithUs";
import NewsBlog from "./components/NewsBlog";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <WhoWeAre />
        <WhatWeDo />
        <WorkWithUs />
        <NewsBlog />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
