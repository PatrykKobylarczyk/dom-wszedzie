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
- [x] Resend: Danuta w zespole
- [ ] Resend: plan darmowy ≈100 maili/dzień — przy >100 zamówieniach w przedsprzedaży
      wykupić płatny plan na miesiąc premiery
- [x] Stripe: weryfikacja konta zakończona (10.12: Payments, Payouts, BLIK aktywne)
- [x] Stripe: Przelewy24 włączone (karty, BLIK, P24 aktywne)
- [x] Stripe produkcyjny (10.12): klucz ograniczony `rk_live_…` („Full access — except sensitive operations”) jako `STRIPE_SECRET_KEY`,
      webhook `https://domwszedzie.pl/api/stripe/webhook` (2 zdarzenia checkout.session, Snapshot), `STRIPE_WEBHOOK_SECRET` — tylko Production
- [x] Vercel: plan **Pro**
- [x] Vercel Production: nowe `DOWNLOAD_SECRET`, `CRON_SECRET`, `SITE_URL=https://domwszedzie.pl`, Resend, Stripe
- [x] Vercel Production + Preview: Fakturownia (token, podstawa zwolnienia, `FAKTUROWNIA_DOMAIN=danuta-stefankiewicz`)
- [x] Domena **domwszedzie.pl** podpięta w Vercelu
- [x] `www.domwszedzie.pl` — Valid
- [x] Ostateczne ceny w `lib/config.ts` (89/89/139, po premierze 99/99/159)
- [x] Format e-booka: PDF (FAQ i opis e-booka w cenniku)
- [x] Audiobook wychodzi razem z e-bookiem 21.12 (premiera przesunięta z 17.12 na 21.12)
- [x] Format audiobooka: dwa pliki — M4B (`FILE_AUDIOBOOK_M4B_URL`) i ZIP z MP3 w rozdziałach (`FILE_AUDIOBOOK_URL`); FAQ i mail opisują, który wybrać
- [x] Księgowa: VAT — sprzedaż zwolniona (ZW), faktury z Fakturowni
- [ ] Danuta akceptuje regulamin i politykę prywatności
- [x] Scalić `poprawki-v2` do `main` (12.12, commit 731c62b) — sklep działa na domwszedzie.pl
- [x] Fakturownia: plan opłacony (API wymaga opłaconego planu)
- [x] Test na produkcji 12.12 (e-book, karta, 89 zł): potwierdzenie + faktura doszły po poprawkach
      (webhook w formacie Thin, oid ≤ 40 znaków); powiadomienie na sklep@ działa
- [x] Dalsza część testu na produkcji (12.12): wysyłka linku w udawanej premierze (`sent:1`), plik pobrany; przedsprzedaż przywrócona, nowy CRON_SECRET; zamówienie testowe rozliczone
- [x] (opis testu):
      1) przedsprzedaż: mail z potwierdzeniem + faktura (incognito: TRANQUILO, zw, podstawa, opłacona);
      2) udawana premiera: przy `NEXT_PUBLIC_PREMIERE_AT` (2026-12-01…) zaznaczyć Production → Redeploy →
         `curl` z CRON_SECRET na /api/cron/deliver (albo 8:05 następnego dnia) → mail z linkami, oba pliki się pobierają;
      3) powrót: odznaczyć Production przy `NEXT_PUBLIC_PREMIERE_AT`, `FILE_EBOOK_URL`, `FILE_AUDIOBOOK_URL`, `FILE_AUDIOBOOK_M4B_URL` → Redeploy →
         strona pokazuje przedsprzedaż, 21 grudnia, 89/89/139;
      4) zwrot w Stripe, korekta/anulowanie faktury wg księgowej
- [ ] Preview nie działa do płatności (zmienne przestawione na Production) — naprawić tylko jeśli będzie potrzebny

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
- [x] Vercel (Production + Preview): `FAKTUROWNIA_API_TOKEN`, `FAKTUROWNIA_EXEMPT_REASON`, `FAKTUROWNIA_DOMAIN`
- [x] Fakturownia: na koncie tylko jedna firma — TRANQUILO GROUP sp. z o.o. (bez `FAKTUROWNIA_DEPARTMENT_ID`)
- [x] Danuta: dane spółki i faktura testowa w Fakturowni sprawdzone
- [x] Próbna faktura — w ramach testu na produkcji
- [x] Od Danuty: subdomena i token API Fakturowni
- [x] Od księgowej: podstawa zwolnienia z VAT
- [ ] Od księgowej (do potwierdzenia): czy w przedsprzedaży faktura od razu przy płatności, czy faktury B2B (z NIP) idą do KSeF
      (Fakturownia ma integrację z KSeF — do włączenia w jej ustawieniach)
- [x] Stripe: e-maile z potwierdzeniem płatności/paragonem i zwrotem — wyłączone (sprawdzone 10.12)

## Na premierę (21.12)
- [ ] Prawdziwe pliki e-booka i audiobooka wgrane, `FILE_EBOOK_URL` / `FILE_AUDIOBOOK_URL` (ZIP z MP3) / `FILE_AUDIOBOOK_M4B_URL` w Production (najpóźniej 20.12). Bez któregokolwiek z nich wysyłka tego produktu czeka
- [ ] Rano 21.12: sprawdzić, czy maile z linkami poszły (Resend → Emails, Vercel → Logs)
- [x] Rolka z 17.12 — poprawiona (premiera 21.12)

## Po premierze
- [ ] Odtwarzacz audiobooka na stronie (rozdziały, zapamiętane miejsce w przeglądarce, prędkość) — link z maila
      prowadzi przez sklep, więc dostaną go też wcześniejsi klienci
