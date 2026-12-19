# Design Specification — Massage Therapy Landing Page

## 1. Project Overview

Build a modern, minimalist, premium-feeling landing page for a massage therapy business. The primary business goal is to convert visitors into appointment inquiries or bookings through a prominent Call to Action (CTA).

The visual identity is inspired by **Lapis Lazuli**, using deep lapis and royal blues, restrained gold accents, warm ivory, and white. The experience should feel calm, trustworthy, polished, and welcoming rather than clinical or overly luxurious.

This document defines the visual direction, page structure, content guidance, responsive behavior, accessibility expectations, and implementation requirements.

## 2. Design Principles

- **Minimalist:** generous whitespace, clear hierarchy, limited visual clutter.
- **Calm and restorative:** soft transitions, balanced spacing, natural imagery, and restrained motion.
- **Premium but approachable:** refined typography and subtle gold details without making the service feel inaccessible.
- **Conversion-focused:** make booking or contacting the business the clearest next step.
- **Consistent:** use the Lapis Lazuli palette throughout all sections and interactive states.

Use solid colour backgrounds only: no gradients, blurred colour clouds or frosted-glass effects. Avoid heavy dark surfaces, hard edges, heavy shadows, crowded layouts, and generic spa clichés.

## 3. Color Palette

Use these colors as the only core brand palette. Tints may be created from these colors when needed, but do not introduce unrelated accent colors.

| Token | Hex | Intended use |
|---|---|---|
| Lapis Blue | `#123B68` | Primary brand color, headings on light backgrounds, primary buttons |
| Royal Blue | `#174F83` | Secondary blue, hover states, links, supporting backgrounds |
| Gold Accent | `#D5B56A` | Small highlights, icons, dividers, subtle decorative details |
| Warm Ivory | `#F5F3EE` | Alternate section backgrounds |
| White | `#FFFFFF` | Main background, cards, text on dark sections |
| Midnight Navy | `#172B42` | Body text, dark backgrounds, footer |

### Soft tints (feminine, fluid direction)

The page now lives mostly on light, soft surfaces derived from the palette above. Deep blue is reserved for buttons, headings, the booking card and the footer.

| Token | Hex | Intended use |
|---|---|---|
| Pearl | `#FBF8F4` | Main page background |
| Mist | `#E9ECF7` | Periwinkle tint of lapis; "Your visit" background, icon chips |
| Blush | `#F3E3DE` | Warm tint toward the gold; ribbon, open FAQ items |
| Rose | `#C99A92` | Italic emphasis words in headings, small accents |

### Color usage rules

- Use Lapis Blue for primary CTAs and key brand elements.
- Use Gold Accent sparingly; it should never compete with the primary CTA.
- Use Midnight Navy for readable body text on light backgrounds.
- Use white text on dark blue surfaces.
- Maintain accessible text contrast. Do not use gold for small text on white or ivory.
- Keep the overall page light, with deep blue sections used strategically for contrast.

## 4. Typography

Use a refined, readable pairing:

- **Headings:** `Cormorant Garamond` (light weights, italic for emphasis words) for an elegant, feminine editorial feel.
- **Body and UI:** `Inter` or `DM Sans` for clean, modern readability.

Typography guidance:
- Hero heading: large, expressive, concise.
- Section headings: clear and moderately sized.
- Body text: comfortable line-height, short paragraphs, easy scanning.
- Buttons and navigation: sans-serif, medium or semibold weight.
- Avoid using too many font weights or all-caps text.

If external font loading is unavailable, use suitable serif and sans-serif fallbacks.

## 5. Page Structure

### 5.1 Header / Navigation

- Clean header with the business logo or text-based brand name on the left.
- Navigation links on the right: `Inicio`, `Servicios`, `Beneficios`, `Contacto`.
- A visible `Reservar cita` CTA button.
- Keep the header compact and uncluttered.
- On mobile, use an accessible menu button and a simple collapsible navigation.
- The header may become sticky after scrolling, provided it does not obscure content.

Use placeholder brand text until the real business name and logo are supplied.

### 5.2 Hero Section

The hero is the most important section and should communicate the service and booking action immediately.

Suggested layout:
- Two-column layout on desktop: copy on the left, calming massage/wellness photograph on the right.
- Stacked layout on mobile, with the headline and CTA appearing before or directly alongside the image.
- Warm ivory or white background, with lapis blue typography and a restrained gold detail.

Suggested copy (editable):
- Eyebrow: `TU ESPACIO DE BIENESTAR`
- Headline: `Regálate un momento para reconectar contigo.`
- Supporting text: `Disfruta de una experiencia de masaje pensada para ayudarte a desconectar de la rutina y dedicar tiempo a tu bienestar.`
- Primary CTA: `Reservar mi cita`
- Secondary CTA: `Conocer servicios`

The primary CTA must be visually dominant. Do not invent medical claims, guaranteed outcomes, certifications, or treatment benefits.

### 5.3 Trust / Introduction Section

A short introduction to the business and its approach.

Suggested heading:
`Un espacio creado para tu bienestar`

Include:
- A concise description of the massage experience.
- A welcoming, human tone.
- One supporting image or a small visual detail.
- Only include verified facts about the business, staff, experience, or facilities.

### 5.4 Services Section

Display massage services in a clean card grid.

Each service card may contain:
- Service name.
- Short description.
- Duration, only if provided by the business.
- Price, only if confirmed.
- A small `Consultar` or `Reservar` action.

Use white cards on an ivory background, subtle borders or very soft shadows, and consistent spacing. Keep descriptions concise. Do not invent service names, prices, durations, or availability; use clearly marked placeholders until confirmed.

### 5.5 Benefits / Experience Section

Present a small number of experience-focused benefits, using simple line icons if an icon library is available.

Possible themes, subject to the actual services offered:
- A dedicated moment for yourself.
- A calm and welcoming environment.
- An experience tailored to the client's preferences.

Avoid unsupported health or therapeutic promises. Keep each item brief and visually balanced.

### 5.6 Featured CTA Section

Create a distinct conversion section using Lapis Blue or Midnight Navy as the background.

Suggested copy:
- Heading: `Tu momento de bienestar comienza aquí.`
- Supporting text: `Agenda tu cita y encuentra un espacio para hacer una pausa.`
- Button: `Reservar ahora`

Use white text and a subtle gold accent. This section should feel inviting, not aggressive.

### 5.7 Contact / Booking Section

Make it easy for visitors to take the next step.

Include only the channels the business actually uses:
- Booking form or booking link.
- WhatsApp contact, if available.
- Phone number, if available.
- Address and map, if the business has a physical location and wants to publish it.
- Business hours, once confirmed.

If using a form, keep it short:
- Name.
- Preferred contact method.
- Desired service (optional, populated from confirmed services).
- Preferred date or time (optional).
- Message (optional).

Show a clear confirmation state after successful submission. Do not imply a booking is confirmed unless the business has actually confirmed it.

### 5.8 Footer

- Brand name or logo.
- Short closing line.
- Navigation links.
- Confirmed contact details and social links.
- Copyright notice.

Use a deep blue background with white text and restrained gold details.

## 6. CTA and Conversion Requirements

The main conversion goal is appointment booking or a booking inquiry.

- Use one consistent primary CTA label across the page, preferably `Reservar cita`.
- Place a CTA in the header, hero, featured CTA section, and contact section.
- All CTA buttons must lead to the same real booking destination or booking flow unless there is a clear reason otherwise.
- If WhatsApp is the booking channel, use the verified business number and a prefilled, polite inquiry message.
- Do not create fake booking functionality. If the booking destination is not yet known, use a clearly identified placeholder and document it for implementation.
- Buttons must have visible hover, focus, active, and disabled states where relevant.

## 7. Imagery and Visual Direction

Use high-quality, natural-looking photography that supports a calm and professional atmosphere.

Preferred imagery:
- A serene massage room with soft natural light.
- Neutral linens and uncluttered interiors.
- Close-up details of towels, oils, or a peaceful treatment space.
- Authentic images of the actual business when available.

Image guidance:
- Prefer warm, natural lighting and understated compositions.
- Avoid overly staged stock photos, excessive props, and images that feel medical or suggestive.
- Use consistent image treatment and rounded corners sparingly.
- Add meaningful alt text to informative images; use empty alt text for purely decorative images.
- Do not use imagery to imply services or facilities the business does not offer.

## 8. Layout, Spacing, and Components

- Use a centered content container with a consistent maximum width (approximately 1120–1200px).
- Use a spacing scale based on 8px.
- Give sections generous vertical padding.
- Keep paragraph line lengths comfortable for reading.
- Use a consistent button height, radius, and typography.
- Use soft, organic shapes: arches for photos and service cards, pill buttons, generously rounded panels.
- Use a responsive grid for service and benefit cards.
- Maintain consistent alignment and spacing across sections.

## 9. Motion and Interaction

The page should feel alive, fluid and gentle, never static. Motion is slow and soft (long eases, no hard snaps):
- Hero: text only, centred, with no photos. Words rise one by one, and below the buttons four thin parallel lines (gold, rose, periwinkle, lapis) draw themselves in, then roll slowly like calm water: one long wave, about 12 s per cycle, the lines never cross.
- An endless ribbon of calm words under the hero.
- Section titles rise word by word; cards, steps and images reveal as they scroll into view.
- Gentle scroll-linked parallax on photos and floating details; the thread linking the visit steps grows with scroll.
- Primary buttons lean toward the pointer and change colour on hover.
- Shapes: arches for photos and cards, pill buttons, rounded panels.
- Respect `prefers-reduced-motion`: all of the above stops and content shows immediately.

## 10. Responsive Behavior

The page must work well on mobile, tablet, and desktop.

### Mobile
- Single-column sections.
- Compact navigation with accessible menu controls.
- Full-width or comfortably sized CTA buttons.
- Readable typography without horizontal scrolling.
- Service cards stacked vertically.
- Contact actions easy to tap.

### Tablet
- Use balanced two-column layouts where space permits.
- Keep cards and text comfortably spaced.

### Desktop
- Use the full hero split layout.
- Display services in a balanced grid.
- Keep the content width controlled; do not stretch text across the entire screen.

## 11. Accessibility and Quality

- Use semantic HTML landmarks and a logical heading hierarchy.
- Ensure keyboard navigation works throughout.
- Provide visible focus indicators.
- Give every form control a programmatic label.
- Use descriptive link and button text.
- Maintain sufficient color contrast.
- Do not rely on color alone to communicate status.
- Compress and appropriately size images.
- Avoid layout shifts while images and fonts load.
- Ensure the page remains usable if animations are disabled.

## 12. SEO and Social Sharing

- Add a unique page title and meta description once the business name and location are known.
- Use one clear H1 describing the massage service.
- Add Open Graph title, description, and image.
- Use descriptive image filenames and alt text.
- Include local business structured data only when accurate business details are available.
- Do not publish placeholder contact details or fabricated reviews.

## 13. Suggested Component Breakdown

Organize the implementation into reusable components, for example:

- `Header`
- `MobileNavigation`
- `HeroSection`
- `IntroSection`
- `ServicesSection`
- `ServiceCard`
- `BenefitsSection`
- `FeaturedCTA`
- `BookingSection`
- `ContactForm`
- `Footer`
- `Button`

Keep content data separate from presentation where practical, especially for service cards and contact information.

## 14. Implementation Checklist

- [ ] Apply the Lapis Lazuli color palette consistently.
- [ ] Establish the typography system and spacing scale.
- [ ] Build responsive header and navigation.
- [ ] Build hero with a clear primary CTA.
- [ ] Add introduction and services sections.
- [ ] Add benefits / experience section using verified claims only.
- [ ] Add featured CTA section.
- [ ] Connect all booking CTAs to the real booking destination.
- [ ] Build contact and booking inquiry flow.
- [ ] Add footer and verified business details.
- [ ] Test mobile, tablet, and desktop layouts.
- [ ] Test keyboard navigation, focus states, and contrast.
- [ ] Optimize images, metadata, and loading performance.
- [ ] Replace all placeholders before publishing.

## 15. Information Needed Before Launch

**Content source:** services, rates, biography and contact details come from https://lazulimassagetherapy.amtamembers.com (Maria Elena Burgett, LMT) and live in `app/content.ts`. Do not add services or claims that are not on that site.

The following business-specific information must be supplied before the page is considered production-ready:

- Business name and logo.
- Exact massage services offered.
- Service descriptions, durations, and prices, if they will be displayed.
- Booking method and verified booking URL or WhatsApp number.
- Address, opening hours, and social media links, if applicable.
- Real business photography, if available.
- Any approved testimonials or credentials the business wants to display.

**Final design direction:** a clean, modern wellness landing page with deep Lapis Lazuli blue as its signature, warm ivory and white for breathing room, and restrained gold accents. The visitor should understand the service quickly and always know how to book an appointment.
