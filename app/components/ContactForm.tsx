"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { bookingLink, contact } from "../content";
import { type Lang, pagePath, ui } from "../i18n";
import { Icon } from "./Icons";

/**
 * Questions only: appointments are booked online or by phone, never through this form.
 * The question is sent by email through /api/contact (Resend).
 */
export function ContactForm({ lang }: { lang: Lang }) {
  const t = ui[lang].form;
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  // The scroll reveal (data-anim) only runs once, on the first form. A form shown again
  // after "Ask another question" is a new element Motion never observes, so it must not
  // carry data-anim or it would stay hidden.
  const [askAgain, setAskAgain] = useState(false);
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sent) doneRef.current?.focus();
    else if (askAgain) document.getElementById("name")?.focus();
  }, [sent, askAgain]);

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
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), lang }),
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

  if (sent) {
    return (
      <div className="booking-form" id="ask">
        <div className="form-done" role="status" tabIndex={-1} ref={doneRef}>
          <span className="form-done-icon" aria-hidden>
            <Icon name="check" size={26} />
          </span>
          <h3>{t.thanks}</h3>
          <p>{t.reply}</p>
          {contact.phone && (
            <p>
              {t.readyToBook} <a {...bookingLink}>{t.bookOnline}</a> {t.orCallMe}{" "}
              <a href={contact.phoneHref}>{contact.phone}</a>.
            </p>
          )}
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              setAskAgain(true);
              setSent(false);
            }}
          >
            {t.another}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      className="booking-form"
      id="ask"
      onSubmit={handleSubmit}
      data-anim={askAgain ? undefined : "up"}
    >
      <h3 className="form-title">{t.title}</h3>
      <p className="form-purpose">
        {t.purpose} <a {...bookingLink}>{t.useOnline}</a>
        {contact.phone && (
          <>
            {" "}
            {t.orCall} <a href={contact.phoneHref}>{contact.phone}</a>
          </>
        )}
        .
      </p>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="name">{t.name}</label>
          <input id="name" name="name" required autoComplete="name" maxLength={100} />
        </div>
        <div className="form-field">
          <label htmlFor="email">{t.email}</label>
          <input id="email" name="email" type="email" required autoComplete="email" maxLength={254} />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="phone">
          {t.phone} <small>{t.phoneNote}</small>
        </label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={30} />
      </div>

      <div className="form-field">
        <label htmlFor="message">{t.message}</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          maxLength={2000}
          placeholder={t.placeholder}
        />
      </div>

      <div className="form-consent">
        <input id="consent" name="consent" type="checkbox" required />
        <label htmlFor="consent">
          {t.consent[0]}
          <a href={pagePath(lang, "privacy")} target="_blank" rel="noopener">
            {t.consent[1]}
          </a>
          {t.consent[2]}
        </label>
      </div>

      {/* Honeypot for spam bots: hidden from people and screen readers. */}
      <div className="form-hp" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {failed && (
        <p className="form-error" role="alert">
          {t.error}
          {contact.phone && (
            <>
              {" "}
              <a href={contact.phoneHref}>{contact.phone}</a>.
            </>
          )}
        </p>
      )}

      <button type="submit" className="btn btn-primary btn-block" disabled={sending} aria-busy={sending}>
        {sending ? t.sending : t.send}
      </button>
      <p className="form-privacy">{t.privacy}</p>
    </form>
  );
}
