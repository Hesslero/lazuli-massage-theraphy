import Image from "next/image";
import logo from "../../public/images/logo-transparent.png";
import amtaLogo from "../../public/images/amta-logo.png";
import spaTowel from "../../public/images/spa-towel-candles.jpg";
import portrait from "../../public/images/maria-elena-burgett.jpg";
import {
  aboutCredentials,
  bookingLink,
  contact,
  enhancements,
  faqs,
  packages,
  services,
  social,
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
      <div className="container">
        {/* nameplate: label, the Lazuli logo large and free, the headline */}
        <div className="hero-head">
          <span className="eyebrow" data-anim="hero">
            Orlando, FL · By appointment
          </span>
          <div className="hero-brand" data-anim="hero">
            <Image
              className="hero-logo"
              src={logo}
              alt="Lazuli Massage Therapy"
              sizes="(min-width: 960px) 340px, 220px"
              quality={90}
              preload
            />
          </div>
          <h1 data-anim="hero">
            Relief from chronic tension, or simply time to <em>unwind</em>.
          </h1>
        </div>

        {/* under one fine rule, centred: the actions, then AMTA */}
        <div className="hero-row">
          <div className="hero-actions" data-anim="hero">
            <a className="btn btn-primary" {...bookingLink} data-magnetic>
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
            <Image
              src={amtaLogo}
              alt="American Massage Therapy Association (AMTA)"
              sizes="170px"
              quality={90}
            />
          </p>
        </div>
      </div>

      <svg
        className="hero-flow"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        aria-hidden
      >
        {waves.map((w, i) => (
          <path key={i} d={wavePath(w, 0)} />
        ))}
      </svg>
    </section>
  );
}

/* ───────── Ribbon: an endless line of calm words ───────── */
const ribbonWords = [
  "Pause",
  "Breathe",
  "Unwind",
  "Warmth",
  "Calm",
  "Care",
  "Let go",
  "Feel at ease",
];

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
                <i>
                  <Icon name="spark" size={18} />
                </i>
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
            <p className="packages-intro">
              <span>Book your sessions together and save.</span>
              Crossed-out prices show the cost of booking each session
              separately.
            </p>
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
              Make your session more relaxing. Each one adds{" "}
              {enhancements.minutes} minutes for ${enhancements.price}.
            </p>
            <div className="enh-wrap">
              <ul className="enh-list">
                {enhancements.items.map((item) => (
                  <li key={item.name}>
                    {item.description ? (
                      <details name="enhancement">
                        <summary>
                          <Icon name="check" size={20} />
                          <span>{item.name}</span>
                          <span className="enh-toggle" aria-hidden />
                        </summary>
                        <p>{item.description}</p>
                      </details>
                    ) : (
                      <div className="enh-plain">
                        <Icon name="check" size={20} />
                        <span>{item.name}</span>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
              <p className="enh-hint" aria-hidden>
                Tap <span className="enh-hint-plus">+</span> for more info
              </p>
            </div>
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
              Years in corporate roles left me constantly stressed and
              exhausted. My first massage brought immediate relief, and it
              sparked a curiosity I couldn&rsquo;t ignore. Encouraged by my own
              massage therapist, I left the business world and graduated from
              the Florida College of Natural Health.
            </p>
            <p>
              Whether you are dealing with everyday tension, chronic aches, or
              recovering from an injury, I genuinely understand what you are
              going through. Today I offer a welcoming space where you can
              completely unwind, relax, and leave feeling restored.
            </p>
            <p className="about-faith">
              I feel deeply blessed that God led me to this work.
            </p>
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
            <em>Made for you.</em> Every session is tailored to your specific
            needs.
          </p>
        </div>
        <div>
          <div data-anim="up">
            <span className="eyebrow">How it works</span>
            <h2 className="title">
              From your note to your <em>massage</em>
            </h2>
            <p className="lead">
              Booking is simple, and all your questions are answered before you
              arrive.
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
            Can&apos;t find your answer? Send me a note, text or call me, I am
            happy to help.
          </p>
          <a className="btn btn-primary" {...bookingLink} data-magnetic>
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
                Book <em>online</em>
              </h2>
              <p className="lead">
                Choose your massage, day and time in my online booking.
                {contact.phone && (
                  <>
                    {" "}
                    You can also text or call me at{" "}
                    <a href={contact.phoneHref}>{contact.phone}</a>.
                  </>
                )}{" "}
                Have a question first? Send it with the form and I will get back
                to you.
              </p>
              <a className="btn btn-gold" {...bookingLink} data-magnetic>
                Book online{" "}
                <span aria-hidden className="btn-arrow">
                  →
                </span>
              </a>
              <ul className="next-steps">
                <li data-anim="check">
                  <Icon name="check" size={20} /> Book online, or text or call
                  me, for your day and time
                </li>
                <li data-anim="check">
                  <Icon name="check" size={20} /> Use the form for any question
                  before you book
                </li>
                <li data-anim="check">
                  <Icon name="check" size={20} /> I answer by phone or email
                </li>
              </ul>
              {(contact.phone ||
                contact.email ||
                contact.address ||
                contact.hours) && (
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
                        <a
                          href={contact.mapHref}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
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
                  {social.some((x) => x.href) && (
                    <div>
                      <dt>Follow</dt>
                      <dd className="booking-social">
                        {social.map(
                          (x) =>
                            x.href && (
                              <a
                                key={x.name}
                                href={x.href}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <Icon name={x.icon} size={18} />
                                {x.name}
                              </a>
                            ),
                        )}
                      </dd>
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
