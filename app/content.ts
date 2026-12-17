/**
 * Page content, kept apart from the components.
 * Everything marked PLACEHOLDER must be replaced with confirmed
 * business information before publishing (see design.md §15).
 */

export const brand = {
  name: "Lazuli Massage Therapy",
  shortName: "Lazuli",
  tagline: "Massage Therapy",
  closingLine: "A space to pause and unwind.",
};

/**
 * PLACEHOLDER: the real booking destination (booking URL or WhatsApp link)
 * is not known yet. Every booking button points here, so changing this one
 * value updates all CTAs. Until then it scrolls to the booking form.
 */
export const BOOKING_HREF = "#book";

export const navLinks = [
  { label: "The visit", href: "#visit" },
  { label: "Services", href: "#services" },
  { label: "Our stone", href: "#stone" },
  { label: "Book", href: "#book" },
];

export const steps = [
  {
    icon: "calendar",
    title: "Book your visit",
    text: "Reach out and choose a day and time that works for you.",
  },
  {
    icon: "leaf",
    title: "Arrive and settle in",
    text: "Take a moment to unwind in a calm, welcoming space.",
  },
  {
    icon: "hand",
    title: "Share your preferences",
    text: "Tell us what you would like, so the session feels like your own.",
  },
  {
    icon: "moon",
    title: "Take your time",
    text: "Enjoy a moment set aside just for you, without rushing.",
  },
] as const;

export type Service = {
  name: string;
  description: string;
  duration?: string; // only if provided by the business
  price?: string; // only if confirmed
};

// PLACEHOLDER: replace with the massages the business actually offers.
export const services: Service[] = [
  {
    name: "Service 1 (to be confirmed)",
    description:
      "A short description of this massage. To be completed with the business's details.",
  },
  {
    name: "Service 2 (to be confirmed)",
    description:
      "A short description of this massage. To be completed with the business's details.",
  },
  {
    name: "Service 3 (to be confirmed)",
    description:
      "A short description of this massage. To be completed with the business's details.",
  },
];

/**
 * PLACEHOLDER: contact channels. Leave a value as null to hide it;
 * only publish channels the business actually uses.
 */
export const contact = {
  whatsapp: null as string | null, // digits only, with country code
  phone: null as string | null,
  email: null as string | null,
  address: null as string | null,
  hours: null as string | null,
  instagram: null as string | null,
};
