import type { Metadata } from "next";
import LegalPage, { Ol, Section, Ul } from "@/components/LegalPage";
import { SELLER } from "@/lib/seller";

export const metadata: Metadata = { title: "Polityka prywatności — Dom Wszędzie" };

const Mail = () => (
  <a href={`mailto:${SELLER.email}`} className="text-accent-deep underline">
    {SELLER.email}
  </a>
);

export default function PolitykaPrywatnosci() {
  return (
    <LegalPage
      title="Polityka prywatności i plików cookies"
      subtitle="Sklep internetowy „Dom Wszędzie”"
    >
      <Section title="§ 1. Postanowienia ogólne">
        <Ol>
          <li>
            Niniejsza Polityka prywatności i plików cookies określa zasady przetwarzania danych
            osobowych użytkowników strony internetowej {SELLER.siteUrl} oraz klientów sklepu
            internetowego oferującego e-book i audiobook „Dom Wszędzie”.
          </li>
          <li>
            Administratorem danych osobowych jest TRANQUILO GROUP SPÓŁKA Z OGRANICZONĄ
            ODPOWIEDZIALNOŚCIĄ, z siedzibą w Łodzi, przy ul. Adolfa Dygasińskiego 10/17, 93-030 Łódź,
            wpisana do rejestru przedsiębiorców Krajowego Rejestru Sądowego pod numerem KRS{" "}
            {SELLER.krs}, NIP {SELLER.nip}, REGON {SELLER.regon}, o kapitale zakładowym{" "}
            {SELLER.capital}, zwana dalej „Administratorem”.
          </li>
          <li>
            Kontakt z Administratorem możliwy jest za pośrednictwem adresu e-mail: <Mail />.
          </li>
          <li>
            Administrator przetwarza dane osobowe zgodnie z Rozporządzeniem Parlamentu Europejskiego i
            Rady (UE) 2016/679 (RODO) oraz obowiązującymi przepisami prawa polskiego.
          </li>
          <li>
            Administrator dokłada należytej staranności w celu zapewnienia bezpieczeństwa
            przetwarzanych danych osobowych.
          </li>
        </Ol>
      </Section>

      <Section title="§ 2. Zakres i cele przetwarzania danych osobowych">
        <Ol>
          <li>
            Administrator może przetwarzać następujące dane osobowe:
            <Ul>
              <li>imię i nazwisko,</li>
              <li>adres e-mail,</li>
              <li>numer telefonu, jeżeli został podany,</li>
              <li>dane niezbędne do wystawienia faktury, w tym adres i NIP,</li>
              <li>informacje dotyczące zamówień i płatności,</li>
              <li>adres IP oraz dane techniczne związane z korzystaniem ze strony internetowej.</li>
            </Ul>
          </li>
          <li>
            Dane osobowe przetwarzane są w celu:
            <Ul>
              <li>zawierania i realizacji umów dotyczących zakupu e-booka i audiobooka „Dom Wszędzie”,</li>
              <li>obsługi płatności elektronicznych,</li>
              <li>elektronicznego dostarczania zakupionego produktu,</li>
              <li>obsługi klienta, zapytań i reklamacji,</li>
              <li>realizacji obowiązków podatkowych i księgowych,</li>
              <li>ustalania, dochodzenia i obrony przed roszczeniami,</li>
              <li>
                prowadzenia newslettera i działań marketingowych, jeżeli użytkownik wyraził wymaganą
                zgodę,
              </li>
              <li>zapewnienia bezpieczeństwa i prawidłowego funkcjonowania strony internetowej.</li>
            </Ul>
          </li>
          <li>
            Podanie danych osobowych jest dobrowolne, jednak podanie danych niezbędnych do realizacji
            zamówienia jest konieczne do zawarcia i wykonania umowy.
          </li>
          <li>Niepodanie wymaganych danych może uniemożliwić realizację zamówienia.</li>
        </Ol>
      </Section>

      <Section title="§ 3. Podstawy prawne przetwarzania danych">
        <Ol>
          <li>
            Dane osobowe przetwarzane są na podstawie:
            <Ul>
              <li>art. 6 ust. 1 lit. b RODO – w celu zawarcia i wykonania umowy,</li>
              <li>
                art. 6 ust. 1 lit. c RODO – w celu realizacji obowiązków prawnych, w szczególności
                podatkowych i księgowych,
              </li>
              <li>
                art. 6 ust. 1 lit. f RODO – w celu realizacji prawnie uzasadnionych interesów
                Administratora, w szczególności obsługi korespondencji, zapewnienia bezpieczeństwa
                strony oraz dochodzenia lub obrony przed roszczeniami,
              </li>
              <li>
                art. 6 ust. 1 lit. a RODO – w przypadkach, gdy użytkownik wyraził zgodę na określone
                przetwarzanie danych.
              </li>
            </Ul>
          </li>
          <li>
            W przypadku przetwarzania danych na podstawie zgody użytkownik może ją wycofać w dowolnym
            momencie, bez wpływu na zgodność z prawem przetwarzania dokonanego przed jej wycofaniem.
          </li>
        </Ol>
      </Section>

      <Section title="§ 4. Realizacja zamówień i dostarczanie produktów cyfrowych">
        <Ol>
          <li>Sklep internetowy umożliwia zakup e-booka i audiobooka „Dom Wszędzie” w formie cyfrowej.</li>
          <li>
            W celu realizacji zamówienia Administrator przetwarza dane osobowe podane przez klienta
            podczas zakupu.
          </li>
          <li>
            Po skutecznym dokonaniu płatności produkt jest dostarczany drogą elektroniczną, zgodnie z
            Regulaminem sklepu.
          </li>
          <li>
            Obsługa płatności odbywa się za pośrednictwem Stripe Payments Europe, Limited z siedzibą w
            Dublinie (Irlandia).
          </li>
          <li>
            Automatyczna wysyłka zakupionego produktu odbywa się za pośrednictwem systemu sklepu: po
            zaksięgowaniu płatności (a w przypadku przedsprzedaży – w dniu premiery) klient otrzymuje
            wiadomość e-mail z linkiem do pobrania pliku. Wiadomości wysyłane są przez usługę Resend
            (Resend, Inc.).
          </li>
          <li>
            Faktury do zamówień wystawiane są w systemie Fakturownia i przesyłane klientowi
            e-mailem.
          </li>
          <li>
            Administrator nie przechowuje pełnych danych kart płatniczych klientów, jeżeli dane te są
            przetwarzane bezpośrednio przez operatora płatności.
          </li>
        </Ol>
      </Section>

      <Section title="§ 5. Odbiorcy danych osobowych">
        <Ol>
          <li>
            Dane osobowe mogą być przekazywane podmiotom współpracującym z Administratorem, wyłącznie
            w zakresie niezbędnym do realizacji określonych celów.
          </li>
          <li>
            Odbiorcami danych mogą być:
            <Ul>
              <li>operator płatności elektronicznych: Stripe Payments Europe, Limited (Irlandia),</li>
              <li>dostawca hostingu strony internetowej i przechowywania plików: Vercel Inc. (USA),</li>
              <li>
                dostawca usługi wysyłki wiadomości e-mail z zamówieniami i plikami: Resend, Inc. (USA),
              </li>
              <li>
                dostawca systemu do wystawiania i przechowywania faktur: Fakturownia (fakturownia.pl),
              </li>
              <li>
                dostawcy usług poczty elektronicznej Administratora: home.pl S.A. oraz Google Ireland
                Limited,
              </li>
              <li>biuro rachunkowe obsługujące Administratora,</li>
              <li>
                uprawnione organy publiczne, jeżeli obowiązek udostępnienia danych wynika z przepisów
                prawa.
              </li>
            </Ul>
          </li>
          <li>Administrator udostępnia dane wyłącznie w zakresie zgodnym z obowiązującymi przepisami.</li>
        </Ol>
      </Section>

      <Section title="§ 6. Okres przechowywania danych osobowych">
        <Ol>
          <li>
            Dane związane z zamówieniami przechowywane są przez okres wymagany przepisami prawa
            podatkowego i rachunkowego oraz przez okres przedawnienia ewentualnych roszczeń.
          </li>
          <li>
            Dane przetwarzane na podstawie zgody przechowywane są do momentu jej wycofania lub
            wcześniejszego ustania celu przetwarzania, chyba że istnieje inna podstawa prawna dalszego
            przetwarzania.
          </li>
          <li>
            Dane związane z korespondencją przechowywane są przez okres niezbędny do obsługi sprawy
            oraz ewentualnej ochrony przed roszczeniami.
          </li>
          <li>
            Dane techniczne związane z bezpieczeństwem strony przechowywane są przez okres niezbędny
            do realizacji tego celu.
          </li>
        </Ol>
      </Section>

      <Section title="§ 7. Prawa osób, których dane dotyczą">
        <Ol>
          <li>
            Każda osoba, której dane dotyczą, ma prawo do:
            <Ul>
              <li>dostępu do danych osobowych,</li>
              <li>sprostowania danych,</li>
              <li>usunięcia danych w przypadkach przewidzianych prawem,</li>
              <li>ograniczenia przetwarzania,</li>
              <li>przenoszenia danych, jeżeli spełnione są warunki określone w RODO,</li>
              <li>wniesienia sprzeciwu wobec przetwarzania danych w przypadkach przewidzianych prawem,</li>
              <li>wycofania zgody w dowolnym momencie,</li>
              <li>wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych.</li>
            </Ul>
          </li>
          <li>
            W celu realizacji powyższych praw należy skontaktować się z Administratorem pod adresem{" "}
            <Mail />.
          </li>
          <li>
            Realizacja niektórych praw może podlegać ograniczeniom wynikającym z obowiązujących
            przepisów, w szczególności obowiązku przechowywania dokumentacji podatkowej.
          </li>
        </Ol>
      </Section>

      <Section title="§ 8. Newsletter i działania marketingowe">
        <Ol>
          <li>
            Obecnie strona nie prowadzi newslettera. Jeżeli zostanie on uruchomiony, zapis będzie
            dobrowolny, nie będzie warunkiem zakupu, a niniejsza Polityka zostanie uzupełniona o
            informacje o wykorzystywanym systemie.
          </li>
          <li>
            Wysyłanie informacji handlowych drogą elektroniczną odbywa się zgodnie z obowiązującymi
            przepisami, na podstawie wymaganej zgody.
          </li>
        </Ol>
      </Section>

      <Section title="§ 9. Pliki cookies">
        <Ol>
          <li>
            Pliki cookies to niewielkie pliki tekstowe zapisywane na urządzeniu użytkownika.
          </li>
          <li>
            Strona „Dom Wszędzie” nie wykorzystuje cookies analitycznych ani marketingowych (np.
            Google Analytics, Meta Pixel).
          </li>
          <li>
            Podczas płatności, na stronie operatora płatności Stripe, mogą być stosowane pliki cookies
            niezbędne do prawidłowej obsługi procesu zakupowego i zapewnienia bezpieczeństwa
            transakcji.
          </li>
          <li>
            Użytkownik może zarządzać plikami cookies za pomocą ustawień przeglądarki internetowej.
            Ograniczenie niezbędnych plików cookies może uniemożliwić dokonanie płatności.
          </li>
        </Ol>
      </Section>

      <Section title="§ 10. Bezpieczeństwo danych osobowych">
        <Ol>
          <li>
            Administrator stosuje odpowiednie środki techniczne i organizacyjne mające na celu
            zapewnienie bezpieczeństwa przetwarzanych danych osobowych.
          </li>
          <li>
            Dane osobowe są chronione przed nieuprawnionym dostępem, utratą, zniszczeniem i
            nieuprawnionym ujawnieniem.
          </li>
          <li>
            Dostęp do danych mają wyłącznie osoby i podmioty upoważnione, w zakresie niezbędnym do
            realizacji określonych zadań.
          </li>
          <li>
            Administrator korzysta z usług podmiotów technologicznych z uwzględnieniem obowiązujących
            wymogów ochrony danych osobowych.
          </li>
        </Ol>
      </Section>

      <Section title="§ 11. Przekazywanie danych poza Europejski Obszar Gospodarczy">
        <Ol>
          <li>
            W związku z korzystaniem z usług technologicznych (Vercel Inc., Resend, Inc.) może
            dochodzić do przekazywania danych osobowych poza Europejski Obszar Gospodarczy.
          </li>
          <li>
            Jeżeli takie przekazywanie ma miejsce, Administrator stosuje odpowiednie mechanizmy
            przewidziane przez RODO, w szczególności decyzje stwierdzające odpowiedni stopień ochrony
            lub standardowe klauzule umowne, jeżeli są wymagane.
          </li>
          <li>
            Informacje dotyczące stosowanych zabezpieczeń można uzyskać, kontaktując się z
            Administratorem.
          </li>
        </Ol>
      </Section>

      <Section title="§ 12. Zautomatyzowane podejmowanie decyzji">
        <Ol>
          <li>
            Administrator nie podejmuje wobec użytkowników decyzji opartych wyłącznie na
            zautomatyzowanym przetwarzaniu danych osobowych, które wywoływałyby wobec nich skutki
            prawne lub w podobny sposób istotnie na nich wpływały.
          </li>
        </Ol>
      </Section>

      <Section title="§ 13. Zmiany Polityki prywatności">
        <Ol>
          <li>
            Administrator może aktualizować niniejszą Politykę prywatności w przypadku zmian przepisów
            prawa, funkcjonalności sklepu lub sposobów przetwarzania danych osobowych.
          </li>
          <li>Aktualna wersja dokumentu jest udostępniana na stronie internetowej sklepu.</li>
          <li>Zmiany obowiązują od dnia ich opublikowania, chyba że wskazano inny termin.</li>
        </Ol>
      </Section>

      <Section title="§ 14. Kontakt z Administratorem">
        <p>
          W przypadku pytań dotyczących przetwarzania danych osobowych, plików cookies lub realizacji
          praw wynikających z RODO należy skontaktować się z Administratorem:
        </p>
        <p className="mt-4">
          TRANQUILO GROUP SPÓŁKA Z OGRANICZONĄ ODPOWIEDZIALNOŚCIĄ
          <br />
          ul. Adolfa Dygasińskiego 10/17
          <br />
          93-030 Łódź
          <br />
          NIP: {SELLER.nip}
          <br />
          KRS: {SELLER.krs}
          <br />
          REGON: {SELLER.regon}
          <br />
          Kapitał zakładowy: {SELLER.capital}
          <br />
          E-mail: <Mail />
          <br />
          Strona internetowa: {SELLER.siteUrl}
        </p>
        <p className="mt-4 text-sm text-muted">Data opracowania dokumentu: 12 listopada 2026 r.</p>
      </Section>
    </LegalPage>
  );
}
