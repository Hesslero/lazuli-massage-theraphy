import type { Rate, Service } from "../content";

/** Short price label, e.g. "From $50". */
export function priceFrom(s: Service) {
  if (!s.rates.length) return "Rates on request";
  const min = Math.min(...s.rates.map((r) => r.price));
  return s.rates.length > 1 ? `From $${min}` : `$${min}`;
}

/** Session lengths with their price, side by side. */
export function Rates({ rates }: { rates: Rate[] }) {
  if (!rates.length) return <p className="rates-note">Contact me for rates</p>;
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
                  <span className="sr-only">instead of </span>${r.value}
                </s>
                <span className="rates-save">Save ${r.value - r.price}</span>
              </>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
