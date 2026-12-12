import type { Metadata } from "next";
import { PREMIERE_LONG, isPreorder } from "@/lib/config";
import { env } from "@/lib/server/env";
import { invoicingEnabled } from "@/lib/server/fakturownia";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dziękuję za zamówienie — Dom Wszędzie",
  robots: { index: false },
};

export default function ThankYou() {
  const preorder = isPreorder();
  const filesReady = Boolean(env.fileUrl("ebook"));
  const withInvoice = invoicingEnabled() ? " wraz z fakturą" : "";
  return (
    <main className="flex min-h-screen items-center justify-center bg-cream px-6 py-20">
      <div className="flex max-w-xl flex-col items-center gap-6 text-center">
        <div className="kicker">Zamówienie przyjęte</div>
        <h1 className="font-serif text-4xl font-medium italic text-ink md:text-5xl">
          Dziękuję!
        </h1>
        {preorder ? (
          <p className="text-lg leading-relaxed text-ink-soft">
            Na Twój adres e-mail wysłałam potwierdzenie zamówienia{withInvoice}. W dniu premiery,{" "}
            <strong className="font-medium text-ink">{PREMIERE_LONG}</strong>, dostaniesz
            osobnego maila z linkiem do pobrania.
          </p>
        ) : !filesReady ? (
          <p className="text-lg leading-relaxed text-ink-soft">
            Na Twój adres e-mail wysłałam potwierdzenie zamówienia{withInvoice}. Link do pobrania dostaniesz
            osobnym mailem najpóźniej w ciągu doby.
          </p>
        ) : (
          <p className="text-lg leading-relaxed text-ink-soft">
            Link do pobrania{withInvoice} jest już w drodze na Twój adres e-mail. Powinien dotrzeć w ciągu
            kilku minut.
          </p>
        )}
        <p className="text-sm text-muted">
          Nie widzisz maila? Zajrzyj do folderu „Oferty” lub „Spam”.
        </p>
        <p className="font-serif text-xl italic text-accent-deep">Danuta Stefankiewicz</p>
        <a href="/" className="btn-outline mt-4">
          Wróć na stronę
        </a>
      </div>
    </main>
  );
}
