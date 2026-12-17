import Image from "next/image";
import type { CSSProperties } from "react";
import backMassage from "../../public/images/back-massage.jpg";
import lapisStone from "../../public/images/lapis-lazuli-stone.jpg";
import lapisTexture from "../../public/images/lapis-lazuli-texture.jpg";
import spaTowel from "../../public/images/spa-towel-candles.jpg";
import { BOOKING_HREF, brand, contact, navLinks, services, steps } from "../content";
import { ContactForm } from "./ContactForm";
import { Icon } from "./Icons";

/** Stagger helper for CSS animation/transition delays. */
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-index" aria-hidden>
        <i />
        <small>Welcome</small>
      </div>

      <div className="hero-copy">
        <p className="kicker rise" style={delay(120)}>
          Massage therapy · Your space for well-being
        </p>
        <h1 className="rise" style={delay(235)}>
          Give yourself a moment to <em>reconnect.</em>
        </h1>
        <p className="hero-lead rise" style={delay(350)}>
          Enjoy a massage experience designed to help you step away from your
          routine and make time for your well-being.
        </p>
        <div className="hero-actions rise" style={delay(465)}>
          <a className="pill-link" href={BOOKING_HREF}>
            Book an appointment <span aria-hidden>↗</span>
          </a>
          <a className="text-link" href="#services">
            Explore services
          </a>
        </div>
      </div>

      <div className="hero-visual rise-visual">
        <div className="orbit orbit-one" aria-hidden />
        <div className="orbit orbit-two" aria-hidden />
        <Image
          src={backMassage}
          alt="A massage therapist's hands working gently on a client's upper back"
          priority
          placeholder="blur"
          sizes="(min-width: 650px) 40vw, 320px"
          className="hero-photo"
        />
        <Image src={lapisTexture} alt="" sizes="96px" className="hero-stone" />
        <p className="hero-caption">
          <span aria-hidden>✦</span>A pause, just for you
        </p>
      </div>

      <a className="scroll-cue" href="#lazuli">
        <span>Scroll to explore</span>
        <i aria-hidden>↓</i>
      </a>
    </section>
  );
}

const flecks = [
  { left: "8%", top: "12%", s: 12, path: "drift-1", t: 22 },
  { right: "8%", top: "15%", s: 9, path: "drift-2", t: 28 },
  { left: "12%", top: "48%", s: 10, path: "drift-3", t: 20 },
  { left: "15%", top: "80%", s: 14, path: "drift-1", t: 25 },
  { right: "6%", top: "48%", s: 8, path: "drift-3", t: 21 },
  { right: "14%", top: "78%", s: 11, path: "drift-2", t: 26 },
];

export function Manifesto() {
  return (
    <section className="manifesto" id="lazuli">
      {flecks.map(({ s, path, t, ...pos }, i) => (
        <span
          key={i}
          className="fleck"
          aria-hidden
          style={{ ...pos, ...({ "--s": `${s}px`, "--path": path, "--t": `${t}s` } as CSSProperties) }}
        />
      ))}

      <span className="kicker">The Lazuli way</span>

      <div className="manifesto-title" data-reveal>
        <p>A massage at Lazuli is</p>
        <h2 className="display">
          Not a rush.
          <br />
          Not a routine.
          <br />
          <em>Time for you.</em>
        </h2>
        <figure className="practice-image">
          <Image
            src={spaTowel}
            alt="A rolled white towel, a reed diffuser and lit candles in soft light"
            placeholder="blur"
            sizes="(min-width: 650px) 520px, 100vw"
          />
          <figcaption>A space to leave the noise behind.</figcaption>
        </figure>
      </div>

      {/* PLACEHOLDER: refine with verified details about the business. */}
      <div className="manifesto-copy" data-reveal style={delay(150)}>
        <p>
          Every session is time devoted entirely to you: a serene setting,
          attentive care, and room to leave the everyday behind for a while.
        </p>
        <p>
          We welcome you without hurry and listen to your preferences, so the
          experience feels like your own from the moment you arrive.
        </p>
        <aside>
          Deep blue for calm, warm gold for care: the colors of the stone that
          gives us our name.
        </aside>
      </div>
    </section>
  );
}

export function Visit() {
  return (
    <section className="path-section" id="visit" data-path>
      <div className="path-heading" data-reveal>
        <div>
          <span className="kicker">The visit</span>
          <h2 className="display">
            Four simple steps.
            <br />
            One calm visit.
          </h2>
        </div>
        <p>Every visit follows your pace, never a formula.</p>
      </div>

      <div className="path-layout">
        <div className="path-line" aria-hidden>
          <span className="path-progress" />
        </div>
        {steps.map((step, i) => (
          <article key={step.title} className="path-step" data-reveal style={delay(i * 180)}>
            <div className="step-icon">
              <Icon name={step.icon} />
            </div>
            <div>
              <p className="step-count">Step 0{i + 1}</p>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="services" id="services">
      <div className="services-sticky">
        <span className="kicker">Services</span>
        <h2>
          Choose your
          <br />
          <em>massage.</em>
        </h2>
        <p>
          Each session is adapted to your preferences. Ask us about any of them
          and we will help you choose.
        </p>
      </div>

      <div>
        {services.map((s, i) => (
          <article key={s.name} className="service-panel" data-reveal style={delay(i * 130)}>
            <span>0{i + 1}</span>
            <h3>{s.name}</h3>
            <p>{s.description}</p>
            {(s.duration || s.price) && (
              <p className="service-meta">
                {s.duration && <span>{s.duration}</span>}
                {s.price && <strong>{s.price}</strong>}
              </p>
            )}
            <a href={BOOKING_HREF}>
              Ask about it <span className="sr-only">: {s.name}</span>
              <span aria-hidden>↗</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Stone() {
  return (
    <section className="stone" id="stone">
      <figure className="stone-arch" data-reveal>
        <Image
          src={lapisStone}
          alt="A raw piece of lapis lazuli, deep blue with golden veins of pyrite"
          placeholder="blur"
          sizes="(min-width: 650px) 38vw, 100vw"
        />
        <figcaption>Lapis lazuli · deep blue, golden pyrite</figcaption>
      </figure>

      <div className="stone-copy" data-reveal style={delay(150)}>
        <span className="kicker">The stone behind our name</span>
        <h2 className="display">
          Deep blue,
          <br />
          <em>touched with gold.</em>
        </h2>
        <p className="stone-intro">
          Lapis lazuli has been treasured for thousands of years: a calm, deep
          blue scattered with flecks of golden pyrite.
        </p>
        <div className="stone-columns">
          <p>
            It was carved into jewelry and ground into ultramarine, a pigment
            painters once prized as highly as gold.
          </p>
          <p>
            Its quiet blue and warm glints of gold inspire everything about our
            space: calm, unhurried, and made with care.
          </p>
        </div>
        <div className="chips">
          <span>Deep lapis blue</span>
          <span>Golden pyrite</span>
          <span>Treasured for millennia</span>
        </div>
      </div>
    </section>
  );
}

export function Booking() {
  const whatsappHref = contact.whatsapp
    ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
        "Hello, I would like to check availability for a massage appointment.",
      )}`
    : null;

  return (
    <section className="booking" id="book">
      <div className="booking-intro" data-reveal>
        <span className="kicker">Book</span>
        <h2>
          A pause,
          <br />
          whenever you
          <br />
          need it.
        </h2>
        <p>
          Leave your details and we will get in touch to find a day and time
          that works for you.
        </p>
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
        {whatsappHref && (
          <a className="text-link" href={whatsappHref} target="_blank" rel="noopener noreferrer">
            Message us on WhatsApp ↗
          </a>
        )}
      </div>

      <ContactForm />
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="contact" aria-labelledby="cta-title">
      <Image src={lapisTexture} alt="" fill sizes="100vw" className="contact-bg" />
      <div className="contact-symbol" aria-hidden>
        ✦
      </div>
      <span className="kicker" data-reveal>
        Your moment starts here
      </span>
      <h2 id="cta-title" className="display" data-reveal style={delay(100)}>
        Ready for a pause?
        <br />
        <em>Book your massage.</em>
      </h2>
      <div data-reveal style={delay(200)}>
        <a className="pill-link light" href={BOOKING_HREF}>
          Book an appointment <span aria-hidden>↗</span>
        </a>
      </div>
      <div className="contact-meta">
        <span>{brand.name}</span>
        {contact.phone && <span>{contact.phone}</span>}
        {contact.email && <span>{contact.email}</span>}
        {contact.address && <span>{contact.address}</span>}
        <span>{brand.closingLine}</span>
      </div>
    </section>
  );
}

async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <strong>{brand.name}</strong>
        <span>{brand.closingLine}</span>
      </div>
      <nav aria-label="Footer">
        {navLinks.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
        {contact.instagram && <a href={contact.instagram}>Instagram</a>}
      </nav>
      <p>
        © <CopyrightYear /> {brand.name}. All rights reserved.
        <br />
        Photos via <a href="https://unsplash.com">Unsplash</a>. Lapis lazuli:
        Parent Géry (<a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a>)
        and Hannes Grobe (<a href="https://creativecommons.org/licenses/by-sa/2.5">CC BY-SA 2.5</a>),
        via Wikimedia Commons.
      </p>
    </footer>
  );
}
