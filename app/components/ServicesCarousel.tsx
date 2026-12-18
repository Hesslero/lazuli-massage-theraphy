"use client";

import { animate, type JSAnimation } from "animejs";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { BOOKING_HREF, services } from "../content";
import { Icon } from "./Icons";

const STORY_DURATION_MS = 6500;
const SWIPE_THRESHOLD_PX = 42;
const HOLD_DELAY_MS = 160;

const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function ServicesCarousel() {
  const [active, setActive] = useState(0);
  const [pausedByUser, setPausedByUser] = useState(false);
  const [holding, setHolding] = useState(false);
  const [inView, setInView] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const activeSegRef = useRef<HTMLSpanElement | null>(null);
  const progressAnim = useRef<JSAnimation | null>(null);
  const holdTimer = useRef<number | undefined>(undefined);
  const pointerStart = useRef<{ x: number; y: number; wasHeld: boolean } | null>(null);

  const total = services.length;

  const goTo = useCallback(
    (index: number) => {
      setActive(((index % total) + total) % total);
    },
    [total],
  );

  const goNext = useCallback(() => {
    setActive((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActive((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Sync with Hero service-bar anchor links (#swedish, #deep-tissue, etc.)
  useEffect(() => {
    const syncFromHash = (hash: string) => {
      const id = hash.replace(/^#/, "");
      const idx = services.findIndex((s) => s.id === id);
      if (idx >= 0) setActive(idx);
    };

    syncFromHash(window.location.hash);

    const onHashChange = () => syncFromHash(window.location.hash);
    const onLinkClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      const href = anchor?.getAttribute("href");
      if (href) syncFromHash(href);
    };

    window.addEventListener("hashchange", onHashChange);
    document.addEventListener("click", onLinkClick);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      document.removeEventListener("click", onLinkClick);
    };
  }, []);

  // Pause auto-advance while the carousel is outside the viewport
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Animate the active story progress bar and advance on completion
  useEffect(() => {
    const bar = activeSegRef.current;
    if (!bar) return;

    if (reduceMotion()) {
      bar.style.transform = "scaleX(1)";
      return;
    }

    bar.style.transform = "scaleX(0)";
    const anim = animate(bar, {
      scaleX: [0, 1],
      duration: STORY_DURATION_MS,
      ease: "linear",
      autoplay: inView && !pausedByUser && !holding,
      onComplete: () => {
        setActive((prev) => (prev + 1) % total);
      },
    });
    progressAnim.current = anim;

    return () => {
      anim.revert();
      if (progressAnim.current === anim) progressAnim.current = null;
    };
    // Only restart progress when active story changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, total]);

  // Play / pause the current story progress bar cleanly without resetting it
  useEffect(() => {
    const anim = progressAnim.current;
    if (!anim || reduceMotion()) return;
    if (inView && !pausedByUser && !holding) anim.play();
    else anim.pause();
  }, [inView, pausedByUser, holding]);

  // Clean up pending hold timer on unmount
  useEffect(() => {
    return () => window.clearTimeout(holdTimer.current);
  }, []);

  const clearHold = () => {
    window.clearTimeout(holdTimer.current);
    holdTimer.current = undefined;
  };

  const handleCardPointerDown = (e: ReactPointerEvent<HTMLElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const target = e.target as HTMLElement;
    if (target.closest("a, button")) return;

    pointerStart.current = { x: e.clientX, y: e.clientY, wasHeld: false };
    clearHold();
    holdTimer.current = window.setTimeout(() => {
      if (pointerStart.current) pointerStart.current.wasHeld = true;
      setHolding(true);
    }, HOLD_DELAY_MS);
  };

  const handleCardPointerUp = (e: ReactPointerEvent<HTMLElement>) => {
    clearHold();
    setHolding(false);

    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start || start.wasHeld) return;

    const target = e.target as HTMLElement;
    if (target.closest("a, button")) return;

    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;

    if (Math.abs(dx) >= SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goNext();
      else goPrev();
      return;
    }

    const media = target.closest<HTMLElement>(".story-media");
    if (media && Math.abs(dx) < 12 && Math.abs(dy) < 12) {
      const rect = media.getBoundingClientRect();
      const ratio = (e.clientX - rect.left) / rect.width;
      if (ratio < 0.34) goPrev();
      else goNext();
    }
  };

  const handleCardPointerCancel = () => {
    clearHold();
    pointerStart.current = null;
    setHolding(false);
  };

  const isPaused = pausedByUser || holding;

  return (
    <div
      ref={rootRef}
      className="story-carousel"
      data-anim="up"
      role="region"
      aria-roledescription="carousel"
      aria-label="Massage services stories"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          goPrev();
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          goNext();
        }
      }}
    >
      {/* Instagram-style Story Highlights strip */}
      <div className="story-highlights" role="tablist" aria-label="Choose a massage story">
        {services.map((s, i) => {
          const isCurrent = i === active;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              className={`story-ring-btn${isCurrent ? " is-active" : ""}`}
              onClick={() => goTo(i)}
            >
              <span className="story-ring">
                <span className="story-ring-thumb">
                  <Image src={s.image} alt="" fill sizes="64px" />
                </span>
              </span>
              <span className="story-ring-label">{s.short}</span>
            </button>
          );
        })}
      </div>

      {/* Story Stage with desktop side peeks */}
      <div className="story-viewport">
        <button
          type="button"
          className="story-nav story-nav-prev"
          onClick={goPrev}
          aria-label="Previous massage"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <div className="story-track">
          {services.map((s, i) => {
            const diff = (i - active + total) % total;
            const slot =
              diff === 0 ? "active" : diff === 1 ? "next" : diff === total - 1 ? "prev" : "back";
            const isCurrent = slot === "active";

            return (
              <article
                key={s.id}
                className={`story-card is-${slot}${isCurrent && holding ? " is-holding" : ""}`}
                aria-hidden={!isCurrent}
                onClick={() => {
                  if (slot === "prev") goPrev();
                  else if (slot === "next") goNext();
                }}
                onPointerDown={isCurrent ? handleCardPointerDown : undefined}
                onPointerUp={isCurrent ? handleCardPointerUp : undefined}
                onPointerLeave={isCurrent ? handleCardPointerCancel : undefined}
                onPointerCancel={isCurrent ? handleCardPointerCancel : undefined}
              >
                {/* Top IG story progress bars + story header */}
                <div className="story-top">
                  <div className="story-progress" aria-label="Story progress">
                    {services.map((seg, segIdx) => {
                      const state =
                        segIdx < active ? "done" : segIdx === active ? "current" : "upcoming";
                      return (
                        <button
                          key={seg.id}
                          type="button"
                          className="story-seg"
                          tabIndex={isCurrent ? 0 : -1}
                          aria-label={`View ${seg.name}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            goTo(segIdx);
                          }}
                        >
                          <span
                            ref={
                              isCurrent && state === "current"
                                ? (el) => {
                                    activeSegRef.current = el;
                                  }
                                : undefined
                            }
                            className={`story-seg-fill is-${state}`}
                          />
                        </button>
                      );
                    })}
                  </div>

                  <div className="story-head">
                    <div className="story-author">
                      <span className="story-avatar" aria-hidden>
                        <Icon name={s.icon} size={18} />
                      </span>
                      <div className="story-author-meta">
                        <strong>{s.short}</strong>
                        <small>
                          0{i + 1} / 0{total} · {s.pressure}
                          {isCurrent && isPaused ? " · Paused" : ""}
                        </small>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="story-pause-btn"
                      tabIndex={isCurrent ? 0 : -1}
                      aria-label={pausedByUser ? "Play stories" : "Pause stories"}
                      aria-pressed={pausedByUser}
                      onClick={(e) => {
                        e.stopPropagation();
                        setPausedByUser((p) => !p);
                      }}
                    >
                      {pausedByUser ? (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      ) : (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                          <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>

                {/* Story visual frame (tap left/right to navigate, hold to pause) */}
                <div className="story-media">
                  <Image
                    src={s.image}
                    alt={isCurrent ? s.alt : ""}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 900px) 440px, 92vw"
                    draggable={false}
                  />
                </div>

                {/* Service info */}
                <div className="story-body">
                  <h3>{s.name}</h3>
                  <p>{s.description}</p>
                  <dl className="story-facts">
                    <div>
                      <dt>Pressure</dt>
                      <dd>{s.pressure}</dd>
                    </div>
                    <div>
                      <dt>Good for</dt>
                      <dd>{s.goodFor}</dd>
                    </div>
                    {s.duration && (
                      <div>
                        <dt>Duration</dt>
                        <dd>{s.duration}</dd>
                      </div>
                    )}
                    {s.price && (
                      <div>
                        <dt>Price</dt>
                        <dd>{s.price}</dd>
                      </div>
                    )}
                  </dl>
                  <a
                    className="link-arrow"
                    href={BOOKING_HREF}
                    data-service={s.id}
                    tabIndex={isCurrent ? 0 : -1}
                  >
                    Book this massage <span aria-hidden>→</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <button
          type="button"
          className="story-nav story-nav-next"
          onClick={goNext}
          aria-label="Next massage"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>

      {/* Mobile controls + subtle interaction hint */}
      <div className="story-footer">
        <div className="story-mobile-nav">
          <button type="button" className="story-nav-mobile" onClick={goPrev} aria-label="Previous massage">
            ← Prev
          </button>
          <span className="story-counter" aria-live="polite">
            0{active + 1} / 0{total}
          </span>
          <button type="button" className="story-nav-mobile" onClick={goNext} aria-label="Next massage">
            Next →
          </button>
        </div>
        <p className="story-hint">Tap photo sides or swipe to browse · Hold to pause</p>
      </div>
    </div>
  );
}
