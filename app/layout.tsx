import type { Metadata } from "next";
// Czcionki są częścią projektu (pakiety @fontsource), więc build nie pobiera nic z Google Fonts.
import "@fontsource-variable/dm-sans/wght.css"; // nagłówki i cytaty (klasa font-serif)
import "@fontsource-variable/dm-sans/wght-italic.css";
import "@fontsource-variable/work-sans/wght.css"; // zwykły tekst
import "@fontsource/whisper/400.css"; // odręczny tytuł „Dom Wszędzie” (licencja OFL)
import "./globals.css";
import { PREMIERE_LONG } from "@/lib/config";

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
    <html lang="pl">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
