import { NextResponse } from "next/server";
import { env } from "@/lib/server/env";
import { verifyDownloadToken } from "@/lib/server/downloadToken";

export const dynamic = "force-dynamic";

// Link z maila: sprawdza podpis i przekierowuje do pliku.
export async function GET(req: Request) {
  const token = new URL(req.url).searchParams.get("t") ?? "";
  const valid = verifyDownloadToken(token);
  if (!valid) {
    return new NextResponse(
      "Link jest nieprawidłowy albo wygasł. Odpowiedz na maila z zamówieniem, a wyślemy nowy.",
      { status: 403, headers: { "content-type": "text/plain; charset=utf-8" } },
    );
  }
  const url = env.fileUrl(valid.file);
  if (!url) {
    return new NextResponse("Plik nie jest jeszcze dostępny. Spróbuj ponownie później.", {
      status: 503,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }
  return NextResponse.redirect(url, 302);
}
