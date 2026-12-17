import { BookingSection } from "./components/BookingSection";
import { Header } from "./components/Header";
import {
  BenefitsSection,
  FeaturedCTA,
  Footer,
  HeroSection,
  IntroSection,
  ServicesSection,
} from "./components/Sections";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-lapis px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1">
        <HeroSection />
        <IntroSection />
        <ServicesSection />
        <BenefitsSection />
        <FeaturedCTA />
        <BookingSection />
      </main>
      <Footer />
    </>
  );
}
