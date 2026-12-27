"use client";

import {
  animate,
  createAnimatable,
  createScope,
  createTimeline,
  onScroll,
  splitText,
  stagger,
} from "animejs";
import { useEffect } from "react";
import { waves, wavePath } from "./waves";

/**
 * Page animations powered by anime.js.
 *
 * Elements marked with data-anim="…" start hidden (see the `.anim` rules in
 * globals.css, enabled by an inline script in layout.tsx) and are revealed
 * here. With reduced motion, or if this script never runs, everything stays
 * visible.
 */

type Group = "up" | "card" | "step" | "clip" | "check";

const reveals: Record<Group, (els: HTMLElement[]) => void> = {
  // Generic fade-up; section titles also rise word by word.
  up: (els) => {
    animate(els, {
      opacity: [0, 1],
      y: [36, 0],
      duration: 1000,
      delay: stagger(120),
      ease: "out(3)",
    });
    els.forEach((el, i) => {
      const title = el.querySelector<HTMLElement>(".title");
      if (!title) return;
      const { words } = splitText(title, { words: { wrap: "clip" } });
      animate(words, {
        y: ["110%", "0%"],
        duration: 1100,
        delay: stagger(60, { start: 120 + i * 120 }),
        ease: "out(4)",
      });
    });
  },

  // Service cards rise in, then their photo settles and the icon pops.
  card: (els) => {
    animate(els, {
      opacity: [0, 1],
      y: [70, 0],
      rotate: [2, 0],
      duration: 1200,
      delay: stagger(150),
      ease: "out(4)",
    });
    els.forEach((card, i) => {
      const img = card.querySelector(".service-photo img");
      const icon = card.querySelector("[data-anim='icon']");
      if (img) animate(img, { scale: [1.18, 1], duration: 1600, delay: i * 140, ease: "out(3)" });
      if (icon)
        animate(icon, {
          opacity: [0, 1],
          scale: [0.4, 1],
          rotate: [-30, 0],
          duration: 900,
          delay: 350 + i * 140,
          ease: "outBack(1.8)",
        });
    });
  },

  // Visit steps slide in from the right; their numbers pop with a bounce.
  step: (els) => {
    animate(els, {
      opacity: [0, 1],
      x: [40, 0],
      duration: 800,
      delay: stagger(150),
      ease: "out(3)",
    });
    animate(els.map((el) => el.querySelector("[data-anim='num']")).filter(Boolean) as Element[], {
      opacity: [0, 1],
      scale: [0, 1],
      duration: 900,
      delay: stagger(150, { start: 200 }),
      ease: "outElastic(1, .6)",
    });
  },

  // Images unveil from bottom to top.
  clip: (els) =>
    els.forEach((el) => {
      // --reveal drives the image clip-path set in globals.css
      animate(el, {
        opacity: [0, 1],
        "--reveal": ["100%", "0%"],
        duration: 1300,
        ease: "inOut(3)",
      });
      const img = el.querySelector("img");
      if (img) animate(img, { scale: [1.25, 1], duration: 1800, ease: "out(3)" });
      const badge = el.querySelector("[data-anim='badge']");
      if (badge)
        animate(badge, {
          opacity: [0, 1],
          scale: [0, 1],
          rotate: [-120, 0],
          duration: 1200,
          delay: 700,
          ease: "outBack(1.4)",
        });
    }),

  // Booking checklist ticks in one by one.
  check: (els) =>
    animate(els, {
      opacity: [0, 1],
      x: [-24, 0],
      duration: 700,
      delay: stagger(180, { start: 300 }),
      ease: "outBack(1.4)",
    }),
};

function heroIntro() {
  // Once the intro has played, the hero no longer depends on it: if its
  // elements are ever re-rendered (e.g. a dev hot reload), they stay visible.
  const tl = createTimeline({
    defaults: { ease: "out(4)" },
    onComplete: () => document.documentElement.classList.add("hero-shown"),
  });

  // Headline words rise from behind a mask.
  const h1 = document.querySelector<HTMLElement>(".hero h1");
  const words = h1 ? splitText(h1, { words: { wrap: "clip" } }).words : [];

  tl.add(".hero [data-anim='hero']", { opacity: [0, 1], duration: 10 }, 0)
    .add(".hero .eyebrow", { y: [-16, 0], opacity: [0, 1], duration: 900 }, 0)
    .add(".hero-brand", { scale: [0.94, 1], opacity: [0, 1], duration: 1400 }, 0)
    .add(words, { y: ["110%", "0%"], duration: 1100, delay: stagger(60) }, 150)
    .add(".hero-actions", { y: [24, 0], opacity: [0, 1], duration: 1000 }, "-=700")
    .add("[data-anim='bar']", { y: [40, 0], opacity: [0, 1], duration: 900 }, "-=700");
}

/**
 * Hero lines as moving waves. Each line is a sum of two travelling sine
 * waves, rebuilt every frame; the lines first draw themselves in from the
 * left, then keep rolling. Paused while the hero is off screen.
 * Infinite on purpose (the owner asked for moving waves); it never runs
 * off screen, and not at all under reduced motion.
 */
function heroWaves() {
  const svg = document.querySelector<SVGSVGElement>(".hero-flow");
  const paths = svg ? [...svg.querySelectorAll<SVGPathElement>("path")] : [];
  if (!svg || !paths.length) return () => {};

  const start = performance.now();
  const drawIn = { p: paths.map(() => 0) };
  paths.forEach((path, i) => {
    path.setAttribute("d", wavePath(waves[i], 0));
    path.style.strokeDasharray = "0 99999";
    const state = { v: 0 };
    animate(state, {
      v: 1,
      duration: 3200,
      delay: 400 + i * 180,
      ease: "inOut(3)",
      onUpdate: () => (drawIn.p[i] = state.v),
    });
  });

  let frame = 0;
  let visible = true;
  const tick = (now: number) => {
    const t = (now - start) / 1000;
    paths.forEach((path, i) => {
      path.setAttribute("d", wavePath(waves[i], t));
      const p = drawIn.p[i];
      if (p < 1) {
        const len = path.getTotalLength();
        path.style.strokeDasharray = `${len * p} ${len}`;
      } else if (path.style.strokeDasharray) {
        path.style.strokeDasharray = "";
      }
    });
    frame = visible ? requestAnimationFrame(tick) : 0;
  };
  frame = requestAnimationFrame(tick);

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !frame) frame = requestAnimationFrame(tick);
  });
  io.observe(svg);

  return () => {
    cancelAnimationFrame(frame);
    io.disconnect();
  };
}

/** Elements with data-parallax="n" drift at their own pace while scrolling. */
function parallax() {
  return [...document.querySelectorAll<HTMLElement>("[data-parallax]")].map((el) => {
    const speed = Number(el.dataset.parallax) || 0;
    return animate(el, {
      y: [speed * 6, speed * -6],
      ease: "linear",
      autoplay: onScroll({ target: el, sync: 0.6 }),
    });
  });
}

/** The thread linking the visit steps grows as you scroll through them. */
function visitThread() {
  const thread = document.querySelector<HTMLElement>(".visit-thread");
  if (!thread) return null;
  return animate(thread, {
    scaleY: [0, 1],
    ease: "linear",
    autoplay: onScroll({ target: thread.parentElement!, enter: "85% top", leave: "45% bottom", sync: 0.4 }),
  });
}

/** Why Lazuli: the gold thread draws and the ringed emblem turns as you scroll. */
function whyMotion() {
  const section = document.querySelector<HTMLElement>(".why");
  if (!section) return [];
  const thread = section.querySelector(".why-thread");
  const orbit = section.querySelector(".why-orbit");
  return [
    thread &&
      animate(thread, {
        scaleY: [0, 1],
        ease: "linear",
        autoplay: onScroll({ target: thread.parentElement!, enter: "90% top", leave: "55% bottom", sync: 0.4 }),
      }),
    orbit &&
      animate(orbit, {
        rotate: [-24, 24],
        ease: "linear",
        autoplay: onScroll({ target: section, sync: 0.6 }),
      }),
  ].filter(Boolean);
}

/** Buttons marked data-magnetic lean toward the pointer. */
function magnetic() {
  if (!matchMedia("(hover: hover)").matches) return () => {};
  const offs = [...document.querySelectorAll<HTMLElement>("[data-magnetic]")].map((btn) => {
    const pull = createAnimatable(btn, { x: 500, y: 500, ease: "out(3)" });
    const move = (e: PointerEvent) => {
      const r = btn.getBoundingClientRect();
      pull.x((e.clientX - r.left - r.width / 2) * 0.3);
      pull.y((e.clientY - r.top - r.height / 2) * 0.4);
    };
    const leave = () => {
      pull.x(0);
      pull.y(0);
    };
    btn.addEventListener("pointermove", move);
    btn.addEventListener("pointerleave", leave);
    return () => {
      btn.removeEventListener("pointermove", move);
      btn.removeEventListener("pointerleave", leave);
      pull.revert();
    };
  });
  return () => offs.forEach((off) => off());
}

function countUp(el: HTMLElement) {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix ?? "";
  const counter = { value: 0 };
  animate(counter, {
    value: target,
    duration: 2200,
    ease: "out(4)",
    onUpdate: () => {
      el.textContent = Math.round(counter.value).toLocaleString("en-US") + suffix;
    },
  });
}

/** Animate FAQ answers when a question is opened. */
function faqToggles() {
  const items = document.querySelectorAll<HTMLDetailsElement>(".faq-list details");
  const onToggle = (e: Event) => {
    const d = e.currentTarget as HTMLDetailsElement;
    if (!d.open) return;
    const answer = d.querySelector("p");
    if (answer) animate(answer, { opacity: [0, 1], y: [-10, 0], duration: 500, ease: "out(3)" });
  };
  items.forEach((d) => d.addEventListener("toggle", onToggle));
  return () => items.forEach((d) => d.removeEventListener("toggle", onToggle));
}

export function Motion() {
  useEffect(() => {
    const root = document.documentElement;

    const scope = createScope({
      mediaQueries: { reduceMotion: "(prefers-reduced-motion: reduce)" },
    }).add((self) => {
      if (self?.matches.reduceMotion) {
        root.classList.remove("anim");
        return;
      }
      root.classList.add("anim", "anim-ready");

      heroIntro();
      const removeWaves = heroWaves();
      const removeFaq = faqToggles();
      const scrollAnims = [...parallax(), visitThread(), ...whyMotion()];
      const removeMagnetic = magnetic();

      // Reveal groups as they scroll into view; elements entering together
      // are staggered as one batch.
      const observer = new IntersectionObserver(
        (entries) => {
          const batches = new Map<Group, HTMLElement[]>();
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            observer.unobserve(el);
            if (el.dataset.count) {
              countUp(el);
              return;
            }
            const group = el.dataset.anim as Group;
            batches.set(group, [...(batches.get(group) ?? []), el]);
          });
          batches.forEach((els, group) => reveals[group]?.(els));
        },
        { threshold: 0.18, rootMargin: "0px 0px -40px 0px" },
      );
      (Object.keys(reveals) as Group[]).forEach((group) =>
        document.querySelectorAll(`[data-anim='${group}']`).forEach((el) => observer.observe(el)),
      );
      document.querySelectorAll("[data-count]").forEach((el) => observer.observe(el));

      return () => {
        observer.disconnect();
        removeFaq();
        removeMagnetic();
        scrollAnims.forEach((a) => a?.revert());
        removeWaves();
      };
    });

    return () => scope.revert();
  }, []);

  return null;
}
