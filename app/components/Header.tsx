"use client";

import { animate, stagger } from "animejs";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import lapisTexture from "../../public/images/lapis-lazuli-texture.jpg";
import { BOOKING_HREF, brand, navLinks } from "../content";

const pageLinks = navLinks.filter((l) => l.href !== BOOKING_HREF);

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <a className="logo" href="#top" aria-label={`${brand.name}, home`} onClick={onClick}>
      <span className="logo-stone">
        <Image src={lapisTexture} alt="" sizes="44px" />
      </span>
      <span className="logo-text">
        <strong>{brand.shortName}</strong>
        <small>{brand.tagline}</small>
      </span>
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [indicator, setIndicator] = useState({ x: 0, w: 0, on: false });

  const menuRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  // Entrance: header items drop in one after another. Runs here (not in
  // Motion) so the header never depends on another component to show up.
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>(".site-header [data-anim='nav']");
    if (reduceMotion()) {
      items.forEach((el) => (el.style.opacity = "1"));
      return;
    }
    const a = animate(items, {
      opacity: [0, 1],
      y: [-18, 0],
      duration: 800,
      delay: stagger(70),
      ease: "out(4)",
    });
    return () => {
      a.revert();
      items.forEach((el) => (el.style.opacity = "1"));
    };
  }, []);

  // Solid floating bar once the page leaves the top of the hero.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll spy: highlight the section in the middle of the viewport.
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    const onTop = () => window.scrollY < 200 && setActive(null);
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, []);

  // Move the gold line under a link (hovered, or else the active one).
  const moveTo = useCallback((href: string | null) => {
    const link = href ? navRef.current?.querySelector<HTMLElement>(`a[href="${href}"]`) : null;
    setIndicator((prev) =>
      link ? { x: link.offsetLeft, w: link.offsetWidth, on: true } : { ...prev, on: false },
    );
  }, []);

  useEffect(() => {
    moveTo(active);
    const onResize = () => moveTo(active);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [active, moveTo]);

  // Drawer: lock scroll, manage focus, close on Escape, stagger links in.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const menuBtn = menuRef.current;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);

    const items = drawerRef.current?.querySelectorAll(".drawer-links li, .drawer-foot");
    if (items && !reduceMotion()) {
      animate(items, {
        opacity: [0, 1],
        x: [40, 0],
        duration: 700,
        delay: stagger(70, { start: 120 }),
        ease: "out(4)",
      });
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      menuBtn?.focus();
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " drawer-open" : ""}`}>
      <div className="container header-inner">
        <div data-anim="nav">
          <Logo />
        </div>

        <nav
          ref={navRef}
          className="header-nav"
          aria-label="Main navigation"
          onMouseLeave={() => moveTo(active)}
        >
          {pageLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-anim="nav"
              aria-current={active === l.href ? "location" : undefined}
              onMouseEnter={() => moveTo(l.href)}
              onFocus={() => moveTo(l.href)}
              onBlur={() => moveTo(active)}
            >
              {l.label}
            </a>
          ))}
          <span
            className="nav-indicator"
            aria-hidden
            style={{
              transform: `translateX(${indicator.x}px)`,
              width: indicator.w,
              opacity: indicator.on ? 1 : 0,
            }}
          />
        </nav>

        <a className="btn btn-primary btn-sm header-cta" href={BOOKING_HREF} data-anim="nav" data-magnetic>
          Book a massage
          <span aria-hidden className="header-cta-arrow">
            →
          </span>
        </a>

        <button
          ref={menuRef}
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="drawer"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
          data-anim="nav"
        >
          <i />
          <i />
          <i />
        </button>
      </div>

      <div className="drawer-backdrop" onClick={close} aria-hidden />
      <nav id="drawer" ref={drawerRef} className="drawer" aria-label="Mobile navigation">
        <Image src={lapisTexture} alt="" fill sizes="420px" className="drawer-texture" />
        <div className="drawer-top">
          <Logo onClick={close} />
          <button
            ref={closeRef}
            type="button"
            className="drawer-close"
            onClick={close}
            aria-label="Close menu"
          >
            <span aria-hidden>×</span>
          </button>
        </div>

        <ol className="drawer-links">
          {pageLinks.map((l, i) => (
            <li key={l.href}>
              <a href={l.href} onClick={close} aria-current={active === l.href ? "location" : undefined}>
                <span className="drawer-num">0{i + 1}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ol>

        <div className="drawer-foot">
          <a className="btn btn-primary" href={BOOKING_HREF} onClick={close}>
            Book a massage
          </a>
          <p>{brand.closingLine}</p>
        </div>
      </nav>
    </header>
  );
}
