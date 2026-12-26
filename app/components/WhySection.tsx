"use client";

import { animate, createAnimatable, stagger, utils, type JSAnimation } from "animejs";
import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import massageRoom from "../../public/images/massage-room.jpg";
import stoneCutout from "../../public/images/lapis-lazuli-stone-cutout.webp";
import valueCalm from "../../public/images/value-calm.jpg";
import valueCare from "../../public/images/value-care.jpg";
import valueDetails from "../../public/images/value-details.jpg";
import { Icon } from "./Icons";

/**
 * "Why Lazuli": the business values, as an interactive showcase.
 * Choosing a value (hover, click, tap or keyboard) swaps the big photo with a
 * circular wipe that starts from where you interacted. The values also play
 * on their own, with a gold progress bar, and pause while you interact.
 * The photo tilts toward the pointer and the little lapis stone follows it.
 * Motion is anime.js; with reduced motion values switch instantly.
 */

type Value = {
  title: string;
  text: string;
  image: StaticImageData;
  alt: string;
  focus: string; // object-position for the photo
};

const values: Value[] = [
  {
    title: "A welcoming space",
    text: "My goal is a welcoming space where you can completely unwind, relax, and leave feeling restored.",
    image: valueCalm,
    alt: "A small vase with dried leaves on a wooden shelf above soft white linen",
    focus: "50% 40%",
  },
  {
    title: "Tailored to you",
    text: "I am trained in a variety of therapeutic modalities and adapt every session to your specific needs.",
    image: valueCare,
    alt: "Drops of massage oil falling from an amber bottle into an open hand",
    focus: "70% 50%",
  },
  {
    title: "Real understanding",
    text: "I know firsthand how deeply stress affects the body, and how transformative proper care can be.",
    image: massageRoom,
    alt: "A massage table with a folded towel and a warm lamp",
    focus: "88% 90%",
  },
  {
    title: "Guidance along the way",
    text: "My mission is to educate my clients on the benefits of massage therapy and support them in their healing process.",
    image: valueDetails,
    alt: "A rolled towel, a candle and pink tulips beside a bottle of massage lotion",
    focus: "45% 60%",
  },
];

const AUTOPLAY_MS = 6000;
const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Why() {
  const [[active, prev], setState] = useState<[number, number]>([0, -1]);
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const origin = useRef({ x: 50, y: 50 });
  const progress = useRef<JSAnimation | null>(null);
  const autoplay = useRef(true); // turned off once the visitor picks a value
  const paused = useRef(true); // paused while pointing, or off screen
  const hoverTimer = useRef<number | undefined>(undefined);

  const select = useCallback((i: number, from?: { x: number; y: number }) => {
    origin.current = from ?? { x: 50, y: 50 };
    setState(([a]) => (i === a ? [a, -1] : [i, a]));
  }, []);

  // Wipe origin for a tab: the stage's right edge, level with the tab.
  const originFromTab = (el: HTMLElement) => {
    const s = stage.current?.getBoundingClientRect();
    const t = el.getBoundingClientRect();
    if (!s) return { x: 100, y: 50 };
    const y = ((t.top + t.height / 2 - s.top) / s.height) * 100;
    return { x: 100, y: Math.min(100, Math.max(0, y)) };
  };

  /* ── Swap the photo with a circular wipe (before paint, so no flash) ── */
  useLayoutEffect(() => {
    const el = stage.current;
    if (!el || prev < 0 || reduceMotion()) return;
    const layer = el.querySelectorAll<HTMLElement>(".why-layer")[active];
    if (!layer) return;
    const { x, y } = origin.current;
    utils.set(layer, { "--ox": `${x}%`, "--oy": `${y}%`, "--r": "0%" });
    const wipe = animate(layer, { "--r": "150%", duration: 1100, ease: "inOut(3)" });
    const zoom = animate(layer.querySelector("img")!, { scale: [1.18, 1], duration: 1600, ease: "out(3)" });
    const caption = animate(el.querySelectorAll(".why-caption > *"), {
      opacity: [0, 1],
      y: [16, 0],
      duration: 700,
      delay: stagger(80, { start: 250 }),
      ease: "out(3)",
    });
    return () => {
      wipe.complete();
      zoom.complete();
      caption.complete();
    };
  }, [active, prev]);

  /* ── Autoplay with a gold progress bar ── */
  useEffect(() => {
    if (!autoplay.current || reduceMotion()) return;
    const bar = root.current?.querySelectorAll<HTMLElement>(".why-progress")[active];
    if (!bar) return;
    const anim = animate(bar, {
      scaleX: [0, 1],
      duration: AUTOPLAY_MS,
      ease: "linear",
      autoplay: !paused.current,
      onComplete: () => {
        if (autoplay.current) select((active + 1) % values.length);
      },
    });
    progress.current = anim;
    return () => {
      anim.revert();
      if (progress.current === anim) progress.current = null;
    };
  }, [active, select]);

  /* ── Reveal, pause/resume, tilt and magnetic stone ── */
  useEffect(() => {
    const section = root.current;
    const el = stage.current;
    if (!section || !el || reduceMotion()) return;

    const setPaused = (p: boolean) => {
      paused.current = p;
      if (p) progress.current?.pause();
      else progress.current?.play();
    };

    // Reveal on first view; pause autoplay while off screen.
    const copy = section.querySelectorAll(".why-copy > *");
    const tabs = section.querySelectorAll(".why-tab-item");
    const stoneBox = section.querySelector<HTMLElement>(".why-stone")!;
    utils.set([...copy, ...tabs], { opacity: 0, y: 28 });
    utils.set(stoneBox, { opacity: 0 });
    utils.set(el, { "--reveal": "100%" });
    let revealed = false;
    let pointing = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !revealed) {
          revealed = true;
          animate(el, { "--reveal": "0%", duration: 1400, ease: "inOut(3)" });
          animate(copy, { opacity: 1, y: 0, duration: 900, delay: stagger(110, { start: 200 }), ease: "out(3)" });
          animate(tabs, { opacity: 1, y: 0, duration: 800, delay: stagger(110, { start: 500 }), ease: "out(3)" });
          animate(stoneBox, {
            opacity: [0, 1], scale: [0.4, 1], rotate: [-40, 0], duration: 1300, delay: 900, ease: "outBack(1.6)",
          });
        }
        setPaused(!entry.isIntersecting || pointing);
      },
      { threshold: 0.25 },
    );
    io.observe(section);

    // Tilt the photo and pull the stone toward the pointer.
    const photos = el.querySelector<HTMLElement>(".why-photos")!;
    const stone = section.querySelector<HTMLElement>(".why-stone-pull")!;
    const tilt = createAnimatable(photos, { rotateX: 600, rotateY: 600, ease: "out(3)" });
    const pull = createAnimatable(stone, { x: 900, y: 900, ease: "out(3)" });
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      tilt.rotateY(px * 8);
      tilt.rotateX(-py * 8);
      pull.x(px * 60);
      pull.y(py * 60);
    };
    const onLeaveStage = () => {
      tilt.rotateX(0);
      tilt.rotateY(0);
      pull.x(0);
      pull.y(0);
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeaveStage);

    // Pause the autoplay while the visitor is pointing at the section.
    const onEnter = () => {
      pointing = true;
      setPaused(true);
    };
    const onLeave = () => {
      pointing = false;
      setPaused(false);
    };
    section.addEventListener("pointerenter", onEnter);
    section.addEventListener("pointerleave", onLeave);

    // The stone floats gently.
    const float = animate(section.querySelector(".why-stone-float")!, {
      y: [-8, 8], rotate: [-4, 4], duration: 3400, alternate: true, loop: true, ease: "inOut(2)",
    });

    return () => {
      io.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeaveStage);
      section.removeEventListener("pointerenter", onEnter);
      section.removeEventListener("pointerleave", onLeave);
      tilt.revert();
      pull.revert();
      float.revert();
      utils.set([...copy, ...tabs, stoneBox], { opacity: 1, y: 0 });
      utils.set(el, { "--reveal": "0%" });
    };
  }, []);

  const pick = (i: number, el: HTMLElement) => {
    autoplay.current = false;
    progress.current?.revert();
    select(i, originFromTab(el));
  };

  return (
    <section ref={root} className="section why" id="why">
      <div className="container why-grid">
        <div ref={stage} className="why-stage">
          <div className="why-photos">
            {values.map((v, i) => (
              <div
                key={v.title}
                className={`why-layer${i === active ? " is-active" : ""}${i === prev ? " is-prev" : ""}`}
                aria-hidden={i !== active}
              >
                <Image
                  src={v.image}
                  alt={i === active ? v.alt : ""}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 960px) 45vw, 100vw"
                  style={{ objectPosition: v.focus }}
                />
              </div>
            ))}
            <div className="why-caption" aria-hidden>
              <span className="why-count">
                0{active + 1} <small>/ 0{values.length}</small>
              </span>
              <span className="why-caption-title">{values[active].title}</span>
            </div>
            <p className="why-tag">
              <Icon name="spark" size={14} /> AMTA member
            </p>
          </div>
          <div className="why-stone" aria-hidden>
            <div className="why-stone-pull">
              <div className="why-stone-float">
                <Image src={stoneCutout} alt="" sizes="150px" />
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="why-copy">
            <span className="eyebrow">Why Lazuli</span>
            <h2 className="title">
              Care from someone who <em>understands</em>
            </h2>
            <p className="lead">
              Whether you are dealing with everyday tension, chronic aches, or recovering from an
              injury, I am here to support you.
            </p>
          </div>

          <ol className="why-tabs">
            {values.map((v, i) => {
              const on = i === active;
              return (
                <li key={v.title} className={`why-tab-item${on ? " is-active" : ""}`}>
                  <button
                    type="button"
                    className="why-tab"
                    aria-expanded={on}
                    aria-controls={`why-panel-${i}`}
                    onClick={(e) => pick(i, e.currentTarget)}
                    onPointerEnter={(e) => {
                      if (e.pointerType !== "mouse") return;
                      const target = e.currentTarget;
                      window.clearTimeout(hoverTimer.current);
                      hoverTimer.current = window.setTimeout(() => pick(i, target), 140);
                    }}
                    onPointerLeave={() => window.clearTimeout(hoverTimer.current)}
                  >
                    <span className="why-num">0{i + 1}</span>
                    <span className="why-tab-title">{v.title}</span>
                    <span className="why-tab-icon" aria-hidden />
                  </button>
                  <div id={`why-panel-${i}`} className="why-panel" role="region" aria-label={v.title}>
                    <div>
                      <p>{v.text}</p>
                    </div>
                  </div>
                  <span className="why-progress-track" aria-hidden>
                    <span className="why-progress" />
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
