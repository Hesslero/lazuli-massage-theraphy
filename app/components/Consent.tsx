"use client";

import { GoogleTagManager } from "@next/third-parties/google";
import { useEffect, useState } from "react";
import { GTM_CONTAINER_ID } from "../content";
import { type Lang, pagePath, ui } from "../i18n";

const STORAGE_KEY = "lazuli-cookie-consent";
const OPEN_EVENT = "lazuli:cookie-settings";
type Choice = "granted" | "denied";

declare global {
  interface Navigator {
    globalPrivacyControl?: boolean;
  }
}

function readChoice(): Choice | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v === "granted" || v === "denied") return v;
  } catch {}
  // A Global Privacy Control signal counts as "decline" until the visitor chooses otherwise.
  return navigator.globalPrivacyControl ? "denied" : null;
}

/** Remove Google Analytics cookies after a visitor withdraws consent. */
function clearAnalyticsCookies() {
  const host = location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  document.cookie.split(";").forEach((c) => {
    const name = c.split("=")[0].trim();
    if (!name.startsWith("_ga")) return;
    domains.forEach((d) => {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
    });
  });
}

/** Same call shape as gtag(): Google tags read the arguments object from the dataLayer. */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function gtag(..._args: unknown[]) {
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer?.push(arguments);
}

/**
 * Cookie consent and Google Tag Manager (which loads Google Analytics).
 * Nothing is loaded until the visitor accepts.
 * Without GTM_CONTAINER_ID there is nothing to consent to, so nothing shows.
 */
export function Consent({ lang }: { lang: Lang }) {
  const t = ui[lang].consent;
  const [choice, setChoice] = useState<Choice | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!GTM_CONTAINER_ID) return;
    const c = readChoice();
    // Reading localStorage is only possible after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setChoice(c);
    setOpen(c === null);
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  if (!GTM_CONTAINER_ID) return null;

  const decide = (c: Choice) => {
    try {
      localStorage.setItem(STORAGE_KEY, c);
    } catch {}
    if (c === "denied" && choice === "granted") {
      gtag("consent", "update", { analytics_storage: "denied", ad_storage: "denied" });
      clearAnalyticsCookies();
    }
    setChoice(c);
    setOpen(false);
  };

  return (
    <>
      {choice === "granted" && <GoogleTagManager gtmId={GTM_CONTAINER_ID} />}
      {open && (
        <section className="consent" role="region" aria-label={t.label}>
          <p>
            {t.text} <a href={pagePath(lang, "privacy")}>{t.policy}</a>
          </p>
          <div className="consent-actions">
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => decide("denied")}>
              {t.decline}
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => decide("granted")}>
              {t.accept}
            </button>
          </div>
        </section>
      )}
    </>
  );
}

/** "Cookie settings" link in the footer: shows the consent banner again. */
export function CookieSettings({ label }: { label: string }) {
  if (!GTM_CONTAINER_ID) return null;
  return (
    <button type="button" className="footer-legal-btn" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      {label}
    </button>
  );
}
