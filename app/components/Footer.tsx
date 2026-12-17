import { brand, contact, navLinks } from "../content";

async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <strong>{brand.name}</strong>
          <p>{brand.closingLine}</p>
        </div>
        <div>
          <h4>Explore</h4>
          <nav aria-label="Footer">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
            {contact.instagram && <a href={contact.instagram}>Instagram</a>}
          </nav>
        </div>
        <div className="footer-credits">
          <h4>Image credits</h4>
          <p>
            Photos via <a href="https://unsplash.com">Unsplash</a>. Lapis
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
