import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import { brand } from "./content";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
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
    <html lang="en" className={`${dmSerif.variable} ${dmSans.variable} antialiased`}>
      <body id="top">{children}</body>
    </html>
  );
}
