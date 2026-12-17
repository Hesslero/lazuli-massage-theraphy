import { Header } from "./components/Header";
import { Motion } from "./components/Motion";
import {
  Booking,
  FinalCTA,
  Footer,
  Hero,
  Manifesto,
  Services,
  Stone,
  Visit,
} from "./components/Sections";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Manifesto />
        <Visit />
        <Services />
        <Stone />
        <Booking />
        <FinalCTA />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
