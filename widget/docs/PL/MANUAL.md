# EdgeTX Switcher — Instrukcja użytkownika

Wersja 0.7.5

> Ta instrukcja została przetłumaczona z pomocą AI i nie była sprawdzona przez native speakera. W razie wątpliwości wiążące są instrukcje po [angielsku](../EN/MANUAL.md) i [francusku](../FR/MANUAL.md). Nazwy menu EdgeTX pozostają po angielsku; w rozdziale o instalacji są w języku aparatury, z angielskimi w nawiasach.

![Sześć przycisków aparatury i ich strona na ekranie](../img/radio.png)

**EdgeTX Switcher daje wiele żyć sześciu podświetlanym przyciskom SW1–SW6 aparatury.** Każda strona ekranu przydziela im nowy zestaw funkcji: tryby lotu, ogranicznik gazu, diody LED drona, sygnały… Diody przycisków przyjmują kolory wyświetlanej strony, a tabela u dołu ekranu pokazuje na pierwszy rzut oka stan modelu.

**Spis treści**

1. [W skrócie](#w-skrócie)
2. [Instalacja na aparaturze](#instalacja-na-aparaturze)
3. [Ekran](#ekran)
4. [Przyciski](#przyciski)
5. [Zmiana stron](#zmiana-stron)
6. [Menu Footer](#menu-footer)
7. [Blokada w locie](#blokada-w-locie)
8. [Potwierdzenie przez telemetrię](#potwierdzenie-przez-telemetrię)
9. [Tryb dotykowy](#tryb-dotykowy)
10. [Aparatury z przełącznikiem 6-pozycyjnym](#aparatury-z-przełącznikiem-6-pozycyjnym)
11. [Konfiguracja](#konfiguracja)
12. [Opis pliku ustawień](#opis-pliku-ustawień)
13. [Komunikaty i rozwiązywanie problemów](#komunikaty-i-rozwiązywanie-problemów)
14. [Bezpieczeństwo](#bezpieczeństwo)
15. [Zgodne aparatury](#zgodne-aparatury)
16. [Słowniczek](#słowniczek)
17. [Zgłaszanie problemu](#zgłaszanie-problemu)
18. [Historia wersji](#historia-wersji)
19. [Załącznik: instalacja ręczna](#załącznik-instalacja-ręczna)

## W skrócie

| | |
| --- | --- |
| 📄 **Do 15 stron** | Każda strona nadaje sześciu przyciskom SW1–SW6 nową rolę. |
| 💡 **Diody, które mówią** | Każdy przycisk świeci kolorem swojej funkcji, strona po stronie. |
| 🔊 **Komunikaty głosowe** | Aparatura zapowiada wybrane ustawienie i numer strony. |
| 📊 **Tabela stanu** | Dół ekranu pokazuje prostymi słowami stan ważnych kanałów: uzbrojony, tryb lotu, moc wideo… |
| ⬅️➡️ **Menu Footer** | Dodatkowy rząd przycisków, zawsze ten sam, wywoływany przytrzymaniem przełącznika. Służy między innymi do zmiany stron. |
| 🔒 **Blokada w locie** | Gdy dron jest uzbrojony, przyciski i ekran dotykowy mogą być zablokowane. |
| 👆 **Tryb dotykowy** | Opcjonalnie przycisków można też dotykać na ekranie; górny pasek i trymy są rysowane od nowa. |
| 🎛️ **Przełącznik 6-pozycyjny** | W TX16S MK II, T16 i T18 jego sześć pozycji zastępuje SW1–SW6. |
| ✏️ **Edytor wizualny** | Wszystko ustawia się na komputerze lub telefonie, widząc ekran aparatury. Edytor potrafi też zainstalować skrypt i uzupełnić model EdgeTX na karcie SD. |

EdgeTX Switcher to wolne oprogramowanie o otwartym kodzie. Działa na aparaturach z kolorowym ekranem i EdgeTX 2.12 lub nowszym, które mają przyciski funkcyjne SW1–SW6 albo przełącznik 6-pozycyjny. Powstał na RadioMaster TX15 i TX15 MAX.

> **Czego nie robi.** EdgeTX Switcher nie steruje dronem bezpośrednio: steruje przełącznikami logicznymi i zmiennymi globalnymi modelu. Model używa ich potem w swoich miksach, trybach lotu lub funkcjach specjalnych.

## Instalacja na aparaturze

Edytor sam wykonuje całą instalację: w aparaturze nie trzeba nic ustawiać. Instalację wykonuje się raz dla każdego modelu.

> ⚠️ **Zanim zaczniesz**: zrób kopię zapasową modelu, zdejmuj śmigła przy każdym teście i sprawdź, czy aparatura ma EdgeTX 2.12 lub nowszy.

1. Otwórz **https://edgetx-switcher.github.io/** w Chrome lub Edge, na komputerze albo telefonie z Androidem, i [zainstaluj edytor](EDITOR.md#instalacja-edytora).
2. Podłącz aparaturę przez USB (tryb **USB Storage (SD)**), dotknij **Nowy projekt** i wybierz aparaturę: edytor skopiuje jej pliki na Twoje urządzenie.
3. Otwórz swój projekt w EdgeTX Switcher Config, przygotuj przyciski, a potem wybierz **Zapisz · Eksportuj > Zapisz**.
4. Za pierwszym razem wybierz, gdzie umieścić EdgeTX Switcher **w aparaturze** (zob. obraz), i potwierdź.
5. Podłącz aparaturę przez USB (tryb **USB Storage (SD)**), potem **Zapisz · Eksportuj > Eksportuj kopię do…** i wybierz aparaturę. Edytor najpierw odczytuje jej ustawienia: jeśli coś uniemożliwia instalację, mówi, co zmienić, i niczego nie zapisuje.
6. Na końcu kopiowania edytor mówi, na którym ekranie aparatury są Twoje przyciski. Wysuń aparaturę, odłącz ją, przesuń palcem do tego ekranu i przejdź do [Sprawdzenia](#-sprawdź).

Edytor kopiuje pliki, ustawia przyciski SW1–SW6 i przełączniki logiczne, uruchamia silnik, dodaje ekran przycisków i wskaźniki oraz zwalnia używane trymy.

![Część „W aparaturze” okna: ekran przycisków i górny pasek](img/install_editor.png)

- **Ekran przycisków**: dotknij wybranego numeru. Jest dodawany po Twoich ekranach, chyba że wybierzesz inny. Twoje ekrany zachowują zawartość; następne przesuwają się o jeden numer.
- **Górny pasek**: wskaźnik strony i wskaźnik AUDIO ON / OFF zajmują po jednym miejscu. Gdy miejsca brakuje, okno mówi, ile potrzeba i ile jest wolnych: dotknij elementu na pasku, aby go usunąć, albo odznacz wskaźnik.

Nie chcesz używać edytora? Zobacz [Załącznik: instalacja ręczna](#załącznik-instalacja-ręczna).

### ✅ Sprawdź

1. Uruchom aparaturę ponownie: pojawia się tabela, a górny pasek pokazuje „1/5” przy dostarczonym przykładzie.
2. Przytrzymaj SF i naciśnij SW6: strona się zmienia, razem z tekstami i diodami.
3. Naciśnij każdy przycisk: zmienia się jego pole i dioda, a wyjścia reagują.
4. Wyłącz i włącz aparaturę: przyciski wracają do swojego stanu.

### Gdy zamiast przycisków pojawia się komunikat

Nic nie jest zepsute: komunikat mówi, co jeszcze trzeba zrobić. Pojawia się, gdy przy instalacji ręcznej brakuje kroku, gdy później zmieniono ustawienie w aparaturze albo gdy kopiowanie zostało przerwane. Z edytorem: wyeksportuj ponownie do aparatury, a edytor uzupełni to, czego brakuje. Bez edytora: skorzystaj z tej tabeli.

![Dwa komunikaty: ekran do ustawienia i nieuruchomiony silnik](img/install_check.png)

| Widzisz | Dlaczego | Zrób |
| --- | --- | --- |
| „Ten ekran trzeba ustawić” | Nadal widać tryb lotu, suwaki lub trymy albo układ ma kilka ramek. | Krok ⑤, punkty **5** i **6**. |
| „EdgeTX Switcher nie jest uruchomiony”, „-/-” lub „AUDIO -” na pasku | Brakuje funkcji specjalnej albo jest wyłączona. Przed krokiem ④ to normalne. | Krok ④. Jeśli jest już zrobiony, uruchom aparaturę ponownie. |
| „EdgeTX Switcher jest zatrzymany” i „Brak pliku” | Model nie ma jeszcze pliku albo plik nie ma nazwy modelu. | Krok ①. |
| „EdgeTX Switcher jest zatrzymany” i numer wiersza, „ERR” na pasku | Jeden wiersz pliku jest błędny. | Popraw ten wiersz albo otwórz plik w edytorze: pokaże go. |
| Ostrzeżenie z SW1–SW6 przy uruchamianiu | Aparatura nadal sprawdza położenie przycisków. | Krok ②, **Pre-start Checks**. |
| Żadnego przycisku | Jesteś na innym ekranie. | Przesuń palcem do ekranu przycisków (albo klawisz PAGE). |

## Ekran

EdgeTX Switcher zajmuje cały ekran aparatury. U góry przyciski strony, u dołu tabela stanu.

![Ekran EdgeTX Switcher z ponumerowanymi elementami](../img/screen.png)

| | Element | Co pokazuje |
| --- | --- | --- |
| ① | **Wskaźnik strony** | Wyświetlaną stronę i liczbę stron: „3/5”. Pozostaje widoczny na górnym pasku, na każdym ekranie aparatury. |
| ② | **Wskaźnik grupy** | Numer aktywnego przycisku grupy na tle w jego kolorze. |
| ③ | **Aktywny przycisk** | Jego pole ma ramkę lub wypełnienie w jego kolorze. |
| ④ | **Grupa w dwóch rzędach** | Kropkowana krawędź oznacza, że grupa ciągnie się w następnym rzędzie. |
| ⑤ | **Pojedynczy przycisk** | Pole zaokrąglone z obu stron, oddzielone od sąsiadów. |
| ⑥ | **Tabela stanu** | Stan ważnych kanałów, taki sam na każdej stronie. Kolorowa ramka lub tło wskazuje stan, na który trzeba uważać. Opcjonalnie ptaszek lub krzyżyk mówi, czy dron [potwierdza ten stan](#potwierdzenie-przez-telemetrię). |

Na aparaturze sześć przycisków ma numery od 1 do 6: to przyciski SW1–SW6 w EdgeTX.

Na ekranie przyciski leżą w dwóch rzędach: SW1–SW3 u góry, SW4–SW6 poniżej. Każda strona może wybrać inny układ, nawet sześć przycisków w jednym rzędzie.

**Odczytywanie kształtu pól.** Przyciski grupy są połączone: grupa zaczyna się zaokrągloną krawędzią, jej przyciski dzielą linie kropkowane, a kończy się znów zaokrągloną krawędzią. Pojedynczy przycisk jest zaokrąglony z obu stron.

## Przyciski

### Trzy sposoby reakcji

Każdy przycisk należy do grupy albo jest pojedynczy. Od tego zależy skutek naciśnięcia.

| Rodzaj | Naciśnięcie | Kolejne naciśnięcie aktywnego przycisku |
| --- | --- | --- |
| 🔘 **Grupa RADIO** | Przycisk się włącza, poprzedni się wyłącza. Jeden przycisk jest zawsze włączony. | Nic się nie zmienia, komunikat jest powtarzany. |
| 🔲 **Grupa EXCLUSIVE** | Przycisk się włącza, poprzedni się wyłącza. | Przycisk się wyłącza: żaden przycisk grupy nie jest już włączony. |
| ⏻ **Pojedynczy przycisk** | Przycisk się włącza. | Przycisk się wyłącza. |

Grupa RADIO pasuje do ustawienia o kilku pozycjach, na przykład ogranicznika gazu 20, 60 lub 100 %. Pojedynczy przycisk pasuje do funkcji włącz/wyłącz, na przykład sygnałów drona.

![Trzy sposoby podziału sześciu przycisków na grupy](../EN/img/groups.png)

Grupa łączy od 2 do 6 kolejnych przycisków. Wyjścia i diody reagują natychmiast. Dwa przyciski naciśnięte razem są uwzględniane oba.

### Diody LED

Diody zawsze pokazują wyświetlaną stronę.

| Przycisk jest… | Jego dioda |
| --- | --- |
| włączony | przyjmuje jego kolor „ON” |
| wyłączony | przyjmuje jego kolor „OFF” lub kolor spoczynkowy aparatury |
| nieużywany na tej stronie | pozostaje ciemna |

### Komunikaty głosowe

Po każdym naciśnięciu aparatura po krótkiej chwili zapowiada wybrane ustawienie. Jeśli szybko przechodzisz między przyciskami grupy, zapowiadany jest tylko ostatni. Przełącznik aparatury może wyciszyć wszystkie komunikaty.

### Zmiana strony niczego nie zmienia

Każda strona zachowuje swoje ustawienia, niezależnie od tego, czy jest wyświetlana. Jeśli ogranicznik gazu na stronie 1 ma 60 %, przejście na stronę 4 i zmiana głośności pozostawia go na 60 %.

### Po włączeniu

Przyciski wracają do stanu sprzed wyłączenia. Wyświetla się strona 1. Przycisk bez pamięci zaczyna od swojego stanu początkowego.

## Zmiana stron

Najprościej użyć strzałek menu Footer:

1. **Przytrzymaj przełącznik SF**. Menu Footer pojawi się u dołu ekranu.
2. **Naciśnij SW6** ➡️, aby przejść do następnej strony, lub **SW1** ⬅️, aby wrócić do poprzedniej.
3. **Puść SF.** Przyciski znów sterują wyświetlaną stroną.

Strony tworzą pętlę: po ostatniej jest pierwsza. Wskaźnik strony nadąża, diody od razu przyjmują kolory nowej strony, a aparatura zapowiada jej numer.

> 💡 **Strony mogą zmieniać także inne elementy**, zamiast strzałek lub obok nich: trym, przełącznik chwilowy lub przełącznik logiczny, do sześciu w każdą stronę. Wybiera się je parametrami `PAGE_PREV` i `PAGE_NEXT` (zob. opis pliku). Strony można zmieniać z każdego ekranu aparatury. Żaden trym nie jest używany bez wybrania: trym wybrany tutaj nie trymuje już swojego drążka. W samolocie, szybowcu lub śmigłowcu pozostań przy strzałkach menu Footer.

## Menu Footer

Menu Footer to dodatkowy rząd przycisków, taki sam na każdej stronie. Działa jak klawisz Shift klawiatury: jest na ekranie, **dopóki trzymasz jego przełącznik**, i znika zaraz po puszczeniu.

![Menu Footer u dołu ekranu](../EN/img/footer.png)

Gdy jest wyświetlone:

- zajmuje miejsce tabeli stanu u dołu ekranu;
- przyciski strony pozostają widoczne u góry, bez zmian;
- SW1–SW6 sterują przyciskami menu, a ich diody przyjmują jego kolory.

### Dostarczone menu

| Przycisk | Piktogram | Rola |
| --- | --- | --- |
| SW1 | ⬅️ | Poprzednia strona. |
| SW4 | ⚙️ | Wolny, na własne ustawienia. |
| SW5 | 🔒 | Kłódka blokady w locie. |
| SW6 | ➡️ | Następna strona. |

W dostarczonym pliku menu pojawia się przy przytrzymanym przełączniku **SF** albo przy pionowych trymach T2 i T3 wychylonych w dowolną stronę. Możesz wybrać inne elementy, do sześciu: po puszczeniu muszą same wracać do spoczynku (przełącznik chwilowy, trym lub przełącznik logiczny).

### Dwa rodzaje przycisków

- **Przycisk MOMENTARY**: każde naciśnięcie daje krótki impuls, po czym przycisk sam się zwalnia. W spoczynku jego pole jest kropkowane. Strzałki to przyciski MOMENTARY.
- **Pojedynczy przycisk**: każde naciśnięcie włącza go lub wyłącza, a jego stan pozostaje po zniknięciu menu. Kłódka jest pojedynczym przyciskiem.

### Alarmy pozostają widoczne

Migające pole stanu, na przykład „ARMED”, pozostaje widoczne nad menu Footer, na swoim zwykłym miejscu. Żadne ostrzeżenie nie umknie.

## Blokada w locie

W locie przypadkowe naciśnięcie przycisku może zmienić ustawienie. Blokada temu zapobiega.

![Aparatura zablokowana podczas lotu](../EN/img/lock.png)

### Jak to działa

Aparatura blokuje się, gdy **dron jest uzbrojony** i **kłódka jest zamknięta** 🔒. Kłódka zamyka się przy każdym włączeniu.

Podczas blokady:

- SW1–SW6 nie działają ani na stronach, ani w menu Footer;
- ekran dotykowy jest wyłączony; w trybie dotykowym widżet pozostaje na pełnym ekranie, ale nie reaguje na dotyk ani klawisze;
- na środku ekranu widnieje czerwony napis **ZABLOKOWANE**;
- trymy wybrane w `PAGE_PREV`, `PAGE_NEXT` i dla menu Footer nie mają już działania; pozostałe trymy, służące do latania, należą do EdgeTX;
- pozostałe elementy z `PAGE_PREV` i `PAGE_NEXT` (przełącznik chwilowy, przełącznik logiczny) nadal zmieniają strony, a przełącznik menu Footer nadal je wyświetla.

**Rozbrojenie zawsze wszystko odblokowuje.** Kłódka pozostaje zamknięta: zablokuje znowu przy następnym uzbrojeniu.

### Lot bez blokady

Przed uzbrojeniem przytrzymaj SF i naciśnij **SW5**: kłódka się otworzy 🔓. W locie nie da się jej otworzyć, bo przyciski są zablokowane.

> ℹ️ EdgeTX Switcher nie może zablokować klawiszy SYS, MDL, TELE, PAGE i RTN ani pokrętła. EdgeTX ma własną blokadę: w **Radio Setup** włącz **Key lock (SYS+MDL hold)**, a potem przytrzymaj razem SYS i MDL, aby zablokować lub odblokować.

## Potwierdzenie przez telemetrię

Tabela stanu pokazuje, czego aparatura **żąda**. Z telemetrią może też pokazać, czy dron to **zrobił**: kontroler lotu może na przykład odmówić uzbrojenia, choć przełącznik aparatury jest we właściwej pozycji.

![Dwie tabele stanu: uzbrojenie potwierdzone i niepotwierdzone](../EN/img/telemetry.png)

| Znak | Znaczenie | Dźwięk |
| --- | --- | --- |
| Zielony ptaszek | Dron potwierdza żądany stan. | Brak. |
| Czerwony krzyżyk | Dron nie potwierdził go w wyznaczonym czasie (domyślnie 3 sekundy). | Jeden komunikat, jeden raz: „Telemetry failure” po angielsku albo własny. |
| Brak znaku | Nic nie jest sprawdzane: oczekiwanie na odpowiedź, dron wyłączony lub stan, o którym dron nic nie mówi. | Brak. |

Można też sprawdzać kanał bez pola w tabeli stanu: komunikat jest wtedy jedynym znakiem.

### Co dron może potwierdzić

Odpowiedź pochodzi z **czujnika telemetrii** modelu. Czujnik `FM` (tryb lotu), wysyłany przez Betaflight i INAV przez odbiornik ELRS lub Crossfire, wystarcza do najważniejszych rzeczy:

| Stan | Potwierdzany przez `FM` |
| --- | --- |
| Uzbrojenie | Tak. |
| Tryby lotu Angle, Horizon i Acro | Tak. |
| Airmode | Tylko w Acro: w Angle i Horizon dron nic o nim nie mówi. |
| Tryb żółwia, brzęczyk, moc, tryb PIT | Nie z Betaflight. |

### Co jest potrzebne

1. **W dronie**: włączona telemetria. W Betaflight to funkcja **Telemetry** na karcie Configuration.
2. **W aparaturze**: czujnik `FM` w **Model > Telemetry**. Edytor dodaje go do modelu; bez edytora uruchom wyszukiwanie czujników przy włączonym dronie.
3. **Z ELRS**: wystarczająca wartość **Telem Ratio**, na przykład 1:8 lub 1:16. Im niższa, tym później przychodzi odpowiedź: odpowiednio wydłuż czas oczekiwania. Ustawienie **Race** zatrzymuje telemetrię po uzbrojeniu: uzbrojenia nigdy nie dałoby się potwierdzić.
4. **W pliku**: sekcja [`[TELEMETRY]`](#telemetry-potwierdzenie-przez-telemetrię), zapisana przez edytor lub ręcznie.

Po nawiązaniu łączności czujnik ma co najmniej 10 sekund na podanie pierwszej wartości: włączenie drona nie wywołuje komunikatu. Utrata łączności usuwa znaki bez komunikatu: EdgeTX już ją zgłasza. Komunikaty o braku potwierdzenia podlegają przełącznikowi `MUTE`.

> ⚠️ Zielony ptaszek oznacza, że kontroler lotu zgłasza ten stan. Nie zastępuje sprawdzenia przed lotem.

## Tryb dotykowy

Opcjonalnie przycisków strony można też dotykać na ekranie. Tryb dotykowy ustawia się dla każdego modelu przez `TOUCH = ON`. Wymaga aparatury z ekranem dotykowym: TX15, TX16S, T18…

![Tryb dotykowy: zwykły ekran, a potem włączony dotyk](../EN/img/touch_normal.png)

### Jak to działa

EdgeTX przekazuje dotknięcia widżetowi tylko wtedy, gdy wypełnia on ekran w trybie pełnoekranowym. Dlatego EdgeTX Switcher używa układu **App mode** z EdgeTX: widżet jest sam w widoku i sam rysuje górny pasek oraz, jeśli chcesz, trymy.

- **Bez żadnego gestu** ekran wygląda jak zwykle, a przyciski SW1–SW6 działają normalnie. Przy pierwszym wyświetleniu komunikat przypomina, że długie naciśnięcie włącza dotyk.
- **Długie naciśnięcie ekranu (około 1 sekundy)** włącza dotyk. W polu numeru strony pojawia się żółty zagięty róg.
- **Przytrzymanie RTN** wyłącza dotyk. SYS, MDL i TELE też go wyłączają: aparatura reaguje od następnego naciśnięcia.

![Dotyk włączony: żółty zagięty róg, dotknięte pole w ramce](../EN/img/touch_active.png)

| Gest lub klawisz | Skutek |
| --- | --- |
| Dotknięcie pola | Naciśnięcie tego przycisku. Pole dostaje ramkę przy dotknięciu; działanie następuje przy puszczeniu, z krótką wibracją. |
| Przesunięcie palca w lewo / w prawo | Następna strona / poprzednia strona. |
| PAGE >, PAGE <, pokrętło | Następna lub poprzednia strona. |
| SYS, MDL, TELE, przytrzymanie RTN | Wychodzi z trybu dotykowego. |

Gest trzeba powtórzyć po każdej zmianie widoku i każdym uruchomieniu: EdgeTX nie zapamiętuje trybu pełnoekranowego.

**Podczas blokady w locie** widżet pozostaje na pełnym ekranie, ale na nic nie reaguje: ani na dotyk, ani na klawisze. Żółty róg znika.

### Górny pasek

EdgeTX Switcher rysuje górny pasek w tych samych miejscach i rozmiarach co EdgeTX. Mały przycisk EdgeTX w lewym górnym rogu pozostaje widoczny. Strefy wybiera się w sekcji `[TOPBAR]` albo w edytorze, który może przejąć prawdziwy górny pasek modelu.

| Strefa | Co pokazuje |
| --- | --- |
| `PAGE` | Numer strony i zagięty róg, gdy dotyk jest włączony. |
| `TIME` | Godzinę i datę aparatury. |
| `RADIO` | Słupki zasięgu i akumulator aparatury. |
| `VALUE` | Wartość EdgeTX: napięcie, telemetrię (RSSI, LQ, RxBt…), kanał. |
| `TIMER` | Stoper modelu, od 1 do 3. |
| `TEXT` | Stały tekst w wybranym kolorze. |
| `SWITCH` | Stan przełącznika: tekst i kolor dla ON, tekst i kolor dla OFF. |

Szerokość strefy liczy się w jednostkach górnego paska EdgeTX: pasek ma ich 6 na ekranie o szerokości 480 px, 5 na 320 px i 7 na 800 px.

### Trymy

Z `TRIMS = ON` cztery trymy są rysowane na swoich zwykłych miejscach, według wartości modelu. Zawartość jest wtedy trochę mniejsza.

### Instalacja trybu dotykowego

Zamiast kroku ⑤ instalacji:

1. Dotknij logo EdgeTX, potem **UI Setup**, karty **+** i **Add Screen**.
2. **Układ** (Layout): wybierz **App mode**.
3. Umieść widżet **SwPage** w jedynej strefie. Widżety SwPgNum i SwAudio nie są potrzebne: zastępują je strefy `PAGE` i `SWITCH`.
4. W pliku ustaw `TOUCH = ON`, oraz `TRIMS = ON`, aby widzieć trymy, a potem uruchom aparaturę ponownie.

## Aparatury z przełącznikiem 6-pozycyjnym

> ⚠️ **Eksperymentalne**: tego trybu nie wypróbowano jeszcze na prawdziwej aparaturze. Przed lotem wykonaj pełny test na ziemi, bez śmigieł, i zgłoś, co nie działa.

RadioMaster TX16S MK II i MK I oraz Jumper T16 i T18 nie mają przycisków SW1–SW6, tylko przełącznik 6-pozycyjny: sześć podświetlanych klawiszy, z których naraz wciśnięty jest jeden. Z `SIXPOS = 6POS` jego sześć pozycji staje się przyciskami.

- **Przejście na nową pozycję to naciśnięcie tego przycisku.** Pozycja przy włączeniu nie jest naciśnięciem: każda strona zachowuje zapamiętany stan.
- **Tylko jedna grupa RADIO na stronę**, obejmująca wszystkie jej przyciski: naraz świeci jedna pozycja. Bez pojedynczych przycisków, grup EXCLUSIVE, menu Footer i kłódki.
- **Diodami steruje aparatura**: pokazują pozycję przełącznika, a nie kolory stron.
- **Strony zmienia się** elementami wybranymi w `PAGE_PREV` i `PAGE_NEXT`: przełącznikiem chwilowym (SH w TX16S) lub trymami.

**Po zmianie strony** przełącznik stoi już w jakiejś pozycji. Aby wybrać przycisk tej pozycji, przejdź najpierw przez inną albo użyj jednej z tych pomocy:

- **żółty znacznik** w rogu pola pokazuje pozycję przełącznika, gdy nie jest to aktywny przycisk;
- przełącznik **`SIXPOS_APPLY`**, na przykład `SH_` (chwilowy w TX16S), stosuje bieżącą pozycję do strony;
- w **trybie dotykowym** dotknięcie pola wybiera przycisk bezpośrednio.

> ⚠️ Przed lotem wypróbuj każdą pozycję, strona po stronie, ze zdjętymi śmigłami.

## Konfiguracja

Wszystkie ustawienia modelu mieszczą się w jednym pliku tekstowym, `/SCRIPTS/SWPAGE/<model name>.txt`. Można go edytować na dwa sposoby:

| | |
| --- | --- |
| ✏️ **Edytor EdgeTX Switcher Config** | Sposób zalecany. Podczas ustawiania widzisz ekran aparatury, a plik jest sprawdzany dokładnie tak jak na aparaturze. Działa na komputerach i telefonach. Potrafi też zainstalować skrypt, uzupełnić model EdgeTX i skopiować wszystko na aparaturę. Ma własną instrukcję: [EdgeTX Switcher Config — Instrukcja edytora](EDITOR.md). |
| 📝 **Edytor tekstu** | Plik jest zwykłym tekstem. Następna część opisuje każdy wiersz. |

Po każdej zmianie skopiuj plik na kartę SD (może to zrobić edytor) i **uruchom aparaturę ponownie**: plik jest czytany przy włączeniu.

Zawsze przechowuj kopię pliku poza aparaturą.

## Opis pliku ustawień

Ta część opisuje każdy wiersz pliku. Z edytorem nie trzeba jej czytać: służy jako dokumentacja.

### Zasady zapisu

- Jedna instrukcja w wierszu: `PARAMETER = value`.
- Wszystko po znaku `#` jest komentarzem.
- Plik dzieli się na sekcje, każda z tytułem w nawiasach kwadratowych.
- Słowa kluczowe pisze się po angielsku, wielkimi lub małymi literami. Ułamki mają kropkę: `0.3`.
- Zwykły tekst, zapisany jako UTF-8 lub ANSI.

| Sekcja | Liczba | Zawartość |
| --- | --- | --- |
| `[GENERAL]` | 1 | Ustawienia wspólne dla wszystkich stron. |
| `[PAGE]` | od 1 do 15 | Jedna sekcja na stronę, w kolejności wyświetlania. |
| `[STATUS]` | 0 lub 1 | Tabela stanu. |
| `[FOOTER_MENU]` | 0 lub 1 | Menu Footer. |
| `[TELEMETRY]` | 0 lub 1 | Co ma potwierdzać telemetria. |
| `[TOPBAR]` | 0 lub 1 | Górny pasek trybu dotykowego. |

Najmniejszy poprawny plik tworzy jedną stronę z grupą trzech przycisków:

```
[GENERAL]
LANGUAGE = EN

[PAGE]
NAME  = MODES
GROUP = SW1 SW2 SW3 : RADIO
SW1 = angle,   ANGLE,   L10, GREEN, -
SW2 = horizon, HORIZON, L11, AMBER, -
SW3 = acro,    ACRO,    L12, RED,   -
```

### [GENERAL]

| Parametr | Wartości | Domyślnie | Rola |
| --- | --- | --- | --- |
| `LANGUAGE` | `EN FR ES DE IT PT NL PL RU JA KO ZH AR ID` | `EN` | Język komunikatów i tekstów. |
| `PAGE_PREV` | od 1 do 6 przełączników lub `AUTO` | puste | Elementy pokazujące poprzednią stronę. `AUTO`: poziomy trym prawego drążka, w lewo. Puste: brak elementu (strony zmieniają strzałki menu Footer). |
| `PAGE_NEXT` | od 1 do 6 przełączników lub `AUTO` | puste | Elementy pokazujące następną stronę. `AUTO`: ten sam trym, w prawo. Puste: brak elementu. |
| `SOUND_DIR` | folder | folder języka | Folder plików dźwiękowych, na przykład `/SOUNDS/en/`. |
| `MUTE` | przełącznik | puste | Pozycja przełącznika, która wycisza komunikaty. |
| `ANNOUNCE_PAGE` | `YES`, `NO` | `YES` | Zapowiada numer strony. |
| `ANNOUNCE_DELAY` | od 0 do 5 s | 0.6 | Czas oczekiwania przed zapowiedzią przycisku. |
| `ANNOUNCE_PAGE_DELAY` | od 0 do 5 s | 0.3 | Czas oczekiwania przed zapowiedzią strony. |
| `POPUP_TIME` | od 0.5 do 10 s | 3 | Jak długo okna informacyjne są na ekranie (opcja `POPUP=`). |
| `STARTUP` | `MEMORY`, `DEFAULT` | `MEMORY` | Stan przycisków po włączeniu: zapamiętany lub domyślny. |
| `LED_OFF` | kolor | `RM_BLUE` | Dioda nieaktywnego przycisku bez koloru OFF. |
| `HIGHLIGHT` | `FILL`, `FRAME`, `NONE` | `FILL` | Aktywny przycisk: pole wypełnione, pole w ramce lub bez wyróżnienia. |
| `INDICATOR_STYLE` | `FILL`, `FRAME` | `FILL` | Wygląd wskaźników grup. |
| `GROUP_INDICATOR_MAIN` | `ON`, `OFF` | `ON` | Wskaźniki grup na stronach ustawionych na `MAIN`. |
| `SHADOW` | `YES`, `NO` | `YES` | Cień pod tekstami, aby dało się je czytać na obrazie w tle. |
| `EMPTY_TEXT` | 8 znaków | `EMPTY` po angielsku | Tekst nieużywanych przycisków. Puste: puste pole. |
| `LOCK_ARMED` | kanał, `>` lub `<`, próg w % | brak | Warunek „dron uzbrojony”, na przykład `CH5 > 50`. |
| `LOCK_TOUCH` | od `L1` do `L64` | brak | Przełącznik logiczny, który podczas blokady wyłącza ekran dotykowy. |
| `LOCK_TEXT` | 16 znaków, bez znaków diakrytycznych | `LOCKED` po angielsku | Tekst pokazywany podczas blokady. |
| `BUTTONS` | od `SW1` do `SW6`, `-` | wszystkie sześć po kolei | Kolejność przycisków, `-` w miejscu brakującego (aparatury z czterema przyciskami). |
| `PAGE_COUNTER_GV` | od 1 do 15 | brak | Firmware liczy zmiany stron w tej zmiennej globalnej (z dwiema funkcjami specjalnymi „Adjust”). |
| `TOUCH` | `ON`, `OFF` | `OFF` | Tryb dotykowy: widok w układzie App mode, górny pasek rysuje widżet. |
| `TRIMS` | `ON`, `OFF` | `OFF` | Tryb dotykowy: rysuje cztery trymy. |
| `SIXPOS` | źródło, na przykład `6POS` | brak | Aparatury z przełącznikiem 6-pozycyjnym: sześć pozycji to przyciski. |
| `SIXPOS_APPLY` | przełącznik | brak | Z `SIXPOS`: przełącznik, który stosuje bieżącą pozycję do strony. |

**Nazwy przełączników.** Pisz je tak, jak pokazuje je aparatura.

| Przełącznik | Zapis | Przykład |
| --- | --- | --- |
| Przełącznik fizyczny: góra, środek, dół | `^`, `-`, `_` | `SA^`, `SC-`, `SF_` |
| Wszystkie pozycje oprócz jednej | `!` na początku | `!SA_` |
| Trym według miejsca: T1 prawy poziomy, T2 prawy pionowy, T3 lewy pionowy, T4 lewy poziomy | T, numer, `-` lub `+` | `T3-`, `T2+` |
| Trym według drążka | drążek, `-` lub `+` | `Ail-`, `Ail+` |
| Przełącznik logiczny | `L` i jego numer | `L25` |

### [PAGE]

| Wiersz | Domyślnie | Rola |
| --- | --- | --- |
| `NAME = text` | puste | Nazwa strony, najwyżej 50 znaków. |
| `TITLE = YES` | `NO` | Pokazuje nazwę między przyciskami a tabelą stanu. |
| `MAX_COLUMNS = n` | 3 | Przyciski w rzędzie, od 1 do 6, najwyżej w dwóch rzędach. |
| `GROUP_INDICATOR = ON`, `OFF` lub `MAIN` | `MAIN` | Wskaźniki grup strony. |
| `SOUND = file` | brak | Dźwięk odtwarzany przy wyświetleniu strony zamiast jej numeru. |
| `GROUP = SW1 SW2 SW3 : RADIO` | brak | Tworzy grupę `RADIO` lub `EXCLUSIVE` z kolejnych przycisków. |
| `SWn = ...` | — | Opisuje przycisk n. Bez wiersza lub z `SWn = NONE` przycisk jest nieużywany. |

Gdy wskaźniki są widoczne, w każdym rzędzie przycisków może zaczynać się tylko jedna grupa. W przeciwnym razie we wskaźniku pojawia się czerwone **E**: zmień podział na grupy lub liczbę kolumn albo ustaw `GROUP_INDICATOR = OFF`.

### Wiersz przycisku

```
SWn = announcement, text, outputs, ON colour, OFF colour, options
```

| Pole | Zawartość | Gdy puste |
| --- | --- | --- |
| komunikat | Nazwa pliku dźwiękowego, bez `.wav`. | Wymagane. |
| tekst | Tekst pola, najwyżej 8 znaków, lub piktogram. | Nazwa komunikatu. |
| wyjścia | Czym steruje przycisk, oddzielone spacjami (najwyżej 16). | Brak wyjścia. |
| kolor ON | Kolor aktywnego przycisku. | `GREEN` |
| kolor OFF | Kolor nieaktywnego przycisku. | Dioda na `LED_OFF`, pole bez koloru. |
| opcje | Słowa kluczowe oddzielone przecinkami. | Brak. |

Kreska `-` oznacza „nic”.

| Wyjście | Działanie | Dla |
| --- | --- | --- |
| `L22` | Przełącznik logiczny 22 podąża za przyciskiem. | Dowolny przycisk. |
| `GV3=100` | Zmienna globalna 3 ma wartość 100, gdy przycisk jest włączony. | Grupa RADIO. |
| `GV3=100/0` | 100, gdy przycisk jest włączony, w przeciwnym razie 0. | Pojedynczy przycisk, grupa EXCLUSIVE. |
| `PAGE_PREV`, `PAGE_NEXT` | Zmienia stronę przy każdym naciśnięciu. | Przycisk MOMENTARY menu Footer. |

Wyjście należy tylko do jednego przycisku. Zmienną globalną mogą dzielić przyciski jednej grupy.

**Przyciski połączone.** Kilka przycisków poza grupami (na różnych stronach albo na stronie i w menu Footer) może mieć dokładnie te same wyjścia, na przykład `L30`. Mają wtedy jeden wspólny stan: naciśnięcie jednego działa na wszystkie, a ich pola i diody pokazują ten sam stan. Przyciski połączone są albo wszystkie MOMENTARY, albo żaden; przycisk z grupy nie może dzielić swoich wyjść.

| Opcja | Działanie |
| --- | --- |
| `DEFAULT` | Przycisk włączony, gdy nic nie zapamiętano. |
| `MUTE` | Bez komunikatu dla tego przycisku. |
| `SOUND_OFF=file` | Dźwięk odtwarzany przy wyłączeniu przycisku. |
| `TEXT_OFF=text` | Tekst nieaktywnego przycisku. Tylko dla pojedynczych przycisków. |
| `BLINK=ACTIVE`, `BLINK=INACTIVE` | Pole miga, gdy przycisk jest włączony lub wyłączony. Rytm można ustawić: `BLINK=ACTIVE 0.7/0.3`. |
| `LOCK` | Robi z przycisku kłódkę blokady w locie. Jedna na plik, pojedynczy przycisk, bez wyjścia. |
| `POPUP=text` | Przy każdym naciśnięciu okno informacyjne pokazuje ten tekst nad wszystkim przez `POPUP_TIME` sekund, z numerem wersji EdgeTX Switcher. Przycisk działa w tym samym czasie. Najwyżej 60 znaków, bez przecinka. Dla wszystkich przycisków, na stronach i w menu Footer. |

W dostarczonym pliku koło zębate menu Footer (SW4) ma okno informacyjne: naciśnięcie pokazuje też zainstalowaną wersję EdgeTX Switcher.

### [FOOTER_MENU]

```
[FOOTER_MENU]
SWITCH         = SF_, T3-, T3+, T2-, T2+
MAX_COLUMNS    = 6
MOMENTARY_TIME = 0.3
GROUP = SW1 : MOMENTARY
GROUP = SW6 : MOMENTARY
SW1 = prev, £P£ARROW_L_ON£P£, PAGE_PREV, YELLOW, GREEN, TEXT_OFF=£P£ARROW_L_OFF£P£, MUTE
SW6 = next, £P£ARROW_R_ON£P£, PAGE_NEXT, YELLOW, GREEN, TEXT_OFF=£P£ARROW_R_OFF£P£, MUTE
```

| Parametr | Domyślnie | Rola |
| --- | --- | --- |
| `SWITCH` | `SF_` | Od 1 do 6 elementów, które pokazują menu, dopóki są przytrzymane: przełącznik chwilowy, trym lub przełącznik logiczny. Ani przycisk SW1–SW6, ani element, który już zmienia strony. |
| `MAX_COLUMNS` | 3 | Przyciski w rzędzie. Menu nie może zasłaniać przycisków stron. |
| `MOMENTARY_TIME` | 0.3 | Długość impulsu przycisku MOMENTARY, od 0.1 do 5 s. |
| `GROUP = SWn : MOMENTARY` | — | Ustawia przycisk jako MOMENTARY. Bez tego wiersza jest pojedynczy. |

Menu Footer nie ma grup z kilkoma przyciskami.

### Piktogramy

Tekstem przycisku może być piktogram, wpisany sam w polu: `£P£NAME£P£` dla kształtu wypełnionego, `£P£NAME_OFF£P£` dla konturu.

![Dostępne piktogramy](../img/pictograms.png)

### [STATUS]: tabela stanu

Każde pole śledzi kanał i pokazuje tekst zależnie od jego wartości. Wybiera wiersz, którego wartość jest najbliższa wartości kanału.

```
[STATUS]
CELLS       = 6
MAX_COLUMNS = 3
S1 = CH5
S1 = 0,   disarm, DISARMED, NONE
S1 = 100, armed,  ARMED,    FRAME, RED, BLINK=YES
```

| Wiersz | Rola |
| --- | --- |
| `CELLS` | Liczba pól, od 1 do 12 (domyślnie 6). |
| `MAX_COLUMNS` | Pola w rzędzie (domyślnie 3). |
| `Sn = CHn` | Pole n śledzi kanał n (od CH1 do CH32). |
| `Sn = value, name, text, display, colour, BLINK=` | Jeden wiersz na wartość: wartość w % (od -150 do 150), nazwa, tekst do 8 znaków, `NONE`, `FRAME` lub `FILL`, kolor, miganie `BLINK=YES` lub `BLINK=0.7/0.3`. |

Bez żadnego wiersza `Sn` nie ma tabeli: przyciski zajmują całą wysokość.

### [TELEMETRY]: potwierdzenie przez telemetrię

Sekcja jest opcjonalna i wymaga EdgeTX Switcher 0.7.3 lub nowszego: starszy skrypt odrzuca plik, który ją zawiera. Opisuje do 12 kanałów; dla każdego czujnik i to, co ma on mówić przy każdej wartości kanału.

```
[TELEMETRY]
FAIL_DELAY = 3
CH5 = FM
CH5 = 0,    DISARMED
CH5 = 100,  ARMED
CH6 = FM, mode_fail, 5
CH6 = -100, IS ANGL STAB
CH6 = 0,    IS HOR
CH6 = 100,  IS ACRO AIR
```

| Wiersz | Rola |
| --- | --- |
| `FAIL_DELAY` | Wspólny czas do krzyżyka i komunikatu, od 0.5 do 20 sekund (domyślnie 3). |
| `FAIL_SOUND` | Wspólny komunikat o braku potwierdzenia, w `SOUND_DIR`. Bez tego wiersza: „Telemetry failure” po angielsku, dostarczony w `/SCRIPTS/SWPAGE/LANG/`. |
| `CHn = sensor, announcement, delay` | Sprawdzany kanał i nazwa czujnika, tak jak pokazuje ją aparatura. Komunikat i czas tego kanału są opcjonalne; `-` bierze ustawienie wspólne. |
| `CHn = value, check` | Jeden wiersz na wartość kanału, jak w tabeli stanu: wartość w %, a potem to, co ma powiedzieć czujnik. |

| Sprawdzenie | Potwierdzone, gdy |
| --- | --- |
| `ARMED`, `DISARMED` | dron jest uzbrojony, rozbrojony (czujnik `FM`). |
| `IS ANGL STAB` | tekst czujnika jest jednym z tych słów. |
| `NOT RTH` | tekst czujnika nie jest żadnym z tych słów. |
| `> 50`, `< 50` | liczba z czujnika jest większa, mniejsza. |
| `-` | Nigdy nie sprawdzane: bez znaku i bez komunikatu. |

Wpisz **każdą** wartość kanału, z `-` dla tych, które nie są sprawdzane: brakująca wartość zostałaby odczytana jako najbliższa. Znak pojawia się w każdym polu tabeli stanu, które śledzi kanał. Jeśli nie znaleziono pliku dźwiękowego, aparatura wydaje dwa sygnały.

### Kolory

| Nazwa | Kod | Nazwa | Kod |
| --- | --- | --- | --- |
| `RED` | FF0000 | `CYAN` | 00FFFF |
| `GREEN` | 00FF00 | `PURPLE` | 8000FF |
| `BLUE` | 0000FF | `MAGENTA` | FF00FF |
| `ORANGE` | FF8800 | `PINK` | FF4080 |
| `AMBER` | FFAA00 | `WHITE` | FFFFFF |
| `YELLOW` | FFFF00 | `BLACK`, `OFF` | 000000 (dioda wyłączona) |
| `RM_BLUE` | 105C98 | | |

Każdy inny kolor zapisuje się sześcioma cyframi szesnastkowymi, bez `#`: `FF8800`.

> 🎨 **Wskazówki dotyczące czytelności.** Czerwień i miganie zostaw dla stanów niebezpiecznych. Na każdej stronie używaj jednego koloru dla jednego znaczenia. Jeśli wszystko miga, nic się nie wyróżnia.

### [TOPBAR]: górny pasek trybu dotykowego

Jeden wiersz `ZONE = …` na strefę, od lewej do prawej, najwyżej 8 stref. Szerokość wynosi od 1 do 7 jednostek; suma nie przekracza szerokości paska (6 jednostek przy 480 px). Bez sekcji `[TOPBAR]` pasek pokazuje stan aparatury, stronę i godzinę.

| Strefa | Wiersz | Przykład |
| --- | --- | --- |
| `PAGE` | `ZONE = PAGE, width` | `ZONE = PAGE, 1` |
| `TIME` | `ZONE = TIME, width` | `ZONE = TIME, 1` |
| `RADIO` | `ZONE = RADIO, width` | `ZONE = RADIO, 1` |
| `VALUE` | `ZONE = VALUE, width, source, label` | `ZONE = VALUE, 1, tx-voltage, BAT` |
| `TIMER` | `ZONE = TIMER, width, number` | `ZONE = TIMER, 1, 1` |
| `TEXT` | `ZONE = TEXT, width, text, colour` | `ZONE = TEXT, 2, TINYWHOOP, WHITE` |
| `SWITCH` | `ZONE = SWITCH, width, switch, text ON, colour ON, text OFF, colour OFF` | `ZONE = SWITCH, 2, !SC-, AUDIO ON, 64D264, AUDIO OFF, FF6464` |

Etykieta `VALUE`, numer `TIMER` i kolor `TEXT` są opcjonalne. Teksty mają najwyżej 12 znaków. Kolor to nazwa lub wartość `RRGGBB`; `-` zostawia kolor domyślny.

### Języki

`LANGUAGE` wybiera język komunikatów: angielski, francuski, hiszpański, niemiecki, włoski, portugalski, niderlandzki, polski, rosyjski, japoński, koreański, chiński, arabski, indonezyjski. Rosyjski, japoński, koreański i chiński wymagają firmware EdgeTX w tym samym języku. EdgeTX nie ma czcionki arabskiej, więc przy `AR` komunikaty pozostają po angielsku. Słowa kluczowe i teksty przycisków nigdy nie są tłumaczone.

## Komunikaty i rozwiązywanie problemów

EdgeTX Switcher nigdy nie milczy: każdy problem daje komunikat.

### Gdzie czytać komunikaty

| Miejsce | Co tam jest |
| --- | --- |
| Ekran przycisków | Pełny komunikat: tytuł, a potem co zrobić. Błąd w pliku podaje numer wiersza. |
| Górny pasek | „-/-”: silnik nie działa. „ERR”: plik zawiera błąd. „AUDIO -”: jedno albo drugie. |
| Karta SD | `/SCRIPTS/SWPAGE/error.log` zawiera ostatni komunikat o błędzie. |

### Najczęstsze komunikaty

| Komunikat | Co zrobić |
| --- | --- |
| „EdgeTX Switcher nie jest uruchomiony” | Utwórz lub ponownie włącz funkcję specjalną **SkryptyLua > swpage** (krok ④), a potem uruchom aparaturę ponownie. |
| „Brak pliku” | Nadaj plikowi dokładną nazwę modelu, w `/SCRIPTS/SWPAGE/`. |
| „library missing or unreadable” (brak biblioteki lub nie da się jej odczytać) | Skopiuj ponownie `swlib.lua` na kartę SD. |
| „EdgeTX 2.12 or newer is required” (wymagany EdgeTX 2.12 lub nowszy) | Zaktualizuj aparaturę. |
| „Ten ekran trzeba ustawić” | W UI Setup, na karcie tego ekranu: Układ = Full screen, GórnPas włączony, Flight mode, Sliders i Trymy wyłączone (krok ⑤). W trybie dotykowym: układ App mode. |
| „Przyciski się zmieniły” | Uruchom aparaturę ponownie. |
| „plik nie jest zwykłym tekstem” | Zapisz plik jako UTF-8 lub ANSI. |
| „[TOPBAR]: najwyżej n jednostek na tym ekranie” | Zmniejsz szerokość lub liczbę stref `[TOPBAR]`. |
| „SIXPOS: … unknown on this radio” (nieznane na tej aparaturze) | Wpisz nazwę źródła przełącznika tak, jak pokazuje ją aparatura, albo usuń `SIXPOS` w aparaturze z przyciskami SW1–SW6. |
| Komunikat z numerem wiersza | Popraw wskazany wiersz. Edytor pokazuje te same komunikaty i wskazuje wiersz. |

### Objawy bez komunikatu

| Objaw | Prawdopodobna przyczyna i rozwiązanie |
| --- | --- |
| Strony się nie zmieniają. | Przełącznik w `PAGE_PREV` lub `PAGE_NEXT` jest źle zapisany: wpisz go tak, jak pokazuje go aparatura. |
| Zmiana strony przesuwa drążek. | Używany trym nadal trymuje: wyłącz go w trybach lotu. |
| Dioda co drugi raz ma zły kolor. | Pole „Allow Lua override” nie jest zaznaczone. |
| Jedno naciśnięcie działa na kilka przycisków. | Przyciski są w grupie EdgeTX: ustaw „Group” na „---”. |
| Czerwony „!” oznacza pole. | Przełącznik logiczny nie jest typu Sticky albo V1 i V2 nie są na „----”. |
| Czerwone „E” wypełnia wskaźnik. | Dwie grupy zaczynają się w tym samym rzędzie: zmień układ strony. |
| Stan nie wraca po włączeniu. | Przycisk nie ma wyjścia albo przełącznik logiczny nie jest „Persistent”. |
| Przycisk nie jest zapowiadany. | Brakuje pliku dźwiękowego albo przełącznik `MUTE` jest w swojej pozycji. |
| Nie pojawia się wskaźnik strony lub AUDIO. | Umieść widżet SwPgNum lub SwAudio na górnym pasku (krok ⑤, punkty od **9** do **12**). |
| Zmiana nie działa. | Uruchom aparaturę ponownie. |
| Czerwony krzyżyk, choć dron jest uzbrojony. | Telemetria jest wyłączona lub zbyt wolna (ustawienie ELRS Telem Ratio, nigdy **Race**) albo czas jest za krótki. |
| Ani ptaszka, ani krzyżyka. | W modelu brakuje czujnika `FM`, telemetria w dronie jest wyłączona albo ten stan nie ma sprawdzenia w `[TELEMETRY]`. |
| Na ekranie brakuje tekstu lub linii albo zostają, choć nie powinny. | Utwórz na karcie SD pusty plik `/WIDGETS/SwPage/classic.txt` i uruchom aparaturę ponownie: cały ekran jest wtedy za każdym razem rysowany od nowa, jak przed wersją 0.7.4. Zgłoś to też, ze zdjęciem. |
| Dotknięcie nic nie robi. | Naciśnij ekran i przytrzymaj. Sprawdź `TOUCH = ON` i układ App mode. Podczas blokady w locie dotyk jest wyłączony. |
| Przełącznik 6-pozycyjny: pozycja nic nie robi. | To pozycja już ustawiona: przejdź przez inną albo użyj przełącznika `SIXPOS_APPLY`. |

> 🧭 **Metoda.** Spójrz na górny pasek, przeczytaj komunikat, popraw wskazany wiersz i uruchom aparaturę ponownie. W razie wątpliwości wróć do ostatniej działającej kopii pliku: edytor przechowuje historię wersji.

## Bezpieczeństwo

EdgeTX Switcher zaprojektowano tak, by nigdy nie zostawiał wyjścia w nieznanym stanie.

- **Plik jest sprawdzany przed każdym działaniem.** Przy najmniejszym błędzie żadne wyjście się nie zmienia.
- **Tylko przyciski SW1–SW6 uruchamiają funkcję** (lub pozycje przełącznika 6-pozycyjnego) oraz dotknięcie pól w trybie dotykowym, jeśli go włączysz. Nigdy przełącznik.
- **Podczas blokady w locie** nie działają ani przyciski, ani dotyk, ani klawisze widżetu.
- **Grupa RADIO zawsze ma aktywne wyjście.** Nowe wyjście włącza się, zanim stare się wyłączy.
- **Ekran pokazuje rzeczywisty stan.** Wyjście zmienione gdzie indziej w modelu jest natychmiast przywracane.
- **Aparatura nigdy nie uruchamia się zablokowana**, a rozbrojenie zawsze odblokowuje, nawet jeśli skrypt napotka błąd. Jeśli w locie kanału uzbrojenia przez chwilę nie da się odczytać, aparatura pozostaje zablokowana.
- **Jeśli aparatura sama uruchomi się ponownie w locie** (przerwa w zasilaniu lub zawieszenie), EdgeTX startuje bez uruchamiania skryptów Lua. Przełączniki logiczne typu Sticky zachowują swój stan: funkcje pozostają jak przed przerwą, ale przyciski SW1–SW6 i ich ekran już nie działają. Wyląduj, a potem wyłącz i włącz aparaturę.

> ⚠️ **Środki ostrożności**
>
> - Zdejmij śmigła przed wypróbowaniem ustawień wpływających na gaz.
> - Zostaw uzbrajanie na fizycznym przełączniku aparatury.
> - Po każdej zmianie sprawdź każdy przycisk, strona po stronie.
> - Przechowuj kopię pliku poza aparaturą.

### Obciążenie aparatury

EdgeTX Switcher ma pozostać lekki, nawet na najsłabszych aparaturach:

- EdgeTX oblicza i wysyła kanały w zadaniu priorytetowym; skrypty Lua zawsze działają później. EdgeTX Switcher nie może więc opóźnić sterowania.
- Ekran jest rysowany od nowa tylko tam, gdzie coś się zmienia. Dwadzieścia razy na sekundę skrypt zużywa około 580 instrukcji Lua, a wyświetlanie około 300, przy limicie 20 000 ustalonym przez EdgeTX. Naciśnięcie przycisku zużywa ich około 5000, a zmiana strony najwyżej 14 000. Przy dwunastu kanałach sprawdzanych przez telemetrię, czyli maksimum, skrypt dochodzi do 3000. Te wartości zmierzono na stanowisku testowym, z prawdziwym kodem skryptu.
- Z firmware EdgeTX 2.12.5 skompilowanym dla komputera wyświetlanie na aparaturze wymaga dla tego samego obrazu około połowy pracy potrzebnej w wersji 0.7.3.
- Plik ustawień jest czytany przy starcie małymi częściami, a potem części służące tylko do jego odczytu są usuwane z pamięci.

Aby zobaczyć rzeczywiste obciążenie aparatury, otwórz w menu głównym ekran **Statistics**, strona **DEBUG**: **Tmix max** to najdłuższe obliczenie kanałów, a **Lua scripts** podaje najdłuższy czas działania skryptów. Wyzeruj wartości na tej stronie, używaj aparatury na ziemi przez kilka minut, zmieniając strony, i odczytaj je ponownie.

## Zgodne aparatury

EdgeTX Switcher sam dostosowuje się do rozmiaru ekranu, czcionek i diod aparatury. Ten sam plik daje ten sam ekran na każdej aparaturze.

![Te same ustawienia na czterech rozmiarach ekranu](../img/radios.png)

| Aparatura | Ekran | Do zrobienia | Stan |
| --- | --- | --- | --- |
| RadioMaster TX15 MAX | 480 × 320 | Nic | ✅ Wypróbowana na aparaturze |
| RadioMaster TX15, GX15 | 480 × 320 | Nic | Przewidziana, jeszcze niewypróbowana |
| RadioMaster TX16S MK3 | 800 × 480 | Nic | Przewidziana, jeszcze niewypróbowana |
| RadioMaster GX10 | 320 × 240 | Nic (EdgeTX nowszy niż 2.12.5) | Przewidziana, jeszcze niewypróbowana |
| Jumper T15 Pro, T15-H7, T22 | 480 × 320 | Nic | Przewidziana, jeszcze niewypróbowana |
| Jumper T18H7 | 480 × 272 | Nic | Przewidziana, jeszcze niewypróbowana |
| HelloRadioSky V15 | 480 × 272 | Nic | Przewidziana, jeszcze niewypróbowana |
| HelloRadioSky V12 | 320 × 240 | Nic | Przewidziana, jeszcze niewypróbowana |
| FlySky ST16 | 480 × 320 | Nic | Przewidziana, jeszcze niewypróbowana |
| Jumper T15 | 480 × 320 | Przyciski ustawione na **Toggle**: ich diodami nie da się sterować. | Przewidziana, jeszcze niewypróbowana |
| FlySky PA01 | 320 × 240 | Cztery przyciski: `BUTTONS = SW1 SW2 SW3 SW4 - -` | Przewidziana, jeszcze niewypróbowana |
| RadioMaster TX16S MK II i MK I, Jumper T16 i T18 | 480 × 272 | Przełącznik 6-pozycyjny: `SIXPOS = 6POS` | ⚠️ Eksperymentalne: nigdy niewypróbowane na prawdziwej aparaturze |

„Przewidziana, jeszcze niewypróbowana”: aparatura jest uwzględniona (rozmiar ekranu, czcionki, diody, przyciski) i sprawdzona na stanowisku testowym, ale nikt jej jeszcze naprawdę nie wypróbował. Przed lotem wykonaj pełny test na ziemi, bez śmigieł.

| Nieobsługiwane | Powód |
| --- | --- |
| Aparatury z ekranem monochromatycznym (Boxer, Zorro, TX12, Pocket, MT12…) | Widżet wymaga kolorowego ekranu. |
| Kolorowe aparatury bez przycisków funkcyjnych i bez przełącznika 6-pozycyjnego (FlySky NV14, EL18…) | Nie ma przycisków, z których można zrobić strony przycisków. |

Tryb dotykowy wymaga aparatury z ekranem dotykowym (TX15, TX16S, T18…). Na ekranie o szerokości 320 px lepiej użyć najwyżej trzech kolumn i krótkich tekstów.

## Słowniczek

| Pojęcie | Znaczenie |
| --- | --- |
| 2POS | Typ przycisku, który zmienia pozycję przy każdym naciśnięciu. |
| Przełącznik 6-pozycyjny | Sześć podświetlanych klawiszy, z których naraz wciśnięty jest jeden (TX16S MK II, T16, T18). |
| App mode | Układ widoku EdgeTX: jeden widżet na całym ekranie, bez górnego paska EdgeTX i trymów. |
| Pełny ekran | Stan widżetu, który otrzymuje dotknięcia i klawisze aparatury. Włącza się go długim naciśnięciem. |
| Górny pasek | Pas u góry ekranu: stan aparatury, godzina, widżety paska. |
| Tryb dotykowy | Opcja EdgeTX Switcher pozwalająca dotykać pól na ekranie. |
| Zmienna globalna | Liczba modelu, od GV1 do GV15, odczytywana przez miksy. |
| Grupa | Kolejne przyciski tworzące jedno ustawienie: naraz włączony jest tylko jeden. |
| Wskaźnik grupy | Kwadratowe pole po lewej stronie rzędu: numer aktywnego przycisku grupy. |
| Przełącznik logiczny | Wirtualny przełącznik modelu, od L01 do L64. |
| Kanał | Sygnał wysyłany do drona, od CH1 do CH32. |
| Silnik | Skrypt `swpage.lua`. Odczytuje przyciski i steruje wyjściami, diodami oraz komunikatami. |
| Menu Footer | Rząd przycisków wspólny dla wszystkich stron, widoczny, dopóki trzymany jest jego przełącznik. |
| Przycisk MOMENTARY | Przycisk menu Footer, który przy każdym naciśnięciu daje krótki impuls. |
| Wyjście | To, czym steruje przycisk: przełącznik logiczny lub zmienna globalna. |
| Strona | Zestaw funkcji dla sześciu przycisków. |
| Czujnik | Wartość otrzymana z drona przez telemetrię, wymieniona w **Model > Telemetry**. `FM` to tryb lotu. |
| Pojedynczy przycisk | Przycisk poza grupą: każde naciśnięcie włącza go lub wyłącza. |
| Funkcja specjalna | Wiersz modelu, który wywołuje akcję. Jedna z nich uruchamia silnik. |
| Tabela stanu | Pola u dołu ekranu pokazujące stan kanałów. |
| Sticky | Typ przełącznika logicznego, który zachowuje swój stan. Tylko takim może sterować skrypt. |
| SwPage, SwPgNum, SwAudio | Techniczne nazwy widżetów: tabeli przycisków, wskaźnika strony i wskaźnika AUDIO ON / OFF. |
| Telemetria | Informacje wysyłane przez drona do aparatury. |
| Toggle | Typ przycisku włączonego tylko podczas naciskania. |
| Widżet | Mały program wyświetlający, umieszczony w strefie ekranu. |

## Zgłaszanie problemu

Problemy, pytania i pomysły zapisuje się na stronie projektu w serwisie GitHub: [github.com/edgetx-switcher/edgetx-switcher.github.io/issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues). Potrzebne jest darmowe konto GitHub. Pisz po **angielsku lub francusku**.

Podaj aparaturę, jej wersję EdgeTX, wersję EdgeTX Switcher (w dostarczonym pliku pokazuje ją koło zębate menu Footer), co zrobiłeś, czego oczekiwałeś i co się stało. Komunikat aparatury, twój plik ustawień (`/SCRIPTS/SWPAGE/<model>.txt`) i zdjęcie ekranu bardzo pomagają. W edytorze ⚙️ > **Zgłoś problem** kopiuje przydatne informacje za ciebie.

Zgłoszenia są publiczne: pomiń wszystko, co prywatne.

## Historia wersji

Historia jest prowadzona po angielsku: [Version history](../EN/MANUAL.md#version-history).

## Załącznik: instalacja ręczna

Ten załącznik jest tylko dla osób, które nie chcą używać edytora: edytor sam robi wszystko, co opisano niżej.

Obrazy pochodzą z aparatury 480 x 320. Słowa w nawiasach to nazwy z aparatury po angielsku. W aparaturze bez ekranu dotykowego dotyk zastępują pokrętło i klawisz ENTER.

### ① Skopiuj pliki na kartę SD

Pobierz `EdgeTX-Switcher_v<version>.zip` ze [strony pobierania](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest). Rozpakuj paczkę i skopiuj jej zawartość do katalogu głównego karty SD: foldery `SCRIPTS` i `WIDGETS` same trafią na miejsce. Na karcie pliki zachowują swoje nazwy techniczne.

| Plik | Folder karty SD |
| --- | --- |
| `swpage.lua` (silnik) | `/SCRIPTS/FUNCTIONS/` |
| `swlib.lua` i folder `LANG` | `/SCRIPTS/SWPAGE/` |
| twój plik ustawień | `/SCRIPTS/SWPAGE/` |
| widżet **SwPage** (przyciski i tabela) | `/WIDGETS/SwPage/` |
| widżet **SwPgNum** (wskaźnik strony) | `/WIDGETS/SwPgNum/` |
| widżet **SwAudio** (wskaźnik AUDIO ON / OFF) | `/WIDGETS/SwAudio/` |

**Plik ustawień ma dokładnie nazwę modelu.** Dla modelu „TinyWhoop” nazywa się `TinyWhoop.txt`. W każdym języku jest przykład z komentarzami: `LANG/EN/MODEL_EXAMPLE.txt`, `LANG/FR/MODEL_EXAMPLE.txt`…

Pliki dźwiękowe komunikatów (`.wav`) umieść w folderze dźwięków swojego języka, na przykład `/SOUNDS/en/`.

### ② Przygotowanie przycisków SW1–SW6

Dotknij logo EdgeTX, potem **Model Settings**, i przewiń w dół do **Ustawiane przełączniki** (Customizable Switches). Ustaw sześć przycisków tak:

| Ustawienie | Wartość |
| --- | --- |
| Type | **2POZ** (2POS) |
| Group | **---** (brak) |
| Allow Lua override, pod kolorem Wył. (OFF) | **włączone** |
| Allow Lua override, pod kolorem ON | **włączone** |

W **Pre-start Checks**, w części **Przełącz** (Switches), dotykaj SW1–SW6, aż będą białe. W przeciwnym razie aparatura zatrzymuje się na ostrzeżeniu przy każdym uruchomieniu: stan przycisków przywraca EdgeTX Switcher.

W aparaturze z przełącznikiem 6-pozycyjnym ten krok nie jest potrzebny.

### ③ Przygotowanie przełączników logicznych

Każdy przełącznik logiczny sterowany przyciskiem ustawia się tak: funkcja **Stały** (Sticky), V1 i V2 na **---**, **Dokładny** (Persistent) **włączone**. Zmienne globalne nie wymagają ustawień.

Do blokady w locie dodaj:

- przełącznik logiczny **L60**: Stały, V1 i V2 na **---**, **Dokładny wyłączone**;
- funkcję specjalną: przełącznik **L60**, akcja **No Touch**, włączona.

### ④ Uruchomienie silnika

W **Model Settings**, na karcie **Funkcje specjalne** (Special Functions), dotknij **+**, wybierz wolny wiersz i wypełnij go:

| Trigger | Funkcja (Function) | Wartość (Value) | Powtórz (Repeat) | Włącz (Enable) |
| --- | --- | --- | --- | --- |
| **ON** | **SkryptyLua** (Lua Script) | **swpage** | **On** | **włączone** |

![Po lewej funkcja specjalna, po prawej sześć przycisków z kroku ②](img/install_model.png)

### ⑤ Umieszczenie widżetów

Przeznacz dla przycisków osobny ekran: pozostałe ekrany się nie zmieniają.

![Menu UI Setup, potem karta + i przycisk Add Screen](img/install_screen1.png)

- **1** i **2**: dotknij logo EdgeTX w lewym górnym rogu, potem **UI Setup**.
- **3** i **4**: dotknij karty **+**, potem **Add Screen**. Otworzą się ustawienia nowego ekranu.

![Układ Full screen, potem trzy ustawienia do wyłączenia](img/install_screen2.png)

- **5**: dotknij rysunku obok **Układ** (Layout) i wybierz **Full screen**.
- **6**: wyłącz **Flight mode**, **Sliders** i **Trymy** (Trims). Zostaw włączone **GórnPas** (Top bar).
- **7**: dotknij **Ustaw widżety** (Setup widgets), potem ramki.

![Widżet SwPage, potem karta górnego paska](img/install_screen3.png)

- **8**: wybierz **SwPage**. Dotknij logo EdgeTX, aby wrócić do ustawień.
- **9** i **10**: dotknij pierwszej karty, tej z górnym paskiem (Top Bar), potem **Ustaw widżety**.

![Wolne pole na pasku, potem widżet SwPgNum](img/install_bar.png)

- **11**: dotknij wolnego pola. Jeśli aparatura proponuje „Usuń widżet” (Remove widget), pole jest zajęte, nawet jeśli wygląda na puste: spróbuj następnego.
- **12**: wybierz **SwPgNum**, wskaźnik strony. Zrób to samo z **SwAudio** w innym polu, jeśli Twój plik ma wiersz `MUTE`: pokazuje, kiedy zapowiedzi są wyciszone.

Wróć do głównego ekranu i przesuń palcem do nowego ekranu (albo klawisz PAGE).

![Przyciski z dwoma wskaźnikami na górnym pasku](img/install_done.png)

### ⑥ Uwolnij używane trymy

Trym, który zmienia strony lub pokazuje menu Footer, nie może już przesuwać swojego drążka. Wyłącz każdy z tych trymów w **trybach lotu** modelu. EdgeTX Switcher nadal może ich używać.

> ⚠️ Wyłączony trym nie trymuje już swojego drążka. W dronie FPV (Betaflight, iNav) trymów nie używa się w locie: niczego to nie zmienia. W samolocie, szybowcu lub śmigłowcu nie używaj trymów drążków do EdgeTX Switcher.
