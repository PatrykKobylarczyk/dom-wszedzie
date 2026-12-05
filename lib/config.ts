// Jedno miejsce na dane, które będą się zmieniać (data premiery, ceny).

// Data premiery — zmień tu, a zaktualizuje się cała strona.
export const PREMIERE_LONG = "17 grudnia 2026";
export const PREMIERE_SHORT = "17.12.2026";
// Moment premiery (czas polski). Od tej chwili strona sama przełącza się
// z „Przedsprzedaży” na „Kup teraz” i pokazuje ceny po premierze.
export const PREMIERE_AT = new Date("2026-12-17T00:00:00+01:00");

// Ceny w złotych: w przedsprzedaży i po premierze.
export const PRICES = {
  ebook: { presale: 77, regular: 99 },
  audiobook: { presale: 77, regular: 99 },
  bundle: { presale: 99, regular: 129 },
} as const;

export type ProductKey = keyof typeof PRICES;
