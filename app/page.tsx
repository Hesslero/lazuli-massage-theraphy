import { Breathe } from "./components/Breathe";
import { FindMassage } from "./components/FindMassage";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Motion } from "./components/Motion";
import { About, Booking, Hero, Services } from "./components/Sections";
import { Social } from "./components/Social";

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
        <Breathe />
        <Booking />
        <Social />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
