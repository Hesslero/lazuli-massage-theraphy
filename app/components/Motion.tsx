"use client";

import {
  animate,
  createAnimatable,
  createDrawable,
  createScope,
  createTimeline,
  onScroll,
  splitText,
  stagger,
} from "animejs";
import { useEffect } from "react";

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
  const tl = createTimeline({ defaults: { ease: "out(4)" } });

  // Headline words rise from behind a mask.
  const h1 = document.querySelector<HTMLElement>(".hero h1");
  const words = h1 ? splitText(h1, { words: { wrap: "clip" } }).words : [];

  tl.add(".hero [data-anim='hero']", { opacity: [0, 1], duration: 10 }, 0)
    .add(".hero .eyebrow", { x: [-30, 0], opacity: [0, 1], duration: 900 }, 0)
    .add(words, { y: ["110%", "0%"], duration: 1100, delay: stagger(60) }, 150)
    .add(".hero-lead", { y: [24, 0], opacity: [0, 1], duration: 1000 }, "-=700")
    .add(".hero-actions", { y: [24, 0], opacity: [0, 1], duration: 1000 }, "-=800")
    .add("[data-anim='bar']", { y: [40, 0], opacity: [0, 1], duration: 900, delay: stagger(100) }, "-=700")
    .add(
      ".service-bar-icon",
      { scale: [0, 1], rotate: [-90, 0], duration: 900, delay: stagger(100), ease: "outBack(2)" },
      "-=800",
    );

  // The arch photo unveils from the bottom, then the orb, stone and badge pop in.
  animate(".hero-arch", {
    clipPath: [
      "inset(100% 0% 0% 0% round 999px 999px 32px 32px)",
      "inset(0% 0% 0% 0% round 999px 999px 32px 32px)",
    ],
    duration: 1600,
    delay: 200,
    ease: "inOut(3)",
  });
  animate(".hero-photo", { scale: [1.3, 1], duration: 2600, delay: 200, ease: "out(3)" });
  animate(".hero-orb, .hero-badge", {
    opacity: [0, 1],
    scale: [0.5, 1],
    duration: 1300,
    delay: stagger(200, { start: 900 }),
    ease: "outBack(1.5)",
  });
  animate(".hero-stone", {
    opacity: [0, 1],
    scale: [0.3, 1],
    rotate: [-50, 0],
    duration: 1500,
    delay: 1300,
    ease: "outBack(1.4)",
  });

  // The flowing gold lines draw themselves across the hero.
  animate(createDrawable(".hero-flow [data-draw]"), {
    draw: ["0 0", "0 1"],
    duration: 3200,
    delay: stagger(250, { start: 400 }),
    ease: "inOut(3)",
  });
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

/** One colour cloud in the hero drifts after the pointer. */
function followPointer() {
  const blob = document.querySelector<HTMLElement>("[data-follow]");
  const hero = document.querySelector<HTMLElement>(".hero");
  if (!blob || !hero || !matchMedia("(hover: hover)").matches) return () => {};
  const follow = createAnimatable(blob, { x: 2200, y: 2200, ease: "out(2)" });
  const move = (e: PointerEvent) => {
    const r = hero.getBoundingClientRect();
    follow.x((e.clientX - r.left - r.width / 2) * 0.5);
    follow.y((e.clientY - r.top - r.height / 2) * 0.5);
  };
  hero.addEventListener("pointermove", move);
  return () => {
    hero.removeEventListener("pointermove", move);
    follow.revert();
  };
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
      const removeFaq = faqToggles();
      const scrollAnims = [...parallax(), visitThread()];
      const removeMagnetic = magnetic();
      const removeFollow = followPointer();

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
        removeFollow();
        scrollAnims.forEach((a) => a?.revert());
      };
    });

    return () => scope.revert();
  }, []);

  return null;
}
