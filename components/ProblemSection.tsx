const situations = [
  "W nowym mieszkaniu",
  "Po przeprowadzce do innego miasta",
  "Po rozstaniu",
  "Kiedy wszystko w życiu się zmieniło",
  "Nawet we własnym domu",
];

export default function ProblemSection({ onCtaClick }: { onCtaClick: () => void }) {
  return (
    <section className="bg-white px-6 py-20 md:px-16 lg:px-[120px] lg:py-32">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-7 text-center text-lg leading-relaxed text-ink-soft">
        <h2 className="font-serif text-3xl font-medium italic leading-tight text-ink md:text-4xl">
          Można mieć własne cztery ściany i wciąż nie czuć się u siebie.
        </h2>
        <p>
          Można urządzić piękne mieszkanie, mieć klucze w kieszeni, ulubiony kubek na stole… i nadal
          czuć, że czegoś brakuje.
        </p>
        <p className="font-medium text-ink">
          Bo dom to nie tylko miejsce, w którym mieszkasz. To sposób, w jaki się w nim czujesz.
        </p>
        <p className="font-serif text-xl italic text-accent-deep">
          A Ty? Czy kiedykolwiek zdarzyło Ci się nie czuć u siebie?
        </p>
        <div className="flex flex-wrap justify-center gap-2.5">
          {situations.map((s) => (
            <span
              key={s}
              className="rounded-full border border-line px-4 py-2 text-sm text-ink-soft"
            >
              {s}
            </span>
          ))}
        </div>
        <p>
          Nie zawsze potrzebujemy nowego adresu. Czasem potrzebujemy odnaleźć poczucie
          bezpieczeństwa, spokoju i przynależności.
        </p>
        <p className="font-medium text-ink">Właśnie o tym jest „Dom Wszędzie”.</p>
        <p>
          O tym, dlaczego jedne miejsca otulają nas od pierwszej chwili, a inne, mimo że piękne,
          pozostają obce.
        </p>
        <p>
          O wspomnieniach, przedmiotach, zapachach i drobnych rytuałach, które sprawiają, że zwykła
          przestrzeń staje się naszym azylem.
        </p>
        <p>
          I o tym, jak stworzyć miejsce, do którego chce się wracać. Niezależnie od tego, gdzie
          jesteśmy i na jakim etapie życia.
        </p>
        <p className="font-serif text-xl italic leading-relaxed text-accent-deep">
          Bo najpiękniejszy dom to nie ten, który robi wrażenie na innych. To ten, w którym wreszcie
          możesz być sobą.
        </p>
        <p>Odkryj, co sprawia, że naprawdę czujesz się u siebie.</p>
        <button type="button" onClick={onCtaClick} className="btn-outline mt-2">
          Chcę poczuć się jak w domu
        </button>
      </div>
    </section>
  );
}
