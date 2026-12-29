/**
 * English / Spanish. English lives at "/", Spanish at "/es".
 * Data texts are { en, es } pairs in content.ts; interface texts are below.
 */
export const locales = ["en", "es"] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = "en";

/** A text in both languages. */
export type L = Record<Lang, string>;

/** Home page path for each language. */
export const homePath: Record<Lang, string> = { en: "/", es: "/es" };

/** From the optional [[...lang]] segment: undefined = English, ["es"] = Spanish. */
export function langFromSegments(segments: string[] | undefined): Lang | null {
  if (!segments || segments.length === 0) return "en";
  if (segments.length === 1 && segments[0] === "es") return "es";
  return null;
}

export const ui = {
  en: {
    meta: {
      title: "Lazuli Massage Therapy | Orlando, FL",
      description:
        "Maria Elena Burgett, LMT. Swedish, prenatal, cupping, reflexology, MPS and lymphatic massage in Orlando, Florida. By appointment only. English and Spanish.",
      share: "Relief from chronic tension, or simply time to unwind. Massage therapy in Orlando, Florida.",
    },
    skip: "Skip to content",
    toTop: "Back to top",
    langSwitch: { label: "Language", other: "Español", short: "ES" },
    header: {
      home: "home",
      mainNav: "Main navigation",
      mobileNav: "Mobile navigation",
      book: "Book a massage",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    hero: {
      eyebrow: "Orlando, FL · By appointment",
      title: ["Relief from chronic tension, or simply time to ", "unwind", "."],
      book: "Book an appointment",
      services: "Services & rates",
      member: "Member of",
      amtaAlt: "American Massage Therapy Association (AMTA)",
    },
    about: {
      eyebrow: "About me",
      portraitAlt: "Maria Elena Burgett, licensed massage therapist",
      caption: "Licensed massage therapist",
      quote: ["I know firsthand how deeply stress affects the body, and how ", "transformative proper care", " can be."],
      story: [
        "Years in corporate roles left me constantly stressed and exhausted. My first massage brought immediate relief, and it sparked a curiosity I couldn’t ignore. Encouraged by my own massage therapist, I left the business world and graduated from the Florida College of Natural Health.",
        "Whether you are dealing with everyday tension, chronic aches, or recovering from an injury, I genuinely understand what you are going through. Today I offer a welcoming space where you can completely unwind, relax, and leave feeling restored.",
      ],
      faith: "I feel deeply blessed that God led me to this work.",
    },
    find: {
      eyebrow: "Find your massage",
      title: ["Not sure where to ", "start", "?"],
      lead: "Tell me what you are looking for and see which session fits, with its price.",
      legend: "I would like to…",
      howLong: "How long would you like?",
      length: "Session length",
      contactRates: "Contact me for rates",
      book: "Book this session",
      packageLabel: "Package",
      addEnhancement: (min: number, price: number) => `Add an enhancement: ${min} more minutes for $${price}`,
    },
    services: {
      eyebrow: "Services & rates",
      title: ["A session for what ", "you", " need"],
      storiesLabel: "Massage services stories",
      prev: "Previous massage",
      next: "Next massage",
      prevShort: "← Prev",
      nextShort: "Next →",
      progress: "Story progress",
      view: (name: string) => `View ${name}`,
      play: "Play stories",
      pause: "Pause stories",
      paused: "Paused",
      signature: "Signature",
      book: "Book this massage",
      hint: "Tap photo sides or swipe to browse · Hold to pause",
    },
    rates: {
      from: (p: number) => `From $${p}`,
      onRequest: "Rates on request",
      contact: "Contact me for rates",
      insteadOf: "instead of ",
      save: (n: number) => `Save $${n}`,
    },
    packages: {
      title: "Packages",
      intro: "Book your sessions together and save.",
      note: "Crossed-out prices show the cost of booking each session separately.",
    },
    enh: {
      title: "Enhancements",
      intro: (min: number, price: number) =>
        `Make your session more relaxing. Each one adds ${min} minutes for $${price}.`,
      hint: ["Tap ", " for more info"],
    },
    why: {
      eyebrow: "Why Lazuli",
      title: ["Why the lotus and ", "lazuli"],
      items: [
        {
          name: "The lotus",
          text: "It grows from the mud at the bottom of a pond and opens clean above the water. In many cultures it stands for calm, renewal and rising above what weighs you down.",
        },
        {
          name: "Lapis lazuli",
          text: "A deep blue stone flecked with gold, treasured for thousands of years and once ground into ultramarine, the most precious blue of all. Its calm blue and warm gold are the colors of Lazuli.",
        },
      ],
    },
    booking: {
      eyebrow: "Book",
      title: ["Book ", "online"],
      lead: "Choose your massage, day and time in my online booking.",
      alsoCall: "You can also text or call me at",
      question: "Have a question first? Send it with the form and I will get back to you.",
      button: "Book online",
      steps: [
        "Book online, or text or call me, for your day and time",
        "Use the form for any question before you book",
        "I answer by phone or email",
      ],
      phone: "Phone",
      email: "Email",
      address: "Address",
      hours: "Hours",
      follow: "Follow",
      whatsapp: "Message us on WhatsApp",
      whatsappText: "Hello, I would like to check availability for a massage appointment.",
    },
    form: {
      title: "Ask a question",
      purpose: "This form is for questions only. It does not book an appointment. To book,",
      useOnline: "use online booking",
      orCall: "or text or call",
      name: "Full name",
      email: "Email",
      phone: "Phone",
      phoneNote: "(optional, if you prefer a call back)",
      message: "Your question",
      placeholder: "Ask me anything about a massage, what to expect, injuries, pregnancy…",
      send: "Send question",
      sending: "Sending…",
      error: "Sorry, your question could not be sent. Please try again, or text or call",
      privacy: "Your information is used only to answer your question.",
      thanks: "Thank you for your question.",
      reply: "I will get back to you by phone or email as soon as I can.",
      readyToBook: "Ready to book?",
      bookOnline: "Book online",
      orCallMe: "or text or call me at",
      another: "Ask another question",
    },
    footer: {
      contact: "Contact",
      license: "License",
      explore: "Explore",
      nav: "Footer",
      rights: "All rights reserved.",
    },
    soon: {
      title: ["Opening ", "soon"],
      text: "Thank you for stopping by. The doors open soon. Meanwhile, you can text or call to ask a question or save your spot.",
      license: "MM# to be determined",
      call: "Text or call",
      explore: "Explore the site",
      close: "Close",
    },
    specials: {
      tab: "Grand opening specials",
      eyebrow: "Grand opening",
      title: ["Special ", "sale"],
      book: "Book online",
      orCall: "or text or call",
      close: "Close specials",
    },
  },

  es: {
    meta: {
      title: "Lazuli Massage Therapy | Orlando, FL",
      description:
        "Maria Elena Burgett, LMT. Masaje sueco, prenatal, con ventosas, reflexología, MPS y drenaje linfático en Orlando, Florida. Solo con cita. En inglés y español.",
      share: "Alivio para la tensión crónica, o simplemente un momento para desconectarte. Masajes terapéuticos en Orlando, Florida.",
    },
    skip: "Saltar al contenido",
    toTop: "Volver arriba",
    langSwitch: { label: "Idioma", other: "English", short: "EN" },
    header: {
      home: "inicio",
      mainNav: "Navegación principal",
      mobileNav: "Navegación móvil",
      book: "Reserva un masaje",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
    },
    hero: {
      eyebrow: "Orlando, FL · Solo con cita",
      title: ["Alivio para la tensión crónica, o simplemente un momento para ", "desconectarte", "."],
      book: "Reserva una cita",
      services: "Servicios y precios",
      member: "Miembro de",
      amtaAlt: "American Massage Therapy Association (AMTA)",
    },
    about: {
      eyebrow: "Sobre mí",
      portraitAlt: "Maria Elena Burgett, terapeuta de masaje licenciada",
      caption: "Terapeuta de masaje licenciada",
      quote: ["Sé por experiencia propia cuánto afecta el estrés al cuerpo, y lo ", "transformador que puede ser un buen cuidado", "."],
      story: [
        "Años en puestos corporativos me dejaron con estrés y agotamiento constantes. Mi primer masaje me dio un alivio inmediato y despertó una curiosidad que no pude ignorar. Con el ánimo de mi propia terapeuta de masaje, dejé el mundo de los negocios y me gradué del Florida College of Natural Health.",
        "Ya sea que vivas con la tensión del día a día, con dolores crónicos o que te estés recuperando de una lesión, de verdad entiendo lo que estás pasando. Hoy ofrezco un espacio acogedor donde puedes desconectarte por completo, relajarte y recuperar tu bienestar.",
      ],
      faith: "Me siento profundamente bendecida de que Dios me haya guiado a este trabajo.",
    },
    find: {
      eyebrow: "Encuentra tu masaje",
      title: ["¿No sabes por dónde ", "empezar", "?"],
      lead: "Cuéntame qué buscas y descubre qué sesión te conviene, con su precio.",
      legend: "Me gustaría…",
      howLong: "¿Cuánto tiempo te gustaría?",
      length: "Duración de la sesión",
      contactRates: "Contáctame para conocer los precios",
      book: "Reserva esta sesión",
      packageLabel: "Paquete",
      addEnhancement: (min: number, price: number) => `Agrega un complemento: ${min} minutos más por $${price}`,
    },
    services: {
      eyebrow: "Servicios y precios",
      title: ["Una sesión para lo que ", "tú", " necesitas"],
      storiesLabel: "Historias de los servicios de masaje",
      prev: "Masaje anterior",
      next: "Masaje siguiente",
      prevShort: "← Anterior",
      nextShort: "Siguiente →",
      progress: "Progreso de las historias",
      view: (name: string) => `Ver ${name}`,
      play: "Reproducir historias",
      pause: "Pausar historias",
      paused: "En pausa",
      signature: "Exclusivo",
      book: "Reserva este masaje",
      hint: "Toca los lados de la foto o desliza para ver más · Mantén presionado para pausar",
    },
    rates: {
      from: (p: number) => `Desde $${p}`,
      onRequest: "Precio a consultar",
      contact: "Contáctame para conocer los precios",
      insteadOf: "en lugar de ",
      save: (n: number) => `Ahorra $${n}`,
    },
    packages: {
      title: "Paquetes",
      intro: "Reserva tus sesiones juntas y ahorra.",
      note: "Los precios tachados muestran lo que costaría reservar cada sesión por separado.",
    },
    enh: {
      title: "Complementos",
      intro: (min: number, price: number) =>
        `Haz tu sesión aún más relajante. Cada uno agrega ${min} minutos por $${price}.`,
      hint: ["Toca ", " para más información"],
    },
    why: {
      eyebrow: "Por qué Lazuli",
      title: ["Por qué el loto y el ", "lapislázuli"],
      items: [
        {
          name: "El loto",
          text: "Crece en el lodo del fondo de un estanque y se abre limpio sobre el agua. En muchas culturas representa la calma, la renovación y la capacidad de superar lo que nos pesa.",
        },
        {
          name: "El lapislázuli",
          text: "Una piedra de azul profundo con destellos dorados, apreciada durante miles de años y antes molida para crear el ultramar, el azul más preciado de todos. Su azul sereno y su oro cálido son los colores de Lazuli.",
        },
      ],
    },
    booking: {
      eyebrow: "Reservas",
      title: ["Reserva ", "en línea"],
      lead: "Elige tu masaje, el día y la hora en mi sistema de reservas en línea.",
      alsoCall: "También puedes enviarme un mensaje de texto o llamarme al",
      question: "¿Tienes una pregunta antes? Envíala con el formulario y te responderé.",
      button: "Reserva en línea",
      steps: [
        "Reserva en línea, o escríbeme o llámame, para elegir tu día y hora",
        "Usa el formulario para cualquier pregunta antes de reservar",
        "Respondo por teléfono o por correo",
      ],
      phone: "Teléfono",
      email: "Correo",
      address: "Dirección",
      hours: "Horario",
      follow: "Síguenos",
      whatsapp: "Escríbenos por WhatsApp",
      whatsappText: "Hola, me gustaría consultar disponibilidad para una cita de masaje.",
    },
    form: {
      title: "Haz una pregunta",
      purpose: "Este formulario es solo para preguntas. No reserva una cita. Para reservar,",
      useOnline: "usa las reservas en línea",
      orCall: "o envía un mensaje de texto o llama al",
      name: "Nombre completo",
      email: "Correo electrónico",
      phone: "Teléfono",
      phoneNote: "(opcional, si prefieres que te llame)",
      message: "Tu pregunta",
      placeholder: "Pregúntame lo que quieras sobre un masaje, qué esperar, lesiones, embarazo…",
      send: "Enviar pregunta",
      sending: "Enviando…",
      error: "Lo siento, no se pudo enviar tu pregunta. Inténtalo de nuevo, o envía un mensaje de texto o llama al",
      privacy: "Tu información se usa solo para responder tu pregunta.",
      thanks: "Gracias por tu pregunta.",
      reply: "Te responderé por teléfono o por correo lo antes posible.",
      readyToBook: "¿Quieres reservar?",
      bookOnline: "Reserva en línea",
      orCallMe: "o escríbeme o llámame al",
      another: "Hacer otra pregunta",
    },
    footer: {
      contact: "Contacto",
      license: "Licencia",
      explore: "Explora",
      nav: "Pie de página",
      rights: "Todos los derechos reservados.",
    },
    soon: {
      title: ["Muy ", "pronto"],
      text: "Gracias por visitarnos. Abrimos muy pronto. Mientras tanto, puedes enviar un mensaje de texto o llamar para hacer una pregunta o apartar tu lugar.",
      license: "MM# por determinar",
      call: "Escribe o llama al",
      explore: "Explorar el sitio",
      close: "Cerrar",
    },
    specials: {
      tab: "Ofertas de gran apertura",
      eyebrow: "Gran apertura",
      title: ["Ofertas ", "especiales"],
      book: "Reserva en línea",
      orCall: "o escribe o llama al",
      close: "Cerrar ofertas",
    },
  },
} satisfies Record<Lang, unknown>;

export type UI = (typeof ui)["en"];
// Both languages must have exactly the same keys.
ui.es satisfies UI;
