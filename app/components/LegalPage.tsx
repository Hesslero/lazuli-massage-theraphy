import Image from "next/image";
import logo from "../../public/images/logo-mark.png";
import { brand } from "../content";
import { type Lang, pagePath, ui } from "../i18n";
import { LEGAL_UPDATED, privacy, terms } from "../legal";
import { Footer } from "./Footer";
import { LangSwitch } from "./Header";

/** Privacy Policy or Terms & Conditions: a calm reading page with the site's footer. */
export function LegalPage({ lang, page }: { lang: Lang; page: "privacy" | "terms" }) {
  const doc = (page === "privacy" ? privacy : terms)[lang];
  const t = ui[lang];
  return (
    <>
      <header className="legal-bar">
        <div className="container legal-bar-inner">
          <a className="legal-logo" href={pagePath(lang, "home")} aria-label={`${brand.name}, ${t.header.home}`}>
            <Image src={logo} alt="" sizes="64px" quality={90} />
          </a>
          <LangSwitch lang={lang} page={page} />
        </div>
      </header>
      <main id="main" className="legal">
        <div className="container legal-inner">
          <a className="legal-back" href={pagePath(lang, "home")}>
            <span aria-hidden>←</span> {t.legal.back}
          </a>
          <h1 className="legal-title">{doc.title}</h1>
          <p className="legal-updated">
            {t.legal.updated}: {LEGAL_UPDATED[lang]}
          </p>
          <p className="legal-intro">{doc.intro}</p>
          <nav className="legal-toc" aria-label={t.legal.contents}>
            <ol>
              {doc.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ol>
          </nav>
          {doc.sections.map((s, i) => (
            <section key={s.id} id={s.id} className="legal-section">
              <h2>
                <span className="legal-num">{String(i + 1).padStart(2, "0")}</span> {s.title}
              </h2>
              {s.body.map((b, j) =>
                Array.isArray(b) ? (
                  <ul key={j}>
                    {b.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p key={j}>{b}</p>
                ),
              )}
            </section>
          ))}
        </div>
      </main>
      <Footer lang={lang} page={page} />
    </>
  );
}
