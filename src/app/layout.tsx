import "./globals.css";
import type { Metadata } from "next";
import {
  Fraunces,
  Noto_Sans_Devanagari,
  Plus_Jakarta_Sans,
} from "next/font/google";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Mahadev DJ Sound — Shadi, Baraat, Bhajan Sandhya & Satsang Sound in Bhadrajun, Jasol & Balotra",
  description:
    "Authentic Rajasthani wedding DJ, Baraat Bolero pickup, and crystal-clear Bhajan Sandhya, Jagran & Bhagwat Katha PA sound systems serving Bhadrajun, Jasol, Balotra, and Jodhpur.",
  keywords: [
    "Mahadev DJ Sound",
    "Bhadrajun DJ",
    "Jasol DJ",
    "Balotra Wedding DJ",
    "Rajasthani Bhajan Sandhya Sound",
    "Jagran Sound System Marwar",
    "Baraat DJ Pickup Rajasthan",
    "Satsang PA System Jodhpur",
  ],
  openGraph: {
    title: "Mahadev DJ Sound — Bhadrajun · Jasol · Balotra · Jodhpur",
    description:
      "Wedding Sangeet truss DJ, Baraat mobile pickup, and zero-whistle Bhajan Sandhya & Satsang sound across Marwar.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jakarta.variable} ${devanagari.variable}`}
    >
      <body className="font-sans antialiased selection:bg-saffron-soft selection:text-velvet-950">
        <a
          href="#main-content"
          className="visually-hidden fixed left-4 top-4 z-50 rounded-lg bg-velvet-950 px-4 py-2 text-sm font-semibold text-ivory-50 shadow-lg"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
