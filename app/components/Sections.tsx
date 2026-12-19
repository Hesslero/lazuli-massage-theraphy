import Image from "next/image";
import spaTowel from "../../public/images/spa-towel-candles.jpg";
import portrait from "../../public/images/maria-elena-burgett.jpg";
import {
  BOOKING_HREF,
  contact,
  enhancements,
  faqs,
  packages,
  services,
  therapist,
  visitSteps,
} from "../content";
import { ContactForm } from "./ContactForm";
import { Icon } from "./Icons";
import { priceFrom, Rates } from "./Rates";
import { ServicesCarousel } from "./ServicesCarousel";
import { waves, wavePath } from "./waves";

/* ───────── Hero (text only, over rolling wave lines) ───────── */
export function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="eyebrow" data-anim="hero">
            {therapist.name}, {therapist.title} · Orlando, FL
          </span>
          <h1 data-anim="hero">
            Relief from chronic tension, or simply time to <em>unwind</em>.
          </h1>
          <p className="hero-lead" data-anim="hero">
            Welcome, I am glad you&apos;re here. I am trained in a variety of therapeutic modalities and
            tailor every session to your specific needs.
          </p>
          <div className="hero-actions" data-anim="hero">
            <a className="btn btn-primary" href={BOOKING_HREF} data-magnetic>
              Book an appointment{" "}
              <span aria-hidden className="btn-arrow">
                →
              </span>
            </a>
            <a className="btn btn-ghost" href="#services">
              Services &amp; rates
            </a>
          </div>
        </div>
      </div>

      <svg className="hero-flow" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden>
        {waves.map((w, i) => (
          <path key={i} d={wavePath(w, 0)} />
        ))}
      </svg>

      <div className="container">
        <nav className="service-bar" aria-label="Popular services">
          {services.filter((s) => s.featured).map((s) => (
            <a key={s.id} href={`#${s.id}`} data-anim="bar">
              <span className="service-bar-icon">
                <Icon name={s.icon} />
              </span>
              <span>
                <strong>{s.short}</strong>
                <small>{priceFrom(s)}</small>
              </span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}

/* ───────── Ribbon: an endless line of calm words ───────── */
const ribbonWords = ["Pause", "Breathe", "Unwind", "Warmth", "Calm", "Care", "Let go", "Feel at ease"];

export function Ribbon() {
  const loop = [...ribbonWords, ...ribbonWords];
  return (
    <div className="ribbon" aria-hidden>
      <div className="ribbon-track">
        {[0, 1].map((half) => (
          <div className="ribbon-half" key={half}>
            {loop.map((w, i) => (
              <span key={i}>
                {w}
                <i>✦</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ───────── Services (Instagram-story style carousel) ───────── */
export function Services() {
  return (
    <section className="section services" id="services">
      {services.map((s) => (
        <span key={s.id} id={s.id} className="service-anchor" aria-hidden />
      ))}
      <div className="container">
        <div className="section-head" data-anim="up">
          <span className="eyebrow">Services &amp; rates</span>
          <h2 className="title">
            A session for what <em>you</em> need
          </h2>
          <p className="lead">
            From a relaxing Swedish massage to cupping, reflexology and prenatal care. Explore each
            service with its session lengths and prices.
          </p>
        </div>

        <ServicesCarousel />

        <div className="extras">
          <div className="extras-packages" data-anim="up">
            <h3>Packages</h3>
            <ul>
              {packages.map((p) => (
                <li key={p.name + p.detail}>
                  <div>
                    <strong>{p.name}</strong>
                    <small>{p.detail}</small>
                  </div>
                  <Rates rates={p.rates} />
                </li>
              ))}
            </ul>
          </div>
          <div className="extras-add" data-anim="up">
            <h3>Enhancements</h3>
            <p>
              Make your session more relaxing. Each one adds {enhancements.minutes} minutes for $
              {enhancements.price}.
            </p>
            <ul>
              {enhancements.items.map((item) => (
                <li key={item}>
                  <Icon name="check" size={20} /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── About Maria Elena (blush) ───────── */
export function About() {
  return (
    <section className="section about" id="about">
      <div className="container about-grid">
        <div className="about-photo" data-anim="clip">
          <Image
            src={portrait}
            alt={`${therapist.name}, licensed massage therapist`}
            fill
            placeholder="blur"
            sizes="(min-width: 960px) 420px, 90vw"
          />
        </div>
        <div data-anim="up">
          <span className="eyebrow">About me</span>
          <h2 className="title">
            My name is <em>Maria Elena</em>
          </h2>
          <div className="about-text">
            <p>
              Before finding my calling in massage therapy, I spent years in corporate roles, caught in
              the daily grind: constantly stressed and exhausted. Over time, that took a heavy toll on my
              health and my relationships.
            </p>
            <p>
              Everything changed after I booked my very first massage. The relief was immediate. With the
              encouragement of my own massage therapist, I took a leap of faith, left the business world
              and discovered my true purpose.
            </p>
            <p>
              I share my story because I genuinely understand what my clients are going through. I feel
              deeply blessed that God led me to this work.
            </p>
            <p>
              My mission is to educate my clients on the benefits of massage therapy and support you in
              your healing process.
            </p>
          </div>
          <ul className="about-facts">
            <li>Graduate of the Florida College of Natural Health, Maitland, FL</li>
            <li>Member of the American Massage Therapy Association (AMTA)</li>
            <li>Bilingual in English and Spanish</li>
            <li>License {therapist.license}</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ───────── How it works (soft lapis mist) ───────── */
export function Visit() {
  return (
    <section className="section visit" id="visit">
      <div className="container visit-grid">
        <div className="visit-media-wrap">
          <div className="visit-media" data-anim="clip">
            <Image
              src={spaTowel}
              alt="A rolled white towel, a reed diffuser and lit candles in soft light"
              fill
              placeholder="blur"
              sizes="(min-width: 900px) 40vw, 100vw"
            />
          </div>
          <p className="visit-note" data-parallax="8">
            <em>Made for you.</em> Every session is tailored to your specific needs.
          </p>
        </div>
        <div>
          <div data-anim="up">
            <span className="eyebrow">How it works</span>
            <h2 className="title">
              From your note to your <em>massage</em>
            </h2>
            <p className="lead">
              Booking is simple, and all your questions are answered before you arrive.
            </p>
          </div>
          <ol className="visit-steps">
            <span className="visit-thread" aria-hidden />
            {visitSteps.map((step, i) => (
              <li key={step.title} data-anim="step">
                <span className="visit-num" data-anim="num">
                  {i + 1}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ───────── FAQ (light ivory) ───────── */
export function FAQ() {
  return (
    <section className="section faq" id="faq">
      <div className="container faq-grid">
        <div className="faq-intro" data-anim="up">
          <span className="eyebrow">Questions</span>
          <h2 className="title">
            Good to know <em>before</em> you book
          </h2>
          <p className="lead">
            Can&apos;t find your answer? Send me a note or call me, I am happy to help.
          </p>
          <a className="btn btn-primary" href={BOOKING_HREF} data-magnetic>
            Ask a question
          </a>
        </div>
        <div className="faq-list" data-anim="up">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>
                {f.q}
                <span className="faq-toggle" aria-hidden />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Booking (dark) ───────── */
export function Booking() {
  const whatsappHref = contact.whatsapp
    ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
        "Hello, I would like to check availability for a massage appointment.",
      )}`
    : null;

  return (
    <section className="section booking" id="book">
      <div className="container">
        <div className="booking-shell">
          <div className="booking-grid">
            <div className="booking-intro" data-anim="up">
              <span className="eyebrow eyebrow-light">Book</span>
              <h2 className="title">
                Schedule your <em>session</em>
              </h2>
              <p className="lead">
                Send me a note and I will reach out by phone to confirm your appointment details.
              </p>
              <ul className="next-steps">
                <li data-anim="check">
                  <Icon name="check" size={20} /> Tell me which service you would like
                </li>
                <li data-anim="check">
                  <Icon name="check" size={20} /> I call you to confirm day and time
                </li>
                <li data-anim="check">
                  <Icon name="check" size={20} /> Your questions are answered before you arrive
                </li>
              </ul>
              {(contact.phone || contact.email || contact.address || contact.hours) && (
                <dl className="booking-details">
                  {contact.phone && (
                    <div>
                      <dt>Phone</dt>
                      <dd>
                        <a href={contact.phoneHref}>{contact.phone}</a>
                      </dd>
                    </div>
                  )}
                  {contact.email && (
                    <div>
                      <dt>Email</dt>
                      <dd>
                        <a href={`mailto:${contact.email}`}>{contact.email}</a>
                      </dd>
                    </div>
                  )}
                  {contact.address && (
                    <div>
                      <dt>Address</dt>
                      <dd>
                        <a href={contact.mapHref} target="_blank" rel="noopener noreferrer">
                          {contact.address}
                        </a>
                      </dd>
                    </div>
                  )}
                  {contact.hours && (
                    <div>
                      <dt>Hours</dt>
                      <dd>{contact.hours}</dd>
                    </div>
                  )}
                </dl>
              )}
              {whatsappHref && (
                <a
                  className="btn btn-outline-light"
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Message us on WhatsApp
                </a>
              )}
            </div>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
