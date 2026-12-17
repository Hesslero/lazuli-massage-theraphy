"use client";

import { animate, createScope, onScroll, stagger, utils } from "animejs";
import Image from "next/image";
import { useEffect, useRef } from "react";
import massageRoom from "../../public/images/massage-room.jpg";
import stoneCutout from "../../public/images/lapis-lazuli-stone-cutout.webp";

/**
 * "Why Lazuli" section: the values behind the business, inspired by the
 * stone it is named after. A large photo of a massage room on one side
 * (revealed with a mask, slight parallax, small floating lapis stone) and
 * the values on the other. Animated with anime.js; with reduced motion
 * everything is shown still.
 */

const values = [
  {
    title: "Calm",
    text: "A quiet, unhurried space where you can switch off from the moment you arrive.",
  },
  {
    title: "Care",
    text: "Every massage is adapted to you: the pressure you like and the areas you want us to focus on.",
  },
  {
    title: "Respect",
    text: "Your comfort and privacy come first, and you can ask for a change at any time.",
  },
  {
    title: "A touch of gold",
    text: "Small details that make you feel welcome, like the warm flecks of gold in the stone.",
  },
] as const;

export function Why() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = root.current;
    if (!section) return;

    const scope = createScope({
      root: section,
      mediaQueries: { reduceMotion: "(prefers-reduced-motion: reduce)" },
    }).add((self) => {
      if (self?.matches.reduceMotion) return;

      // Hidden start state, set from JS so the section is complete without it.
      utils.set(".why-photo", { "--reveal": "100%" });
      utils.set(".why-photo img", { scale: 1.5 });
      utils.set(".why-stone", { opacity: 0, scale: 0.4, rotate: -40 });
      utils.set(".why-copy > *", { opacity: 0, y: 28 });
      utils.set(".why-value", { opacity: 0, y: 30 });
      utils.set(".why-value-line", { scaleX: 0 });

      const reveal = () => {
        animate(".why-photo", { "--reveal": "0%", duration: 1400, ease: "inOut(3)" });
        animate(".why-photo img", { scale: 1.3, duration: 2200, ease: "out(3)" });
        animate(".why-stone", { opacity: 1, scale: 1, rotate: 0, duration: 1300, delay: 900, ease: "outBack(1.6)" });
        animate(".why-copy > *", { opacity: 1, y: 0, duration: 900, delay: stagger(110, { start: 200 }), ease: "out(3)" });
        animate(".why-value", { opacity: 1, y: 0, duration: 800, delay: stagger(130, { start: 600 }), ease: "out(3)" });
        animate(".why-value-line", { scaleX: 1, duration: 900, delay: stagger(130, { start: 800 }), ease: "inOut(3)" });
      };

      let revealed = false;
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !revealed) {
            revealed = true;
            reveal();
          }
        },
        { threshold: 0.2 },
      );
      io.observe(section);

      // Gentle parallax on the photo while scrolling past.
      animate(".why-photo img", {
        translateY: ["-3%", "3%"],
        ease: "linear",
        autoplay: onScroll({ target: section, sync: true }),
      });

      // The little stone floats.
      animate(".why-stone-float", {
        y: [-8, 8],
        rotate: [-4, 4],
        duration: 3400,
        alternate: true,
        loop: true,
        ease: "inOut(2)",
      });

      return () => io.disconnect();
    });

    return () => scope.revert();
  }, []);

  return (
    <section ref={root} className="section why" id="why">
      <div className="container why-grid">
        <div className="why-media">
          <div className="why-photo">
            <Image
              src={massageRoom}
              alt="A calm massage room with a massage table, folded towel and a warm lamp"
              fill
              placeholder="blur"
              sizes="(min-width: 960px) 45vw, 100vw"
            />
          </div>
          <div className="why-stone">
            <div className="why-stone-float">
              <Image src={stoneCutout} alt="" sizes="150px" />
            </div>
          </div>
          <p className="why-tag">
            <span aria-hidden>✦</span> Named after lapis lazuli
          </p>
        </div>

        <div>
          <div className="why-copy">
            <span className="eyebrow">Why Lazuli</span>
            <h2 className="title">
              Calm, care and a touch of <em>gold</em>
            </h2>
            <p className="lead">
              Lapis lazuli is a deep blue stone with warm flecks of gold. We chose its name
              because it reflects what we want every visit to feel like.
            </p>
          </div>

          <ol className="why-values">
            {values.map((v, i) => (
              <li key={v.title} className="why-value">
                <span className="why-num">0{i + 1}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
                <span className="why-value-line" aria-hidden />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
