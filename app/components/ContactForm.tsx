"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { services } from "../content";

/**
 * TODO before launch: the form is not connected to a backend yet.
 * Wire handleSubmit to an email service or API route.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [service, setService] = useState("");
  const doneRef = useRef<HTMLDivElement>(null);

  // "Book this massage" links preselect the service.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest<HTMLElement>("[data-service]");
      if (link?.dataset.service) setService(link.dataset.service);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (sent) doneRef.current?.focus();
  }, [sent]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: send the request (email service, API route, or booking tool).
    setSent(true);
  }

  if (sent) {
    return (
      <div className="booking-form">
        <div className="form-done" role="status" tabIndex={-1} ref={doneRef}>
          <span className="form-done-icon" aria-hidden>
            ✓
          </span>
          <h3>Thank you for your request.</h3>
          <p>
            We will contact you soon to confirm availability. Your appointment
            is booked once we confirm it.
          </p>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              setSent(false);
              setService("");
            }}
          >
            Send another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit} data-anim="up">
      <h3 className="form-title">Appointment request</h3>
      <p className="draft-note">Draft: this form does not send anything yet.</p>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="name">Full name</label>
          <input id="name" name="name" required autoComplete="name" maxLength={100} />
        </div>
        <div className="form-field">
          <label htmlFor="phone">Phone</label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" maxLength={30} />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="email">
          Email <small>(optional)</small>
        </label>
        <input id="email" name="email" type="email" autoComplete="email" maxLength={254} />
      </div>

      <div className="form-field">
        <label htmlFor="service">Massage</label>
        <select
          id="service"
          name="service"
          required
          value={service}
          onChange={(e) => setService(e.target.value)}
        >
          <option value="" disabled>
            Choose a massage
          </option>
          {services.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
          <option value="not-sure">Not sure yet, help me choose</option>
        </select>
      </div>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="date">
            Preferred date <small>(optional)</small>
          </label>
          <input id="date" name="date" type="date" />
        </div>
        <div className="form-field">
          <label htmlFor="time">
            Preferred time <small>(optional)</small>
          </label>
          <select id="time" name="time" defaultValue="">
            <option value="">Any time</option>
            <option>Morning</option>
            <option>Afternoon</option>
            <option>Evening</option>
          </select>
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="message">
          Anything we should know? <small>(optional)</small>
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          maxLength={2000}
          placeholder="Preferred pressure, areas to focus on, injuries, allergies…"
        />
      </div>

      <button type="submit" className="btn btn-primary btn-block">
        Send request
      </button>
      <p className="form-privacy">Your information is used only to respond to your request.</p>
    </form>
  );
}
