/**
 * Privacy Policy and Terms & Conditions, in English and Spanish.
 *
 * Written to describe what this site actually does: two forms sent by email
 * (Resend), hosting on Cloudflare, Google Analytics only after consent, and
 * booking on MassageBook. If any of that changes, update these texts and
 * LEGAL_UPDATED. A template, not legal advice: have it reviewed by an attorney.
 */
import { contact, legalEntity, therapist } from "./content";
import type { Lang } from "./i18n";

export const LEGAL_UPDATED: Record<Lang, string> = {
  en: "December 28, 2026",
  es: "28 de diciembre de 2026",
};

/** A paragraph, or a bullet list when it is an array. */
type Block = string | string[];
export type LegalSection = { id: string; title: string; body: Block[] };
export type LegalDoc = { title: string; intro: string; sections: LegalSection[] };

const who = `${legalEntity.name}, ${contact.address}`;
const reach = `${legalEntity.email} or ${contact.phone}`;
const reachEs = `${legalEntity.email} o al ${contact.phone}`;

export const privacy: Record<Lang, LegalDoc> = {
  en: {
    title: "Privacy Policy",
    intro: `This policy explains what information Lazuli Massage Therapy collects through this website, how it is used and the choices you have. "I", "me" and "Lazuli" refer to ${legalEntity.name}, operated by ${therapist.name}, ${therapist.title}.`,
    sections: [
      {
        id: "collect",
        title: "Information I collect",
        body: [
          "Only what you choose to send me, plus basic technical data:",
          [
            "Questions form: your name, email, phone number (optional) and your question.",
            "Waitlist and specials form: your first and last name, phone number, email and the special you choose.",
            "With each form: the language of the page and the record that you checked the consent box.",
            "Analytics, only if you accept cookies: pages visited, time on the site, device and browser type, approximate location (city or region) and how you arrived at the site. This data is collected by Google Analytics and does not identify you by name.",
            "Server logs: like every website, the hosting provider (Cloudflare) briefly processes your IP address and browser details to deliver the site and protect it from abuse.",
          ],
          "Please do not send detailed medical or health information through the forms. Health questions are best discussed by phone or in person before your session.",
        ],
      },
      {
        id: "use",
        title: "How I use it",
        body: [
          [
            "To answer your question.",
            "To contact you about the waitlist, confirm your special and schedule your session.",
            "To understand how the site is used and improve it (analytics, only with your consent).",
            "To keep the site secure and comply with the law.",
          ],
          "I do not sell or rent your information, and I do not use it for advertising.",
        ],
      },
      {
        id: "contact",
        title: "Calls, texts and emails",
        body: [
          "When you send a form and check the consent box, you agree that I may contact you by phone call, text message or email about your request. These are personal messages about your request, not automated marketing. Message and data rates may apply.",
          "You can stop text messages at any time by replying STOP, or by asking me directly. Consent to be contacted is not a condition of buying any service.",
        ],
      },
      {
        id: "share",
        title: "Who I share it with",
        body: [
          "Only with the service providers that make the site work, and only for that purpose:",
          [
            "Resend: delivers the forms to my email inbox.",
            "Cloudflare: hosts the website.",
            "Google Analytics, loaded through Google Tag Manager: measures visits, only if you accept cookies.",
            "MassageBook: online booking happens on MassageBook's site, under its own privacy policy.",
          ],
          "I may also disclose information if the law requires it, or to protect the rights and safety of my clients, myself or others.",
        ],
      },
      {
        id: "cookies",
        title: "Cookies and your choices",
        body: [
          "The site remembers your cookie choice in your browser. Google Analytics cookies (such as _ga) are set only if you click Accept. If you click Decline, or your browser sends a Global Privacy Control signal, Google Tag Manager and analytics do not load.",
          'You can change your choice at any time with "Cookie settings" at the bottom of every page, or by clearing your browser\'s site data. You can also install the Google Analytics opt-out browser add-on.',
        ],
      },
      {
        id: "keep",
        title: "How long I keep it",
        body: [
          "Messages from the forms are kept in my email for as long as needed to answer you and keep normal business records, and then deleted. Google Analytics data is kept for up to 14 months. You can ask me to delete your information sooner.",
        ],
      },
      {
        id: "rights",
        title: "Your rights",
        body: [
          `You can ask me to see, correct or delete the information I have about you, or to stop contacting you. Write to ${reach}. I will answer within 30 days. Depending on the state where you live, you may have additional privacy rights, and I will honor them.`,
        ],
      },
      {
        id: "security",
        title: "Security",
        body: [
          "The site uses an encrypted connection (HTTPS), and access to the forms' inbox is protected. No method of sending information over the internet is completely secure, so please share only what is needed for your request.",
        ],
      },
      {
        id: "children",
        title: "Children",
        body: [
          "This site is not directed to children under 13, and I do not knowingly collect their information. Massage services for minors require a parent or guardian.",
        ],
      },
      {
        id: "changes",
        title: "Changes and contact",
        body: [
          "If this policy changes, the new version will be posted here with a new date.",
          `Questions about your privacy: ${who}. Email ${legalEntity.email} or text or call ${contact.phone}.`,
        ],
      },
    ],
  },
  es: {
    title: "Política de privacidad",
    intro: `Esta política explica qué información recopila Lazuli Massage Therapy a través de este sitio web, cómo se usa y qué opciones tienes. "Yo" y "Lazuli" se refieren a ${legalEntity.name}, dirigida por ${therapist.name}, ${therapist.title}.`,
    sections: [
      {
        id: "collect",
        title: "Información que recopilo",
        body: [
          "Solo la que tú decides enviarme, más algunos datos técnicos básicos:",
          [
            "Formulario de preguntas: tu nombre, correo, teléfono (opcional) y tu pregunta.",
            "Formulario de lista de espera y ofertas: tu nombre y apellido, teléfono, correo y la oferta que elijas.",
            "Con cada formulario: el idioma de la página y el registro de que marcaste la casilla de consentimiento.",
            "Analítica, solo si aceptas las cookies: páginas visitadas, tiempo en el sitio, tipo de dispositivo y navegador, ubicación aproximada (ciudad o región) y cómo llegaste al sitio. Estos datos los recopila Google Analytics y no te identifican por tu nombre.",
            "Registros del servidor: como en cualquier sitio web, el proveedor de alojamiento (Cloudflare) procesa brevemente tu dirección IP y datos del navegador para mostrar el sitio y protegerlo de abusos.",
          ],
          "Por favor, no envíes información médica o de salud detallada por los formularios. Las preguntas de salud es mejor hablarlas por teléfono o en persona antes de tu sesión.",
        ],
      },
      {
        id: "use",
        title: "Cómo la uso",
        body: [
          [
            "Para responder tu pregunta.",
            "Para contactarte sobre la lista de espera, confirmar tu oferta y agendar tu sesión.",
            "Para entender cómo se usa el sitio y mejorarlo (analítica, solo con tu consentimiento).",
            "Para mantener el sitio seguro y cumplir la ley.",
          ],
          "No vendo ni alquilo tu información, y no la uso para publicidad.",
        ],
      },
      {
        id: "contact",
        title: "Llamadas, mensajes de texto y correos",
        body: [
          "Cuando envías un formulario y marcas la casilla de consentimiento, aceptas que te contacte por llamada, mensaje de texto o correo sobre tu solicitud. Son mensajes personales sobre tu solicitud, no publicidad automatizada. Pueden aplicar tarifas de mensajes y datos.",
          "Puedes dejar de recibir mensajes de texto en cualquier momento respondiendo STOP, o pidiéndomelo directamente. Aceptar que te contacte no es una condición para comprar ningún servicio.",
        ],
      },
      {
        id: "share",
        title: "Con quién la comparto",
        body: [
          "Solo con los proveedores que hacen funcionar el sitio, y solo para ese fin:",
          [
            "Resend: entrega los formularios a mi correo.",
            "Cloudflare: aloja el sitio web.",
            "Google Analytics, cargado mediante Google Tag Manager: mide las visitas, solo si aceptas las cookies.",
            "MassageBook: las reservas en línea se hacen en el sitio de MassageBook, bajo su propia política de privacidad.",
          ],
          "También puedo revelar información si la ley lo exige, o para proteger los derechos y la seguridad de mis clientes, la mía o la de otras personas.",
        ],
      },
      {
        id: "cookies",
        title: "Cookies y tus opciones",
        body: [
          "El sitio recuerda tu elección sobre las cookies en tu navegador. Las cookies de Google Analytics (como _ga) solo se activan si pulsas Aceptar. Si pulsas Rechazar, o tu navegador envía la señal Global Privacy Control, Google Tag Manager y la analítica no se cargan.",
          'Puedes cambiar tu elección en cualquier momento con "Configurar cookies", al final de cada página, o borrando los datos del sitio en tu navegador. También puedes instalar el complemento de Google para desactivar Google Analytics.',
        ],
      },
      {
        id: "keep",
        title: "Cuánto tiempo la guardo",
        body: [
          "Los mensajes de los formularios se guardan en mi correo el tiempo necesario para responderte y llevar los registros normales del negocio, y después se borran. Los datos de Google Analytics se guardan hasta 14 meses. Puedes pedirme que borre tu información antes.",
        ],
      },
      {
        id: "rights",
        title: "Tus derechos",
        body: [
          `Puedes pedirme ver, corregir o borrar la información que tengo sobre ti, o que deje de contactarte. Escríbeme a ${reachEs}. Te responderé en un plazo de 30 días. Según el estado donde vivas, puedes tener otros derechos de privacidad, y los respetaré.`,
        ],
      },
      {
        id: "security",
        title: "Seguridad",
        body: [
          "El sitio usa una conexión cifrada (HTTPS), y el acceso al correo de los formularios está protegido. Ningún método para enviar información por internet es completamente seguro, así que comparte solo lo necesario para tu solicitud.",
        ],
      },
      {
        id: "children",
        title: "Menores de edad",
        body: [
          "Este sitio no está dirigido a menores de 13 años, y no recopilo su información a sabiendas. Los servicios de masaje para menores requieren a su padre, madre o tutor.",
        ],
      },
      {
        id: "changes",
        title: "Cambios y contacto",
        body: [
          "Si esta política cambia, la nueva versión se publicará aquí con una nueva fecha.",
          `Preguntas sobre tu privacidad: ${who}. Escribe a ${legalEntity.email}, o envía un mensaje de texto o llama al ${contact.phone}.`,
        ],
      },
    ],
  },
};

export const terms: Record<Lang, LegalDoc> = {
  en: {
    title: "Terms & Conditions",
    intro: `These terms apply to your use of this website, operated by ${legalEntity.name}. By using the site you agree to them. If you do not agree, please do not use the site.`,
    sections: [
      {
        id: "info",
        title: "Information on the site",
        body: [
          "The site describes the massage services offered by Lazuli Massage Therapy. I work to keep it accurate, but services, prices, packages and hours may change without notice. The price confirmed when you book is the one that applies. Prices are in US dollars.",
        ],
      },
      {
        id: "booking",
        title: "Appointments",
        body: [
          "Appointments are booked online through MassageBook, or by text or phone call. Bookings made on MassageBook are also subject to MassageBook's terms. Payment and cancellation policies are shown when you book or will be explained when your appointment is confirmed.",
          "The questions form does not book an appointment. Joining the waitlist does not guarantee an appointment or a specific date or time.",
        ],
      },
      {
        id: "specials",
        title: "Grand opening specials",
        body: [
          "Special offers apply under the conditions shown with each offer. Packages and add-ons are excluded from the special sale. Offers have no cash value, may be limited, and may change or end at any time. Choosing a special in the waitlist form reserves your interest, and your special is confirmed when I contact you.",
        ],
      },
      {
        id: "health",
        title: "Health and safety",
        body: [
          `${therapist.name} is a Florida licensed massage therapist (license ${therapist.license}). Massage therapy is not a substitute for medical diagnosis or treatment, and nothing on this site is medical advice. Please talk with your doctor if you have a medical condition, are pregnant or have any doubt about whether massage is right for you, and tell me about any health conditions before your session. I may adjust or decline a session when massage is not advisable.`,
        ],
      },
      {
        id: "use",
        title: "Using the site",
        body: [
          "Please use the site and its forms only for their purpose. Do not send false information, spam or harmful content, or try to disrupt the site.",
        ],
      },
      {
        id: "ip",
        title: "Content",
        body: [
          "The text, logo, photos and design of the site belong to Lazuli Massage Therapy or are used with permission. You may not copy or reuse them without written permission. The AMTA logo belongs to the American Massage Therapy Association and is shown to indicate membership.",
        ],
      },
      {
        id: "links",
        title: "Other websites",
        body: [
          "The site links to other websites, such as MassageBook, Instagram and Google Maps. I am not responsible for their content or practices, and their own terms apply.",
        ],
      },
      {
        id: "liability",
        title: "Disclaimer and limitation of liability",
        body: [
          'The site is provided "as is". To the extent the law allows, Lazuli Massage Therapy is not liable for indirect or consequential damages arising from the use of the website. Nothing in these terms limits rights that cannot be limited by law.',
        ],
      },
      {
        id: "law",
        title: "Governing law",
        body: [
          "These terms are governed by the laws of the State of Florida. Any dispute will be handled in the courts of Orange County, Florida.",
        ],
      },
      {
        id: "changes",
        title: "Changes and contact",
        body: [
          "I may update these terms. The new version will be posted here with a new date.",
          `Questions: ${who}. Email ${legalEntity.email} or text or call ${contact.phone}.`,
        ],
      },
    ],
  },
  es: {
    title: "Términos y condiciones",
    intro: `Estos términos se aplican al uso de este sitio web, operado por ${legalEntity.name}. Al usar el sitio, los aceptas. Si no estás de acuerdo, por favor no uses el sitio.`,
    sections: [
      {
        id: "info",
        title: "Información del sitio",
        body: [
          "El sitio describe los servicios de masaje que ofrece Lazuli Massage Therapy. Procuro mantenerlo correcto, pero los servicios, precios, paquetes y horarios pueden cambiar sin aviso. El precio que se aplica es el que se confirma al reservar. Los precios están en dólares estadounidenses.",
        ],
      },
      {
        id: "booking",
        title: "Citas",
        body: [
          "Las citas se reservan en línea por MassageBook, o por mensaje de texto o llamada. Las reservas hechas en MassageBook también están sujetas a los términos de MassageBook. Las políticas de pago y cancelación se muestran al reservar o se explican al confirmar tu cita.",
          "El formulario de preguntas no reserva una cita. Unirte a la lista de espera no garantiza una cita ni una fecha u hora específica.",
        ],
      },
      {
        id: "specials",
        title: "Ofertas de gran apertura",
        body: [
          "Las ofertas especiales se aplican en las condiciones indicadas en cada oferta. Los paquetes y complementos están excluidos de la oferta especial. Las ofertas no tienen valor en efectivo, pueden ser limitadas y pueden cambiar o terminar en cualquier momento. Elegir una oferta en el formulario de lista de espera registra tu interés, y tu oferta queda confirmada cuando te contacto.",
        ],
      },
      {
        id: "health",
        title: "Salud y seguridad",
        body: [
          `${therapist.name} es masajista con licencia en Florida (licencia ${therapist.license}). La masoterapia no sustituye el diagnóstico ni el tratamiento médico, y nada en este sitio es consejo médico. Habla con tu médico si tienes una condición de salud, estás embarazada o tienes dudas sobre si el masaje es adecuado para ti, y cuéntame sobre cualquier condición de salud antes de tu sesión. Puedo ajustar o no realizar una sesión cuando el masaje no sea recomendable.`,
        ],
      },
      {
        id: "use",
        title: "Uso del sitio",
        body: [
          "Usa el sitio y sus formularios solo para su propósito. No envíes información falsa, spam ni contenido dañino, ni intentes interrumpir el sitio.",
        ],
      },
      {
        id: "ip",
        title: "Contenido",
        body: [
          "Los textos, el logo, las fotos y el diseño del sitio pertenecen a Lazuli Massage Therapy o se usan con permiso. No puedes copiarlos ni reutilizarlos sin permiso por escrito. El logo de AMTA pertenece a la American Massage Therapy Association y se muestra para indicar la membresía.",
        ],
      },
      {
        id: "links",
        title: "Otros sitios web",
        body: [
          "El sitio enlaza a otros sitios, como MassageBook, Instagram y Google Maps. No soy responsable de su contenido ni de sus prácticas, y se aplican sus propios términos.",
        ],
      },
      {
        id: "liability",
        title: "Exención y limitación de responsabilidad",
        body: [
          'El sitio se ofrece "tal cual". En la medida que la ley lo permita, Lazuli Massage Therapy no es responsable de daños indirectos o consecuentes derivados del uso del sitio web. Nada en estos términos limita los derechos que la ley no permite limitar.',
        ],
      },
      {
        id: "law",
        title: "Ley aplicable",
        body: [
          "Estos términos se rigen por las leyes del Estado de Florida. Cualquier disputa se resolverá en los tribunales del condado de Orange, Florida.",
        ],
      },
      {
        id: "changes",
        title: "Cambios y contacto",
        body: [
          "Puedo actualizar estos términos. La nueva versión se publicará aquí con una nueva fecha.",
          `Preguntas: ${who}. Escribe a ${legalEntity.email}, o envía un mensaje de texto o llama al ${contact.phone}.`,
        ],
      },
    ],
  },
};
