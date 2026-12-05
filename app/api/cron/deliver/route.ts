import { NextResponse } from "next/server";
import { env } from "@/lib/server/env";
import { deliverPendingOrders } from "@/lib/server/orders";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

// Wysyłka plików do zamówień z przedsprzedaży. Uruchamiane automatycznie przez Vercel Cron
// (vercel.json, codziennie ok. 8:05 czasu polskiego). Przed premierą nic nie robi. Można też uruchomić ręcznie:
//   curl -H "Authorization: Bearer $CRON_SECRET" https://<domena>/api/cron/deliver
export async function GET(req: Request) {
  if (req.headers.get("authorization") !== `Bearer ${env.cronSecret()}`) {
    return NextResponse.json({ error: "Brak dostępu" }, { status: 401 });
  }
  const result = await deliverPendingOrders(env.deliveryBatch());
  return NextResponse.json(result);
}
