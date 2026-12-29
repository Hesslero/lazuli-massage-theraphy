import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { brand } from "../content";
import { homePath, langFromSegments, ui } from "../i18n";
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

/** Two pages, both prerendered: "/" (English) and "/es" (Spanish). */
export function generateStaticParams() {
  return [{ lang: [] }, { lang: ["es"] }];
}
export const dynamicParams = false;

// The share image lives at app/opengraph-image.png (served at /opengraph-image.png).
// openGraph below replaces the inherited one, so the image is named here.
const shareImage = { url: "/opengraph-image.png", width: 1200, height: 630, alt: "Lazuli Massage Therapy logo" };

export async function generateMetadata({ params }: LayoutProps<"/[[...lang]]">): Promise<Metadata> {
  const lang = langFromSegments((await params).lang) ?? "en";
  const t = ui[lang].meta;
  return {
    // Absolute base for the share image (app/opengraph-image.png) in link previews
    metadataBase: new URL("https://lazulimassagetherapy.com"),
    title: t.title,
    description: t.description,
    alternates: {
      canonical: homePath[lang],
      languages: { en: homePath.en, es: homePath.es, "x-default": homePath.en },
    },
    openGraph: {
      title: brand.name,
      description: t.share,
      type: "website",
      url: homePath[lang],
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
  const lang = langFromSegments((await params).lang);
  if (!lang) notFound();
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
      <body id="top">{children}</body>
    </html>
  );
}
