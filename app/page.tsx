import { WhyLazuli } from "./components/WhyLazuli";
import { FindMassage } from "./components/FindMassage";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Motion } from "./components/Motion";
import { OpeningSoon } from "./components/OpeningSoon";
import { OpeningSpecials } from "./components/OpeningSpecials";
import { About, Booking, Hero, Services } from "./components/Sections";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <FindMassage />
        <Services />
        <WhyLazuli />
        <Booking />
      </main>
      <Footer />
      <Motion />
      <OpeningSpecials />
      <OpeningSoon />
    </>
  );
}
