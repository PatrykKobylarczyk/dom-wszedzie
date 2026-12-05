import "server-only";
import Stripe from "stripe";
import { env } from "./env";

let client: Stripe | null = null;

export function stripe(): Stripe {
  if (!client) {
    // STRIPE_API_URL tylko do testów lokalnych (atrapa API); w produkcji nieustawione.
    const mock = process.env.STRIPE_API_URL ? new URL(process.env.STRIPE_API_URL) : null;
    client = new Stripe(
      env.stripeSecretKey(),
      mock
        ? {
            host: mock.hostname,
            port: Number(mock.port),
            protocol: mock.protocol.replace(":", "") as "http" | "https",
          }
        : undefined,
    );
  }
  return client;
}

// Znacznik, po którym rozpoznajemy płatności z tej strony na koncie Stripe.
export const ORDER_SOURCE = "dom-wszedzie";
