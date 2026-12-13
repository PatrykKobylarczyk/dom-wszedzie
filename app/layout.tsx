import type { Metadata } from "next";
import { DM_Sans, Whisper, Work_Sans } from "next/font/google";
import "./globals.css";
import { PREMIERE_LONG } from "@/lib/config";

// Nagłówki i cytaty (klasa font-serif) — DM Sans, prosta czcionka bezszeryfowa.
const dmSans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-work-sans",
  display: "swap",
});

// Odręczna czcionka tytułu „Dom Wszędzie” (Google Fonts, licencja OFL).
const whisper = Whisper({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-whisper",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dom Wszędzie — Danuta Stefankiewicz",
  description: `Stwórz swój bezpieczny zakątek. E-book i audiobook „Dom Wszędzie”. Premiera ${PREMIERE_LONG}.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" className={`${dmSans.variable} ${workSans.variable} ${whisper.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
