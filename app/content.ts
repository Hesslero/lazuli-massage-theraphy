/**
 * Page content, kept apart from the components.
 * Everything marked PLACEHOLDER must be replaced with confirmed
 * business information before publishing (see design.md §15).
 */

export const brand = {
  name: "Lazuli Massage Therapy",
  shortName: "Lazuli", // large part of the text logo
  tagline: "Massage Therapy", // small line under it
  closingLine: "A space to pause and unwind.",
};

/**
 * PLACEHOLDER: the real booking destination (booking URL or WhatsApp link)
 * is not known yet. Every "Book an appointment" button points here, so
 * changing this one value updates all CTAs. Until then it scrolls to the form.
 */
export const BOOKING_HREF = "#contact";

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Benefits", href: "#benefits" },
  { label: "Contact", href: "#contact" },
];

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

export const benefits = [
  {
    icon: "moon",
    title: "A moment for yourself",
    text: "Time set aside just for you, away from the everyday routine.",
  },
  {
    icon: "leaf",
    title: "A calm environment",
    text: "A serene, welcoming space designed to help you feel at ease.",
  },
  {
    icon: "hand",
    title: "Tailored to you",
    text: "Each session is adapted to your preferences.",
  },
] as const;

/**
 * PLACEHOLDER: contact channels. Leave a value as null to hide it;
 * only publish channels the business actually uses.
 */
export const contact = {
  whatsapp: null as string | null, // digits only, with country code
  phone: null as string | null,
  address: null as string | null,
  hours: null as string | null,
  instagram: null as string | null,
};
