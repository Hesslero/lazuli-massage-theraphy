import Image from "next/image";
import backMassage from "../../public/images/back-massage.jpg";
import stoneCutout from "../../public/images/lapis-lazuli-stone-cutout.webp";
import spaTowel from "../../public/images/spa-towel-candles.jpg";
import valueCare from "../../public/images/value-care.jpg";
import { BOOKING_HREF, contact, faqs, services, visitSteps } from "../content";
import { ContactForm } from "./ContactForm";
import { Icon } from "./Icons";

/** Soft, slowly morphing colour clouds behind a section. */
function Aura({ variant }: { variant: "hero" | "visit" | "booking" }) {
  return (
    <div className={`aura aura-${variant}`} aria-hidden>
      <span className="blob blob-a" />
      <span className="blob blob-b" />
      <span className="blob blob-c" data-follow={variant === "hero" ? "" : undefined} />
    </div>
  );
}

/* ───────── Hero (light, arch photo, flowing lines) ───────── */
export function Hero() {
  return (
    <section className="hero">
      <Aura variant="hero" />
      <svg className="hero-flow" viewBox="0 0 1440 700" preserveAspectRatio="none" aria-hidden>
        <path data-draw d="M-40 520 C 220 380, 420 660, 720 520 S 1180 300, 1480 430" />
        <path data-draw d="M-40 575 C 250 450, 470 700, 770 570 S 1210 360, 1480 480" />
        <path data-draw d="M-40 630 C 280 520, 520 740, 820 620 S 1240 420, 1480 530" />
      </svg>

      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow" data-anim="hero">
            Lazuli Massage Therapy
          </span>
          <h1 data-anim="hero">
            Massage therapy to help you <em>pause</em>, unwind and feel at ease.
          </h1>
          <p className="hero-lead" data-anim="hero">
            Relaxing Swedish, deep tissue, hot stone and aromatherapy massages, each one adapted to the
            pressure and pace you prefer.
          </p>
          <div className="hero-actions" data-anim="hero">
            <a className="btn btn-primary" href={BOOKING_HREF} data-magnetic>
              Book an appointment{" "}
              <span aria-hidden className="btn-arrow">
                →
              </span>
            </a>
            <a className="btn btn-ghost" href="#services">
              View our massages
            </a>
          </div>
        </div>

        <div className="hero-art" data-anim="hero">
          <div className="hero-arch" data-parallax="-5">
            <Image
              src={backMassage}
              alt="A therapist's hands massaging a client's back in a calm, softly lit room"
              fill
              priority
              placeholder="blur"
              sizes="(min-width: 960px) 34vw, 80vw"
              className="hero-photo"
            />
          </div>
          <div className="hero-orb" data-parallax="9">
            <Image src={valueCare} alt="" fill sizes="180px" placeholder="blur" />
          </div>
          <div className="hero-stone" data-parallax="16">
            <div className="float">
              <Image src={stoneCutout} alt="" sizes="140px" />
            </div>
          </div>
          <a className="hero-badge" href={BOOKING_HREF} aria-label="Book your moment">
            <svg viewBox="0 0 120 120" aria-hidden>
              <defs>
                <path id="badge-ring" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
              </defs>
              <text>
                <textPath href="#badge-ring" textLength="274" lengthAdjust="spacing">Book your moment ✦ Lazuli ✦ Unwind ✦ </textPath>
              </text>
            </svg>
            <span aria-hidden>✦</span>
          </a>
        </div>
      </div>

      <div className="container">
        <nav className="service-bar" aria-label="Our massages">
          {services.map((s) => (
            <a key={s.id} href={`#${s.id}`} data-anim="bar">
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

/* ───────── Services (light, arch cards) ───────── */
export function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section-head" data-anim="up">
          <span className="eyebrow">Our massages</span>
          <h2 className="title">
            Four ways to make time for <em>yourself</em>
          </h2>
          <p className="lead">
            Every session is adapted to you. Read about each massage below, or tell us what you are looking
            for and we will help you choose.
          </p>
        </div>

        <div className="service-list">
          {services.map((s, i) => (
            <article
              key={s.id}
              id={s.id}
              className={`service-card${i % 2 ? " is-offset" : ""}`}
              data-anim="card"
            >
              <div className="service-photo">
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1100px) 22vw, (min-width: 640px) 45vw, 100vw"
                />
                <span className="service-icon" data-anim="icon">
                  <Icon name={s.icon} />
                </span>
              </div>
              <div className="service-info">
                <span className="service-num">0{i + 1}</span>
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

/* ───────── Your visit (soft lapis mist) ───────── */
export function Visit() {
  return (
    <section className="section visit" id="visit">
      <Aura variant="visit" />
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
            <em>Take your time.</em> Your session moves at your pace.
          </p>
        </div>
        <div>
          <div data-anim="up">
            <span className="eyebrow">Your visit</span>
            <h2 className="title">
              What to expect, <em>step by step</em>
            </h2>
            <p className="lead">
              Whether it is your first massage or your fiftieth, here is how a visit to Lazuli works.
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
            Good to know <em>before</em> your massage
          </h2>
          <p className="lead">
            Can&apos;t find your answer? Write to us in the booking form and we will get back to you.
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
          <Aura variant="booking" />
          <div className="booking-grid">
            <div className="booking-intro" data-anim="up">
              <span className="eyebrow eyebrow-light">Book</span>
              <h2 className="title">
                Request your <em>moment</em>
              </h2>
              <p className="lead">
                Tell us which massage you would like and when suits you. We will get back to you to confirm.
              </p>
              <ul className="next-steps">
                <li data-anim="check">
                  <Icon name="check" size={20} /> Send your request in under a minute
                </li>
                <li data-anim="check">
                  <Icon name="check" size={20} /> We contact you to confirm day and time
                </li>
                <li data-anim="check">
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
