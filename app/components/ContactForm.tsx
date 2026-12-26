"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { services } from "../content";
import { Icon } from "./Icons";

/**
 * TODO before launch: the form is not connected to a backend yet.
 * Wire handleSubmit to an email service or API route.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [service, setService] = useState("");
  const [minutes, setMinutes] = useState("");
  const rates = services.find((s) => s.id === service)?.rates ?? [];
  const doneRef = useRef<HTMLDivElement>(null);

  // Booking links preselect the service and, when known, the session length.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest<HTMLElement>("[data-service]");
      if (!link?.dataset.service) return;
      setService(link.dataset.service);
      setMinutes(link.dataset.minutes ?? "");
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
            <Icon name="check" size={26} />
          </span>
          <h3>Thank you for your request.</h3>
          <p>
            I will reach out by phone to confirm your appointment details and answer
            your questions.
          </p>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              setSent(false);
              setService("");
              setMinutes("");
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
        <label htmlFor="service">Service</label>
        <select
          id="service"
          name="service"
          required
          value={service}
          onChange={(e) => {
            setService(e.target.value);
            setMinutes("");
          }}
        >
          <option value="" disabled>
            Choose a service
          </option>
          {services.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
          <option value="not-sure">Not sure yet, help me choose</option>
        </select>
      </div>

      {rates.length > 0 && (
        <div className="form-field">
          <label htmlFor="minutes">
            Session length <small>(optional)</small>
          </label>
          <select
            id="minutes"
            name="minutes"
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
          >
            <option value="">Not sure yet</option>
            {rates.map((r) => (
              <option key={r.minutes} value={r.minutes}>
                {r.minutes} min, ${r.price}
              </option>
            ))}
          </select>
        </div>
      )}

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
          Anything I should know? <small>(optional)</small>
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          maxLength={2000}
          placeholder="Areas to focus on, injuries, pregnancy, questions…"
        />
      </div>

      <button type="submit" className="btn btn-primary btn-block">
        Send request
      </button>
      <p className="form-privacy">Your information is used only to respond to your request.</p>
    </form>
  );
}
