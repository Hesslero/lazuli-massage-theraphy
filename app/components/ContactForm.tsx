"use client";

import { useState, type FormEvent } from "react";
import { services } from "../content";
import { buttonClass } from "./Button";

const field =
  "mt-2 block w-full rounded-md border border-lapis/20 bg-white px-4 py-3 text-midnight placeholder:text-midnight/40 transition-colors focus:border-lapis focus:outline-2 focus:outline-offset-0 focus:outline-lapis/30";
const label = "block text-sm font-medium text-midnight";

/**
 * PLACEHOLDER: the form is not connected to any backend yet.
 * Wire handleSubmit to the real booking/inquiry channel before launch.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: send the inquiry (email service, API route, or booking tool).
    setSent(true);
  }

  if (sent) {
    return (
      <div
        role="status"
        className="self-start rounded-lg border border-lapis/10 bg-white p-8 md:p-10"
      >
        <span className="block h-px w-12 bg-gold" aria-hidden />
        <h3 className="mt-6 font-serif text-3xl font-medium text-lapis">
          Thank you for reaching out
        </h3>
        <p className="mt-3 leading-relaxed text-midnight/80">
          We will contact you soon to confirm availability. Your appointment
          is not booked until we confirm it.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 text-sm font-medium text-royal underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lapis"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-lapis/10 bg-white p-8 md:p-10"
    >
      <p className="mb-6 rounded-md bg-gold/15 px-4 py-2 text-xs text-midnight">
        Draft: this form does not send anything yet.
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="name" className={label}>
            Name
          </label>
          <input id="name" name="name" required autoComplete="name" className={field} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact" className={label}>
            How should we contact you?
          </label>
          <input
            id="contact"
            name="contact"
            required
            placeholder="Phone, WhatsApp or email"
            className={field}
          />
        </div>
        <div>
          <label htmlFor="service" className={label}>
            Service <span className="font-normal text-midnight/60">(optional)</span>
          </label>
          <select id="service" name="service" className={field} defaultValue="">
            <option value="">Not sure yet</option>
            {services.map((s) => (
              <option key={s.name}>{s.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="when" className={label}>
            Preferred date or time{" "}
            <span className="font-normal text-midnight/60">(optional)</span>
          </label>
          <input id="when" name="when" placeholder="e.g. Saturday morning" className={field} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={label}>
            Message <span className="font-normal text-midnight/60">(optional)</span>
          </label>
          <textarea id="message" name="message" rows={4} className={field} />
        </div>
      </div>
      <button type="submit" className={buttonClass("primary", "mt-8 w-full sm:w-auto")}>
        Book an appointment
      </button>
    </form>
  );
}
