"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import lotus from "../../public/images/logo-mark.png";
import { contact } from "../content";

const IN_MS = 4000;
const OUT_MS = 6000;
const TOTAL_MS = 30000; // thirty seconds: three slow breaths

type Phase = "idle" | "in" | "out" | "done";

const words: Record<Phase, string> = {
  idle: "Ready when you are",
  in: "Breathe in",
  out: "Breathe out",
  done: "Well done",
};

/**
 * "Take a moment": thirty guided seconds of breathing beside a short note on
 * the lotus and lapis lazuli. The lotus opens as you breathe in and closes as
 * you breathe out. It moves only after Start and stops by itself (no endless
 * animation).
 */
export function Breathe() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [left, setLeft] = useState(TOTAL_MS / 1000);
  const timers = useRef<number[]>([]);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  useEffect(() => clear, []);

  function start() {
    clear();
    const began = Date.now();
    setLeft(TOTAL_MS / 1000);

    const breathe = (p: "in" | "out") => {
      if (Date.now() - began >= TOTAL_MS) {
        setPhase("done");
        return;
      }
      setPhase(p);
      timers.current.push(
        window.setTimeout(
          () => breathe(p === "in" ? "out" : "in"),
          p === "in" ? IN_MS : OUT_MS,
        ),
      );
    };
    breathe("in");

    const tick = () => {
      const remaining = Math.max(
        0,
        Math.ceil((TOTAL_MS - (Date.now() - began)) / 1000),
      );
      setLeft(remaining);
      if (remaining > 0) timers.current.push(window.setTimeout(tick, 1000));
    };
    timers.current.push(window.setTimeout(tick, 1000));
  }

  function stop() {
    clear();
    setPhase("idle");
    setLeft(TOTAL_MS / 1000);
  }

  const running = phase === "in" || phase === "out";
  const duration = phase === "in" ? IN_MS : OUT_MS;

  return (
    <section
      className="section breathe"
      id="breathe"
      aria-labelledby="breathe-title"
    >
      <div className="container breathe-grid">
        <div className="breathe-inner">
          <div className="section-head" data-anim="up">
            <span className="eyebrow">Take a moment</span>
            <h2 id="breathe-title" className="title">
              Breathe with the <em>lotus</em>
            </h2>
            <p className="lead">
              Thirty quiet seconds, right here. Breathe in as the lotus opens,
              and out as it closes.
            </p>
          </div>

          <div
            className={`breathe-stage is-${phase}`}
            style={{ "--breath": `${duration}ms` } as CSSProperties}
            data-anim="up"
          >
            <span className="breathe-ring breathe-ring-outer" aria-hidden />
            <span className="breathe-ring breathe-ring-inner" aria-hidden />
            <Image
              className="breathe-lotus"
              src={lotus}
              alt=""
              sizes="180px"
              quality={90}
            />
          </div>

          <p className="breathe-word" aria-live="polite">
            {words[phase]}
          </p>
          <p className="breathe-time">
            {running
              ? `0:${String(left).padStart(2, "0")}`
              : phase === "done"
                ? "Thirty seconds of calm"
                : "30 seconds"}
          </p>

          <div className="breathe-actions">
            {running ? (
              <button type="button" className="btn btn-ghost" onClick={stop}>
                Stop
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-primary"
                onClick={start}
                data-magnetic
              >
                {phase === "done" ? "Breathe again" : "Start 30 seconds"}
              </button>
            )}
          </div>

          {phase === "done" && contact.phone && (
            <p className="breathe-after">
              Want more of this feeling? Call{" "}
              <a href={contact.phoneHref}>{contact.phone}</a> to book your
              massage.
            </p>
          )}
        </div>

        <aside
          className="breathe-why"
          id="why"
          data-anim="up"
          aria-labelledby="why-title"
        >
          <h3 id="why-title">
            Why the lotus and <em>lazuli</em>
          </h3>
          <div className="why-item">
            <h4>The lotus</h4>
            <p>
              It grows from the mud at the bottom of a pond and opens clean
              above the water. In many cultures it stands for calm, renewal and
              rising above what weighs you down.
            </p>
          </div>
          <div className="why-item">
            <h4>Lapis lazuli</h4>
            <p>
              A deep blue stone flecked with gold, treasured for thousands of
              years and once ground into ultramarine, the most precious blue of
              all. Its calm blue and warm gold are the colors of Lazuli.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
