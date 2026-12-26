import Image from "next/image";
import logo from "../../public/images/logo-transparent.png";
import amtaLogo from "../../public/images/amta-logo.png";
import spaTowel from "../../public/images/spa-towel-candles.jpg";
import portrait from "../../public/images/maria-elena-burgett.jpg";
import {
  aboutCredentials,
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
import { Rates } from "./Rates";
import { ServicesCarousel } from "./ServicesCarousel";
import { waves, wavePath } from "./waves";

/* ───────── Hero (text only, over rolling wave lines) ───────── */
export function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="eyebrow" data-anim="hero">
            Orlando, FL · By appointment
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
          <p className="hero-member" data-anim="bar">
            <span>Member of</span>
            <Image src={amtaLogo} alt="American Massage Therapy Association (AMTA)" sizes="220px" />
          </p>
        </div>

        {/* the logo as a seal, circled by a slowly turning line of text */}
        <div className="hero-seal" data-anim="hero">
          <svg className="hero-ring" viewBox="0 0 400 400" aria-hidden>
            <defs>
              <path id="hero-ring-path" d="M200,200 m-176,0 a176,176 0 1,1 352,0 a176,176 0 1,1 -352,0" />
            </defs>
            <text>
              <textPath href="#hero-ring-path" textLength="1100" lengthAdjust="spacing">
                {therapist.name}, {therapist.title} ✦ Licensed massage therapist ✦ Orlando, Florida ✦
              </textPath>
            </text>
          </svg>
          <div className="hero-disc">
            <Image
              className="hero-logo"
              src={logo}
              alt="Lazuli Massage Therapy"
              sizes="(min-width: 960px) 300px, 190px"
              quality={90}
              preload
            />
          </div>
        </div>
      </div>

      <svg className="hero-flow" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden>
        {waves.map((w, i) => (
          <path key={i} d={wavePath(w, 0)} />
        ))}
      </svg>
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

/* ───────── About Maria Elena: portrait, her words, her path ───────── */
export function About() {
  return (
    <section className="section about" id="about">
      <div className="container about-grid">
        <figure className="about-portrait" data-anim="clip">
          <div className="about-photo">
            <Image
              src={portrait}
              alt={`${therapist.name}, licensed massage therapist`}
              fill
              placeholder="blur"
              quality={90}
              sizes="(min-width: 960px) 440px, 86vw"
            />
          </div>
          <figcaption>
            <strong>{therapist.name}</strong>
            Licensed massage therapist &middot; {therapist.license}
          </figcaption>
        </figure>

        <div className="about-letter" data-anim="up">
          <span className="eyebrow">About me</span>
          <h2 className="about-quote">
            &ldquo;I know firsthand how deeply stress affects the body, and how{" "}
            <em>transformative proper care</em> can be.&rdquo;
          </h2>
          <div className="about-story">
            <p>
              Years in corporate roles left me constantly stressed and exhausted. My first massage
              brought immediate relief, and it sparked a curiosity I couldn&rsquo;t ignore. Encouraged by
              my own massage therapist, I left the business world and graduated from the Florida College
              of Natural Health.
            </p>
            <p>
              Whether you are dealing with everyday tension, chronic aches, or recovering from an injury,
              I genuinely understand what you are going through. Today I offer a welcoming space where
              you can completely unwind, relax, and leave feeling restored.
            </p>
            <p className="about-faith">I feel deeply blessed that God led me to this work.</p>
          </div>
          <p className="about-sign">Maria Elena</p>
        </div>
      </div>

      <ul className="container about-creds" data-anim="up">
        {aboutCredentials.map((c) => (
          <li key={c.label}>
            <small>{c.label}</small>
            {c.text}
          </li>
        ))}
      </ul>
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
