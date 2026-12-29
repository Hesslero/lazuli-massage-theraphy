"use client";

import { useRef, useState, type CSSProperties } from "react";
import { bookingLink, enhancements, needs, packages, services, type Service } from "../content";
import { type Lang, ui } from "../i18n";
import { Candles } from "./Candles";
import { Icon } from "./Icons";

const DEFAULT_MINUTES = 60;

/**
 * "Find your massage": the visitor picks what they are looking for and how long
 * they have, sees one suggestion with its price, and books it online.
 */
export function FindMassage({ lang }: { lang: Lang }) {
  const t = ui[lang].find;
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
          <span className="eyebrow">{t.eyebrow}</span>
          <h2 className="title">
            {t.title[0]}
            <em>{t.title[1]}</em>
            {t.title[2]}
          </h2>
          <p className="lead">{t.lead}</p>

          <fieldset className="find-needs">
            <legend>{t.legend}</legend>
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
                  {n.label[lang]}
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
              lang={lang}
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
  lang,
}: {
  service: Service;
  active: boolean;
  wanted: number;
  onMinutes: (minutes: number) => void;
  lang: Lang;
}) {
  const t = ui[lang].find;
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
          <h3>{service.name[lang]}</h3>
          <span className="find-card-icon">
            <Icon name={service.icon} size={26} />
          </span>
        </div>
        <p className="find-card-text">{service.description[lang]}</p>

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
            <legend>{rates.length > 1 ? t.howLong : t.length}</legend>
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
            t.contactRates
          )}
        </p>
        <a
          className="btn btn-gold"
          {...bookingLink}
          data-service={service.id}
          data-minutes={rate?.minutes}
        >
          {t.book}{" "}
          <span aria-hidden className="btn-arrow">
            →
          </span>
        </a>
        {rate && (
          <ul className="find-extras">
            {deals.map((d) => (
              <li key={d.detail.en}>
                {t.packageLabel}: {d.name[lang]}
                {d.detail.en.startsWith("with") && ` ${d.detail[lang]}`}, ${d.price}
              </li>
            ))}
            <li>
              {t.addEnhancement(enhancements.minutes, enhancements.price)}
            </li>
          </ul>
        )}
      </div>
    </article>
  );
}
