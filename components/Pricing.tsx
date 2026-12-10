"use client";

import { useState } from "react";
import { PREMIERE_LONG, PRICES, type ProductKey } from "@/lib/config";
import { isValidNip } from "@/lib/nip";

type Props = {
  preorderMode: boolean;
};

const tiers: {
  key: ProductKey;
  name: string;
  description: string;
  cta: string;
  featured?: boolean;
}[] = [
  {
    key: "ebook",
    name: "E-book",
    description: "„Dom Wszędzie” w wersji elektronicznej (PDF).",
    cta: "Kupuję e-book",
  },
  {
    key: "bundle",
    name: "E-book + audiobook",
    description: "Czytaj i słuchaj wtedy, kiedy masz na to ochotę.",
    cta: "Wybieram pakiet",
    featured: true,
  },
  {
    key: "audiobook",
    name: "Audiobook",
    description:
      "Posłuchaj „Dom Wszędzie” w domu, w drodze albo wtedy, kiedy właśnie zaczynasz coś od nowa.",
    cta: "Kupuję audiobook",
  },
];

// Ile taniej pakiet niż e-book i audiobook kupione osobno.
function bundleSaving(preorder: boolean) {
  const k = preorder ? "presale" : "regular";
  return PRICES.ebook[k] + PRICES.audiobook[k] - PRICES.bundle[k];
}

export default function Pricing({ preorderMode }: Props) {
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [acceptDigital, setAcceptDigital] = useState(false);
  const [companyInvoice, setCompanyInvoice] = useState(false);
  const [company, setCompany] = useState("");
  const [nip, setNip] = useState("");
  const [loading, setLoading] = useState<ProductKey | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function buy(product: ProductKey) {
    setError(null);
    if (!acceptTerms || !acceptDigital) {
      setError("Zaznacz obie zgody, żeby przejść do płatności.");
      document.getElementById("zgody")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (companyInvoice && (!company.trim() || !isValidNip(nip))) {
      setError(
        !company.trim()
          ? "Podaj nazwę firmy do faktury."
          : "Sprawdź NIP — powinien mieć 10 cyfr.",
      );
      document.getElementById("zgody")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setLoading(product);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product,
          acceptTerms,
          acceptDigital,
          invoice: companyInvoice ? { company, nip } : undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) throw new Error(data.error || "Błąd płatności");
      window.location.href = data.url;
    } catch (e) {
      setError(
        e instanceof Error && e.message
          ? e.message
          : "Nie udało się rozpocząć płatności. Spróbuj ponownie.",
      );
      setLoading(null);
    }
  }

  return (
    <section id="wybierz" className="bg-white px-6 py-20 md:px-16 lg:px-[120px] lg:py-32">
      <div className="mx-auto flex max-w-content flex-col items-center gap-14">
        <div className="text-center">
          <div className="kicker">{preorderMode ? "Przedsprzedaż" : "Dostępne"}</div>
          <h2 className="mt-4 font-serif text-3xl font-medium italic text-ink md:text-4xl">
            Wybierz swoją wersję
          </h2>
        </div>

        <div className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {tiers.map((tier) => {
            const price = PRICES[tier.key];
            return (
              <div
                key={tier.key}
                className={`relative flex flex-col gap-4 rounded border p-8 ${
                  tier.featured ? "border-accent bg-accent-soft" : "border-line bg-white"
                }`}
              >
                {tier.featured && (
                  <div className="absolute -top-3 left-8 rounded-full bg-accent px-3 py-1 text-[11px] uppercase tracking-wider text-white">
                    Najkorzystniejszy wybór
                  </div>
                )}
                <div className="font-serif text-xl italic text-ink">{tier.name}</div>
                <p className="min-h-[48px] text-sm leading-relaxed text-muted">
                  {tier.description}
                </p>
                <div className="mt-2">
                  <div className="text-xs text-muted">{preorderMode ? "Przedsprzedaż" : "Cena"}</div>
                  <div className="font-serif text-2xl text-ink">
                    {preorderMode ? price.presale : price.regular} zł
                  </div>
                  {preorderMode && (
                    <div className="mt-0.5 text-xs text-muted/70 line-through">
                      Cena po premierze: {price.regular} zł
                    </div>
                  )}
                  {tier.key === "bundle" && (
                    <div className="mt-2 text-sm font-medium text-accent-deep">
                      Oszczędzasz {bundleSaving(preorderMode)} zł względem zakupu osobno
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => buy(tier.key)}
                  disabled={loading !== null}
                  className={`mt-auto justify-center disabled:cursor-wait disabled:opacity-60 ${
                    tier.featured ? "btn-accent" : "btn-outline"
                  }`}
                >
                  {loading === tier.key ? "Przechodzę do płatności…" : tier.cta}
                </button>
              </div>
            );
          })}
        </div>

        <fieldset id="zgody" className="flex w-full max-w-2xl flex-col gap-3 text-sm text-ink-soft">
          <legend className="sr-only">Zgody wymagane do zakupu</legend>
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={acceptTerms}
              onChange={(e) => setAcceptTerms(e.target.checked)}
              className="mt-1 h-4 w-4 flex-none accent-[#B85C74]"
            />
            <span>
              Akceptuję{" "}
              <a href="/regulamin" target="_blank" className="text-accent-deep underline">
                Regulamin
              </a>{" "}
              i zapoznałam/em się z{" "}
              <a href="/polityka-prywatnosci" target="_blank" className="text-accent-deep underline">
                Polityką prywatności
              </a>
              .
            </span>
          </label>
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={acceptDigital}
              onChange={(e) => setAcceptDigital(e.target.checked)}
              className="mt-1 h-4 w-4 flex-none accent-[#B85C74]"
            />
            <span>
              Żądam dostarczenia treści cyfrowej przed upływem 14 dni od zawarcia umowy i przyjmuję do
              wiadomości, że po jej dostarczeniu tracę prawo do odstąpienia od umowy.
            </span>
          </label>
          <label className="mt-2 flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={companyInvoice}
              onChange={(e) => setCompanyInvoice(e.target.checked)}
              className="mt-1 h-4 w-4 flex-none accent-[#B85C74]"
            />
            <span>Chcę fakturę na firmę (z NIP-em).</span>
          </label>
          {companyInvoice && (
            <div className="grid gap-3 pl-7 sm:grid-cols-[2fr_1fr]">
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Nazwa firmy"
                autoComplete="organization"
                aria-label="Nazwa firmy"
                className="rounded border border-line bg-white px-3 py-2 text-ink placeholder:text-muted/70"
              />
              <input
                type="text"
                inputMode="numeric"
                value={nip}
                onChange={(e) => setNip(e.target.value)}
                placeholder="NIP"
                aria-label="NIP"
                className="rounded border border-line bg-white px-3 py-2 text-ink placeholder:text-muted/70"
              />
              <p className="text-xs text-muted sm:col-span-2">
                Adres firmy podasz na stronie płatności jako adres rozliczeniowy.
              </p>
            </div>
          )}
          {error && (
            <p role="alert" className="font-medium text-accent-deep">
              {error}
            </p>
          )}
        </fieldset>

        <p className="text-center text-sm text-muted">
          {preorderMode
            ? `Kupujesz teraz — swoją wersję otrzymasz e-mailem w dniu premiery, ${PREMIERE_LONG}.`
            : "Po opłaceniu zamówienia otrzymasz swoją wersję na adres e-mail."}
          <br />
          Fakturę wyślemy e-mailem po płatności.
          <br />
          Płatność BLIK, Przelewy24 lub kartą.
        </p>
      </div>
    </section>
  );
}
