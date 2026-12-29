"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import logo from "../../public/images/logo-mark.png";
import { brand, contact } from "../content";
import { type Lang, ui } from "../i18n";
import { OPEN_SPECIALS_EVENT } from "./OpeningSpecials";

/** "Opening soon" pop up. Shows on every load and reload, a moment after the page loads. */
export function OpeningSoon({ lang }: { lang: Lang }) {
  const t = ui[lang].soon;
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const t = window.setTimeout(() => ref.current?.showModal(), 900);
    return () => window.clearTimeout(t);
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      className="soon"
      aria-labelledby="soon-title"
      onClose={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="soon-body">
        <button type="button" className="soon-x" aria-label={t.close} onClick={close}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" fill="none" />
          </svg>
        </button>
        <Image className="soon-mark" src={logo} alt="" sizes="96px" />
        <p className="soon-eyebrow">{brand.name}</p>
        <h2 id="soon-title" className="soon-title">
          {t.title[0]}
          <em>{t.title[1]}</em>
        </h2>
        <p className="soon-text">{t.text}</p>
        <p className="soon-text soon-waitlist">{t.waitlist}</p>
        <p className="soon-license">{t.license}</p>
        <div className="soon-actions">
          {contact.phone && (
            <a className="btn btn-primary btn-sm" href={contact.phoneHref} onClick={close}>
              {t.call} {contact.phone}
            </a>
          )}
          <button
            type="button"
            className="btn btn-gold btn-sm"
            onClick={() => {
              close();
              window.dispatchEvent(new Event(OPEN_SPECIALS_EVENT));
            }}
          >
            {t.claim}
          </button>
        </div>
      </div>
    </dialog>
  );
}
