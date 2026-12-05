const items = [
  ["Masz gdzie mieszkać, ale nie czujesz, że jesteś u siebie.", "Brakuje Ci czegoś, czego nie potrafisz nazwać."],
  ["Zaczynasz nowy rozdział życia.", "Przeprowadzasz się, zmieniasz miasto, kończysz związek albo próbujesz odnaleźć siebie w nowej rzeczywistości."],
  ["Marzysz o domu, który będzie Twoim azylem.", "Miejscem, w którym naprawdę odpoczywasz, odzyskujesz równowagę i możesz być sobą."],
  ["Chcesz, żeby Twoje wnętrze miało duszę.", "Nie było tylko zbiorem pięknych mebli, ale opowiadało Twoją historię, przechowywało wspomnienia i budziło dobre emocje."],
  ["Mieszkasz w wynajętym mieszkaniu lub tymczasowej przestrzeni", "i chcesz poczuć się w niej jak u siebie, bez czekania na własne cztery ściany."],
  ["Czujesz, że coś w Twoim otoczeniu Ci nie służy.", "Chcesz zrozumieć, jak światło, kolory, zapachy wpływają na Twój dobrostan."],
  ["Wiesz, że szczęście nie zależy od metrażu ani tym bardziej od pieniędzy.", "Szukasz prostych sposobów, by stworzyć miejsce pełne spokoju, ciepła i autentyczności."],
];

export default function ForWhom() {
  return (
    <section className="bg-white px-6 py-20 md:px-16 lg:px-[120px] lg:py-32">
      <div className="mx-auto flex max-w-content flex-col items-center gap-14">
        <div className="text-center">
          <div className="kicker">Dla kogo</div>
          <h2 className="mt-4 font-serif text-3xl font-medium italic text-ink md:text-4xl">
            Ta książka jest dla Ciebie, jeśli…
          </h2>
        </div>
        <ul className="grid w-full max-w-4xl grid-cols-1 gap-x-16 gap-y-7 md:grid-cols-2">
          {items.map(([lead, rest]) => (
            <li key={lead} className="flex gap-4 leading-relaxed text-ink-soft">
              <span aria-hidden className="text-accent">—</span>
              <span>
                <strong className="font-medium text-ink">{lead}</strong> {rest}
              </span>
            </li>
          ))}
        </ul>
        <div className="flex max-w-2xl flex-col items-center gap-3 text-center">
          <p className="text-lg leading-relaxed text-ink-soft">
            Nie musisz mieć swojego mieszkania, wielkiego budżetu ani poukładanego życia, żeby
            stworzyć miejsce, w którym poczujesz się dobrze.
          </p>
          <p className="font-serif text-xl italic text-accent-deep md:text-2xl">
            Bo dom nie ma być idealny. Wystarczy, że będzie Twój.
          </p>
        </div>
      </div>
    </section>
  );
}
