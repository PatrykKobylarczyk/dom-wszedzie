import "server-only";
import { createHash } from "crypto";
import {
  FILE_LABELS,
  PREMIERE_LONG,
  PRODUCTS,
  type FileKey,
  type ProductKey,
} from "@/lib/config";
import { SELLER } from "@/lib/seller";
import { env } from "./env";
import { createDownloadToken } from "./downloadToken";
import { invoicingEnabled } from "./fakturownia";

// Wysyłka przez Resend (resend.com). Klucz API i adres nadawcy w zmiennych środowiskowych.
// RESEND_API_URL tylko do testów lokalnych (atrapa API); w produkcji nieustawione.
const RESEND = process.env.RESEND_API_URL || "https://api.resend.com";

async function send(to: string, subject: string, html: string, idempotencyKey: string) {
  const res = await fetch(`${RESEND}/emails`, {
    method: "POST",
    // Bez cache Next.js — każde wywołanie musi naprawdę trafić do API.
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${env.resendApiKey()}`,
      "Content-Type": "application/json",
      // Resend nie wyśle drugi raz maila z tym samym kluczem (np. przy ponowionym webhooku).
      "Idempotency-Key": idempotencyKey,
    },
    body: JSON.stringify({
      from: env.mailFrom(),
      to: [to],
      reply_to: env.mailReplyTo(),
      subject,
      html,
    }),
  });
  if (!res.ok) {
    throw new Error(`Resend ${res.status}: ${await res.text()}`);
  }
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function layout(body: string): string {
  return `<!doctype html><html lang="pl"><body style="margin:0;background:#FAF6F1;font-family:Georgia,'Times New Roman',serif;color:#1C1815">
<div style="max-width:560px;margin:0 auto;padding:40px 24px">
<div style="font-size:28px;font-style:italic;margin-bottom:24px">Dom Wszędzie</div>
<div style="font-family:Helvetica,Arial,sans-serif;font-size:16px;line-height:1.6;color:#3E3830">${body}</div>
<div style="font-family:Helvetica,Arial,sans-serif;font-size:13px;color:#6B6459;margin-top:40px;border-top:1px solid #E8E1D8;padding-top:16px">
Danuta Stefankiewicz — „Dom Wszędzie”<br>W razie pytań napisz na ${SELLER.email}.<br><br>
Sprzedawca: ${SELLER.fullName}, ${SELLER.address}, NIP ${SELLER.nip}, KRS ${SELLER.krs}.
</div></div></body></html>`;
}

// Potwierdzenie zawarcia umowy i zgody na dostarczenie treści cyfrowej (trwały nośnik, § 3 i § 5 regulaminu).
function consentBlock(consentAt: string | undefined) {
  const when = consentAt
    ? new Date(consentAt).toLocaleString("pl-PL", { timeZone: "Europe/Warsaw" })
    : "przy składaniu zamówienia";
  return `<p style="font-size:14px;color:#6B6459">Potwierdzamy, że ${esc(when)} zaakceptowałaś/eś
<a href="${env.siteUrl()}/regulamin" style="color:#9C4677">Regulamin</a> oraz zażądałaś/eś dostarczenia
treści cyfrowej przed upływem 14 dni od zawarcia umowy, przyjmując do wiadomości, że po jej
dostarczeniu tracisz prawo do odstąpienia od umowy.</p>`;
}

// Link do faktury z Fakturowni. Gdy faktury jeszcze nie ma (Fakturownia chwilowo nie
// przyjęła), informacja, że przyjdzie osobno — wystawi ją codzienna wysyłka.
function invoiceBlock(invoiceUrl: string | undefined) {
  if (invoiceUrl) {
    return `<p>Faktura do zamówienia: <a href="${esc(invoiceUrl)}" style="color:#9C4677">zobacz i pobierz fakturę</a>.</p>`;
  }
  if (!invoicingEnabled()) return "";
  return `<p>Fakturę do zamówienia wyślemy Ci osobnym mailem (z systemu Fakturownia) w ciągu doby.
Jeśli nie dotrze, odpowiedz na tę wiadomość.</p>`;
}

export async function sendPreorderConfirmation(opts: {
  to: string;
  orderId: string;
  product: ProductKey;
  amountPln: number;
  consentAt?: string;
  afterPremiere?: boolean;
  invoiceUrl?: string;
}) {
  const name = PRODUCTS[opts.product].name;
  const html = layout(`
<p>Dziękuję za zamówienie${opts.afterPremiere ? "" : " w przedsprzedaży"}!</p>
<p>Twoje zamówienie: <strong>${esc(name)}</strong> — ${opts.amountPln} zł.</p>
${
    opts.afterPremiere
      ? `<p>Link do pobrania wyślę Ci na ten adres osobnym mailem najpóźniej w ciągu doby. Nie musisz nic więcej robić.</p>`
      : `<p>Premiera „Dom Wszędzie” to <strong>${PREMIERE_LONG}</strong>. Tego dnia wyślę Ci na ten adres
osobnego maila z linkiem do pobrania. Nie musisz nic więcej robić.</p>`
  }
<p>Jeśli nie zobaczysz go w skrzynce, zajrzyj do folderu „Oferty” albo „Spam”.</p>
${invoiceBlock(opts.invoiceUrl)}
<p style="font-size:14px;color:#6B6459">Numer zamówienia: ${esc(opts.orderId.slice(-12))}</p>
${consentBlock(opts.consentAt)}`);
  await send(opts.to, "Potwierdzenie zamówienia — „Dom Wszędzie”", html, `confirm-${opts.orderId}`);
}

function downloadEmail(
  orderId: string,
  product: ProductKey,
  consentAt?: string,
  invoiceUrl?: string,
) {
  const links = PRODUCTS[product].files
    .map((f: FileKey) => {
      const url = `${env.siteUrl()}/api/download?t=${createDownloadToken(orderId, f)}`;
      return `<p><a href="${url}" style="display:inline-block;background:#C2669A;color:#fff;text-decoration:none;padding:14px 24px;border-radius:2px">Pobierz: ${esc(FILE_LABELS[f])}</a></p>`;
    })
    .join("");
  const hasAudio = PRODUCTS[product].files.includes("audiobook_m4b");
  const audioHint = hasAudio
    ? `<p style="font-size:14px;color:#6B6459">Audiobook jest w dwóch wersjach — wybierz jedną albo pobierz obie.
<strong>M4B</strong> to jeden plik z rozdziałami, który pamięta, gdzie skończysz słuchać — najwygodniejszy
na iPhonie (otworzy się w Apple Books) i w aplikacjach do audiobooków na Androidzie.
<strong>MP3 w rozdziałach</strong> zagra wszędzie: na każdym telefonie, komputerze i w samochodzie.</p>`
    : "";
  return {
    subject: "Twój „Dom Wszędzie” — link do pobrania",
    html: layout(`
<p>„Dom Wszędzie” jest już Twój.</p>
<p>Poniżej ${PRODUCTS[product].files.length > 1 ? "linki" : "link"} do pobrania. Działają przez rok, więc możesz wrócić do tego maila później.</p>
${links}
${audioHint}
<p>Miłej lektury — i niech to będzie początek miejsca, w którym naprawdę czujesz się u siebie.</p>
${invoiceBlock(invoiceUrl)}
<p style="font-size:14px;color:#6B6459">Numer zamówienia: ${esc(orderId.slice(-12))}</p>
${consentBlock(consentAt)}`),
  };
}

export async function sendDownloadLinks(opts: {
  to: string;
  orderId: string;
  product: ProductKey;
  consentAt?: string;
  invoiceUrl?: string;
}) {
  const { subject, html } = downloadEmail(opts.orderId, opts.product, opts.consentAt, opts.invoiceUrl);
  await send(opts.to, subject, html, `deliver-${opts.orderId}`);
}

// Do 100 maili w jednym wywołaniu Resend (wysyłka w dniu premiery).
export async function sendDownloadLinksBatch(
  orders: {
    to: string;
    orderId: string;
    product: ProductKey;
    consentAt?: string;
    invoiceUrl?: string;
  }[],
) {
  if (orders.length === 0) return;
  if (orders.length > 100) throw new Error("Resend batch: maksymalnie 100 maili naraz");
  const res = await fetch(`${RESEND}/emails/batch`, {
    method: "POST",
    // Bez cache Next.js — każde wywołanie musi naprawdę trafić do API.
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${env.resendApiKey()}`,
      "Content-Type": "application/json",
      "Idempotency-Key": `deliver-batch-${createHash("sha256").update(orders.map((o) => o.orderId).join(",")).digest("hex")}`,
    },
    body: JSON.stringify(
      orders.map((o) => ({
        from: env.mailFrom(),
        to: [o.to],
        reply_to: env.mailReplyTo(),
        ...downloadEmail(o.orderId, o.product, o.consentAt, o.invoiceUrl),
      })),
    ),
  });
  if (!res.ok) throw new Error(`Resend batch ${res.status}: ${await res.text()}`);
}

// Powiadomienie sprzedawcy o nowym zamówieniu (na sklep@ albo ORDER_NOTIFY_EMAIL).
export async function sendOrderNotification(opts: {
  orderId: string;
  paymentIntentId: string;
  product: ProductKey;
  amountPln: number;
  email: string;
  name?: string;
  company?: string;
  nip?: string;
  paymentType: string;
  preorder: boolean;
}) {
  const to = process.env.ORDER_NOTIFY_EMAIL || SELLER.email;
  const rows: [string, string][] = [
    ["Produkt", PRODUCTS[opts.product].name],
    ["Kwota", `${opts.amountPln.toFixed(2).replace(".", ",")} zł`],
    ["Płatność", opts.paymentType],
    ["Klient", [opts.name, opts.email].filter(Boolean).join(", ")],
    ...(opts.company ? ([["Faktura na firmę", `${opts.company}, NIP ${opts.nip ?? ""}`]] as [string, string][]) : []),
    ["Tryb", opts.preorder ? `przedsprzedaż — pliki wyślemy ${PREMIERE_LONG}` : "po premierze — linki wysłane od razu"],
  ];
  const table = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:4px 12px 4px 0;color:#6B6459">${esc(k)}</td><td style="padding:4px 0">${esc(v)}</td></tr>`,
    )
    .join("");
  const html = layout(`<p><strong>Nowe zamówienie w sklepie.</strong></p>
<table style="border-collapse:collapse;font-size:15px">${table}</table>
<p style="font-size:14px"><a href="https://dashboard.stripe.com/payments/${esc(opts.paymentIntentId)}" style="color:#9C4677">Płatność w Stripe</a>
· faktura w Fakturowni (zakładka Faktury).</p>`);
  await send(
    to,
    `Nowe zamówienie: ${PRODUCTS[opts.product].name} — ${opts.amountPln} zł`,
    html,
    `seller-${opts.orderId}`,
  );
}

// Alert dla sprzedawcy: faktura nie powstała. Klient dostał mail bez faktury;
// codzienna wysyłka (ok. 8:05) spróbuje wystawić ją ponownie i wyśle z Fakturowni.
export async function sendInvoiceFailureAlert(opts: {
  orderId: string;
  paymentIntentId: string;
  product: ProductKey;
  amountPln: number;
  email: string;
  error: string;
}) {
  const to = process.env.ORDER_NOTIFY_EMAIL || SELLER.email;
  const html = layout(`<p><strong>Uwaga: faktura do zamówienia nie została wystawiona.</strong></p>
<p>Zamówienie: ${esc(PRODUCTS[opts.product].name)} — ${opts.amountPln} zł, klient ${esc(opts.email)}.<br>
Klient dostał potwierdzenie bez faktury. Sklep spróbuje wystawić ją ponownie przy najbliższej
codziennej wysyłce (ok. 8:05) i Fakturownia wyśle ją klientowi mailem.</p>
<p>Odpowiedź Fakturowni:<br><code style="font-size:13px">${esc(opts.error.slice(0, 500))}</code></p>
<p style="font-size:14px">Jeśli błąd się powtarza (np. nieopłacony plan, zmieniony token), popraw to w Fakturowni
albo wystaw fakturę ręcznie. <a href="https://dashboard.stripe.com/payments/${esc(opts.paymentIntentId)}" style="color:#9C4677">Płatność w Stripe</a>.</p>`);
  await send(
    to,
    `Faktura nie powstała: ${PRODUCTS[opts.product].name} — ${opts.amountPln} zł`,
    html,
    `invoice-alert-${opts.orderId}`,
  );
}
