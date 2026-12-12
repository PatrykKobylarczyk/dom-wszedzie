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

  // Obsługujemy oba formaty zdarzeń Stripe:
  //  - „Snapshot” (klasyczny): type "checkout.session.completed", sesja w data.object;
  //  - „Thin” (v2): type "v1.checkout.session.completed", tylko id sesji w related_object.
  const ev = event as unknown as {
    type: string;
    data?: { object?: { id?: string } };
    related_object?: { id?: string; type?: string };
  };
  const type = ev.type.replace(/^v1\./, "");
  const sessionId =
    ev.data?.object?.id ??
    (ev.related_object?.type === "checkout.session" ? ev.related_object.id : undefined);

  if (
    sessionId &&
    (type === "checkout.session.completed" || type === "checkout.session.async_payment_succeeded")
  ) {
    try {
      await handlePaidSession(sessionId);
    } catch (e) {
      console.error("Obsługa zamówienia nieudana", sessionId, e);
      // 500 = Stripe spróbuje ponownie później.
      // Treść błędu widać w Stripe (Webhooks → Event deliveries) — ułatwia diagnozę.
      const detail = (e instanceof Error ? e.message : String(e)).replace(/api_token=[^&\s"]+/g, "api_token=***");
      return NextResponse.json({ error: "Błąd obsługi", detail: detail.slice(0, 500) }, { status: 500 });
    }
  } else {
    console.log("Webhook: pominięte zdarzenie", ev.type);
  }
  return NextResponse.json({ received: true });
}
