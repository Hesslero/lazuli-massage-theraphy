import Image from "next/image";
import logoLight from "../../public/images/logo-light.png";
import { brand, contact, navLinks, social, therapist } from "../content";

async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Image className="footer-logo" src={logoLight} alt={brand.name} sizes="220px" quality={90} />
          <p>
            {therapist.name}, {therapist.title} · License {therapist.license}
          </p>
          <address className="footer-contact">
            <a href={contact.phoneHref}>{contact.phone}</a>
            <a href={contact.mapHref} target="_blank" rel="noopener noreferrer">
              {contact.address}
            </a>
            <span>{contact.hours}</span>
          </address>
        </div>
        <div>
          <h4>Explore</h4>
          <nav aria-label="Footer">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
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
        <div className="footer-credits">
          <h4>Image credits</h4>
          <p>
            Some photos via <a href="https://unsplash.com">Unsplash</a> and{" "}
            <a href="https://www.pexels.com">Pexels</a>. Lapis
            lazuli: Parent Géry (
            <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a>) and Hannes
            Grobe (<a href="https://creativecommons.org/licenses/by-sa/2.5">CC BY-SA 2.5</a>), via
            Wikimedia Commons.
          </p>
        </div>
      </div>
      <p className="footer-wordmark" aria-hidden>
        {brand.shortName}
      </p>
      <div className="footer-bottom">
        <div className="container">
          © <CopyrightYear /> {brand.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
