# Dom Wszędzie — landing page

Landing page do przedsprzedaży e-booka i audiobooka „Dom Wszędzie” (Danuta Stefankiewicz).
Zbudowany w Next.js (App Router) + TypeScript + Tailwind CSS, na podstawie projektu graficznego.

## Uruchomienie

```bash
npm install
npm run dev
```

Strona wystartuje pod `http://localhost:3000`.

## Struktura

- `app/page.tsx` — strona główna, spina wszystkie sekcje w kolejności z briefu.
- `components/` — jedna sekcja = jeden komponent (Hero, ProblemSection, AboutBook, ForWhom,
  Contents, Pricing, AuthorNote, AboutAuthor, FAQ, FinalCTA, Footer).
- `lib/config.ts` — **data premiery i ceny** (jedno miejsce; zmiana tu aktualizuje całą stronę).
- `app/globals.css` — tokeny kolorów/przyciski jako klasy pomocnicze (`.btn-accent`, `.btn-outline`…).
- `tailwind.config.ts` — paleta (`ink`, `cream`, `accent`…) i fonty (Fraunces + Work Sans przez `next/font/google`).
- `public/book-cover.jpg` — okładka książki użyta w sekcji hero.

## Sprzedaż: płatności i wysyłka

Jak to działa:

1. Klient zaznacza dwie zgody (regulamin + dostarczenie treści cyfrowej), opcjonalnie „fakturę na firmę”
   (nazwa + NIP, sprawdzany sumą kontrolną) i klika „Kupuję…”.
2. `app/api/checkout` tworzy płatność Stripe Checkout (cena liczona na serwerze: przedsprzedaż albo po premierze)
   i przekierowuje na stronę płatności (BLIK, Przelewy24, karta). Stripe zbiera imię, nazwisko i adres do faktury.
3. Po płatności Stripe woła `app/api/stripe/webhook`:
   - faktura w Fakturowni (`lib/server/fakturownia.ts`, stawka ZW, status „opłacona”); link do niej trafia do maila,
   - przed premierą — mail z potwierdzeniem zamówienia i zgody,
   - po premierze — od razu mail z linkiem do pobrania.
4. Od dnia premiery `app/api/cron/deliver` (Vercel Cron, codziennie ok. 8:05) wysyła linki do pobrania
   wszystkim zamówieniom z przedsprzedaży. Codziennie też wystawia brakujące faktury (np. sprzed
   włączenia Fakturowni) i wysyła je klientom z Fakturowni. Można też uruchomić ręcznie (patrz komentarz w pliku).
5. Link z maila (`app/api/download`) jest podpisany, ważny rok, i przekierowuje do pliku.

Zamówienia, stan wysyłki i numer faktury są trzymane w Stripe (metadane płatności), bez osobnej bazy danych.
Faktury wystawia wyłącznie Fakturownia — Stripe nie (w Stripe wyłączyć też e-maile z potwierdzeniem płatności).

### Uruchomienie (jednorazowo)

1. **Stripe** (konto TRANQUILO GROUP): włączyć BLIK, Przelewy24 i karty (Settings → Payment methods),
   dodać webhook `https://<domena>/api/stripe/webhook` ze zdarzeniami `checkout.session.completed`
   i `checkout.session.async_payment_succeeded`.
2. **Resend**: konto, zweryfikowana domena nadawcy (rekordy DNS), klucz API.
3. **Fakturownia**: `FAKTUROWNIA_API_TOKEN` i `FAKTUROWNIA_EXEMPT_REASON` (opis w `.env.example`).
4. **Pliki**: wgrać e-book i audiobook (np. Vercel Blob) i wpisać adresy w `FILE_EBOOK_URL` / `FILE_AUDIOBOOK_URL` (ZIP z MP3) / `FILE_AUDIOBOOK_M4B_URL` (M4B).
5. **Vercel → Settings → Environment Variables**: wszystkie zmienne z `.env.example`.

Do testów lokalnych `STRIPE_API_URL`, `RESEND_API_URL` i `FAKTUROWNIA_API_URL` mogą wskazywać atrapy API — w produkcji ich nie ustawiamy.

## Co jeszcze do zrobienia przed publikacją

- **Ceny i data** — w `lib/config.ts` (89/89/139 zł w przedsprzedaży, 99/99/159 zł po premierze; premiera 21.12.2026).
- **Fragmenty** — linki „Czytaj fragment” / „Posłuchaj fragmentu” w `AuthorNote.tsx` prowadzą na razie donikąd (`#fragment`),
  trzeba podpiąć realne pliki/podglądy.
- **Zdjęcie autorki** — obecnie placeholder w `AboutAuthor.tsx`, do podmiany na plik w `public/`.
- **FAQ** — odpowiedź o formacie e-booka (PDF / EPUB) czeka na doprecyzowanie.
- **Regulamin / polityka prywatności** — `app/regulamin`, `app/polityka-prywatnosci` (dane sprzedawcy w `lib/seller.ts`).
  Data wejścia w życie regulaminu: stała `EFFECTIVE_DATE` w `app/regulamin/page.tsx`.
- **Przełącznik PRZEDSPRZEDAŻ → KUP TERAZ** — automatyczny, według `PREMIERE_AT` w `lib/config.ts`.
