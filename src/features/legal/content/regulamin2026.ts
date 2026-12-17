export const REGULAMIN_EFFECTIVE_DATE = '16 grudnia 2026 r.'

/** Treść zgodna z dokumentem PDF — bez zmian danych. */
export type LegalBlock = string | { subtitle: string }

export const regulaminSections: { title: string; paragraphs: LegalBlock[] }[] = [
  {
    "title": "§ 1. Postanowienia ogólne",
    "paragraphs": [
      "1. Sklep internetowy www.evapremium.pl prowadzi EVAPREMIUM Klaudia Kłosińska, NIP 5871715880, ul. Tadeusza Kościuszki 34/1, 81-198 Pogórze, dalej Sprzedawca lub Usługodawca. Adres e-mail do obsługi zamówień, reklamacji i pozostałych spraw: kontakt@evapremium.pl, tel. +48 570 123 635.",
      "2. Regulamin określa zasady sprzedaży na odległość, dostawy, płatności, reklamacji, odstąpienia od umowy oraz świadczenia usług elektronicznych. Jest dostępny bezpłatnie w formie umożliwiającej zapisanie i odtworzenie przed zawarciem umowy.",
      "3. Sprzedawca jest dystrybutorem dywaników EVA. Producent: EVAMATS Sp. z o.o., ul. Strzelca 42, 80- 299 Gdańsk, NIP 5862378667, KRS 0000960954, REGON 521519084, adres elektroniczny producenta: sklep@evamats.pl. Umowę sprzedaży Klient zawiera ze Sprzedawcą, który odpowiada za jej wykonanie i ustawowe reklamacje.",
      "4. Zastosowanie mają w szczególności Kodeks cywilny, ustawa z 30 maja 2014 r. o prawach konsumenta, ustawa z 18 lipca 2002 r. o świadczeniu usług drogą elektroniczną, ustawa o pozasądowym rozwiązywaniu sporów konsumenckich oraz rozporządzenie (UE) 2023/988 (GPSR).",
      "są udostępniane również w ofercie produktu i na produkcie, opakowaniu lub dokumentacji zgodnie z GPSR. Zgłoszenia zagrożeń: kontakt@evapremium.pl. Sprzedawca współpracuje z producentem i organami nadzoru, podejmuje wymagane działania korygujące oraz informuje klientów o zagrożeniach i wycofaniu produktu, gdy jest to wymagane."
    ]
  },
  {
    "title": "§ 2. Definicje",
    "paragraphs": [
      "1. Sklep – serwis www.evapremium.pl. Klient – osoba lub jednostka zawierająca lub zamierzająca zawrzeć umowę sprzedaży. Konsument – osoba fizyczna dokonująca czynności niezwiązanej bezpośrednio z jej działalnością gospodarczą lub zawodową.",
      "2. Przedsiębiorca na prawach konsumenta – osoba fizyczna zawierająca umowę bezpośrednio związaną z działalnością gospodarczą, lecz niemającą dla niej charakteru zawodowego, w zakresie przewidzianym ustawą.",
      "3. Produkt – dywaniki, maty bagażnika i akcesoria oferowane w Sklepie. Produkt indywidualny – towar nieprefabrykowany, wykonywany według specyfikacji Klienta lub dla jego zindywidualizowanych potrzeb. Produkt standardowy – towar niespersonalizowany.",
      "4. Zamówienie – oświadczenie Klienta zmierzające do zawarcia umowy sprzedaży. Cena – całkowita cena produktu brutto w PLN. Usługa elektroniczna – funkcjonalność Sklepu udostępniana drogą elektroniczną, w szczególności konfigurator, formularz zamówienia, wyceny lub kontaktu, a także newsletter i system opinii, jeśli są dostępne."
    ]
  },
  {
    "title": "§ 3. Produkty i składanie zamówień",
    "paragraphs": [
      "1. Dywaniki EVA wykonywane są na podstawie konfiguracji pojazdu oraz uzgodnionych parametrów, w tym zakresu zestawu, wzoru i koloru materiału, obszycia, profilowania, mocowań i podpiętki. Produkty standardowe są oznaczane w ofercie.",
      "2. Opisy i fotografie przedstawiają cechy produktu; zdjęcia poglądowe innych realizacji nie przedstawiają dokładnego kształtu dywaników dla każdego pojazdu. Niewielkie różnice odcienia mogą wynikać z oświetlenia, ustawień ekranu i struktury EVA. Nie wyłącza to odpowiedzialności za niezgodność z uzgodnionym kolorem lub innymi cechami.",
      "3. Ceny zawierają podatki. Koszty dostawy, pobrania i opcji dodatkowych są przedstawiane przed złożeniem zamówienia. Cena uzgodniona przy zawarciu umowy nie zmienia się jednostronnie. Przy ogłaszaniu obniżki podawana jest najniższa cena z 30 dni przed obniżką, a dla produktu oferowanego krócej – najniższa cena od rozpoczęcia oferowania.",
      "4. Zamówienia można składać przez konfigurator Sklepu, formularz wyceny, e-mail oraz udostępnione kanały sprzedaży w mediach społecznościowych. Przed zawarciem umowy Klient otrzymuje informacje o produkcie, cenie, dostawie, terminie i prawie odstąpienia lub jego braku oraz Regulamin.",
      "5. Klient podaje prawidłowe dane pojazdu: markę, model, generację, rocznik, nadwozie, wersję wyposażenia, napęd, skrzynię biegów i inne parametry mające znaczenie dla dopasowania. W razie potrzeby Sprzedawca prosi o VIN, zdjęcia podłogi bez dywaników, mocowań, tunelu, przestrzeni pod fotelami lub bagażnika, w tym poziomu podłogi i zabudowy subwoofera.",
      "6. W przypadku rozbieżności Sprzedawca zwraca się o wyjaśnienia. Jeżeli odpowiedź nie nadejdzie w ciągu 3 dni roboczych, może wstrzymać realizację i wyznaczyć dodatkowy termin, informując o skutkach dla terminu dostawy. Nie wykonuje świadomie produktu na podstawie danych budzących istotne wątpliwości bez ich wyjaśnienia.",
      "7. Wysokie ranty mogą być wykonane wyłącznie tam, gdzie pozwala na to geometria podłogi i bezpieczna obsługa pojazdu. Przy pedale gazu, niskim progu, płaskiej podłodze lub zabudowie rant może być niższy lub nie występować. Na załamaniach mogą występować technologiczne rozcięcia; przy wysokich garbach konieczne mogą być oddzielne segmenty. Tunel może stanowić osobny element. Istotne odstępstwa od deklarowanej konfiguracji wymagają poinformowania Klienta i, gdy wymaga tego prawo, jego wyraźnej odrębnej akceptacji przed zawarciem umowy.",
      "8. Rozmieszczenie mocowań zależy od wersji pojazdu. Dodatkowe rzepy nie zastępują wymaganych fabrycznych mocowań dywanika kierowcy. Szczegóły nietypowych rozwiązań uzgadnia się indywidualnie."
    ]
  },
  {
    "title": "§ 4. Zawarcie umowy i realizacja",
    "paragraphs": [
      "1. Informacje w Sklepie stanowią zaproszenie do zawarcia umowy, o ile nie wskazano inaczej. Klient może poprawić dane przed wysłaniem zamówienia. Przycisk finalizujący zamówienie odpłatne jednoznacznie wskazuje obowiązek zapłaty.",
      "2. Automatyczne potwierdzenie otrzymania zamówienia nie stanowi jego przyjęcia, jeżeli wyraźnie tak wskazano. Umowa zostaje zawarta po potwierdzeniu przyjęcia zamówienia przez Sprzedawcę lub zaakceptowaniu przez Klienta indywidualnej oferty Sprzedawcy.",
      "3. Sprzedawca przekazuje potwierdzenie umowy na trwałym nośniku, w szczególności e-mailem, wraz z uzgodnioną konfiguracją, ceną, terminem, Regulaminem i pouczeniem o odstąpieniu. Dowód zakupu przekazywany jest zgodnie z przepisami, w tym elektronicznie, gdy spełniono wymagane warunki.",
      "4. Realizacja wymaga kompletu niezbędnych danych i uzgodnionej płatności. Klient powinien przekazać je w ciągu 5 dni roboczych, chyba że uzgodniono inaczej. W razie braku współdziałania Sprzedawca może wyznaczyć odpowiedni dodatkowy termin i skorzystać z uprawnień wynikających z prawa, w tym odstąpienia, jeśli zachodzą ustawowe przesłanki.",
      "5. Sprzedawca umożliwia bezkosztowe anulowanie indywidualnego zamówienia w ciągu 24 godzin od zawarcia umowy, przez wiadomość na kontakt@evapremium.pl. Jest to dodatkowe uprawnienie umowne, niezależne od praw ustawowych. Po tym czasie anulowanie bez przyczyny wymaga zgody Sprzedawcy, jeżeli ustawowe prawo odstąpienia nie przysługuje. Zmiany konfiguracji są możliwe po uzgodnieniu, w szczególności przed wycięciem lub obszyciem danego elementu."
    ]
  },
  {
    "title": "§ 5. Płatności",
    "paragraphs": [
      "1. Dostępne metody, zależnie od zamówienia: przelew tradycyjny na rachunek wskazany przez Sprzedawcę, płatności elektroniczne (w tym BLIK, jeśli dostępny), pobranie. Przy pobraniu może być wymagana uzgodniona przedpłata. Jej wysokość i pozostała kwota są podawane przed zawarciem umowy.",
      "2. Płatność następuje w terminie 5 dni roboczych od zawarcia umowy, chyba że uzgodniono inaczej. Przy przedpłacie wysyłka następuje po zaksięgowaniu należności. Sprzedawca nie stosuje rachunku bankowego producenta jako własnego rachunku płatniczego."
    ]
  },
  {
    "title": "§ 6. Dostawa i terminy",
    "paragraphs": [
      "1. Dostawa Produktów realizowana jest za pośrednictwem firm kurierskich współpracujących ze Sprzedawcą. Dostępność dostawy zagranicznej, odbioru osobistego i koszty są wskazywane przed zawarciem umowy.",
      "2. Standardowy orientacyjny czas przygotowania dywaników wynosi około 2 tygodni od otrzymania kompletnych danych i uzgodnionej wpłaty. W sezonie może wynosić 2–4 tygodnie, a wyjątkowo 4–6 tygodni, jeżeli taki termin zostanie uzgodniony przed zawarciem umowy. Wiążący termin dostarczenia jest wskazany w ofercie lub potwierdzeniu umowy. Jeżeli nie uzgodniono inaczej, dostawa konsumentowi następuje nie później niż 30 dni od zawarcia umowy.",
      "3. Czas przewozu jest odrębny od czasu produkcji i wynosi orientacyjnie 1–3 dni robocze w Polsce. Sprzedawca informuje o nadaniu przesyłki. Opóźnienia produkcji, dostaw materiału lub przewoźnika nie uprawniają do jednostronnego przesunięcia uzgodnionego terminu. Sprzedawca informuje o opóźnieniu i proponuje nowy termin; Klient zachowuje ustawowe uprawnienia, w tym możliwość odstąpienia w przypadkach przewidzianych prawem.",
      "4. W przypadku konsumenta ryzyko przypadkowej utraty lub uszkodzenia przechodzi zasadniczo z chwilą wydania towaru konsumentowi lub wskazanej osobie, z wyjątkiem samodzielnego wyboru przewoźnika nieoferowanego przez Sprzedawcę."
    ]
  },
  {
    "title": "§ 7. Reklamacje produktów",
    "paragraphs": [
      "1. Sprzedawca odpowiada za zgodność towaru z umową na zasadach rozdziału 5a ustawy o prawach konsumenta. Odpowiedzialność obejmuje brak zgodności istniejący w chwili dostarczenia i ujawniony w ciągu dwóch lat, chyba że określony termin przydatności jest dłuższy. Domniemywa się, że brak ujawniony w tym okresie istniał w chwili dostarczenia, o ile nie zostanie udowodnione inaczej lub domniemania nie można pogodzić ze specyfiką towaru lub braku zgodności.",
      "2. Reklamację można złożyć na kontakt@evapremium.pl, pisemnie na adres Sprzedawcy lub w innej prawnie dopuszczalnej formie. Zaleca się podać numer zamówienia, opis problemu, datę jego ujawnienia, żądanie i dane kontaktowe. Paragon nie jest warunkiem reklamacji.",
      "3. Dla sprawnej oceny dopasowania Sprzedawca może poprosić o zdjęcia zamontowanych dywaników, podłogi, tunelu, mocowań, film lub zaznaczenie położenia mocowań na spodzie dywanika. Dokumentacja służy wyjaśnieniu sprawy; jej brak nie powoduje automatycznego odrzucenia reklamacji. Klient udostępnia towar, a Sprzedawca odbiera go na swój koszt w przypadkach wymaganych ustawą.",
      "4. Odpowiedź na reklamację konsumenta jest udzielana na trwałym nośniku w ciągu 14 dni kalendarzowych od otrzymania reklamacji. Brak odpowiedzi w terminie oznacza jej uznanie. Sprzedawca stosuje ten sam termin wobec przedsiębiorców na prawach konsumenta. Termin odpowiedzi jest odrębny od czasu wykonania naprawy lub wymiany.",
      "5. Klient może żądać naprawy lub wymiany. Sprzedawca może zastosować drugi z tych sposobów, gdy wybrany jest niemożliwy lub wymaga nadmiernych kosztów, a odmówić obu, gdy oba są niemożliwe lub nadmiernie kosztowne. Naprawa lub wymiana następuje w rozsądnym czasie, bez nadmiernych niedogodności i na koszt Sprzedawcy, w tym koszt przewozu, materiałów i robocizny.",
      "6. Klient może żądać obniżenia ceny lub odstąpić od umowy w przypadkach określonych w art. 43e ustawy, w szczególności gdy Sprzedawca odmówił doprowadzenia towaru do zgodności, nie uczynił tego prawidłowo, brak nadal występuje, jest istotny albo z okoliczności wynika, że nie zostanie usunięty w rozsądnym czasie lub bez nadmiernych niedogodności. Odstąpienie nie przysługuje przy nieistotnym braku zgodności; domniemywa się jego istotność.",
      "7. Obniżka ceny jest proporcjonalna do utraty wartości. Zwrot kwoty obniżki następuje w ciągu 14 dni od otrzymania oświadczenia. Przy odstąpieniu z powodu niezgodności Klient zwraca towar na koszt Sprzedawcy, a cena jest zwracana w ciągu 14 dni od otrzymania towaru lub dowodu odesłania, przy użyciu tego samego sposobu płatności, chyba że Klient wyraźnie zgodzi się na inny bezkosztowy sposób.",
      "8. Gwarancja, jeżeli została udzielona, obowiązuje na warunkach oświadczenia gwarancyjnego wskazującego gwaranta, okres i zakres ochrony. Nie ogranicza ustawowych praw wobec Sprzedawcy. Nie ustanawia się niniejszym dodatkowej gwarancji Sprzedawcy.",
      {
        "subtitle": "Błędne dane techniczne pojazdu"
      },
      "9. Klient odpowiada za prawidłowość przekazywanych danych. Jeżeli niedopasowanie wynika wyłącznie z błędnych informacji Klienta, a produkt odpowiada uzgodnionej specyfikacji i Sprzedawca prawidłowo wykonał własne obowiązki, reklamacja z tego powodu może być niezasadna. Każdy przypadek jest oceniany indywidualnie, w tym pod kątem informacji i zapewnień Sprzedawcy.",
      "10. W takich przypadkach Sprzedawca może zaproponować odpłatną korektę lub ponowne wykonanie zestawu z rabatem. Orientacyjne progi rabatowe według wzoru producenta: do 500 zł – 20%; powyżej 500 do 800 zł – 30%; powyżej 800 do 1000 zł – 40%; powyżej 1000 zł – 50%. Oferta wymaga indywidualnego potwierdzenia i akceptacji Klienta. Możliwe jest także uzgodnienie nowego kompletu przy kolejnym zamówieniu oraz zwrotu pierwotnego zestawu. Warunki, płatność i rozliczenie zwrotu są ustalane na trwałym nośniku; nie ograniczają praw ustawowych.",
      {
        "subtitle": "Braki ilościowe i przesyłki"
      },
      "11. Zaleca się sprawdzenie kompletności przesyłki po odbiorze i zgłoszenie braków możliwie szybko, najlepiej w ciągu 14 dni. Zdjęcia opakowania i zawartości mogą ułatwić ustalenia. Upływ tego terminu nie pozbawia konsumenta ustawowych roszczeń, również w odniesieniu do uzgodnionych akcesoriów i gratisów."
    ]
  },
  {
    "title": "§ 8. Odstąpienie od umowy i zwroty",
    "paragraphs": [
      "1. Konsument i przedsiębiorca na prawach konsumenta mogą odstąpić od umowy sprzedaży na odległość bez podania przyczyny w ciągu 14 dni od objęcia towaru w posiadanie przez siebie lub wskazaną osobę inną niż przewoźnik; przy dostawach częściowych – od ostatniej części, a przy regularnej dostawie przez czas oznaczony – od pierwszego towaru.",
      "2. Zgodnie z art. 38 ust. 1 pkt 3 ustawy o prawach konsumenta prawo to nie przysługuje w odniesieniu do towaru nieprefabrykowanego, wyprodukowanego według specyfikacji konsumenta lub służącego zaspokojeniu jego zindywidualizowanych potrzeb. Dotyczy to dywaników faktycznie wykonywanych według indywidualnej konfiguracji, a nie automatycznie każdego towaru oferowanego na zamówienie. Wyjątek nie ogranicza reklamacji ani uprawnień związanych z niewykonaniem umowy.",
      "3. Towary standardowe, np. niespersonalizowane akcesoria, podlegają ustawowemu prawu odstąpienia. Oświadczenie można wysłać na kontakt@evapremium.pl lub adres Sprzedawcy; formularz w załączniku jest dobrowolny. Wystarczy wysłać oświadczenie przed upływem terminu.",
      "4. Towar należy odesłać na adres Sprzedawcy w ciągu 14 dni od odstąpienia, chyba że Sprzedawca zaproponował odbiór. Klient ponosi bezpośredni koszt zwrotu, jeśli został o tym poinformowany przed umową. Odpowiada za zmniejszenie wartości wynikające z korzystania wykraczającego poza konieczne sprawdzenie charakteru, cech i funkcjonowania towaru, z zastrzeżeniem ustawy.",
      "5. Sprzedawca zwraca wszystkie otrzymane płatności, w tym koszt najtańszej zwykłej dostawy oferowanej w Sklepie, w ciągu 14 dni od otrzymania oświadczenia, tym samym sposobem płatności, chyba że Klient wyraźnie zgodzi się na inny bezkosztowy sposób. Może wstrzymać zwrot do otrzymania towaru lub dowodu odesłania, zależnie od tego, co nastąpi wcześniej, chyba że sam zaoferował odbiór.",
      "6. Zaleca się wcześniejsze uzgodnienie sposobu odesłania produktu. Samo odesłanie produktu indywidualnego nie przesądza o skuteczności odstąpienia ani zasadności reklamacji. Sprzedawca ustala z Klientem dalsze postępowanie, a w razie braku podstaw do zwrotu może wezwać do odbioru rzeczy. Koszty ponownej wysyłki lub przechowania mogą być dochodzone wyłącznie przy istnieniu podstawy prawnej. Brak odpowiedzi nie oznacza automatycznego porzucenia rzeczy. Nie ogranicza się skuteczności ustawowych oświadczeń ani reklamacji."
    ]
  },
  {
    "title": "§ 9. Sprzedaż B2B",
    "paragraphs": [
      "1. Niniejszy paragraf dotyczy wyłącznie przedsiębiorców niekorzystających z ochrony konsumenckiej określonej w § 10. Odpowiedzialność z tytułu rękojmi określa Kodeks cywilny, chyba że strony skutecznie uzgodnią inaczej.",
      "2. Sprzedawca może ograniczyć dostępne sposoby płatności przed zawarciem umowy, w tym wymagać przedpłaty. Ryzyko przypadkowej utraty lub uszkodzenia przechodzi na kupującego z chwilą wydania przewoźnikowi na zasadach Kodeksu cywilnego. Kupujący bada przesyłkę w sposób przyjęty dla takich przesyłek i podejmuje czynności niezbędne do ustalenia odpowiedzialności przewoźnika.",
      "3. Spory B2B rozpoznaje sąd właściwy dla miejsca prowadzenia działalności Sprzedawcy, o ile dopuszczają to przepisy."
    ]
  },
  {
    "title": "§ 10. Przedsiębiorcy na prawach konsumenta",
    "paragraphs": [
      "1. Osobie fizycznej zawierającej umowę związaną z działalnością gospodarczą, lecz niemającą dla niej charakteru zawodowego, przysługują uprawnienia przewidziane w art. 7aa ustawy o prawach konsumenta i art. 385(5) Kodeksu cywilnego. Charakter umowy ocenia się indywidualnie, w szczególności na podstawie przedmiotu działalności ujawnionego w CEIDG. Samo podanie NIP nie wyłącza ochrony."
    ]
  },
  {
    "title": "§ 11. Rodzaj i zakres usług elektronicznych",
    "paragraphs": [
      "1. Sklep umożliwia bezpłatne przeglądanie oferty, konfigurację, składanie zamówień i zapytań oraz korzystanie z formularzy. Jeżeli udostępniono newsletter lub system opinii, korzystanie z nich jest dobrowolne i bezpłatne.",
      "2. W przypadku publikowania opinii Sklep informuje, czy i w jaki sposób weryfikuje ich pochodzenie od osób, które nabyły lub używały produktu. Nie publikuje fałszywych opinii ani nie zleca ich publikacji."
    ]
  },
  {
    "title": "§ 12. Warunki świadczenia usług elektronicznych",
    "paragraphs": [
      "1. Wymagane są urządzenie z dostępem do Internetu, aktualna przeglądarka, działający e-mail oraz obsługa funkcji technicznych niezbędnych dla danej usługi. Zgoda na opcjonalne cookies nie jest warunkiem zakupu.",
      "2. Umowa dotycząca formularza lub konfiguratora trwa do wysłania formularza albo zakończenia korzystania. Newsletter, jeśli dostępny, jest świadczony na czas nieoznaczony po dobrowolnym zapisie.",
      "3. Użytkownik podaje prawdziwe dane, przestrzega prawa i praw osób trzecich; zakazane jest dostarczanie treści bezprawnych oraz zakłócanie działania Sklepu."
    ]
  },
  {
    "title": "§ 13. Reklamacje usług elektronicznych",
    "paragraphs": [
      "1. Zgłoszenia dotyczące działania Sklepu można kierować na kontakt@evapremium.pl. Zaleca się opis problemu, datę i dane umożliwiające odpowiedź. Usługodawca odpowiada w ciągu 14 dni na trwałym nośniku. Prawa ustawowe pozostają nienaruszone."
    ]
  },
  {
    "title": "§ 14. Rozwiązanie umów o usługi elektroniczne",
    "paragraphs": [
      "1. Użytkownik może zakończyć korzystanie z formularzy w każdej chwili, a z newslettera zrezygnować bezpłatnie ze skutkiem natychmiastowym przez link rezygnacji lub e-mail. Usługodawca może wypowiedzieć usługę ciągłą z ważnej przyczyny, w szczególności po bezskutecznym wezwaniu do zaprzestania istotnych naruszeń prawa lub Regulaminu, z zachowaniem 7-dniowego terminu, chyba że prawo wymaga innego postępowania. Strony mogą rozwiązać umowę za porozumieniem."
    ]
  },
  {
    "title": "§ 15. Własność intelektualna",
    "paragraphs": [
      "1. Treści Sklepu, fotografie, znaki i opisy podlegają ochronie w zakresie wynikającym z prawa. Prawa przysługują Sprzedawcy, producentowi lub innym uprawnionym. Korzystanie poza dozwolonym użytkiem wymaga odpowiedniej podstawy prawnej lub zgody uprawnionego. Nazwy pojazdów służą identyfikacji kompatybilności."
    ]
  },
  {
    "title": "§ 16. Bezpieczeństwo, montaż i użytkowanie (GPSR)",
    "paragraphs": [
      "1. Przed montażem usunąć dotychczasowe dywaniki. Nie układać dywaników jeden na drugim. Umieścić każdy element po właściwej stronie, zgodnie z kształtem podłogi, i zamocować zgodnie z instrukcją producenta. Przed jazdą sprawdzić stabilność oraz pełny, swobodny ruch wszystkich pedałów. Nie używać dywanika, który przesuwa się, zawija lub ogranicza pracę pedałów.",
      "2. Regularnie kontrolować mocowania i stan produktu, szczególnie po czyszczeniu. W razie niedopasowania, uszkodzenia lub ryzyka zakłócenia prowadzenia pojazdu zaprzestać używania i skontaktować się ze Sprzedawcą. Nie modyfikować samodzielnie mocowań ani kształtu dywanika kierowcy.",
      "3. Unikać ostrych przedmiotów, agresywnych narzędzi i bezpośrednich źródeł ciepła. Przy myjce ciśnieniowej zachować co najmniej 20 cm odległości; stosować szczotki o średniej twardości. Temperatura powyżej 80°C może powodować odkształcenia. Nie przycinać ani nie dziurawić produktu. Uszkodzenia spowodowane niewłaściwym użytkowaniem ocenia się z uwzględnieniem związku przyczynowego; nie wyłącza to ustawowej odpowiedzialności za inne niezgodności.",
      "4. Dane producenta podano w § 1. Identyfikacja produktu, dane producenta oraz wymagane ostrzeżenia są udostępniane również w ofercie produktu i na produkcie, opakowaniu lub dokumentacji zgodnie z GPSR. Zgłoszenia zagrożeń: kontakt@evapremium.pl. Sprzedawca współpracuje z producentem i organami nadzoru, podejmuje wymagane działania korygujące oraz informuje klientów o zagrożeniach i wycofaniu produktu, gdy jest to wymagane."
    ]
  },
  {
    "title": "§ 17. Postanowienia końcowe",
    "paragraphs": [
      "1. Obowiązuje prawo polskie, bez pozbawiania konsumenta bezwzględnie obowiązującej ochrony wynikającej z właściwego prawa jego miejsca zwykłego pobytu. Spory konsumenckie rozpoznaje sąd właściwy według przepisów prawa.",
      "2. Konsument może skorzystać z pomocy rzecznika konsumentów, Inspekcji Handlowej, mediacji lub stałego sądu polubownego. Informacje: https://polubowne.uokik.gov.pl. Po nieuwzględnieniu reklamacji Sprzedawca przekazuje wymagane prawem oświadczenie dotyczące udziału w postępowaniu ADR.",
      "3. Zmiany Regulaminu nie naruszają praw nabytych i nie zmieniają zawartych wcześniej umów sprzedaży. W przypadku usług ciągłych zmiany z ważnych przyczyn prawnych lub technicznych są komunikowane z odpowiednim wyprzedzeniem i możliwością zakończenia usługi. Regulamin obowiązuje od dnia wskazanego przy publikacji."
    ]
  },
  {
    "title": "Załącznik 1. Wzór odstąpienia od umowy",
    "paragraphs": [
      "Formularz należy wypełnić tylko w przypadku korzystania z prawa odstąpienia.",
      "Adresat: EVAPREMIUM Klaudia Kłosińska, ul. Tadeusza Kościuszki 34/1, 81-198 Pogórze, kontakt@evapremium.pl.",
      "Niniejszym informuję o odstąpieniu od umowy sprzedaży następujących towarów: ........................................................",
      "Data zawarcia umowy / odbioru: ........................................................",
      "Imię i nazwisko: ........................................................",
      "Adres: ........................................................",
      "Data: ........................................................",
      "Podpis (tylko w przypadku formularza papierowego): ........................................................"
    ]
  },
  {
    "title": "Załącznik 2. Pomocniczy formularz reklamacji",
    "paragraphs": [
      "Numer zamówienia / dowód zakupu (opcjonalnie): ........................................................",
      "Produkt i dane pojazdu: ........................................................",
      "Opis niezgodności i data ujawnienia: ........................................................",
      "Żądanie: ........................................................",
      "Dane kontaktowe: ........................................................",
      "Zdjęcia lub inne materiały (jeśli dostępne): ........................................................",
      "Zgłoszenie można złożyć również bez formularza."
    ]
  }
]
