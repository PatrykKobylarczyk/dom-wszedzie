const points = [
  {
    title: "Jak zamienić zwykłe mieszkanie w miejsce, do którego chce się wracać.",
    text: "Odkryjesz, co sprawia, że przestrzeń nabiera ciepła i staje się prawdziwym domem — nawet jeśli jest wynajęta, niewielka lub tylko na chwilę.",
  },
  {
    title: "Jak poczuć się u siebie, kiedy wszystko wokół się zmienia.",
    text: "Dowiesz się, jak oswoić nową przestrzeń i budować poczucie przynależności po przeprowadzce, rozstaniu czy rozpoczęciu kolejnego etapu życia.",
  },
  {
    title: "Jak stworzyć dom, który koi zmysły i daje poczucie bezpieczeństwa.",
    text: "Poznasz znaczenie światła, kolorów, zapachów, dźwięków i codziennych rytuałów. Zrozumiesz, jak świadomie wykorzystywać je, by wprowadzić do swojego otoczenia więcej spokoju i harmonii.",
  },
  {
    title: "Jak nadać wnętrzu duszę, zamiast tylko je urządzać.",
    text: "Przekonasz się, dlaczego przedmioty z historią, wspomnienia i osobiste drobiazgi bywają cenniejsze niż najdroższe dekoracje. I jak stworzyć przestrzeń, która opowiada Twoją historię, a nie naśladuje cudzą.",
  },
  {
    title: "Jak odnaleźć poczucie domu niezależnie od adresu.",
    text: "Odkryjesz, co pomaga zachować poczucie zakorzenienia i bliskości, nawet gdy życie zmusza nas do zmian, a miejsce, które nazywamy domem, nie jest dane raz na zawsze.",
  },
];

export default function Contents() {
  return (
    <section className="bg-cream px-6 py-20 md:px-16 lg:px-[120px] lg:py-32">
      <div className="mx-auto flex max-w-content flex-col gap-10 lg:flex-row lg:gap-24">
        <div className="lg:flex-[0_0_320px]">
          <div className="kicker">W środku</div>
          <h2 className="mt-4 font-serif text-3xl font-medium leading-tight text-ink md:text-4xl">
            Co odkryjesz
            <br />w „Domu Wszędzie”?
          </h2>
          <p className="mt-5 max-w-xs text-base leading-relaxed text-muted">
            Dom to nie tylko przestrzeń, którą urządzamy. To przestrzeń, która każdego dnia wpływa na
            to, jak się czujemy, odpoczywamy i żyjemy.
          </p>
          <p className="mt-4 max-w-xs text-base leading-relaxed text-muted">
            „Dom Wszędzie” pomoże Ci zrozumieć tę zależność i odkryć, jak za pomocą świadomych, często
            niewielkich zmian stworzyć miejsce, które naprawdę Ci służy.
          </p>
        </div>
        <div className="flex max-w-2xl flex-1 flex-col gap-6">
          {points.map((point, i) => (
            <div key={point.title}>
              <div className="flex items-baseline gap-6">
                <span className="font-serif text-xl italic text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-lg font-medium leading-snug text-ink">{point.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{point.text}</p>
                </div>
              </div>
              <hr className="hair mt-6" />
            </div>
          ))}
          <div className="mt-2 flex flex-col gap-1 text-lg leading-relaxed text-ink-soft">
            <p>Nie potrzebujesz kolejnego poradnika o idealnych wnętrzach.</p>
            <p>Potrzebujesz wiedzy, jak stworzyć przestrzeń, w której będzie Ci po prostu dobrze.</p>
            <p className="mt-3 font-serif text-xl italic text-accent-deep">
              I właśnie po to powstał „Dom Wszędzie”.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
