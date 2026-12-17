import { contact } from "../content";
import { buttonClass } from "./Button";
import { ContactForm } from "./ContactForm";

export function BookingSection() {
  const whatsappHref = contact.whatsapp
    ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
        "Hello, I would like to check availability for a massage appointment.",
      )}`
    : null;

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-ivory">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[2fr_3fr] md:py-28 lg:gap-20">
        <div>
          <h2
            id="contact-title"
            className="font-serif text-4xl font-medium leading-tight text-lapis sm:text-5xl"
          >
            Book your appointment
          </h2>
          <div className="mt-6 h-px w-12 bg-gold" aria-hidden />
          <p className="mt-6 leading-relaxed text-midnight/80">
            Leave your details and we will get in touch to find a day and time
            that works for you.
          </p>

          <dl className="mt-8 space-y-4 text-sm">
            {contact.phone && (
              <div>
                <dt className="font-medium text-lapis">Phone</dt>
                <dd className="mt-1">
                  <a href={`tel:${contact.phone}`} className="hover:text-royal">
                    {contact.phone}
                  </a>
                </dd>
              </div>
            )}
            {contact.address && (
              <div>
                <dt className="font-medium text-lapis">Address</dt>
                <dd className="mt-1">{contact.address}</dd>
              </div>
            )}
            {contact.hours && (
              <div>
                <dt className="font-medium text-lapis">Hours</dt>
                <dd className="mt-1">{contact.hours}</dd>
              </div>
            )}
          </dl>

          {whatsappHref && (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass("secondary", "mt-8")}
            >
              Message us on WhatsApp
            </a>
          )}
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
