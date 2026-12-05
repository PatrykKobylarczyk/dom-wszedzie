import { PREMIERE_SHORT, PRICES } from "@/lib/config";

export default function FinalCTA({ preorderMode }: { preorderMode: boolean }) {
  const p = (k: keyof typeof PRICES) => (preorderMode ? PRICES[k].presale : PRICES[k].regular);
  return (
    <section className="bg-white px-6 pb-24 pt-24 md:px-16 lg:px-[120px] lg:pb-24 lg:pt-36">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center text-lg leading-relaxed text-ink-soft">
        <h2 className="font-serif text-4xl font-medium italic text-ink">Gdzie jest Twój dom?</h2>
        <div className="flex flex-col gap-1">
          <p>Być może tam, gdzie mieszkasz od lat.</p>
          <p>Być może w miejscu, do którego nie możesz już wrócić.</p>
          <p>A może dopiero go szukasz?</p>
        </div>
        <p>
          Nie zawsze możemy wybrać, dokąd zaprowadzi nas życie. Ale możemy nauczyć się tworzyć dom
          tam, gdzie jesteśmy.
        </p>
        <div className="flex flex-col gap-1">
          <p>Nie idealny. Nie urządzony na pokaz. Nie taki, jakiego oczekują od nas inni.</p>
          <p className="font-serif text-xl italic text-accent-deep">Tylko nasz.</p>
        </div>
        <p>
          Pełen wspomnień, bliskości, spokoju i drobnych rzeczy, które nadają codzienności znaczenie.
        </p>
        <p className="font-serif text-xl italic text-ink md:text-2xl">
          Bo dom to nie tylko miejsce, do którego wracasz.
          <br />
          To miejsce, w którym wracasz do siebie.
        </p>
        <div className="mt-6 flex flex-col items-center gap-1">
          <div className="font-serif text-2xl italic text-ink">„Dom Wszędzie”</div>
          <div className="text-xs uppercase tracking-wider text-muted">Danuta Stefankiewicz</div>
          {preorderMode && (
            <div className="mt-1 text-xs text-accent">Premiera: {PREMIERE_SHORT}</div>
          )}
        </div>
        <p className="font-medium text-ink">Odkryj, jak stworzyć swoje miejsce na świecie.</p>
        <ul className="flex flex-col gap-1 text-ink">
          <li>E-book — {p("ebook")} zł</li>
          <li>Audiobook — {p("audiobook")} zł</li>
          <li>E-book + audiobook — {p("bundle")} zł</li>
        </ul>
        <p className="text-base text-muted">
          Dwie formy jednej opowieści. Czytaj, kiedy potrzebujesz chwili dla siebie. Słuchaj, kiedy
          jesteś w drodze.
        </p>
        <a href="#wybierz" className="btn-accent mt-2">
          Chcę stworzyć swój dom
        </a>
      </div>
    </section>
  );
}
