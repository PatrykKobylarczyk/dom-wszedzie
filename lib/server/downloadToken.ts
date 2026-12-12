import "server-only";
import { createHmac, timingSafeEqual } from "crypto";
import type { FileKey } from "@/lib/config";
import { env } from "./env";

// Podpisany link do pobrania: kto ma link z maila, może pobrać plik.
// Link jest ważny przez rok i nie da się go podrobić bez DOWNLOAD_SECRET.
const VALID_DAYS = 365;

function sign(payload: string): string {
  return createHmac("sha256", env.downloadSecret()).update(payload).digest("base64url");
}

export function createDownloadToken(orderId: string, file: FileKey, now = Date.now()): string {
  const exp = Math.floor(now / 1000) + VALID_DAYS * 24 * 3600;
  const payload = `${orderId}.${file}.${exp}`;
  return `${Buffer.from(payload).toString("base64url")}.${sign(payload)}`;
}

export function verifyDownloadToken(
  token: string,
  now = Date.now(),
): { orderId: string; file: FileKey } | null {
  const [encoded, signature] = token.split(".");
  if (!encoded || !signature) return null;
  const payload = Buffer.from(encoded, "base64url").toString();
  const expected = Buffer.from(sign(payload));
  const given = Buffer.from(signature);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  const [orderId, file, exp] = payload.split(".");
  if (file !== "ebook" && file !== "audiobook") return null;
  if (!orderId || Number(exp) * 1000 < now) return null;
  return { orderId, file };
}
