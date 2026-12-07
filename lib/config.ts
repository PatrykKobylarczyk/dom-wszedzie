// Jedno miejsce na dane, które będą się zmieniać (data premiery, ceny, produkty).

// Data premiery — zmień tu, a zaktualizuje się cała strona.
export const PREMIERE_LONG = "17 grudnia 2026";
export const PREMIERE_SHORT = "17.12.2026";
// Moment premiery (czas polski). Od tej chwili strona sama przełącza się
// z „Przedsprzedaży” na „Kup teraz”, pokazuje ceny po premierze,
// a zamówienia z przedsprzedaży dostają maile z plikami.
// NEXT_PUBLIC_PREMIERE_AT tylko do testów na podglądzie (np. "2026-12-01T00:00:00+01:00"),
// żeby sprawdzić tryb po premierze. NIGDY nie ustawiać w Production.
export const PREMIERE_AT = new Date(
  process.env.NEXT_PUBLIC_PREMIERE_AT || "2026-12-17T00:00:00+01:00",
);

// Ceny w złotych: w przedsprzedaży i po premierze.
export const PRICES = {
  ebook: { presale: 89, regular: 99 },
  audiobook: { presale: 89, regular: 99 },
  bundle: { presale: 139, regular: 159 },
} as const;

export type ProductKey = keyof typeof PRICES;

// Nazwy produktów (na stronie płatności i w mailach) i pliki, które dostaje kupujący.
// "ebook" i "audiobook" to klucze plików ustawianych w zmiennych środowiskowych
// FILE_EBOOK_URL i FILE_AUDIOBOOK_URL (patrz .env.example).
export const PRODUCTS: Record<ProductKey, { name: string; files: FileKey[] }> = {
  ebook: { name: "„Dom Wszędzie” — e-book", files: ["ebook"] },
  audiobook: { name: "„Dom Wszędzie” — audiobook", files: ["audiobook"] },
  bundle: { name: "„Dom Wszędzie” — e-book + audiobook", files: ["ebook", "audiobook"] },
};

export type FileKey = "ebook" | "audiobook";

export const FILE_LABELS: Record<FileKey, string> = {
  ebook: "E-book „Dom Wszędzie”",
  audiobook: "Audiobook „Dom Wszędzie”",
};

export function isPreorder(now: Date = new Date()): boolean {
  return now.getTime() < PREMIERE_AT.getTime();
}

export function isProductKey(v: unknown): v is ProductKey {
  return typeof v === "string" && v in PRICES;
}
