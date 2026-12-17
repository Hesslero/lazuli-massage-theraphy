import Image from "next/image";
import type { CSSProperties } from "react";
import backMassage from "../../public/images/back-massage.jpg";
import lapisStone from "../../public/images/lapis-lazuli-stone.jpg";
import lapisTexture from "../../public/images/lapis-lazuli-texture.jpg";
import spaTowel from "../../public/images/spa-towel-candles.jpg";
import { BOOKING_HREF, contact, faqs, services, visitSteps } from "../content";
import { ContactForm } from "./ContactForm";
import { Icon } from "./Icons";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/* ───────── Hero (dark, full-bleed photo) ───────── */
export function Hero() {
  return (
    <section className="hero">
      <Image
        src={backMassage}
        alt=""
        fill
        priority
        placeholder="blur"
        sizes="100vw"
        className="hero-bg"
      />
      <div className="container hero-inner">
        <span className="eyebrow eyebrow-light fade-in">Lazuli Massage Therapy</span>
        <h1 className="fade-in" style={delay(100)}>
          Massage therapy to help you <em>pause</em>, unwind and feel at ease.
        </h1>
        <p className="hero-lead fade-in" style={delay(200)}>
          Relaxing Swedish, deep tissue, hot stone and aromatherapy massages,
          each one adapted to the pressure and pace you prefer.
        </p>
        <div className="hero-actions fade-in" style={delay(300)}>
          <a className="btn btn-gold" href={BOOKING_HREF}>
            Book an appointment
          </a>
          <a className="btn btn-outline-light" href="#services">
            View our massages
          </a>
        </div>
      </div>

      <div className="container">
        <nav className="service-bar fade-in" style={delay(420)} aria-label="Our massages">
          {services.map((s) => (
            <a key={s.id} href={`#${s.id}`}>
              <span className="service-bar-icon">
                <Icon name={s.icon} />
              </span>
              <span>
                <strong>{s.short}</strong>
                <small>{s.pressure} pressure</small>
              </span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}

/* ───────── Services (light) ───────── */
export function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="eyebrow">Our massages</span>
          <h2 className="title">Four ways to make time for yourself</h2>
          <p className="lead">
            Every session is adapted to you. Read about each massage below, or
            tell us what you are looking for and we will help you choose.
          </p>
        </div>

        <div className="service-list">
          {services.map((s, i) => (
            <article key={s.id} id={s.id} className="service-card" data-reveal style={delay((i % 2) * 120)}>
              <div className="service-photo">
                <Image src={s.image} alt={s.alt} fill placeholder="blur" sizes="(min-width: 900px) 24vw, 100vw" />
              </div>
              <div className="service-info">
                <span className="service-icon">
                  <Icon name={s.icon} />
                </span>
                <h3>{s.name}</h3>
                <p>{s.description}</p>
                <dl className="service-facts">
                  <div>
                    <dt>Pressure</dt>
                    <dd>{s.pressure}</dd>
                  </div>
                  <div>
                    <dt>Good for</dt>
                    <dd>{s.goodFor}</dd>
                  </div>
                  {s.duration && (
                    <div>
                      <dt>Duration</dt>
                      <dd>{s.duration}</dd>
                    </div>
                  )}
                  {s.price && (
                    <div>
                      <dt>Price</dt>
                      <dd>{s.price}</dd>
                    </div>
                  )}
                </dl>
                <a className="link-arrow" href={BOOKING_HREF} data-service={s.id}>
                  Book this massage <span aria-hidden>→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Your visit (dark) ───────── */
export function Visit() {
  return (
    <section className="section visit" id="visit">
      <div className="container visit-grid">
        <div className="visit-media" data-reveal>
          <Image
            src={spaTowel}
            alt="A rolled white towel, a reed diffuser and lit candles in soft light"
            fill
            placeholder="blur"
            sizes="(min-width: 900px) 40vw, 100vw"
          />
        </div>
        <div>
          <div data-reveal>
            <span className="eyebrow eyebrow-light">Your visit</span>
            <h2 className="title">What to expect, step by step</h2>
            <p className="lead">
              Whether it is your first massage or your fiftieth, here is how a
              visit to Lazuli works.
            </p>
          </div>
          <ol className="visit-steps">
            {visitSteps.map((step, i) => (
              <li key={step.title} data-reveal style={delay(i * 100)}>
                <span className="visit-num">{i + 1}</span>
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

/* ───────── The stone (light) ───────── */
export function Stone() {
  return (
    <section className="section stone" id="stone">
      <div className="container stone-grid">
        <div data-reveal>
          <span className="eyebrow">The stone behind our name</span>
          <h2 className="title">Deep blue, touched with gold</h2>
          <p className="lead">
            Lapis lazuli is a deep blue stone flecked with golden pyrite. It has
            been treasured for thousands of years, carved into jewelry and
            ground into ultramarine, a pigment painters once prized as highly
            as gold.
          </p>
          <p className="lead">
            We chose its name because its quiet blue and warm glints of gold
            reflect what we want every visit to feel like: calm, unhurried and
            made with care.
          </p>
          <div className="facts">
            <div>
              <strong>6,000+</strong>
              <span>years of history</span>
            </div>
            <div>
              <strong>Pyrite</strong>
              <span>its golden flecks</span>
            </div>
            <div>
              <strong>Ultramarine</strong>
              <span>the pigment made from it</span>
            </div>
          </div>
        </div>
        <div className="stone-media" data-reveal style={delay(120)}>
          <Image
            src={lapisStone}
            alt="A raw piece of lapis lazuli, deep blue with golden veins of pyrite"
            fill
            placeholder="blur"
            sizes="(min-width: 900px) 45vw, 100vw"
          />
          <Image src={lapisTexture} alt="" sizes="140px" className="stone-badge" />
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
        <div className="faq-intro" data-reveal>
          <span className="eyebrow">Questions</span>
          <h2 className="title">Good to know before your massage</h2>
          <p className="lead">
            Can&apos;t find your answer? Write to us in the booking form and we
            will get back to you.
          </p>
          <a className="btn btn-primary" href={BOOKING_HREF}>
            Ask a question
          </a>
        </div>
        <div className="faq-list" data-reveal style={delay(120)}>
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
      <Image src={lapisTexture} alt="" fill sizes="100vw" className="booking-bg" />
      <div className="container booking-grid">
        <div className="booking-intro" data-reveal>
          <span className="eyebrow eyebrow-light">Book</span>
          <h2 className="title">Request your appointment</h2>
          <p className="lead">
            Tell us which massage you would like and when suits you. We will get
            back to you to confirm.
          </p>
          <ul className="next-steps">
            <li>
              <Icon name="check" size={20} /> Send your request in under a minute
            </li>
            <li>
              <Icon name="check" size={20} /> We contact you to confirm day and time
            </li>
            <li>
              <Icon name="check" size={20} /> Your appointment is booked once confirmed
            </li>
          </ul>
          {(contact.phone || contact.email || contact.address || contact.hours) && (
            <dl className="booking-details">
              {contact.phone && (
                <div>
                  <dt>Phone</dt>
                  <dd>
                    <a href={`tel:${contact.phone}`}>{contact.phone}</a>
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
                  <dd>{contact.address}</dd>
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
            <a className="btn btn-outline-light" href={whatsappHref} target="_blank" rel="noopener noreferrer">
              Message us on WhatsApp
            </a>
          )}
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
