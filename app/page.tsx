import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Challenges from "./components/Challenges";
import Model from "./components/Model";
import Benefits from "./components/Benefits";
import Engage from "./components/Engage";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Challenges />
        <Model />
        <Benefits />
        <Engage />
      </main>
      <Footer />
    </>
  );
}
