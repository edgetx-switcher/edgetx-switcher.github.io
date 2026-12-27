# EdgeTX Switcher Config — Instrukcja edytora

Wersja 0.20.0

> Ta instrukcja została przetłumaczona z pomocą AI i nie była sprawdzona przez native speakera. W razie wątpliwości wiążące są instrukcje po [angielsku](../EN/EDITOR.md) i [francusku](../FR/EDITOR.md). Nazwy menu EdgeTX i przycisków edytora pozostają po angielsku. Interfejs edytora istnieje po angielsku i francusku.

**Ustawiaj EdgeTX Switcher, widząc ekran swojej aparatury.** EdgeTX Switcher Config otwiera zestaw modelu (plik przycisków, model EdgeTX, ustawienia aparatury) z twojej kopii karty lub z aparatury, zmieniasz go kliknięciem, a on zapisuje wszystko razem. Potrafi też zainstalować skrypt i uzupełnić model EdgeTX. Działa na komputerze i telefonie, bez połączenia z internetem.

**Twoje pliki i ustawienia nigdy nie opuszczają twojego urządzenia. Nic nie jest wysyłane przez internet.** Edytor działa całkowicie bez połączenia, nawet w trybie samolotowym. Przed zapisem czyta tylko numer swojej najnowszej wersji, aby w razie potrzeby się zaktualizować.

**Spis treści**

1. [W skrócie](#w-skrócie)
2. [Instalacja edytora](#instalacja-edytora)
3. [Pierwsze kroki](#pierwsze-kroki)
4. [Tryb TEST](#tryb-test)
5. [Tryb EDIT](#tryb-edit)
6. [Komunikaty głosowe](#komunikaty-głosowe)
7. [Tryb dotykowy i górny pasek](#tryb-dotykowy-i-górny-pasek)
8. [Aparatury z przełącznikiem 6-pozycyjnym](#aparatury-z-przełącznikiem-6-pozycyjnym)
9. [Sprawdzanie](#sprawdzanie)
10. [Miejsce pracy i zestaw](#miejsce-pracy-i-zestaw)
11. [Otwieranie i importowanie](#otwieranie-i-importowanie)
12. [Zapis i eksport](#zapis-i-eksport)
13. [Model EdgeTX](#model-edgetx)
14. [Łączenie elementu sterującego z potrzebą](#łączenie-elementu-sterującego-z-potrzebą)
15. [Łączenie przycisków z kanałami](#łączenie-przycisków-z-kanałami)
16. [Kontrola na ziemi](#kontrola-na-ziemi)
17. [Odczyt całego modelu EdgeTX](#odczyt-całego-modelu-edgetx)
18. [Gotowe profile](#gotowe-profile)
19. [Historie](#historie)
20. [Dziennik](#dziennik)
21. [Zamykanie](#zamykanie)
22. [Ustawienia narzędzia](#ustawienia-narzędzia)
23. [Skróty klawiszowe](#skróty-klawiszowe)
24. [Aktualizacja i odinstalowanie](#aktualizacja-i-odinstalowanie)
25. [Częste pytania](#częste-pytania)
26. [Zgłaszanie problemu](#zgłaszanie-problemu)
27. [Historia wersji](#historia-wersji)

## W skrócie

| | |
| --- | --- |
| 👀 **Widać wynik** | Podgląd odwzorowuje ekran aparatury piksel po pikselu, z tymi samymi czcionkami i tym samym układem. |
| 🎮 **Próba przed lotem** | W trybie TEST przyciski, strony, menu Footer, blokada i tryb dotykowy reagują jak na aparaturze, razem z komunikatami głosowymi. |
| ✅ **Zapis bez błędów** | Plik jest sprawdzany dokładnie jak na aparaturze, z tymi samymi komunikatami. Sprawdzany jest też model EdgeTX. |
| 💾 **Wszystko razem** | Edytor pracuje na miejscu pracy (strukturze Companion lub aparaturze): EdgeTX Switcher, przyciski, model EdgeTX, ustawienia aparatury i używane pliki są czytane, zapisywane i kopiowane razem, nigdy w połowie. |
| 🧩 **Model zostaje uzupełniony** | Przyciski SW1–SW6, przełączniki logiczne i funkcje specjalne są ustawiane za ciebie, bez ruszania tego, co ustawiono ręcznie. |
| 🔌 **Jeden element, jedna potrzeba** | Łączysz przełącznik kablem z „Arm”, „Flight mode” lub „Flaps”; edytor zapisuje przełączniki logiczne i kanały. |
| 🔗 **Przyciski są powiązane z kanałami** | Edytor mówi, co wysyła każdy przycisk, zapisuje miksy za ciebie i podaje zakresy do wpisania w kontrolerze lotu. |
| 🛬 **Sprawdzanie na ziemi z arkuszem** | Wszystko, co robi model, wiersz po wierszu, z oczekiwanymi wartościami i polami do odhaczenia. |
| 🕒 **Nic nie ginie** | Każde otwarcie i każdy zapis zachowuje wersję z datą; dziennik przechowuje każdy komunikat. |
| 📝 **Plik pozostaje twój** | Zmieniają się tylko zmienione wiersze; twoje komentarze zostają. |

Edytor jest opcjonalny: plik ustawień pozostaje zwykłym tekstem, który może zmienić każdy edytor tekstu. Wszystko działa lokalnie, na twoim urządzeniu.

## Instalacja edytora

> 🔒 **Twoje pliki i ustawienia nigdy nie opuszczają twojego urządzenia. Nic nie jest wysyłane przez internet.**
> Edytor instaluje się raz, a potem działa bez połączenia, nawet w trybie samolotowym.

Ekran powitalny edytora też pokazuje te kroki, najpierw te dla twojego urządzenia, dopóki edytor nie zostanie zainstalowany.

Są dwa sposoby instalacji, do wyboru:

| | |
| --- | --- |
| 🌐 **Ze strony edytora** (najprościej) | Adres internetowy jest używany **tylko raz**, do pobrania edytora. Potem otwiera się on ze swojej ikony, bez internetu. Twoje pliki nigdy nie przechodzą przez internet. |
| 📦 **Z pliku zip** (100% offline) | Aby nigdy nie używać adresu internetowego: pobierasz raz `EdgeTX-Switcher-Config-App.zip`, a wszystko dalej dzieje się na twoim komputerze. |

**Adres edytora:** [https://edgetx-switcher.github.io/](https://edgetx-switcher.github.io/)
Całkowicie offline: `EdgeTX-Switcher-Config-App.zip` na [stronie pobierania](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest).

**Jakie masz urządzenie?** Przejdź do odpowiedniej części poniżej.

| Urządzenie | Część |
| --- | --- |
| 🤖 Telefon lub tablet **Android** | „Telefon lub tablet Android” |
| 📱 **iPhone** lub **iPad** | „iPhone lub iPad” |
| 🪟 Komputer **Windows**, 🍎 **Mac** lub 🐧 **Linux** | „Komputer: ze strony edytora” lub „Komputer: 100% offline” |

Zalecana przeglądarka: **Google Chrome** lub **Microsoft Edge**. Tylko one zapisują bezpośrednio na karcie SD aparatury. Inne przeglądarki też działają, ale zapisane pliki trafiają do folderu pobranych plików.

Nazwy menu mogą się nieco różnić zależnie od wersji przeglądarki.

### Telefon lub tablet Android

1. Otwórz **Chrome** i wpisz adres edytora.
   ➜ Pojawia się edytor.
2. Dotknij menu **⋮** (trzy kropki, u góry po prawej).
3. Dotknij **Install app** (lub **Add to Home screen**), a potem **Install**.
   ➜ Ikona **Switcher Config** pojawia się na ekranie głównym.

![Instalacja edytora na Androidzie](../EN/img/install_android.jpg)

To wszystko. Od teraz otwieraj edytor, dotykając jego ikony: otwiera się na pełnym ekranie i działa bez internetu.

Na telefonie zapisane pliki trafiają do folderu **Downloads**. Skopiuj je potem do folderu `/SCRIPTS/SWPAGE/` na karcie SD aparatury.

**Bez adresu internetowego:** skopiuj `index.html` na telefon, na przykład do Downloads, i otwórz go w Chrome z menedżera plików.

**Więcej miejsca na ekran aparatury:**
- przycisk **⛶ Full screen** na górnym pasku ukrywa pasek adresu przeglądarki i pasek telefonu; ten sam przycisk (lub gest Wstecz) kończy ten tryb;
- górny pasek i karty **Settings · Footer · Status** widać tylko na samej górze strony: znikają po przewinięciu o kilka pikseli w dół i wracają po przewinięciu na samą górę;
- na pasku są tylko przyciski działań, dzielące jego szerokość, nawet przy dużym tekście: nazwa pliku jest w podglądzie, a język i dziennik są w ustawieniach narzędzia ⚙️; pomarańczowa kropka na **Save · Export** oznacza niezapisane zmiany;
- długie teksty pomocy są streszczone w kilku słowach, po których jest **?**: dotknij go, aby przeczytać całą pomoc.

**Dostęp do karty SD na Androidzie.** Chrome na Androidzie przy każdym otwarciu edytora na nowo pyta o dostęp do folderu karty SD: to zasada bezpieczeństwa przeglądarki, której edytor nie może wyłączyć. Dlatego przy otwarciu ekran powitalny proponuje **Continue all**: jedno dotknięcie zezwala na folder i ponownie otwiera ostatni plik z obrazem tła z karty.

Palec na klawiszach SW1–SW6 przewija stronę, jak wszędzie. Długie naciśnięcie klawisza nadal go kopiuje.

![Edytor na telefonie](../EN/img/editor_phone.jpg)

### iPhone lub iPad

1. Otwórz **Safari** i wpisz adres edytora.
   ➜ Pojawia się edytor.
2. Dotknij przycisku **Share** (kwadrat ze strzałką w górę).
3. Dotknij **Add to Home Screen**, a potem **Add**.
   ➜ Ikona **Switcher Config** pojawia się na ekranie początkowym.

![Instalacja edytora na iPhonie lub iPadzie](../EN/img/install_iphone.jpg)

To wszystko. Od teraz otwieraj edytor, dotykając jego ikony.

Na iPhonie i iPadzie edytor nie może zapisywać bezpośrednio na karcie SD: zapisane pliki trafiają do aplikacji **Files** (folder Downloads). Skopiuj je potem do folderu `/SCRIPTS/SWPAGE/` na karcie SD aparatury, na przykład przez komputer.

Na iPhonie i iPadzie działa tylko strona edytora: te urządzenia nie otwierają edytora z pliku. Nie wypróbowano tego jeszcze na prawdziwym iPhonie ani iPadzie; jeśli coś nie działa, zgłoś to.

### Komputer: ze strony edytora

1. Otwórz **Chrome** lub **Edge** i wpisz adres edytora.
   ➜ Pojawia się edytor.
2. Kliknij **Install the app** u góry edytora albo małą ikonę instalacji po prawej stronie paska adresu.
3. Potwierdź przyciskiem **Install**.
   ➜ Edytor otwiera się w osobnym oknie, a jego ikona pojawia się w menu Start, w Docku lub na pulpicie.

![Instalacja edytora na komputerze](../EN/img/install_desktop.jpg)

To wszystko. Od teraz otwieraj edytor z jego ikony, z internetem lub bez. Pamięta twoje ustawienia, folder karty SD i miejsca docelowe.

Na Macu może go zainstalować także Safari (menu **File** > **Add to Dock**), ale tylko Chrome i Edge zapisują bezpośrednio na karcie SD.

### Komputer: 100% offline

1. **Rozpakuj** `EdgeTX-Switcher-Config-App.zip`:
   - **Windows**: kliknij plik zip prawym przyciskiem > **Extract All…**, a potem otwórz nowy folder;
   - **Mac**: kliknij plik zip dwa razy: obok pojawi się folder.
2. **Uruchom edytor:**
   - **Windows**: kliknij dwa razy **Start EdgeTX Switcher Config (Windows).bat**.
     Jeśli Windows pokaże „Windows protected your PC” (System Windows ochronił ten komputer), kliknij **More info**, a potem **Run anyway**. Komunikat pojawia się, bo plik jest darmowy i niepodpisany przez firmę; uruchamia on tylko edytor na tym komputerze.
   - **Mac**: kliknij prawym przyciskiem **Start EdgeTX Switcher Config (Mac).command**, a potem **Open** (tylko za pierwszym razem). Jeśli Mac nadal odmawia, otwórz **System Settings** > **Privacy & Security** i kliknij **Open Anyway**. Potrzebny jest Python 3: jeśli go brakuje, okno o tym mówi; użyj wtedy strony edytora.
   - **Linux**: uruchom `start-linux.sh` (potrzebny Python 3).
   ➜ Otwiera się małe czarne okno: zostaw je otwarte. Potem edytor otwiera się w Chrome lub Edge.
3. Kliknij **Install the app** u góry edytora, a potem **Install**.
   ➜ Edytor otwiera się w osobnym oknie, a jego ikona pojawia się w menu Start, w Docku lub na pulpicie.

![Ostrzeżenie systemu Windows przy pierwszym uruchomieniu](../EN/img/install_smartscreen.jpg)

To wszystko. Od teraz otwieraj edytor z jego ikony: czarne okno nie jest już potrzebne. Mały serwer programu startowego jest dostępny tylko z tego komputera.

### Sprawdzenie, że nic nie idzie przez internet

Po instalacji wyłącz Wi-Fi (lub włącz tryb samolotowy) i otwórz edytor z jego ikony: działa normalnie. Edytor nie używa żadnej usługi internetowej: bez statystyk, reklam i konta. W internecie czyta tylko numer swojej najnowszej wersji, przed każdym zapisem, aby być na bieżąco. Serwis ze stroną edytora widzi tylko, że strona została otwarta, jak każda strona; nigdy nie widzi twoich plików.

### Bez instalowania czegokolwiek

Na komputerze dwukrotne kliknięcie `index.html` otwiera edytor w przeglądarce. To wygodne na próbę. Folder karty SD trzeba wtedy wybierać za każdym razem.

### Jeśli instalacja się nie udaje

- **Nie widzę „Install the app”.** Użyj Chrome lub Edge (Safari na iPhonie i iPadzie). Na Androidzie zajrzyj do menu **⋮**. Edytor może być już zainstalowany: poszukaj jego ikony.
- **Plik .bat mówi, że trzeba rozpakować zip.** Zip nie został rozpakowany: kliknij plik zip prawym przyciskiem > **Extract All…**, a potem uruchom plik .bat z nowego folderu.
- **Zamknąłem czarne okno.** Zainstalowana aplikacja działa bez niego. Przed instalacją po prostu uruchom program startowy jeszcze raz.
- **Program startowy mówi, że port jest zajęty.** Inny program używa portu 8765. Zamknij go i uruchom program startowy ponownie.

## Pierwsze kroki

Po otwarciu edytor proponuje te punkty wyjścia.

| Wybór | Do czego |
| --- | --- |
| 📂 **Open my working place** | Wybór struktury Companion lub aparatury podłączonej przez USB: przyciski, model i ustawienia są czytane razem. Lista pokazuje modele z karty z ich plikami oraz te, które jeszcze go nie mają; jeśli jest tylko jeden, otwiera się sam. |
| 📄 **Open my file** | Inny model z miejsca pracy albo, bez miejsca pracy, pojedynczy plik przycisków `.txt`. |
| ⭐ **Start from the example** | Start od przykładu z komentarzami: pięć stron, menu Footer i tabela stanu. |
| 🧩 **Start from a profile** | Wybór gotowego profilu: quad, tinywhoop, samolot, szybowiec, śmigłowiec, samochód… |
| ➕ **New file** | Start od strony z sześcioma pojedynczymi przyciskami. |

![Ekran startowy edytora](../EN/img/editor_home.jpg)

Później wszystko jest w dwóch menu na górnym pasku, **Open · Import** i **Save · Export**, takich samych na stronie Buttons i na stronie Model. Możesz też upuścić na stronę plik `.txt` lub pełną kopię zapasową. Przy pierwszym uruchomieniu krótki przewodnik przedstawia ekran; można go pokazać ponownie z ustawień narzędzia.

Aby dostać się do karty SD, podłącz aparaturę przez USB i wybierz na niej tryb **USB Storage**: karta pojawia się jak pendrive.

**Miejsce pracy.** To folder, z którego edytor wszystko czyta i do którego **Save** wszystko zapisuje: struktura EdgeTX Companion na komputerze albo sama karta SD aparatury (dysk taki jak `E:`). Wybierz je przez **Open my working place**, menu **Open · Import** lub ustawienia narzędzia (⚙️). Edytor sprawdza, czy wybrany folder jest katalogiem głównym karty EdgeTX (plik `edgetx.sdcard.version`, foldery `MODELS`, `SCRIPTS`…); jeśli nie, mówi o tym, a **Use anyway** przyjmuje go takim, jaki jest. Zob. [Miejsce pracy i zestaw](#miejsce-pracy-i-zestaw).

**Ekran roboczy** czyta się od lewej do prawej:

- po lewej **strony** jako miniatury;
- pośrodku **klawisze** aparatury i **ekran** aparatury;
- po prawej karty **Global**, **Footer**, **Status** (oraz **Bar** w trybie dotykowym), a dalej **ustawienia** wybranego elementu.

Na telefonie lub w wąskim oknie te karty (**Global**, **Footer**, **Status**, **Bar**) są nad stronami.

**Aparatura** jest rozpoznawana sama, gdy otwierasz aparaturę lub strukturę. Aby wybrać inną, kliknij jej nazwę pod nazwą pliku (lub ⚙️ > **Radio and screen sizes**): każda aparatura ma własny wiersz, nawet gdy dwie mają ten sam ekran. Podgląd przyjmuje rozmiar jej ekranu, a klawisze kształt jej przycisków, gdy jest znany ([szczegóły](#ustawienia-narzędzia)).

Każde ustawienie ma jednozdaniową pomoc pod małym **?**, z odnośnikiem do części instrukcji. **Large text** (duży tekst) i stale widoczną pomoc włącza się w ustawieniach narzędzia.

## Tryb TEST

Plik otwiera się w trybie **TEST** (na zielono). W podglądzie o trybie przypomina zielona plakietka **T** w lewym górnym rogu górnego paska, w miejscu logo EdgeTX; w EDIT miga czerwone **E**. Reszta paska pozostaje widoczna. Ekran reaguje jak ekran aparatury: wypróbuj ustawienia, zanim je skopiujesz.

![Tryb TEST](../EN/img/editor_simulation.jpg)

| Aby… | Zrób… |
| --- | --- |
| Nacisnąć przycisk | Kliknij jego klawisz lub pole albo wpisz od 1 do 6 na klawiaturze. |
| Zmienić stronę | Kliknij strzałki pod ekranem albo użyj ← i → na klawiaturze. |
| Pokazać menu Footer | Włącz przełącznik **Footer** (nazwa każdego przełącznika jest tuż nad nim). |
| Słyszeć komunikaty | Włącz przełącznik **Audio**. To komunikaty przycisków, stron i pól tabeli stanu. Komunikaty funkcji Play track i [skryptów Lua modelu](#skrypty-lua-modelu) słychać zawsze: na aparaturze przełącznik `MUTE` też ich nie wycisza. |
| Słyszeć i widzieć sygnały | Patrz na głośnik **Beeps** po prawej stronie **Armed**: zapala się przy każdym sygnale aparatury (zob. [niżej](#sygnały-dźwiękowe)). |
| Sterować próbą prawdziwą aparaturą | Podłącz ją przez USB w trybie Joystick (zob. [niżej](#prawdziwa-aparatura)). |
| Wypróbować blokadę w locie | Włącz przełącznik **Armed**. Jeśli kłódka jest zamknięta, widać LOCKED, a przyciski są zablokowane; jeśli strony zmieniają tylko trymy, strzałki już ich nie zmieniają. |
| Zmienić tabelę stanu | Przeciągnij zakresy kanałów pod ekranem (lub ← i →, gdy zakres jest zaznaczony). |
| Poruszyć drążkiem | Przeciągnij jego rysunek pod ekranem, gdy aparatura ma diody wokół drążków (zob. [niżej](#drążki-i-ich-diody-led)), albo użyj części **TEST** na stronie **Model**. |
| Symulować odpowiedź drona | W **Simulated telemetry** (gdy włączone jest [potwierdzenie przez telemetrię](#potwierdzenie-przez-telemetrię)) dotknij kanału, aby dron przestał go potwierdzać. |
| Wrócić do stanu początkowego | Kliknij **Reset**. |

Pod każdym klawiszem widać tekst jego pola, jak na aparaturze.

**Testowana jest jedna aparatura.** Gdy zestaw ma model EdgeTX, ten tryb i część **TEST** na stronie **Model** pokazują tę samą aparaturę: uzbrojenie, kanały, menu Footer, dźwięk, bieżąca strona, naciśnięte przyciski i trymy są po obu stronach takie same. Kanały są obliczane z modelu takiego, jaki będzie po zapisie.

- **Armed** i zakresy kanałów poruszają elementami modelu: aby uzbroić model, który wymaga SE w dole, wciśniętego SF i gazu na zero, edytor wykonuje te ruchy, a strona Model pokazuje SE w dole.
- Gdy kanałem steruje przycisk EdgeTX Switcher, jego zakres naciska ten przycisk.
- Gdy żaden element nie może dać żądanej wartości, kanał jest **wymuszany**: jest to napisane pod zakresem i na stronie Model, dopóki model go nie zmieni lub do **Reset**.

Bez modelu EdgeTX przełącznik **Armed** i zakresy działają tylko na ekran.

Kliknij **EDIT** (na czerwono), aby zmienić ustawienia.

### Drążki i ich diody LED

Niektóre aparatury mają pierścień diod wokół każdego drążka. EdgeTX steruje nimi skryptami Lua z `/SCRIPTS/RGBLED/`, uruchamianymi przez funkcje specjalne **RGB leds** modelu lub aparatury: stały kolor, tęcza, ruchomy punkt, światło podążające za drążkiem…

![TEST: drążki i ich diody, po obu stronach Reset](../EN/img/editor_leds.jpg)

- **Strona Buttons**: gdy aparatura ma te diody, a model ich używa, po każdej stronie **Reset** narysowany jest drążek.
- **Strona Model**, część **TEST**: dwa drążki są zawsze narysowane, z trymami; pierścień świeci, jeśli aparatura go ma.
- **Działają prawdziwe skrypty**, te z karty SD miejsca pracy, 20 razy na sekundę jak na aparaturze. Gdy przycisk włącza inną funkcję specjalną, światło zmienia się od razu. Jeśli miejsce pracy nie ma tego folderu, edytor używa skryptów dostarczanych z EdgeTX.
- **Poruszanie drążkiem**: przeciągnij jego rysunek; na krawędzi pierścienia jest na końcu ruchu. Dwukrotne kliknięcie lub dotknięcie: powrót do środka. Suwaki strony Model i kanały nadążają.
- Skrypt, którego nie ma na karcie SD lub który zatrzymuje się na błędzie, jest wymieniony pod drążkami.

Aparatury, dla których EdgeTX podaje położenie diod: RadioMaster TX15, TX15 MAX, GX15, GX10, TX16S MK3, FlySky ST16. W Jumper T15 Pro, T18-H7 i T22 EdgeTX steruje jednym kolorem całości: pierścień jest jednolity. Pierścienie są czasem opcją: edytor pokazuje to, czego żąda model, a nie to, co zamontowano w twojej aparaturze. Kolory porównano z kolorami firmware EdgeTX 2.12.5 skompilowanego ze źródeł, na ponad 6000 cykli, z 21 skryptami EdgeTX.

### Sygnały dźwiękowe

Głośnik **Beeps** po prawej stronie przełącznika **Armed** na stronach Buttons i Model jest w spoczynku szary. Zapala się raz na sygnał: dwa szybkie błyski przy sygnale podwójnym, trzy przy potrójnym. Sygnał słychać w tej samej chwili, z wysokością i długością jak na aparaturze.

| Co wydaje sygnał | Szczegóły |
| --- | --- |
| **Mix warning** (Warning 1, 2 lub 3 w wierszu miksu) | 1, 2 lub 3 sygnały co 4 sekundy, dopóki wiersz działa |
| Funkcje **Play sound** | 16 dźwięków EdgeTX, z ich powtarzaniem |
| **Trymy** | Przy każdym kroku, pośrodku i na końcu; wyłączony trym nie wydaje sygnału |
| **Drążki i potencjometry pośrodku** | Jeśli są wybrane w **Center beep**, w ustawieniach modelu na aparaturze |
| **Stopery** | Odliczanie i koniec; stopery działają w TEST, a strefa **Timer** górnego paska pokazuje ich wartość |

- **Dlaczego ten sygnał?** Najedź na głośnik lub dotknij go: ostatni sygnał jest wyjaśniony, na przykład „mix warning, CH8 BUZZER (1 beep)”.
- Gdy karta SD miejsca pracy ma plik głosowy dla zdarzenia (`SYSTEM/midtrim.wav`, `mixwarn1.wav`, `timovr1.wav`…), aparatura odtwarza go zamiast sygnału: edytor też.
- **Przekreślony głośnik**: ustawienie **Beeps** aparatury jest na „none” lub „alerts only” (część **Radio settings**).
- Dźwięk wyłącza się w ustawieniach narzędzia; głośnik nadal się zapala.
- Nie są symulowane: ostrzeżenia aparatury (akumulator, utrata telemetrii, kontrole przy włączeniu), sygnał klawiszy i ekranu oraz wibracje.

Sygnały i stopery porównano z firmware EdgeTX 2.12.5 skompilowanym ze źródeł: ponad 340 000 identycznych sygnałów, w tej samej chwili.

### Prawdziwa aparatura

> ⚠️ **Eksperymentalne**: ten tryb jest nowy. Wypróbowano go z RadioMaster TX15 MAX.

Podłączona przez USB aparatura może sterować próbą: poruszasz jej drążkami i przełącznikami, a strony Buttons i Model nadążają. Niczego nie trzeba instalować.

1. Otwórz model w edytorze i wybierz **TEST**.
2. Podłącz włączoną aparaturę przez USB. Na aparaturze wybierz **USB Joystick (HID)**. Aparatura ma tylko jeden tryb na podłączenie: po trybie Storage odłącz ją i podłącz ponownie.
3. Na aparaturze wybierz ten sam model i porusz drążkiem. Przełącznik **Aparatura** po prawej stronie **Beeps** włącza się sam, a zielony wiersz podaje nazwę aparatury.

> ⚠️ **Aparatura nadal nadaje.** Zostaw drona lub samolot wyłączony albo zdejmij śmigła.

![TEST: steruje prawdziwa aparatura; przycisk, którego nie zgłasza, ma kropkowany numer](../EN/img/editor_usb.jpg)

W tym trybie aparatura EdgeTX wysyła tylko swoje kanały. Na podstawie modelu edytor znajduje elementy, które je wytwarzają:

| Aparatura wysyła | Edytor znajduje |
| --- | --- |
| **CH1–CH8**: ich wartość, od −100 do +100 % | Położenie drążków i potencjometrów, przełączniki i przyciski dające tę wartość |
| **CH9–CH32**: tylko „powyżej zera” lub nie | Przełącznik lub przycisk, który przenosi kanał z jednej strony na drugą |
| Nic więcej: ani wyświetlanej strony, ani naciśnięcia SW1–SW6, ani trymów | Przycisk lub przełącznik znajdowany jest po kanale, który zmienia; jeśli nie zmienia żadnego, klika się go w edytorze |

- **Kropkowany numer** pod klawiszem: aparatura nie zgłasza tego przycisku, bo po naciśnięciu nie zmienia się żadna odebrana wartość. Kliknij go w edytorze.
- **Co aparatura mówi o każdym elemencie**: jest napisane pod potencjometrami i przełącznikami strony **Model** i streszczone pod **Details**. Przykłady: „reported only when it passes −90 % (CH12)” dla potencjometru używanego tylko jako próg, którego położenia aparatura nie wysyła; „reported only with SF” dla kombinacji; „not reported by the radio” dla elementu, od którego nie zależy żaden kanał.
- **Menu Footer**: otwiera się też w edytorze, jeśli jego przełącznik sam zmienia jakiś kanał. W przeciwnym razie użyj przełącznika **Footer** edytora. Jego przyciski ◀ ▶ nie zmieniają kanału: aparatura ich nie zgłasza.
- **Ostatni odebrany gest**: zielony wiersz mówi, co edytor właśnie znalazł, na przykład „SE↓ + SF (CH5)”. Gdy kilka elementów daje tę samą wartość, wybiera najprostszy gest.
- **Jeszcze nie odebrano**: na niektórych urządzeniach kanał dociera dopiero po poruszeniu. Porusz raz każdym drążkiem i każdym przełącznikiem.
- **Wartość wymuszona**: żaden element modelu nie daje odebranej wartości. Sprawdź, czy aparatura jest na tym samym modelu, z tymi samymi ustawieniami.
- **Dźwięki**: aparatura odtwarza swoje komunikaty i sygnały, a edytor swoje. Gdy aparatura jest podłączona, dla elementów już na niej poruszonych nic nie jest odtwarzane. Aby wyciszyć edytor, wyłącz **Play the announcements and the beeps in the editor too** w **Details**; głośnik **Beeps** nadal się zapala.
- **Strony**: trym lub klawisz zmieniający strony na aparaturze nie zmienia ich w edytorze, bo aparatura tego nie wysyła. Zmieniaj je w edytorze strzałkami lub trymami strony Model. Gdy edytor rozpozna przycisk naciśnięty na aparaturze, pokazuje stronę tego przycisku.
- **Przejęcie sterowania**: wyłącz przełącznik **Aparatura**. Dopóki jest włączony, elementu trzymanego przez aparaturę nie da się poruszyć w edytorze.

Potrzebny jest Chrome lub Edge na komputerze albo Chrome 156 (lub nowszy) na Androidzie. Na iPhonie i iPadzie przeglądarka nie odbiera aparatury. Joystick USB modelu musi być w trybie **Classic**, czyli w ustawieniu początkowym EdgeTX.

Sprawdzono z raportami USB obliczonymi przez firmware EdgeTX 2.12.5 skompilowany ze źródeł, czytanymi tak jak Chrome w Windows i Chrome na Androidzie: 216 gestów na quadzie, tiny whoopie, latającym skrzydle, szybowcu i śmigłowcu, wszystkie znalezione.

## Tryb EDIT

W trybie **EDIT** (na czerwono) kliknij to, co chcesz zmienić: ustawienia otwierają się po prawej. Podgląd nadąża za każdą zmianą. Nad ekranem i klawiszami wskaźnik myszy jest ołówkiem w EDIT, a dłonią w TEST.

![Tryb EDIT: ustawienia przycisku SW2](../EN/img/editor_edit.jpg)

### Strony

Kliknij stronę w lewej kolumnie. Po prawej ustawiasz jej nazwę, tytuł, liczbę przycisków w rzędzie, wskaźniki grup i dźwięk. Przyciski **Earlier**, **Later**, **Duplicate** i **Delete** przenoszą, kopiują lub usuwają stronę.

Gdy dodajesz drugą stronę, a nic jeszcze nie zmienia stron, edytor dodaje dwie strzałki do menu Footer (przytrzymać SF, potem SW1 lub SW6) i o tym mówi. Żaden trym nie jest nigdy używany bez twojego wyboru.

**Myszą lub palcem** przeciągnij miniaturę (palcem: długie naciśnięcie, potem przeciągnięcie):

- na inną stronę: obie strony dostają czerwone ramki połączone strzałką ⇄; po puszczeniu edytor proponuje je **zamienić**, stronę **tylko przenieść** albo **powielić** ją za stroną docelową;
- na **Add a page**: pojawia się **+** z „Duplicate at the end”; po puszczeniu strona jest kopiowana na koniec bez pytania;
- z **Ctrl** (Option na Macu) pojawia się **+**: po puszczeniu edytor od razu proponuje **powielić** stronę za stroną docelową.

Gdy palec lub mysz zbliża się do końca listy stron, lista przewija się sama, szybciej przy krawędzi; zatrzymuje się, gdy tylko się oddalisz. Lista zostaje na miejscu, gdy coś zmieniasz lub otwiera się inna strona.

Kopia strony nie przejmuje wyjść przycisków (przełączników logicznych, zmiennych globalnych), które działałyby podwójnie: ustaw je na kopii.

**Take pages from…** pod listą kopiuje strony z innej konfiguracji (pliku z miejsca pracy lub innego pliku). Zaznacz strony: trafią za twoje. Opcja przejmuje też ustawienia ogólne, menu Footer i tabelę stanu. Wyjścia dostają numery wolne tutaj i w modelu EdgeTX; zmienione numery są pokazane.

### Przyciski

Kliknij klawisz lub pole ekranu. Ustawiasz:

- **wyświetlany tekst** lub **piktogram**;
- **komunikat**, do odsłuchania przez ▶ (zob. [Komunikaty głosowe](#komunikaty-głosowe));
- **to, czym steruje przycisk**: przełącznik logiczny lub zmienną globalną. Proponowany numer jest wolny w ustawieniach i w modelu EdgeTX. Tuż poniżej wiersz **Channel** mówi, którym kanałem modelu steruje i jaką wartość wysyła, z przyciskiem do wyboru lub zmiany (zob. [Powiązanie przycisków z kanałami](#łączenie-przycisków-z-kanałami));
- **kolory** po włączeniu i po wyłączeniu;
- **miganie**, tekst po wyłączeniu i stan przy włączeniu aparatury;
- **okno informacyjne**: tekst pokazywany nad wszystkim przy każdym naciśnięciu, podczas gdy przycisk działa, z małym numerem wersji EdgeTX Switcher. Czas jego wyświetlania jest w ustawieniach ogólnych (domyślnie 3 s). W TEST pojawia się jak na aparaturze. W dostarczonym pliku ma je koło zębate menu Footer: to prosty sposób, by zobaczyć na aparaturze zainstalowaną wersję.

Aby sterować tą samą funkcją z dwóch miejsc (dwie strony albo strona i menu Footer), daj dwóm przyciskom poza grupami dokładnie te same wyjścia: stają się **przyciskami połączonymi** i mają jeden wspólny stan, w TEST jak na aparaturze.

### Grupy

Nad ekranem klawisze jednej grupy są zebrane w **dymku**. Grupę można utworzyć na dwa sposoby:

- **uchwyty**: gdy wskaźnik jest nad rzędem lub gdy dymek jest wybrany (dotknij jednego z jego klawiszy), na każdym końcu pojawia się wąski uchwyt, także przy krawędzi rzędu. Przeciągnij go na zewnątrz, aby dodać sąsiedni przycisk, do środka, aby jeden usunąć (na przykład prawy uchwyt grupy SW4–SW6 przeciągnięty na SW5 zostawia SW6 osobno). Na telefonie uchwyty są pod rzędem, połączone z krawędzią dymku cienką kropkowaną linią;
- **długie naciśnięcie** klawisza: wokół niego zapełnia się pierścień. Gdy się zamknie, dotykaj sąsiednich klawiszy, aby dodać je do grupy lub z niej usunąć. **Zielony ptaszek** oznacza klawisz początkowy: dotknij go lub naciśnij Enter, aby potwierdzić. Esc anuluje całe trwające grupowanie.

Rodzaj grupy, RADIO lub EXCLUSIVE, wybiera się w jej ustawieniach.

### Menu Footer, tabela stanu i ustawienia ogólne

Karty u góry prawej kolumny otwierają:

- **Footer** (menu Footer): jego przyciski, elementy, które je pokazują, i długość impulsów;
- **Status** (tabela stanu): jej pola, śledzone kanały, tekst każdej wartości i potwierdzenie przez telemetrię;
- **Global** (ustawienia ogólne): język, elementy zmieniające strony, komunikaty, kolory, blokadę w locie, tryb dotykowy i przełącznik 6-pozycyjny.

W ustawieniach ogólnych i tabeli stanu klawisze bieżącej strony pozostają widoczne z dymkami, jak przy menu Footer. Dotknij jednego, aby go edytować: otwiera się jego strona z tym klawiszem wybranym.

Odnośnik **Default value** przywraca ustawieniu pierwotną wartość.

### Potwierdzenie przez telemetrię

Dron może potwierdzić, że żądany stan jest naprawdę jego stanem: w polu tabeli stanu pojawia się mały zielony ptaszek albo, gdy go nie potwierdza, mały czerwony krzyżyk z komunikatem. Zasadę, to, co dron może potwierdzić, i to, co jest potrzebne po stronie drona i ELRS, opisuje instrukcja skryptu, część [Potwierdzenie przez telemetrię](MANUAL.md#potwierdzenie-przez-telemetrię).

![Karta Status: potwierdzenie przez telemetrię](../EN/img/editor_telemetry.jpg)

Na karcie **Status** włącz **Check the real state of the drone**. Edytor rozpoznaje uzbrojenie i tryb lotu po twoich polach i po blokadzie oraz przygotowuje ich sprawdzanie. Potem w razie potrzeby ustawiasz:

- **wspólny komunikat o braku potwierdzenia**: „Telemetry failure” po angielsku, dostarczony, albo własny;
- **wspólny czas**: czas dany dronowi na odpowiedź, od 0.5 do 20 sekund (na początku 5 sekund);
- dla **każdego sprawdzanego kanału**: oczekiwaną odpowiedź dla każdej wartości (Armed, Disarmed, tryb Angle…), własny komunikat i czas oraz czujnik do odczytu. `FM` podaje tryb lotu; inny czujnik drona podaje liczbę. Czujniki **łącza radiowego** (`RQly`, `TPWR`, `1RSS`…) są na liście osobno: nic nie mówią o dronie;
- **Add a channel…**: można sprawdzać także kanał bez pola; komunikat jest wtedy jedynym znakiem.

Te same ustawienia są też w każdym polu, pod jego wartościami. Gdy zmienia się wartość lub kanał pola, sprawdzanie nadąża. Jeśli nie da się niczego sprawdzić (tryb żółwia, brzęczyk, moc wideo lub tryb PIT z Betaflight), edytor o tym mówi.

Aby z Betaflight tryb lotu przychodził częściej, wyłącz pomiary, których nie używasz. W jego CLI: `set telemetry_disabled_pitch = ON`, `set telemetry_disabled_roll = ON`, `set telemetry_disabled_heading = ON`, `set telemetry_disabled_altitude = ON`, a potem `save`.

Gdy w modelu EdgeTX brakuje czujnika `FM`, jest on dodawany przy zapisie, tak jak inne ustawienia potrzebne EdgeTX Switcher.

**W TEST** dron jest symulowany pod ekranem i w części TEST strony Model: włączony lub wyłączony, a dla każdego sprawdzanego kanału potwierdza lub nie potwierdza. Czas, krzyżyk i komunikat są takie jak na aparaturze.

### Kopiowanie przycisku lub pola

Przycisk można skopiować na inny klawisz, na tej samej stronie, na innej stronie lub w menu Footer. Pole tabeli stanu można skopiować do innego pola.

1. **Naciśnij długo** klawisz albo przycisk lub pole na ekranie: zapełnia się czerwony pierścień.
2. **Przeciągnij** bez odrywania palca: źródło ma czerwoną ramkę, a czerwona strzałka podąża za gestem. Cel ma ramkę z czerwonych kresek i swoją nazwę.
3. Aby trafić na inną stronę, zatrzymaj się na chwilę na jej miniaturze: otworzy się (przy końcu lista stron przewija się sama). Dla menu Footer zatrzymaj się na chwilę na jego przycisku u góry kolumny.
4. **Puść** nad celem: kopia jest pokazana z jej wartościami (tekst, komunikat, kolory), które możesz zmienić. Cel może być pusty lub już zajęty: obowiązują nowe wartości.
5. **Enter** lub **Copy** potwierdza; **Esc** lub **Cancel** rezygnuje.

W oknie kopiowania niczego nie wpisuje się kodem:
- **tekst** się wpisuje albo zastępuje piktogramem przez **Pictogram…**;
- **kolory** wybiera się z palety;
- **to, czym steruje przycisk**, jest na początku puste. Dodaj wyjścia przez **+ Logical switch** lub **+ Global variable** (proponowany jest wolny numer) albo kliknij **Take those of the copied button**. Bez wyjścia przycisk niczym nie steruje.

Kopia w miarę możliwości zachowuje rodzaj skopiowanego przycisku:
- w menu Footer klawisz docelowy **przyjmuje rodzaj skopiowanego przycisku**: chwilowy (MOMENTARY) lub nie;
- strona nie ma przycisków chwilowych: przycisk chwilowy skopiowany na stronę staje się tam zwykłym przyciskiem;
- opcja, która nie może tam działać, jest pomijana, a okno o tym mówi (na przykład TEXT_OFF na klawiszu grupy);
- **kłódka** (opcja LOCK) przechodzi na klawisz docelowy, jeśli może on ją mieć (pojedynczy przycisk): znika z pierwotnego przycisku, bo jest tylko jedna kłódka. W przeciwnym razie zostaje na pierwotnym przycisku.

**Copy** jest wyszarzony tylko przy kopii, która naprawdę nie może działać, na przykład dwa przyciski tej samej grupy z tymi samymi wyjściami. Problem jest pokazany na czerwono.

Na klawiszu strony puszczenie bez przeciągania po zapełnieniu pierścienia rozpoczyna grupowanie (zob. „Grupy”).

### Cofanie zmiany

Przyciski **Undo** i **Redo** u góry cofają lub ponawiają zmianę po zmianie. Są te same na stronie Buttons i na stronie Model, w kolejności twojej pracy: każdy krok otwiera stronę i część, w której dokonano zmiany, i ją nazywa. Działają też po zapisie: zestaw trzeba wtedy zapisać ponownie. Otwarcie lub import innego zestawu opróżnia tę listę; wcześniejsze wersje zostają w **Histories**.

## Komunikaty głosowe

Pod polem **Announcement** przycisku edytor pokazuje stan pliku dźwiękowego w miejscu pracy:

- ✓ i jego format, gdy aparatura go czyta;
- ⚠ gdy brakuje go w miejscu pracy;
- ⚠ gdy aparatura nie czyta jego formatu, z odnośnikiem **Convert…**.

Aparatura czyta pliki WAV mono, PCM 16 bitów przy 8, 16 lub 32 kHz albo A-law lub µ-law przy 8 kHz.

**Choose a sound…** otwiera plik z komputera: WAV, MP3, M4A lub dowolny format czytany przez przeglądarkę.

1. Jeśli aparatura nie czyta tego formatu, dźwięk jest zamieniany na WAV mono 16 bitów przy 32 kHz. Posłuchaj wyniku przed skopiowaniem.
2. Proponowana nazwa jest oczyszczana: litery bez znaków diakrytycznych, cyfry, `_` i `-`. Pełna ścieżka ma najwyżej 42 znaki.
3. **Copy into /SOUNDS/…** zapisuje plik w folderze komunikatów struktury, a potem go odczytuje. Istniejący plik nigdy nie jest zastępowany bez twojej zgody.

Jeśli przeglądarka nie może zapisywać w miejscu pracy, dźwięk jest pobierany: skopiuj go samodzielnie.

## Tryb dotykowy i górny pasek

W **General settings > Touch mode** włącz dotykanie pól (`TOUCH = ON`) i, jeśli chcesz, trymy rysowane przez widżet (`TRIMS = ON`). Tryb dotykowy jest proponowany dla aparatur z ekranem dotykowym.

Karta **Bar** (górny pasek) jest zawsze dostępna. Jej przełącznik **Touch mode (TOUCH)** u góry włącza lub wyłącza tryb dotykowy; gdy jest wyłączony, karta wyjaśnia, że wirtualny pasek nie jest używany. Przy włączonym trybie dotykowym ustawiasz:

- wskaźnik pokazuje zajęte miejsce na szerokości paska;
- każda strefa ma swoją szerokość (− i +), miejsce (← i →) i ustawienia;
- **Add a zone** dodaje nową: strona, godzina, stan aparatury, wartość, stoper, tekst, stan przełącznika;
- **Import from the model (.yml)** przejmuje prawdziwy górny pasek modelu EdgeTX (`.yml`). Widżety, których pasek nie może odtworzyć, stają się oznaczonymi strefami tekstu.

W TEST podgląd pokazuje widok trybu dotykowego; kliknięcie strefy „state of a switch” zmienia jej stan, kliknięcie strefy strony zmienia stronę.

## Aparatury z przełącznikiem 6-pozycyjnym

> ⚠️ **Eksperymentalne**: tego trybu nie wypróbowano jeszcze na prawdziwej aparaturze.

Dla TX16S MK II i MK I, T16 i T18 wybierz aparaturę z listy. W **General settings > 6-position selector** włącz **The 6 positions are the buttons**:

- źródłem przełącznika jest zwykle `6POS`;
- przełącznik „zastosuj pozycję” jest opcjonalny, na przykład `SH_`;
- każda strona ma tylko jedną grupę RADIO, bez menu Footer i kłódki; edytor zgłasza każdą różnicę.

W TEST klawisze oznaczają sześć pozycji. Wybranie pozycji już ustawionej nic nie robi, jak na aparaturze. Dioda pozycji świeci na biało, żółty znacznik pokazuje pozycję, gdy nie jest to aktywny przycisk, a przycisk **Apply the position** symuluje przełącznik `SIXPOS_APPLY`.

Profile uwzględniają ten przełącznik: jedna grupa wyboru na stronę, bez pojedynczego przycisku.

## Sprawdzanie

U góry wskaźnik ✅ potwierdza, że aparatura przyjmie plik. W przeciwnym razie pokazuje liczbę błędów: kliknij, aby je zobaczyć. Komunikaty są takie jak w aparaturze, w języku pliku. Punkty „to check” nie blokują zapisu.

Liczba dotyczy całego zestawu i jest taka sama na stronie Buttons i na stronie Model. Panel opisuje pokazaną stronę; wiersz („Model page: …” lub „Buttons page: …”) prowadzi do punktów drugiej.

Gdy zestaw ma model EdgeTX, panel pokazuje także jego stan:

- gotowy albo liczba ustawień, które zostaną uzupełnione przy zapisie;
- ustawienia zrobione ręcznie, które przeszkadzają, przy danym przycisku, na przykład przełącznik logiczny ustawiony na AND;
- zasoby modelu: użyte przełączniki logiczne z 64, użyte zmienne globalne, z ostrzeżeniem w pobliżu granic.

## Miejsce pracy i zestaw

Edytor zawsze pracuje na **jednym zestawie**, zestawie jednego modelu:

| Część | Plik na karcie |
| --- | --- |
| EdgeTX Switcher (skrypt i widżet) | `/SCRIPTS/SWPAGE/`, `/SCRIPTS/FUNCTIONS/swpage.lua`, `/WIDGETS/SwPage/`, `/WIDGETS/SwPgNum/` |
| Plik przycisków | `/SCRIPTS/SWPAGE/<model>.txt` |
| Model EdgeTX | `/MODELS/<file>.yml`, ten z nazwą modelu |
| Ustawienia aparatury | `/RADIO/radio.yml` |
| Używane pliki | obrazek modelu (`/IMAGES/`), zapowiedzi przycisków i funkcji specjalnych (`/SOUNDS/`), skrypty funkcji specjalnych, LED i mikserów razem z dźwiękami, które wymieniają, i plikami, które otwierają, widżety Lua ekranów |

Ten zestaw pochodzi z jednego miejsca, **miejsca pracy**: struktury Companion albo aparatury podłączonej przez USB. Jest pokazane u góry obu menu, ze stanem „everything is saved” albo „changes not saved”.

Trzy proste zasady:

- **Save** zapisuje cały zestaw w miejscu pracy;
- **Export a copy to…** zapisuje cały zestaw gdzie indziej (aparatura, inna kopia): miejsce pracy się nie zmienia;
- **Import** bierze zestaw z innego miejsca albo z pełnej kopii zapasowej i od razu zapisuje go w miejscu pracy: potem nie ma już nic do zapisania.

Dzięki temu nic nigdy nie jest kopiowane w połowie: po skopiowaniu aparatura zawiera dokładnie to, co pokazuje edytor.

**Podczas odczytu lub zapisu** okno pozostaje na wierzchu:
- przy odczycie mówi, że nic nie jest zapisywane;
- przy zapisie czerwony pasek przypomina **„Do not unplug the radio and do not close this page.”** (nie odłączaj aparatury i nie zamykaj tej strony); widać zapisywany plik i jego numer oraz pasek postępu; reszta narzędzia jest zablokowana;
- na końcu wynik zostaje do naciśnięcia **OK** (lub Enter): liczba plików zapisanych i odczytanych ponownie, folder kopii zapasowych i przypomnienie, by wysunąć aparaturę przed odłączeniem. W razie niepowodzenia to samo okno mówi dokładnie, w jakim stanie są pliki: nic nie zapisano, wszystko przywrócono albo, jeśli aparaturę odłączono, które trzeba jeszcze przywrócić (zob. [Gdy zapis zostanie przerwany](#gdy-zapis-zostanie-przerwany)).

![Okno zapisu w aparaturze](../EN/img/editor_busy.jpg)

## Otwieranie i importowanie

Przycisk **Open · Import** ma trzy pola:

![Menu Open · Import](../EN/img/editor_open.jpg)

| Pole | Możliwości |
| --- | --- |
| 📂 **Open** (zmienia miejsce pracy) | **Open a working place…**: struktura albo aparatura; odczytywany jest cały zestaw. **Open another model of …**: inny model z tego samego miejsca pracy. **New file**: inny plik przycisków (pusty, przykład albo profil). |
| 📥 **Import** (zachowuje miejsce pracy) | **Import from…**: zestaw aparatury podłączonej przez USB albo innej kopii. **Import a complete backup…**: plik `.tar.gz` zrobiony przez edytor albo kopia `.etx` z Companion. **Import a lone buttons file (.txt)…**. **Read … again**: ponownie wczytuje całe miejsce pracy i porzuca niezapisane zmiany. |
| 🕒 **Histories** (powrót) | **Buttons**: wersje pliku przycisków przechowywane na tym urządzeniu. **EdgeTX model**: wersje modelu. **Automatic copies**: przywraca pliki miejsca pracy sprzed jednego z 5 ostatnich zapisów. Zob. [Historie](#historie). |

Przy wyborze folderu okno proponuje jednym kliknięciem **ostatnie miejsca** (5); ołówek zmienia ich nazwę (na przykład „TX15”), krzyżyk je usuwa z listy. **Choose a folder…** dodaje nowe.

Przed importem edytor pokazuje wiersz po wierszu, co się zmienia: plik przycisków, model (z częściami, które się zmieniają), ustawienia aparatury (każde zmieniane ustawienie słowami: wartość obecna → wartość importowana), używane pliki. Część, której brak w źródle, zostaje: na przykład kopia `.etx` z Companion nie ma pliku przycisków.

Przycisk **Import and write into …** od razu zapisuje importowany zestaw w miejscu pracy, tak jak **Save**: kopia tego, co jest zastępowane, ponowny odczyt, a poprzednia wersja zostaje w historii. Nie ma już nic do zapisania. Przeglądarka, która nie może zapisywać w folderze, zachowuje importowany zestaw w edytorze; zapisują go **Export a copy to…** albo **Complete backup**.

## Zapis i eksport

Przycisk **Save · Export** daje cztery możliwości. Pomarańczowa kropka na nim oznacza zmiany jeszcze niezapisane, w przyciskach lub w modelu.

![Menu Save · Export](../EN/img/editor_export.jpg)

| Wybór | Skutek |
| --- | --- |
| **Save** (Ctrl+S) | Zapisuje cały zestaw w miejscu pracy. |
| **Export a copy to…** (Ctrl+Shift+S) | Zapisuje cały zestaw w innym folderze: w aparaturze podłączonej przez USB albo w innej kopii. Miejsce pracy się nie zmienia. |
| **Complete backup (.tar.gz)** | Tworzy jeden plik z całym zestawem, ułożonym jak na karcie SD, do przechowania albo późniejszego importu. Pole wyboru dodaje całą kartę miejsca pracy (wszystkie modele, dźwięki, obrazki). |
| **Duplicate for another craft…** | Kopiuje model i jego plik przycisków pod inną nazwą, w miejscu pracy: drugi dron z tymi samymi ustawieniami. Oryginał się nie zmienia. Aparatura doda nowy model do swojej listy przy następnym uruchomieniu. Numer odbiornika jest kopiowany: przy „Model Match” w ELRS zmień go w aparaturze, jeśli każdy model ma własny. |

**Przed zapisem** edytor:

1. **sprawdza w Internecie, czy jest aktualny.** Jeśli istnieje nowsza wersja, proponuje najpierw aktualizację: strona wczytuje się ponownie, a praca wraca taka, jaka była, razem ze zmianami. Bez połączenia i tak zapisuje i informuje o tym („version not checked”);
2. **porównuje każdą część** z miejscem docelowym i pokazuje jeden wiersz na część: EdgeTX Switcher (już aktualny, zainstalowany albo zaktualizowany z jednej wersji do drugiej), plik przycisków, model (z częściami, które się zmieniają, i tym, co uzupełnia tam EdgeTX Switcher), ustawienia aparatury, używane pliki (nowe, zastąpione, takie same). Jeśli wszystko jest już takie samo, nic nie jest zapisywane i jest to powiedziane.

**Zasady zapisu:**

- modelem docelowym jest ten o tej samej nazwie; jeśli jego plik jest tam już zajęty przez inny model, nic nie jest zapisywane;
- ustawienia aparatury nigdy nie są kopiowane do aparatury innego typu (na przykład z TX15 do TX16S): jest to powiedziane, a docelowe zostają;
- **to, co należy do danej aparatury, zawsze w niej zostaje**: kalibracja drążków, napięcie baterii, moduł wewnętrzny i wybrany model nigdy nie są zastępowane danymi innej aparatury. Jeśli miejsce docelowe nie ma jeszcze `radio.yml`, zapisywana jest kalibracja z edytora: jest to powiedziane i trzeba ją sprawdzić w aparaturze;
- **ustawienia, od których zależy lot, są wskazywane**, gdy się zmieniają: uzbrajanie (i wszystko, co nim steruje), gaz, drążki, trymery, moduł radiowy, funkcje specjalne działające na kanały, ostrzeżenia przy starcie. Sprawdź je na ziemi, bez śmigieł;
- jeśli miejsce docelowe ma starszy EdgeTX niż model, zapis wymaga zaznaczenia pola: tamta wersja pomija ustawienia, których nie zna;
- plik używany, ale nieznaleziony (dźwięk, obrazek, skrypt, motyw) jest wymieniany przed zapisem;
- ustawienia aparatury są porównywane jedno po drugim. Gdy są takie same, a tylko plik jest zapisany inaczej (na przykład przez Companion), nic nie jest zapisywane. Gdy miejsce docelowe ma ustawienia, których edytor nie zna (tło, zapowiedź startowa zmieniona w aparaturze), każde jest pokazane słowami i wybierasz: **Replace with the settings of the editor** albo **Keep the settings of the destination**. Nic nie jest wybrane z góry: zapis czeka na twój wybór. Zmiany zrobione w samym edytorze (część Radio settings) są zapisywane bez pytania;
- przed zapisem zastępowane pliki trafiają do archiwum `.zip` w `/SCRIPTS/SWPAGE/BACKUP/` w miejscu docelowym (przechowywanych jest 5 ostatnich);
- plik, który zmienił się od pokazania listy (przez aparaturę albo Companion), nigdy nie jest nadpisywany: nic nie jest zapisywane, a zapis trzeba zacząć od nowa;
- każdy plik jest po zapisie odczytywany; w razie niepowodzenia każdy plik jest przywracany;
- folder nierozpoznany jako karta EdgeTX można mimo to użyć: jest wtedy traktowany jako katalog główny.

![Potwierdzenie kopii do aparatury](../EN/img/editor_copy.jpg)

Potem wysuń kartę i **uruchom aparaturę ponownie** albo wybierz model jeszcze raz.

### Gdy zapis zostanie przerwany

Odłączony kabel, rozładowana bateria, zamknięta aplikacja: jeśli zapis zatrzyma się w połowie, edytor zauważy to przy następnym otwarciu tego miejsca pracy. Wymienia dane pliki i proponuje **Put back as before**, z automatycznej kopii. Nie lataj z tą aparaturą, dopóki nie zostanie to zrobione.

**Bez zapisu w folderze** (telefon, Firefox): miejsce pracy jest tylko do odczytu; użyj **Complete backup**, a potem skopiuj zawartość na kartę SD.

> ⚠️ Po każdej zmianie wypróbuj każdy przycisk w aparaturze, bez śmigieł.

## Model EdgeTX

Plik modelu (`/MODELS/*.yml`) zawiera ustawienia potrzebne EdgeTX Switcher. Edytor uzupełnia je w modelach, które noszą nazwę pliku:

| Ustawienie | Co jest zapisywane |
| --- | --- |
| Przyciski od SW1 do SW6 | 2POS, bez grupy, kolory sterowane przez skrypt (Allow Lua override). |
| Przełączniki logiczne wyjść | Tworzone, jeśli ich brak: Sticky, Persistent. |
| Przełącznik logiczny blokady (`LOCK_TOUCH`) | Tworzony, jeśli go brak: Sticky, nietrwały. |
| Funkcje specjalne | „Run the script swpage” i „No Touch” podczas blokady, jeśli ich brak. |
| Czujnik `FM` (tryb lotu) | Dodawany, jeśli go brak, gdy czyta go potwierdzenie przez telemetrię, a moduł to ELRS lub Crossfire. |
| Trymery wymienione w pliku (`PAGE_PREV`, `PAGE_NEXT`, `SWITCH` menu Footer) | Wyłączane w fazach lotu, aby nie przesuwały już drążka przy każdym naciśnięciu. Potwierdzenie zaznacza to na pomarańczowo, z nazwą trymera. W samolocie, szybowcu lub śmigłowcu wybierz raczej strzałki menu Footer. **Trymer, którego nie wymienia żaden wiersz, nigdy nie jest ruszany**: zostaje do latania. |

**Zasady:**

- zmieniają się tylko te ustawienia; reszta pliku zostaje dokładnie taka, jaka jest;
- ustawienie zrobione ręcznie nigdy nie jest zmieniane: na przykład przełącznik logiczny użyty inaczej jest zgłaszany i zostaje bez zmian;
- plik jest po zmianie odczytywany ponownie; przy najmniejszej wątpliwości nie jest zapisywany;
- zapisywane są tylko modele EdgeTX w wersjach od 2.10 do 2.12; inne zostają bez zmian, z komunikatem.

Te ustawienia są robione przy każdym zapisie i każdej kopii, w modelu zestawu.

Pliki zapisane przez Companion (teksty bez cudzysłowów, ustawienia innej aparatury) są normalnie odczytywane, zmieniane i zapisywane: aparatura czyta je bez kłopotu.

> ⚠️ **Z EdgeTX Companion**: zapisanie starej kopii modelu w aparaturze usuwa te ustawienia. Najpierw odczytaj aparaturę w Companion albo zaimportuj ją do edytora.

## Łączenie elementu sterującego z potrzebą

Część **Connect** na stronie Model pokazuje aparaturę, to, co robi każdy element sterujący, i kable między nimi. Nie musisz sam robić przełączników logicznych: wybierasz element, potem to, co ma robić; edytor zapisuje potrzebne przełączniki logiczne, miksery, wejścia, funkcje specjalne lub timer. To zwykłe ustawienia EdgeTX, czytelne w aparaturze i w Companion.

![Connect: aparatura, ustawienia modelu i kable między nimi](../EN/img/editor_wire.jpg)

### Co jest pokazane

**Strony.** Strona **0** zawiera elementy sterujące aparatury: przełączniki, przyciski chwilowe, potencjometry, suwaki, przełącznik 6-pozycyjny, trymery i diody LED drążków. Następne strony to strony twoich przycisków: obraz zbliża się do klawiszy i ekranu, a widać tylko ustawienia danej strony. Narysowana jest aparatura wybrana w edytorze; jej elementy są na swoich miejscach i ruszają się razem z testem. Gdy aparatura ma elementy z tyłu (TX16S MK3, GX15, GX10, T22, V12, PA01, ST16), mniejszy **widok z tyłu** pokazuje je pod aparaturą: lewa i prawa strona są tam zamienione, jak po odwróceniu aparatury.

**Kable.** Każde ustawienie modelu ma kolor. Kabel jego głównego elementu jest gruby; kable innych potrzebnych elementów, sygnałów i LED są cieńsze, każdy z własnym kreskowaniem. Dotknij ustawienia albo elementu: zostają tylko związane z nim kable. **All the links** pokazuje wszystkie.

**Położenia.** Pod każdą nazwą znaki mówią, w jakim położeniu mają być elementy: `SB↓ + SF↓` dla trybu żółwia, `S1 < −90 %` dla potencjometru. **OFF:** przed położeniami oznacza element, który wyłącza zamiast włączać: `OFF: SB− + SF↓` wyłącza airmode, który poza tym jest włączony. Gdy ustawienie jest wybrane, te położenia pojawiają się też na aparaturze, obok nazwy każdego elementu.

**Wartości.** Gdy wybrane jest ustawienie, **What each position gives** pokazuje wysyłaną wartość w µs, tekst komórki tabeli stanu i zapowiedzi, z przyciskiem do odsłuchu. Gdy wybrany jest element, **Role of each position** mówi, co robi każde jego położenie, dla wszystkich ustawień, które go używają. Wartości oblicza mikser modelu, z granicami i kierunkiem wyjścia: żadna nie jest odgadywana z nazwy.

**Wyciszanie zapowiedzi.** Przełącznik `MUTE` z pliku przycisków ma własną kartę. Słowa „except SC−” po zapowiedzi lub sygnale mówią, w którym położeniu nie są słyszalne.

**This channel is for.** Nazwa kanału może pasować do kilku funkcji: kanał o nazwie `OSD` może wybierać profil OSD albo ukrywać OSD. Jeśli wysyła trzy wartości, wybiera profil. Jeśli wysyła tylko dwie, edytor pokazuje wartości i pyta, co kanał robi; **This channel is for** zmienia odpowiedź. Odpowiedź jest przechowywana na tym urządzeniu, dla tego modelu.

**Read** pokazuje wszystko i niczego nie zmienia. **Write** pozwala łączyć i ustawiać.

### Łączenie

**Zanim zaczniesz**, podaj, jaki to model (dron, samolot, szybowiec, śmigłowiec, samochód, łódź) i jaki kontroler lotu (Betaflight, INAV, ArduPilot, Rotorflight albo żaden): zmienia to przycisk po prawej stronie **Sheets to print…**. Lista potrzeb i teksty się dostosowują. Ten wybór jest przechowywany na tym urządzeniu, dla każdego modelu. Plik `RADIO/radio.yml` jest niezbędny: podaje typ każdego przełącznika.

Trzy sposoby łączenia:

- dotknij elementu, potem **Connect … to…**, i wybierz, co ma robić;
- albo **Another need…**, potem dotknij jednego z obrysowanych elementów, tych odpowiednich; **Choose from a list…** podaje te same, strona po stronie;
- albo przeciągnij kabel od elementu do ustawienia.

Potrzeba dodana przez **Another need…** pozostaje widoczna w trybie Write do zamknięcia edytora. W modelu jest zapisywana dopiero po połączeniu; inaczej wraca na listę. Ostatnie na liście, pod **Your own**, noszą nadaną przez ciebie nazwę.

Element upuszczony na ustawienie, które już jakiś ma, nigdy nie jest przyjmowany bez pytania: **Both together** (potrzebne są oba) albo jeden **zamiast** drugiego.

**Przyciski stron.** Na swojej stronie grupa przycisków łączy się jak przełącznik. Można też wybrać wolny klawisz: edytor tworzy przycisk albo, dla wyboru z kilkoma położeniami, grupę przycisków, po czym je łączy. Przyciski, które jeszcze niczym nie sterują, mają przerywany obrys. **Undo** cofa za jednym razem przycisk i jego połączenie.

**Trymery.** Każda strona trymera jest przyciskiem chwilowym. Trymer, który nadal ustawia neutrum swojego drążka, mówi o tym: **Switch off its setting of the neutral** udostępnia go.

### Ustawianie

Pod aparaturą zdanie mówi, co robi połączenie. **This control gives:** mówi, czy włącza, czy wyłącza, i odwraca to. Edytor rozpoznaje to po tekstach i zapowiedziach tabeli stanu, po nazwie przycisku lub wierszy („OFF”, „CUT”…), a potem po wysyłanej wartości. Zależnie od elementu wybierasz działające położenie, opcję każdego położenia albo sposób naciskania (trzymanie, jedno naciśnięcie, trzymanie przez sekundę, długie naciśnięcie). Dla potencjometru wybierz działającą stronę, **When turned up** albo **When turned down**, a potem granicę; aktywna strefa jest narysowana.

**Zabezpieczenia.** Połączenie może działać tylko pod warunkami: gaz na dole lub w neutrum, przy trzymanym przycisku chwilowym, model uzbrojony lub rozbrojony, łączność działa, inny przełącznik w danym położeniu albo wartość telemetrii powyżej lub poniżej liczby. Najpierw proponowane są warunki najprzydatniejsze dla danej potrzeby.

**Dźwięki, wibracja i LED.** Dla każdego stanu ustawienia: 1, 2 lub 3 powtarzane sygnały, zapowiedź z karty SD, dźwięk aparatury, wibracja albo kolor LED. Podążają za ustawieniem: gdy zmienia się jego element, zmieniają się razem z nim; gdy połączenie jest usuwane, znikają.

**Try it.** Ramka **Try it** zawiera elementy potrzebne ustawieniu. Pokazuje wynik, a gdy nic się nie dzieje, powód („Refused: the throttle is not low”). Dla ograniczenia gazu lub odcięcia silnika pokazuje gaz naprawdę wysyłany obok położenia drążka: drążek na 100 %, wysłano 80 %. To ten sam test co w TEST i na stronie Buttons.

**W kontrolerze lotu.** Wiersz podaje, co jeszcze trzeba ustawić: tryb i zakres w Betaflight, INAV lub Rotorflight („ARM on AUX 1, from 1500 to 2100”) albo parametry ArduPilot (`RC7_OPTION`, `FLTMODE1`…).

**Change the control** zachowuje kanał, opcje, warunki i dźwięki. **Disconnect** usuwa to, co zapisało połączenie. **Undo** cofa zmianę po zmianie. Nic nie jest zapisywane w aparaturze przed **Save**.

### Uzbrajanie

Połączenie **Arm** (albo **Enable the motor** dla modelu bez kontrolera lotu) stosuje cztery zasady:

- uzbraja przy przestawieniu przełącznika, jeśli w tej chwili spełnione są wszystkie warunki;
- nigdy nie uzbraja samo, gdy gaz opada;
- nie uzbraja, gdy aparatura jest włączana z przełącznikiem już w położeniu uzbrojenia;
- cofnięcie przełącznika zawsze rozbraja, od razu, bez żadnego warunku.

Te zasady sprawdzono z oprogramowaniem EdgeTX 2.12.5. Kontroler lotu zachowuje własne zabezpieczenia.

### Ustawienia już obecne w modelu

Kanał ustawiony ręcznie, w aparaturze lub w Companion, ustawia się tu jak inne: element, położenie, granica, warunki, wysyłana wartość, nazwa, sygnały, dźwięki i LED. **Zmieniane jest tylko to, co zmienisz**, tam, gdzie jest zapisane; cała reszta modelu zostaje bez zmian. Przełącznik logiczny używany także gdzie indziej nie jest ruszany: edytor robi jego kopię.

Uzbrajanie zrobione ręcznie edytor wypróbowuje i wskazuje przypadki, w których uzbroiłoby bez oczekiwanego ruchu. **Correct these points…** zapisuje je według czterech zasad powyżej, z tymi samymi wartościami, tą samą nazwą, tymi samymi sygnałami i tymi samymi opóźnieniami, po pokazaniu stanu przed i po. **Name each position…** robi to samo dla przełącznika wysyłanego wprost na kanał, na przykład trybów lotu.

Przyciski ustawiające zmienną globalną, na przykład ograniczenie gazu, pokazują wartość, którą każdy daje, do zmiany na miejscu. Miksery skrzydeł, krzywe i fazy lotu zostają w innych częściach strony Model. **See what the editor writes** albo **See the lines of this setting** prowadzi do każdego ustawienia.

### Skrypty Lua modelu

Model może uruchamiać inne skrypty Lua niż skrypt EdgeTX Switcher, napisane przez ciebie lub kogoś innego: z funkcji specjalnej **Lua script** (`/SCRIPTS/FUNCTIONS/`) albo jako skrypt miksera (`/SCRIPTS/MIXES/`). Edytor czyta ich pliki w zestawie lub w miejscu pracy i wypróbowuje je w tle: każdy element aparatury jest poruszany, sam, a potem z innym, a edytor zapisuje, co skrypt mówi lub robi.

- **Na karcie ustawienia** wiersz podaje zapowiedzi każdego położenia: `annonc: ↑ osd1 · − osd2 · ↓ osd3, except SC−`. W tabeli **What each position gives** można ich posłuchać.
- **Przy elemencie** **Role of each position** wymienia skrypty, które go używają, co mówią i jakich zapowiedzi ten element im nie pozwala wypowiedzieć.
- **Lua scripts of the model**, niżej, wymienia skrypty z ich funkcją specjalną i to, co jest nie tak: brak pliku, błąd i numer wiersza, skrypt, który nigdy się nie kończy, albo o jeden skrypt za dużo (aparatura uruchamia najwyżej dziewięć, razem ze skryptami mikserów i LED).
- Tego, co skrypt robi z pomiarem telemetrii, czasem lub wartością obliczoną, edytor nie opisuje szczegółowo: podaje nazwy tego, co skrypt odczytuje.

Te skrypty należą do zestawu: są zapisywane i kopiowane z modelem, tak jak dźwięki, które wymieniają, i pliki, które otwierają. W części **TEST** działają i słychać ich zapowiedzi.

Widżety i narzędzia (menu **SYS**) niczym w modelu nie sterują: nie są tu pokazane. Skryptu dostarczonego tylko w postaci skompilowanej (`.luac`) nie można odczytać.

### Arkusze do druku

**Sheets to print…** umieszcza wszystkie połączenia na jednym lub kilku poziomych arkuszach A4, bez aparatury: rząd elementów, co robią, wysyłane wartości, sygnały i dźwięki; potem każda strona przycisków z tekstem jej klawiszy. Każde połączenie ma numer na obu końcach.

![Arkusz w kolorze: elementy pośrodku, to, co robią, u góry i u dołu](../EN/img/editor_wire_print.jpg)

Wybierz strony, potem **In colour** albo **In shades of grey**. W szarości połączenia różnią się odcieniem, grubością, kreskowaniem i pustą linią. **Print** otwiera drukowanie urządzenia; **Save as PDF** umieszcza wszystkie arkusze w jednym wektorowym pliku PDF: ostrym w każdym rozmiarze, z tekstami, które można wyszukiwać i kopiować.

## Łączenie przycisków z kanałami

Przycisk steruje przełącznikiem logicznym albo zmienną globalną; aby zadziałać na drona, to wyjście musi trafić na **kanał**. Edytor pokazuje te połączenia i zapisuje je, bez przechodzenia przez Companion.

**Przy przycisku.** W EDIT, pod „What the button drives”, wiersz **Channel** podaje sterowany kanał i wysyłaną wartość (na przykład „CH9: 1500 µs”) albo na pomarańczowo „Acts on nothing in the model”. **Link…** wybiera kanał i wartość każdego stanu; **Change…** zmienia je lub usuwa (**Unlink**).

**Wszystko naraz.** **Link automatically…** proponuje wolny kanał dla każdego elementu, który jeszcze na nic nie działa. Zmieniasz kanał albo wybierasz „do not link”, potem potwierdzasz. Ten przycisk jest proponowany po utworzeniu profilu, w panelu sprawdzania strony Buttons i w części **Buttons and channels** modelu (w Write).

- Proponowane kanały są wolne i wysyłane przez moduł, od CH6 w górę. **CH5 (AUX1) nigdy nie jest proponowany**: to kanał uzbrajania w ELRS i większości kontrolerów lotu.
- Grupa wyboru zajmuje jeden kanał, z jedną wartością na przycisk: −100, 0 i 100 % dla trzech przycisków.
- Trymer drążka nie działa na te kanały.
- Kanał ustawiony ręcznie w inny sposób (na przykład ogranicznik gazu) jest opisywany, nigdy nie zmieniany: prowadzi do niego **See the channel**.
- Połączenie czeka w edytorze; **Save** zapisuje je z całym zestawem.

Część **Buttons and channels** modelu wymienia każdy element, strona po stronie, z jego kanałami, wartościami w µs i innymi skutkami (funkcje specjalne, fazy lotu). Wartości są obliczane mikserem aparatury, przy drążkach na dole, pośrodku i na górze.

**Zakresy dla kontrolera lotu.** Na dole tej części tabela podaje, dla każdego kanału od AUX1 w górę, zakres do wpisania dla każdego stanu w zakładce Modes w Betaflight lub INAV. Wskazuje dwa stany leżące zbyt blisko siebie i granice ELRS: CH5 wysyła 2 położenia; kanały od CH6 do CH11 wysyłają 6 w trybie Hybrid i 64 lub więcej w trybie Wide.

![Buttons and channels: każdy element, jego kanał i zakresy](../EN/img/editor_links.jpg)

## Kontrola na ziemi

Część **Ground check** modelu to arkusz do odhaczania, zrobiony z samego modelu: drążki i trymery, uzbrajanie (jak uzbroić, co rozbraja, czy da się uzbroić z podniesionym gazem), przełączniki i potencjometry, każdy przycisk EdgeTX Switcher, inne kanały, utrata sygnału. Każdy wiersz podaje oczekiwaną wartość w µs.

1. Zdejmij śmigła i otwórz monitor kanałów w aparaturze albo zakładkę **Receiver** w Betaflight.
2. Zrób to, co mówi wiersz, i porównaj; odhacz go, jeśli się zgadza.
3. **Print** daje arkusz na papierze.

Odhaczenia są przechowywane dla tego modelu, na tym urządzeniu. **Gdy zmienia się ustawienie, trzeba powtórzyć tylko związane z nim wiersze**: tracą odhaczenie i stają się pomarańczowe. Panel sprawdzania przypomina, jak daleko doszedłeś. Jeśli niektóre zmiany nie są jeszcze zapisane, arkusz o tym mówi: aparatura nie ma jeszcze tych ustawień.

> ⚠️ Arkusz pomaga niczego nie zapomnieć; nie zastępuje prawdziwej próby na aparaturze i dronie.

![Arkusz kontroli na ziemi](../EN/img/editor_ground.jpg)

## Odczyt całego modelu EdgeTX

Przycisk **Model** na górnym pasku albo **Read an EdgeTX model** na ekranie powitalnym otwiera stronę **Model**: wszystkie ustawienia modelu EdgeTX zwykłymi słowami oraz ustawienia aparatury. Na tej stronie ten sam przycisk nazywa się **Buttons**: przywraca konfigurację przycisków taką, jaka była (Esc także); otwarty model i jego oczekujące zmiany tam zostają.

![Strona Model: kanał CH5 i to, co nim steruje](../EN/img/editor_model.jpg)

**Pokazany model** to model zestawu: model EdgeTX o nazwie pliku przycisków, w miejscu pracy (albo zaimportowany). Jego nazwa i plik są na górnym pasku (na komputerze) i w panelu sprawdzania. Jest pokazany **tak, jak zapisze go zapis**: to, co EdgeTX Switcher dodaje dla twoich przycisków (przełączniki logiczne, skrypt, ekran widżetu…), już tam jest, ze znakiem „EdgeTX Switcher”. Plik `RADIO/radio.yml` zestawu podaje typ każdego przełącznika (2 lub 3 położenia, chwilowy) i nazwę potencjometrów. Aby otworzyć inny model albo zaimportować model z aparatury, użyj **Open · Import** z górnego paska: to samo menu co na stronie Buttons.

**Przyciski górnego paska**, widoczne nawet na dole strony:

- **Write / Read**, tuż za nazwą modelu, przycisk o dwóch stronach; pozostałe przyciski są w tej samej kolejności co na stronie Buttons. Obowiązujący tryb jest skrócony do pierwszej litery: **R** na zielonym w Read, **W** migające na czerwono w Write. Druga strona nosi pełną nazwę trybu, który wybiera kliknięcie. Na telefonie widać tylko dwie litery. W **Read** niczego nie można zmienić; **Write** pozwala zmieniać przełączniki logiczne, miksery, wejścia, wyjścia, krzywe, fazy lotu, zmienne globalne, funkcje specjalne, ekrany, timery, ustawienia modelu, moduły, czujniki i ustawienia aparatury (zob. niżej);
- **Undo** i **Redo**: te same co na stronie Buttons (zob. [Cofanie zmiany](#cofanie-zmiany));
- **sprawdzanie**: zielony znacznik, gdy wszystko jest w porządku, w przeciwnym razie liczba punktów do sprawdzenia. Podpowiedź podsumowuje; kliknięcie otwiera szczegóły: punkty do sprawdzenia (każdy prowadzi do swojej części), plik i miejsce pracy, oczekujące zmiany, **ustawienia, od których zależy lot** (tryb drążków, gaz, uzbrajanie, moduł, failsafe, ostrzeżenie o gazie), wykorzystane miejsce i wynik kontroli formatu.

**Części** po lewej są ułożone tematami, każda z piktogramem; pokazana część jest na pomarańczowym tle. Na telefonie lub w wąskim oknie tworzą przewijany pasek piktogramów, w którym nazwę nosi tylko pokazana część.

| Temat | Część | Zawartość |
| --- | --- | --- |
| Próba | TEST | Model obliczany na żywo tak, jak robi to aparatura (zob. niżej). |
| | Ground check | Arkusz do odhaczenia przed lotem (zob. [wyżej](#kontrola-na-ziemi)). |
| Elementy sterujące | Connect | Element aparatury połączony z potrzebą, bez zajmowania się przełącznikami logicznymi (zob. [wyżej](#łączenie-elementu-sterującego-z-potrzebą)). |
| | Buttons and channels | Co wysyła każdy przycisk EdgeTX Switcher i zakresy dla kontrolera lotu (zob. [wyżej](#łączenie-przycisków-z-kanałami)). |
| | Physical switches | Typ i położenie startowe każdego przełącznika; każdy potencjometr pod nazwą z aparatury (S1 i S2 w TX15), jego typ i to, co go używa; każdy trymer i jego ustawienie w każdej fazie lotu. |
| | Logical switches | Każdy w jednym zdaniu, z warunkami (AND, czas trwania, opóźnienie, trwały) i listą tego, co go używa. |
| Miksowanie | Inputs | Skąd pochodzi każde wejście. |
| | Channels | Każdy kanał z wierszami miksera w kolejności aparatury. Pod każdym wierszem to, co nim steruje: przełączniki logiczne, wejścia, zmienne globalne, aż do fizycznych przełączników. Przykład: CH5 ARM ← L9 (Sticky) ← L8 (SE↓ AND SF↓) ← L16 (Thr < −95). |
| | Outputs | Granice, środek i odwrócenie każdego kanału. |
| W locie | Flight modes | Przełącznik każdej fazy i ustawienie każdego trymera (wyłączony, własny lub z innej fazy, wartość). |
| | Variables (GV) | Wartość każdej zmiennej globalnej w każdej fazie lotu. |
| | Functions (SF) | Co robi każda funkcja specjalna i co ją wyzwala. |
| Ustawienia | Screens | Główne widoki modelu: układ, widżety i to, co EdgeTX pokazuje wokół nich (górny pasek, faza lotu, suwaki S1 / S2, trymery). |
| | Model settings | Timery, krzywe, moduły, czujniki i ustawienia modelu. |
| | Radio settings | Ustawienia wspólne dla wszystkich modeli, razem z motywem ekranu. |
| Plik | Whole file | Pełna zawartość pliku, tak jak jest zapisana, z filtrem. |
| | File check | Wynik kontroli. |

Numery są takie jak w aparaturze i w Companion: L1 to pierwszy przełącznik logiczny, CH1 pierwszy kanał, GV1 pierwsza zmienna globalna, SF1 pierwsza funkcja specjalna, I1 pierwsze wejście, FM0 domyślna faza lotu. Niebieskie odwołanie (na przykład **L9**) prowadzi do elementu.

**Jedna zmiana naraz.** Otwarty formularz (mikser, motyw, timer…) kończy się przez **Confirm** albo **Cancel**. Do tego czasu pozostałe części są przygaszone i nic innego nie można zrobić: jeśli klikniesz gdzie indziej, komunikat u góry strony nazywa to, co jest zmieniane, i proponuje **Confirm** oraz **Cancel**. Gdy trzeba poprawić wartość, mówi o tym.

![Otwarty formularz: komunikat z prośbą o potwierdzenie lub anulowanie](../EN/img/editor_model_wait.jpg)

### TEST

Część **TEST** oblicza model tak jak aparatura, co 10 ms: poruszaj drążkami (suwakiem albo przeciągając ich rysunek: jedno podąża za drugim) i potencjometrami S1 i S2 (podwójne kliknięcie ustawia środek), przełącznikami (od SA do SF według typu, SF chwilowy) i trymerami. Na żywo widzisz każdy kanał (w % i µs), ekran EdgeTX Switcher, fazę lotu, włączone przełączniki logiczne i zmienne globalne.

**Ta sama aparatura co na stronie Buttons.** Przełączniki **Footer**, **Audio**, **Armed** i **[Radio](#prawdziwa-aparatura)** oraz głośnik **[Beeps](#sygnały-dźwiękowe)** są te same co na stronie Buttons, a wszystko, co robisz na jednej stronie, widać na drugiej, razem z zapowiedziami. Ustawienie zmienione po jednej stronie od razu działa po drugiej, bez przerywania testu. **All centred** ustawia drążki pośrodku; **Reset** zaczyna od nowa jak przy włączeniu modelu (trwałe przełączniki logiczne w zapamiętanym stanie, przyciski w stanie startowym), na obu stronach.

**Przełączniki chwilowe i trymery.** SF i dwa przyciski każdego trymera (− i +) działają, dopóki je naciskasz. **Kłódka** obok trzyma je wciśnięte, aby wypróbować kilka elementów razem; **Release all** zwalnia wszystkie. Pokazanie menu Footer zamyka kłódkę przełącznika, który je wywołuje. Trymery są nazwane według miejsca na aparaturze (T1 prawy poziomy, T2 prawy pionowy, T3 lewy pionowy, T4 lewy poziomy) i według drążka. Są narysowane na swoich miejscach: T3 i T2 między dwoma drążkami, T4 i T1 poniżej. Ich wartość albo „off” widać między dwoma przyciskami; przytrzymany przycisk powtarza się jak w aparaturze, a trymer wybrany w `PAGE_PREV` / `PAGE_NEXT` zmienia stronę.

**Przyciski od SW1 do SW6** działają przez strony EdgeTX Switcher, jak w aparaturze. Pole **EdgeTX Switcher** pokazuje bieżącą stronę (◀ ▶ do zmiany stron) i jej sześć przycisków; naciśnięcie robi to, co robi skrypt: grupy RADIO lub EXCLUSIVE, przyciski chwilowe, przełączane przełączniki logiczne Sticky, zapisywane zmienne globalne (wartość aktywna lub nieaktywna), strona zmieniana zmienną licznika, przyciski zablokowane, gdy aparatura jest uzbrojona (blokada). To zachowanie sprawdzono z oprogramowaniem skompilowanym z jego źródeł (3360 stanów z wywołaniami skryptu). Bez pliku przycisków tego modelu przyciski od SW1 do SW6 są poruszane bezpośrednio, a narzędzie o tym mówi.

**Skrypty Lua** modelu i aparatury działają 20 razy na sekundę, jak w aparaturze: skrypty [LED drążków](#drążki-i-ich-diody-led), funkcji specjalnych i mikserów. Słychać ich zapowiedzi, a to, co zmieniają (przełączniki logiczne, zmienne globalne, wyjścia mikserów), działa w teście. Brakujący lub wadliwy skrypt jest wymieniony pod elementami sterującymi.

![TEST: model uzbrojony, kanały, ekran i przełączniki logiczne na żywo](../EN/img/editor_model_test.jpg)

To obliczenie jest takie jak w oprogramowaniu EdgeTX 2.12: porównano je, stan po stanie, z oprogramowaniem skompilowanym z jego źródeł, na modelach testowych używających każdej funkcji (przełączniki logiczne, fazy lotu z przejściami, zmienne globalne, wejścia, krzywe, wiersze miksera, opóźnienia i spowolnienia, wyjścia, funkcje Override i Adjust GV, timery, sygnały, grupy przycisków, tarcza sterująca śmigłowca). To, co skrypt Lua otrzymuje z aparatury, porównano w ten sam sposób: każde źródło, każde położenie, cały opis dwóch modeli, 209 wywołań i 69 zapowiedzi. Telemetria i trener nie są symulowane (wartość 0, przełącznik wyłączony), poza tym, o co poprosisz w **Simulated telemetry**; narzędzie mówi o tym, gdy model ich używa. Przed lotem zawsze sprawdź na ziemi, bez śmigieł, na samej aparaturze.

### Edycja przełączników logicznych

W trybie **Write** (przycisk górnego paska) możesz zmieniać, dodawać i usuwać przełączniki logiczne modelu. Nic nie jest zapisywane, dopóki nie potwierdzisz zapisu.

![Tryb Write: L16 zmieniony i oczekujący, L9 w trakcie edycji](../EN/img/editor_model_edit.jpg)

- **Edit** otwiera przełącznik logiczny zwykłymi słowami: jego typ (wartość porównana z progiem, dwie porównane wartości, dwa połączone warunki, zatrzask Sticky, impuls Edge, miganie Timer, zmiana wartości), potem jego części słowami aparatury (źródło, porównanie, wartość, przełącznik, czasy), „and only if”, opóźnienie, czas trwania i, dla zatrzasku, Persistent. Powstające zdanie widać w trakcie pisania. **Confirm** jest możliwe tylko wtedy, gdy wszystko jest kompletne i w zakresach aparatury (próg od −100 do 100 %, dla kanału od −150 do 150 %; proponowane czasy to te, które aparatura potrafi zapamiętać: co 0.1 s do 2 s, potem co 0.5 s do 60 s, potem co 1 s do 175 s).
- **Delete** usuwa przełącznik logiczny; jeśli jest używany gdzie indziej (kanał, inny przełącznik logiczny, funkcja specjalna), miejsca te są wymienione przed potwierdzeniem.
- **+ Add a logical switch** tworzy przełącznik pod wolnym numerem.
- Potwierdzona zmiana **oczekuje**: przełącznik logiczny ma znak „changed”, „new” lub „deleted”, a każda część (Channels, TEST…) już go używa, podobnie jak strona Buttons. **Back to the original** przywraca przełącznik logiczny taki jak w pliku; **Drop them all** usuwa wszystkie oczekujące zmiany modelu i aparatury (**Undo** u góry je przywraca).
- Przełączniki logiczne sterowane przez EdgeTX Switcher (zatrzask bez wyzwalacza) mają znak **Lua**: ich zmiana zmienia działanie twoich przycisków. Przełączniki logiczne używające telemetrii na razie zmienia się w Companion lub w aparaturze.

Zmiany czekają w edytorze, z przypomnieniem „not saved yet”. **View** pokazuje każdą przed i po, zdaniami, razem z tym, co jej używa. **Save** (albo Ctrl+S, albo menu **Save · Export**) zapisuje je z całym zestawem, tak jak przyciski; **Export a copy to…** zapisuje je z zestawem w aparaturze lub w innej kopii. Wersje modelu sprzed i po każdym zapisie są przechowywane na tym urządzeniu: menu **Open · Import**, pole **Histories**.

Zanim cokolwiek zostanie zapisane, zmieniony plik jest sprawdzany: zachowany format EdgeTX aparatury, plik odczytany ponownie identycznie, każdy zmieniony przełącznik logiczny odczytany zgodnie z żądaniem, żadne inne ustawienie niezmienione. Ten zapis sprawdzono z oprogramowaniem EdgeTX 2.12.5 skompilowanym z jego źródeł: 2850 zmian (przełączniki logiczne, miksery, wejścia, wyjścia, krzywe, fazy lotu, zmienne globalne, funkcje specjalne) obejmujących każdą proponowaną możliwość, każda odczytana i zapisana przez oprogramowanie identycznie co do bajta. Przed lotem sprawdź na ziemi na aparaturze, bez śmigieł.

### Edycja mikserów, wejść, wyjść i krzywych

W trybie **Write** (modele EdgeTX 2.12):

![Edycja wiersza miksera kanału CH1](../EN/img/editor_model_mix.jpg)

- **Channels**: każdy wiersz miksera ma **Edit**, **Delete**, **↑** i **↓** (kolejność w kanale); każdy kanał ma **+ Add a mix**, a **+ Add a mix** u góry dodaje wiersz na wybranym kanale. Formularz zawiera ustawienia aparatury: kanał, działanie (dodaj, pomnóż, zastąp), źródło (z odwróceniem), waga i przesunięcie (wartość lub zmienna globalna), krzywa (różnicowanie, expo, funkcja lub krzywa), przełącznik, aktywne fazy, trymer, opóźnienia, spowolnienie, ostrzeżenie i nazwa;
- **Inputs**: te same przyciski dla wierszy każdego wejścia, **+ New input**; formularz dodaje nazwę wejścia, stronę (obie, dodatnia lub ujemna) i trymer (żaden, trymer drążka albo inny);
- **Outputs**: **Edit** przy każdym kanale albo **Set another channel…**: nazwa, minimum, maksimum, subtrim, środek PPM (µs), symetryczny subtrim, odwrócony. Granice wynikają z ustawienia „extended limits” modelu (100 % lub 150 %);
- **Model settings**: **Edit** przy każdej krzywej albo **+ New curve** (na początek prosta z 5 punktów): nazwa, punkty równo rozłożone lub dowolne, liczba punktów (od 2 do 17), wygładzenie, wartość każdego punktu i, dla punktów dowolnych, ich położenie. Krzywa jest rysowana w trakcie pisania. Wszystkie krzywe mają razem najwyżej 512 punktów, jak w aparaturze.

Przyjmowane są tylko kompletne wartości w zakresach aparatury (w przeciwnym razie „To complete: …”). Zmieniony kanał, wejście, wyjście lub krzywa ma znak „changed”; **Back to the original** przywraca stan z pliku. Zmiany czekają osobno, jak przy przełącznikach logicznych: TEST używa ich od razu, a **View** pokazuje je przed i po.

Miksery, wejścia, wyjścia i krzywe modelu EdgeTX 2.10 lub 2.11 pozostają tylko do odczytu (jest to powiedziane).

### Edycja faz lotu i zmiennych globalnych

W trybie **Write** (modele EdgeTX 2.12):

- **Flight modes**: **Edit** przy każdej fazie, **Delete** (oprócz FM0) albo **+ Add a flight mode**. Formularz odpowiada ustawieniom aparatury: nazwa, przełącznik (FM0, faza domyślna, go nie ma; bez przełącznika inna faza nigdy nie jest aktywna), wejście i wyjście płynne (od 0 do 25 s), a dla każdego trymera: wyłączony, używany jako przełącznik 3-pozycyjny, własny trymer fazy (z wartością) albo trymer innej fazy, z własnym przesunięciem lub bez. Usunięcie fazy kasuje też jej wartości zmiennych globalnych;
- **Global variables**: **Edit** przy każdej zmiennej albo **Set another variable…**: nazwa (3 znaki), jednostka (żadna lub %), dokładność (1 lub 0.1), minimum, maksimum, wartość pokazywana w aparaturze przy zmianie oraz wartość w każdej fazie lotu: własna, między minimum a maksimum, albo „= FMn”, wartość innej fazy.

Jak w innych częściach, zmiana czeka osobno, TEST używa jej od razu, a **View** pokazuje ją przed i po.

### Edycja funkcji specjalnych

W trybie **Write** (modele EdgeTX 2.12) część **Functions (SF)** ma przy każdej funkcji **Edit** i **Delete** oraz **+ Add a special function** (pod pierwszym wolnym numerem). Formularz odpowiada ustawieniom aparatury:

- **wyzwalacz** (przełącznik, przełącznik logiczny, faza lotu, ON, One; z odwróceniem). Aparatura nie przechowuje funkcji bez wyzwalacza, więc jest on wymagany;
- **funkcja**: wszystkie, które aparatura udostępnia w modelu (Override, Trainer, Instant trim, Reset, Set timer, Adjust GV, Volume, Set failsafe, Play sound, Play track, Play value, Lua script, BG music, Vario, Haptic, SD logs, Backlight, Screenshot, Racing mode, No touch, Set main screen, Audio amp off, RGB leds, Push CS), ze zdaniem mówiącym, co robi;
- jej **parametry** z zakresami aparatury: kanał i wartość, timer i czas trwania, zmienna globalna z trybem (wartość stała, wartość źródła, wartość surowa, inna zmienna, zwiększ / zmniejsz), źródło, dźwięk, plik lub skrypt (od 1 do 8 znaków), moduł, przełącznik funkcyjny i czas trwania, ekran, odstęp;
- **powtarzanie** dla funkcji, które je mają (raz, raz z wyjątkiem uruchomienia, co 1 do 60 s; dla skryptu ciągle lub raz);
- **Enabled**: bez zaznaczenia funkcja zostaje w modelu, ale nie działa.

Funkcji, które EdgeTX Switcher utrzymuje sam (jego skrypt stron i blokada dotyku), nie zmienia się tutaj: ustawia się je na stronie Buttons. Zmieniona funkcja Adjust GV lub Override od razu działa w TEST. Zapis funkcji specjalnych sprawdzono z oprogramowaniem EdgeTX 2.12.5 skompilowanym z jego źródeł: 400 zmian, każdy typ i każdy parametr w wartościach granicznych, odczytane i zapisane identycznie przez oprogramowanie.

### Przełączniki i potencjometry: uruchamianie i nazwy

W **Write** część **Physical switches** pozwala wybrać dla każdego przełącznika, który nie jest chwilowy, **położenie oczekiwane przy uruchomieniu**: aparatura ostrzega, gdy przy włączeniu przełącznik jest gdzie indziej. Pozwala też nadać każdemu przełącznikowi i potencjometrowi **nazwę** z 3 znaków; aparatura pokazuje ją wszędzie, dla wszystkich modeli. Typ przełącznika (2 lub 3 położenia, chwilowy) ustawia się w aparaturze, bo zależy od zamontowanej części.

### Ekrany: miejsce widżetu EdgeTX Switcher

Widżet EdgeTX Switcher potrzebuje całego ekranu: układu **1 x 1** tylko z górnym paskiem albo **App mode** (tryb dotykowy). Jeśli na jego ekranie widać fazę lotu, suwaki S1 / S2 lub trymery, strefa jest mniejsza, a aparatura pokazuje „1x1 layout required”. Zdarzało się to z modelem zapisanym gdzie indziej (Companion, stara kopia), którego ekran pokazywał suwaki.

- Przy każdym zapisie lub kopii ze strony Buttons EdgeTX Switcher poprawia swój ekran: App mode, gdy ustawiony jest tryb dotykowy (`TOUCH = ON`), w przeciwnym razie 1 x 1 tylko z górnym paskiem; ekran będący już w App mode zostaje. Oprogramowanie zapisuje ten wynik identycznie.
- W części **Screens** każdy ekran pokazuje swoje ustawienia. Ekran widżetu jest tam taki, jak zapisze go zapis; w trybie **Write** przyciski **Turn on the touch mode (App mode)** i **Leave the touch mode (1 x 1)** zmieniają jednocześnie ekran modelu i ustawienie `TOUCH` przycisków. Dla innych ekranów zaznacz lub odznacz górny pasek, fazę lotu, suwaki S1 / S2, trymery i odbicie: ustawia się je dla każdego ekranu osobno, jak w Companion.

### Edycja timerów, ustawień modelu, modułów i czujników

Część **Model settings** pokazuje w trybie **Write** przycisk **Edit** na każdej karcie:

| Karta | Co się ustawia |
| --- | --- |
| **Model picture** | obrazek z `/IMAGES` albo zdjęcie z urządzenia, przycięte do 192 × 114 punktów i zapisane z zestawem. Aparatura pokazuje go na liście modeli. |
| **Timers 1 to 3** | tryb (działa, gaz powyżej jałowego, proporcjonalnie do gazu, start przy pierwszym włączeniu…), przełącznik, czas trwania (`m:ss`; `0:00` = stoper), pokazywany kierunek, sygnał co minutę, odliczanie (ciche, sygnały, głos, z wibracją) i jego początek (od 5 do 30 s), zachowanie, nazwa. **Delete** zatrzymuje timer. |
| **Model settings** | rozszerzone granice i trymery, wyświetlanie i krok trymerów, trymer gazu tylko na jałowym, gaz odwrócony, ostrzeżenie o gazie (i jego położenie), ostrzeżenie telemetrii, ostrzeżenie potencjometrów, filtr drgań. |
| **Trainer (model)** | tryb (nauczyciel, uczeń, gniazdo trenera, Bluetooth, moduł zewnętrzny…), pierwszy kanał, liczba kanałów. |
| **Low signal alerts** | progi niskiego i krytycznego sygnału (krytyczny musi być niższy). |
| **Internal / external module** | pierwszy kanał, liczba kanałów (nigdy poza CH32), uzbrajanie kanałem 5 (CH5) albo przełącznikiem w module CRSF / ELRS. **Failsafe**: proponowany tylko dla modułów, których failsafe wysyła aparatura (FrSky, FlySky, moduł wieloprotokołowy), z jednym wierszem na kanał dla wybranych położeń. **W ELRS i Crossfire failsafe nie ustawia się w aparaturze**: ustawia się go w odbiorniku i w kontrolerze lotu (Betaflight). Typ modułu wybiera się w aparaturze. |
| **Telemetry sensors** | nazwa (4 znaki), miejsca dziesiętne, zapis w dziennikach, wartość zachowywana po wyłączeniu, filtr, automatyczne przesunięcie, tylko wartości dodatnie. **Delete** usuwa czujnik, którego już nie ma; aparatura znajdzie go przy następnym wyszukiwaniu, jeśli nadal istnieje. |

Przyjmowane są tylko wartości, które aparatura może zapisać; niemożliwa wartość jest wymieniana, a **Confirm** pozostaje szare. Jak inne zmiany, czekają w edytorze, TEST ich używa, **View** pokazuje je przed i po (tylko wartości, które się zmieniają), a **Save** zapisuje je z zestawem. W pliku zmieniają się tylko wiersze zmienionych wartości.

> ⚠️ Po zmianie uzbrajania lub failsafe wykonaj kontrolę na ziemi, bez śmigieł.

### Ustawienia aparatury

Część **Radio settings** pokazuje ustawienia samej aparatury (`RADIO/radio.yml`), wspólne dla wszystkich modeli, oraz aparaturę (typ, wersja EdgeTX, tryb drążków, motyw, wybrany model). W trybie **Write**:

- **Screen theme**: kolory i obraz tła aparatury. Wybierz motyw z miejsca pracy (folder `THEMES`) albo **Make a theme from a photo…**: plik z urządzenia lub obrazek z miejsca pracy, do ustawienia i powiększenia w rozmiarze ekranu, z nazwą i kolorami istniejącego motywu. Nowy motyw jest zapisywany z zestawem;
- **General radio settings**: dźwięk (sygnały, głośność główna, głośności sygnałów, zapowiedzi, wariometru i muzyki, długość sygnałów), wibracja (tryb, siła, długość), uruchamianie i język (bez zapowiedzi przy starcie, bez wibracji przy włączaniu i wyłączaniu, język zapowiedzi), ekran (podświetlenie, wyłączanie ekranu po kilku sekundach), alarmy i bateria (poziom baterii, alarm bezczynności, „sound off”, alarmy sygnału i trenera przy wyłączaniu, bateria zegara), inne (strefa czasowa, jednostki imperialne, identyfikator właściciela);
- **Trainer (radio)**: dla każdego drążka nauczyciela kanał ucznia, który nim steruje, jego działanie (wyłączone, dodaje, zastępuje) i waga.

![Wybór lub tworzenie motywu ekranu](../EN/img/editor_theme.jpg)

Tryb drążków i kalibrację ustawia się w aparaturze. Kalibracja aparatury nigdy nie jest zastępowana. Zmienione ustawienia są zapisywane z zestawem do `RADIO/radio.yml`, z przeliczoną sumą kontrolną: aparatura przyjmuje plik przy uruchomieniu.

**Sprawdzone z oprogramowaniem.** 2300 zmian tych ustawień, razem z położeniami startowymi, nazwami i obrazkiem (timery, ustawienia modelu, trener, alarmy, moduły, failsafe, czujniki, ustawienia i trener aparatury, każda wartość na granicach), zostało odczytanych i zapisanych przez EdgeTX 2.12.5 skompilowany z jego źródeł: pliki są identyczne co do bajta.

**Kontrole:**

- plik jest porównywany, ustawienie po ustawieniu, z formatem EdgeTX aparatury (wersje 2.10, 2.11 i 2.12, każda aparatura); wynik widać w panelu przycisku sprawdzania;
- plik jest odczytywany, a potem zapisywany według zasad aparatury: wynik musi być identyczny co do bajta;
- suma kontrolna `RADIO/radio.yml` jest przeliczana;
- pokazywane są przydatne uwagi: przełącznik logiczny używany, ale nieistniejący; przełącznik logiczny używający innego, obliczanego po nim (jego skutek pojawia się jeden cykl później, o kilka milisekund).

Dla innej wersji EdgeTX zawartość jest pokazywana bez kontroli formatu i jest to powiedziane.

## Gotowe profile

**Start from a profile** (ekran startowy lub **New**) oferuje 15 profili: quad Betaflight, tinywhoop, cinewhoop, daleki zasięg z GPS, samolot i latające skrzydło INAV, dron ArduPilot (6 trybów lotu), klasyczny samolot RC, szybowiec, śmigłowiec, samochód, łódź, crawler, dron z kamerą i pusty profil.

![Profile](../EN/img/editor_profiles.jpg)

Potem pada kilka pytań: nazwa (lub model z karty), kanał uzbrajania dla blokady i jego kierunek. Następnie powstają strony i przyciski:

- każda **grupa wyboru** (na przykład ANGLE, HORIZON, ACRO) steruje **zmienną globalną**, z jedną wartością na przycisk;
- każdy **pojedynczy przycisk** (na przykład BEEPER) steruje **przełącznikiem logicznym**;
- numery omijają te, których model z karty już używa.

Podsumowanie wymienia wyjścia do podłączenia. Jeśli model EdgeTX jest w miejscu pracy, **Link automatically…** kieruje je na wolne kanały (zob. [Łączenie przycisków z kanałami](#łączenie-przycisków-z-kanałami)). W przeciwnym razie w EdgeTX: mikser ze źródłem MAX i wagą GVn dla zmiennej globalnej, mikser MAX włączany przez Ln dla przełącznika logicznego. Potem ustaw zakresy w Betaflight, INAV lub ArduPilot.

> Do wersji 0.12.0 ta strona zalecała mikser ze *źródłem* GVn przy 100 %. To ustawienie wysyła tylko około 10 % wartości: jeśli go użyto, zastąp je mikserem ze źródłem MAX i wagą GVn.

Żaden profil nie umieszcza uzbrajania ani odcięcia silnika na przycisku ekranowym: pozostają na fizycznych przełącznikach.

## Historie

Menu **Open · Import** ma pole **Histories** z trzema sposobami powrotu:

| | |
| --- | --- |
| **Buttons** | Datowana wersja pliku przycisków przy każdym otwarciu, każdym zapisie i każdym imporcie. |
| **EdgeTX model** | Model przed i po każdym zapisie. **Take back** wstawia go z powrotem do edytora (nic nie jest zapisywane przed **Save**); **Download** pobiera go jako plik. |
| **Automatic copies** | Pliki zastąpione przez 5 ostatnich zapisów w miejscu pracy, razem z modelem i ustawieniami aparatury. Wybierz datę: pojawia się lista plików, potem **Put these files back** je zapisuje. Obecna kalibracja aparatury zostaje. |

Dla przycisków:

![Historia pliku](../EN/img/editor_history.jpg)

- Przechowywanych jest do **100 wersji** na plik i żadna nie jest usuwana przed upływem roku.
- **Load** otwiera wersję ponownie; **Download** pobiera ją jako plik.
- Niezapisana praca jest przechowywana jako szkic, razem z modelem i ustawieniami aparatury, nawet jeśli telefon zamknie aplikację: zostanie zaproponowana przy następnym otwarciu.

Historia jest przechowywana na urządzeniu, w używanej przeglądarce lub aplikacji.

### Zmiana urządzenia

Każde urządzenie i każdy sposób otwierania edytora ma własne ustawienia i historię. Aby je przenieść:

1. na starym urządzeniu: **Open · Import > Histories > Buttons > Export history** oraz **Tool settings > Export**;
2. na nowym: zaimportuj te dwa pliki, potem wybierz ponownie folder karty SD.

Nie dotyczy to plików modeli: zostają na karcie SD.

## Dziennik

Mały przycisk 📄 w prawym górnym rogu otwiera **dziennik**: każdy komunikat edytora, każde pytanie z wybraną odpowiedzią i otwarte pliki, z datą i tylko do odczytu. Niepowodzenia są kolorowe. Na urządzeniu przechowywanych jest 1000 ostatnich wierszy; **Copy** umieszcza je w schowku, a **Clear the log** kasuje po potwierdzeniu.

![Dziennik](../EN/img/editor_journal.jpg)

## Zamykanie

Na komputerze mały piktogram wyjścia, na prawym końcu górnego paska, zamyka edytor. Nie ma go na telefonie ani tablecie: Android i iOS trzymają aplikację w pamięci, a ich własny gest zamykania działa lepiej.

Jeśli nie ma nic do zapisania, edytor zamyka się od razu. W przeciwnym razie pyta najpierw **Discard the changes?**: **Stay** (proponowany wybór) zostawia cię na stronie, aby zapisać; **Quit without saving** zamyka edytor i te zmiany przepadają. Jeśli przeglądarka nie pozwala stronie zamknąć się samej (zwykła karta), mówi o tym komunikat: zamknij kartę. Znak ✕ obok zamyka tylko plik.

## Ustawienia narzędzia

Koło zębate ⚙️ w prawym górnym rogu otwiera ustawienia edytora. Niczego nie zmieniają w pliku aparatury. Pomoc do każdej części kryje się za **?** obok jej tytułu. Na dole podane są wersja edytora i wersja EdgeTX Switcher, którą instaluje; ten sam tekst pojawia się po najechaniu na nazwę narzędzia w lewym górnym rogu i w dzienniku. Poniżej: adres oficjalnej strony i **Report a problem** (zob. [Zgłaszanie problemu](#zgłaszanie-problemu)).

| Ustawienie | Rola |
| --- | --- |
| 🌐 **Language** | Język edytora (także z menu FR / EN w prawym górnym rogu). Język komunikatów aparatury wybiera się w ustawieniach ogólnych pliku. |
| 🧩 **Display** | **Full**: wszystkie ustawienia. **Simplified**: zob. [niżej](#widok-uproszczony). |
| 👓 **Comfort** | Duży tekst, pomoc zawsze widoczna, ponowne pokazanie przewodnika, lista skrótów klawiszowych. |
| 🔘 **Shape of the keys under the screen** | Każdy kształt jest pokazany rysunkiem: okrągły, kwadratowy, prostokąty, pionowe prostokąty, strzałki lub widełki. Opcja **Space in the middle** zostawia przy każdym kształcie mały odstęp między dwiema połowami rzędu (3 i 3 przyciski albo 2 i 2 w aparaturze z 4 przyciskami). Przykład pokazuje wynik. Wybór aparatury ustawia kształt i odstęp tak jak w jego przyciskach, gdy są znane; potem można je zmienić. |
| 💾 **Working place** | Struktura Companion albo karta SD aparatury: ten sam wybór co **Open a working place…**. Służy też zapowiedziom i tłom. |
| 🔊 **Voice announcements** | Włącza zapowiedzi w TEST i ustawia ich głośność. |
| 🖼️ **Preview background** | Na początku tło motywu wybranego w aparaturze (`RADIO/radio.yml`), znalezione w otwartym zestawie i aktualizowane. Możesz wybrać inny obrazek albo żaden, aby ocenić czytelność tekstów. Obrazki z karty SD są czytane po otwarciu ustawień, a potem przechowywane: na telefonie lista może za pierwszym razem zapełniać się kilka sekund. |
| 📐 **Radio and screen sizes** | Aparatura podglądu: 20 aparatur, po jednej w wierszu, według marek. Przy otwarciu miejsca pracy jest rozpoznawana po ustawieniach (`radio.yml`); TX15 i TX15 MAX są tam takie same, a twój wybór zostaje. Możesz wybrać inną aparaturę niż aparatura otwartych plików, aby zobaczyć, jak wygląda na niej strona: jest rysowana od razu, także na stronie Model, pozostaje wybrana następnym razem, a wiersz pozwala wrócić. Przełączniki, których otwarte pliki nie mają, są rysowane i podpisane na szaro. **See the preview on every screen size** pokazuje stronę w czterech rozmiarach ekranu EdgeTX (rysowane dopiero po otwarciu). |
| 📤 **Saving these settings** | Eksportuje lub importuje ustawienia narzędzia, dla innego urządzenia. |
| 🔄 **Tool version** | **Check for an update**: tylko po naciśnięciu tego przycisku edytor pyta swoją oficjalną stronę o numer najnowszej wersji; nic innego nie jest wysyłane. Jeśli jest nowsza wersja, **Update now** ją instaluje i uruchamia edytor ponownie (bieżąca praca zostaje). Kopia offline (zip) odsyła do strony pobierania. |

### Widok uproszczony

Widok **Simplified** pokazuje najczęstsze ustawienia i zwija pozostałe. Wybiera się go na ekranie powitalnym lub w ustawieniach narzędzia i pozostaje wybrany na tym urządzeniu.

- **Strona Buttons**: w każdej ramce rzadsze ustawienia są pod jednym wierszem, **Advanced options**. Wiersz wymienia te, których używa twój plik; kliknięcie je otwiera.
- **Strona Model**: pokazanych jest dziewięć części. **More parts** otwiera pozostałe (przełączniki logiczne, wejścia, miksery, wyjścia, fazy lotu, zmienne, funkcje specjalne, cały plik). Część z oczekującą zmianą pozostaje widoczna.

Nic nie jest usuwane ani zmieniane w twoich plikach, a punkt do sprawdzenia w zwiniętym ustawieniu je otwiera.

## Skróty klawiszowe

| Klawisz | Działanie |
| --- | --- |
| Ctrl+S | Zapisz |
| Ctrl+Shift+S | Eksportuj kopię do… |
| Ctrl+O | Otwórz inny plik |
| Ctrl+I | Open · Import |
| Ctrl+Z / Ctrl+Y | Cofnij / ponów (strony Buttons i Model) |
| Ctrl+, | Ustawienia narzędzia |
| E / T | Tryb EDIT / TEST |
| PageUp / PageDown | Poprzednia / następna strona |
| 1 … 6 | EDIT: wybór od SW1 do SW6; TEST: naciśnięcie |
| ← → | TEST: poprzednia / następna strona; przy zaznaczonym zakresie: poprzednia / następna wartość |
| F | TEST: pokaż menu Footer |
| V | Otwórz sprawdzanie |
| H | Historia |
| Enter | Potwierdź trwające grupowanie |
| Esc | Zamknij, odznacz, anuluj trwające grupowanie |
| ? | Lista skrótów |

Na Macu Ctrl to klawisz ⌘.

## Aktualizacja i odinstalowanie

**Aktualizacja aplikacji.** Zainstalowana ze strony edytora aktualizuje się sama po otwarciu z Internetem. Przed każdym zapisem (Save, Export, Complete backup) sprawdza też, czy jest najnowszą wersją, i w razie potrzeby proponuje aktualizację, bez utraty pracy. Aby sprawdzić od razu, użyj **Check for an update** w ustawieniach narzędzia. Nowe wersje są na [stronie pobierania](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest). Zainstalowana z pliku zip: zastąp `index.html` w folderze aplikacji nową wersją, uruchom raz program startowy, potem otwórz aplikację. Ustawienia i historia zostają.

**Odinstalowanie.** W aplikacji otwórz menu ⋮, potem **Uninstall** (na telefonie: długie naciśnięcie ikony, potem **Uninstall** lub **Remove**). Jeśli użyto pliku zip, usuń też jego folder. Pliki modeli w aparaturze nie są ruszane.

## Częste pytania

**Czy potrzebne jest połączenie z Internetem?** Nie do pracy: edytor działa w całości na twoim urządzeniu, a skrypt EdgeTX Switcher, który instaluje, ma w sobie. Przed zapisem czyta z Internetu tylko numer swojej najnowszej wersji, aby w razie potrzeby się zaktualizować; nic nie jest wysyłane. Bez połączenia i tak zapisuje i o tym informuje.


**Mój plik nie pojawia się w aparaturze.** Sprawdź, czy jest w `/SCRIPTS/SWPAGE/` i ma dokładnie nazwę modelu, potem uruchom aparaturę ponownie.

**„Save” jest szare.** Nie otwarto żadnego miejsca pracy albo ta przeglądarka nie może tam zapisywać: otwórz miejsce pracy albo użyj „Export a copy to…” lub „Complete backup”.

**Model w aparaturze nie jest modelem z edytora.** Zaimportuj go (**Open · Import** › **Import from…**, wybierz aparaturę): od razu zostanie zapisany w miejscu pracy, które zawiera wtedy ten sam zestaw co aparatura.

**Kopia do aparatury pokazuje różnicę w `radio.yml`.** Edytor pokazuje każde różniące się ustawienie. Gdy aparatura ma nowsze ustawienia (tło, zapowiedź startowa…), wybierz **Keep the settings of the destination** albo najpierw zaimportuj z aparatury. Gdy różni się tylko sposób zapisu pliku, jest to powiedziane i nic nie jest zapisywane.

**Mój folder nie jest rozpoznawany.** Wybierz katalog główny karty, ten z `MODELS` i `SCRIPTS`. W aparaturze podłączonej przez USB jest to sam dysk. Innego folderu można mimo to użyć.

**Gdzie są stare wersje zastąpione w aparaturze?** W `/SCRIPTS/SWPAGE/BACKUP/` na karcie, jako archiwa `.zip` (5 ostatnich). Aby je przywrócić: **Open · Import > Automatic copies**.

**Edytor mówi, że zapis się nie zakończył.** Podczas zapisu odłączono aparaturę albo zamknięto aplikację. Wybierz **Put back as before**, potem zapisz ponownie.

**Moje trymery służą do latania: czy edytor może je wyłączyć?** Nie, poza tymi, które twój plik wymienia do zmiany stron lub pokazania menu Footer, a potwierdzenie o tym mówi. Do wersji 0.12.0 plik bez wiersza `PAGE_PREV` / `PAGE_NEXT` wyłączał przy zapisie także trymer lotek. Aby go przywrócić: część **Flight modes** modelu, w Write, **Edit** przy fazie, potem wybierz „own” dla tego trymera.

**Historia zniknęła.** Należy do każdej przeglądarki i każdego sposobu otwierania edytora. Otwórz edytor jak zwykle albo zaimportuj wyeksportowaną historię.

**Czy nadal mogę zmieniać plik ręcznie?** Tak. Edytor zachowuje komentarze i zapisuje na nowo tylko zmienione wiersze. [Podręcznik użytkownika](MANUAL.md) opisuje każdy wiersz pliku.

## Zgłaszanie problemu

Problemy, pytania i pomysły zgłasza się na stronie projektu na GitHubie: [github.com/edgetx-switcher/edgetx-switcher.github.io/issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues). Potrzebne jest bezpłatne konto GitHub. Prosimy pisać po **angielsku lub francusku**.

1. W edytorze otwórz koło zębate ⚙️, potem **Report a problem**.
2. Naciśnij **Copy the information**: kopiowane są numery wersji, przeglądarka i dziennik. Zawierają nazwy twoich plików i modeli, nic więcej.
3. Naciśnij **Open GitHub**, wybierz rodzaj zgłoszenia, opisz, co zrobiono, czego oczekiwano i co się stało, potem wklej informacje.

Sam edytor nigdy niczego nie wysyła: to ty wybierasz, co publikujesz. Zgłoszenia są publiczne, więc pomiń wszystko, co osobiste. Często pomaga dodanie pliku ustawień (`/SCRIPTS/SWPAGE/<model>.txt`) lub zdjęcia ekranu.

## Historia wersji

Historia jest prowadzona po angielsku: [Version history](../EN/EDITOR.md#version-history).
