# Lista przed startem sprzedaży

Stan: testy na kontach Patryka, potem przepięcie na konta Danuty / TRANQUILO GROUP.

## Teraz (testy na podglądzie `poprawki-v2`)
- [ ] Stripe: piaskownica, webhook na `https://<podgląd>/api/stripe/webhook`
      (`checkout.session.completed`, `checkout.session.async_payment_succeeded`)
- [ ] Vercel: zmienne tylko w **Preview** (STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET,
      RESEND_API_KEY, MAIL_FROM, SITE_URL, DOWNLOAD_SECRET, CRON_SECRET, FILE_EBOOK_URL)
- [ ] Usunąć testowy `STRIPE_WEBHOOK_SECRET` z **Production** (trafił tam przez pomyłkę)
- [ ] Vercel: wyłączona ochrona podglądów (Deployment Protection), żeby Stripe dotarł do webhooka
- [ ] **Resend: TYMCZASOWO konto Patryka**, nadawca `onboarding@resend.dev` (maile tylko na adres Patryka)
- [ ] Test zakupu kartą 4242 4242 4242 4242 → mail z potwierdzeniem

## Przed startem (przepięcie na konta Danuty)
- [ ] **Resend: założyć konto Danuty** (Patryk w zespole), dodać i zweryfikować jej domenę w DNS,
      nowy `RESEND_API_KEY` i `MAIL_FROM` (np. `Dom Wszędzie <sklep@domena>`);
      konto testowe Patryka odpiąć
- [ ] Resend: plan darmowy ≈100 maili/dzień — przy >100 zamówieniach w przedsprzedaży
      wykupić płatny plan na miesiąc premiery
- [ ] Stripe: weryfikacja konta zakończona; BLIK i Przelewy24 włączone na koncie produkcyjnym
- [ ] Stripe produkcyjny: klucz `sk_live_…`, nowy webhook na docelową domenę, nowy `whsec_…`
- [ ] Vercel: plan **Pro** (Hobby nie pozwala na sprzedaż)
- [ ] Vercel: komplet zmiennych w **Production** (nowe sekrety, SITE_URL = docelowa domena)
- [ ] Domena podpięta w Vercelu; zaktualizować `siteUrl` w `lib/seller.ts`
- [ ] Ostateczne ceny w `lib/config.ts`
- [ ] Format e-booka w FAQ (`components/FAQ.tsx`)
- [ ] Księgowa: VAT, faktury/paragony
- [ ] Danuta akceptuje regulamin i politykę prywatności
- [ ] Prawdziwa płatność BLIK-iem za kilka zł + zwrot
- [ ] Usunąć `NEXT_PUBLIC_PREMIERE_AT` i testowy `FILE_EBOOK_URL` z Preview (jeśli zostały); nie mogą trafić do Production
- [ ] Scalić `poprawki-v2` do `main`

## Na premierę (17.12)
- [ ] Pliki e-booka (i audiobooka) wgrane, `FILE_EBOOK_URL` / `FILE_AUDIOBOOK_URL` w Production
