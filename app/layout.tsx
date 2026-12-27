import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { brand, therapist } from "./content";
import "./globals.css";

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

export const metadata: Metadata = {
  // Absolute base for the share image (app/opengraph-image.png) in link previews
  metadataBase: new URL("https://lazulimassagetherapy.com"),
  title: `${brand.name} | Orlando, FL`,
  description: `${therapist.name}, ${therapist.title}. Swedish, prenatal, cupping, reflexology, MPS and lymphatic massage in Orlando, Florida. By appointment only. English and Spanish.`,
  openGraph: {
    title: brand.name,
    description: "Relief from chronic tension, or simply time to unwind. Massage therapy in Orlando, Florida.",
    type: "website",
    url: "/",
    siteName: brand.name,
  },
  twitter: {
    card: "summary_large_image",
    title: brand.name,
    description: "Relief from chronic tension, or simply time to unwind. Massage therapy in Orlando, Florida.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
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
