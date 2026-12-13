import type { Metadata } from "next";
import { Fraunces, Whisper, Work_Sans } from "next/font/google";
import "./globals.css";
import { PREMIERE_LONG } from "@/lib/config";

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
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
    <html lang="pl" className={`${fraunces.variable} ${workSans.variable} ${whisper.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
