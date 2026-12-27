import Image from "next/image";
import logoLight from "../../public/images/logo-light.png";
import { brand, contact, navLinks, social, therapist } from "../content";

// The page is prerendered at build time, so this is the year of the last deploy.
function CopyrightYear() {
  return new Date().getFullYear();
}

export function Footer() {
  return (
    <footer className="site-footer">
      {/* the logo gets its own row, so the columns below start on one line */}
      <div className="container footer-brand">
        <Image className="footer-logo" src={logoLight} alt={brand.name} sizes="200px" quality={90} />
      </div>
      <div className="container footer-grid">
        <div>
          <h4>Contact</h4>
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
