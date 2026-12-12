import "server-only";

// Faktury wystawia wyłącznie Fakturownia (fakturownia.pl), przez jej API.
// Stripe nie wystawia faktur (w Checkout nie włączamy invoice_creation).
//
// Zmienne w Vercelu:
//   FAKTUROWNIA_API_TOKEN      – Ustawienia → Ustawienia konta → Integracja → Kod autoryzacyjny API
//                                (postać „kod/nazwa-konta” — nazwa konta to subdomena)
//   FAKTUROWNIA_DOMAIN         – opcjonalnie: subdomena konta, np. „tranquilo” (z adresu tranquilo.fakturownia.pl);
//                                potrzebna tylko, gdy token nie zawiera „/nazwa-konta”
//   FAKTUROWNIA_EXEMPT_REASON  – podstawa zwolnienia z VAT drukowana na fakturze (podaje księgowa)
//   FAKTUROWNIA_DEPARTMENT_ID  – opcjonalnie: dział (dane sprzedawcy), jeśli w Fakturowni jest kilka
// Dopóki token i podstawa zwolnienia nie są ustawione, sklep działa bez faktur; brakujące faktury
// wystawi później codzienne zadanie (/api/cron/deliver).

export type InvoiceInput = {
  orderId: string;
  email: string;
  buyerName: string;
  company?: string;
  nip?: string;
  address?: {
    line1?: string | null;
    line2?: string | null;
    postal_code?: string | null;
    city?: string | null;
    country?: string | null;
  } | null;
  productName: string;
  amountPln: number;
  paidAt: Date;
  paymentType: string;
};

export type Invoice = { id: string; number: string; url: string };

function config() {
  const token = process.env.FAKTUROWNIA_API_TOKEN?.trim();
  // Subdomena z FAKTUROWNIA_DOMAIN albo z tokena („kod/nazwa-konta”).
  const fromToken = token?.includes("/") ? token.split("/").pop() : undefined;
  const domain = process.env.FAKTUROWNIA_DOMAIN?.trim() || fromToken;
  const exemptReason = process.env.FAKTUROWNIA_EXEMPT_REASON;
  return { domain, token, exemptReason, departmentId: process.env.FAKTUROWNIA_DEPARTMENT_ID };
}

export function invoicingEnabled(): boolean {
  const c = config();
  const set = [c.domain, c.token, c.exemptReason].filter(Boolean).length;
  if (set > 0 && set < 3) {
    console.error(
      "Fakturownia: brakuje FAKTUROWNIA_API_TOKEN, FAKTUROWNIA_EXEMPT_REASON albo subdomeny konta (FAKTUROWNIA_DOMAIN) — faktury są wyłączone",
    );
  }
  return set === 3;
}

// Przyjmuje „tranquilo”, „tranquilo.fakturownia.pl” albo pełny adres.
function baseUrl(): string {
  // FAKTUROWNIA_API_URL tylko do testów lokalnych (atrapa API); w produkcji nieustawione.
  if (process.env.FAKTUROWNIA_API_URL) return process.env.FAKTUROWNIA_API_URL.replace(/\/$/, "");
  const sub = config()
    .domain!.trim()
    .replace(/^https?:\/\//, "")
    .replace(/\/.*$/, "")
    .replace(/\.fakturownia\.pl$/, "");
  return `https://${sub}.fakturownia.pl`;
}

// Data w polskiej strefie czasowej, w formacie RRRR-MM-DD.
function plDate(d: Date): string {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Warsaw" }).format(d);
}

export async function createInvoice(input: InvoiceInput): Promise<Invoice> {
  const c = config();
  const amount = input.amountPln.toFixed(2);
  const paidDate = plDate(input.paidAt);
  const a = input.address;
  const street = [a?.line1, a?.line2].filter(Boolean).join(" ");

  const invoice: Record<string, unknown> = {
    kind: "vat",
    issue_date: plDate(new Date()),
    sell_date: paidDate,
    status: "paid",
    paid: amount,
    paid_date: paidDate,
    payment_type: input.paymentType,
    currency: "PLN",
    lang: "pl",
    // Numer zamówienia; Fakturownia nie wystawi drugiej faktury z tym samym oid.
    oid: input.orderId,
    oid_unique: "yes",
    buyer_name: input.company || input.buyerName,
    buyer_company: Boolean(input.company),
    buyer_tax_no: input.company ? input.nip ?? "" : "",
    buyer_street: street,
    buyer_post_code: a?.postal_code ?? "",
    buyer_city: a?.city ?? "",
    buyer_country: a?.country ?? "PL",
    buyer_email: input.email,
    exempt_tax_kind: c.exemptReason,
    description: `Zamówienie w sklepie internetowym „Dom Wszędzie”, nr ${input.orderId.slice(-12)}.`,
    positions: [
      { name: input.productName, quantity: 1, total_price_gross: amount, tax: "zw" },
    ],
  };
  if (c.departmentId) invoice.department_id = c.departmentId;

  const res = await fetch(`${baseUrl()}/invoices.json`, {
    method: "POST",
    // Bez cache Next.js — każde wywołanie musi naprawdę trafić do API.
    cache: "no-store",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ api_token: c.token, invoice }),
  });
  if (!res.ok) throw new Error(`Fakturownia ${res.status}: ${await res.text()}`);
  const data = (await res.json()) as {
    id: number | string;
    number?: string;
    token?: string;
    view_url?: string;
  };
  const url = data.view_url || `${baseUrl()}/invoice/${data.token}`;
  return { id: String(data.id), number: data.number ?? "", url };
}

// Wysyłka faktury mailem z Fakturowni — dla zamówień, których faktura powstała później
// niż mail z potwierdzeniem (np. faktury włączone po starcie sprzedaży).
export async function sendInvoiceByEmail(invoiceId: string): Promise<void> {
  const res = await fetch(
    `${baseUrl()}/invoices/${encodeURIComponent(invoiceId)}/send_by_email.json?api_token=${encodeURIComponent(config().token!)}`,
    { method: "POST", headers: { Accept: "application/json" }, cache: "no-store" },
  );
  if (!res.ok) throw new Error(`Fakturownia (wysyłka) ${res.status}: ${await res.text()}`);
}
