import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { brand } from "./content";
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

// TODO: add the city to the title/description once the location is confirmed.
export const metadata: Metadata = {
  title: brand.name,
  description:
    "Enjoy a massage experience designed to help you step away from your routine and make time for your well-being.",
  openGraph: {
    title: brand.name,
    description: "Your moment of well-being starts here. Book your appointment.",
    type: "website",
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
