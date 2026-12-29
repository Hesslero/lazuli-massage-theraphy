import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { brand } from "../content";
import { allSegments, pagePath, parseSegments, ui } from "../i18n";
import { privacy, terms } from "../legal";
import { Consent } from "../components/Consent";
import "../globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

/** All pages prerendered: home, privacy and terms, in English ("/...") and Spanish ("/es/..."). */
export function generateStaticParams() {
  return allSegments.map((lang) => ({ lang }));
}
export const dynamicParams = false;

// The share image lives at app/opengraph-image.png (served at /opengraph-image.png).
// openGraph below replaces the inherited one, so the image is named here.
const shareImage = { url: "/opengraph-image.png", width: 1200, height: 630, alt: "Lazuli Massage Therapy logo" };

export async function generateMetadata({ params }: LayoutProps<"/[[...lang]]">): Promise<Metadata> {
  const { lang, page } = parseSegments((await params).lang) ?? { lang: "en" as const, page: "home" as const };
  const t = ui[lang].meta;
  const legal = page === "privacy" ? privacy[lang] : page === "terms" ? terms[lang] : null;
  const alternates = {
    canonical: pagePath(lang, page),
    languages: { en: pagePath("en", page), es: pagePath("es", page), "x-default": pagePath("en", page) },
  };
  if (legal) {
    return {
      metadataBase: new URL("https://lazulimassagetherapy.com"),
      title: `${legal.title} | ${brand.name}`,
      description: legal.intro,
      alternates,
    };
  }
  return {
    // Absolute base for the share image (app/opengraph-image.png) in link previews
    metadataBase: new URL("https://lazulimassagetherapy.com"),
    title: t.title,
    description: t.description,
    alternates,
    openGraph: {
      title: brand.name,
      description: t.share,
      type: "website",
      url: pagePath(lang, "home"),
      siteName: brand.name,
      locale: lang === "es" ? "es_US" : "en_US",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: brand.name,
      description: t.share,
      images: [shareImage],
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[[...lang]]">) {
  const route = parseSegments((await params).lang);
  if (!route) notFound();
  const { lang } = route;
  return (
    <html
      lang={lang}
      className={`${cormorant.variable} ${dmSans.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Hide animated elements before first paint; Motion.tsx reveals them.
            Falls back to visible if animations never start. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var r=document.documentElement;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;r.classList.add('anim');setTimeout(function(){if(!r.classList.contains('anim-ready'))r.classList.remove('anim')},2500)})();`,
          }}
        />
      </head>
      <body id="top">
        {children}
        <Consent lang={lang} />
      </body>
    </html>
  );
}
