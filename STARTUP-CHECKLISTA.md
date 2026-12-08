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
- [ ] **Resend: założyć konto Danuty** (Patryk w zespole), dodać i zweryfikować jej domenę w DNS,
      nowy `RESEND_API_KEY` i `MAIL_FROM` (np. `Dom Wszędzie <sklep@domena>`);
      konto testowe Patryka odpiąć
- [ ] Resend: plan darmowy ≈100 maili/dzień — przy >100 zamówieniach w przedsprzedaży
      wykupić płatny plan na miesiąc premiery
- [ ] Stripe: weryfikacja konta zakończona; BLIK i Przelewy24 włączone na koncie produkcyjnym
- [ ] Webhook produkcyjny: adres BEZ podwójnego ukośnika i bez `/` na końcu, na stałą domenę (nie adres pojedynczego wdrożenia)
- [ ] Stripe produkcyjny: klucz `sk_live_…`, nowy webhook na docelową domenę, nowy `whsec_…`
- [ ] Vercel: plan **Pro** (Hobby nie pozwala na sprzedaż)
- [ ] Vercel: komplet zmiennych w **Production** (nowe sekrety, SITE_URL = docelowa domena)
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
- [ ] `MAIL_REPLY_TO=sklep@domwszedzie.pl` w Vercelu (Production)

## Na premierę (17.12)
- [ ] Pliki e-booka (i audiobooka) wgrane, `FILE_EBOOK_URL` / `FILE_AUDIOBOOK_URL` w Production
