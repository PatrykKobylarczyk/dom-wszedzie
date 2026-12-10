# Lista przed startem sprzedaży

Stan: testy na kontach Patryka, potem przepięcie na konta Danuty / TRANQUILO GROUP.

## Testy na podglądzie `poprawki-v2` — ZALICZONE 8.12.2026
Płatność → potwierdzenie → wysyłka w dniu premiery (cron) → zakup po premierze → wstrzymanie przy braku pliku.

- [x] Stripe: piaskownica, webhook na `https://<podgląd>/api/stripe/webhook`
      (`checkout.session.completed`, `checkout.session.async_payment_succeeded`)
- [x] Vercel: zmienne tylko w **Preview** (STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET,
      RESEND_API_KEY, MAIL_FROM, SITE_URL, DOWNLOAD_SECRET, CRON_SECRET, FILE_EBOOK_URL)
- [x] Usunąć testowy `STRIPE_WEBHOOK_SECRET` z **Production** (trafił tam przez pomyłkę)
- [x] Vercel: wyłączona ochrona podglądów (Deployment Protection), żeby Stripe dotarł do webhooka
- [x] **Resend: TYMCZASOWO konto Patryka**, nadawca `onboarding@resend.dev` (maile tylko na adres Patryka)
- [x] Test zakupu kartą 4242 4242 4242 4242 → mail z potwierdzeniem

## Przed startem (przepięcie na konta Danuty)
- [x] **Resend produkcyjny** (10.12): konto na `sklep@domwszedzie.pl`, domena `domwszedzie.pl`
      zweryfikowana (region Irlandia; DKIM, `send`/`rsend`, DMARC w home.pl; odbiór wyłączony),
      w Production: `RESEND_API_KEY`, `MAIL_FROM=Dom Wszędzie <sklep@domwszedzie.pl>`, `MAIL_REPLY_TO`
- [ ] Resend: dodać Danutę do zespołu (Settings → Team)
- [ ] Resend: plan darmowy ≈100 maili/dzień — przy >100 zamówieniach w przedsprzedaży
      wykupić płatny plan na miesiąc premiery
- [x] Stripe: weryfikacja konta zakończona (10.12: Payments, Payouts, BLIK aktywne)
- [ ] Stripe: Przelewy24 włączone (Settings → Payment methods)
- [x] Stripe produkcyjny (10.12): klucz ograniczony `rk_live_…` („Full access — except sensitive operations”) jako `STRIPE_SECRET_KEY`,
      webhook `https://domwszedzie.pl/api/stripe/webhook` (2 zdarzenia checkout.session, Snapshot), `STRIPE_WEBHOOK_SECRET` — tylko Production
- [x] Vercel: plan **Pro**
- [x] Vercel Production: nowe `DOWNLOAD_SECRET`, `CRON_SECRET`, `SITE_URL=https://domwszedzie.pl`, Resend, Stripe
- [ ] Vercel Production: Fakturownia (token, podstawa zwolnienia, domena) i pliki na premierę
- [ ] Domena **domwszedzie.pl** (home.pl) podpięta w Vercelu (`siteUrl` w `lib/seller.ts` już ustawiony)
- [x] Ostateczne ceny w `lib/config.ts` (89/89/139, po premierze 99/99/159)
- [x] Format e-booka: PDF (FAQ i opis e-booka w cenniku)
- [x] Audiobook wychodzi razem z e-bookiem 17.12
- [ ] Format audiobooka: jeden plik (np. MP3/M4B) czy wiele rozdziałów? Przy wielu plikach — spakować w jeden ZIP (sklep wysyła jeden link na plik)
- [ ] Księgowa: VAT, faktury/paragony
- [ ] Danuta akceptuje regulamin i politykę prywatności
- [ ] Prawdziwa płatność BLIK-iem za kilka zł + zwrot
- [ ] Usunąć `NEXT_PUBLIC_PREMIERE_AT` oraz testowe `FILE_EBOOK_URL` i `FILE_AUDIOBOOK_URL` z Preview (jeśli zostały); nie mogą trafić do Production
- [ ] Scalić `poprawki-v2` do `main`

## Poczta sklep@domwszedzie.pl (home.pl)
- [x] Domena przypisana do serwera home.pl (poczta: Twój serwer, WWW: brak obsługi — strona zostaje na Vercelu)
- [x] Skrzynka `sklep@domwszedzie.pl` założona (2 GB), hasło zapisane i przekazane Danucie
- [x] Test: mail z zewnątrz dochodzi na `sklep@domwszedzie.pl`
- [ ] **Ustalić z Danutą, jak ma czytać tę pocztę:** podpiąć do jej Gmaila
      (POP3 + „Wyślij jako”), program pocztowy, czy tylko poczta przez przeglądarkę w home.pl
- [x] DKIM w home.pl — przy przypisaniu domeny był błąd; ponowić (Akcje przy domenie) albo zgłosić do home.pl
- [x] Kontakt `sklep@domwszedzie.pl` w `lib/seller.ts` (regulamin, polityka prywatności, stopki strony i maili)
- [x] `MAIL_REPLY_TO=sklep@domwszedzie.pl` w Vercelu (Production)

## Faktury — Fakturownia (wymaganie Danuty, 8.12)
Ustalenia:
- Sprzedawca zwolniony z VAT → pozycje **ZW** (nie 5%). Ceny na stronie = ceny końcowe.
- Faktury wystawia **tylko Fakturownia**; Stripe nie wystawia faktur (w Checkout faktury Stripe wyłączone;
  w Stripe wyłączyć też automatyczne potwierdzenia/paragony: Settings → Customer emails).
- Klient po płatności dostaje automatycznie: potwierdzenie + fakturę (+ link do pobrania; w przedsprzedaży link w dniu premiery).
- Możliwość faktury na firmę z NIP-em.
- Zgody (dostarczenie treści cyfrowej przed 14 dniami + utrata prawa odstąpienia) — już są.
- Przed startem próbny zakup całej ścieżki, z fakturą.

Do zrobienia:
- [x] Integracja Fakturownia API (kod): faktura po opłaceniu, link do faktury w mailu, bez duplikatów
      (przetestowane na atrapach 10.12; brakujące faktury wystawia codzienny cron i wysyła z Fakturowni)
- [x] Checkout: dane do faktury (imię i nazwisko + adres w Stripe, opcjonalnie firma + NIP na stronie)
- [x] Regulamin (faktura e-mailem, zwolnienie z VAT) i polityka prywatności (Fakturownia, home.pl)
- [ ] Vercel (Production): `FAKTUROWNIA_API_TOKEN` (subdomena z tokena) i `FAKTUROWNIA_EXEMPT_REASON`; `FAKTUROWNIA_DOMAIN` tylko gdy token bez „/nazwa-konta”
- [ ] Fakturownia: sprawdzić dane sprzedawcy (TRANQUILO GROUP) i numerację faktur w ustawieniach konta
- [ ] Próbna faktura na prawdziwej Fakturowni (próbny zakup) — potem anulować/usunąć w Fakturowni
- [ ] Od Danuty: subdomena konta Fakturowni (xxx.fakturownia.pl) i token API (Ustawienia → API) → Vercel
- [ ] Od księgowej: podstawa zwolnienia z VAT do faktury (np. art. 113 ust. 1/9 ustawy o VAT),
      czy w przedsprzedaży faktura od razu przy płatności, czy faktury B2B (z NIP) idą do KSeF
      (Fakturownia ma integrację z KSeF — do włączenia w jej ustawieniach)
- [x] Stripe: e-maile z potwierdzeniem płatności/paragonem i zwrotem — wyłączone (sprawdzone 10.12)

## Na premierę (17.12)
- [ ] Pliki e-booka (i audiobooka) wgrane, `FILE_EBOOK_URL` / `FILE_AUDIOBOOK_URL` w Production
