import { SELLER } from "@/lib/seller";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-cream px-6 py-8 md:px-16 lg:px-[120px]">
      <div className="mx-auto flex max-w-content flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="text-xs leading-relaxed text-muted">
          © 2026 Danuta Stefankiewicz — „Dom Wszędzie”
          <br />
          Sprzedawca: {SELLER.name}, {SELLER.address}, NIP {SELLER.nip}
        </div>
        <div className="flex gap-6 text-xs text-muted">
          <a href="/regulamin" className="hover:text-ink">
            Regulamin
          </a>
          <a href="/polityka-prywatnosci" className="hover:text-ink">
            Polityka prywatności
          </a>
          <a href={`mailto:${SELLER.email}`} className="hover:text-ink">
            Kontakt
          </a>
        </div>
      </div>
    </footer>
  );
}
