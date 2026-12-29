import type { Rate, Service } from "../content";
import { type Lang, ui } from "../i18n";

/** Short price label, e.g. "From $50". */
export function priceFrom(s: Service, lang: Lang) {
  const t = ui[lang].rates;
  if (!s.rates.length) return t.onRequest;
  const min = Math.min(...s.rates.map((r) => r.price));
  return s.rates.length > 1 ? t.from(min) : `$${min}`;
}

/** Session lengths with their price, side by side. */
export function Rates({ rates, lang }: { rates: Rate[]; lang: Lang }) {
  const t = ui[lang].rates;
  if (!rates.length) return <p className="rates-note">{t.contact}</p>;
  return (
    <dl className="rates">
      {rates.map((r) => (
        <div key={r.minutes}>
          <dt>{r.minutes} min</dt>
          <dd>
            ${r.price}
            {r.value && (
              <>
                {" "}
                <s className="rates-value">
                  <span className="sr-only">{t.insteadOf}</span>${r.value}
                </s>
                <span className="rates-save">{t.save(r.value - r.price)}</span>
              </>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
