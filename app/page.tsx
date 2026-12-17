import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Motion } from "./components/Motion";
import { Booking, FAQ, Hero, Services, Stone, Visit } from "./components/Sections";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <Visit />
        <Stone />
        <FAQ />
        <Booking />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
