/**
 * Page content, kept apart from the components.
 * Items marked PLACEHOLDER / TO CONFIRM need the business's sign-off
 * before publishing (see design.md §15).
 */
import type { StaticImageData } from "next/image";
import aromatherapy from "../public/images/service-aromatherapy.jpg";
import deepTissue from "../public/images/service-deep-tissue.jpg";
import hotStone from "../public/images/service-hot-stone.jpg";
import swedish from "../public/images/service-swedish.jpg";

export const brand = {
  name: "Lazuli Massage Therapy",
  shortName: "Lazuli",
  tagline: "Massage Therapy",
  closingLine: "A space to pause and unwind.",
};

/** Every booking button points here (the on-page booking form). */
export const BOOKING_HREF = "#book";

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Your visit", href: "#visit" },
  { label: "Our stone", href: "#stone" },
  { label: "FAQ", href: "#faq" },
  { label: "Book", href: "#book" },
];

export type ServiceIcon = "leaf" | "hand" | "stone" | "drop";

export type Service = {
  id: string;
  name: string;
  short: string;
  icon: ServiceIcon;
  pressure: string;
  goodFor: string;
  description: string;
  image: StaticImageData;
  alt: string;
  duration?: string; // TO CONFIRM: add once the business provides it
  price?: string; // TO CONFIRM: add once the business provides it
};

export const services: Service[] = [
  {
    id: "swedish",
    name: "Relaxing Swedish Massage",
    short: "Relaxing",
    icon: "leaf",
    pressure: "Light to medium",
    goodFor: "Unwinding and a first visit",
    description:
      "Long, flowing strokes and gentle kneading that help you slow down and let go of the day. A classic, calming choice if you simply want to relax.",
    image: swedish,
    alt: "A therapist's hands resting on a client's upper back, with soft white towels",
  },
  {
    id: "deep-tissue",
    name: "Deep Tissue Massage",
    short: "Deep tissue",
    icon: "hand",
    pressure: "Medium to firm",
    goodFor: "Those who prefer firmer pressure",
    description:
      "Slower, more focused pressure that works into the deeper layers of muscle. Ideal if a light massage never feels like enough.",
    image: deepTissue,
    alt: "A therapist applying firm, focused pressure to a client's back",
  },
  {
    id: "hot-stone",
    name: "Hot Stone Massage",
    short: "Hot stone",
    icon: "stone",
    pressure: "Light to medium",
    goodFor: "Warmth and deep calm",
    description:
      "Smooth, heated stones are placed on and glided along the body, adding a soothing warmth that makes the massage feel even more enveloping.",
    image: hotStone,
    alt: "A row of smooth black massage stones resting along a person's back",
  },
  {
    id: "aromatherapy",
    name: "Aromatherapy Massage",
    short: "Aromatherapy",
    icon: "drop",
    pressure: "Light to medium",
    goodFor: "A calm, sensory experience",
    description:
      "A gentle massage with essential oils chosen to your liking, for a fragrant, peaceful session that engages all your senses.",
    image: aromatherapy,
    alt: "A hand holding an amber bottle of massage oil",
  },
];

// TO CONFIRM: general massage etiquette; adjust to how the business works.
export const visitSteps = [
  {
    title: "Before you arrive",
    text: "Request your appointment with the form and we will confirm your day and time. Let us know about any injuries, allergies or pregnancy.",
  },
  {
    title: "When you arrive",
    text: "Arrive a few minutes early to settle in, and tell us what you would like from your session and which areas to focus on.",
  },
  {
    title: "During your massage",
    text: "Undress to your comfort level; you stay covered with a sheet except for the area being massaged. Ask for more or less pressure at any time.",
  },
  {
    title: "After your session",
    text: "Take your time getting up, have some water and enjoy the calm before heading back to your day.",
  },
];

// TO CONFIRM: answers reflect common practice; adjust to the business.
export const faqs = [
  {
    q: "Which massage should I choose?",
    a: "If you want to relax, the Swedish massage is a great start. Prefer firmer pressure? Try deep tissue. Hot stone adds warmth, and aromatherapy adds essential oils. Not sure? Choose \"Not sure yet\" in the form and we will help you decide.",
  },
  {
    q: "It's my first massage. What should I know?",
    a: "Nothing special is needed. Arrive a few minutes early, tell us your preferences, and remember you can ask us to adjust the pressure or pause at any time.",
  },
  {
    q: "What should I wear?",
    a: "Wear whatever is comfortable. You undress only to your comfort level, and you stay covered with a sheet except for the area being massaged.",
  },
  {
    q: "Should I tell you about health conditions?",
    a: "Yes. Please share any injuries, medical conditions, allergies (including to oils) or pregnancy before your session, so we can adapt it to you.",
  },
  {
    q: "How do I book, and when is my appointment confirmed?",
    a: "Send a request with the booking form below. We will contact you to confirm the day and time. Your appointment is booked once we confirm it.",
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
