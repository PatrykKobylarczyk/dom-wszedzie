import { PREMIERE_LONG } from "@/lib/config";

const faqs = [
  {
    q: "Kiedy premiera „Dom Wszędzie”?",
    a: `${PREMIERE_LONG}.`,
  },
  {
    q: "Co oznacza przedsprzedaż?",
    a: "Kupujesz swoją wersję już teraz, a e-book lub dostęp do audiobooka otrzymasz w dniu premiery.",
  },
  {
    q: "W jakim formacie będzie e-book?",
    a: "W formacie PDF. Otworzysz go na komputerze, tablecie, telefonie i większości czytników e-booków.",
  },
  {
    q: "W jakim formacie będzie audiobook?",
    a: "W dwóch wersjach do wyboru: M4B — jeden plik z rozdziałami, najwygodniejszy na iPhonie (Apple Books) i w aplikacjach do audiobooków — oraz MP3 podzielone na rozdziały (ZIP), które zagrają na każdym telefonie, komputerze i w samochodzie. W mailu dostaniesz linki do obu.",
  },
  {
    q: "Jak otrzymam e-book lub audiobook?",
    a: `Mailem, na adres podany przy płatności: dostaniesz link do pobrania pliku. Przy zakupie w przedsprzedaży mail przyjdzie w dniu premiery, ${PREMIERE_LONG}, a po premierze — zaraz po płatności. Link działa przez rok.`,
  },
  {
    q: "Czy mogę kupić e-book i audiobook razem?",
    a: "Tak. Dostępny jest również pakiet zawierający obie wersje.",
  },
  {
    q: "Czy będzie wersja papierowa?",
    a: "Na ten moment „Dom Wszędzie” dostępny jest jako e-book i audiobook.",
  },
];

export default function FAQ() {
  return (
    <section className="bg-cream px-6 py-20 md:px-16 lg:px-[120px] lg:py-32">
      <div className="mx-auto flex max-w-content flex-col items-center gap-12">
        <div className="text-center">
          <div className="kicker">Pytania</div>
          <h2 className="mt-4 font-serif text-3xl font-medium italic text-ink md:text-4xl">
            Najczęstsze pytania
          </h2>
        </div>
        <div className="w-full max-w-2xl">
          {faqs.map((item, i) => (
            <div
              key={item.q}
              className={`py-6 ${i < faqs.length - 1 ? "border-b border-line" : ""}`}
            >
              <div className="mb-2 text-lg font-medium text-ink">{item.q}</div>
              <div className="text-base leading-relaxed text-muted">{item.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
