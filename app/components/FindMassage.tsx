"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { BOOKING_HREF, enhancements, needs, packages, services } from "../content";
import { Icon } from "./Icons";

const DEFAULT_MINUTES = 60;

/**
 * "Find your massage": the visitor picks what they are looking for and how long
 * they have, sees one suggestion with its price, and books it. The booking
 * button fills in the form (see data-service in ContactForm).
 */
export function FindMassage() {
  const [serviceId, setServiceId] = useState(needs[0].service);
  const [wanted, setWanted] = useState(DEFAULT_MINUTES);
  const resultRef = useRef<HTMLDivElement>(null);

  const service = services.find((s) => s.id === serviceId)!;
  // Keep the chosen length when the service offers it, else the closest one.
  const rate = service.rates.reduce<(typeof service.rates)[number] | undefined>(
    (best, r) =>
      !best || Math.abs(r.minutes - wanted) < Math.abs(best.minutes - wanted) ? r : best,
    undefined,
  );
  const deals = packages
    .filter((p) => p.service === service.id)
    .map((p) => ({ ...p, price: p.rates.find((r) => r.minutes === rate?.minutes)?.price }))
    .filter((p) => p.price !== undefined);

  const choose = (id: string) => {
    setServiceId(id);
    // Stacked layout: the suggestion sits below the options, so bring it into view.
    if (window.matchMedia("(max-width: 960px)").matches) {
      requestAnimationFrame(() => resultRef.current?.scrollIntoView({ block: "nearest" }));
    }
  };

  return (
    <section className="section find" id="find">
      <div className="container find-grid">
        <div data-anim="up">
          <span className="eyebrow">Find your massage</span>
          <h2 className="title">
            Not sure where to <em>start</em>?
          </h2>
          <p className="lead">
            Tell me what you are looking for and see which session fits, with its price.
          </p>

          <fieldset className="find-needs">
            <legend>I would like to…</legend>
            {needs.map((n) => (
              <label key={n.service}>
                <input
                  type="radio"
                  name="find-need"
                  value={n.service}
                  checked={n.service === serviceId}
                  onChange={() => choose(n.service)}
                />
                <span>
                  <Icon name={services.find((s) => s.id === n.service)!.icon} size={20} />
                  {n.label}
                </span>
              </label>
            ))}
          </fieldset>
        </div>

        <div className="find-result" ref={resultRef} data-anim="up">
          <div className="find-photo" key={`photo-${service.id}`}>
            <Image
              src={service.image}
              alt={service.alt}
              fill
              placeholder="blur"
              quality={90}
              sizes="(min-width: 960px) 560px, 92vw"
              style={{ objectPosition: service.focus }}
            />
          </div>

          <div className="find-body" key={service.id}>
            <p className="find-kicker">I suggest</p>
            <h3 aria-live="polite">{service.name}</h3>

            {rate ? (
              <>
                <fieldset className="find-times">
                  <legend>How long would you like?</legend>
                  {service.rates.map((r) => (
                    <label key={r.minutes}>
                      <input
                        type="radio"
                        name="find-minutes"
                        value={r.minutes}
                        checked={r.minutes === rate.minutes}
                        onChange={() => setWanted(r.minutes)}
                      />
                      <span>{r.minutes} min</span>
                    </label>
                  ))}
                </fieldset>
                <p className="find-price" aria-live="polite">
                  <strong>${rate.price}</strong> for {rate.minutes} minutes
                </p>
              </>
            ) : (
              <p className="find-price">Contact me for rates</p>
            )}

            <ul className="find-extras">
              {deals.map((d) => (
                <li key={d.detail}>
                  Package: {d.name}
                  {d.detail.startsWith("with") && ` ${d.detail}`}, ${d.price}
                </li>
              ))}
              {rate && (
                <li>
                  Add an enhancement: {enhancements.minutes} more minutes for ${enhancements.price}
                </li>
              )}
              {!rate && <li>I come to your home or workplace</li>}
            </ul>

            <a
              className="btn btn-primary btn-block"
              href={BOOKING_HREF}
              data-service={service.id}
              data-minutes={rate?.minutes}
            >
              Book this session{" "}
              <span aria-hidden className="btn-arrow">
                →
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
