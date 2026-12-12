import "server-only";

// Zmienne środowiskowe ustawiane w Vercelu (Settings → Environment Variables).
// Opis każdej w .env.example.
function required(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Brak zmiennej środowiskowej ${name}`);
  return v;
}

export const env = {
  stripeSecretKey: () => required("STRIPE_SECRET_KEY"),
  stripeWebhookSecret: () => required("STRIPE_WEBHOOK_SECRET"),
  resendApiKey: () => required("RESEND_API_KEY"),
  mailFrom: () => required("MAIL_FROM"),
  mailReplyTo: () => process.env.MAIL_REPLY_TO || undefined,
  siteUrl: () => required("SITE_URL").replace(/\/$/, ""),
  downloadSecret: () => required("DOWNLOAD_SECRET"),
  cronSecret: () => required("CRON_SECRET"),
  fileUrl: (key: "ebook" | "audiobook") =>
    process.env[key === "ebook" ? "FILE_EBOOK_URL" : "FILE_AUDIOBOOK_URL"] || null,
  // Ile maili z plikami wysłać w jednym przebiegu wysyłki (limit planu Resend).
  deliveryBatch: () => Number(process.env.DELIVERY_BATCH_SIZE || 300),
};
