import Image from "next/image";
import logo from "../../public/images/logo-transparent.png";
import amtaLogo from "../../public/images/amta-logo.png";
import portrait from "../../public/images/maria-elena-burgett.jpg";
import { aboutCredentials, bookingLink, contact, enhancements, packages, services, social, therapist } from "../content";
import { type Lang, ui } from "../i18n";
import { ContactForm } from "./ContactForm";
import { Icon } from "./Icons";
import { JoinWaitlist } from "./JoinWaitlist";
import { Rates } from "./Rates";
import { ServicesCarousel } from "./ServicesCarousel";
import { waves, wavePath } from "./waves";

type Props = { lang: Lang };

/* ───────── Hero (text only, over rolling wave lines) ───────── */
export function Hero({ lang }: Props) {
  const t = ui[lang].hero;
  return (
    <section className="hero">
      <div className="container">
        {/* nameplate: label, the Lazuli logo large and free, the headline */}
        <div className="hero-head">
          <span className="eyebrow" data-anim="hero">
            {t.eyebrow}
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
            {t.title[0]}
            <em>{t.title[1]}</em>
            {t.title[2]}
          </h1>
        </div>

        {/* under one fine rule, centred: the actions, then AMTA */}
        <div className="hero-row">
          <div className="hero-actions" data-anim="hero">
            <a className="btn btn-primary" {...bookingLink} data-magnetic>
              {t.book}{" "}
              <span aria-hidden className="btn-arrow">
                →
              </span>
            </a>
            <JoinWaitlist className="btn btn-gold" label={ui[lang].soon.claim} />
            <a className="btn btn-ghost" href="#services">
              {t.services}
            </a>
          </div>
          <p className="hero-member" data-anim="bar">
            <span>{t.member}</span>
            <Image src={amtaLogo} alt={t.amtaAlt} sizes="170px" quality={90} />
          </p>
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

/* ───────── Services (Instagram-story style carousel) ───────── */
export function Services({ lang }: Props) {
  const t = ui[lang];
  return (
    <section className="section services" id="services">
      {services.map((s) => (
        <span key={s.id} id={s.id} className="service-anchor" aria-hidden />
      ))}
      <div className="container">
        <div className="section-head" data-anim="up">
          <span className="eyebrow">{t.services.eyebrow}</span>
          <h2 className="title">
            {t.services.title[0]}
            <em>{t.services.title[1]}</em>
            {t.services.title[2]}
          </h2>
        </div>

        <ServicesCarousel lang={lang} />

        <div className="extras">
          <div className="extras-packages" data-anim="up">
            <h3>{t.packages.title}</h3>
            <p className="packages-intro">
              <span>{t.packages.intro}</span>
              {t.packages.note}
            </p>
            <ul>
              {packages.map((p) => (
                <li key={p.name.en + p.detail.en}>
                  <div>
                    <strong>{p.name[lang]}</strong>
                    <small>{p.detail[lang]}</small>
                  </div>
                  <Rates rates={p.rates} lang={lang} />
                </li>
              ))}
            </ul>
          </div>
          <div className="extras-add" data-anim="up">
            <h3>{t.enh.title}</h3>
            <p>{t.enh.intro(enhancements.minutes, enhancements.price)}</p>
            <div className="enh-wrap">
              <ul className="enh-list">
                {enhancements.items.map((item) => (
                  <li key={item.name.en}>
                    {item.description ? (
                      <details name="enhancement">
                        <summary>
                          <Icon name="check" size={20} />
                          <span>{item.name[lang]}</span>
                          <span className="enh-toggle" aria-hidden />
                        </summary>
                        <p>{item.description[lang]}</p>
                      </details>
                    ) : (
                      <div className="enh-plain">
                        <Icon name="check" size={20} />
                        <span>{item.name[lang]}</span>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
              <p className="enh-hint" aria-hidden>
                {t.enh.hint[0]}
                <span className="enh-hint-plus">+</span>
                {t.enh.hint[1]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── About Maria Elena: portrait, her words, her path ───────── */
export function About({ lang }: Props) {
  const t = ui[lang].about;
  return (
    <section className="section about" id="about">
      <div className="container about-grid">
        <figure className="about-portrait" data-anim="clip">
          <div className="about-photo">
            <Image
              src={portrait}
              alt={t.portraitAlt}
              fill
              placeholder="blur"
              quality={90}
              sizes="(min-width: 960px) 440px, 86vw"
            />
          </div>
          <figcaption>
            <strong>{therapist.name}</strong>
            {t.caption} &middot; {therapist.license}
          </figcaption>
        </figure>

        <div className="about-letter" data-anim="up">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2 className="about-quote">
            &ldquo;{t.quote[0]}
            <em>{t.quote[1]}</em>
            {t.quote[2]}&rdquo;
          </h2>
          <div className="about-story">
            {t.story.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <p className="about-faith">{t.faith}</p>
          </div>
          <p className="about-sign">Maria Elena</p>
        </div>
      </div>

      <ul className="container about-creds" data-anim="up">
        {aboutCredentials.map((c) => (
          <li key={c.label.en}>
            <small>{c.label[lang]}</small>
            {c.text[lang]}
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ───────── Book: online booking, contact details and the questions form ───────── */
export function Booking({ lang }: Props) {
  const t = ui[lang].booking;
  const whatsappHref = contact.whatsapp
    ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(t.whatsappText)}`
    : null;

  return (
    <section className="section booking" id="book">
      <div className="container">
        <div className="booking-shell">
          <div className="booking-grid">
            <div className="booking-intro" data-anim="up">
              <span className="eyebrow eyebrow-light">{t.eyebrow}</span>
              <h2 className="title">
                {t.title[0]}
                <em>{t.title[1]}</em>
              </h2>
              <p className="lead">
                {t.lead}
                {contact.phone && (
                  <>
                    {" "}
                    {t.alsoCall} <a href={contact.phoneHref}>{contact.phone}</a>.
                  </>
                )}{" "}
                {t.question}
              </p>
              <div className="booking-actions">
                <a className="btn btn-gold" {...bookingLink} data-magnetic>
                  {t.button}{" "}
                  <span aria-hidden className="btn-arrow">
                    →
                  </span>
                </a>
                <JoinWaitlist className="btn btn-outline-light" label={ui[lang].soon.claim} />
              </div>
              <ul className="next-steps">
                {t.steps.map((step) => (
                  <li data-anim="check" key={step}>
                    <Icon name="check" size={20} /> {step}
                  </li>
                ))}
              </ul>
              {(contact.phone || contact.email || contact.address || contact.hours) && (
                <dl className="booking-details">
                  {contact.phone && (
                    <div>
                      <dt>{t.phone}</dt>
                      <dd>
                        <a href={contact.phoneHref}>{contact.phone}</a>
                      </dd>
                    </div>
                  )}
                  {contact.email && (
                    <div>
                      <dt>{t.email}</dt>
                      <dd>
                        <a href={`mailto:${contact.email}`}>{contact.email}</a>
                      </dd>
                    </div>
                  )}
                  {contact.address && (
                    <div>
                      <dt>{t.address}</dt>
                      <dd>
                        <a href={contact.mapHref} target="_blank" rel="noopener noreferrer">
                          {contact.address}
                        </a>
                      </dd>
                    </div>
                  )}
                  {contact.hours && (
                    <div>
                      <dt>{t.hours}</dt>
                      <dd>{contact.hours[lang]}</dd>
                    </div>
                  )}
                  {social.some((x) => x.href) && (
                    <div>
                      <dt>{t.follow}</dt>
                      <dd className="booking-social">
                        {social.map(
                          (x) =>
                            x.href && (
                              <a key={x.name} href={x.href} target="_blank" rel="noopener noreferrer">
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
                <a className="btn btn-outline-light" href={whatsappHref} target="_blank" rel="noopener noreferrer">
                  {t.whatsapp}
                </a>
              )}
            </div>
            <ContactForm lang={lang} />
          </div>
        </div>
      </div>
    </section>
  );
}
