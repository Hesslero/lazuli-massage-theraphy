import Image from "next/image";
import logoLight from "../../public/images/logo-light.png";
import { brand, contact, navLinks, social, therapist } from "../content";
import { type Lang, type Page, pagePath, ui } from "../i18n";
import { CookieSettings } from "./Consent";

// The page is prerendered at build time, so this is the year of the last deploy.
function CopyrightYear() {
  return new Date().getFullYear();
}

export function Footer({ lang, page = "home" }: { lang: Lang; page?: Page }) {
  const t = ui[lang].footer;
  // On the legal pages the section links point back to the home page.
  const base = page === "home" ? "" : pagePath(lang, "home");
  return (
    <footer className="site-footer">
      {/* the logo gets its own row, so the columns below start on one line */}
      <div className="container footer-brand">
        <Image className="footer-logo" src={logoLight} alt={brand.name} sizes="200px" quality={90} />
      </div>
      <div className="container footer-grid">
        <div>
          <h4>{t.contact}</h4>
          <p>
            {therapist.name}, {therapist.title} · {t.license} {therapist.license}
          </p>
          <address className="footer-contact">
            <a href={contact.phoneHref}>{contact.phone}</a>
            <a href={contact.mapHref} target="_blank" rel="noopener noreferrer">
              {contact.address}
            </a>
            {contact.hours && <span>{contact.hours[lang]}</span>}
          </address>
        </div>
        <div>
          <h4>{t.explore}</h4>
          <nav aria-label={t.nav}>
            {navLinks.map((l) => (
              <a key={l.href} href={base + l.href}>
                {l.label[lang]}
              </a>
            ))}
            {social.map(
              (s) =>
                s.href && (
                  <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.name}
                  </a>
                ),
            )}
          </nav>
        </div>
      </div>
      <p className="footer-wordmark" aria-hidden>
        {brand.shortName}
      </p>
      <div className="footer-bottom">
        <div className="container footer-bottom-row">
          <span>
            © <CopyrightYear /> {brand.name}. {t.rights}
          </span>
          <nav className="footer-legal" aria-label={t.legal}>
            <a href={pagePath(lang, "privacy")} aria-current={page === "privacy" ? "page" : undefined}>
              {t.privacy}
            </a>
            <a href={pagePath(lang, "terms")} aria-current={page === "terms" ? "page" : undefined}>
              {t.terms}
            </a>
            <CookieSettings label={t.cookies} />
          </nav>
        </div>
      </div>
    </footer>
  );
}
