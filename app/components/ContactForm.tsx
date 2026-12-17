"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { services } from "../content";

/**
 * PLACEHOLDER: the form is not connected to any backend yet.
 * Wire handleSubmit to the real booking/inquiry channel before launch.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!sent) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSent(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sent]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: send the inquiry (email service, API route, or booking tool).
    e.currentTarget.reset();
    setSent(true);
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit} data-reveal>
      <div className="form-heading field-wide">
        <span className="kicker">Request an appointment</span>
        <h3>Tell us when you would like to visit.</h3>
        <p>Fields marked with an asterisk (*) are required.</p>
        <span className="draft-note">Draft: this form does not send anything yet.</span>
      </div>

      <div className="form-field">
        <label htmlFor="name">
          Name <span aria-hidden>*</span>
        </label>
        <input id="name" name="name" required autoComplete="name" maxLength={100} />
      </div>
      <div className="form-field">
        <label htmlFor="contact">
          Phone or email <span aria-hidden>*</span>
        </label>
        <input id="contact" name="contact" required maxLength={254} />
      </div>
      <div className="form-field">
        <label htmlFor="service">
          Service <small>(optional)</small>
        </label>
        <select id="service" name="service" defaultValue="">
          <option value="">Not sure yet</option>
          {services.map((s) => (
            <option key={s.name}>{s.name}</option>
          ))}
        </select>
      </div>
      <div className="form-field">
        <label htmlFor="when">
          Preferred day or time <small>(optional)</small>
        </label>
        <input id="when" name="when" placeholder="e.g. Saturday morning" />
      </div>
      <div className="form-field field-wide">
        <label htmlFor="message">
          Message <small>(optional)</small>
        </label>
        <textarea id="message" name="message" rows={5} maxLength={3000} />
      </div>

      <div className="form-submit field-wide">
        <p>Your information is used only to respond to your request.</p>
        <button type="submit">
          Request appointment <span aria-hidden>→</span>
        </button>
      </div>

      {sent && (
        <div className="success-popup" onClick={(e) => e.target === e.currentTarget && setSent(false)}>
          <div
            className="success-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="success-title"
            aria-describedby="success-text"
          >
            <span className="success-icon" aria-hidden>
              ✓
            </span>
            <span className="kicker">Request received</span>
            <h3 id="success-title">Thank you for reaching out.</h3>
            <p id="success-text">
              We will contact you soon to confirm availability. Your appointment
              is not booked until we confirm it.
            </p>
            <button ref={closeRef} type="button" onClick={() => setSent(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
