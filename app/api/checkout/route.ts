import { NextResponse } from "next/server";
import { PRICES, PRODUCTS, PREMIERE_LONG, isPreorder, isProductKey } from "@/lib/config";
import { env } from "@/lib/server/env";
import { ORDER_SOURCE, stripe } from "@/lib/server/stripe";

export const dynamic = "force-dynamic";

// Tworzy sesję płatności Stripe Checkout i zwraca adres, na który przekierowujemy kupującego.
// Cena liczona jest tutaj, po stronie serwera (przedsprzedaż albo cena po premierze).
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const product = body?.product;
  if (!isProductKey(product)) {
    return NextResponse.json({ error: "Nieznany produkt" }, { status: 400 });
  }
  if (body?.acceptTerms !== true || body?.acceptDigital !== true) {
    return NextResponse.json({ error: "Wymagane zgody nie zostały zaznaczone" }, { status: 400 });
  }

  const preorder = isPreorder();
  const price = preorder ? PRICES[product].presale : PRICES[product].regular;
  const site = env.siteUrl();
  const consentAt = new Date().toISOString();

  try {
    const session = await stripe().checkout.sessions.create({
      mode: "payment",
      locale: "pl",
      currency: "pln",
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "pln",
            unit_amount: price * 100,
            product_data: {
              name: PRODUCTS[product].name,
              description: preorder
                ? `Przedsprzedaż — wysyłka linku do pobrania w dniu premiery, ${PREMIERE_LONG}.`
                : "Link do pobrania wyślemy na Twój adres e-mail zaraz po płatności.",
            },
          },
        },
      ],
      // Metody płatności (BLIK, Przelewy24, karty) włącza się w panelu Stripe.
      metadata: {
        source: ORDER_SOURCE,
        product,
        preorder: String(preorder),
        terms_accepted_at: consentAt,
        digital_consent_at: consentAt,
      },
      payment_intent_data: {
        metadata: { source: ORDER_SOURCE, product },
      },
      success_url: `${site}/dziekujemy?zamowienie={CHECKOUT_SESSION_ID}`,
      cancel_url: `${site}/#wybierz`,
    });
    return NextResponse.json({ url: session.url });
  } catch (e) {
    console.error("Stripe checkout error", e);
    return NextResponse.json(
      { error: "Nie udało się rozpocząć płatności. Spróbuj ponownie za chwilę." },
      { status: 502 },
    );
  }
}
