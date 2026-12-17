"use client";

import { useEffect, useState } from "react";
import { BOOKING_HREF, brand, navLinks } from "../content";
import { Logo } from "./Logo";
import { ButtonLink } from "./Button";
import { CloseIcon, MenuIcon } from "./Icons";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 bg-white/95 backdrop-blur transition-shadow ${
        scrolled ? "shadow-[0_1px_0_rgba(18,59,104,0.08)]" : ""
      }`}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-6">
        <a
          href="#home"
          aria-label={`${brand.name}, home`}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lapis"
        >
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-sm text-midnight/80 transition-colors hover:text-royal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lapis"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <ButtonLink href={BOOKING_HREF} className="h-10 px-5 text-sm">
            Book an appointment
          </ButtonLink>
        </nav>

        <button
          type="button"
          className="-mr-2 rounded-md p-2 text-lapis focus-visible:outline-2 focus-visible:outline-lapis md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* MobileNavigation */}
      <nav
        id="mobile-nav"
        aria-label="Main (mobile)"
        hidden={!open}
        className="border-t border-lapis/10 bg-white px-6 pb-6 md:hidden"
      >
        <ul className="flex flex-col py-2">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-base text-midnight focus-visible:outline-2 focus-visible:outline-lapis"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <ButtonLink
          href={BOOKING_HREF}
          onClick={() => setOpen(false)}
          className="w-full"
        >
          Book an appointment
        </ButtonLink>
      </nav>
    </header>
  );
}
