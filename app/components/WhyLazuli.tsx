import Image from "next/image";
import lotus from "../../public/images/logo-mark.png";

const items = [
  {
    name: "The lotus",
    text: "It grows from the mud at the bottom of a pond and opens clean above the water. In many cultures it stands for calm, renewal and rising above what weighs you down.",
  },
  {
    name: "Lapis lazuli",
    text: "A deep blue stone flecked with gold, treasured for thousands of years and once ground into ultramarine, the most precious blue of all. Its calm blue and warm gold are the colors of Lazuli.",
  },
];

/* Gold flecks scattered over the lapis, like the stone itself: [x, y, r] in a 400 box. */
const flecks: [number, number, number][] = [
  [38, 92, 2.4], [70, 300, 1.6], [96, 40, 1.4], [120, 352, 2.2], [52, 196, 1.2],
  [300, 30, 2], [352, 112, 1.4], [372, 252, 2.6], [330, 356, 1.6], [262, 382, 1.2],
  [168, 18, 1.2], [18, 260, 1.8], [386, 186, 1.2], [224, 6, 1.6], [150, 392, 1.8],
];

/**
 * Why Lazuli: the meaning behind the lotus mark and the name, told on a field
 * of lapis. The emblem (lotus on a pearl moon, gold rings, gold flecks):
 * the rings turn on their own (CSS) and the thread draws on scroll (whyMotion in Motion.tsx).
 */
export function WhyLazuli() {
  return (
    <section className="section why" id="why" aria-labelledby="why-title">
      <div className="container why-grid">
        <div className="why-emblem" aria-hidden="true">
          <svg className="why-orbit" viewBox="0 0 400 400">
            <circle cx="200" cy="200" r="196" className="why-ring why-ring-dash" />
            <circle cx="200" cy="200" r="168" className="why-ring" />
            {flecks.map(([x, y, r]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={r} className="why-fleck" />
            ))}
          </svg>
          <div className="why-moon" data-parallax="-4">
            <Image className="why-mark" src={lotus} alt="" sizes="(min-width: 960px) 200px, 140px" quality={90} />
          </div>
        </div>

        <div className="why-story">
          <div data-anim="up">
            <span className="eyebrow eyebrow-light">Why Lazuli</span>
            <h2 id="why-title" className="title">
              Why the lotus and <em>lazuli</em>
            </h2>
          </div>

          <div className="why-list">
            <span className="why-thread" aria-hidden="true" />
            <ol>
            {items.map((item, i) => (
              <li className="why-item" key={item.name} data-anim="step">
                <span className="why-num" data-anim="num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{item.name}</h3>
                <p>{item.text}</p>
              </li>
            ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
