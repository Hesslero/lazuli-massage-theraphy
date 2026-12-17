"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import lapisTexture from "../../public/images/lapis-lazuli-texture.jpg";
import { BOOKING_HREF, brand, navLinks } from "../content";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={`site-header ${scrolled ? "is-scrolled" : ""} ${open ? "menu-open" : ""}`}
    >
      <a className="brand" href="#top" aria-label={`${brand.name}, home`}>
        <Image src={lapisTexture} alt="" sizes="44px" className="brand-stone" />
        <span>
          <strong>{brand.shortName}</strong>
          <small>{brand.tagline}</small>
        </span>
      </a>

      <nav className="main-nav" aria-label="Main navigation">
        {navLinks.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>

      <a className="header-cta" href={BOOKING_HREF}>
        Book an appointment <span className="arrow-dot" aria-hidden>↗</span>
      </a>

      <button
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
      >
        <i />
        <i />
      </button>

      <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile navigation">
        {navLinks.map((l) => (
          <a key={l.href} href={l.href} onClick={close}>
            {l.label}
          </a>
        ))}
        <a className="pill-link light" href={BOOKING_HREF} onClick={close}>
          Book an appointment <span aria-hidden>↗</span>
        </a>
      </nav>
    </header>
  );
}
