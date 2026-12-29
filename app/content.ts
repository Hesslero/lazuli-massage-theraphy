/**
 * Page content, kept apart from the components.
 * Source of truth: https://lazulimassagetherapy.amtamembers.com (read 2026-12-19).
 * Services and contact details come from there. Prices, packages and
 * enhancements come from her revised Price List (12/28/26).
 */
import type { StaticImageData } from "next/image";
import chair from "../public/images/service-chair.jpg";
import cupping from "../public/images/service-cupping.jpg";
import hotStone from "../public/images/service-hot-stone.jpg";
import lymphatic from "../public/images/service-lymphatic.jpg";
import mps from "../public/images/service-mps.jpg";
import mpsBack from "../public/images/service-mps-back.jpg";
import peppermint from "../public/images/service-peppermint.jpg";
import prenatal from "../public/images/service-prenatal.jpg";
import reflexology from "../public/images/service-reflexology.jpg";
import swedish from "../public/images/service-swedish.jpg";

export const brand = {
  name: "Lazuli Massage Therapy",
  shortName: "Lazuli",
  closingLine: "Unwind, relax, and leave feeling restored.",
};

export const therapist = {
  name: "Maria Elena Burgett",
  title: "LMT",
  license: "MA72858",
};

/** Credentials, from her site. */
export const aboutCredentials: { label: string; text: string }[] = [
  { label: "Graduate", text: "Florida College of Natural Health, Maitland, FL" },
  { label: "Member", text: "American Massage Therapy Association" },
  { label: "Bilingual", text: "English and Spanish" },
  { label: "Licensed", text: "Massage therapist, MA72858" },
];

/** Grand opening specials, shown in the side banner on the left. */
export const openingSpecials: { deal: string; text: string }[] = [
  { deal: "$50 off", text: "Lazuli Swedish Massage with MPS, for first time clients" },
  { deal: "20% off", text: "Swedish Massage with hot stones" },
  { deal: "10% off", text: "Cupping therapy plus Swedish Massage" },
];

/** Online booking on MassageBook. Every "Book" button opens it in a new tab. */
export const BOOKING_HREF =
  "https://www.massagebook.com/therapists/lazuli-massage-therapy-llc/widget/services?src=external";
export const bookingLink = { href: BOOKING_HREF, target: "_blank", rel: "noopener noreferrer" } as const;

/** The contact section on the page (phone, address, questions form). */
export const CONTACT_HREF = "#book";

export const navLinks = [
  { label: "About me", href: "#about" },
  { label: "Find your massage", href: "#find" },
  { label: "Services & rates", href: "#services" },
  { label: "Why Lazuli", href: "#why" },
  { label: "Ask a question", href: "#ask" },
  { label: "Contact", href: "#book" },
];

export type SocialIcon = "instagram" | "facebook";
export type ServiceIcon = "leaf" | "hand" | "stone" | "drop" | "heart" | "foot" | "spark" | "cup" | "chair";

/** Price in US dollars for a session of the given length; value = regular price, for packages. */
export type Rate = { minutes: number; price: number; value?: number };

export type Service = {
  id: string;
  name: string;
  short: string;
  icon: ServiceIcon;
  description: string;
  image: StaticImageData;
  alt: string;
  focus?: string; // object-position for the photo
  second?: { image: StaticImageData; alt: string; focus?: string }; // shown beside the first
  rates: Rate[]; // empty = price on request
  signature?: boolean; // one of the Lazuli Signature Services
};

export const services: Service[] = [
  // Lazuli Signature Services first, as on her price list.
  {
    id: "swedish",
    name: "Swedish Massage",
    short: "Swedish",
    icon: "leaf",
    signature: true,
    description:
      "A very relaxing and therapeutic style of bodywork. Oils or lotion are combined with rolling, kneading and percussion strokes to ease aches, lower stress and improve flexibility.",
    image: swedish,
    alt: "A therapist's hands massaging a client's upper back, with soft white towels",
    rates: [
      { minutes: 30, price: 55 },
      { minutes: 60, price: 90 },
      { minutes: 75, price: 105 },
      { minutes: 90, price: 120 },
    ],
  },
  {
    id: "mps",
    name: "Swedish Massage with MPS",
    short: "MPS",
    icon: "spark",
    signature: true,
    description:
      "Microcurrent Point Stimulation combines the principles of acupuncture, trigger point and neuromuscular therapies with gentle microcurrent, applied to specific points alongside a Swedish massage.",
    image: mps,
    alt: "A therapist holding a microcurrent device against a client's lower back",
    focus: "60% 35%",
    second: {
      image: mpsBack,
      alt: "Two microcurrent devices applied to points on a client's lower back",
      focus: "50% 55%",
    },
    rates: [
      { minutes: 60, price: 140 },
      { minutes: 75, price: 155 },
      { minutes: 90, price: 175 },
    ],
  },
  {
    id: "cupping",
    name: "Swedish Massage with Cupping",
    short: "Cupping",
    icon: "cup",
    signature: true,
    description:
      "Cups create a gentle vacuum on the skin, often together with other massage techniques. It may help with muscular tightness, range of motion and circulation.",
    image: cupping,
    alt: "A therapist placing a glass cup on a client's back",
    focus: "60% 50%",
    rates: [
      { minutes: 60, price: 105 },
      { minutes: 75, price: 125 },
      { minutes: 90, price: 145 },
    ],
  },
  {
    id: "hotstone",
    name: "Swedish Massage with Hot Stones or Aromatherapy",
    short: "Hot stones",
    icon: "stone",
    description:
      "Your Swedish massage with your choice of warm stones or the soothing scents of aromatherapy, for an even deeper sense of relaxation.",
    image: hotStone,
    alt: "Smooth black massage stones lined up along a client's back",
    rates: [
      { minutes: 60, price: 110 },
      { minutes: 75, price: 125 },
      { minutes: 90, price: 145 },
    ],
  },
  {
    id: "prenatal",
    name: "Prenatal Massage",
    short: "Prenatal",
    icon: "heart",
    description:
      "Bodywork designed specifically for expecting mothers. Specially developed techniques help release the discomfort that comes with pregnancy and support easier breathing and relaxation.",
    image: prenatal,
    alt: "An expecting mother resting her hands around her belly",
    focus: "30% 50%",
    rates: [
      { minutes: 30, price: 65 },
      { minutes: 60, price: 110 },
      { minutes: 75, price: 125 },
      { minutes: 90, price: 145 },
    ],
  },
  {
    id: "reflexology",
    name: "Feet Reflexology",
    short: "Reflexology",
    icon: "foot",
    description:
      "A focused massage that applies pressure to specific points in the feet, to increase relaxation and reduce tension. Perfect if you prefer an alternative to a full body massage.",
    image: reflexology,
    alt: "A therapist pressing points on the sole of a client's foot",
    rates: [
      { minutes: 30, price: 45 },
      { minutes: 60, price: 85 },
    ],
  },
  {
    id: "lymphatic",
    name: "Manual Lymphatic Drainage",
    short: "Lymphatic",
    icon: "drop",
    description:
      "Unlike traditional massage, it uses light, rhythmic pressure to gently move lymph through the body, especially in swollen areas.",
    image: lymphatic,
    alt: "A therapist's hands working gently along a client's leg",
    rates: [
      { minutes: 60, price: 125 },
      { minutes: 90, price: 155 },
    ],
  },
  {
    id: "peppermint",
    name: "Peppermint Head-to-Toe Renewal",
    short: "Head to toe",
    icon: "hand",
    description:
      "A refreshing peppermint scalp massage, gentle hand exfoliation, and a soothing foot scrub and massage. A beautiful combination designed to pamper you from head to toe.",
    image: peppermint,
    alt: "A woman with her eyes closed enjoying a head massage",
    focus: "40% 60%",
    rates: [{ minutes: 40, price: 60 }],
  },
  {
    id: "chair",
    name: "Corporate Chair Massage",
    short: "Chair",
    icon: "chair",
    description:
      "I bring a specialized ergonomic chair to your home or workplace. Sessions are done over your clothing and are usually shorter, so they fit into a busy schedule.",
    image: chair,
    alt: "A man in a shirt receiving a shoulder massage in a massage chair",
    focus: "65% 50%",
    rates: [],
  },
];

/** What a visitor may be looking for, matched to what the site says each service is for. */
export const needs: { label: string; service: string }[] = [
  { label: "Relax and lower stress", service: "swedish" },
  { label: "Loosen tight muscles", service: "cupping" },
  { label: "Ease pregnancy discomfort", service: "prenatal" },
  { label: "Care for my feet", service: "reflexology" },
  { label: "Work on specific points", service: "mps" },
  { label: "Have a light, gentle touch", service: "lymphatic" },
  { label: "Enjoy warm stones or aromas", service: "hotstone" },
  { label: "Be pampered head to toe", service: "peppermint" },
  { label: "Have it at home or work", service: "chair" },
];

export type Package = { services: string[]; name: string; detail: string; rates: Rate[] };

export const packages: Package[] = [
  {
    services: ["swedish", "hotstone"],
    name: "3 Swedish massages",
    detail: "with aromatherapy",
    rates: [
      { minutes: 60, price: 270, value: 300 },
      { minutes: 75, price: 310, value: 345 },
      { minutes: 90, price: 350, value: 370 },
    ],
  },
  {
    services: ["swedish", "hotstone", "cupping"],
    name: "3 Swedish massages",
    detail: "with hot stones or cupping",
    rates: [
      { minutes: 60, price: 285, value: 330 },
      { minutes: 75, price: 340, value: 375 },
      { minutes: 90, price: 390, value: 435 },
    ],
  },
  {
    services: ["prenatal"],
    name: "2 prenatal massages",
    detail: "for expecting mothers",
    rates: [
      { minutes: 60, price: 190, value: 220 },
      { minutes: 75, price: 220, value: 250 },
      { minutes: 90, price: 250, value: 290 },
    ],
  },
  {
    services: ["lymphatic"],
    name: "2 lymphatic massages",
    detail: "manual lymphatic drainage",
    rates: [
      { minutes: 60, price: 220, value: 250 },
      { minutes: 90, price: 280, value: 310 },
    ],
  },
];

export const enhancements = {
  minutes: 15,
  price: 20,
  // Descriptions from her MassageBook service menu (add-ons).
  items: [
    {
      name: "Essential Oil Scalp Renewal",
      description:
        "Relax and unwind with a soothing scalp massage featuring aromatic essential oils. This refreshing treatment helps ease tension, nourish the scalp, and calm the mind while providing a peaceful escape from everyday stress. A little luxury, a lot of relaxation!",
    },
    {
      name: "Silky Hands Renewal",
      description:
        "Pamper your hands with a luxurious exfoliating scrub that gently removes dry, dull skin, leaving them feeling soft, smooth, and refreshed. Followed by a soothing hand massage with nourishing moisturizer to hydrate the skin, ease tension, and restore a silky-smooth feel. A little touch of luxury for hands that deserve extra care.",
    },
    {
      name: "Sole Serenity",
      description:
        "Give your feet the pampering they deserve with a refreshing exfoliating foot scrub that gently removes dry skin, leaving them feeling soft, smooth, and renewed. Enjoy a soothing foot massage with nourishing moisturizer to ease tension, relax tired feet, and provide a comforting sense of well-being. A blissful escape from the ground up!",
    },
    {
      name: "Aromatherapy Escape",
      description:
        "Enhance your relaxation experience with the soothing aromas of carefully selected essential oils. Enjoy a calming sensory journey that helps ease tension, quiet the mind, and promote a deep sense of tranquility. Breathe in. Let go. Drift away.",
    },
    { name: "Lavender, Vitamin C, Tea Tree Foot Scrub and massage", description: null as string | null },
  ],
};

export const visitSteps = [
  {
    title: "Choose your session",
    text: "Look through the services and rates and pick what you need, whether that is relief from chronic tension or simply time to unwind.",
  },
  {
    title: "Send me a note",
    text: "Text or call me to book and tell me which massage you would like and when suits you. Questions are welcome through the form.",
  },
  {
    title: "I call you back",
    text: "I will reach out by phone to confirm your appointment details and answer all your questions before you arrive.",
  },
  {
    title: "Come and unwind",
    text: "I tailor the session to your specific needs, in a welcoming space where you can completely relax.",
  },
];

export const faqs = [
  {
    q: "How do I book an appointment?",
    a: "Text or call me at (407) 588-7346 to book your appointment. For questions, you can also use the contact form.",
  },
  {
    q: "What are your hours?",
    a: "I work by appointment only, every day of the week from Sunday to Saturday.",
  },
  {
    q: "How long are the sessions?",
    a: "From 30 to 90 minutes, depending on the massage. Every length and price is listed under Services & rates.",
  },
  {
    q: "Can I add something extra to my session?",
    a: `Yes. Each enhancement adds ${enhancements.minutes} minutes for $${enhancements.price}: ${enhancements.items.join(", ")}.`,
  },
  {
    q: "Where are you located?",
    a: "At 7000 Forest City Road, #100, Room #1, Orlando, FL 32810.",
  },
  {
    q: "Do you speak Spanish?",
    a: "Yes, I am bilingual in English and Spanish. ¡Hablo español!",
  },
  {
    q: "Do you offer massage during pregnancy?",
    a: "Yes. Prenatal Massage is designed specifically for expecting mothers, with sessions from 30 to 90 minutes and a package of two.",
  },
  {
    q: "Can you come to my home or workplace?",
    a: "Yes, for chair massage. I bring a specialized ergonomic chair to you, and the massage is done over your clothing.",
  },
];

/** Contact channels. Leave a value as null to hide it. */
export const contact = {
  whatsapp: null as string | null, // digits only, with country code
  phone: "(407) 588-7346" as string | null,
  phoneHref: "tel:+14075887346",
  email: null as string | null,
  address: "7000 Forest City Road, #100, Room #1, Orlando, FL 32810" as string | null,
  mapHref: "https://www.google.com/maps/search/?api=1&query=7000+Forest+City+Road+%23100+Orlando+FL+32810",
  hours: "By appointment only, Sunday to Saturday" as string | null,
};

/** Social media. Paste the full profile link in href; null shows "Link coming soon". */
export const social: { name: string; icon: SocialIcon; cta: string; href: string | null }[] = [
  { name: "Instagram", icon: "instagram", cta: "Follow on Instagram", href: "https://www.instagram.com/lazulimassage/" },
  { name: "Facebook", icon: "facebook", cta: "Follow on Facebook", href: null },
];
