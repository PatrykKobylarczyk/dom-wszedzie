import Image from "next/image";
import { PREMIERE_LONG } from "@/lib/config";

type Props = {
  preorderMode: boolean;
  onCtaClick: () => void;
};

export default function Hero({ preorderMode, onCtaClick }: Props) {
  return (
    <section className="bg-cream px-6 py-16 md:px-16 lg:px-[120px] lg:py-24">
      <div className="mx-auto flex max-w-content flex-col items-center gap-10 lg:flex-row lg:items-center lg:gap-24">
        <div className="flex flex-col gap-7 lg:flex-[0_0_480px]">
          <div className="kicker text-center lg:text-left">
            {preorderMode ? `Premiera ${PREMIERE_LONG}` : "Już dostępne"}
          </div>
          <h1 className="text-center font-script text-[80px] font-normal leading-[0.95] text-ink md:text-[104px] lg:text-left lg:text-[120px]">
            Dom
            <br />
            Wszędzie
          </h1>
          <div className="flex flex-col gap-1 text-center text-lg leading-relaxed text-ink-soft lg:text-left lg:text-xl">
            <p>Stwórz swój bezpieczny zakątek.</p>
            <p>Czerp z niego przyjemność.</p>
            <p>A jeśli życie zaprowadzi Cię w nowe miejsce, nie bój się.</p>
            <p className="mt-1 font-serif italic text-accent-deep">
              Potrafisz wielokrotnie stworzyć dla siebie dom.
            </p>
          </div>
          <div className="text-center text-sm uppercase tracking-wider text-muted lg:text-left">
            Danuta Stefankiewicz
          </div>
          <div className="flex flex-col items-center gap-3 lg:items-start">
            <button type="button" onClick={onCtaClick} className="btn-accent">
              {preorderMode ? "Zamów w przedsprzedaży" : "Kup teraz"}
            </button>
            <span className="text-xs text-muted">
              E-book i audiobook — dostawa {PREMIERE_LONG}
            </span>
          </div>
        </div>

        <div className="relative flex flex-1 justify-center">
          {/* Białe tło grafiki znika na kremowym dzięki mix-blend-multiply */}
          <Image
            src="/book-mockup-v2.webp"
            alt="Książka Dom Wszędzie, Danuta Stefankiewicz"
            width={1070}
            height={1024}
            className="h-auto w-[320px] mix-blend-multiply sm:w-[440px] lg:w-[460px]"
            sizes="(min-width: 1024px) 460px, (min-width: 640px) 440px, 320px"
            priority
          />
          <div className="absolute -right-6 bottom-2 hidden rotate-3 lg:-right-20 lg:-bottom-2 flex-col items-center justify-center gap-3 rounded-sm border border-line bg-white px-5 py-6 shadow-[0_30px_60px_-28px_rgba(28,24,21,0.28)] sm:flex sm:w-[180px]">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-accent">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M8 5v14l11-7-11-7z" fill="#C2669A" />
              </svg>
            </div>
            <div className="text-center font-serif italic text-ink">Audiobook</div>
            <div className="text-center text-[11px] uppercase tracking-wider text-muted">
              Wkrótce dostępny
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
