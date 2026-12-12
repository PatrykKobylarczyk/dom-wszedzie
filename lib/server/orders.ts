import "server-only";
import type Stripe from "stripe";
import { PRODUCTS, isPreorder, isProductKey, type ProductKey } from "@/lib/config";
import { env } from "./env";
import { createInvoice, invoicingEnabled, sendInvoiceByEmail } from "./fakturownia";
import {
  sendDownloadLinks,
  sendDownloadLinksBatch,
  sendInvoiceFailureAlert,
  sendOrderNotification,
  sendPreorderConfirmation,
} from "./mail";
import { ORDER_SOURCE, stripe } from "./stripe";

// Zamówienia nie potrzebują osobnej bazy danych: wszystko jest w Stripe.
// Stan zamówienia zapisujemy w metadanych płatności (PaymentIntent):
//   invoice_id, invoice_number, invoice_url — faktura z Fakturowni
//   confirmation_sent_at — wysłano potwierdzenie zamówienia
//   delivered_at         — wysłano link do pobrania
//   seller_notified_at   — wysłano powiadomienie do sprzedawcy
//   invoice_alert_at     — wysłano sprzedawcy alert, że faktura nie powstała

type Order = {
  id: string; // id sesji Checkout
  email: string;
  product: ProductKey;
  amountPln: number;
  consentAt?: string;
  paymentIntent: Stripe.PaymentIntent;
  session: Stripe.Checkout.Session;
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
    session,
  };
}

// Czy wszystkie pliki tego produktu są już wgrane (FILE_*_URL ustawione)?
// Dopóki nie, nie wysyłamy linków — klient nie dostanie niedziałającego linku.
function filesReady(product: ProductKey): boolean {
  return PRODUCTS[product].files.every((f) => env.fileUrl(f));
}

async function mark(order: Order, fields: Record<string, string>) {
  await stripe().paymentIntents.update(order.paymentIntent.id, { metadata: fields });
  Object.assign(order.paymentIntent.metadata, fields);
}

const now = () => new Date().toISOString();

const PAYMENT_TYPES: Record<string, string> = {
  card: "card",
  blik: "BLIK",
  p24: "Przelewy24",
};

function paymentType(pi: Stripe.PaymentIntent): string {
  const pm = pi.payment_method;
  const type = pm && typeof pm !== "string" ? pm.type : undefined;
  return (type && PAYMENT_TYPES[type]) || "Płatność online";
}

// Faktura w Fakturowni dla zamówienia — najwyżej jedna (id zapisujemy w Stripe).
// Zwraca adres faktury i to, czy powstała właśnie teraz.
async function ensureInvoice(order: Order): Promise<{ id: string; url: string; created: boolean } | null> {
  if (!invoicingEnabled()) return null;
  const meta = order.paymentIntent.metadata;
  if (meta.invoice_id && meta.invoice_url) {
    return { id: meta.invoice_id, url: meta.invoice_url, created: false };
  }
  const details = order.session.customer_details;
  const invoice = await createInvoice({
    // Id płatności (pi_…, ~27 znaków) — Fakturownia przyjmuje w oid najwyżej 40 znaków,
    // a id sesji Checkout w trybie live ma ich ~66.
    orderId: order.paymentIntent.id,
    email: order.email,
    buyerName: details?.name || order.email,
    company: order.session.metadata?.invoice_company || undefined,
    nip: order.session.metadata?.invoice_nip || undefined,
    address: details?.address,
    productName: PRODUCTS[order.product].name,
    amountPln: order.amountPln,
    paidAt: new Date(order.paymentIntent.created * 1000),
    paymentType: paymentType(order.paymentIntent),
  });
  await mark(order, {
    invoice_id: invoice.id,
    invoice_number: invoice.number,
    invoice_url: invoice.url,
  });
  return { id: invoice.id, url: invoice.url, created: true };
}

// Powiadomienie sprzedawcy — jako pierwsze i niezależnie od reszty, żeby o zamówieniu
// wiedzieć także wtedy, gdy faktura albo mail do klienta się nie uda. Błąd tylko w logach.
async function notifySeller(order: Order) {
  if (order.paymentIntent.metadata.seller_notified_at) return;
  try {
    const meta = order.session.metadata;
    await sendOrderNotification({
      orderId: order.id,
      paymentIntentId: order.paymentIntent.id,
      product: order.product,
      amountPln: order.amountPln,
      email: order.email,
      name: order.session.customer_details?.name || undefined,
      company: meta?.invoice_company || undefined,
      nip: meta?.invoice_nip || undefined,
      paymentType: paymentType(order.paymentIntent).replace(/^card$/, "Karta"),
      preorder: meta?.preorder === "true",
    });
    await mark(order, { seller_notified_at: now() });
  } catch (e) {
    console.error("Powiadomienie sprzedawcy nieudane", order.id, e);
  }
}

async function alertInvoiceFailure(order: Order, e: unknown) {
  if (order.paymentIntent.metadata.invoice_alert_at) return;
  try {
    await sendInvoiceFailureAlert({
      orderId: order.id,
      paymentIntentId: order.paymentIntent.id,
      product: order.product,
      amountPln: order.amountPln,
      email: order.email,
      error: (e instanceof Error ? e.message : String(e)).replace(/api_token=[^&\s"]+/g, "api_token=***"),
    });
    await mark(order, { invoice_alert_at: now() });
  } catch (err) {
    console.error("Alert o fakturze nieudany", order.id, err);
  }
}

// Po opłaceniu zamówienia (webhook): faktura, potem w przedsprzedaży potwierdzenie,
// po premierze od razu link do pobrania. Błąd = Stripe ponowi webhook; nic się nie zdubluje.
export async function handlePaidSession(sessionId: string) {
  const session = await stripe().checkout.sessions.retrieve(sessionId, {
    expand: ["payment_intent", "payment_intent.payment_method"],
  });
  const order = toOrder(session);
  if (!order) return;
  const meta = order.paymentIntent.metadata;
  await notifySeller(order);
  // Błąd Fakturowni nie wstrzymuje maila do klienta: wysyłamy go bez faktury,
  // fakturę wystawi codzienna wysyłka (issueMissingInvoices), a sprzedawca dostaje alert.
  let invoice: Awaited<ReturnType<typeof ensureInvoice>> = null;
  try {
    invoice = await ensureInvoice(order);
  } catch (e) {
    console.error("Faktura nieudana — mail do klienta bez faktury", order.id, e);
    await alertInvoiceFailure(order, e);
  }
  const invoiceUrl = invoice?.url;

  if (isPreorder() || !filesReady(order.product)) {
    if (meta.confirmation_sent_at) {
      // Mail już wyszedł, a faktura powstała dopiero teraz — Fakturownia wyśle ją osobno.
      if (invoice?.created) await sendInvoiceByEmail(invoice.id);
      return;
    }
    await sendPreorderConfirmation({
      to: order.email,
      orderId: order.id,
      product: order.product,
      amountPln: order.amountPln,
      consentAt: order.consentAt,
      // Po premierze, ale pliku jeszcze nie ma: link dośle codzienna wysyłka.
      afterPremiere: !isPreorder(),
      invoiceUrl,
    });
    await mark(order, { confirmation_sent_at: now() });
  } else {
    if (meta.delivered_at) {
      if (invoice?.created) await sendInvoiceByEmail(invoice.id);
      return;
    }
    await sendDownloadLinks({
      to: order.email,
      orderId: order.id,
      product: order.product,
      consentAt: order.consentAt,
      invoiceUrl,
    });
    await mark(order, { delivered_at: now() });
  }
}

async function* paidOrders() {
  for await (const session of stripe().checkout.sessions.list({
    status: "complete",
    limit: 100,
    expand: ["data.payment_intent", "data.payment_intent.payment_method"],
  })) {
    const order = toOrder(session);
    if (order) yield order;
  }
}

// Wysyłka plików do zamówień z przedsprzedaży (zadanie cykliczne od dnia premiery).
// Wysyła najwyżej `limit` maili za jednym razem (paczkami po 100); resztę dośle przy
// kolejnym uruchomieniu.
export async function deliverPendingOrders(limit: number) {
  const result = { sent: 0, failed: 0, remaining: 0, waitingForFiles: 0 };
  if (isPreorder()) return result;

  const pending: Order[] = [];
  for await (const order of paidOrders()) {
    if (order.paymentIntent.metadata.delivered_at) continue;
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
        chunk.map((o) => ({
          to: o.email,
          orderId: o.id,
          product: o.product,
          consentAt: o.consentAt,
          invoiceUrl: o.paymentIntent.metadata.invoice_url || undefined,
        })),
      );
    } catch (e) {
      console.error("Wysyłka paczki nieudana", e);
      result.failed += chunk.length;
      continue;
    }
    // Oznaczamy wysłane zamówienia, po 10 naraz.
    for (let j = 0; j < chunk.length; j += 10) {
      await Promise.all(chunk.slice(j, j + 10).map((o) => mark(o, { delivered_at: now() })));
    }
    result.sent += chunk.length;
  }
  return result;
}

// Brakujące faktury (np. zamówienia sprzed włączenia Fakturowni albo gdy Fakturownia
// chwilowo nie działała). Faktura idzie do klienta mailem z Fakturowni.
// Pomija zamówienia z ostatniej godziny — tymi zajmuje się jeszcze webhook.
export async function issueMissingInvoices(limit: number) {
  const result = { issued: 0, failed: 0, remaining: 0 };
  if (!invoicingEnabled()) return result;
  const cutoff = Date.now() / 1000 - 3600;
  for await (const order of paidOrders()) {
    if (order.paymentIntent.metadata.invoice_id) continue;
    if (order.session.created > cutoff) continue;
    if (result.issued + result.failed >= limit) {
      result.remaining++;
      continue;
    }
    try {
      const invoice = await ensureInvoice(order);
      if (invoice?.created) await sendInvoiceByEmail(invoice.id);
      result.issued++;
    } catch (e) {
      console.error("Wystawienie brakującej faktury nieudane", order.id, e);
      result.failed++;
    }
  }
  return result;
}
