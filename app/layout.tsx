import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { brand } from "./content";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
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
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable} antialiased`}>
      <body id="top">{children}</body>
    </html>
  );
}
