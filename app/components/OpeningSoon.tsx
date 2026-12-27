"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import logo from "../../public/images/logo-mark.png";
import { brand, contact, priceNote } from "../content";

/** "Opening soon" pop up. Shows on every load and reload, a moment after the page loads. */
export function OpeningSoon() {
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
        <button type="button" className="soon-x" aria-label="Close" onClick={close}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" fill="none" />
          </svg>
        </button>
        <Image className="soon-mark" src={logo} alt="" sizes="96px" />
        <p className="soon-eyebrow">{brand.name}</p>
        <h2 id="soon-title" className="soon-title">
          Opening <em>soon</em>
        </h2>
        <p className="soon-text">
          Thank you for stopping by. The doors open soon. Meanwhile, you can text or call to ask a question or save your
          spot.
        </p>
        <p className="soon-text soon-note">{priceNote}</p>
        <p className="soon-license">MM# to be determined</p>
        <div className="soon-actions">
          {contact.phone && (
            <a className="btn btn-primary btn-sm" href={contact.phoneHref} onClick={close}>
              Text or call {contact.phone}
            </a>
          )}
          <button type="button" className="btn btn-ghost btn-sm" onClick={close}>
            Explore the site
          </button>
        </div>
      </div>
    </dialog>
  );
}
