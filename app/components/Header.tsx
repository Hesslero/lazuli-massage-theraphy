"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import lapisTexture from "../../public/images/lapis-lazuli-texture.jpg";
import { BOOKING_HREF, brand, navLinks } from "../content";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const menuBtn = menuRef.current;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      menuBtn?.focus();
    };
  }, [open]);

  const close = () => setOpen(false);
  const pageLinks = navLinks.filter((l) => l.href !== BOOKING_HREF);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${open ? "drawer-open" : ""}`}>
      <div className="container header-inner">
        <a className="logo" href="#top" aria-label={`${brand.name}, home`}>
          <Image src={lapisTexture} alt="" sizes="40px" className="logo-stone" />
          <span>
            <strong>{brand.shortName}</strong>
            <small>{brand.tagline}</small>
          </span>
        </a>

        <nav className="header-nav" aria-label="Main navigation">
          {pageLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <a className="btn btn-primary btn-sm header-cta" href={BOOKING_HREF}>
          Book an appointment
        </a>

        <button
          ref={menuRef}
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="drawer"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
        >
          <i />
          <i />
          <i />
        </button>
      </div>

      <div className="drawer-backdrop" onClick={close} aria-hidden />
      <nav id="drawer" className="drawer" aria-label="Mobile navigation">
        <button ref={closeRef} type="button" className="drawer-close" onClick={close} aria-label="Close menu">
          ×
        </button>
        {pageLinks.map((l) => (
          <a key={l.href} href={l.href} onClick={close}>
            {l.label}
          </a>
        ))}
        <a className="btn btn-primary" href={BOOKING_HREF} onClick={close}>
          Book an appointment
        </a>
      </nav>
    </header>
  );
}
