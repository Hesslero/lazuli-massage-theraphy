/**
 * Page content, kept apart from the components.
 * Source of truth: https://lazulimassagetherapy.amtamembers.com (read 2026-12-19).
 * Services and contact details come from there. Prices, packages and
 * enhancements come from her revised Price List (12/28/26). Enhancement
 * descriptions come from her MassageBook service menu.
 *
 * Every visible text is a pair { en, es }: see app/i18n.ts.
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
import type { L } from "./i18n";

export const brand = {
  name: "Lazuli Massage Therapy",
  shortName: "Lazuli",
  closingLine: {
    en: "Unwind, relax, and leave feeling restored.",
    es: "Desconéctate, relájate y recupera tu bienestar.",
  } as L,
};

export const therapist = {
  name: "Maria Elena Burgett",
  title: "LMT",
  license: "MA72858",
};

/** Credentials, from her site. */
export const aboutCredentials: { label: L; text: L }[] = [
  {
    label: { en: "Graduate", es: "Graduada" },
    text: { en: "Florida College of Natural Health, Maitland, FL", es: "Florida College of Natural Health, Maitland, FL" },
  },
  {
    label: { en: "Member", es: "Miembro" },
    text: { en: "American Massage Therapy Association", es: "American Massage Therapy Association" },
  },
  {
    label: { en: "Bilingual", es: "Bilingüe" },
    text: { en: "English and Spanish", es: "Inglés y español" },
  },
  {
    label: { en: "Licensed", es: "Licenciada" },
    text: { en: "Massage therapist, MA72858", es: "Terapeuta de masaje, MA72858" },
  },
];

/** Grand opening specials, shown in the side banner on the left. */
export const openingSpecials: { id: string; deal: L; text: L }[] = [
  {
    id: "mps-50",
    deal: { en: "$50 off", es: "$50 de descuento" },
    text: {
      en: "Lazuli Swedish Massage with MPS, for first time clients",
      es: "Masaje sueco Lazuli con MPS, para clientes nuevos",
    },
  },
  {
    id: "rest-20",
    deal: { en: "20% off", es: "20% de descuento" },
    text: { en: "For the rest of the sessions", es: "En el resto de las sesiones" },
  },
];

/** The business behind the site, as named in the legal pages. */
export const legalEntity = {
  name: "Lazuli Massage Therapy LLC",
  /** Where privacy requests go (the same inbox that receives the forms). */
  email: "booklazulimassage@gmail.com",
};

/**
 * Google Tag Manager container ("GTM-XXXXXXX"), public by design. Google Analytics is
 * configured inside this container. Empty = no tags and no cookie banner.
 * Tag Manager only loads after the visitor accepts cookies.
 */
export const GTM_CONTAINER_ID = "GTM-KBTW5MS9";

/** Online booking on MassageBook. Every "Book" button opens it in a new tab. */
export const BOOKING_HREF =
  "https://www.massagebook.com/therapists/lazuli-massage-therapy-llc/widget/services?src=external";
export const bookingLink = { href: BOOKING_HREF, target: "_blank", rel: "noopener noreferrer" } as const;

/** The contact section on the page (phone, address, questions form). */
export const CONTACT_HREF = "#book";

export const navLinks: { label: L; href: string }[] = [
  { label: { en: "About me", es: "Sobre mí" }, href: "#about" },
  { label: { en: "Find your massage", es: "Encuentra tu masaje" }, href: "#find" },
  { label: { en: "Services & rates", es: "Servicios y precios" }, href: "#services" },
  { label: { en: "Why Lazuli", es: "Por qué Lazuli" }, href: "#why" },
  { label: { en: "Ask a question", es: "Haz una pregunta" }, href: "#ask" },
  { label: { en: "Contact", es: "Contacto" }, href: "#book" },
];

export type SocialIcon = "instagram" | "facebook";
export type ServiceIcon = "leaf" | "hand" | "stone" | "drop" | "heart" | "foot" | "spark" | "cup" | "chair";

/** Price in US dollars for a session of the given length; value = regular price, for packages. */
export type Rate = { minutes: number; price: number; value?: number };

type Photo = { image: StaticImageData; alt: L; focus?: string };

export type Service = {
  id: string;
  name: L;
  short: L;
  icon: ServiceIcon;
  description: L;
  image: StaticImageData;
  alt: L;
  focus?: string; // object-position for the photo
  second?: Photo; // shown beside the first
  rates: Rate[]; // empty = price on request
  signature?: boolean; // one of the Lazuli Signature Services
};

export const services: Service[] = [
  // Lazuli Signature Services first, as on her price list.
  {
    id: "swedish",
    name: { en: "Swedish Massage", es: "Masaje sueco" },
    short: { en: "Swedish", es: "Sueco" },
    icon: "leaf",
    signature: true,
    description: {
      en: "A very relaxing and therapeutic style of bodywork. Oils or lotion are combined with rolling, kneading and percussion strokes to ease aches, lower stress and improve flexibility.",
      es: "Un estilo de masaje muy relajante y terapéutico. Se combinan aceites o loción con movimientos de rodamiento, amasado y percusión para aliviar dolores, reducir el estrés y mejorar la flexibilidad.",
    },
    image: swedish,
    alt: {
      en: "A therapist's hands massaging a client's upper back, with soft white towels",
      es: "Las manos de una terapeuta masajeando la parte alta de la espalda de una clienta, con toallas blancas",
    },
    rates: [
      { minutes: 30, price: 55 },
      { minutes: 60, price: 90 },
      { minutes: 75, price: 105 },
      { minutes: 90, price: 120 },
    ],
  },
  {
    id: "mps",
    name: { en: "Swedish Massage with MPS", es: "Masaje sueco con MPS" },
    short: { en: "MPS", es: "MPS" },
    icon: "spark",
    signature: true,
    description: {
      en: "Microcurrent Point Stimulation combines the principles of acupuncture, trigger point and neuromuscular therapies with gentle microcurrent, applied to specific points alongside a Swedish massage.",
      es: "La Estimulación de Puntos con Microcorriente (MPS) combina los principios de la acupuntura y de las terapias de puntos gatillo y neuromuscular con una microcorriente suave, aplicada en puntos específicos junto con un masaje sueco.",
    },
    image: mps,
    alt: {
      en: "A therapist holding a microcurrent device against a client's lower back",
      es: "Una terapeuta sosteniendo un aparato de microcorriente sobre la espalda baja de una clienta",
    },
    focus: "60% 35%",
    second: {
      image: mpsBack,
      alt: {
        en: "Two microcurrent devices applied to points on a client's lower back",
        es: "Dos aparatos de microcorriente aplicados en puntos de la espalda baja de una clienta",
      },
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
    name: { en: "Swedish Massage with Cupping", es: "Masaje sueco con ventosas" },
    short: { en: "Cupping", es: "Ventosas" },
    icon: "cup",
    signature: true,
    description: {
      en: "Cups create a gentle vacuum on the skin, often together with other massage techniques. It may help with muscular tightness, range of motion and circulation.",
      es: "Las ventosas crean un vacío suave sobre la piel, a menudo junto con otras técnicas de masaje. Pueden ayudar con la tensión muscular, la movilidad y la circulación.",
    },
    image: cupping,
    alt: {
      en: "A therapist placing a glass cup on a client's back",
      es: "Una terapeuta colocando una ventosa de vidrio en la espalda de una clienta",
    },
    focus: "60% 50%",
    rates: [
      { minutes: 60, price: 105 },
      { minutes: 75, price: 125 },
      { minutes: 90, price: 145 },
    ],
  },
  {
    id: "hotstone",
    name: {
      en: "Swedish Massage with Hot Stones or Aromatherapy",
      es: "Masaje sueco con piedras calientes o aromaterapia",
    },
    short: { en: "Hot stones", es: "Piedras calientes" },
    icon: "stone",
    description: {
      en: "Your Swedish massage with your choice of warm stones or the soothing scents of aromatherapy, for an even deeper sense of relaxation.",
      es: "Tu masaje sueco con piedras calientes o con los aromas relajantes de la aromaterapia, a tu elección, para una relajación todavía más profunda.",
    },
    image: hotStone,
    alt: {
      en: "Smooth black massage stones lined up along a client's back",
      es: "Piedras negras de masaje alineadas sobre la espalda de una clienta",
    },
    rates: [
      { minutes: 60, price: 110 },
      { minutes: 75, price: 125 },
      { minutes: 90, price: 145 },
    ],
  },
  {
    id: "prenatal",
    name: { en: "Prenatal Massage", es: "Masaje prenatal" },
    short: { en: "Prenatal", es: "Prenatal" },
    icon: "heart",
    description: {
      en: "Bodywork designed specifically for expecting mothers. Specially developed techniques help release the discomfort that comes with pregnancy and support easier breathing and relaxation.",
      es: "Un masaje pensado especialmente para futuras mamás. Sus técnicas especiales ayudan a aliviar las molestias del embarazo y favorecen una respiración más fácil y la relajación.",
    },
    image: prenatal,
    alt: {
      en: "An expecting mother resting her hands around her belly",
      es: "Una futura mamá con las manos alrededor de su vientre",
    },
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
    name: { en: "Feet Reflexology", es: "Reflexología de pies" },
    short: { en: "Reflexology", es: "Reflexología" },
    icon: "foot",
    description: {
      en: "A focused massage that applies pressure to specific points in the feet, to increase relaxation and reduce tension. Perfect if you prefer an alternative to a full body massage.",
      es: "Un masaje enfocado que aplica presión en puntos específicos de los pies para aumentar la relajación y reducir la tensión. Perfecto si prefieres una alternativa al masaje de cuerpo completo.",
    },
    image: reflexology,
    alt: {
      en: "A therapist pressing points on the sole of a client's foot",
      es: "Una terapeuta presionando puntos en la planta del pie de una clienta",
    },
    rates: [
      { minutes: 30, price: 45 },
      { minutes: 60, price: 85 },
    ],
  },
  {
    id: "lymphatic",
    name: { en: "Manual Lymphatic Drainage", es: "Drenaje linfático manual" },
    short: { en: "Lymphatic", es: "Linfático" },
    icon: "drop",
    description: {
      en: "Unlike traditional massage, it uses light, rhythmic pressure to gently move lymph through the body, especially in swollen areas.",
      es: "A diferencia del masaje tradicional, usa una presión ligera y rítmica para mover suavemente la linfa por el cuerpo, sobre todo en las zonas inflamadas.",
    },
    image: lymphatic,
    alt: {
      en: "A therapist's hands working gently along a client's leg",
      es: "Las manos de una terapeuta trabajando suavemente a lo largo de la pierna de una clienta",
    },
    rates: [
      { minutes: 60, price: 125 },
      { minutes: 90, price: 155 },
    ],
  },
  {
    id: "peppermint",
    name: { en: "Peppermint Head-to-Toe Renewal", es: "Renovación de pies a cabeza con menta" },
    short: { en: "Head to toe", es: "De pies a cabeza" },
    icon: "hand",
    description: {
      en: "A refreshing peppermint scalp massage, gentle hand exfoliation, and a soothing foot scrub and massage. A beautiful combination designed to pamper you from head to toe.",
      es: "Un refrescante masaje del cuero cabelludo con menta, una exfoliación suave de manos y una exfoliación y masaje relajante de pies. Una hermosa combinación pensada para consentirte de pies a cabeza.",
    },
    image: peppermint,
    alt: {
      en: "A woman with her eyes closed enjoying a head massage",
      es: "Una mujer con los ojos cerrados disfrutando de un masaje en la cabeza",
    },
    focus: "40% 60%",
    rates: [{ minutes: 40, price: 60 }],
  },
  {
    id: "chair",
    name: { en: "Corporate Chair Massage", es: "Masaje en silla para empresas" },
    short: { en: "Chair", es: "Silla" },
    icon: "chair",
    description: {
      en: "I bring a specialized ergonomic chair to your home or workplace. Sessions are done over your clothing and are usually shorter, so they fit into a busy schedule.",
      es: "Llevo una silla ergonómica especial a tu casa o lugar de trabajo. Las sesiones se hacen sobre la ropa y suelen ser más cortas, así que caben en una agenda ocupada.",
    },
    image: chair,
    alt: {
      en: "A man in a shirt receiving a shoulder massage in a massage chair",
      es: "Un hombre en camisa recibiendo un masaje de hombros en una silla de masaje",
    },
    focus: "65% 50%",
    rates: [],
  },
];

/** What a visitor may be looking for, matched to what the site says each service is for. */
export const needs: { label: L; service: string }[] = [
  { label: { en: "Relax and lower stress", es: "Relajarme y bajar el estrés" }, service: "swedish" },
  { label: { en: "Loosen tight muscles", es: "Soltar músculos tensos" }, service: "cupping" },
  { label: { en: "Ease pregnancy discomfort", es: "Aliviar molestias del embarazo" }, service: "prenatal" },
  { label: { en: "Care for my feet", es: "Cuidar mis pies" }, service: "reflexology" },
  { label: { en: "Work on specific points", es: "Trabajar puntos específicos" }, service: "mps" },
  { label: { en: "Have a light, gentle touch", es: "Un toque ligero y suave" }, service: "lymphatic" },
  { label: { en: "Enjoy warm stones or aromas", es: "Disfrutar piedras calientes o aromas" }, service: "hotstone" },
  { label: { en: "Be pampered head to toe", es: "Consentirme de pies a cabeza" }, service: "peppermint" },
  { label: { en: "Have it at home or work", es: "Recibirlo en casa o en el trabajo" }, service: "chair" },
];

export type Package = { services: string[]; name: L; detail: L; rates: Rate[] };

export const packages: Package[] = [
  {
    services: ["swedish", "hotstone"],
    name: { en: "3 Swedish massages", es: "3 masajes suecos" },
    detail: { en: "with aromatherapy", es: "con aromaterapia" },
    rates: [
      { minutes: 60, price: 270, value: 300 },
      { minutes: 75, price: 310, value: 345 },
      { minutes: 90, price: 350, value: 370 },
    ],
  },
  {
    services: ["swedish", "hotstone", "cupping"],
    name: { en: "3 Swedish massages", es: "3 masajes suecos" },
    detail: { en: "with hot stones or cupping", es: "con piedras calientes o ventosas" },
    rates: [
      { minutes: 60, price: 285, value: 330 },
      { minutes: 75, price: 340, value: 375 },
      { minutes: 90, price: 390, value: 435 },
    ],
  },
  {
    services: ["prenatal"],
    name: { en: "2 prenatal massages", es: "2 masajes prenatales" },
    detail: { en: "for expecting mothers", es: "para futuras mamás" },
    rates: [
      { minutes: 60, price: 190, value: 220 },
      { minutes: 75, price: 220, value: 250 },
      { minutes: 90, price: 250, value: 290 },
    ],
  },
  {
    services: ["lymphatic"],
    name: { en: "2 lymphatic massages", es: "2 masajes linfáticos" },
    detail: { en: "manual lymphatic drainage", es: "drenaje linfático manual" },
    rates: [
      { minutes: 60, price: 220, value: 250 },
      { minutes: 90, price: 280, value: 310 },
    ],
  },
];

export const enhancements: {
  minutes: number;
  price: number;
  items: { name: L; description: L | null }[];
} = {
  minutes: 15,
  price: 20,
  // Names are her own; descriptions from her MassageBook service menu (add-ons).
  items: [
    {
      name: { en: "Essential Oil Scalp Renewal", es: "Essential Oil Scalp Renewal" },
      description: {
        en: "Relax and unwind with a soothing scalp massage featuring aromatic essential oils. This refreshing treatment helps ease tension, nourish the scalp, and calm the mind while providing a peaceful escape from everyday stress. A little luxury, a lot of relaxation!",
        es: "Relájate y desconéctate con un masaje calmante del cuero cabelludo con aceites esenciales aromáticos. Este tratamiento refrescante ayuda a aliviar la tensión, nutrir el cuero cabelludo y calmar la mente, mientras te regala un escape tranquilo del estrés diario. ¡Un pequeño lujo, mucha relajación!",
      },
    },
    {
      name: { en: "Silky Hands Renewal", es: "Silky Hands Renewal" },
      description: {
        en: "Pamper your hands with a luxurious exfoliating scrub that gently removes dry, dull skin, leaving them feeling soft, smooth, and refreshed. Followed by a soothing hand massage with nourishing moisturizer to hydrate the skin, ease tension, and restore a silky-smooth feel. A little touch of luxury for hands that deserve extra care.",
        es: "Consiente tus manos con una exfoliación lujosa que retira suavemente la piel seca y opaca, y las deja suaves, tersas y renovadas. Le sigue un masaje relajante de manos con una crema nutritiva que hidrata la piel, alivia la tensión y les devuelve una sensación sedosa. Un toque de lujo para unas manos que merecen un cuidado especial.",
      },
    },
    {
      name: { en: "Sole Serenity", es: "Sole Serenity" },
      description: {
        en: "Give your feet the pampering they deserve with a refreshing exfoliating foot scrub that gently removes dry skin, leaving them feeling soft, smooth, and renewed. Enjoy a soothing foot massage with nourishing moisturizer to ease tension, relax tired feet, and provide a comforting sense of well-being. A blissful escape from the ground up!",
        es: "Dale a tus pies el mimo que merecen con una exfoliación refrescante que retira suavemente la piel seca y los deja suaves, tersos y renovados. Disfruta de un masaje relajante de pies con una crema nutritiva que alivia la tensión, descansa los pies cansados y te da una reconfortante sensación de bienestar. ¡Un escape feliz desde los pies!",
      },
    },
    {
      name: { en: "Aromatherapy Escape", es: "Aromatherapy Escape" },
      description: {
        en: "Enhance your relaxation experience with the soothing aromas of carefully selected essential oils. Enjoy a calming sensory journey that helps ease tension, quiet the mind, and promote a deep sense of tranquility. Breathe in. Let go. Drift away.",
        es: "Lleva tu relajación más lejos con los aromas calmantes de aceites esenciales cuidadosamente seleccionados. Disfruta de un viaje sensorial que ayuda a aliviar la tensión, aquietar la mente y promover una profunda sensación de tranquilidad. Inhala. Suelta. Déjate llevar.",
      },
    },
    {
      name: {
        en: "Lavender, Vitamin C, Tea Tree Foot Scrub and massage",
        es: "Exfoliación y masaje de pies con lavanda, vitamina C y árbol de té",
      },
      description: null,
    },
  ],
};

/** Contact channels. Leave a value as null to hide it. */
export const contact = {
  whatsapp: null as string | null, // digits only, with country code
  phone: "(407) 588-7346" as string | null,
  phoneHref: "tel:+14075887346",
  email: null as string | null,
  address: "7000 Forest City Road, #100, Room #1, Orlando, FL 32810" as string | null,
  mapHref: "https://www.google.com/maps/search/?api=1&query=7000+Forest+City+Road+%23100+Orlando+FL+32810",
  hours: {
    en: "By appointment only, Sunday to Saturday",
    es: "Solo con cita, de domingo a sábado",
  } as L | null,
};

/** Social media. Paste the full profile link in href; null hides it. */
export const social: { name: string; icon: SocialIcon; href: string | null }[] = [
  { name: "Instagram", icon: "instagram", href: "https://www.instagram.com/lazulimassage/" },
  { name: "Facebook", icon: "facebook", href: null },
];
