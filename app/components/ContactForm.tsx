"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { bookingLink, contact } from "../content";
import { Icon } from "./Icons";

/**
 * Questions only: appointments are booked by phone, never through this form.
 * TODO before launch: the form is not connected to a backend yet.
 * Wire handleSubmit to an email service or API route.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sent) doneRef.current?.focus();
  }, [sent]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: send the question (email service or API route).
    setSent(true);
  }

  if (sent) {
    return (
      <div className="booking-form" id="ask">
        <div className="form-done" role="status" tabIndex={-1} ref={doneRef}>
          <span className="form-done-icon" aria-hidden>
            <Icon name="check" size={26} />
          </span>
          <h3>Thank you for your question.</h3>
          <p>I will get back to you by phone or email as soon as I can.</p>
          {contact.phone && (
            <p>
              Ready to book? <a {...bookingLink}>Book online</a> or text or call me at{" "}
              <a href={contact.phoneHref}>{contact.phone}</a>.
            </p>
          )}
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setSent(false)}
          >
            Ask another question
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="booking-form" id="ask" onSubmit={handleSubmit} data-anim="up">
      <h3 className="form-title">Ask a question</h3>
      <p className="form-purpose">
        This form is for questions only. It does not book an appointment. To book,{" "}
        <a {...bookingLink}>use online booking</a>
        {contact.phone && (
          <>
            {" "}
            or text or call <a href={contact.phoneHref}>{contact.phone}</a>
          </>
        )}
        .
      </p>
      <p className="draft-note">Draft: this form does not send anything yet.</p>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="name">Full name</label>
          <input id="name" name="name" required autoComplete="name" maxLength={100} />
        </div>
        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" maxLength={254} />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="phone">
          Phone <small>(optional, if you prefer a call back)</small>
        </label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={30} />
      </div>

      <div className="form-field">
        <label htmlFor="message">Your question</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          maxLength={2000}
          placeholder="Ask me anything about a massage, what to expect, injuries, pregnancy…"
        />
      </div>

      <button type="submit" className="btn btn-primary btn-block">
        Send question
      </button>
      <p className="form-privacy">Your information is used only to answer your question.</p>
    </form>
  );
}
