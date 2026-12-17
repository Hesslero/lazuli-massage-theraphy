import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Motion } from "./components/Motion";
import { Booking, FAQ, Hero, Ribbon, Services, Visit } from "./components/Sections";
import { Why } from "./components/WhySection";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Ribbon />
        <Services />
        <Visit />
        <Why />
        <FAQ />
        <Booking />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
