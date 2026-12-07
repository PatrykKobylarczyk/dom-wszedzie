import Image from "next/image";

export default function AboutAuthor() {
  return (
    <section className="bg-white px-6 py-20 md:px-16 lg:px-[120px] lg:py-32">
      <div className="mx-auto flex max-w-content flex-col items-center gap-10 text-center lg:flex-row lg:items-start lg:gap-20 lg:text-left">
        <div className="flex flex-[0_0_240px] justify-center">
          <div className="relative h-60 w-60 overflow-hidden rounded-full border border-line bg-accent-soft">
            <Image
              src="/danuta-stefankiewicz.jpg"
              alt="Danuta Stefankiewicz"
              fill
              sizes="240px"
              className="object-cover object-[50%_22%]"
            />
          </div>
        </div>
        <div className="max-w-2xl">
          <div className="kicker">O autorce</div>
          <h2 className="mb-6 mt-3 font-serif text-3xl font-medium text-ink">
            Danuta Stefankiewicz
          </h2>
          <div className="flex flex-col gap-4 text-base leading-relaxed text-ink-soft md:text-lg">
            <p>
              Absolwentka Dziennikarstwa i Komunikacji Społecznej Uniwersytetu Łódzkiego, plastyczka,
              zawodowo związana wcześniej z „Gazetą Wyborczą” i Onet.pl. Licencjonowana agentka
              nieruchomości, członkini stowarzyszenia MIESZKANICZNIK. Od 2014 roku działa na rynku
              nieruchomości, łącząc wiedzę o przestrzeni z uważnością na ludzkie potrzeby i emocje.
            </p>
            <p>
              Ma przyjemność współtworzyć markę Loft Me by Master House — biuro nieruchomości,
              sprzedające tylko mieszkania, w których serce bije szybciej. To filozofia bliska jej
              przekonaniu, że wyjątkowość miejsca nie zawsze wynika z jego metrażu, lokalizacji czy
              ceny, ale przede wszystkim z emocji, które w nas wywołuje.
            </p>
            <p>
              Przez lata odwiedziła setki mieszkań i domów, poznając historie ludzi stojących u
              progu życiowych zmian. Obserwowała, jak miejsca stają się świadkami miłości,
              dorastania, rozstań, nowych początków i powrotów.
            </p>
            <p>
              To doświadczenie nauczyło ją patrzeć na nieruchomości nie przez pryzmat metrów
              kwadratowych, ale ludzi, którzy wypełniają je życiem.
            </p>
            <p>
              W swojej pracy łączy wrażliwość estetyczną, umiejętność opowiadania historii i
              praktyczną wiedzę o tworzeniu przestrzeni.
            </p>
            <p className="italic text-accent-deep">
              Z tej nieoczywistej perspektywy narodził się „Dom Wszędzie” — książka, w której
              doświadczenie zawodowe spotyka się z refleksją nad tym, co sprawia, że czujemy się
              bezpieczni, spokojni i naprawdę u siebie.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
