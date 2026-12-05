import "server-only";
import type Stripe from "stripe";
import { PRODUCTS, isPreorder, isProductKey, type ProductKey } from "@/lib/config";
import { env } from "./env";
import { sendDownloadLinks, sendDownloadLinksBatch, sendPreorderConfirmation } from "./mail";
import { ORDER_SOURCE, stripe } from "./stripe";

// Zamówienia nie potrzebują osobnej bazy danych: wszystko jest w Stripe.
// Stan wysyłki zapisujemy w metadanych płatności (PaymentIntent):
//   confirmation_sent_at — wysłano potwierdzenie przedsprzedaży
//   delivered_at         — wysłano link do pobrania

type Order = {
  id: string; // id sesji Checkout
  email: string;
  product: ProductKey;
  amountPln: number;
  consentAt?: string;
  paymentIntent: Stripe.PaymentIntent;
};

function toOrder(session: Stripe.Checkout.Session): Order | null {
  if (session.metadata?.source !== ORDER_SOURCE) return null;
  if (session.payment_status !== "paid") return null;
  const product = session.metadata?.product;
  const email = session.customer_details?.email;
  const pi = session.payment_intent;
  if (!isProductKey(product) || !email || !pi || typeof pi === "string") return null;
  return {
    id: session.id,
    email,
    product,
    amountPln: (session.amount_total ?? 0) / 100,
    consentAt: session.metadata?.digital_consent_at,
    paymentIntent: pi,
  };
}

// Czy wszystkie pliki tego produktu są już wgrane (FILE_*_URL ustawione)?
// Dopóki nie, nie wysyłamy linków — klient nie dostanie niedziałającego linku.
function filesReady(product: ProductKey): boolean {
  return PRODUCTS[product].files.every((f) => env.fileUrl(f));
}

async function mark(order: Order, key: "confirmation_sent_at" | "delivered_at") {
  await stripe().paymentIntents.update(order.paymentIntent.id, {
    metadata: { [key]: new Date().toISOString() },
  });
}

// Po opłaceniu zamówienia (webhook): w przedsprzedaży potwierdzenie,
// po premierze od razu link do pobrania.
export async function handlePaidSession(sessionId: string) {
  const session = await stripe().checkout.sessions.retrieve(sessionId, {
    expand: ["payment_intent"],
  });
  const order = toOrder(session);
  if (!order) return;
  const meta = order.paymentIntent.metadata;

  if (isPreorder()) {
    if (meta.confirmation_sent_at) return;
    await sendPreorderConfirmation({
      to: order.email,
      orderId: order.id,
      product: order.product,
      amountPln: order.amountPln,
      consentAt: order.consentAt,
    });
    await mark(order, "confirmation_sent_at");
  } else if (!filesReady(order.product)) {
    // Po premierze, ale pliku jeszcze nie ma: potwierdzenie teraz, link dośle codzienna wysyłka.
    if (meta.confirmation_sent_at) return;
    await sendPreorderConfirmation({
      to: order.email,
      orderId: order.id,
      product: order.product,
      amountPln: order.amountPln,
      consentAt: order.consentAt,
      afterPremiere: true,
    });
    await mark(order, "confirmation_sent_at");
  } else {
    if (meta.delivered_at) return;
    await sendDownloadLinks({
      to: order.email,
      orderId: order.id,
      product: order.product,
      consentAt: order.consentAt,
    });
    await mark(order, "delivered_at");
  }
}

// Wysyłka plików do zamówień z przedsprzedaży (zadanie cykliczne od dnia premiery).
// Wysyła najwyżej `limit` maili za jednym razem (paczkami po 100); resztę dośle przy
// kolejnym uruchomieniu.
export async function deliverPendingOrders(limit: number) {
  const result = { sent: 0, failed: 0, remaining: 0, waitingForFiles: 0 };
  if (isPreorder()) return result;

  const pending: Order[] = [];
  for await (const session of stripe().checkout.sessions.list({
    status: "complete",
    limit: 100,
    expand: ["data.payment_intent"],
  })) {
    const order = toOrder(session);
    if (!order || order.paymentIntent.metadata.delivered_at) continue;
    if (!filesReady(order.product)) {
      result.waitingForFiles++;
      continue;
    }
    if (pending.length < limit) pending.push(order);
    else result.remaining++;
  }

  for (let i = 0; i < pending.length; i += 100) {
    const chunk = pending.slice(i, i + 100);
    try {
      await sendDownloadLinksBatch(
        chunk.map((o) => ({ to: o.email, orderId: o.id, product: o.product, consentAt: o.consentAt })),
      );
    } catch (e) {
      console.error("Wysyłka paczki nieudana", e);
      result.failed += chunk.length;
      continue;
    }
    // Oznaczamy wysłane zamówienia, po 10 naraz.
    for (let j = 0; j < chunk.length; j += 10) {
      await Promise.all(chunk.slice(j, j + 10).map((o) => mark(o, "delivered_at")));
    }
    result.sent += chunk.length;
  }
  return result;
}
