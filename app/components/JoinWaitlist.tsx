"use client";

import { OPEN_SPECIALS_EVENT } from "./OpeningSpecials";

/** "Join the waitlist": opens the grand opening specials panel with its form. */
export function JoinWaitlist({ label, className }: { label: string; className: string }) {
  return (
    <button
      type="button"
      className={className}
      aria-controls="specials-panel"
      onClick={() => window.dispatchEvent(new Event(OPEN_SPECIALS_EVENT))}
    >
      {label}
    </button>
  );
}
