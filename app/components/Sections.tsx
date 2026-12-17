import {
  BOOKING_HREF,
  benefits,
  brand,
  contact,
  navLinks,
  services,
  type Service,
} from "../content";
import { ButtonLink } from "./Button";
import { benefitIcons } from "./Icons";
import { Logo } from "./Logo";
import { PhotoPlaceholder } from "./PhotoPlaceholder";

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`flex items-center gap-3 text-xs font-medium tracking-[0.18em] ${
        light ? "text-white/80" : "text-royal"
      }`}
    >
      <span className="h-px w-8 bg-gold" aria-hidden />
      {children}
    </p>
  );
}

export function HeroSection() {
  return (
    <section id="home" className="bg-ivory">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24 lg:gap-16">
        <div className="animate-rise">
          <Eyebrow>YOUR SPACE FOR WELL-BEING</Eyebrow>
          <h1 className="mt-6 font-serif text-5xl font-medium leading-[1.05] text-lapis sm:text-6xl lg:text-7xl">
            Give yourself a moment to reconnect.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-midnight/80">
            Enjoy a massage experience designed to help you step away from
            your routine and make time for your well-being.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={BOOKING_HREF}>Book an appointment</ButtonLink>
            <ButtonLink href="#services" variant="secondary">
              Explore services
            </ButtonLink>
          </div>
        </div>
        <PhotoPlaceholder
          label="massage room in natural light"
          className="aspect-4/5 w-full md:aspect-5/6"
        />
      </div>
    </section>
  );
}

export function IntroSection() {
  return (
    <section aria-labelledby="intro-title" className="bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-[5fr_6fr] md:py-28 lg:gap-20">
        <PhotoPlaceholder
          label="towels and oils, close-up"
          className="order-last aspect-4/3 w-full md:order-first"
        />
        <div>
          <h2
            id="intro-title"
            className="font-serif text-4xl font-medium leading-tight text-lapis sm:text-5xl"
          >
            A space created for your well-being
          </h2>
          <div className="mt-6 h-px w-12 bg-gold" aria-hidden />
          {/* PLACEHOLDER: replace with verified facts about the business. */}
          <p className="mt-6 max-w-prose leading-relaxed text-midnight/80">
            Every session is time devoted entirely to you: a serene setting,
            attentive care, and room to leave the routine behind for a
            while.
          </p>
          <p className="mt-4 max-w-prose leading-relaxed text-midnight/80">
            We welcome you without rush and listen to your preferences, so the
            experience feels like your own.
          </p>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="flex flex-col rounded-lg border border-lapis/10 bg-white p-8 transition-shadow duration-300 hover:shadow-[0_8px_30px_rgba(18,59,104,0.08)]">
      <h3 className="font-serif text-2xl font-medium text-lapis">{service.name}</h3>
      <p className="mt-3 flex-1 leading-relaxed text-midnight/75">{service.description}</p>
      {(service.duration || service.price) && (
        <p className="mt-5 flex gap-4 text-sm text-midnight/70">
          {service.duration && <span>{service.duration}</span>}
          {service.price && <span className="font-medium text-midnight">{service.price}</span>}
        </p>
      )}
      <a
        href={BOOKING_HREF}
        className="mt-6 inline-flex items-center gap-2 self-start text-sm font-medium text-royal underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lapis"
      >
        Ask about it <span className="sr-only">: {service.name}</span>
        <span aria-hidden>→</span>
      </a>
    </article>
  );
}

export function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-ivory">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="max-w-xl">
          <Eyebrow>SERVICES</Eyebrow>
          <h2
            id="services-title"
            className="mt-5 font-serif text-4xl font-medium leading-tight text-lapis sm:text-5xl"
          >
            Choose your massage
          </h2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.name} service={s} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function BenefitsSection() {
  return (
    <section id="benefits" aria-labelledby="benefits-title" className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mx-auto max-w-xl text-center">
          <h2
            id="benefits-title"
            className="font-serif text-4xl font-medium leading-tight text-lapis sm:text-5xl"
          >
            Your experience with us
          </h2>
        </div>
        <ul className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
          {benefits.map((b) => {
            const Icon = benefitIcons[b.icon];
            return (
              <li key={b.title} className="text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-ivory text-gold">
                  <Icon />
                </span>
                <h3 className="mt-5 font-serif text-2xl font-medium text-lapis">{b.title}</h3>
                <p className="mx-auto mt-2 max-w-xs leading-relaxed text-midnight/75">{b.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function FeaturedCTA() {
  return (
    <section aria-labelledby="cta-title" className="bg-lapis text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-6 py-20 text-center md:py-24">
        <span className="h-px w-12 bg-gold" aria-hidden />
        <h2
          id="cta-title"
          className="mt-8 max-w-2xl font-serif text-4xl font-medium leading-tight sm:text-5xl"
        >
          Your moment of well-being starts here.
        </h2>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-white/80">
          Book your appointment and find a space to pause.
        </p>
        <ButtonLink href={BOOKING_HREF} variant="light" className="mt-10">
          Book an appointment
        </ButtonLink>
      </div>
    </section>
  );
}

async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export function Footer() {
  return (
    <footer className="bg-midnight text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-3 text-sm text-white/70">{brand.closingLine}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-white/80 transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-2 text-sm text-white/80">
          {contact.phone && <p>{contact.phone}</p>}
          {contact.address && <p>{contact.address}</p>}
          {contact.instagram && (
            <a
              href={contact.instagram}
              className="hover:text-gold focus-visible:outline-2 focus-visible:outline-gold"
            >
              Instagram
            </a>
          )}
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-6 py-6 text-xs text-white/60">
          © <CopyrightYear /> {brand.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
