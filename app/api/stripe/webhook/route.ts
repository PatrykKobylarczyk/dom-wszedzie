import { NextResponse } from "next/server";
import { env } from "@/lib/server/env";
import { handlePaidSession } from "@/lib/server/orders";
import { stripe } from "@/lib/server/stripe";

export const dynamic = "force-dynamic";

// Stripe woła ten adres po każdej płatności. W panelu Stripe (Developers → Webhooks)
// dodaj endpoint https://<domena>/api/stripe/webhook ze zdarzeniami:
//   checkout.session.completed, checkout.session.async_payment_succeeded
export async function POST(req: Request) {
  const signature = req.headers.get("stripe-signature");
  const payload = await req.text();
  let event;
  try {
    event = stripe().webhooks.constructEvent(payload, signature ?? "", env.stripeWebhookSecret());
  } catch {
    return NextResponse.json({ error: "Nieprawidłowy podpis" }, { status: 400 });
  }

  if (
    event.type === "checkout.session.completed" ||
    event.type === "checkout.session.async_payment_succeeded"
  ) {
    try {
      await handlePaidSession(event.data.object.id);
    } catch (e) {
      console.error("Obsługa zamówienia nieudana", event.data.object.id, e);
      // 500 = Stripe spróbuje ponownie później.
      return NextResponse.json({ error: "Błąd obsługi" }, { status: 500 });
    }
  }
  return NextResponse.json({ received: true });
}
