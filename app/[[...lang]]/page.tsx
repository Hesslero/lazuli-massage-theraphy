import { notFound } from "next/navigation";
import { FindMassage } from "../components/FindMassage";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { Motion } from "../components/Motion";
import { OpeningSoon } from "../components/OpeningSoon";
import { OpeningSpecials } from "../components/OpeningSpecials";
import { About, Booking, Hero, Services } from "../components/Sections";
import { WhyLazuli } from "../components/WhyLazuli";
import { BackToTop } from "../components/BackToTop";
import { langFromSegments, ui } from "../i18n";

export default async function Home({ params }: PageProps<"/[[...lang]]">) {
  const lang = langFromSegments((await params).lang);
  if (!lang) notFound();
  return (
    <>
      <a className="skip" href="#main">
        {ui[lang].skip}
      </a>
      <Header lang={lang} />
      <main id="main">
        <Hero lang={lang} />
        <About lang={lang} />
        <FindMassage lang={lang} />
        <Services lang={lang} />
        <WhyLazuli lang={lang} />
        <Booking lang={lang} />
      </main>
      <Footer lang={lang} />
      <Motion />
      <OpeningSpecials lang={lang} />
      <BackToTop label={ui[lang].toTop} />
      <OpeningSoon lang={lang} />
    </>
  );
}
