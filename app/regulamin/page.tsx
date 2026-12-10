import type { Metadata } from "next";
import LegalPage, { Ol, Section } from "@/components/LegalPage";
import { PREMIERE_LONG, PRICES } from "@/lib/config";
import { SELLER } from "@/lib/seller";

export const metadata: Metadata = { title: "Regulamin — Dom Wszędzie" };

// Data wejścia w życie regulaminu — zmienić przy każdej zmianie treści.
const EFFECTIVE_DATE = "8 grudnia 2026 r.";

const Mail = () => (
  <a href={`mailto:${SELLER.email}`} className="text-accent-deep underline">
    {SELLER.email}
  </a>
);

export default function Regulamin() {
  return (
    <LegalPage
      title="Regulamin sklepu internetowego"
      subtitle={
        <>
          Dom Wszędzie | {SELLER.name}
          <br />
          Data wejścia w życie: {EFFECTIVE_DATE}
        </>
      }
    >
      <Section title="§ 1. Sprzedawca i zakres regulaminu">
        <Ol>
          <li>
            Sklep internetowy „Dom Wszędzie”, dostępny pod adresem {SELLER.siteUrl}, prowadzi{" "}
            {SELLER.fullName}, {SELLER.address}, NIP {SELLER.nip}, KRS {SELLER.krs}, REGON{" "}
            {SELLER.regon}, kapitał zakładowy {SELLER.capital} (dalej „Sprzedawca”).
          </li>
          <li>
            Kontakt w sprawach zamówień, reklamacji i odstąpienia od umowy: <Mail />. Adres
            korespondencyjny: adres siedziby wskazany powyżej.
          </li>
          <li>
            Regulamin określa zasady zakupu e-booka „Dom Wszędzie”, audiobooka „Dom Wszędzie” i
            pakietu obu produktów, będących treściami cyfrowymi niedostarczanymi na nośniku
            materialnym. Umowy zawierane są w języku polskim.
          </li>
          <li>
            Żadne postanowienie Regulaminu nie ogranicza bezwzględnie obowiązujących praw konsumenta
            ani przedsiębiorcy na prawach konsumenta. Regulamin udostępnia się nieodpłatnie przed
            zakupem w sposób umożliwiający zapisanie i odtworzenie.
          </li>
        </Ol>
      </Section>

      <Section title="§ 2. Produkty, ceny i przedsprzedaż">
        <Ol>
          <li>
            Oferta obejmuje: e-book – {PRICES.ebook.presale} zł w przedsprzedaży,{" "}
            {PRICES.ebook.regular} zł po premierze; audiobook – {PRICES.audiobook.presale} zł w
            przedsprzedaży, {PRICES.audiobook.regular} zł po premierze; pakiet e-book + audiobook –{" "}
            {PRICES.bundle.presale} zł w przedsprzedaży, {PRICES.bundle.regular} zł po premierze.
          </li>
          <li>
            Planowana premiera i dostarczenie produktów zakupionych w przedsprzedaży: {PREMIERE_LONG}{" "}
            r. Jeżeli oferta przewiduje odmienny termin dla konkretnego produktu, informacja ta musi
            być podana przed złożeniem zamówienia i potwierdzona Klientowi.
          </li>
          <li>
            Ceny podawane są w złotych polskich i są cenami całkowitymi do zapłaty, z uwzględnieniem
            należnych podatków. Nie ma kosztów przesyłki fizycznej. Przy ogłaszaniu obniżki ceny
            Sprzedawca podaje wymaganą prawem informację o najniższej cenie z 30 dni przed obniżką
            (lub z krótszego okresu oferowania).
          </li>
          <li>
            Informacje o formatach plików, funkcjonalności, kompatybilności, ewentualnych
            zabezpieczeniach technicznych i sposobie udostępnienia są podawane na stronie produktu
            przed zakupem.
          </li>
        </Ol>
      </Section>

      <Section title="§ 3. Zamówienie i płatność">
        <Ol>
          <li>
            Klient wybiera produkt, podaje dane potrzebne do realizacji zamówienia, zapoznaje się z
            ceną, terminem dostarczenia i Regulaminem oraz składa zamówienie przyciskiem
            jednoznacznie wskazującym obowiązek zapłaty („Zapłać”) na stronie płatności.
          </li>
          <li>
            Zamówienie jest potwierdzane wiadomością e-mail. Umowa zostaje zawarta po przesłaniu
            Klientowi potwierdzenia przyjęcia zamówienia przez Sprzedawcę. Sprzedawca przekazuje
            potwierdzenie umowy na trwałym nośniku, w tym wymagane informacje o zgodzie na
            rozpoczęcie dostarczania treści cyfrowych, jeśli taka zgoda została udzielona.
          </li>
          <li>
            Płatności odbywają się za pomocą metod dostępnych w formularzu zakupowym (BLIK,
            Przelewy24, karta płatnicza). Operator płatności: Stripe Payments Europe, Limited z
            siedzibą w Dublinie (Irlandia). Dostarczenie produktu następuje po potwierdzeniu
            płatności, z uwzględnieniem daty premiery w przedsprzedaży.
          </li>
          <li>
            Do każdego zamówienia Sprzedawca wystawia fakturę i przesyła ją Klientowi w formie
            elektronicznej na adres e-mail podany przy zamówieniu. Na życzenie Klienta faktura jest
            wystawiana na firmę – w tym celu przed przejściem do płatności należy podać nazwę firmy i
            NIP. Sprzedawca korzysta ze zwolnienia z podatku VAT.
          </li>
          <li>
            Newsletter lub zgody marketingowe nie są warunkiem zakupu i wymagają odrębnej podstawy
            prawnej.
          </li>
        </Ol>
      </Section>

      <Section title="§ 4. Dostarczenie i wymagania techniczne">
        <Ol>
          <li>
            Treści cyfrowe są udostępniane elektronicznie na adres e-mail wskazany przy zakupie:
            Klient otrzymuje wiadomość z linkiem do pobrania pliku. Link jest aktywny przez 12
            miesięcy od wysłania wiadomości; po tym czasie Sprzedawca na prośbę Klienta wyśle nowy.
          </li>
          <li>
            Produkty dostępne po premierze są dostarczane bez zbędnej zwłoki po potwierdzeniu
            płatności, chyba że Klient i Sprzedawca uzgodnią inny termin. Zakupy przedsprzedażowe
            zostaną udostępnione {PREMIERE_LONG} r.
          </li>
          <li>
            Do zakupu potrzebne są urządzenie z Internetem, aktualna przeglądarka i aktywna skrzynka
            e-mail; do korzystania z produktu – program obsługujący format podany przed zakupem.
            Klient powinien podać prawidłowy adres e-mail.
          </li>
          <li>
            Jeśli treść cyfrowa nie zostanie dostarczona, konsument może wezwać Sprzedawcę do
            dostarczenia jej, a w przypadkach przewidzianych ustawą odstąpić od umowy. Zmiana terminu
            premiery nie pozbawia Klienta ustawowych uprawnień.
          </li>
        </Ol>
      </Section>

      <Section title="§ 5. Odstąpienie od umowy">
        <Ol>
          <li>
            Konsument ma co do zasady prawo odstąpić od umowy zawartej na odległość w ciągu 14 dni od
            jej zawarcia bez podawania przyczyny. Dotyczy to także przedsprzedaży, o ile nie zaszły
            ustawowe przesłanki utraty tego prawa.
          </li>
          <li>
            W przypadku odpłatnych treści cyfrowych niedostarczanych na nośniku materialnym prawo
            odstąpienia wygasa po rozpoczęciu świadczenia tylko wtedy, gdy konsument wcześniej
            wyraźnie zgodził się na rozpoczęcie dostarczania przed upływem terminu odstąpienia,
            przyjął do wiadomości utratę tego prawa, a Sprzedawca przekazał wymagane prawem
            potwierdzenie.
          </li>
          <li>
            Sama akceptacja Regulaminu lub dokonanie zapłaty nie stanowi takiej zgody. Jeżeli warunki
            ustawowe nie zostały spełnione, konsument zachowuje prawo odstąpienia na zasadach
            wynikających z prawa.
          </li>
          <li>
            Odstąpienie można zgłosić e-mailem na: <Mail /> lub listownie na adres Sprzedawcy.
            Wystarczy wysłanie oświadczenia przed upływem terminu. W razie skutecznego odstąpienia
            Sprzedawca zwraca należne płatności nie później niż w ciągu 14 dni, co do zasady tą samą
            metodą płatności.
          </li>
          <li>
            Uprawnienia te przysługują odpowiednio przedsiębiorcy na prawach konsumenta w zakresie
            określonym ustawą.
          </li>
        </Ol>
      </Section>

      <Section title="§ 6. Reklamacje i zgodność treści cyfrowych z umową">
        <Ol>
          <li>
            Sprzedawca odpowiada za zgodność treści cyfrowych z umową na zasadach ustawy o prawach
            konsumenta. Reklamacje można składać na: <Mail /> lub listownie na adres Sprzedawcy.
          </li>
          <li>
            Warto podać produkt, datę zamówienia, opis problemu i dane kontaktowe; nie są to jednak
            warunki skuteczności reklamacji.
          </li>
          <li>
            W przypadku niezgodności z umową konsument może żądać doprowadzenia treści cyfrowej do
            zgodności z umową, a w przypadkach przewidzianych ustawą – obniżenia ceny lub odstąpienia
            od umowy. Doprowadzenie do zgodności następuje bez opłat, w rozsądnym czasie i bez
            nadmiernych niedogodności.
          </li>
          <li>
            Sprzedawca odpowiada na reklamację konsumenta w ciągu 14 dni od jej otrzymania. Brak
            odpowiedzi wywołuje skutki określone przepisami prawa.
          </li>
        </Ol>
      </Section>

      <Section title="§ 7. Prawa autorskie">
        <Ol>
          <li>
            Autorką utworu „Dom Wszędzie” jest Danuta Stefankiewicz-Tomczyk. Zakup produktu nie
            przenosi autorskich praw majątkowych do utworu.
          </li>
          <li>
            Klient otrzymuje niewyłączną, nieprzenoszalną licencję na korzystanie z zakupionej treści
            cyfrowej do własnego użytku, bez ograniczenia czasowego, chyba że przed zakupem wyraźnie
            wskazano inaczej.
          </li>
          <li>
            Bez zgody uprawnionego nie wolno w szczególności sprzedawać kopii, publikować plików w
            Internecie ani udzielać sublicencji, z zastrzeżeniem dozwolonego użytku i innych uprawnień
            wynikających z prawa.
          </li>
        </Ol>
      </Section>

      <Section title="§ 8. Dane osobowe i newsletter">
        <Ol>
          <li>
            Administratorem danych osobowych jest {SELLER.name}. Dane są przetwarzane w celu zawarcia
            i realizacji umowy, obsługi płatności, reklamacji, rozliczeń i obowiązków prawnych oraz –
            gdy istnieje odpowiednia podstawa – komunikacji marketingowej.
          </li>
          <li>
            Szczegółowe informacje o podstawach prawnych, odbiorcach danych, okresach
            przechowywania, prawach osób i plikach cookies znajdują się w{" "}
            <a href="/polityka-prywatnosci" className="text-accent-deep underline">
              Polityce prywatności
            </a>
            .
          </li>
          <li>
            Newsletter, jeśli zostanie uruchomiony, jest dobrowolny; można z niego zrezygnować w
            dowolnym momencie.
          </li>
        </Ol>
      </Section>

      <Section title="§ 9. Pozasądowe rozstrzyganie sporów">
        <Ol>
          <li>
            Konsument może korzystać z pomocy miejskiego lub powiatowego rzecznika konsumentów oraz
            właściwych podmiotów pozasądowego rozwiązywania sporów konsumenckich. Informacje dostępne
            są na stronie{" "}
            <a href="https://uokik.gov.pl/" className="text-accent-deep underline">
              https://uokik.gov.pl/
            </a>
            . Skorzystanie z tych procedur nie wyłącza drogi sądowej.
          </li>
        </Ol>
      </Section>

      <Section title="§ 10. Postanowienia końcowe">
        <Ol>
          <li>
            Do umów stosuje się prawo polskie z poszanowaniem bezwzględnie obowiązujących przepisów
            chroniących konsumentów. Zmiany Regulaminu nie wpływają na warunki umów zawartych przed
            ich wejściem w życie.
          </li>
          <li>
            W sprawach nieuregulowanych zastosowanie mają w szczególności Kodeks cywilny, ustawa o
            prawach konsumenta, ustawa o świadczeniu usług drogą elektroniczną, przepisy prawa
            autorskiego oraz RODO.
          </li>
        </Ol>
      </Section>

      <Section title="Załącznik – formularz odstąpienia od umowy">
        <Ol>
          <li>
            Adresat: {SELLER.name}, {SELLER.address}, {SELLER.email}
          </li>
          <li>
            Niniejszym informuję o odstąpieniu od umowy o dostarczenie następujących treści
            cyfrowych: ........................................
          </li>
          <li>
            Data zawarcia umowy: .................. Numer zamówienia (opcjonalnie): ..................
          </li>
          <li>
            Imię i nazwisko: ........................................ Adres e-mail:
            ........................................
          </li>
          <li>Adres: ........................................ Data: ........................................</li>
          <li>Podpis (tylko w przypadku wersji papierowej): ........................................</li>
          <li>
            Formularz jest dobrowolny; wystarczy dowolne jednoznaczne oświadczenie o odstąpieniu, gdy
            prawo to przysługuje.
          </li>
        </Ol>
      </Section>
    </LegalPage>
  );
}
