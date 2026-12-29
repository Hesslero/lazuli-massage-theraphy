"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { bookingLink, contact, openingSpecials } from "../content";
import { type Lang, pagePath, ui } from "../i18n";

/** Fired by the "Claim special sale" button of the Opening soon pop up. */
export const OPEN_SPECIALS_EVENT = "lazuli:open-specials";

/**
 * Grand opening specials: a gold tab fixed to the left edge of the screen.
 * The panel starts closed; the tab, or "Join the waitlist" in the pop up, opens it. Its form sends the
 * visitor's details and chosen offer by email through /api/contact.
 */
export function OpeningSpecials({ lang }: { lang: Lang }) {
  const t = ui[lang].specials;
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [sent, setSent] = useState(false);
  const firstRef = useRef<HTMLInputElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // "Claim special sale" in the pop up: open the panel and go to the form.
  useEffect(() => {
    const onClaim = () => {
      setOpen(true);
      requestAnimationFrame(() => {
        // Open from the top, so the offers and the close button are in view; focus the form.
        (firstRef.current ?? doneRef.current)?.focus({ preventScroll: true });
      });
    };
    window.addEventListener(OPEN_SPECIALS_EVENT, onClaim);
    return () => window.removeEventListener(OPEN_SPECIALS_EVENT, onClaim);
  }, []);

  useEffect(() => {
    if (sent) doneRef.current?.focus();
  }, [sent]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    setSending(true);
    setFailed(false);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), kind: "special", lang }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean } | null;
      if (!res.ok || !data?.ok) throw new Error("send failed");
      form.reset();
      setSent(true);
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  }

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

      <aside
        id="specials-panel"
        className="specials-panel"
        aria-labelledby="specials-title"
        hidden={!open}
      >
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
            <li key={s.id}>
              <strong>{s.deal[lang]}</strong>
              <span>{s.text[lang]}</span>
            </li>
          ))}
        </ul>
        <p className="specials-excluded">{t.excluded}</p>

        {sent ? (
          <div className="specials-done" role="status" tabIndex={-1} ref={doneRef}>
            <p className="specials-done-title">{t.thanks}</p>
            <p>{t.thanksText}</p>
          </div>
        ) : (
          <form className="specials-form" onSubmit={handleSubmit}>
            <p className="specials-form-title">{t.formTitle}</p>
            <div className="specials-row">
              <div className="specials-field">
                <label htmlFor="sp-first">{t.firstName}</label>
                <input
                  ref={firstRef}
                  id="sp-first"
                  name="firstName"
                  required
                  autoComplete="given-name"
                  maxLength={60}
                />
              </div>
              <div className="specials-field">
                <label htmlFor="sp-last">{t.lastName}</label>
                <input id="sp-last" name="lastName" required autoComplete="family-name" maxLength={60} />
              </div>
            </div>
            <div className="specials-field">
              <label htmlFor="sp-phone">{t.phone}</label>
              <input id="sp-phone" name="phone" type="tel" required autoComplete="tel" maxLength={30} />
            </div>
            <div className="specials-field">
              <label htmlFor="sp-email">{t.email}</label>
              <input id="sp-email" name="email" type="email" required autoComplete="email" maxLength={254} />
            </div>
            <div className="specials-field">
              <label htmlFor="sp-offer">{t.offer}</label>
              <select id="sp-offer" name="offer" required defaultValue="">
                <option value="" disabled>
                  {t.choose}
                </option>
                {openingSpecials.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.deal[lang]}: {s.text[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div className="specials-consent">
              <input id="sp-consent" name="consent" type="checkbox" required />
              <label htmlFor="sp-consent">
                {t.consent[0]}
                <a href={pagePath(lang, "privacy")} target="_blank" rel="noopener">
                  {t.consent[1]}
                </a>
                {t.consent[2]}
              </label>
            </div>

            {/* Honeypot for spam bots: hidden from people and screen readers. */}
            <div className="form-hp" aria-hidden="true">
              <label htmlFor="sp-website">Website</label>
              <input id="sp-website" name="website" tabIndex={-1} autoComplete="off" />
            </div>

            {failed && (
              <p className="specials-error" role="alert">
                {t.error}
                {contact.phone && (
                  <>
                    {" "}
                    <a href={contact.phoneHref}>{contact.phone}</a>.
                  </>
                )}
              </p>
            )}

            <button type="submit" className="btn btn-gold btn-sm specials-cta" disabled={sending} aria-busy={sending}>
              {sending ? t.sending : t.submit}
            </button>
          </form>
        )}

        <p className="specials-alt">
          <a {...bookingLink}>{t.book}</a>
          {contact.phone && (
            <>
              {" "}
              {t.orCall} <a href={contact.phoneHref}>{contact.phone}</a>
            </>
          )}
        </p>
      </aside>
    </div>
  );
}
