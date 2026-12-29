"use client";

import { useRef, useState, type CSSProperties } from "react";
import { BOOKING_HREF, enhancements, needs, packages, priceNote, services, type Service } from "../content";
import { Candles } from "./Candles";
import { Icon } from "./Icons";

const DEFAULT_MINUTES = 60;

/**
 * "Find your massage": the visitor picks what they are looking for and how long
 * they have, sees one suggestion with its price, and books it. The button
 * leads to the Book section, where booking is by phone.
 */
export function FindMassage() {
  const [serviceId, setServiceId] = useState(needs[0].service);
  const [wanted, setWanted] = useState(DEFAULT_MINUTES);
  const resultRef = useRef<HTMLDivElement>(null);

  const choose = (id: string) => {
    setServiceId(id);
    // Stacked layout: the suggestion sits below the options, so bring it into view.
    if (window.matchMedia("(max-width: 960px)").matches) {
      requestAnimationFrame(() => resultRef.current?.scrollIntoView({ block: "start" }));
    }
  };

  return (
    <section className="section find" id="find">
      <Candles />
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

        {/* Every card shares one grid cell, so all are as tall as the tallest. */}
        <div className="find-cards" ref={resultRef} data-anim="up">
          {services.map((s) => (
            <SessionCard
              key={s.id}
              service={s}
              active={s.id === serviceId}
              wanted={wanted}
              onMinutes={setWanted}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function SessionCard({
  service,
  active,
  wanted,
  onMinutes,
}: {
  service: Service;
  active: boolean;
  wanted: number;
  onMinutes: (minutes: number) => void;
}) {
  const { rates } = service;
  // Keep the chosen length when the service offers it, else the closest one.
  const rate = rates.reduce<(typeof rates)[number] | undefined>(
    (best, r) =>
      !best || Math.abs(r.minutes - wanted) < Math.abs(best.minutes - wanted) ? r : best,
    undefined,
  );
  const deals = packages
    .filter((p) => p.services.includes(service.id))
    .map((p) => ({ ...p, price: p.rates.find((r) => r.minutes === rate?.minutes)?.price }))
    .filter((p) => p.price !== undefined);

  return (
    <article className={`find-card${active ? " is-active" : ""}`} aria-hidden={!active}>
      <div className="find-card-top">
        <div className="find-card-head">
          <h3>{service.name}</h3>
          <span className="find-card-icon">
            <Icon name={service.icon} size={26} />
          </span>
        </div>
        <p className="find-card-text">{service.description}</p>

        {rate && (
          <fieldset
            className="find-scale"
            style={
              {
                "--n": rates.length,
                "--fill": rates.length > 1 ? rates.indexOf(rate) / (rates.length - 1) : 0,
              } as CSSProperties
            }
          >
            <legend>{rates.length > 1 ? "How long would you like?" : "Session length"}</legend>
            <div className="find-scale-track">
              {rates.map((r) => (
                <label key={r.minutes}>
                  <input
                    type="radio"
                    name={`find-minutes-${service.id}`}
                    value={r.minutes}
                    checked={r.minutes === rate.minutes}
                    onChange={() => onMinutes(r.minutes)}
                  />
                  <i aria-hidden />
                  <span>{r.minutes} min</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}
      </div>

      <div className="find-stub">
        <i aria-hidden />
        <i aria-hidden />
        <p className="find-price" aria-live="polite" key={rate?.minutes}>
          {rate ? (
            <>
              <strong>${rate.price}</strong> {rate.minutes} min
            </>
          ) : (
            "Contact me for rates"
          )}
        </p>
        <a
          className="btn btn-gold"
          href={BOOKING_HREF}
          data-service={service.id}
          data-minutes={rate?.minutes}
        >
          Book this session{" "}
          <span aria-hidden className="btn-arrow">
            →
          </span>
        </a>
        {rate && (
          <ul className="find-extras">
            {deals.map((d) => (
              <li key={d.detail}>
                Package: {d.name}
                {d.detail.startsWith("with") && ` ${d.detail}`}, ${d.price}
              </li>
            ))}
            <li>
              Add an enhancement: {enhancements.minutes} more minutes for ${enhancements.price}
            </li>
            <li className="find-note">{priceNote}</li>
          </ul>
        )}
      </div>
    </article>
  );
}
