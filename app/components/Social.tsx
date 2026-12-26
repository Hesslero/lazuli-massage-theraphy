import { social } from "../content";
import { Icon } from "./Icons";

/**
 * Social media, after the booking section. Each network is a compact row;
 * until its link is set in content.ts the card says the link is coming.
 */
export function Social() {
  return (
    <section className="section social" id="social">
      <div className="container">
        <div className="section-head" data-anim="up">
          <span className="eyebrow">Stay in touch</span>
          <h2 className="title">
            Follow <em>Lazuli</em>
          </h2>
        </div>

        <div className="social-grid">
          {social.map((s) => {
            const body = (
              <>
                <span className="social-icon">
                  <Icon name={s.icon} size={30} />
                </span>
                <span className="social-name">{s.name}</span>
                <span className="social-cta">
                  {s.href ? (
                    <>
                      {s.cta} <span aria-hidden>→</span>
                    </>
                  ) : (
                    "Link coming soon"
                  )}
                </span>
              </>
            );
            return s.href ? (
              <a
                key={s.name}
                className={`social-card social-${s.icon}`}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                data-anim="up"
              >
                {body}
              </a>
            ) : (
              <div key={s.name} className={`social-card social-${s.icon} is-pending`} data-anim="up">
                {body}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
