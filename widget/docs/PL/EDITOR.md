# EdgeTX Switcher Config — Instrukcja edytora

Wersja 0.26.2

> Ta instrukcja została przetłumaczona z pomocą AI i nie była sprawdzona przez native speakera. W razie wątpliwości wiążące są instrukcje po [angielsku](../EN/EDITOR.md) i [francusku](../FR/EDITOR.md). Nazwy menu EdgeTX pozostają po angielsku. Obrazy pokazują edytor po angielsku.

**Ustawiaj EdgeTX Switcher, widząc ekran swojej aparatury.** EdgeTX Switcher Config pracuje na projekcie: kopii plików aparatury przechowywanej na Twoim urządzeniu. Konfigurację, model EdgeTX i ustawienia aparatury zmieniasz jednym kliknięciem; edytor zapisuje wszystko razem, a potem zapisuje to w aparaturze. Może też zainstalować skrypt i uzupełnić model EdgeTX. Działa na komputerze i telefonie, bez połączenia z Internetem.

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
10. [Projekt](#projekt)
11. [Menu Projekt](#menu-projekt)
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
| 💾 **Wszystko idzie razem** | Edytor pracuje na projekcie, czyli kopii plików aparatury: EdgeTX Switcher, jego konfiguracja, model EdgeTX, ustawienia aparatury i używane pliki są czytane, zapisywane i kopiowane razem, nigdy połowicznie. |
| 🧩 **Instalację robi za Ciebie edytor** | Przyciski SW1–SW6, przełączniki logiczne, funkcje specjalne, ekran przycisków i górny pasek ustawia edytor, nie ruszając tego, co ustawiono ręcznie. |
| 🔌 **Jeden element, jedna potrzeba** | Łączysz przełącznik kablem z „Arm”, „Tryb lotu” lub „Klapy”; edytor zapisuje przełączniki logiczne i kanały. |
| 🔗 **Przyciski są powiązane z kanałami** | Edytor mówi, co wysyła każdy przycisk, zapisuje miksy za ciebie i podaje zakresy do wpisania w kontrolerze lotu. |
| 🛬 **Sprawdzanie na ziemi z arkuszem** | Wszystko, co robi model, wiersz po wierszu, z oczekiwanymi wartościami i polami do odhaczenia. |
| 🕒 **Nic nie ginie** | Każde otwarcie i każdy zapis zachowuje wersję z datą; dziennik przechowuje każdy komunikat. |
| 📝 **Plik pozostaje twój** | Zmieniają się tylko zmienione wiersze; twoje komentarze zostają. |

Edytor jest opcjonalny: plik ustawień pozostaje zwykłym tekstem, który może zmienić każdy edytor tekstu. Wszystko działa lokalnie, na twoim urządzeniu.

## Instalacja edytora

> 🔒 **Twoje pliki i ustawienia nigdy nie opuszczają twojego urządzenia. Nic nie jest wysyłane przez internet.**
> Edytor instaluje się raz, a potem działa bez połączenia, nawet w trybie samolotowym.

Gdy przeglądarka to proponuje, strona startowa pokazuje także przycisk **Zainstaluj aplikację**.

Są dwa sposoby instalacji, do wyboru:

| | |
| --- | --- |
| 🌐 **Ze strony edytora** (najprościej) | Adres internetowy jest używany **tylko raz**, do pobrania edytora. Potem otwiera się on ze swojej ikony, bez internetu. Twoje pliki nigdy nie przechodzą przez internet. |
| 📦 **Z pliku zip** (100% offline) | Aby nigdy nie używać adresu internetowego: pobierasz raz `EdgeTX-Switcher-Config-App.zip`, a wszystko dalej dzieje się na twoim komputerze. |

**Adres edytora:** [https://edgetx-switcher.github.io/](https://edgetx-switcher.github.io/)  
**Wypróbuj od razu, bez instalacji:** [https://edgetx-switcher.github.io/#demo](https://edgetx-switcher.github.io/#demo) otwiera przykład w trybie TEST.  
Całkowicie offline: `EdgeTX-Switcher-Config-App.zip` na [stronie pobierania](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest).

**Jakie masz urządzenie?** Przejdź do odpowiedniej części poniżej.

| Urządzenie | Część |
| --- | --- |
| 🤖 Telefon lub tablet **Android** | „Telefon lub tablet Android” |
| 📱 **iPhone** lub **iPad** | „iPhone lub iPad” |
| 🪟 Komputer **Windows**, 🍎 **Mac** lub 🐧 **Linux** | „Komputer: ze strony edytora” lub „Komputer: 100% offline” |

Zalecana przeglądarka: **Google Chrome** lub **Microsoft Edge**. Tylko one zapisują bezpośrednio na karcie SD aparatury. Inne też działają, ale nie dają dostępu do folderów (zob. [Bez dostępu do folderów](#bez-dostępu-do-folderów)).

Nazwy menu mogą się nieco różnić zależnie od wersji przeglądarki.

> ⚠️ **Strona została otwarta z Facebooka, Messengera lub innej aplikacji?** Stamtąd nie można zainstalować edytora. Dotknij **⋮**, a potem **Otwórz w zewnętrznej przeglądarce**, albo skopiuj adres do Chrome (Safari na iPhonie).

### Telefon lub tablet Android

1. Otwórz **Chrome** i wpisz adres edytora.
   ➜ Pojawia się edytor.
2. Dotknij menu **⋮** (trzy kropki, u góry po prawej).
3. Dotknij **Install app** (lub **Add to Home screen**), a potem **Install**.
   ➜ Ikona **Switcher Config** pojawia się na ekranie głównym.

![Instalacja edytora na Androidzie](../EN/img/install_android.jpg)

To wszystko. Od teraz otwieraj edytor, dotykając jego ikony: otwiera się na pełnym ekranie i działa bez internetu.

Na telefonie pełne kopie zapasowe i karty kontrolne trafiają do folderu **Pobrane**.

**Bez adresu internetowego:** skopiuj `index.html` na telefon, na przykład do Downloads, i otwórz go w Chrome z menedżera plików.

**Więcej miejsca na ekran aparatury:**
- przycisk **⛶ Full screen** na górnym pasku ukrywa pasek adresu przeglądarki i pasek telefonu; ten sam przycisk (lub gest Wstecz) kończy ten tryb;
- karty **Ogólne · Footer · Stan** widać tylko na samej górze strony: znikają po przewinięciu o kilka pikseli w dół i wracają po przewinięciu na samą górę; górny pasek jest zawsze widoczny;
- na pasku są tylko przyciski działań, dzielące jego szerokość, nawet przy dużym tekście: model, jego folder i stan (zapisany lub nie) są w wierszu tuż pod paskiem, a język, dokumentacja, dziennik i ustawienia narzędzia są pod kołem zębatym ⚙️; pomarańczowa kropka na **Zapisz · Eksportuj** oznacza niezapisane zmiany;
- długie teksty pomocy są streszczone w kilku słowach, po których jest **?**: dotknij go, aby przeczytać całą pomoc.

**Dostęp do projektu na Androidzie.** Chrome na Androidzie przy każdym otwarciu edytora ponownie prosi o dostęp do folderu projektu: to zasada bezpieczeństwa przeglądarki, której edytor nie może usunąć. Dlatego na stronie startowej jedno dotknięcie **Wznów** udziela dostępu do folderu i ponownie otwiera Twoją pracę: model, jego tło i zmiany jeszcze niezapisane.

Palec na klawiszach SW1–SW6 przewija stronę, jak wszędzie. Długie naciśnięcie klawisza nadal go kopiuje.

![Edytor na telefonie](../EN/img/editor_phone.jpg)

### iPhone lub iPad

1. Otwórz **Safari** i wpisz adres edytora.
   ➜ Pojawia się edytor.
2. Dotknij przycisku **Share** (kwadrat ze strzałką w górę).
3. Dotknij **Add to Home Screen**, a potem **Dodaj**.
   ➜ Ikona **Switcher Config** pojawia się na ekranie początkowym.

![Instalacja edytora na iPhonie lub iPadzie](../EN/img/install_iphone.jpg)

To wszystko. Od teraz otwieraj edytor, dotykając jego ikony.

Na iPhonie i iPadzie przeglądarka nie daje dostępu do folderów: edytor przechowuje projekty w aplikacji. Aby zapisać projekt w aparaturze, utwórz pełną kopię (**Pełna kopia zapasowa (.tar.gz)**), a potem skopiuj jej zawartość na kartę SD za pomocą komputera (zob. [Bez dostępu do folderów](#bez-dostępu-do-folderów)).

Na iPhonie i iPadzie działa tylko strona edytora: te urządzenia nie otwierają edytora z pliku. Nie wypróbowano tego jeszcze na prawdziwym iPhonie ani iPadzie; jeśli coś nie działa, zgłoś to.

### Komputer: ze strony edytora

1. Otwórz **Chrome** lub **Edge** i wpisz adres edytora.
   ➜ Pojawia się edytor.
2. Kliknij **Zainstaluj aplikację** u góry edytora albo małą ikonę instalacji po prawej stronie paska adresu.
3. Potwierdź przyciskiem **Install**.
   ➜ Edytor otwiera się w osobnym oknie, a jego ikona pojawia się w menu Start, w Docku lub na pulpicie.

![Instalacja edytora na komputerze](../EN/img/install_desktop.jpg)

To wszystko. Od teraz otwieraj edytor z jego ikony, z internetem lub bez. Pamięta twoje ustawienia, folder karty SD i miejsca docelowe.

Na Macu może go zainstalować także Safari (menu **Plik** > **Add to Dock**), ale tylko Chrome i Edge zapisują bezpośrednio na karcie SD.

### Komputer: 100% offline

1. **Rozpakuj** `EdgeTX-Switcher-Config-App.zip`:
   - **Windows**: kliknij plik zip prawym przyciskiem > **Extract All…**, a potem otwórz nowy folder;
   - **Mac**: kliknij plik zip dwa razy: obok pojawi się folder.
2. **Uruchom edytor:**
   - **Windows**: kliknij dwa razy **Start EdgeTX Switcher Config (Windows).bat**.
     Jeśli Windows pokaże „Windows protected your PC” (System Windows ochronił ten komputer), kliknij **More info**, a potem **Run anyway**. Komunikat pojawia się, bo plik jest darmowy i niepodpisany przez firmę; uruchamia on tylko edytor na tym komputerze.
   - **Mac**: kliknij prawym przyciskiem **Start EdgeTX Switcher Config (Mac).command**, a potem **Otwórz** (tylko za pierwszym razem). Jeśli Mac nadal odmawia, otwórz **System Settings** > **Privacy & Security** i kliknij **Open Anyway**. Potrzebny jest Python 3: jeśli go brakuje, okno o tym mówi; użyj wtedy strony edytora.
   - **Linux**: uruchom `start-linux.sh` (potrzebny Python 3).
   ➜ Otwiera się małe czarne okno: zostaw je otwarte. Potem edytor otwiera się w Chrome lub Edge.
3. Kliknij **Zainstaluj aplikację** u góry edytora, a potem **Install**.
   ➜ Edytor otwiera się w osobnym oknie, a jego ikona pojawia się w menu Start, w Docku lub na pulpicie.

![Ostrzeżenie systemu Windows przy pierwszym uruchomieniu](../EN/img/install_smartscreen.jpg)

To wszystko. Od teraz otwieraj edytor z jego ikony: czarne okno nie jest już potrzebne. Mały serwer programu startowego jest dostępny tylko z tego komputera.

### Sprawdzenie, że nic nie idzie przez internet

Po instalacji wyłącz Wi-Fi (lub włącz tryb samolotowy) i otwórz edytor z jego ikony: działa normalnie. Edytor nie używa żadnej usługi internetowej: bez statystyk, reklam i konta. W internecie czyta tylko numer swojej najnowszej wersji, przed każdym zapisem, aby być na bieżąco. Serwis ze stroną edytora widzi tylko, że strona została otwarta, jak każda strona; nigdy nie widzi twoich plików. Strona Komunikaty pobiera też swój moduł głosowy, jednorazowo i na Twoje żądanie; komunikaty nie są wysyłane.

### Bez instalowania czegokolwiek

Na komputerze dwukrotne kliknięcie `index.html` otwiera edytor w przeglądarce. To wygodne na próbę. Przeglądarka za każdym razem ponownie prosi wtedy o dostęp do folderu projektu.

### Jeśli instalacja się nie udaje

- **Nie widzę „Zainstaluj aplikację”.** Użyj Chrome lub Edge (Safari na iPhonie i iPadzie). Na Androidzie zajrzyj do menu **⋮**. Edytor może być już zainstalowany: poszukaj jego ikony.
- **Plik .bat mówi, że trzeba rozpakować zip.** Zip nie został rozpakowany: kliknij plik zip prawym przyciskiem > **Extract All…**, a potem uruchom plik .bat z nowego folderu.
- **Zamknąłem czarne okno.** Zainstalowana aplikacja działa bez niego. Przed instalacją po prostu uruchom program startowy jeszcze raz.
- **Program startowy mówi, że port jest zajęty.** Inny program używa portu 8765. Zamknij go i uruchom program startowy ponownie.

## Pierwsze kroki

**Projekt to robocza kopia plików aparatury, przechowywana na Twoim urządzeniu.** Łączy trzy rzeczy, które zawsze idą razem: strukturę karty SD, model EdgeTX i konfigurację EdgeTX Switcher. Pracujesz na projekcie, a potem zapisujesz go w aparaturze. Edytor nigdy nie pracuje bezpośrednio w aparaturze.

Za pierwszym razem dotknij **Nowy projekt**:

| Krok | |
| --- | --- |
| **1. Struktura wyjściowa** | Aparatura podłączona przez USB, folder na urządzeniu (struktura Companion, kopia karty SD) lub pełna kopia zapasowa. Edytor sprawdza, czy to naprawdę struktura aparatury. Nic nie jest w niej zmieniane. |
| **2. Model i konfiguracja** | Model EdgeTX: proponowany jest ten wybrany w aparaturze; **Nowy model…** tworzy nowy. Jego konfiguracja: zachowaj tę ze struktury albo zastąp ją profilem (quad, tinywhoop, samolot, szybowiec, helikopter, samochód…) lub pustymi ustawieniami. |
| **3. Folder projektu** | Pusty folder na tym urządzeniu: możesz go utworzyć w oknie, które się otworzy. Folder, w którym są już pliki, albo katalog główny dysku lub karty zostaje odrzucony. |

Kroki wykonuje się jeden po drugim; **Zmień** wraca do kroku już wykonanego. **Utwórz projekt** kopiuje potem pliki, odczytuje je ponownie i porównuje. Dzienniki, zrzuty ekranu, firmware i głosy innych języków są pomijane.

Masz już strukturę aparatury w folderze tego urządzenia, na przykład z Companion? **Otwórz projekt** otwiera ją bez zmian.

![Ekran startowy edytora](../EN/img/editor_home.jpg)

![Nowy projekt](../EN/img/editor_steps.jpg)

**Następnym razem.** Duży przycisk **Wznów** pokazuje model i datę: otwiera ponownie wszystko, także zmiany jeszcze niezapisane. Pod nim **Folder projektu** pokazuje, gdzie jest projekt, a **Zmień** otwiera inny.

**Ścieżka folderu.** Przeglądarka podaje edytorowi tylko nazwę folderu, nigdy jego ścieżkę. Na komputerze dotknij ołówka obok folderu i jeden raz wklej jego pełną ścieżkę: edytor sprawdza, czy prowadzi do tego folderu, zapamiętuje ją na tym urządzeniu i pokazuje wszędzie. Symbol odróżnia katalog główny karty lub dysku od zwykłego folderu.

![Wznów](../EN/img/editor_resume.jpg)

**Nad czym pracujesz.** Model, projekt i napis „zapisane” lub „niezapisane” są zawsze widoczne, na stronie Przyciski i na stronie Model: obok nazwy na górnym pasku albo w wierszu tuż pod nim na telefonie i w wąskim oknie. Dotknij tego wiersza, aby otworzyć menu **Projekt**.

Później wszystko jest w dwóch menu górnego paska, **Projekt** i **Zapisz · Eksportuj**, takich samych na stronie Przyciski i na stronie Model. Pełna kopia zapasowa upuszczona na stronę staje się punktem wyjścia nowego projektu; pojedynczy plik się nie otwiera, bo należy do swojego modelu i swojej struktury. Przy pierwszym uruchomieniu krótki przewodnik przedstawia ekran; można go obejrzeć ponownie z ustawień narzędzia.

Aby dostać się do karty SD, podłącz aparaturę przez USB i wybierz na niej tryb **USB Storage**: karta pojawia się jak pendrive.

**Projekt nigdy nie leży w katalogu głównym karty ani dysku.** To folder Twojego urządzenia. Jeśli wybierzesz samą aparaturę, edytor zaproponuje utworzenie z niej nowego projektu. Sprawdza też, czy wybrany folder to naprawdę struktura aparatury (plik `edgetx.sdcard.version`, foldery `MODELS`, `SCRIPTS`…); jeśli nie, odrzuca go i o tym mówi. Zob. [Projekt](#projekt).

**Ekran roboczy** czyta się od lewej do prawej:

- po lewej **strony** jako miniatury;
- pośrodku **klawisze** aparatury i **ekran** aparatury;
- po prawej karty **Ogólne**, **Footer**, **Stan** (oraz **Pasek** w trybie dotykowym), a dalej **ustawienia** wybranego elementu.

Na telefonie lub w wąskim oknie te karty (**Ogólne**, **Footer**, **Stan**, **Pasek**) są nad stronami.

**Aparatura** jest rozpoznawana sama po otwarciu projektu. Aby wybrać inną, kliknij jej nazwę pod nazwą pliku (lub ⚙️ > 🔧 > **Aparatura i rozmiary ekranu**): każda aparatura ma własny wiersz, nawet gdy dwie mają ten sam ekran. Podgląd przyjmuje rozmiar jej ekranu, a klawisze kształt jej przycisków, gdy jest znany ([szczegóły](#ustawienia-narzędzia)).

Każde ustawienie ma jednozdaniową pomoc pod małym **?**, z odnośnikiem do części instrukcji. **Duży tekst** (duży tekst) i stale widoczną pomoc włącza się w ustawieniach narzędzia.

## Tryb TEST

Plik otwiera się w trybie **TEST** (na zielono). W podglądzie o trybie przypomina zielona plakietka **T** w lewym górnym rogu górnego paska, w miejscu logo EdgeTX; w EDIT miga czerwone **E**. Reszta paska pozostaje widoczna. Ekran reaguje jak ekran aparatury: wypróbuj ustawienia, zanim je skopiujesz.

![Tryb TEST](../EN/img/editor_simulation.jpg)

| Aby… | Zrób… |
| --- | --- |
| Nacisnąć przycisk | Kliknij jego klawisz lub pole albo wpisz od 1 do 6 na klawiaturze. |
| Zmienić stronę | Kliknij strzałki pod ekranem albo użyj ← i → na klawiaturze. |
| Pokazać menu Footer | Włącz przełącznik **Footer** (nazwa każdego przełącznika jest tuż nad nim). |
| Słyszeć komunikaty | Włącz przełącznik **Audio**. To komunikaty przycisków i stron; nazwy w tabeli stanu to teksty, na aparaturze tak samo jak tutaj, i nie są wypowiadane. Komunikaty funkcji Play track i [skryptów Lua modelu](#skrypty-lua-modelu) słychać zawsze: na aparaturze przełącznik `MUTE` też ich nie wycisza. |
| Słyszeć i widzieć sygnały | Patrz na głośnik **Sygnały** po prawej stronie **Uzbrojony**: zapala się przy każdym sygnale aparatury (zob. [niżej](#sygnały-dźwiękowe)). |
| Sterować próbą prawdziwą aparaturą | Podłącz ją przez USB w trybie Joystick (zob. [niżej](#prawdziwa-aparatura)). |
| Wypróbować blokadę w locie | Włącz przełącznik **Uzbrojony**. Jeśli kłódka jest zamknięta, widać LOCKED, a przyciski są zablokowane; jeśli strony zmieniają tylko trymy, strzałki już ich nie zmieniają. |
| Zmienić tabelę stanu | Przeciągnij zakresy kanałów pod ekranem (lub ← i →, gdy zakres jest zaznaczony). |
| Poruszyć drążkiem | Przeciągnij jego rysunek pod ekranem, gdy aparatura ma diody wokół drążków (zob. [niżej](#drążki-i-ich-diody-led)), albo użyj części **TEST** na stronie **Model**. |
| Symulować odpowiedź drona | W **Symulowana telemetria** (gdy włączone jest [potwierdzenie przez telemetrię](#potwierdzenie-przez-telemetrię)) dotknij kanału, aby dron przestał go potwierdzać. |
| Wrócić do stanu początkowego | Kliknij **Resetuj**. |

Pod każdym klawiszem widać tekst jego pola, jak na aparaturze.

**Testowana jest jedna aparatura.** Gdy zestaw ma model EdgeTX, ten tryb i część **TEST** na stronie **Model** pokazują tę samą aparaturę: uzbrojenie, kanały, menu Footer, dźwięk, bieżąca strona, naciśnięte przyciski i trymy są po obu stronach takie same. Kanały są obliczane z modelu takiego, jaki będzie po zapisie.

- **Uzbrojony** i zakresy kanałów poruszają elementami modelu: aby uzbroić model, który wymaga SE w dole, wciśniętego SF i gazu na zero, edytor wykonuje te ruchy, a strona Model pokazuje SE w dole.
- Gdy kanałem steruje przycisk EdgeTX Switcher, jego zakres naciska ten przycisk.
- Gdy żaden element nie może dać żądanej wartości, kanał jest **wymuszany**: jest to napisane pod zakresem i na stronie Model, dopóki model go nie zmieni lub do **Resetuj**.

Bez modelu EdgeTX przełącznik **Uzbrojony** i zakresy działają tylko na ekran.

Kliknij **EDIT**, aby zmienić ustawienia.

### Drążki i ich diody LED

Niektóre aparatury mają pierścień diod wokół każdego drążka. EdgeTX steruje nimi skryptami Lua z `/SCRIPTS/RGBLED/`, uruchamianymi przez funkcje specjalne **RGB leds** modelu lub aparatury: stały kolor, tęcza, ruchomy punkt, światło podążające za drążkiem…

![TEST: drążki i ich diody, po obu stronach Reset](../EN/img/editor_leds.jpg)

- **Strona Przyciski**: gdy aparatura ma te diody, a model ich używa, po każdej stronie **Resetuj** narysowany jest drążek.
- **Strona Model**, część **TEST**: dwa drążki są zawsze narysowane, z trymami; pierścień świeci, jeśli aparatura go ma.
- **Działają prawdziwe skrypty**, te z projektu, 20 razy na sekundę jak na aparaturze. Gdy przycisk włącza inną funkcję specjalną, światło zmienia się od razu. Jeśli projekt nie ma tego folderu, edytor używa skryptów dostarczanych z EdgeTX.
- **Poruszanie drążkiem**: przeciągnij jego rysunek; na krawędzi pierścienia jest na końcu ruchu. Dwukrotne kliknięcie lub dotknięcie: powrót do środka. Suwaki strony Model i kanały nadążają.
- Skrypt, którego nie ma na karcie SD lub który zatrzymuje się na błędzie, jest wymieniony pod drążkami.

Aparatury, dla których EdgeTX podaje położenie diod: RadioMaster TX15, TX15 MAX, GX15, GX10, TX16S MK3, FlySky ST16. W Jumper T15 Pro, T18-H7 i T22 EdgeTX steruje jednym kolorem całości: pierścień jest jednolity. Pierścienie są czasem opcją: edytor pokazuje to, czego żąda model, a nie to, co zamontowano w twojej aparaturze. Kolory porównano z kolorami firmware EdgeTX 2.12.5 skompilowanego ze źródeł, na ponad 6000 cykli, z 21 skryptami EdgeTX.

### Sygnały dźwiękowe

Głośnik **Sygnały** po prawej stronie przełącznika **Uzbrojony** na stronach Przyciski i Model jest w spoczynku szary. Zapala się raz na sygnał: dwa szybkie błyski przy sygnale podwójnym, trzy przy potrójnym. Sygnał słychać w tej samej chwili, z wysokością i długością jak na aparaturze.

| Co wydaje sygnał | Szczegóły |
| --- | --- |
| **Mix warning** (Warning 1, 2 lub 3 w wierszu miksu) | 1, 2 lub 3 sygnały co 4 sekundy, dopóki wiersz działa |
| Funkcje **Play sound** | 16 dźwięków EdgeTX, z ich powtarzaniem |
| **Trymy** | Przy każdym kroku, pośrodku i na końcu; wyłączony trym nie wydaje sygnału |
| **Drążki i potencjometry pośrodku** | Jeśli są wybrane w **Center beep**, w ustawieniach modelu na aparaturze |
| **Stopery** | Odliczanie i koniec; stopery działają w TEST, a strefa **Timer** górnego paska pokazuje ich wartość |

- **Dlaczego ten sygnał?** Najedź na głośnik lub dotknij go: ostatni sygnał jest wyjaśniony, na przykład „mix warning, CH8 BUZZER (1 beep)”.
- Gdy projekt ma plik głosowy dla zdarzenia (`SYSTEM/midtrim.wav`, `mixwarn1.wav`, `timovr1.wav`…), aparatura odtwarza go zamiast sygnału: edytor też.
- **Przekreślony głośnik**: ustawienie **Sygnały** aparatury jest na „brak” lub „tylko alarmy” (część **Ustawienia aparatury**).
- Dźwięk wyłącza się w ustawieniach narzędzia; głośnik nadal się zapala.
- Nie są symulowane: ostrzeżenia aparatury (akumulator, utrata telemetrii, kontrole przy włączeniu), sygnał klawiszy i ekranu oraz wibracje.

Sygnały i stopery porównano z firmware EdgeTX 2.12.5 skompilowanym ze źródeł: ponad 340 000 identycznych sygnałów, w tej samej chwili.

### Prawdziwa aparatura

> ⚠️ **Eksperymentalne**: ten tryb jest nowy. Wypróbowano go z RadioMaster TX15 MAX.

Podłączona przez USB aparatura może sterować próbą: poruszasz jej drążkami i przełącznikami, a strony Przyciski i Model nadążają. Niczego nie trzeba instalować.

1. Otwórz model w edytorze i wybierz **TEST**.
2. Podłącz włączoną aparaturę przez USB. Na aparaturze wybierz **USB Joystick (HID)**. Aparatura ma tylko jeden tryb na podłączenie: po trybie Storage odłącz ją i podłącz ponownie.
3. Na aparaturze wybierz ten sam model i porusz drążkiem. Przełącznik **Aparatura** po prawej stronie **Sygnały** włącza się sam, a zielony wiersz podaje nazwę aparatury.

> ⚠️ **Aparatura nadal nadaje.** Zostaw drona lub samolot wyłączony albo zdejmij śmigła.

![TEST: steruje prawdziwa aparatura; przycisk, którego nie zgłasza, ma kropkowany numer](../EN/img/editor_usb.jpg)

W tym trybie aparatura EdgeTX wysyła tylko swoje kanały. Na podstawie modelu edytor znajduje elementy, które je wytwarzają:

| Aparatura wysyła | Edytor znajduje |
| --- | --- |
| **CH1–CH8**: ich wartość, od −100 do +100 % | Położenie drążków i potencjometrów, przełączniki i przyciski dające tę wartość |
| **CH9–CH32**: tylko „powyżej zera” lub nie | Przełącznik lub przycisk, który przenosi kanał z jednej strony na drugą |
| Nic więcej: ani wyświetlanej strony, ani naciśnięcia SW1–SW6, ani trymów | Przycisk lub przełącznik znajdowany jest po kanale, który zmienia; jeśli nie zmienia żadnego, klika się go w edytorze |

- **Kropkowany numer** pod klawiszem: aparatura nie zgłasza tego przycisku, bo po naciśnięciu nie zmienia się żadna odebrana wartość. Kliknij go w edytorze.
- **Co aparatura mówi o każdym elemencie**: jest napisane pod potencjometrami i przełącznikami strony **Model** i streszczone pod **Szczegóły**. Przykłady: „reported only when it passes −90 % (CH12)” dla potencjometru używanego tylko jako próg, którego położenia aparatura nie wysyła; „reported only with SF” dla kombinacji; „niezgłaszany przez aparaturę” dla elementu, od którego nie zależy żaden kanał.
- **Menu Footer**: otwiera się też w edytorze, jeśli jego przełącznik sam zmienia jakiś kanał. W przeciwnym razie użyj przełącznika **Footer** edytora. Jego przyciski ◀ ▶ nie zmieniają kanału: aparatura ich nie zgłasza.
- **Ostatni odebrany gest**: zielony wiersz mówi, co edytor właśnie znalazł, na przykład „SE↓ + SF (CH5)”. Gdy kilka elementów daje tę samą wartość, wybiera najprostszy gest.
- **Jeszcze nie odebrano**: na niektórych urządzeniach kanał dociera dopiero po poruszeniu. Porusz raz każdym drążkiem i każdym przełącznikiem.
- **Wartość wymuszona**: żaden element modelu nie daje odebranej wartości. Sprawdź, czy aparatura jest na tym samym modelu, z tymi samymi ustawieniami.
- **Dźwięki**: aparatura odtwarza swoje komunikaty i sygnały, a edytor swoje. Gdy aparatura jest podłączona, dla elementów już na niej poruszonych nic nie jest odtwarzane. Aby wyciszyć edytor, wyłącz **Odtwarzaj komunikaty i sygnały także w edytorze** w **Szczegóły**; głośnik **Sygnały** nadal się zapala.
- **Strony**: trym lub klawisz zmieniający strony na aparaturze nie zmienia ich w edytorze, bo aparatura tego nie wysyła. Zmieniaj je w edytorze strzałkami lub trymami strony Model. Gdy edytor rozpozna przycisk naciśnięty na aparaturze, pokazuje stronę tego przycisku.
- **Przejęcie sterowania**: wyłącz przełącznik **Aparatura**. Dopóki jest włączony, elementu trzymanego przez aparaturę nie da się poruszyć w edytorze.

Potrzebny jest Chrome lub Edge na komputerze albo Chrome 156 (lub nowszy) na Androidzie. Na iPhonie i iPadzie przeglądarka nie odbiera aparatury. Joystick USB modelu musi być w trybie **Classic**, czyli w ustawieniu początkowym EdgeTX.

Sprawdzono z raportami USB obliczonymi przez firmware EdgeTX 2.12.5 skompilowany ze źródeł, czytanymi tak jak Chrome w Windows i Chrome na Androidzie: 216 gestów na quadzie, tiny whoopie, latającym skrzydle, szybowcu i śmigłowcu, wszystkie znalezione.

## Tryb EDIT

W trybie **EDIT** (na czerwono) kliknij to, co chcesz zmienić: ustawienia otwierają się po prawej. Podgląd nadąża za każdą zmianą. Nad ekranem i klawiszami wskaźnik myszy jest ołówkiem w EDIT, a dłonią w TEST. Ten przełącznik jest na górnym pasku, w tym samym miejscu co Zapis / Odczyt na stronie modelu; na telefonie to **E** / **T**.

![Tryb EDIT: ustawienia przycisku SW2](../EN/img/editor_edit.jpg)

### Strony

Kliknij stronę w lewej kolumnie. Po prawej ustawiasz jej nazwę, tytuł, liczbę przycisków w rzędzie, wskaźniki grup i dźwięk. Przyciski **Wcześniej**, **Później**, **Powiel** i **Usuń** przenoszą, kopiują lub usuwają stronę.

Gdy dodajesz drugą stronę, a nic jeszcze nie zmienia stron, edytor dodaje dwie strzałki do menu Footer (przytrzymać SF, potem SW1 lub SW6) i o tym mówi. Żaden trym nie jest nigdy używany bez twojego wyboru.

**Myszą lub palcem** przeciągnij miniaturę (palcem: długie naciśnięcie, potem przeciągnięcie):

- na inną stronę: obie strony dostają czerwone ramki połączone strzałką ⇄; po puszczeniu edytor proponuje je **zamienić**, stronę **tylko przenieść** albo **powielić** ją za stroną docelową;
- na **Dodaj stronę**: pojawia się **+** z „Powiel na końcu”; po puszczeniu strona jest kopiowana na koniec bez pytania;
- z **Ctrl** (Option na Macu) pojawia się **+**: po puszczeniu edytor od razu proponuje **powielić** stronę za stroną docelową.

Gdy palec lub mysz zbliża się do końca listy stron, lista przewija się sama, szybciej przy krawędzi; zatrzymuje się, gdy tylko się oddalisz. Lista zostaje na miejscu, gdy coś zmieniasz lub otwiera się inna strona.

Kopia strony nie przejmuje wyjść przycisków (przełączników logicznych, zmiennych globalnych), które działałyby podwójnie: ustaw je na kopii.

**Weź strony z…** pod listą kopiuje strony z innej konfiguracji (pliku z projektu lub innego pliku). Zaznacz strony: trafią za twoje. Opcja przejmuje też ustawienia ogólne, menu Footer i tabelę stanu. Wyjścia dostają numery wolne tutaj i w modelu EdgeTX; zmienione numery są pokazane.

### Przyciski

Kliknij klawisz lub pole ekranu. Ustawiasz:

- **wyświetlany tekst** lub **piktogram**;
- **komunikat**, do odsłuchania przez ▶ (zob. [Komunikaty głosowe](#komunikaty-głosowe));
- **to, czym steruje przycisk**: przełącznik logiczny lub zmienną globalną. Proponowany numer jest wolny w ustawieniach i w modelu EdgeTX. Tuż poniżej wiersz **Kanał** mówi, którym kanałem modelu steruje i jaką wartość wysyła, z przyciskiem do wyboru lub zmiany (zob. [Powiązanie przycisków z kanałami](#łączenie-przycisków-z-kanałami));
- **kolory** po włączeniu i po wyłączeniu;
- **miganie**, tekst po wyłączeniu i stan przy włączeniu aparatury;
- **okno informacyjne**: tekst pokazywany nad wszystkim przy każdym naciśnięciu, podczas gdy przycisk działa, z małym numerem wersji EdgeTX Switcher. Czas jego wyświetlania jest w ustawieniach ogólnych (domyślnie 3 s). W TEST pojawia się jak na aparaturze. W dostarczonym pliku ma je koło zębate menu Footer: to prosty sposób, by zobaczyć na aparaturze zainstalowaną wersję.

Aby sterować tą samą funkcją z dwóch miejsc (dwie strony albo strona i menu Footer), daj dwóm przyciskom poza grupami dokładnie te same wyjścia: stają się **przyciskami połączonymi** i mają jeden wspólny stan, w TEST jak na aparaturze.

### Grupy

Nad ekranem klawisze jednej grupy są zebrane w **dymku**. Grupę można utworzyć na dwa sposoby:

- **uchwyty**: gdy wskaźnik jest nad rzędem lub gdy dymek jest wybrany (dotknij jednego z jego klawiszy), na każdym końcu pojawia się wąski uchwyt, także przy krawędzi rzędu. Przeciągnij go na zewnątrz, aby dodać sąsiedni przycisk, do środka, aby jeden usunąć (na przykład prawy uchwyt grupy SW4–SW6 przeciągnięty na SW5 zostawia SW6 osobno). Na telefonie uchwyty są pod rzędem, połączone z krawędzią dymku cienką kropkowaną linią;
- **długie naciśnięcie** klawisza: wokół niego zapełnia się pierścień. Gdy się zamknie, dotykaj sąsiednich klawiszy, aby dodać je do grupy lub z niej usunąć. **Zielony ptaszek** oznacza klawisz początkowy: dotknij go lub naciśnij Enter, aby potwierdzić. Esc anuluje całe trwające grupowanie.

Rodzaj grupy, RADIO lub EXCLUSIVE, wybiera się w jej ustawieniach.

**Ustawienie należy do grupy, wartość do przycisku.** Gdy model jest otwarty, na dymku widać, czym steruje grupa, a pod każdym przyciskiem jego wartość (60 %, 80 %, PIDMIN…). Dotknij wartości, aby zmienić ją suwakiem; ten sam suwak jest w części połączeń modelu. Gdy grupa jest wyborem (na przykład profilu ustawień), nie ma suwaka: okno proponuje nazwy, a przycisk, który miał wybraną nazwę, otrzymuje drugą; nazwę zmienia się w tym samym miejscu, a dokładna wartość jest w ustawieniach zaawansowanych. Wystarczą gesty na dymku:

- przycisk **dodany** do grupy przejmuje jej ustawienie, z proponowaną wartością pomiędzy już istniejącymi;
- przycisk **wyjęty** z grupy niczym już nie steruje: jego dymek jest kropkowany, można go połączyć. Po powrocie do grupy odzyskuje swoją wartość, także po zamknięciu edytora: jest ona zapisana na tym urządzeniu, nie w pliku;
- przycisk **przeniesiony** z jednej grupy do drugiej opuszcza stare ustawienie i przejmuje nowe;
- pojedyncze przyciski **połączone** w grupę zachowują to, czym sterowały; naraz aktywny jest tylko jeden.

Komunikat mówi, co się zmieniło; **Cofnij** odwraca gest za jednym razem, przyciski i model razem. Zbyt nietypowe ustawienie zrobione ręcznie nie jest zmieniane: dodany przycisk pozostaje wolny, o czym edytor informuje.

### Menu Footer, tabela stanu i ustawienia ogólne

Karty u góry prawej kolumny otwierają:

- **Footer** (menu Footer): jego przyciski, elementy, które je pokazują, i długość impulsów;
- **Stan** (tabela stanu): jej pola, śledzone kanały, tekst każdej wartości i potwierdzenie przez telemetrię;
- **Ogólne** (ustawienia ogólne): język, elementy zmieniające strony, komunikaty, kolory, blokadę w locie, tryb dotykowy i przełącznik 6-pozycyjny.

W ustawieniach ogólnych i tabeli stanu klawisze bieżącej strony pozostają widoczne z dymkami, jak przy menu Footer. Dotknij jednego, aby go edytować: otwiera się jego strona z tym klawiszem wybranym. Tylko przełącznik **Footer** nad klawiszami (lub element sterujący, który je pokazuje) pokazuje lub ukrywa to menu w podglądzie: zmiana karty lub strony tego nie zmienia.

Odnośnik **Wartość domyślna** przywraca ustawieniu pierwotną wartość.

### Potwierdzenie przez telemetrię

Dron może potwierdzić, że żądany stan jest naprawdę jego stanem: w polu tabeli stanu pojawia się mały zielony ptaszek albo, gdy go nie potwierdza, mały czerwony krzyżyk z komunikatem. Zasadę, to, co dron może potwierdzić, i to, co jest potrzebne po stronie drona i ELRS, opisuje instrukcja skryptu, część [Potwierdzenie przez telemetrię](MANUAL.md#potwierdzenie-przez-telemetrię).

![Karta Status: potwierdzenie przez telemetrię](../EN/img/editor_telemetry.jpg)

Na karcie **Stan** włącz **Sprawdzaj rzeczywisty stan drona**. Edytor rozpoznaje uzbrojenie i tryb lotu po twoich polach i po blokadzie oraz przygotowuje ich sprawdzanie. Potem w razie potrzeby ustawiasz:

- **wspólny komunikat o braku potwierdzenia**: „Telemetry failure” po angielsku, dostarczony, albo własny;
- **wspólny czas**: czas dany dronowi na odpowiedź, od 0.5 do 20 sekund (na początku 5 sekund);
- dla **każdego sprawdzanego kanału**: oczekiwaną odpowiedź dla każdej wartości (Armed, Disarmed, tryb Angle…), własny komunikat i czas oraz czujnik do odczytu. `FM` podaje tryb lotu; inny czujnik drona podaje liczbę. Czujniki **łącza radiowego** (`RQly`, `TPWR`, `1RSS`…) są na liście osobno: nic nie mówią o dronie;
- **Dodaj kanał…**: można sprawdzać także kanał bez pola; komunikat jest wtedy jedynym znakiem.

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
5. **Enter** lub **Kopiuj** potwierdza; **Esc** lub **Anuluj** rezygnuje.

W oknie kopiowania niczego nie wpisuje się kodem:
- **tekst** się wpisuje albo zastępuje piktogramem przez **Piktogram…**;
- **kolory** wybiera się z palety;
- **to, czym steruje przycisk**, jest na początku puste. Dodaj wyjścia przez **+ Przełącznik logiczny** lub **+ Zmienna globalna** (proponowany jest wolny numer) albo kliknij **Weź wyjścia kopiowanego przycisku**. Bez wyjścia przycisk niczym nie steruje.

Kopia w miarę możliwości zachowuje rodzaj skopiowanego przycisku:
- w menu Footer klawisz docelowy **przyjmuje rodzaj skopiowanego przycisku**: chwilowy (MOMENTARY) lub nie;
- strona nie ma przycisków chwilowych: przycisk chwilowy skopiowany na stronę staje się tam zwykłym przyciskiem;
- opcja, która nie może tam działać, jest pomijana, a okno o tym mówi (na przykład TEXT_OFF na klawiszu grupy);
- **kłódka** (opcja LOCK) przechodzi na klawisz docelowy, jeśli może on ją mieć (pojedynczy przycisk): znika z pierwotnego przycisku, bo jest tylko jedna kłódka. W przeciwnym razie zostaje na pierwotnym przycisku.

**Kopiuj** jest wyszarzony tylko przy kopii, która naprawdę nie może działać, na przykład dwa przyciski tej samej grupy z tymi samymi wyjściami. Problem jest pokazany na czerwono.

Na klawiszu strony puszczenie bez przeciągania po zapełnieniu pierścienia rozpoczyna grupowanie (zob. „Grupy”).

### Cofanie zmiany

Przyciski **Cofnij** i **Ponów** u góry cofają lub ponawiają zmianę po zmianie. Są te same na stronie Przyciski i na stronie Model, w kolejności twojej pracy: każdy krok otwiera stronę i część, w której dokonano zmiany, i ją nazywa. Działają też po zapisie: zestaw trzeba wtedy zapisać ponownie. Otwarcie innego projektu lub innego modelu opróżnia tę listę; wcześniejsze wersje pozostają w **Historia**.

## Komunikaty głosowe

Pod polem **Komunikat** przycisku edytor pokazuje stan pliku dźwiękowego w projekcie:

- ✓ i jego format, gdy aparatura go czyta;
- ⚠ gdy brakuje go w projekcie;
- ⚠ gdy aparatura nie czyta jego formatu, z odnośnikiem **Przekształć…**.

Aparatura czyta pliki WAV mono, PCM 16 bitów przy 8, 16 lub 32 kHz albo A-law lub µ-law przy 8 kHz.

**Wybierz dźwięk…** otwiera plik z komputera: WAV, MP3, M4A lub dowolny format czytany przez przeglądarkę.

1. Jeśli aparatura nie czyta tego formatu, dźwięk jest zamieniany na WAV mono 16 bitów przy 32 kHz. Posłuchaj wyniku przed skopiowaniem.
2. Proponowana nazwa jest oczyszczana: litery bez znaków diakrytycznych, cyfry, `_` i `-`. Pełna ścieżka ma najwyżej 42 znaki.
3. **Kopiuj do /SOUNDS/…** zapisuje plik w folderze komunikatów struktury, a potem go odczytuje. Istniejący plik nigdy nie jest zastępowany bez twojej zgody.

Jeśli przeglądarka nie może zapisywać w projekcie, dźwięk jest pobierany: skopiuj go samodzielnie.

### Tworzenie komunikatów

Strona **Komunikaty** (strona Model, grupa Ustawienia) tworzy komunikat z tekstu, głosem z folderu komunikatów.

1. **Wybierz folder…**: folder na Twoim urządzeniu z komunikatami jednego głosu, najlepiej około dziesięciu. Musi być poza projektem i aparaturą. Jeśli nie masz własnego głosu, użyj opcji **Dołączony wolny głos**.
2. **Przeanalizuj głos**: za pierwszym razem pobierany jest moduł głosowy języka (od 86 do 200 MB), który pozostaje na urządzeniu. Naciśnij ponownie, gdy zmieni się zawartość folderu.
3. Wpisz pole **Nazwa komunikatu** (najwyżej 8 znaków), potem w polu **Wymowa** to, co komunikat ma powiedzieć. Naciśnij **Utwórz wersje (3)**. Posłuchaj ich; **Utwórz nowe wersje (3)** daje kolejne. W razie potrzeby ustaw pauzy, wysokość, szybkość i głośność.
4. **Zachowaj wersję** zapisuje plik w folderze. Wersje niezachowane nie są nigdzie zapisywane.

- „/” lub przecinek oznacza pauzę; słowo WIELKIMI LITERAMI jest wymawiane z naciskiem;
- tekst z pola **Wymowa** jest wymawiany dokładnie tak, jak jest napisany: liczby i skróty pisz tak, jak brzmią. **Automatycznie** proponuje tekst na podstawie nazwy;
- **Skopiuj część komunikatu** zachowuje część istniejącego komunikatu, aby „OSD 2” i „OSD 3” zaczynały się dokładnie jak „OSD 1”. Wybierz komunikat w folderze: za pierwszym razem edytor pyta, co on mówi. Napisz wszystkie słowa, które słyszysz, dzięki temu cięcie wypada we właściwym miejscu. Tekst pojawia się w polu **Wymowa**, cały zaznaczony: zmniejsz zaznaczenie dwoma uchwytami i zmień resztę. Zaznaczony fragment jest przejmowany bez zmian. Jeśli słychać połączenie, dostosuj **Początek zachowanego fragmentu** i **Koniec zachowanego fragmentu** z wybranym krokiem.

Dla przycisku: **Moje komunikaty…**. Do projektu kopiowany jest tylko wybrany komunikat.

> ⚠️ Używaj tylko własnego głosu, głosu wolnego lub głosu osoby, która wyraziła zgodę, i nie rozpowszechniaj komunikatów bez tego prawa.

Dostępne po angielsku, francusku, hiszpańsku, niemiecku, portugalsku i włosku. Wymaga zainstalowanej aplikacji lub oficjalnej strony. Na iPhonie, iPadzie i w Firefoksie komunikaty pozostają w aplikacji: **Dodaj komunikaty…** i **Eksportuj (zip)** zastępują folder.

## Tryb dotykowy i górny pasek

W **Ustawienia ogólne > Tryb dotykowy** włącz dotykanie pól (`TOUCH = ON`) i, jeśli chcesz, trymy rysowane przez widżet (`TRIMS = ON`). Tryb dotykowy jest proponowany dla aparatur z ekranem dotykowym.

Karta **Pasek** (górny pasek) jest zawsze dostępna. Jej przełącznik **Tryb dotykowy (TOUCH)** u góry włącza lub wyłącza tryb dotykowy; gdy jest wyłączony, karta wyjaśnia, że wirtualny pasek nie jest używany. Przy włączonym trybie dotykowym ustawiasz:

- wskaźnik pokazuje zajęte miejsce na szerokości paska;
- każda strefa ma swoją szerokość (− i +), miejsce (← i →) i ustawienia;
- **Dodaj strefę** dodaje nową: strona, godzina, stan aparatury, wartość, stoper, tekst, stan przełącznika;
- **Importuj z modelu (.yml)** przejmuje prawdziwy górny pasek modelu EdgeTX (`.yml`). Widżety, których pasek nie może odtworzyć, stają się oznaczonymi strefami tekstu.

W TEST podgląd pokazuje widok trybu dotykowego; kliknięcie strefy „state of a switch” zmienia jej stan, kliknięcie strefy strony zmienia stronę.

## Aparatury z przełącznikiem 6-pozycyjnym

> ⚠️ **Eksperymentalne**: tego trybu nie wypróbowano jeszcze na prawdziwej aparaturze.

Dla TX16S MK II i MK I, T16 i T18 wybierz aparaturę z listy. W **Ustawienia ogólne > Przełącznik 6-pozycyjny** włącz **6 pozycji to przyciski**:

- źródłem przełącznika jest zwykle `6POS`;
- przełącznik „zastosuj pozycję” jest opcjonalny, na przykład `SH_`;
- każda strona ma tylko jedną grupę RADIO, bez menu Footer i kłódki; edytor zgłasza każdą różnicę.

W TEST klawisze oznaczają sześć pozycji. Wybranie pozycji już ustawionej nic nie robi, jak na aparaturze. Dioda pozycji świeci na biało, żółty znacznik pokazuje pozycję, gdy nie jest to aktywny przycisk, a przycisk **Zastosuj pozycję** symuluje przełącznik `SIXPOS_APPLY`.

Profile uwzględniają ten przełącznik: jedna grupa wyboru na stronę, bez pojedynczego przycisku.

## Sprawdzanie

U góry wskaźnik ✅ potwierdza, że aparatura przyjmie plik. W przeciwnym razie pokazuje liczbę błędów: kliknij, aby je zobaczyć. Komunikaty są takie jak w aparaturze, w języku pliku. Punkty „to check” nie blokują zapisu.

Liczba dotyczy całego zestawu i jest taka sama na stronie Przyciski i na stronie Model. Panel opisuje pokazaną stronę; wiersz („Strona Model, do sprawdzenia: …” lub „Strona Przyciski, do sprawdzenia: …”) prowadzi do punktów drugiej.

Gdy zestaw ma model EdgeTX, panel pokazuje także jego stan:

- gotowy albo liczba ustawień, które zostaną uzupełnione przy zapisie;
- ustawienia zrobione ręcznie, które przeszkadzają, przy danym przycisku, na przykład przełącznik logiczny ustawiony na AND;
- zasoby modelu: użyte przełączniki logiczne z 64, użyte zmienne globalne, z ostrzeżeniem w pobliżu granic.

## Projekt

Edytor zawsze pracuje na **jednym projekcie**, ze wszystkim, co należy do modelu:

| Część | Plik na karcie |
| --- | --- |
| EdgeTX Switcher (skrypt i widżet) | `/SCRIPTS/SWPAGE/`, `/SCRIPTS/FUNCTIONS/swpage.lua`, `/WIDGETS/SwPage/`, `/WIDGETS/SwPgNum/`, `/WIDGETS/SwAudio/` |
| Konfiguracja EdgeTX Switcher | `/SCRIPTS/SWPAGE/<model>.txt` |
| Model EdgeTX | `/MODELS/<file>.yml`, ten z nazwą modelu |
| Ustawienia aparatury | `/RADIO/radio.yml` |
| Używane pliki | obrazek modelu (`/IMAGES/`), zapowiedzi przycisków i funkcji specjalnych (`/SOUNDS/`), skrypty funkcji specjalnych, LED i mikserów razem z dźwiękami, które wymieniają, i plikami, które otwierają, widżety Lua ekranów |

Projekt jest podany na górze obu menu, ze stanem „wszystko zapisane” albo „zmiany niezapisane”.

Trzy proste zasady:

- **Zapisz** zapisuje wszystko w projekcie;
- **Eksportuj kopię do…** zapisuje wszystko gdzie indziej, na przykład w aparaturze: projekt się nie zmienia;
- **Aktualizuj z aparatury** bierze zestaw z aparatury i od razu zapisuje go w projekcie: potem nie zostaje nic do zapisania.

Dzięki temu nic nigdy nie jest skopiowane połowicznie: po kopii aparatura ma dokładnie to, co pokazuje edytor.

**Gdy czegoś brakuje.** Projekt nigdy nie otwiera się w połowie. Jeśli model nie ma jeszcze konfiguracji albo struktura nie ma modelu EdgeTX, edytor proponuje utworzyć to, czego brakuje (zob. [Nowy model](#nowy-model)), albo wyjść.

**Kilka modeli.** Otwiera się model wybrany w aparaturze. W menu **Projekt** pozycja **Zmień model** otwiera inny model tego samego projektu, a **Nowy model** dodaje kolejny.

**Podczas odczytu lub zapisu** okno pozostaje na wierzchu:
- przy odczycie mówi, że nic nie jest zapisywane;
- przy zapisie czerwony pasek przypomina **„Nie odłączaj aparatury i nie zamykaj tej strony.”** (nie odłączaj aparatury i nie zamykaj tej strony); widać zapisywany plik i jego numer oraz pasek postępu; reszta narzędzia jest zablokowana;
- na końcu wynik zostaje do naciśnięcia **OK** (lub Enter): liczba plików zapisanych i odczytanych ponownie, folder kopii zapasowych i przypomnienie, by wysunąć aparaturę przed odłączeniem. W razie niepowodzenia to samo okno mówi dokładnie, w jakim stanie są pliki: nic nie zapisano, wszystko przywrócono albo, jeśli aparaturę odłączono, które trzeba jeszcze przywrócić (zob. [Gdy zapis zostanie przerwany](#gdy-zapis-zostanie-przerwany)).

![Okno zapisu w aparaturze](../EN/img/editor_busy.jpg)

### Bez dostępu do folderów

Safari i Firefox nie dają dostępu do folderów urządzenia. Edytor czyta wtedy pliki, które mu pokażesz, folder albo pełną kopię zapasową, i przechowuje projekt w aplikacji. **Zapisz** zapisuje w tym projekcie. Aby wydobyć z niego pliki, utwórz pełną kopię (**Pełna kopia zapasowa (.tar.gz)**).

> ⚠️ Usunięcie danych przeglądarki usuwa też te projekty: rób pełne kopie zapasowe. Ten sposób pracy nigdy nie był sprawdzony na prawdziwym iPhonie ani iPadzie; jeśli coś nie działa, zgłoś to.

## Menu Projekt

Przycisk **Projekt** na górnym pasku:

![Menu Projekt](../EN/img/editor_open.jpg)

| Wybór | Działanie |
| --- | --- |
| **Zmień model** | Otwiera inny model projektu. Ten wybór pojawia się tylko wtedy, gdy projekt ma kilka modeli EdgeTX. |
| **Nowy model** | Dodaje do projektu model z jego konfiguracją (zob. [poniżej](#nowy-model)). |
| **Zmień projekt** | Otwiera projekt już znany edytorowi albo inny folder. |
| **Nowy projekt** | Tworzy projekt z aparatury, folderu albo kopii zapasowej (zob. [Pierwsze kroki](#pierwsze-kroki)). |
| **Aktualizuj z aparatury** | Ponownie bierze zestaw w takiej postaci, w jakiej jest w aparaturze podłączonej przez USB. |
| **Historia** | Wraca do wcześniejszej wersji konfiguracji, modelu lub plików projektu (zob. [Historie](#historie)). |

Jeśli są niezapisane zmiany, edytor najpierw pyta, co z nimi zrobić.

**Przed aktualizacją z aparatury** edytor pokazuje wiersz po wierszu, co się zmienia: konfiguracja, model (z częściami, które się zmieniają), ustawienia aparatury (każde zmieniane ustawienie słowami: obecna wartość → nowa wartość), używane pliki. Część, której brakuje w aparaturze, zostaje zachowana. Potem zestaw jest od razu zapisywany w projekcie, jak przez **Zapisz**: kopia tego, co jest zastępowane, ponowny odczyt, a poprzednia wersja zostaje w historii. Jeśli aparatura nie ma modelu o tej nazwie, nic nie jest mieszane: edytor proponuje utworzenie nowego projektu.

### Nowy model

Nadaj modelowi nazwę, a potem wybierz punkt wyjścia:

| Punkt wyjścia | Wynik |
| --- | --- |
| **Skopiuj model** | Ten sam model EdgeTX i ta sama konfiguracja pod inną nazwą: na przykład drugi dron z tymi samymi ustawieniami. Oryginał się nie zmienia. |
| Profil | Strony przycisków gotowe do połączenia z kanałami. Miksy skrzydła, samolotu lub VTOL trzeba jeszcze zrobić. |
| **Pusty** | Cztery osie drążków na czterech kanałach, przyciski do określenia. |

Przejmowany jest moduł RF modelu z projektu. Numer odbiornika ustawia się w aparaturze: przy „Model Match” w ELRS nadaj każdemu modelowi inny.

**Zmiana nazwy modelu.** Dotknij ołówka obok nazwy. Model EdgeTX i jego konfiguracja zmieniają nazwę razem; najpierw zapisywane są Twoje zmiany.

## Zapis i eksport

Przycisk **Zapisz · Eksportuj** daje trzy możliwości. Pomarańczowa kropka na tym przycisku oznacza zmiany jeszcze niezapisane, w przyciskach lub w modelu.

![Menu Zapisz · Eksportuj](../EN/img/editor_export.jpg)

| Wybór | Skutek |
| --- | --- |
| **Zapisz** (Ctrl+S) | Zapisuje cały zestaw w projekcie. |
| **Eksportuj kopię do…** (Ctrl+Shift+S) | Zapisuje cały zestaw w aparaturze podłączonej przez USB albo w innym folderze. Proponowane są ostatnie miejsca; ołówek zmienia ich nazwę, krzyżyk je usuwa z listy. Projekt się nie zmienia. |
| **Pełna kopia zapasowa (.tar.gz)** | Tworzy jeden plik z całą strukturą projektu: wszystkie modele, dźwięki, obrazy i skrypty. Aby ją przywrócić: **Projekt > Nowy projekt > Pełna kopia zapasowa…**. Kopia ze starszej wersji albo kopia `.etx` z Companion nie zawiera całej struktury: edytor prosi wtedy o aparaturę lub folder, który ją uzupełni. |

**Przed zapisem** edytor:

1. **sprawdza w Internecie, czy jest aktualny.** Jeśli istnieje nowsza wersja, proponuje najpierw aktualizację: strona wczytuje się ponownie, a praca wraca taka, jaka była, razem ze zmianami. Bez połączenia i tak zapisuje i informuje o tym („version not checked”);
2. **porównuje każdą część** z miejscem docelowym i pokazuje jeden wiersz na część: EdgeTX Switcher (już aktualny, zainstalowany albo zaktualizowany z jednej wersji do drugiej), konfiguracja, model (z częściami, które się zmieniają, i tym, co uzupełnia tam EdgeTX Switcher), ustawienia aparatury, używane pliki (nowe, zastąpione, takie same). Jeśli wszystko jest już takie samo, nic nie jest zapisywane i jest to powiedziane.
3. **odczytuje ustawienia wybranej aparatury** i sprawdza, czy EdgeTX Switcher będzie na niej działał (zob. [Instalacja EdgeTX Switcher w aparaturze](#instalacja-edgetx-switcher-w-aparaturze)).

**Zasady zapisu:**

- modelem docelowym jest ten o tej samej nazwie. Jeśli go tam nie ma, edytor pyta, czy go **dodać** (modele, które już tam są, się nie zmieniają), czy **zastąpić** nim wybrany przez Ciebie model: poprzedni model i jego konfiguracja zostają w automatycznej kopii;
- ustawienia aparatury nigdy nie są kopiowane do aparatury innego typu (na przykład z TX15 do TX16S): jest to powiedziane, a docelowe zostają;
- **to, co należy do danej aparatury, zawsze w niej zostaje**: kalibracja drążków, napięcie baterii, moduł wewnętrzny i wybrany model nigdy nie są zastępowane danymi innej aparatury. Jeśli miejsce docelowe nie ma jeszcze `radio.yml`, zapisywana jest kalibracja z edytora: jest to powiedziane i trzeba ją sprawdzić w aparaturze;
- **ustawienia, od których zależy lot, są wskazywane**, gdy się zmieniają: uzbrajanie (i wszystko, co nim steruje), gaz, drążki, trymery, moduł radiowy, funkcje specjalne działające na kanały, ostrzeżenia przy starcie. Sprawdź je na ziemi, bez śmigieł;
- EdgeTX Switcher wymaga EdgeTX 2.12 lub nowszego: na starszej aparaturze nic nie jest zapisywane i jest to powiedziane;
- plik używany, ale nieznaleziony (dźwięk, obrazek, skrypt, motyw) jest wymieniany przed zapisem;
- ustawienia aparatury są porównywane jedno po drugim. Gdy są takie same, a tylko plik jest zapisany inaczej (na przykład przez Companion), nic nie jest zapisywane. Gdy miejsce docelowe ma ustawienia, których edytor nie zna (tło, zapowiedź startowa zmieniona w aparaturze), każde jest pokazane słowami i wybierasz: **Zastąp ustawieniami edytora** albo **Zachowaj ustawienia „…”**. Nic nie jest wybrane z góry: zapis czeka na twój wybór. Zmiany zrobione w samym edytorze (część Ustawienia aparatury) są zapisywane bez pytania;
- przed zapisem zastępowane pliki trafiają do archiwum `.zip` w `/SCRIPTS/SWPAGE/BACKUP/` w miejscu docelowym (przechowywanych jest 5 ostatnich);
- plik, który zmienił się od pokazania listy (przez aparaturę albo Companion), nigdy nie jest nadpisywany: nic nie jest zapisywane, a zapis trzeba zacząć od nowa;
- każdy plik jest po zapisie odczytywany; w razie niepowodzenia każdy plik jest przywracany;
- folder nierozpoznany jako karta EdgeTX można mimo to użyć: jest wtedy traktowany jako katalog główny.

![Potwierdzenie kopii do aparatury](../EN/img/editor_copy.jpg)

Potem wysuń kartę i **uruchom aparaturę ponownie** albo wybierz model jeszcze raz.

### Instalacja EdgeTX Switcher w aparaturze

Edytor wykonuje całą instalację: w aparaturze nie trzeba nic ustawiać. Za pierwszym razem okno potwierdzenia ma część **W aparaturze**:

![Część „W aparaturze”: ekran przycisków i górny pasek](img/install_editor.png)

- **Ekran przycisków**: dla przycisków dodawany jest ekran, po Twoich ekranach. Dotknij innego numeru, aby umieścić go gdzie indziej: Twoje ekrany zachowują zawartość, a następne przesuwają się o jeden numer.
- **Górny pasek**: wskaźnik strony i wskaźnik AUDIO ON / OFF, zaznaczone z góry, zajmują po jednym miejscu. Gdy miejsca brakuje, okno mówi, ile potrzeba i ile jest wolnych: dotknij elementu na pasku, aby go usunąć, albo odznacz wskaźnik. Usunięty element jest zapisany pod paskiem; dotknij go, aby go przywrócić.

**Co edytor poprawia sam** i o czym mówi: źle ustawiony ekran przycisków, wyłączoną funkcję specjalną, funkcje specjalne wyłączone w aparaturze, ostrzeżenia startowe dla SW1–SW6.

**Co uniemożliwia instalację**, pojawia się pod **Do poprawienia przed instalacją**, a w aparaturze nic nie jest zapisywane:

- aparatura jest starsza niż EdgeTX 2.12 albo nieznana EdgeTX Switcher;
- model ma już 10 ekranów albo żadnej wolnej funkcji specjalnej;
- przełącznik logiczny potrzebny przyciskowi jest ustawiony ręcznie inaczej.

W tych przypadkach nadal możesz zapisać w projekcie.

**Na końcu kopiowania** edytor mówi, który model wybrać w aparaturze i na którym ekranie są Twoje przyciski.

### Gdy zapis zostanie przerwany

Odłączony kabel, pusta bateria, zamknięta aplikacja: jeśli zapis zatrzyma się w połowie, edytor zauważy to przy następnym otwarciu tego projektu albo gdy ta aparatura zostanie wybrana ponownie. Wymienia dane pliki i proponuje **Przywróć jak przedtem**, z automatycznej kopii. Nie lataj z tą aparaturą, dopóki nie zostanie to zrobione.

**Bez dostępu do folderów** (iPhone, iPad, Firefox): edytor nie może zapisywać w aparaturze. Użyj **Pełna kopia zapasowa (.tar.gz)**, a potem skopiuj zawartość na kartę SD.

> ⚠️ Po każdej zmianie wypróbuj każdy przycisk w aparaturze, bez śmigieł.

## Model EdgeTX

Plik modelu (`/MODELS/*.yml`) zawiera ustawienia potrzebne EdgeTX Switcher. Edytor uzupełnia je w modelach, które noszą nazwę pliku:

| Ustawienie | Co jest zapisywane |
| --- | --- |
| Przyciski od SW1 do SW6 | 2POS, bez grupy, kolory sterowane przez skrypt (Allow Lua override). |
| Przełączniki logiczne wyjść | Tworzone, jeśli ich brak: Sticky, Persistent. |
| Przełącznik logiczny blokady (`LOCK_TOUCH`) | Tworzony, jeśli go brak: Sticky, nietrwały. |
| Funkcje specjalne | „Run the script swpage” i „No Touch” podczas blokady, jeśli ich brakuje; włączane ponownie, jeśli są wyłączone. |
| Czujnik `FM` (tryb lotu) | Dodawany, jeśli go brak, gdy czyta go potwierdzenie przez telemetrię, a moduł to ELRS lub Crossfire. |
| Trymery wymienione w pliku (`PAGE_PREV`, `PAGE_NEXT`, `SWITCH` menu Footer) | Wyłączane w fazach lotu, aby nie przesuwały już drążka przy każdym naciśnięciu. Potwierdzenie zaznacza to na pomarańczowo, z nazwą trymera. W samolocie, szybowcu lub śmigłowcu wybierz raczej strzałki menu Footer. **Trymer, którego nie wymienia żaden wiersz, nigdy nie jest ruszany**: zostaje do latania. |
| Ekran przycisków | Dodawany, jeśli go brakuje, a potem ustawiany: Full screen tylko z górnym paskiem albo App mode w trybie dotykowym. |
| Górny pasek | Wskaźniki zaznaczone podczas instalacji. |
| Ostrzeżenia startowe | Dla SW1–SW6 nie jest już oczekiwane żadne położenie: stan przycisków przywraca EdgeTX Switcher. |

**Zasady:**

- zmieniają się tylko te ustawienia; reszta pliku zostaje dokładnie taka, jaka jest;
- ustawienie zrobione ręcznie nigdy nie jest zmieniane: na przykład przełącznik logiczny użyty inaczej jest zgłaszany i zostaje bez zmian;
- plik jest po zmianie odczytywany ponownie; przy najmniejszej wątpliwości nie jest zapisywany;
- zapisywane są tylko modele EdgeTX w wersjach od 2.10 do 2.12; inne zostają bez zmian, z komunikatem.

Te ustawienia są robione przy każdym zapisie i każdej kopii, w modelu zestawu.

Pliki zapisane przez Companion (teksty bez cudzysłowów, ustawienia innej aparatury) są normalnie odczytywane, zmieniane i zapisywane: aparatura czyta je bez kłopotu.

> ⚠️ **Z EdgeTX Companion**: zapisanie starej kopii modelu w aparaturze usuwa te ustawienia. Najpierw odczytaj aparaturę w Companion albo zaimportuj ją do edytora.

## Łączenie elementu sterującego z potrzebą

Część **Połącz** na stronie Model pokazuje aparaturę, to, co robi każdy element sterujący, i kable między nimi. Nie musisz sam robić przełączników logicznych: wybierasz element, potem to, co ma robić; edytor zapisuje potrzebne przełączniki logiczne, miksery, wejścia, funkcje specjalne lub timer. To zwykłe ustawienia EdgeTX, czytelne w aparaturze i w Companion.

![Połącz: aparatura, ustawienia modelu i kable między nimi](../EN/img/editor_wire.jpg)

### Co jest pokazane

**Strony.** Strona **0** zawiera elementy sterujące aparatury: przełączniki, przyciski chwilowe, potencjometry, suwaki, przełącznik 6-pozycyjny, trymery i diody LED drążków. Następne strony to strony twoich przycisków: obraz zbliża się do klawiszy i ekranu, a widać tylko ustawienia danej strony. Narysowana jest aparatura wybrana w edytorze; jej elementy są na swoich miejscach i ruszają się razem z testem. Gdy aparatura ma elementy z tyłu (TX16S MK3, GX15, GX10, T22, V12, PA01, ST16), mniejszy **widok z tyłu** pokazuje je pod aparaturą: lewa i prawa strona są tam zamienione, jak po odwróceniu aparatury.

**Kable.** Każde ustawienie modelu ma kolor. Kabel jego głównego elementu jest gruby; kable innych potrzebnych elementów, sygnałów i LED są cieńsze, każdy z własnym kreskowaniem. Dotknij ustawienia albo elementu: zostają tylko związane z nim kable. **Wszystkie połączenia** pokazuje wszystkie.

**Położenia.** Pod każdą nazwą znaki mówią, w jakim położeniu mają być elementy: `SB↓ + SF↓` dla trybu żółwia, `S1 < −90 %` dla potencjometru. **OFF:** przed położeniami oznacza element, który wyłącza zamiast włączać: `OFF: SB− + SF↓` wyłącza airmode, który poza tym jest włączony. Gdy ustawienie jest wybrane, te położenia pojawiają się też na aparaturze, obok nazwy każdego elementu.

**Wartości.** Gdy wybrane jest ustawienie, **Co daje każda pozycja** pokazuje wysyłaną wartość w µs, tekst komórki tabeli stanu i zapowiedzi, z przyciskiem do odsłuchu. Gdy wybrany jest element, **Rola każdej pozycji** mówi, co robi każde jego położenie, dla wszystkich ustawień, które go używają. Wartości oblicza mikser modelu, z granicami i kierunkiem wyjścia: żadna nie jest odgadywana z nazwy.

**Wyciszanie zapowiedzi.** Przełącznik `MUTE` z konfiguracji ma własną kartę. Słowa „oprócz SC−” po zapowiedzi lub sygnale mówią, w którym położeniu nie są słyszalne. Cienki przewód łączy go z każdym ustawieniem, które wycisza, a **Wypróbuj** podaje go razem z innymi elementami: wynik mówi, czy komunikaty są dozwolone, czy wyciszone.

**Ten kanał służy do.** Nazwa kanału może pasować do kilku funkcji: kanał o nazwie `OSD` może wybierać profil OSD albo ukrywać OSD. Jeśli wysyła trzy wartości, wybiera profil. Jeśli wysyła tylko dwie, edytor pokazuje wartości i pyta, co kanał robi; **Ten kanał służy do** zmienia odpowiedź. Odpowiedź jest przechowywana na tym urządzeniu, dla tego modelu.

**Odczyt** pokazuje wszystko i niczego nie zmienia. **Zapis** pozwala łączyć i ustawiać.

### Łączenie

**Zanim zaczniesz**, podaj, jaki to model (dron, samolot, szybowiec, śmigłowiec, samochód, łódź) i jaki kontroler lotu (Betaflight, INAV, ArduPilot, Rotorflight albo żaden): zmienia to przycisk po prawej stronie **Arkusze do druku…**. Lista potrzeb i teksty się dostosowują. Ten wybór jest przechowywany na tym urządzeniu, dla każdego modelu. Plik `RADIO/radio.yml` jest niezbędny: podaje typ każdego przełącznika.

Trzy sposoby łączenia:

- dotknij elementu, potem **Połącz … z…**, i wybierz, co ma robić;
- albo **Inna potrzeba…**, potem dotknij jednego z obrysowanych elementów, tych odpowiednich; **Wybierz z listy…** podaje te same, strona po stronie;
- albo przeciągnij kabel od elementu do ustawienia.

Potrzeba dodana przez **Inna potrzeba…** pozostaje widoczna w trybie Zapis do zamknięcia edytora. W modelu jest zapisywana dopiero po połączeniu; inaczej wraca na listę. Ostatnie na liście, pod **Własne**, noszą nadaną przez ciebie nazwę.

Element upuszczony na ustawienie, które już jakiś ma, nigdy nie jest przyjmowany bez pytania: **Oba razem** (potrzebne są oba) albo jeden **zamiast** drugiego.

**Przyciski stron.** Na swojej stronie grupa przycisków łączy się jak przełącznik. Można też wybrać wolny klawisz: edytor tworzy przycisk albo, dla wyboru z kilkoma położeniami, grupę przycisków, po czym je łączy. Przyciski, które jeszcze niczym nie sterują, mają przerywany obrys. **Cofnij** cofa za jednym razem przycisk i jego połączenie.

**Trymery.** Każda strona trymera jest przyciskiem chwilowym. Trymer, który nadal ustawia neutrum swojego drążka, mówi o tym: **Wyłącz ustawianie neutrum** udostępnia go.

### Ustawianie

Pod aparaturą zdanie mówi, co robi połączenie. **Ten element daje:** mówi, czy włącza, czy wyłącza, i odwraca to. Edytor rozpoznaje to po tekstach i zapowiedziach tabeli stanu, po nazwie przycisku lub wierszy („OFF”, „CUT”…), a potem po wysyłanej wartości. Zależnie od elementu wybierasz działające położenie, opcję każdego położenia albo sposób naciskania (trzymanie, jedno naciśnięcie, trzymanie przez sekundę, długie naciśnięcie). Dla potencjometru wybierz działającą stronę, **Po obróceniu w górę** albo **Po obróceniu w dół**, a potem granicę; aktywna strefa jest narysowana.

**Zabezpieczenia.** Połączenie może działać tylko pod warunkami: gaz na dole lub w neutrum, przy trzymanym przycisku chwilowym, model uzbrojony lub rozbrojony, łączność działa, inny przełącznik w danym położeniu albo wartość telemetrii powyżej lub poniżej liczby. Najpierw proponowane są warunki najprzydatniejsze dla danej potrzeby.

**Dźwięki, wibracja i LED.** Dla każdego stanu ustawienia: 1, 2 lub 3 powtarzane sygnały, zapowiedź z karty SD, dźwięk aparatury, wibracja albo kolor LED. Podążają za ustawieniem: gdy zmienia się jego element, zmieniają się razem z nim; gdy połączenie jest usuwane, znikają.

**Wypróbuj.** Ramka **Wypróbuj** zawiera elementy potrzebne ustawieniu. Pokazuje wynik, a gdy nic się nie dzieje, powód („Odmowa: gaz nie jest w dole”). Dla ograniczenia gazu lub odcięcia silnika pokazuje gaz naprawdę wysyłany obok położenia drążka: drążek na 100 %, wysłano 80 %. To ten sam test co w TEST i na stronie Przyciski.

**W kontrolerze lotu.** Wiersz podaje, co jeszcze trzeba ustawić: tryb i zakres w Betaflight, INAV lub Rotorflight („ARM on AUX 1, from 1500 to 2100”) albo parametry ArduPilot (`RC7_OPTION`, `FLTMODE1`…).

**Zmień element** zachowuje kanał, opcje, warunki i dźwięki. **Odłącz** usuwa to, co zapisało połączenie. **Cofnij** cofa zmianę po zmianie. Nic nie jest zapisywane w aparaturze przed **Zapisz**.

### Uzbrajanie

Połączenie **Uzbrojenie** (albo **Zezwolenie na silnik** dla modelu bez kontrolera lotu) stosuje cztery zasady:

- uzbraja przy przestawieniu przełącznika, jeśli w tej chwili spełnione są wszystkie warunki;
- nigdy nie uzbraja samo, gdy gaz opada;
- nie uzbraja, gdy aparatura jest włączana z przełącznikiem już w położeniu uzbrojenia;
- cofnięcie przełącznika zawsze rozbraja, od razu, bez żadnego warunku.

Te zasady sprawdzono z oprogramowaniem EdgeTX 2.12.5. Kontroler lotu zachowuje własne zabezpieczenia.

### Ustawienia już obecne w modelu

Kanał ustawiony ręcznie, w aparaturze lub w Companion, ustawia się tu jak inne: element, położenie, granica, warunki, wysyłana wartość, nazwa, sygnały, dźwięki i LED. **Zmieniane jest tylko to, co zmienisz**, tam, gdzie jest zapisane; cała reszta modelu zostaje bez zmian. Przełącznik logiczny używany także gdzie indziej nie jest ruszany: edytor robi jego kopię.

Uzbrajanie zrobione ręcznie edytor wypróbowuje i wskazuje przypadki, w których uzbroiłoby bez oczekiwanego ruchu. **Popraw te punkty…** zapisuje je według czterech zasad powyżej, z tymi samymi wartościami, tą samą nazwą, tymi samymi sygnałami i tymi samymi opóźnieniami, po pokazaniu stanu przed i po. **Nazwij każdą pozycję…** robi to samo dla przełącznika wysyłanego wprost na kanał, na przykład trybów lotu.

Przyciski ustawiające zmienną globalną, na przykład ograniczenie gazu, pokazują wartość, którą każdy daje, do zmiany na miejscu. Miksery skrzydeł, krzywe i fazy lotu zostają w innych częściach strony Model. **Zobacz, co zapisuje edytor** albo **Zobacz wiersze tego ustawienia** prowadzi do każdego ustawienia.

### Skrypty Lua modelu

Model może uruchamiać inne skrypty Lua niż skrypt EdgeTX Switcher, napisane przez ciebie lub kogoś innego: z funkcji specjalnej **Lua script** (`/SCRIPTS/FUNCTIONS/`) albo jako skrypt miksera (`/SCRIPTS/MIXES/`). Edytor czyta ich pliki w zestawie lub w projekcie i wypróbowuje je w tle: każdy element aparatury jest poruszany, sam, a potem z innym, a edytor zapisuje, co skrypt mówi lub robi.

- **Na karcie ustawienia** wiersz podaje zapowiedzi każdego położenia: `annonc: ↑ osd1 · − osd2 · ↓ osd3, except SC−`. W tabeli **Co daje każda pozycja** można ich posłuchać.
- **Przy elemencie** **Rola każdej pozycji** wymienia skrypty, które go używają, co mówią i jakich zapowiedzi ten element im nie pozwala wypowiedzieć.
- **Skrypty Lua modelu**, niżej, wymienia skrypty z ich funkcją specjalną i to, co jest nie tak: brak pliku, błąd i numer wiersza, skrypt, który nigdy się nie kończy, albo o jeden skrypt za dużo (aparatura uruchamia najwyżej dziewięć, razem ze skryptami mikserów i LED).
- Tego, co skrypt robi z pomiarem telemetrii, czasem lub wartością obliczoną, edytor nie opisuje szczegółowo: podaje nazwy tego, co skrypt odczytuje.

Te skrypty należą do zestawu: są zapisywane i kopiowane z modelem, tak jak dźwięki, które wymieniają, i pliki, które otwierają. W części **TEST** działają i słychać ich zapowiedzi.

Widżety i narzędzia (menu **SYS**) niczym w modelu nie sterują: nie są tu pokazane. Skryptu dostarczonego tylko w postaci skompilowanej (`.luac`) nie można odczytać.

### Arkusze do druku

**Arkusze do druku…** umieszcza wszystkie połączenia na jednym lub kilku poziomych arkuszach A4, bez aparatury: rząd elementów, co robią, wysyłane wartości, sygnały i dźwięki; potem każda strona przycisków z tekstem jej klawiszy. Każde połączenie ma numer na obu końcach.

![Arkusz w kolorze: elementy pośrodku, to, co robią, u góry i u dołu](../EN/img/editor_wire_print.jpg)

Wybierz strony, a potem **Kolor** lub **Odcienie szarości**. W szarości połączenia różnią się odcieniem, grubością, kreskowaniem i pustą linią. **Drukuj** otwiera drukowanie urządzenia; **Zapisz jako PDF** umieszcza wszystkie arkusze w jednym wektorowym pliku PDF: ostrym w każdym rozmiarze, z tekstem, który można wyszukiwać i kopiować.

### Ustawianie kontrolera lotu

Część **Kontroler lotu** strony Model podaje ustawienia do wpisania w Betaflight, INAV, ArduPilot lub Rotorflight: odbiornik i kolejność kanałów, każdy tryb z jego kanałem (CH i AUX) i zakresem, profile, a na końcu to, co ustawia się tylko w aparaturze. Wszystko jest odczytywane z modelu.

![Kontroler lotu: tryby Betaflight, ich kanały i zakresy](../EN/img/editor_fc.jpg)

Na każdym pasku kolorowa strefa to zakres do wpisania, a czarna kreska to wartość wysyłana przez aparaturę. **Do sprawdzenia** wskazuje to, co sprawiłoby kłopot: dwie zbyt bliskie wartości, tryb sterowany dwoma kanałami, położenie, które nie odpowiada żadnemu znanemu trybowi.

Ta strona służy tylko do czytania: niczego nie zmienia. **Zmień** wybiera sprzęt i kontroler lotu; **Arkusze do druku…** umieszcza te ustawienia na arkuszach A4.

## Łączenie przycisków z kanałami

Przycisk steruje przełącznikiem logicznym albo zmienną globalną; aby zadziałać na drona, to wyjście musi trafić na **kanał**. Edytor pokazuje te połączenia i zapisuje je, bez przechodzenia przez Companion.

**Przy przycisku.** W EDIT, pod „Czym steruje przycisk”, wiersz **Kanał** podaje sterowany kanał i wysyłaną wartość (na przykład „CH9: 1500 µs”) albo na pomarańczowo „Nie działa na nic w modelu”. **Połącz…** wybiera kanał i wartość każdego stanu; **Zmień…** zmienia je lub usuwa (**Rozłącz**).

**Wszystko naraz.** **Połącz automatycznie…** proponuje wolny kanał dla każdego elementu, który jeszcze na nic nie działa. Zmieniasz kanał albo wybierasz „nie łącz”, potem potwierdzasz. Ten przycisk jest proponowany po utworzeniu profilu, w panelu sprawdzania strony Przyciski i w części **Przyciski i kanały** modelu (w Zapis).

- Proponowane kanały są wolne i wysyłane przez moduł, od CH6 w górę. **CH5 (AUX1) nigdy nie jest proponowany**: to kanał uzbrajania w ELRS i większości kontrolerów lotu.
- Grupa wyboru zajmuje jeden kanał, z jedną wartością na przycisk: −100, 0 i 100 % dla trzech przycisków.
- Trymer drążka nie działa na te kanały.
- Kanał ustawiony ręcznie w inny sposób (na przykład ogranicznik gazu) jest opisywany, nigdy nie zmieniany: prowadzi do niego **Zobacz kanał**.
- Połączenie czeka w edytorze; **Zapisz** zapisuje je z całym zestawem.

Część **Przyciski i kanały** modelu wymienia każdy element, strona po stronie, z jego kanałami, wartościami w µs i innymi skutkami (funkcje specjalne, fazy lotu). Wartości są obliczane mikserem aparatury, przy drążkach na dole, pośrodku i na górze.

**Zakresy dla kontrolera lotu.** Na dole tej części tabela podaje, dla każdego kanału od AUX1 w górę, zakres do wpisania dla każdego stanu w zakładce Modes w Betaflight lub INAV. Wskazuje dwa stany leżące zbyt blisko siebie i granice ELRS: CH5 wysyła 2 położenia; kanały od CH6 do CH11 wysyłają 6 w trybie Hybrid i 64 lub więcej w trybie Wide.

![Przyciski i kanały: każdy element, jego kanał i zakresy](../EN/img/editor_links.jpg)

## Kontrola na ziemi

Część **Kontrola na ziemi** modelu to arkusz do odhaczania, zrobiony z samego modelu: drążki i trymery, uzbrajanie (jak uzbroić, co rozbraja, czy da się uzbroić z podniesionym gazem), przełączniki i potencjometry, każdy przycisk EdgeTX Switcher, inne kanały, utrata sygnału. Każdy wiersz podaje oczekiwaną wartość w µs.

1. Zdejmij śmigła i otwórz monitor kanałów w aparaturze albo zakładkę **Receiver** w Betaflight.
2. Zrób to, co mówi wiersz, i porównaj; odhacz go, jeśli się zgadza.
3. **Drukuj** daje arkusz na papierze.

Odhaczenia są przechowywane dla tego modelu, na tym urządzeniu. **Gdy zmienia się ustawienie, trzeba powtórzyć tylko związane z nim wiersze**: tracą odhaczenie i stają się pomarańczowe. Panel sprawdzania przypomina, jak daleko doszedłeś. Jeśli niektóre zmiany nie są jeszcze zapisane, arkusz o tym mówi: aparatura nie ma jeszcze tych ustawień.

> ⚠️ Arkusz pomaga niczego nie zapomnieć; nie zastępuje prawdziwej próby na aparaturze i dronie.

![Arkusz kontroli na ziemi](../EN/img/editor_ground.jpg)

## Odczyt całego modelu EdgeTX

Przycisk **Model** na górnym pasku otwiera stronę **Model**: wszystkie ustawienia modelu EdgeTX zwykłymi słowami oraz ustawienia aparatury. Na tej stronie ten sam przycisk nazywa się **Przyciski**: przywraca konfigurację przycisków taką, jaka była (Esc także); otwarty model i jego oczekujące zmiany tam zostają.

![Strona Model: kanał CH5 i to, co nim steruje](../EN/img/editor_model.jpg)

**Pokazany model** to model zestawu: model EdgeTX o nazwie konfiguracji, w projekcie. Jego nazwa i plik są na górnym pasku (na komputerze) i w panelu sprawdzania. Jest pokazany **tak, jak zapisze go zapis**: to, co EdgeTX Switcher dodaje dla twoich przycisków (przełączniki logiczne, skrypt, ekran widżetu…), już tam jest, ze znakiem „EdgeTX Switcher”. Plik `RADIO/radio.yml` zestawu podaje typ każdego przełącznika (2 lub 3 położenia, chwilowy) i nazwę potencjometrów. Aby otworzyć inny model albo zaimportować model z aparatury, użyj **Projekt** z górnego paska: to samo menu co na stronie Przyciski.

**Przyciski górnego paska**, widoczne nawet na dole strony:

- **Zapis / Odczyt**, tuż za nazwą modelu, przycisk o dwóch stronach; pozostałe przyciski są w tej samej kolejności co na stronie Przyciski. Obowiązujący tryb jest skrócony do pierwszej litery: **R** na zielonym w Odczyt, **W** migające na czerwono w Zapis. Druga strona nosi pełną nazwę trybu, który wybiera kliknięcie. Na telefonie widać tylko dwie litery. W **Odczyt** niczego nie można zmienić; **Zapis** pozwala zmieniać przełączniki logiczne, miksery, wejścia, wyjścia, krzywe, fazy lotu, zmienne globalne, funkcje specjalne, ekrany, timery, ustawienia modelu, moduły, czujniki i ustawienia aparatury (zob. niżej);
- **Cofnij** i **Ponów**: te same co na stronie Przyciski (zob. [Cofanie zmiany](#cofanie-zmiany));
- **sprawdzanie**: zielony znacznik, gdy wszystko jest w porządku, w przeciwnym razie liczba punktów do sprawdzenia. Podpowiedź podsumowuje; kliknięcie otwiera szczegóły: punkty do sprawdzenia (każdy prowadzi do swojej części), plik i projekt, oczekujące zmiany, **ustawienia, od których zależy lot** (tryb drążków, gaz, uzbrajanie, moduł, failsafe, ostrzeżenie o gazie), wykorzystane miejsce i wynik kontroli formatu.

**Części** po lewej są ułożone tematami, każda z piktogramem; pokazana część jest na pomarańczowym tle. Na telefonie lub w wąskim oknie tworzą przewijany pasek piktogramów, w którym nazwę nosi tylko pokazana część.

| Temat | Część | Zawartość |
| --- | --- | --- |
| Próba | TEST | Model obliczany na żywo tak, jak robi to aparatura (zob. niżej). |
| | Ground check | Arkusz do odhaczenia przed lotem (zob. [wyżej](#kontrola-na-ziemi)). |
| Elementy sterujące | Połącz | Element aparatury połączony z potrzebą, bez zajmowania się przełącznikami logicznymi (zob. [wyżej](#łączenie-elementu-sterującego-z-potrzebą)). |
| | Przyciski i kanały | Co wysyła każdy przycisk EdgeTX Switcher i zakresy dla kontrolera lotu (zob. [wyżej](#łączenie-przycisków-z-kanałami)). |
| | Physical switches | Typ i położenie startowe każdego przełącznika; każdy potencjometr pod nazwą z aparatury (S1 i S2 w TX15), jego typ i to, co go używa; każdy trymer i jego ustawienie w każdej fazie lotu. |
| | Przełączniki logiczne | Każdy w jednym zdaniu, z warunkami (AND, czas trwania, opóźnienie, trwały) i listą tego, co go używa. |
| Miksowanie | Inputs | Skąd pochodzi każde wejście. |
| | Channels | Każdy kanał z wierszami miksera w kolejności aparatury. Pod każdym wierszem to, co nim steruje: przełączniki logiczne, wejścia, zmienne globalne, aż do fizycznych przełączników. Przykład: CH5 ARM ← L9 (Sticky) ← L8 (SE↓ AND SF↓) ← L16 (Thr < −95). |
| | Outputs | Granice, środek i odwrócenie każdego kanału. |
| W locie | Flight modes | Przełącznik każdej fazy i ustawienie każdego trymera (wyłączony, własny lub z innej fazy, wartość). |
| | Variables (GV) | Wartość każdej zmiennej globalnej w każdej fazie lotu. |
| | Functions (SF) | Co robi każda funkcja specjalna i co ją wyzwala. |
| Ustawienia | Screens | Główne widoki modelu: układ, widżety i to, co EdgeTX pokazuje wokół nich (górny pasek, faza lotu, suwaki S1 / S2, trymery). |
| | Ustawienia modelu | Timery, krzywe, moduły, czujniki i ustawienia modelu. |
| | Ustawienia aparatury | Ustawienia wspólne dla wszystkich modeli, razem z motywem ekranu. |
| Plik | Whole file | Pełna zawartość pliku, tak jak jest zapisana, z filtrem. |
| | File check | Wynik kontroli. |

Numery są takie jak w aparaturze i w Companion: L1 to pierwszy przełącznik logiczny, CH1 pierwszy kanał, GV1 pierwsza zmienna globalna, SF1 pierwsza funkcja specjalna, I1 pierwsze wejście, FM0 domyślna faza lotu. Niebieskie odwołanie (na przykład **L9**) prowadzi do elementu.

**Jedna zmiana naraz.** Otwarty formularz (mikser, motyw, timer…) kończy się przez **Potwierdź** albo **Anuluj**. Do tego czasu pozostałe części są przygaszone i nic innego nie można zrobić: jeśli klikniesz gdzie indziej, komunikat u góry strony nazywa to, co jest zmieniane, i proponuje **Potwierdź** oraz **Anuluj**. Gdy trzeba poprawić wartość, mówi o tym.

![Otwarty formularz: komunikat z prośbą o potwierdzenie lub anulowanie](../EN/img/editor_model_wait.jpg)

### TEST

Część **TEST** oblicza model tak jak aparatura, co 10 ms: poruszaj drążkami (suwakiem albo przeciągając ich rysunek: jedno podąża za drugim) i potencjometrami S1 i S2 (podwójne kliknięcie ustawia środek), przełącznikami (od SA do SF według typu, SF chwilowy) i trymerami. Na żywo widzisz każdy kanał (w % i µs), ekran EdgeTX Switcher, fazę lotu, włączone przełączniki logiczne i zmienne globalne.

**Ta sama aparatura co na stronie Przyciski.** Przełączniki **Footer**, **Audio**, **Uzbrojony** i **[Radio](#prawdziwa-aparatura)** oraz głośnik **[Sygnały](#sygnały-dźwiękowe)** są te same co na stronie Przyciski, a wszystko, co robisz na jednej stronie, widać na drugiej, razem z zapowiedziami. Ustawienie zmienione po jednej stronie od razu działa po drugiej, bez przerywania testu. **Wszystko na środek** ustawia drążki pośrodku; **Resetuj** zaczyna od nowa jak przy włączeniu modelu (trwałe przełączniki logiczne w zapamiętanym stanie, przyciski w stanie startowym), na obu stronach.

**Przełączniki chwilowe i trymery.** SF i dwa przyciski każdego trymera (− i +) działają, dopóki je naciskasz. **Kłódka** obok trzyma je wciśnięte, aby wypróbować kilka elementów razem; **Puść wszystkie** zwalnia wszystkie. Pokazanie menu Footer zamyka kłódkę przełącznika, który je wywołuje. Trymery są nazwane według miejsca na aparaturze (T1 prawy poziomy, T2 prawy pionowy, T3 lewy pionowy, T4 lewy poziomy) i według drążka. Są narysowane na swoich miejscach: T3 i T2 między dwoma drążkami, T4 i T1 poniżej. Ich wartość albo „off” widać między dwoma przyciskami; przytrzymany przycisk powtarza się jak w aparaturze, a trymer wybrany w `PAGE_PREV` / `PAGE_NEXT` zmienia stronę.

**Przyciski od SW1 do SW6** działają przez strony EdgeTX Switcher, jak w aparaturze. Pole **EdgeTX Switcher** pokazuje bieżącą stronę (◀ ▶ do zmiany stron) i jej sześć przycisków; naciśnięcie robi to, co robi skrypt: grupy RADIO lub EXCLUSIVE, przyciski chwilowe, przełączane przełączniki logiczne Sticky, zapisywane zmienne globalne (wartość aktywna lub nieaktywna), strona zmieniana zmienną licznika, przyciski zablokowane, gdy aparatura jest uzbrojona (blokada). To zachowanie sprawdzono z oprogramowaniem skompilowanym z jego źródeł (3360 stanów z wywołaniami skryptu). Bez konfiguracji tego modelu przyciski od SW1 do SW6 są poruszane bezpośrednio, a narzędzie o tym mówi.

**Skrypty Lua** modelu i aparatury działają 20 razy na sekundę, jak w aparaturze: skrypty [LED drążków](#drążki-i-ich-diody-led), funkcji specjalnych i mikserów. Słychać ich zapowiedzi, a to, co zmieniają (przełączniki logiczne, zmienne globalne, wyjścia mikserów), działa w teście. Brakujący lub wadliwy skrypt jest wymieniony pod elementami sterującymi.

![TEST: model uzbrojony, kanały, ekran i przełączniki logiczne na żywo](../EN/img/editor_model_test.jpg)

To obliczenie jest takie jak w oprogramowaniu EdgeTX 2.12: porównano je, stan po stanie, z oprogramowaniem skompilowanym z jego źródeł, na modelach testowych używających każdej funkcji (przełączniki logiczne, fazy lotu z przejściami, zmienne globalne, wejścia, krzywe, wiersze miksera, opóźnienia i spowolnienia, wyjścia, funkcje Override i Adjust GV, timery, sygnały, grupy przycisków, tarcza sterująca śmigłowca). To, co skrypt Lua otrzymuje z aparatury, porównano w ten sam sposób: każde źródło, każde położenie, cały opis dwóch modeli, 209 wywołań i 69 zapowiedzi. Telemetria i trener nie są symulowane (wartość 0, przełącznik wyłączony), poza tym, o co poprosisz w **Symulowana telemetria**; narzędzie mówi o tym, gdy model ich używa. Przed lotem zawsze sprawdź na ziemi, bez śmigieł, na samej aparaturze.

### Edycja przełączników logicznych

W trybie **Zapis** (przycisk górnego paska) możesz zmieniać, dodawać i usuwać przełączniki logiczne modelu. Nic nie jest zapisywane, dopóki nie potwierdzisz zapisu.

![Tryb Zapis: L16 zmieniony i oczekujący, L9 w trakcie edycji](../EN/img/editor_model_edit.jpg)

- **Edytuj** otwiera przełącznik logiczny zwykłymi słowami: jego typ (wartość porównana z progiem, dwie porównane wartości, dwa połączone warunki, zatrzask Sticky, impuls Edge, miganie Timer, zmiana wartości), potem jego części słowami aparatury (źródło, porównanie, wartość, przełącznik, czasy), „i tylko jeśli”, opóźnienie, czas trwania i, dla zatrzasku, Persistent. Powstające zdanie widać w trakcie pisania. **Potwierdź** jest możliwe tylko wtedy, gdy wszystko jest kompletne i w zakresach aparatury (próg od −100 do 100 %, dla kanału od −150 do 150 %; proponowane czasy to te, które aparatura potrafi zapamiętać: co 0.1 s do 2 s, potem co 0.5 s do 60 s, potem co 1 s do 175 s).
- **Usuń** usuwa przełącznik logiczny; jeśli jest używany gdzie indziej (kanał, inny przełącznik logiczny, funkcja specjalna), miejsca te są wymienione przed potwierdzeniem.
- **+ Dodaj przełącznik logiczny** tworzy przełącznik pod wolnym numerem.
- Potwierdzona zmiana **oczekuje**: przełącznik logiczny ma znak „zmieniony”, „new” lub „usunięty”, a każda część (Channels, TEST…) już go używa, podobnie jak strona Przyciski. **Wróć do oryginału** przywraca przełącznik logiczny taki jak w pliku; **Porzuć wszystkie** usuwa wszystkie oczekujące zmiany modelu i aparatury (**Cofnij** u góry je przywraca).
- Przełączniki logiczne sterowane przez EdgeTX Switcher (zatrzask bez wyzwalacza) mają znak **Lua**: ich zmiana zmienia działanie twoich przycisków. Przełączniki logiczne używające telemetrii na razie zmienia się w Companion lub w aparaturze.

Zmiany czekają w edytorze, z przypomnieniem „jeszcze niezapisane”. **Pokaż** pokazuje każdą przed i po, zdaniami, razem z tym, co jej używa. **Zapisz** (albo Ctrl+S, albo menu **Zapisz · Eksportuj**) zapisuje je z całym zestawem, tak jak przyciski; **Eksportuj kopię do…** zapisuje je z zestawem w aparaturze lub w innej kopii. Wersje modelu sprzed i po każdym zapisie są przechowywane na tym urządzeniu: menu **Projekt**, **Historia**.

Zanim cokolwiek zostanie zapisane, zmieniony plik jest sprawdzany: zachowany format EdgeTX aparatury, plik odczytany ponownie identycznie, każdy zmieniony przełącznik logiczny odczytany zgodnie z żądaniem, żadne inne ustawienie niezmienione. Ten zapis sprawdzono z oprogramowaniem EdgeTX 2.12.5 skompilowanym z jego źródeł: 2850 zmian (przełączniki logiczne, miksery, wejścia, wyjścia, krzywe, fazy lotu, zmienne globalne, funkcje specjalne) obejmujących każdą proponowaną możliwość, każda odczytana i zapisana przez oprogramowanie identycznie co do bajta. Przed lotem sprawdź na ziemi na aparaturze, bez śmigieł.

### Edycja mikserów, wejść, wyjść i krzywych

W trybie **Zapis** (modele EdgeTX 2.12):

![Edycja wiersza miksera kanału CH1](../EN/img/editor_model_mix.jpg)

- **Kanały**: każdy wiersz miksera ma **Edytuj**, **Usuń**, **↑** i **↓** (kolejność w kanale); każdy kanał ma **+ Dodaj mikser**, a **+ Dodaj mikser** u góry dodaje wiersz na wybranym kanale. Formularz zawiera ustawienia aparatury: kanał, działanie (dodaj, pomnóż, zastąp), źródło (z odwróceniem), waga i przesunięcie (wartość lub zmienna globalna), krzywa (różnicowanie, expo, funkcja lub krzywa), przełącznik, aktywne fazy, trymer, opóźnienia, spowolnienie, ostrzeżenie i nazwa;
- **Wejścia**: te same przyciski dla wierszy każdego wejścia, **+ Nowe wejście**; formularz dodaje nazwę wejścia, stronę (obie, dodatnia lub ujemna) i trymer (żaden, trymer drążka albo inny);
- **Wyjścia**: **Edytuj** przy każdym kanale albo **Ustaw inny kanał…**: nazwa, minimum, maksimum, subtrim, środek PPM (µs), symetryczny subtrim, odwrócony. Granice wynikają z ustawienia „Rozszerzone granice” modelu (100 % lub 150 %);
- **Ustawienia modelu**: **Edytuj** przy każdej krzywej albo **+ Nowa krzywa** (na początek prosta z 5 punktów): nazwa, punkty równo rozłożone lub dowolne, liczba punktów (od 2 do 17), wygładzenie, wartość każdego punktu i, dla punktów dowolnych, ich położenie. Krzywa jest rysowana w trakcie pisania. Wszystkie krzywe mają razem najwyżej 512 punktów, jak w aparaturze.

Przyjmowane są tylko kompletne wartości w zakresach aparatury (w przeciwnym razie „Do uzupełnienia: …”). Zmieniony kanał, wejście, wyjście lub krzywa ma znak „zmieniony”; **Wróć do oryginału** przywraca stan z pliku. Zmiany czekają osobno, jak przy przełącznikach logicznych: TEST używa ich od razu, a **Pokaż** pokazuje je przed i po.

Miksery, wejścia, wyjścia i krzywe modelu EdgeTX 2.10 lub 2.11 pozostają tylko do odczytu (jest to powiedziane).

### Edycja faz lotu i zmiennych globalnych

W trybie **Zapis** (modele EdgeTX 2.12):

- **Tryby lotu**: **Edytuj** przy każdej fazie, **Usuń** (oprócz FM0) albo **+ Dodaj tryb lotu**. Formularz odpowiada ustawieniom aparatury: nazwa, przełącznik (FM0, faza domyślna, go nie ma; bez przełącznika inna faza nigdy nie jest aktywna), wejście i wyjście płynne (od 0 do 25 s), a dla każdego trymera: wyłączony, używany jako przełącznik 3-pozycyjny, własny trymer fazy (z wartością) albo trymer innej fazy, z własnym przesunięciem lub bez. Usunięcie fazy kasuje też jej wartości zmiennych globalnych;
- **Zmienne globalne**: **Edytuj** przy każdej zmiennej albo **Ustaw inną zmienną…**: nazwa (3 znaki), jednostka (żadna lub %), dokładność (1 lub 0.1), minimum, maksimum, wartość pokazywana w aparaturze przy zmianie oraz wartość w każdej fazie lotu: własna, między minimum a maksimum, albo „= FMn”, wartość innej fazy.

Jak w innych częściach, zmiana czeka osobno, TEST używa jej od razu, a **Pokaż** pokazuje ją przed i po.

### Edycja funkcji specjalnych

W trybie **Zapis** (modele EdgeTX 2.12) część **Funkcje (SF)** ma przy każdej funkcji **Edytuj** i **Usuń** oraz **+ Dodaj funkcję specjalną** (pod pierwszym wolnym numerem). Formularz odpowiada ustawieniom aparatury:

- **wyzwalacz** (przełącznik, przełącznik logiczny, faza lotu, ON, One; z odwróceniem). Aparatura nie przechowuje funkcji bez wyzwalacza, więc jest on wymagany;
- **funkcja**: wszystkie, które aparatura udostępnia w modelu (Override, Trainer, Instant trim, Reset, Set timer, Adjust GV, Volume, Set failsafe, Play sound, Play track, Play value, Lua script, BG music, Vario, Haptic, SD logs, Backlight, Screenshot, Racing mode, No touch, Set main screen, Audio amp off, RGB leds, Push CS), ze zdaniem mówiącym, co robi;
- jej **parametry** z zakresami aparatury: kanał i wartość, timer i czas trwania, zmienna globalna z trybem (wartość stała, wartość źródła, wartość surowa, inna zmienna, zwiększ / zmniejsz), źródło, dźwięk, plik lub skrypt (od 1 do 8 znaków), moduł, przełącznik funkcyjny i czas trwania, ekran, odstęp;
- **powtarzanie** dla funkcji, które je mają (raz, raz z wyjątkiem uruchomienia, co 1 do 60 s; dla skryptu ciągle lub raz);
- **Enabled**: bez zaznaczenia funkcja zostaje w modelu, ale nie działa.

Funkcji, które EdgeTX Switcher utrzymuje sam (jego skrypt stron i blokada dotyku), nie zmienia się tutaj: ustawia się je na stronie Przyciski. Zmieniona funkcja Adjust GV lub Override od razu działa w TEST. Zapis funkcji specjalnych sprawdzono z oprogramowaniem EdgeTX 2.12.5 skompilowanym z jego źródeł: 400 zmian, każdy typ i każdy parametr w wartościach granicznych, odczytane i zapisane identycznie przez oprogramowanie.

### Przełączniki i potencjometry: uruchamianie i nazwy

W **Zapis** część **Przełączniki fizyczne** pozwala wybrać dla każdego przełącznika, który nie jest chwilowy, **położenie oczekiwane przy uruchomieniu**: aparatura ostrzega, gdy przy włączeniu przełącznik jest gdzie indziej. Pozwala też nadać każdemu przełącznikowi i potencjometrowi **nazwę** z 3 znaków; aparatura pokazuje ją wszędzie, dla wszystkich modeli. Typ przełącznika (2 lub 3 położenia, chwilowy) ustawia się w aparaturze, bo zależy od zamontowanej części.

### Ekrany: miejsce widżetu EdgeTX Switcher

Widżet EdgeTX Switcher potrzebuje całego ekranu: układu **Full screen** (`1 x 1`) tylko z górnym paskiem albo **App mode** (tryb dotykowy). Jeśli na jego ekranie są tryb lotu, suwaki S1 / S2 lub trymy, strefa jest mniejsza, a aparatura pokazuje „Ten ekran trzeba ustawić”.

- Przy każdym zapisie i każdej kopii edytor poprawia ten ekran: App mode, jeśli ustawiono tryb dotykowy (`TOUCH = ON`), w przeciwnym razie Full screen tylko z górnym paskiem; ekran już w App mode pozostaje. Jeśli model nie ma ekranu dla przycisków, jest on dodawany (zob. [Instalacja EdgeTX Switcher w aparaturze](#instalacja-edgetx-switcher-w-aparaturze)). Firmware zapisuje ten wynik identycznie.
- W części **Ekrany** każdy ekran pokazuje swoje ustawienia. Ekran widżetu jest tam taki, jak zapisze go zapis; w trybie **Zapis** przyciski **Włącz tryb dotykowy (App mode)** i **Wyjdź z trybu dotykowego (1 x 1)** zmieniają jednocześnie ekran modelu i ustawienie `TOUCH` przycisków. Dla innych ekranów zaznacz lub odznacz górny pasek, fazę lotu, suwaki S1 / S2, trymery i odbicie: ustawia się je dla każdego ekranu osobno, jak w Companion.

### Edycja timerów, ustawień modelu, modułów i czujników

Część **Ustawienia modelu** pokazuje w trybie **Zapis** przycisk **Edytuj** na każdej karcie:

| Karta | Co się ustawia |
| --- | --- |
| **Obraz modelu** | obrazek z `/IMAGES` albo zdjęcie z urządzenia, przycięte do 192 × 114 punktów i zapisane z zestawem. Aparatura pokazuje go na liście modeli. |
| **Timery 1–3** | tryb (działa, gaz powyżej jałowego, proporcjonalnie do gazu, start przy pierwszym włączeniu…), przełącznik, czas trwania (`m:ss`; `0:00` = stoper), pokazywany kierunek, sygnał co minutę, odliczanie (ciche, sygnały, głos, z wibracją) i jego początek (od 5 do 30 s), zachowanie, nazwa. **Usuń** zatrzymuje timer. |
| **Ustawienia modelu** | rozszerzone granice i trymery, wyświetlanie i krok trymerów, trymer gazu tylko na jałowym, gaz odwrócony, ostrzeżenie o gazie (i jego położenie), ostrzeżenie telemetrii, ostrzeżenie potencjometrów, filtr drgań. |
| **Trener (model)** | tryb (nauczyciel, uczeń, gniazdo trenera, Bluetooth, moduł zewnętrzny…), pierwszy kanał, liczba kanałów. |
| **Alarmy słabego sygnału** | progi niskiego i krytycznego sygnału (krytyczny musi być niższy). |
| **Moduł wewnętrzny / Moduł zewnętrzny** | pierwszy kanał, liczba kanałów (nigdy poza CH32), uzbrajanie kanałem 5 (CH5) albo przełącznikiem w module CRSF / ELRS. **Failsafe**: proponowany tylko dla modułów, których failsafe wysyła aparatura (FrSky, FlySky, moduł wieloprotokołowy), z jednym wierszem na kanał dla wybranych położeń. **W ELRS i Crossfire failsafe nie ustawia się w aparaturze**: ustawia się go w odbiorniku i w kontrolerze lotu (Betaflight). Typ modułu wybiera się w aparaturze. |
| **Czujniki telemetrii** | nazwa (4 znaki), miejsca dziesiętne, zapis w dziennikach, wartość zachowywana po wyłączeniu, filtr, automatyczne przesunięcie, tylko wartości dodatnie. **Usuń** usuwa czujnik, którego już nie ma; aparatura znajdzie go przy następnym wyszukiwaniu, jeśli nadal istnieje. |

Przyjmowane są tylko wartości, które aparatura może zapisać; niemożliwa wartość jest wymieniana, a **Potwierdź** pozostaje szare. Jak inne zmiany, czekają w edytorze, TEST ich używa, **Pokaż** pokazuje je przed i po (tylko wartości, które się zmieniają), a **Zapisz** zapisuje je z zestawem. W pliku zmieniają się tylko wiersze zmienionych wartości.

> ⚠️ Po zmianie uzbrajania lub failsafe wykonaj kontrolę na ziemi, bez śmigieł.

### Ustawienia aparatury

Część **Ustawienia aparatury** pokazuje ustawienia samej aparatury (`RADIO/radio.yml`), wspólne dla wszystkich modeli, oraz aparaturę (typ, wersja EdgeTX, tryb drążków, motyw, wybrany model). W trybie **Zapis**:

- **Motyw ekranu**: kolory i obraz tła aparatury. Wybierz motyw z projektu (folder `THEMES`) albo **Utwórz motyw ze zdjęcia…**: plik z urządzenia lub obrazek z projektu, do ustawienia i powiększenia w rozmiarze ekranu, z nazwą i kolorami istniejącego motywu. Nowy motyw jest zapisywany z zestawem;
- **Ogólne ustawienia aparatury**: dźwięk (sygnały, głośność główna, głośności sygnałów, zapowiedzi, wariometru i muzyki, długość sygnałów), wibracja (tryb, siła, długość), uruchamianie i język (bez zapowiedzi przy starcie, bez wibracji przy włączaniu i wyłączaniu, język zapowiedzi), ekran (podświetlenie, wyłączanie ekranu po kilku sekundach), alarmy i bateria (poziom baterii, alarm bezczynności, „dźwięk wyłączony”, alarmy sygnału i trenera przy wyłączaniu, bateria zegara), inne (strefa czasowa, jednostki imperialne, identyfikator właściciela);
- **Trener (aparatura)**: dla każdego drążka nauczyciela kanał ucznia, który nim steruje, jego działanie (wyłączone, dodaje, zastępuje) i waga.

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

Profile są dostępne w **Nowy projekt**, w **Nowy model** oraz gdy model nie ma jeszcze konfiguracji. Jest ich 15: quad Betaflight, tinywhoop, cinewhoop, daleki zasięg GPS, samolot i latające skrzydło INAV, dron ArduPilot (6 trybów lotu), klasyczny samolot RC, szybowiec, helikopter, samochód, łódź, crawler, dron filmowy i pusty profil.

![Profile](../EN/img/editor_profiles.jpg)

Pojawia się jedno pytanie: kanał uzbrajania dla blokady i jego kierunek. Następnie powstają strony i przyciski:

- każda **grupa wyboru** (na przykład ANGLE, HORIZON, ACRO) steruje **zmienną globalną**, z jedną wartością na przycisk;
- każdy **pojedynczy przycisk** (na przykład BEEPER) steruje **przełącznikiem logicznym**;
- numery omijają te, których model z karty już używa.

Podsumowanie wymienia wyjścia do podłączenia. Jeśli model EdgeTX jest w projekcie, **Połącz automatycznie…** kieruje je na wolne kanały (zob. [Łączenie przycisków z kanałami](#łączenie-przycisków-z-kanałami)). W przeciwnym razie w EdgeTX: mikser ze źródłem MAX i wagą GVn dla zmiennej globalnej, mikser MAX włączany przez Ln dla przełącznika logicznego. Potem ustaw zakresy w Betaflight, INAV lub ArduPilot.

> Do wersji 0.12.0 ta strona zalecała mikser ze *źródłem* GVn przy 100 %. To ustawienie wysyła tylko około 10 % wartości: jeśli go użyto, zastąp je mikserem ze źródłem MAX i wagą GVn.

Żaden profil nie umieszcza uzbrajania ani odcięcia silnika na przycisku ekranowym: pozostają na fizycznych przełącznikach.

## Historie

Menu **Projekt** ma wybór **Historia** z trzema sposobami powrotu:

| | |
| --- | --- |
| **Konfiguracja EdgeTX Switcher** | Wersja konfiguracji z datą przy każdym otwarciu, każdym zapisie i każdej aktualizacji z aparatury. |
| **Model EdgeTX** | Model przed i po każdym zapisie. **Przywróć** wstawia go z powrotem do edytora (nic nie jest zapisywane przed **Zapisz**); **Pobierz** pobiera go jako plik. |
| **Automatyczne kopie** | Pliki zastąpione przez 5 ostatnich zapisów w projekcie, razem z modelem i ustawieniami aparatury. Wybierz datę: pojawia się lista plików, potem **Przywróć te pliki** je zapisuje. Obecna kalibracja aparatury zostaje. |

Dla konfiguracji:

![Historia pliku](../EN/img/editor_history.jpg)

- Przechowywanych jest do **100 wersji** na plik i żadna nie jest usuwana przed upływem roku.
- **Wczytaj** otwiera wersję ponownie; **Pobierz** pobiera ją jako plik.
- Niezapisana praca jest przechowywana jako szkic, razem z modelem i ustawieniami aparatury, nawet jeśli telefon zamknie aplikację: zostanie zaproponowana przy następnym otwarciu.

Historia jest przechowywana na urządzeniu, w używanej przeglądarce lub aplikacji.

### Zmiana urządzenia

Każde urządzenie i każdy sposób otwierania edytora ma własne ustawienia i historię. Aby je przenieść:

1. na starym urządzeniu: **Projekt > Historia > Konfiguracja EdgeTX Switcher > Eksportuj historię** i **Ustawienia narzędzia > Eksportuj**;
2. na nowym: zaimportuj te dwa pliki.

Projekty przenosi się za pomocą pełnej kopii (**Pełna kopia zapasowa (.tar.gz)**): na nowym urządzeniu jest ona punktem wyjścia nowego projektu.

## Dziennik

Koło zębate ⚙️ na prawym końcu górnego paska otwiera panel na całą stronę; zmienia się wtedy w krzyżyk, który go zamyka. U góry: **język** edytora, książka 📖 (instrukcje online w tym języku) i klucz 🔧 (ustawienia narzędzia). Na dole po lewej: wersja edytora.

Pośrodku **dziennik**: każdy komunikat edytora, każde pytanie z wybraną odpowiedzią i otwarte pliki, z datą i tylko do odczytu, najnowsze na dole. Niepowodzenia są kolorowe. Na urządzeniu przechowywanych jest 1000 ostatnich wierszy; **Kopiuj** umieszcza je w schowku, a **Wyczyść dziennik** kasuje po potwierdzeniu.

![Dziennik](../EN/img/editor_journal.jpg)

## Zamykanie

Znak **✕** na górnym pasku, na stronie Przyciski i na stronie Model, zamyka otwarty zestaw i wraca do ekranu powitalnego.

Na komputerze mały piktogram wyjścia, na prawym końcu górnego paska, zamyka edytor. Nie ma go na telefonie ani tablecie: Android i iOS trzymają aplikację w pamięci, a ich własny gest zamykania działa lepiej.

Edytor zawsze pyta przed zamknięciem zestawu lub wyjściem, nawet gdy wszystko jest zapisane. Pytają też przycisk Wstecz telefonu i krzyżyk okna. Jeśli coś nie jest zapisane, pytanie brzmi **Porzucić zmiany?**: **Zostań** (proponowany wybór) zostawia cię na stronie, aby zapisać; **Zakończ bez zapisu** zamyka edytor i te zmiany przepadają. Jeśli przeglądarka nie pozwala stronie zamknąć się samej (zwykła karta), mówi o tym komunikat: zamknij kartę. Gdy zamykasz okno jego własnym krzyżykiem, pytanie pochodzi od przeglądarki i jego tekstu nie można zmienić.

## Ustawienia narzędzia

Koło zębate ⚙️ na prawym końcu górnego paska, a potem klucz 🔧 otwierają ustawienia edytora. Niczego nie zmieniają w pliku aparatury. Pomoc do każdej części kryje się za **?** obok jej tytułu. Na dole podane są wersja edytora i wersja EdgeTX Switcher, którą instaluje; ten sam tekst pojawia się po najechaniu na nazwę narzędzia w lewym górnym rogu i w dzienniku. Poniżej: adres oficjalnej strony i **Zgłoś problem** (zob. [Zgłaszanie problemu](#zgłaszanie-problemu)).

Ustawienia są zwinięte według tematów. Dotknij wiersza, aby go otworzyć; to, co wybrano, jest zapisane na jego końcu. Krzyżyk w prawym górnym rogu zamyka okno ustawień, tak jak każde inne okno.

- **Wyświetlanie**: język, pokazywane ustawienia, duży tekst, pomoc, tło podglądu;
- **Aparatura i rozmiary ekranu**: aparatura podglądu, kształt jej klawiszy, podgląd na wszystkich rozmiarach ekranu;
- **Komunikaty głosowe**;
- **Projekt i pliki**: folder projektu, tekst pliku, kopia tych ustawień;
- **Pomoc i dokumentacja**: instrukcje, przewodnik, skróty klawiszowe, dziennik, zgłoszenie problemu;
- **Wersja narzędzia**.

| Ustawienie | Rola |
| --- | --- |
| 🌐 **Język narzędzia** | Język edytora: 14 języków, tych samych co w skrypcie aparatury i w instrukcjach (także z listy w prawym górnym rogu). Przy pierwszym uruchomieniu jest to język urządzenia. Arabski pisany jest od prawej do lewej. Język komunikatów aparatury wybiera się w ustawieniach ogólnych pliku. |
| 🧩 **Pokazywane ustawienia** | **Pełne**: wszystkie ustawienia. **Uproszczone**: zob. [niżej](#widok-uproszczony). |
| 👓 **Duży tekst**, **Pomoc zawsze widoczna** | Dwa przełączniki, dla całego edytora. Przewodnik i lista skrótów klawiszowych są w **Pomoc i dokumentacja**. |
| 🔘 **Kształt klawiszy pod ekranem** | Każdy kształt jest pokazany rysunkiem: okrągły, kwadratowy, prostokąty, pionowe prostokąty, strzałki lub widełki. Opcja **Odstęp pośrodku** zostawia przy każdym kształcie mały odstęp między dwiema połowami rzędu (3 i 3 przyciski albo 2 i 2 w aparaturze z 4 przyciskami). Przykład pokazuje wynik. Wybór aparatury ustawia kształt i odstęp tak jak w jego przyciskach, gdy są znane; potem można je zmienić. |
| 💾 **Folder projektu** | Gdzie jest otwarty projekt oraz **Zmień**, aby otworzyć inny. Służy też komunikatom i tłom. |
| 🔊 **Komunikaty głosowe** | Włącza zapowiedzi w TEST i ustawia ich głośność. |
| 🖼️ **Tło podglądu** | Na początku tło motywu wybranego w aparaturze (`RADIO/radio.yml`), odczytane z folderu `THEMES` projektu; jeśli tego motywu tam nie ma, obraz EdgeTX, tak jak w aparaturze. Jeden wiersz mówi, który jest pokazany. Możesz wybrać inny obrazek albo żaden, aby ocenić czytelność tekstów. Obrazki z karty SD są czytane po otwarciu ustawień, a potem przechowywane: na telefonie lista może za pierwszym razem zapełniać się kilka sekund. |
| 📐 **Aparatura i rozmiary ekranu** | Aparatura podglądu: 20 aparatur, po jednej w wierszu, według marek. Przy otwarciu projektu jest rozpoznawana po ustawieniach (`radio.yml`); TX15 i TX15 MAX są tam takie same, a twój wybór zostaje. Możesz wybrać inną aparaturę niż aparatura otwartych plików, aby zobaczyć, jak wygląda na niej strona: jest rysowana od razu, także na stronie Model, pozostaje wybrana następnym razem, a wiersz pozwala wrócić. Przełączniki, których otwarte pliki nie mają, są rysowane i podpisane na szaro. **Zobacz podgląd na wszystkich rozmiarach ekranu** pokazuje stronę w czterech rozmiarach ekranu EdgeTX (rysowane dopiero po otwarciu). |
| 📤 **Kopia tych ustawień** | Eksportuje lub importuje ustawienia narzędzia, dla innego urządzenia. |
| 🔄 **Wersja narzędzia** | **Sprawdź aktualizację**: tylko po naciśnięciu tego przycisku edytor pyta swoją oficjalną stronę o numer najnowszej wersji; nic innego nie jest wysyłane. Jeśli jest nowsza wersja, **Aktualizuj teraz** ją instaluje i uruchamia edytor ponownie (bieżąca praca zostaje). Kopia offline (zip) odsyła do strony pobierania. |

### Widok uproszczony

Widok **Uproszczone** pokazuje najczęstsze ustawienia i zwija pozostałe. Wybiera się go w ustawieniach narzędzia i pozostaje wybrany na tym urządzeniu.

- **Strona Przyciski**: w każdej ramce rzadsze ustawienia są pod jednym wierszem, **Opcje zaawansowane**. Wiersz wymienia te, których używa twój plik; kliknięcie je otwiera.
- **Strona Model**: pokazanych jest dziesięć części. **Więcej części** otwiera pozostałe (przełączniki logiczne, wejścia, miksery, wyjścia, fazy lotu, zmienne, funkcje specjalne, cały plik). Część z oczekującą zmianą pozostaje widoczna.

Nic nie jest usuwane ani zmieniane w twoich plikach, a punkt do sprawdzenia w zwiniętym ustawieniu je otwiera.

## Skróty klawiszowe

| Klawisz | Działanie |
| --- | --- |
| Ctrl+S | Zapisz |
| Ctrl+Shift+S | Eksportuj kopię do… |
| Ctrl+O | Menu Projekt |
| Ctrl+Z / Ctrl+Y | Cofnij / ponów (strony Przyciski i Model) |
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

**Aktualizacja aplikacji.** Zainstalowana ze strony edytora aktualizuje się sama po otwarciu z Internetem. Przed każdym zapisem (Zapisz, Eksportuj, Pełna kopia zapasowa) sprawdza też, czy jest najnowszą wersją, i w razie potrzeby proponuje aktualizację, bez utraty pracy. Aby sprawdzić od razu, użyj **Sprawdź aktualizację** w ustawieniach narzędzia. Nowe wersje są na [stronie pobierania](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest). Zainstalowana z pliku zip: zastąp `index.html` w folderze aplikacji nową wersją, uruchom raz program startowy, potem otwórz aplikację. Ustawienia i historia zostają.

**Odinstalowanie.** W aplikacji otwórz menu ⋮, potem **Uninstall** (na telefonie: długie naciśnięcie ikony, potem **Uninstall** lub **Usuń**). Jeśli użyto pliku zip, usuń też jego folder. Pliki modeli w aparaturze nie są ruszane.

## Częste pytania

**Czy potrzebne jest połączenie z Internetem?** Nie do pracy: edytor działa w całości na twoim urządzeniu, a skrypt EdgeTX Switcher, który instaluje, ma w sobie. Przed zapisem czyta z Internetu tylko numer swojej najnowszej wersji, aby w razie potrzeby się zaktualizować; nic nie jest wysyłane. Bez połączenia i tak zapisuje i o tym informuje. Strona Komunikaty pobiera też swój moduł głosowy, jednorazowo i na Twoje żądanie; komunikaty nie są wysyłane.


**Mój plik nie pojawia się w aparaturze.** Sprawdź, czy jest w `/SCRIPTS/SWPAGE/` i ma dokładnie nazwę modelu, potem uruchom aparaturę ponownie.

**„Zapisz” jest wyszarzone.** Żaden projekt nie jest otwarty: utwórz go albo otwórz.

**Model w aparaturze nie jest taki jak w edytorze.** Użyj **Projekt > Aktualizuj z aparatury**: zestaw z aparatury jest od razu zapisywany w projekcie, który jest wtedy taki sam jak aparatura.

**Kopia do aparatury pokazuje różnicę w `radio.yml`.** Edytor pokazuje każde różniące się ustawienie. Gdy aparatura ma nowsze ustawienia (tło, zapowiedź startowa…), wybierz **Keep the settings of the destination** albo najpierw zaimportuj z aparatury. Gdy różni się tylko sposób zapisu pliku, jest to powiedziane i nic nie jest zapisywane.

**Mój folder nie jest rozpoznawany.** Wybierz katalog główny karty, ten z `MODELS` i `SCRIPTS`. W aparaturze podłączonej przez USB jest to sam dysk. Projekt wymaga rozpoznanej struktury aparatury; do kopii można mimo to użyć innego folderu.

**Gdzie są stare wersje zastąpione w aparaturze?** W `/SCRIPTS/SWPAGE/BACKUP/` na karcie, jako archiwa `.zip` (5 ostatnich). Aby je przywrócić: **Projekt > Historia > Automatyczne kopie**.

**Edytor mówi, że zapis się nie zakończył.** Podczas zapisu odłączono aparaturę albo zamknięto aplikację. Wybierz **Przywróć jak przedtem**, potem zapisz ponownie.

**Moje trymery służą do latania: czy edytor może je wyłączyć?** Nie, poza tymi, które twój plik wymienia do zmiany stron lub pokazania menu Footer, a potwierdzenie o tym mówi. Do wersji 0.12.0 plik bez wiersza `PAGE_PREV` / `PAGE_NEXT` wyłączał przy zapisie także trymer lotek. Aby go przywrócić: część **Tryby lotu** modelu, w Zapis, **Edytuj** przy fazie, potem wybierz „own” dla tego trymera.

**Historia zniknęła.** Należy do każdej przeglądarki i każdego sposobu otwierania edytora. Otwórz edytor jak zwykle albo zaimportuj wyeksportowaną historię.

**Czy nadal mogę zmieniać plik ręcznie?** Tak. Edytor zachowuje komentarze i zapisuje na nowo tylko zmienione wiersze. [Podręcznik użytkownika](MANUAL.md) opisuje każdy wiersz pliku.

## Zgłaszanie problemu

Problemy, pytania i pomysły zgłasza się na stronie projektu na GitHubie: [github.com/edgetx-switcher/edgetx-switcher.github.io/issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues). Potrzebne jest bezpłatne konto GitHub. Prosimy pisać po **angielsku lub francusku**.

1. W edytorze otwórz koło zębate ⚙️ > 🔧, potem **Zgłoś problem**.
2. Naciśnij **Kopiuj informacje**: kopiowane są numery wersji, przeglądarka i dziennik. Zawierają nazwy twoich plików i modeli, nic więcej.
3. Naciśnij **Otwórz GitHub**, wybierz rodzaj zgłoszenia, opisz, co zrobiono, czego oczekiwano i co się stało, potem wklej informacje.

Sam edytor nigdy niczego nie wysyła: to ty wybierasz, co publikujesz. Zgłoszenia są publiczne, więc pomiń wszystko, co osobiste. Często pomaga dodanie pliku ustawień (`/SCRIPTS/SWPAGE/<model>.txt`) lub zdjęcia ekranu.

## Historia wersji

Historia jest prowadzona po angielsku: [Version history](../EN/EDITOR.md#version-history).
