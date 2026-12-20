"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/**
 * Line-drawn candles behind "Find your massage". Each one sketches itself,
 * burns for a while, fades line by line and starts again, one after another.
 * Pure CSS motion (see .candles in globals.css), paused while off screen;
 * with reduced motion they are simply drawn.
 */

type CandleSpec = {
  x: number; // left edge inside the group
  w: number;
  h: number;
  delay: number; // seconds
  tall?: boolean; // only where there is an empty margin for it
};

const groups: { name: string; width: number; candles: CandleSpec[] }[] = [
  {
    name: "left",
    width: 230,
    candles: [
      { x: 18, w: 56, h: 400, delay: 0, tall: true },
      { x: 102, w: 48, h: 62, delay: 1.6 },
      { x: 178, w: 34, h: 34, delay: 3 },
    ],
  },
  {
    name: "middle",
    width: 60,
    candles: [{ x: 8, w: 40, h: 470, delay: 0.8, tall: true }],
  },
  {
    name: "right",
    width: 230,
    candles: [
      { x: 22, w: 34, h: 30, delay: 3.6 },
      { x: 86, w: 46, h: 58, delay: 2.2 },
      { x: 160, w: 54, h: 290, delay: 1.2, tall: true },
    ],
  },
];

/** Paths in drawing order; y = 0 is the table and up is negative. */
function candlePaths(w: number, h: number) {
  const mid = w / 2;
  const drip = Math.min(h * 0.4, 46);
  return {
    wax: [
      `M-12 3C-6 17 ${w + 6} 17 ${w + 12} 3`, // saucer
      `M0 0V${-h + 6}C${w * 0.15} ${-h - 6} ${w * 0.35} ${-h + 8} ${mid} ${-h + 2}S${w * 0.85} ${-h - 6} ${w} ${-h + 6}V0C${w * 0.8} 8 ${w * 0.2} 8 0 0`,
      `M${w * 0.62} ${-h + 2}v${drip}c0 7 9 7 9 0v${-drip * 0.55}`, // melted drip
      `M${mid} ${-h + 2}c2 -5 -2 -8 0 -13`, // wick
    ],
    flame: [
      `M${mid} ${-h - 7}c-15 -7 -14 -25 0 -46c14 21 15 39 0 46`,
      `M${mid} ${-h - 10}c-6 -4 -6 -11 0 -20c6 9 6 16 0 20`,
    ],
  };
}

export function Candles() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) =>
      el.classList.toggle("is-playing", entry.isIntersecting),
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="candles" aria-hidden>
      {groups.map((g) => {
        const top = Math.max(...g.candles.map((c) => c.h)) + 70;
        return (
          <svg
            key={g.name}
            className={`candles-${g.name}`}
            width={g.width}
            height={top + 20}
            viewBox={`0 ${-top} ${g.width} ${top + 20}`}
          >
            {g.candles.map((c) => {
              const { wax, flame } = candlePaths(c.w, c.h);
              const stroke = (d: string, i: number) => (
                <path
                  key={d}
                  d={d}
                  pathLength={1}
                  style={{ "--delay": `${c.delay + i * 0.55}s` } as CSSProperties}
                />
              );
              return (
                <g
                  key={c.x}
                  transform={`translate(${c.x} 0)`}
                  className={c.tall ? "is-tall" : undefined}
                >
                  {wax.map(stroke)}
                  <g
                    className="candle-flame"
                    style={{ transformOrigin: `${c.w / 2}px ${-c.h - 7}px` }}
                  >
                    {flame.map((d, i) => stroke(d, wax.length + i))}
                  </g>
                </g>
              );
            })}
          </svg>
        );
      })}
    </div>
  );
}
