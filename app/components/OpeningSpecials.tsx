"use client";

import { useEffect, useState } from "react";
import { bookingLink, contact, openingSpecials } from "../content";
import { type Lang, ui } from "../i18n";

/**
 * Grand opening specials: a gold tab fixed to the left edge of the screen.
 * The panel with the three offers starts open; the tab hides and shows it.
 */
export function OpeningSpecials({ lang }: { lang: Lang }) {
  const t = ui[lang].specials;
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className={`specials${open ? " is-open" : ""}`}>
      <button
        type="button"
        className="specials-tab"
        aria-expanded={open}
        aria-controls="specials-panel"
        onClick={() => setOpen((o) => !o)}
      >
        <span>{t.tab}</span>
      </button>

      <aside id="specials-panel" className="specials-panel" aria-labelledby="specials-title" hidden={!open}>
        <button type="button" className="specials-x" aria-label={t.close} onClick={() => setOpen(false)}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" fill="none" />
          </svg>
        </button>
        <p className="specials-eyebrow">{t.eyebrow}</p>
        <h2 id="specials-title" className="specials-title">
          {t.title[0]}
          <em>{t.title[1]}</em>
        </h2>
        <ul className="specials-list">
          {openingSpecials.map((s) => (
            <li key={s.text.en}>
              <strong>{s.deal[lang]}</strong>
              <span>{s.text[lang]}</span>
            </li>
          ))}
        </ul>
        <a className="btn btn-gold btn-sm specials-cta" {...bookingLink}>
          {t.book}
        </a>
        {contact.phone && (
          <a className="specials-phone" href={contact.phoneHref}>
            {t.orCall} {contact.phone}
          </a>
        )}
      </aside>
    </div>
  );
}
