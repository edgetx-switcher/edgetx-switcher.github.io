# EdgeTX Switcher Config — Handleiding van de editor

Versie 0.26.2

> Deze handleiding is met hulp van AI vertaald en niet door een moedertaalspreker nagelezen. Bij twijfel gelden de handleidingen in het [Engels](../EN/EDITOR.md) en het [Frans](../FR/EDITOR.md). De namen van de EdgeTX-menu’s blijven in het Engels. De afbeeldingen tonen de editor in het Engels.

**Stel EdgeTX Switcher in terwijl u het scherm van uw zender ziet.** EdgeTX Switcher Config werkt aan een project: een kopie van de bestanden van uw zender, bewaard op uw apparaat. U wijzigt de configuratie, het EdgeTX-model en de instellingen van de zender met een klik; de editor slaat alles samen op en schrijft het daarna in de zender. Hij kan ook het script installeren en het EdgeTX-model aanvullen. Hij werkt op computer en telefoon, zonder internetverbinding.

**Uw bestanden en instellingen verlaten uw apparaat nooit. Er wordt niets via internet verstuurd.** De editor werkt volledig zonder verbinding, zelfs in de vliegtuigmodus. Vóór het schrijven leest hij alleen het nummer van zijn nieuwste versie, om zich zo nodig bij te werken.

**Inhoud**

1. [In het kort](#in-het-kort)
2. [De editor installeren](#de-editor-installeren)
3. [Eerste stappen](#eerste-stappen)
4. [TEST-modus](#test-modus)
5. [EDIT-modus](#edit-modus)
6. [Meldingen](#meldingen)
7. [De aanraakmodus en de bovenbalk](#de-aanraakmodus-en-de-bovenbalk)
8. [Zenders met een 6-standenschakelaar](#zenders-met-een-6-standenschakelaar)
9. [Controleren](#controleren)
10. [Het project](#het-project)
11. [Het menu Project](#het-menu-project)
12. [Opslaan of exporteren](#opslaan-of-exporteren)
13. [Het EdgeTX-model](#het-edgetx-model)
14. [Een bediening met een doel verbinden](#een-bediening-met-een-doel-verbinden)
15. [De knoppen met de kanalen verbinden](#de-knoppen-met-de-kanalen-verbinden)
16. [De controle op de grond](#de-controle-op-de-grond)
17. [Een heel EdgeTX-model lezen](#een-heel-edgetx-model-lezen)
18. [Kant-en-klare profielen](#kant-en-klare-profielen)
19. [Geschiedenissen](#geschiedenissen)
20. [Het logboek](#het-logboek)
21. [Afsluiten](#afsluiten)
22. [Instellingen van het gereedschap](#instellingen-van-het-gereedschap)
23. [Sneltoetsen](#sneltoetsen)
24. [Bijwerken, verwijderen](#bijwerken-verwijderen)
25. [Veelgestelde vragen](#veelgestelde-vragen)
26. [Een probleem melden](#een-probleem-melden)
27. [Versiegeschiedenis](#versiegeschiedenis)

## In het kort

| | |
| --- | --- |
| 👀 **U ziet het resultaat** | Het voorbeeld kopieert het scherm van de zender pixel voor pixel, met dezelfde lettertypen en dezelfde indeling. |
| 🎮 **U probeert het vóór de vlucht** | In de TEST-modus reageren knoppen, pagina's, Footer-menu, vergrendeling en aanraakmodus zoals op de zender, gesproken meldingen inbegrepen. |
| ✅ **U slaat op zonder fouten** | Het bestand wordt precies zo gecontroleerd als op de zender, met dezelfde meldingen. Ook het EdgeTX-model wordt gecontroleerd. |
| 💾 **Alles hoort bij elkaar** | De editor werkt aan een project, een kopie van de bestanden van de zender: EdgeTX Switcher, zijn configuratie, het EdgeTX-model, de instellingen van de zender en de gebruikte bestanden worden samen gelezen, opgeslagen en gekopieerd, nooit half. |
| 🧩 **De installatie wordt voor u gedaan** | Knoppen SW1 tot SW6, logische schakelaars, speciale functies, het scherm van de knoppen en de bovenbalk worden door de editor ingesteld, zonder te raken aan wat u met de hand hebt ingesteld. |
| 🔌 **Eén bediening, één behoefte** | U verbindt een schakelaar met een kabel met "Arm", "Flight mode" of "Flaps"; de editor schrijft de logische schakelaars en de kanalen. |
| 🔗 **De knoppen zijn aan de kanalen gekoppeld** | De editor zegt wat elke knop verstuurt, schrijft de mixen voor u en geeft de bereiken die u in de vluchtcontroller invoert. |
| 🛬 **U controleert op de grond met een blad** | Alles wat het model doet, regel voor regel, met de verwachte waarden en vakjes om af te vinken. |
| 🕒 **U verliest niets** | Elke keer openen en opslaan bewaart een versie met datum; een logboek bewaart elke melding. |
| 📝 **Uw bestand blijft van u** | Alleen de gewijzigde regels veranderen; uw opmerkingen blijven behouden. |

De editor is niet verplicht: het instellingenbestand blijft gewone tekst, die elke teksteditor kan wijzigen. Alles werkt lokaal, op uw apparaat.

## De editor installeren

> 🔒 **Uw bestanden en instellingen verlaten uw apparaat nooit. Er wordt niets via internet verstuurd.**
> De editor wordt één keer geïnstalleerd en werkt daarna zonder verbinding, zelfs in de vliegtuigmodus.

Als de browser het aanbiedt, toont de startpagina ook de knop **App installeren**.

Er zijn twee manieren, naar keuze:

| | |
| --- | --- |
| 🌐 **Vanaf de pagina van de editor** (het eenvoudigst) | Een internetadres wordt **maar één keer** gebruikt, om de editor op te halen, zoals een download. Daarna opent hij via zijn pictogram, zonder internet. Uw bestanden gaan nooit over internet. |
| 📦 **Vanuit het zip-bestand** (100% offline) | Om nooit een internetadres te gebruiken: u downloadt `EdgeTX-Switcher-Config-App.zip` één keer, en daarna gebeurt alles op uw computer. |

**Adres van de editor:** [https://edgetx-switcher.github.io/](https://edgetx-switcher.github.io/)  
**Meteen proberen, zonder installatie:** [https://edgetx-switcher.github.io/#demo](https://edgetx-switcher.github.io/#demo) opent het voorbeeld in TEST.  
Volledig offline: `EdgeTX-Switcher-Config-App.zip` op de [downloadpagina](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest).

**Welk apparaat hebt u?** Volg het deel ervan, hieronder.

| Apparaat | Te volgen deel |
| --- | --- |
| 🤖 **Android**-telefoon of -tablet | "Android-telefoon of -tablet" |
| 📱 **iPhone** of **iPad** | "iPhone of iPad" |
| 🪟 **Windows**-, 🍎 **Mac**- of 🐧 **Linux**-computer | "Computer: vanaf de pagina van de editor" of "Computer: 100% offline" |

Aanbevolen browser: **Google Chrome** of **Microsoft Edge**. Alleen die schrijven rechtstreeks naar de SD-kaart van de zender. Andere browsers werken ook, maar geven geen toegang tot mappen (zie [Zonder toegang tot mappen](#zonder-toegang-tot-mappen)).

De namen van menu's kunnen per browserversie iets verschillen.

> ⚠️ **Hebt u de pagina geopend vanuit Facebook, Messenger of een andere app?** Daar kan de editor niet worden geïnstalleerd. Raak **⋮** aan en dan **Openen in externe browser**, of kopieer het adres naar Chrome (Safari op een iPhone).

### Android-telefoon of -tablet

1. Open **Chrome** en typ het adres van de editor.
   ➜ De editor verschijnt.
2. Tik op het menu **⋮** (drie puntjes, rechtsboven).
3. Tik op **Install app** (of **Add to Home screen**), dan op **Install**.
   ➜ Het pictogram **Switcher Config** verschijnt op het startscherm.

![De editor op Android installeren](../EN/img/install_android.jpg)

Dat is alles. Open de editor voortaan via zijn pictogram: hij opent schermvullend en werkt zonder internet.

Op een telefoon komen volledige reservekopieën en controlebladen in de map **Downloads**.

**Zonder internetadres:** kopieer `index.html` naar de telefoon, bijvoorbeeld naar Downloads, en open het met Chrome vanuit de bestandsbeheerder.

**Meer ruimte voor het scherm van de zender:**
- de knop **⛶ Full screen** in de bovenbalk verbergt de adresbalk van de browser en de balk van de telefoon; met dezelfde knop (of het gebaar Terug) sluit u dat af;
- de tabbladen **Globaal · Footer · Status** zijn alleen helemaal bovenaan de pagina te zien: ze verdwijnen zodra u een paar pixels omlaag scrolt en komen terug als u weer naar boven scrolt; de bovenbalk blijft altijd zichtbaar;
- in de balk blijven alleen de actieknoppen, die de breedte delen, ook bij grote tekst: het model, zijn map en zijn toestand (opgeslagen of niet) staan op een regel vlak onder de balk, taal, documentatie, logboek en instellingen van het programma zitten achter het tandwiel ⚙️; een oranje punt op **Opslaan · Exporteren** wijst op niet-opgeslagen wijzigingen;
- lange hulpteksten zijn samengevat in enkele woorden gevolgd door een **?**: raak dat aan om de hele hulp te lezen.

**Toegang tot het project op Android.** Chrome op Android vraagt bij elke start van de editor opnieuw om toegang tot de projectmap: dat is een veiligheidsregel van de browser, die de editor niet kan opheffen. Op de startpagina geeft één tik op **Hervatten** daarom toegang tot de map en opent uw werk weer: het model, de achtergrond en de nog niet opgeslagen wijzigingen.

Een vinger op de toetsen SW1 tot SW6 laat de pagina scrollen, zoals overal. Een toets lang indrukken kopieert hem nog steeds.

![De editor op een telefoon](../EN/img/editor_phone.jpg)

### iPhone of iPad

1. Open **Safari** en typ het adres van de editor.
   ➜ De editor verschijnt.
2. Tik op de knop **Share** (een vierkant met een pijl omhoog).
3. Tik op **Add to Home Screen**, dan op **Toevoegen**.
   ➜ Het pictogram **Switcher Config** verschijnt op het beginscherm.

![De editor op iPhone of iPad installeren](../EN/img/install_iphone.jpg)

Dat is alles. Open de editor voortaan via zijn pictogram.

Op iPhone en iPad geeft de browser geen toegang tot mappen: de editor bewaart uw projecten in de app. Om een project in de zender te schrijven, maakt u een **Volledige reservekopie (.tar.gz)** en kopieert u de inhoud met een computer naar de SD-kaart (zie [Zonder toegang tot mappen](#zonder-toegang-tot-mappen)).

Op iPhone en iPad werkt alleen de pagina van de editor: deze apparaten openen de editor niet uit een bestand. Dit is nog niet op een echte iPhone of iPad geprobeerd; als iets niet werkt, meld het dan.

### Computer: vanaf de pagina van de editor

1. Open **Chrome** of **Edge** en typ het adres van de editor.
   ➜ De editor verschijnt.
2. Klik bovenaan de editor op **App installeren**, of op het kleine installatiepictogram rechts in de adresbalk.
3. Bevestig met **Install**.
   ➜ De editor opent in een eigen venster, en zijn pictogram verschijnt in het menu Start, het Dock of op het bureaublad.

![De editor op een computer installeren](../EN/img/install_desktop.jpg)

Dat is alles. Open de editor voortaan via zijn pictogram, met of zonder internet. Hij onthoudt uw instellingen, de map van uw SD-kaart en uw bestemmingen.

Op een Mac kan ook Safari hem installeren (menu **Bestand** > **Add to Dock**), maar alleen Chrome en Edge schrijven rechtstreeks naar de SD-kaart.

### Computer: 100% offline

1. **Pak** `EdgeTX-Switcher-Config-App.zip` uit:
   - **Windows**: rechtsklik op het zip-bestand > **Extract All…**, en open dan de nieuwe map;
   - **Mac**: dubbelklik op het zip-bestand: ernaast verschijnt een map.
2. **Start de editor:**
   - **Windows**: dubbelklik op **Start EdgeTX Switcher Config (Windows).bat**.
     Toont Windows "Windows protected your PC" (Windows heeft uw pc beschermd), klik dan op **More info** en daarna op **Run anyway**. Deze melding verschijnt omdat het bestand gratis is en niet door een bedrijf is ondertekend; het start alleen de editor op deze computer.
   - **Mac**: rechtsklik op **Start EdgeTX Switcher Config (Mac).command**, dan **Openen** (alleen de eerste keer). Weigert de Mac nog steeds, open dan **System Settings** > **Privacy & Security** en klik op **Open Anyway**. Python 3 is nodig: ontbreekt het, dan zegt het venster dat; gebruik dan de pagina van de editor.
   - **Linux**: voer `start-linux.sh` uit (Python 3 nodig).
   ➜ Er opent een klein zwart venster: laat het open. De editor opent daarna in Chrome of Edge.
3. Klik bovenaan de editor op **App installeren**, dan op **Install**.
   ➜ De editor opent in een eigen venster, en zijn pictogram verschijnt in het menu Start, het Dock of op het bureaublad.

![De waarschuwing van Windows bij de eerste start](../EN/img/install_smartscreen.jpg)

Dat is alles. Open de editor voortaan via zijn pictogram: het zwarte venster is niet meer nodig. De kleine server van het startprogramma is alleen vanaf deze computer bereikbaar.

### Controleren dat er niets over internet gaat

Zet na de installatie de wifi uit (of de vliegtuigmodus aan) en open de editor via zijn pictogram: hij werkt normaal. De editor gebruikt geen online dienst: geen statistieken, geen reclame, geen account. Het enige wat hij op internet leest is het nummer van zijn nieuwste versie, vóór elke schrijfactie, om bij te blijven. De site met de pagina van de editor ziet alleen dat de pagina is geopend, zoals bij elke pagina; hij ziet uw bestanden nooit. De pagina Meldingen downloadt ook haar spraakmodule, één keer en op uw verzoek; uw meldingen worden niet verstuurd.

### Zonder iets te installeren

Op een computer opent een dubbelklik op `index.html` de editor in de browser. Dat is handig om hem te proberen. De browser vraagt dan elke keer opnieuw om toegang tot de projectmap.

### Als de installatie niet lukt

- **Ik zie "Install the app" niet.** Gebruik Chrome of Edge (Safari op iPhone en iPad). Kijk op Android in het menu **⋮**. Misschien is de editor al geïnstalleerd: zoek zijn pictogram.
- **Het .bat-bestand zegt dat de zip moet worden uitgepakt.** De zip is niet uitgepakt: rechtsklik op het zip-bestand > **Extract All…**, en start het .bat-bestand vanuit de nieuwe map.
- **Ik heb het zwarte venster gesloten.** De geïnstalleerde app werkt zonder. Start vóór de installatie gewoon het startprogramma opnieuw.
- **Het startprogramma zegt dat de poort al bezet is.** Een ander programma gebruikt poort 8765. Sluit het en start het startprogramma opnieuw.

## Eerste stappen

**Een project is een werkkopie van de bestanden van uw zender, bewaard op uw apparaat.** Het brengt drie dingen samen die altijd bij elkaar horen: de structuur van de SD-kaart, het EdgeTX-model en de EdgeTX Switcher-configuratie. U werkt aan het project en schrijft het daarna in de zender. De editor werkt nooit rechtstreeks in de zender.

Tik de eerste keer op **Nieuw project**:

| Stap | |
| --- | --- |
| **1. Uitgangsstructuur** | De zender aangesloten via USB, een map van het apparaat (de structuur van Companion, een kopie van de SD-kaart) of een volledige reservekopie. De editor controleert of het echt de structuur van een zender is. Er wordt niets in gewijzigd. |
| **2. Model en configuratie** | Het EdgeTX-model: het model dat op de zender is gekozen, wordt voorgesteld; **Nieuw model…** maakt er een. De configuratie ervan: behoud die van de structuur, of vervang haar door een profiel (quad, tinywhoop, vliegtuig, zweefvliegtuig, helikopter, auto…) of door lege instellingen. |
| **3. Projectmap** | Een lege map van dit apparaat: u kunt er een maken in het venster dat opengaat. Een map die al bestanden bevat, of de hoofdmap van een schijf of kaart, wordt geweigerd. |

De stappen volgen elkaar op; **Wijzigen** gaat terug naar een stap die al gedaan is. **Het project maken** kopieert daarna de bestanden, leest ze opnieuw en vergelijkt ze. Logboeken, schermafbeeldingen, firmware en de stemmen van de andere talen blijven weg.

Hebt u de structuur van een zender al in een map van dit apparaat, bijvoorbeeld die van Companion? **Een project openen** opent haar zoals ze is.

![Het beginscherm van de editor](../EN/img/editor_home.jpg)

![Nieuw project](../EN/img/editor_steps.jpg)

**De volgende keren.** Een grote knop **Hervatten** toont het model en de datum: hij opent alles weer, ook de nog niet opgeslagen wijzigingen. Daaronder toont **Projectmap** waar het project staat, en **Wijzigen** opent een ander.

**Het pad van de map.** Een browser geeft de editor alleen de naam van een map, nooit het pad. Tik op een computer op het potlood naast de map en plak één keer het volledige pad: de editor controleert of het naar deze map leidt, bewaart het op dit apparaat en toont het overal. Een symbool onderscheidt de hoofdmap van een kaart of schijf van een gewone map.

![Hervatten](../EN/img/editor_resume.jpg)

**Waaraan u werkt.** Het model, het project en de vermelding “opgeslagen” of “niet opgeslagen” zijn altijd zichtbaar, op de pagina Knoppen en op de pagina Model: naast de naam in de bovenste balk, of op een regel er vlak onder op een telefoon en in een smal venster. Tik op die regel om het menu **Project** te openen.

Later staat alles in de twee menu's van de bovenste balk, **Project** en **Opslaan · Exporteren**, dezelfde op de pagina Knoppen en op de pagina Model. Een volledige reservekopie die u op de pagina neerzet, wordt het beginpunt van een nieuw project; een los bestand wordt niet geopend, want het hoort bij zijn model en zijn structuur. Bij de eerste start laat een korte rondleiding het scherm zien; u kunt haar opnieuw bekijken via de instellingen van het gereedschap.

Om bij de SD-kaart te komen, sluit u de zender via USB aan en kiest u op de zender de modus **USB Storage**: de kaart verschijnt als een USB-stick.

**Een project staat nooit in de hoofdmap van een kaart of schijf.** Het is een map van uw apparaat. Kiest u de zender zelf, dan stelt de editor voor er een nieuw project van te maken. Hij controleert ook of de gekozen map echt de structuur van een zender is (bestand `edgetx.sdcard.version`, mappen `MODELS`, `SCRIPTS`…); zo niet, dan weigert hij haar en zegt dat. Zie [Het project](#het-project).

**Het werkscherm** leest u van links naar rechts:

- links de **pagina's** als miniaturen;
- in het midden de **toetsen** van de zender en het **scherm** van de zender;
- rechts de tabbladen **Globaal**, **Footer**, **Status** (en **Balk** in de aanraakmodus), daarna de **instellingen** van het gekozen onderdeel.

Op een telefoon of in een smal venster staan deze tabbladen (**Globaal**, **Footer**, **Status**, **Balk**) boven de pagina's.

De **zender** wordt vanzelf herkend wanneer u een project opent. Klik om een andere te kiezen op de naam, onder de bestandsnaam (of ⚙️ > 🔧 > **Zender en schermformaten**): elke zender heeft een eigen regel, ook als twee zenders hetzelfde scherm hebben. Het voorbeeld neemt de grootte van het scherm aan, en de toetsen nemen de vorm van de knoppen aan als die bekend is ([details](#instellingen-van-het-gereedschap)).

Elke instelling heeft achter een kleine **?** een hulptekst van één zin, met een link naar het deel van de handleiding. **Grote tekst** (grote tekst) en altijd zichtbare hulp zet u aan in de instellingen van het hulpmiddel.

## TEST-modus

Het bestand opent in de **TEST**-modus (groen). In het voorbeeld herinnert een groene **T** linksboven in de bovenbalk, op de plaats van het EdgeTX-logo van de zender, aan de modus; in EDIT knippert een rode **E**. De rest van de balk blijft zichtbaar. Het scherm reageert zoals dat van de zender: probeer uw instellingen voordat u ze kopieert.

![TEST-modus](../EN/img/editor_simulation.jpg)

| Om… | Doet u… |
| --- | --- |
| Een knop in te drukken | Klik op zijn toets of zijn vak, of typ 1 tot 6 op het toetsenbord. |
| Te bladeren | Klik op de pijlen onder het scherm, of gebruik ← en → op het toetsenbord. |
| Het Footer-menu te tonen | Zet de schakelaar **Footer** aan (de naam van elke schakelaar staat er net boven). |
| De meldingen te horen | Zet de schakelaar **Audio** aan. Het zijn de meldingen van de knoppen en de pagina's; de namen in de statustabel zijn teksten, op de zender net als hier, en worden niet uitgesproken. Die van de Play track-functies en van de [Lua-scripts van het model](#de-lua-scripts-van-het-model) hoort u altijd: ook op de zender dempt de schakelaar `MUTE` ze niet. |
| De piepjes te horen en te zien | Kijk naar de luidspreker **Piepjes**, rechts van **Gearmd**: hij licht op bij elk piepje van de zender (zie [hieronder](#de-piepjes)). |
| De test met de echte zender te bedienen | Sluit hem via USB aan, in de Joystick-modus (zie [hieronder](#de-echte-zender)). |
| De vergrendeling tijdens de vlucht te proberen | Zet de schakelaar **Gearmd** aan. Is het hangslot dicht, dan verschijnt LOCKED en zijn de knoppen vergrendeld; bladeren alleen trims, dan doen de pijlen dat niet meer. |
| De statustabel te wijzigen | Versleep de bereiken van de kanalen onder het scherm (of ← en → als een bereik geselecteerd is). |
| Een stick te bewegen | Versleep zijn tekening onder het scherm, als de zender leds rond de sticks heeft (zie [hieronder](#de-sticks-en-hun-leds)), of gebruik het deel **TEST** van de pagina **Model**. |
| Het antwoord van de drone te simuleren | Raak onder **Gesimuleerde telemetrie** (als de [bevestiging via telemetrie](#bevestiging-via-telemetrie) aan is) een kanaal aan, zodat de drone het niet meer bevestigt. |
| Terug te gaan naar de begintoestand | Klik op **Terugzetten**. |

Onder elke toets staat de tekst van zijn vak, zoals op de zender.

**Er wordt één zender getest.** Als de set een EdgeTX-model heeft, tonen deze modus en het deel **TEST** van de pagina **Model** dezelfde zender: armen, kanalen, Footer-menu, geluid, huidige pagina, ingedrukte knoppen en trims zijn aan beide kanten gelijk. De kanalen worden berekend uit het model zoals het na het opslaan zal zijn.

- **Gearmd** en de bereiken van de kanalen bewegen de bedieningen van het model: om een model te armen dat SE omlaag, SF ingedrukt en het gas op nul vraagt, maakt de editor deze bewegingen, en de pagina Model toont SE omlaag.
- Wordt een kanaal bediend door een knop van EdgeTX Switcher, dan drukt zijn bereik die knop in.
- Kan geen enkele bediening de gevraagde waarde geven, dan wordt het kanaal **geforceerd**: dat staat onder het bereik en op de pagina Model, totdat het model het verandert of tot **Terugzetten**.

Zonder EdgeTX-model werken de schakelaar **Gearmd** en de bereiken alleen op het scherm.

Klik op **EDIT** om de instellingen te wijzigen.

### De sticks en hun leds

Sommige zenders hebben een ring van leds rond elke stick. EdgeTX verlicht die met Lua-scripts in `/SCRIPTS/RGBLED/`, gestart door de speciale functies **RGB leds** van het model of van de zender: vaste kleur, regenboog, bewegende punt, licht dat de stick volgt…

![TEST: de sticks en hun leds, aan weerszijden van Reset](../EN/img/editor_leds.jpg)

- **Pagina Knoppen**: als de zender deze leds heeft en het model ze gebruikt, wordt aan elke kant van **Terugzetten** een stick getekend.
- **Pagina Model**, deel **TEST**: de twee sticks worden altijd getekend, met hun trims; de ring brandt als de zender er een heeft.
- **De echte scripts draaien**, die van het project, 20 keer per seconde zoals op de zender. Start een knop een andere speciale functie, dan verandert het licht meteen. Heeft het project deze map niet, dan gebruikt de editor de scripts die bij EdgeTX horen.
- **Een stick bewegen**: versleep zijn tekening; aan de rand van de ring staat hij aan het einde van zijn slag. Dubbelklikken of dubbeltikken: terug naar het midden. De schuiven van de pagina Model en de kanalen volgen.
- Een script dat niet op de SD-kaart staat, of dat op een fout stopt, wordt onder de sticks genoemd.

Zenders waarvoor EdgeTX de plaats van de leds geeft: RadioMaster TX15, TX15 MAX, GX15, GX10, TX16S MK3, FlySky ST16. Op de Jumper T15 Pro, T18-H7 en T22 stuurt EdgeTX één kleur voor het geheel: de ring is egaal. De ringen zijn soms optioneel: de editor toont wat het model vraagt, niet wat er op uw zender zit. De kleuren zijn vergeleken met die van de firmware EdgeTX 2.12.5, gecompileerd uit zijn broncode, over meer dan 6000 cycli, met de 21 scripts van EdgeTX.

### De piepjes

De luidspreker **Piepjes**, rechts van de schakelaar **Gearmd** op de pagina's Knoppen en Model, is in rust grijs. Hij licht één keer op per piepje: twee korte flitsen voor een dubbel piepje, drie voor een driedubbel. Het piepje klinkt tegelijk, met de toonhoogte en de lengte van de zender.

| Wat piept | Details |
| --- | --- |
| **Mix warning** (Warning 1, 2 of 3 van een mixregel) | 1, 2 of 3 piepjes om de 4 seconden zolang de regel werkt |
| **Play sound**-functies | De 16 geluiden van EdgeTX, met hun herhaling |
| **Trims** | Bij elke stap, in het midden en aan het einde; een uitgeschakelde trim piept niet |
| **Sticks en potmeters in het midden** | Als ze gekozen zijn in **Center beep**, in de modelinstellingen op de zender |
| **Timers** | Aftellen en einde; de timers lopen in TEST, en een zone **Timer** van de bovenbalk toont hun waarde |

- **Waarom dit piepje?** Beweeg over de luidspreker of raak hem aan: het laatste piepje wordt uitgelegd, bijvoorbeeld "mix warning, CH8 BUZZER (1 beep)".
- Heeft het project een stembestand voor een gebeurtenis (`SYSTEM/midtrim.wav`, `mixwarn1.wav`, `timovr1.wav`…), dan speelt de zender dat af in plaats van het piepje: de editor ook.
- **Doorgestreepte luidspreker**: de instelling **Piepjes** van de zender staat op "none" of op "alerts only" (deel **Zenderinstellingen**).
- Het geluid zet u uit in de instellingen van het hulpmiddel; de luidspreker licht nog steeds op.
- Niet gesimuleerd: de waarschuwingen van de zender (accu, verlies van telemetrie, controles bij het inschakelen), het piepje van de toetsen en van het scherm, en de trillingen.

De piepjes en de timers zijn vergeleken met de firmware EdgeTX 2.12.5, gecompileerd uit zijn broncode: meer dan 340.000 identieke piepjes, op hetzelfde ogenblik.

### De echte zender

> ⚠️ **Experimenteel**: deze modus is nieuw. Hij is geprobeerd met een RadioMaster TX15 MAX.

Via USB aangesloten kan uw zender de test bedienen: u beweegt zijn sticks en schakelaars, en de pagina's Knoppen en Model volgen. Er hoeft niets te worden geïnstalleerd.

1. Open uw model in de editor en kies **TEST**.
2. Sluit de ingeschakelde zender via USB aan. Kies op de zender **USB Joystick (HID)**. Een zender heeft maar één modus per aansluiting: haal hem na de Storage-modus los en sluit hem opnieuw aan.
3. Kies op de zender hetzelfde model en beweeg een stick. De schakelaar **Radio**, rechts van **Piepjes**, gaat vanzelf aan en een groene regel noemt de zender.

> ⚠️ **De zender blijft zenden.** Laat de drone of het vliegtuig uit, of haal de propellers eraf.

![TEST: de echte zender bedient; een knop die de zender niet meldt heeft een gestippeld nummer](../EN/img/editor_usb.jpg)

In deze modus stuurt een EdgeTX-zender alleen zijn kanalen. Uit het model vindt de editor de bedieningen die ze voortbrengen:

| De zender stuurt | De editor vindt |
| --- | --- |
| **CH1 tot CH8**: hun waarde, van −100 tot +100 % | De stand van de sticks en potmeters, de schakelaars en de knoppen die deze waarde geven |
| **CH9 tot CH32**: alleen "boven nul" of niet | De schakelaar of de knop die het kanaal van de ene naar de andere kant brengt |
| Verder niets: niet de getoonde pagina, niet de druk op SW1 tot SW6, niet de trims | Een knop of schakelaar wordt gevonden via het kanaal dat hij verandert; verandert hij er geen, dan klikt u hem in de editor aan |

- **Gestippeld nummer** onder een toets: de zender meldt deze knop niet, omdat geen enkele ontvangen waarde verandert als hij wordt ingedrukt. Klik hem in de editor aan.
- **Wat de zender van elke bediening zegt**: staat onder de potmeters en schakelaars van de pagina **Model**, en samengevat achter **Details**. Voorbeelden: "reported only when it passes −90 % (CH12)" voor een potmeter die alleen als drempel dient en waarvan de zender de stand niet stuurt; "reported only with SF" voor een combinatie; "not reported by the radio" voor een bediening waarvan geen enkel kanaal afhangt.
- **Footer-menu**: het opent ook in de editor als zijn schakelaar op zichzelf een kanaal verandert. Gebruik anders de schakelaar **Footer** van de editor. Zijn knoppen ◀ ▶ veranderen geen kanaal: de zender meldt ze niet.
- **Laatst ontvangen gebaar**: de groene regel zegt wat de editor net heeft gevonden, bijvoorbeeld "SE↓ + SF (CH5)". Geven meerdere bedieningen dezelfde waarde, dan kiest hij het eenvoudigste gebaar.
- **Nog niet ontvangen**: op sommige apparaten komt een kanaal pas binnen als het bewogen heeft. Beweeg elke stick en elke schakelaar één keer.
- **Geforceerde waarde**: geen enkele bediening van het model geeft de ontvangen waarde. Controleer of de zender op hetzelfde model staat, met dezelfde instellingen.
- **Geluiden**: de zender speelt zijn meldingen en piepjes, en de editor de zijne. Is de zender aangesloten, dan klinkt er niets voor bedieningen die daar al bewogen zijn. Om de editor stil te zetten, schakelt u in **Details** **Speel de meldingen en piepjes ook in de editor af** uit; de luidspreker **Piepjes** licht nog steeds op.
- **Pagina's**: een trim of toets die op de zender bladert, bladert niet in de editor, omdat de zender dat niet stuurt. Blader in de editor met de pijlen of met de trims van de pagina Model. Herkent de editor een op de zender ingedrukte knop, dan toont hij de pagina van die knop.
- **Weer zelf bedienen**: zet de schakelaar **Radio** uit. Zolang hij aan staat, kan een bediening die de zender vasthoudt in de editor niet worden bewogen.

U hebt Chrome of Edge op een computer nodig, of Chrome 156 (of nieuwer) op Android. Op iPhone en iPad ontvangt een browser de zender niet. De USB-joystick van het model moet in de modus **Classic** staan, de begininstelling van EdgeTX.

Gecontroleerd met de USB-rapporten van de firmware EdgeTX 2.12.5, gecompileerd uit zijn broncode, gelezen zoals Chrome op Windows en Chrome op Android dat doen: 216 gebaren op een quad, een tiny whoop, een vliegende vleugel, een zweefvliegtuig en een helikopter, allemaal gevonden.

## EDIT-modus

Klik in de **EDIT**-modus (rood) op wat u wilt wijzigen: de instellingen openen rechts. Het voorbeeld volgt elke wijziging. Boven het scherm en de toetsen is de muisaanwijzer een potlood in EDIT en een hand in TEST. Deze schakelaar staat in de bovenbalk, op dezelfde plaats als Schrijven / Lezen op de modelpagina; op een telefoon is het **E** / **T**.

![EDIT-modus: instellingen van de knop SW2](../EN/img/editor_edit.jpg)

### Pagina's

Klik links in de kolom op een pagina. Rechts stelt u haar naam, titel, aantal knoppen per rij, groepsaanduidingen en geluid in. De knoppen **Eerder**, **Later**, **Dupliceren** en **Verwijderen** verplaatsen, kopiëren of verwijderen de pagina.

Voegt u een tweede pagina toe en bladert er nog niets, dan voegt de editor de twee pijlen aan het Footer-menu toe (SF vasthouden, dan SW1 of SW6) en zegt hij dat. Er wordt nooit een trim gebruikt zonder dat u die kiest.

**Met de muis of een vinger** versleept u een miniatuur (met een vinger: lang drukken, dan slepen):

- naar een andere pagina: beide pagina's krijgen een rood kader en worden verbonden door een pijl ⇄; bij het loslaten biedt de editor aan ze te **verwisselen**, de pagina **alleen te verplaatsen** of haar na de doelpagina te **dupliceren**;
- naar **Pagina toevoegen**: er verschijnt een **+** met "Duplicate at the end"; bij het loslaten wordt de pagina zonder vraag achteraan gekopieerd;
- met **Ctrl** (Option op een Mac) verschijnt er een **+**: bij het loslaten biedt de editor meteen aan de pagina na de doelpagina te **dupliceren**.

Komt de vinger of de muis bij een uiteinde van de paginalijst, dan scrolt de lijst vanzelf, sneller bij de rand; ze stopt zodra u zich verwijdert. De lijst blijft staan als u iets wijzigt of een andere pagina opent.

Een kopie van een pagina neemt de uitgangen van de knoppen niet over (logische schakelaars, globale variabelen), omdat ze dan dubbel zouden werken: stel ze in op de kopie.

**Pagina’s overnemen uit…**, onder de lijst, kopieert pagina's van een andere configuratie (een bestand van het project of een ander bestand). Vink de pagina's aan: ze komen na de uwe. Een optie neemt ook de algemene instellingen, het Footer-menu en de statustabel over. De uitgangen krijgen nummers die hier en in het EdgeTX-model vrij zijn; de gewijzigde nummers worden getoond.

### Knoppen

Klik op een toets of een vak van het scherm. U stelt in:

- de **getoonde tekst** of een **pictogram**;
- de **melding**, te beluisteren met ▶ (zie [Meldingen](#meldingen));
- **wat de knop bedient**: een logische schakelaar of een globale variabele. Het voorgestelde nummer is vrij in de instellingen en in het EdgeTX-model. Vlak daaronder zegt de regel **Kanaal** welk kanaal van het model hij bedient en welke waarde hij stuurt, met een knop om dat te kiezen of te wijzigen (zie [De knoppen aan de kanalen koppelen](#de-knoppen-met-de-kanalen-verbinden));
- de **kleuren** als hij aan en als hij uit is;
- het **knipperen**, de tekst als hij uit is en de toestand bij het inschakelen;
- een **informatievenster**: een tekst die bij elke druk bovenop alles verschijnt, terwijl de knop werkt, met klein het versienummer van EdgeTX Switcher. De duur staat in de algemene instellingen (standaard 3 s). In TEST verschijnt het zoals op de zender. In het meegeleverde bestand heeft het tandwiel van het Footer-menu er een: zo ziet u op de zender eenvoudig de geïnstalleerde versie.

Om dezelfde functie vanaf twee plaatsen te bedienen (twee pagina's, of een pagina en het Footer-menu), geeft u twee knoppen buiten elke groep precies dezelfde uitgangen: ze worden **gekoppelde knoppen** en delen één toestand, in TEST zoals op de zender.

### Groepen

Boven het scherm staan de toetsen van een groep samen in een **bel**. Er zijn twee manieren om een groep te maken:

- **de grepen**: staat de aanwijzer boven de rij, of is de bel gekozen (raak een van haar toetsen aan), dan verschijnt aan elk uiteinde een dunne greep, ook aan de rand van de rij. Trek hem naar buiten om een buurknop toe te voegen, naar binnen om er een weg te halen (de rechtergreep van een groep SW4–SW6 naar SW5 getrokken laat bijvoorbeeld SW6 alleen). Op een telefoon zitten de grepen onder de rij, met een fijne stippellijn aan de rand van de bel verbonden;
- **een lange druk** op een toets: eromheen vult zich een ring. Is die gesloten, raak dan de buurtoetsen aan om ze aan de groep toe te voegen of eruit te halen. Een **groen vinkje** markeert de begintoets: raak het aan, of druk op Enter, om te bevestigen. Esc annuleert de hele lopende groepering.

Het type van de groep, RADIO of EXCLUSIVE, kiest u in de instellingen ervan.

**De instelling hoort bij de groep, de waarde bij de knop.** Is het model geopend, dan staat op de bel wat de groep aanstuurt, en onder elke knop zijn waarde (60 %, 80 %, PIDMIN…). Tik op een waarde om die met een schuif te wijzigen; dezelfde schuif staat in het verbindingsdeel van het model. Is de groep een keuze (bijvoorbeeld een afstelprofiel), dan is er geen schuif: het venster biedt de namen aan, en de knop die de gekozen naam had, krijgt de andere; de naam wijzigt u op dezelfde plek en de exacte waarde staat bij de geavanceerde instellingen. De gebaren op de bel volstaan:

- een **toegevoegde** knop neemt de instelling van de groep over, met een voorgestelde waarde tussen de bestaande;
- een knop die uit de groep is **gehaald**, stuurt niets meer aan: zijn bel is gestippeld, hij kan verbonden worden. Terug in de groep krijgt hij zijn waarde weer, ook nadat de editor gesloten is geweest: die blijft op dit apparaat, niet in het bestand;
- een knop die naar een andere groep **gaat**, verlaat de oude instelling en neemt de nieuwe over;
- losse knoppen die worden **samengevoegd**, houden wat ze aanstuurden; er is er telkens maar één actief.

Een melding zegt wat er veranderd is; **Ongedaan maken** draait het gebaar in één keer terug, knoppen en model samen. Een te bijzondere, met de hand gemaakte instelling wordt niet gewijzigd: de toegevoegde knop blijft vrij, en dat wordt gemeld.

### Footer-menu, statustabel en algemene instellingen

De tabbladen bovenaan de rechterkolom openen:

- **Footer** (Footer-menu): zijn knoppen, de bedieningen die het tonen en de lengte van de pulsen;
- **Status** (statustabel): haar vakken, de gevolgde kanalen, de tekst van elke waarde en de bevestiging via telemetrie;
- **Globaal** (algemene instellingen): de taal, de bedieningen die bladeren, de meldingen, de kleuren, de vergrendeling tijdens de vlucht, de aanraakmodus en de 6-standenschakelaar.

In de algemene instellingen en de statustabel blijven de toetsen van de huidige pagina met hun bellen zichtbaar, zoals bij het Footer-menu. Raak er een aan om hem te bewerken: zijn pagina opent, met die toets gekozen. Alleen de schakelaar **Footer**, boven de toetsen (of de bediening die het toont), toont of verbergt dit menu in het voorbeeld: van tabblad of pagina wisselen verandert dat niet.

Een link **Standaardwaarde** zet een instelling terug op haar oorspronkelijke waarde.

### Bevestiging via telemetrie

De drone kan bevestigen dat de gevraagde toestand echt de zijne is: in het vak van de statustabel verschijnt een klein groen vinkje, of een klein rood kruis met een melding als hij hem niet bevestigt. Het principe, wat de drone kan bevestigen en wat er aan de kant van de drone en van ELRS nodig is, staan in de handleiding van het script, deel [Bevestiging via telemetrie](MANUAL.md#bevestiging-via-telemetrie).

![Tabblad Status: bevestiging via telemetrie](../EN/img/editor_telemetry.jpg)

Zet in het tabblad **Status** **De werkelijke toestand van de drone controleren** aan. De editor herkent het armen en de vliegmodus aan uw vakken en aan de vergrendeling, en bereidt hun controle voor. Daarna stelt u zo nodig in:

- de **gezamenlijke foutmelding**: "Telemetriefout", meegeleverd, of een eigen melding;
- de **gezamenlijke wachttijd**: de tijd die de drone krijgt om te antwoorden, van 0.5 tot 20 seconden (5 seconden in het begin);
- voor **elk gecontroleerd kanaal**: het verwachte antwoord voor elke waarde (Armed, Disarmed, modus Angle…), een eigen melding en wachttijd, en de te lezen sensor. `FM` geeft de vliegmodus; een andere sensor van de drone geeft een getal. De sensoren van de **radioverbinding** (`RQly`, `TPWR`, `1RSS`…) staan apart in de lijst: ze zeggen niets over de drone;
- **Een kanaal toevoegen…**: ook een kanaal zonder vak kan worden gecontroleerd; de melding is dan het enige teken.

Dezelfde instellingen staan ook in elk vak, onder zijn waarden. Verandert een waarde of het kanaal van het vak, dan volgt de controle. Kan er niets worden gecontroleerd (schildpadmodus, zoemer, videovermogen of PIT-modus met Betaflight), dan zegt de editor dat.

Om de vliegmodus met Betaflight vaker te laten doorkomen, schakelt u de metingen uit die u niet gebruikt. In zijn CLI: `set telemetry_disabled_pitch = ON`, `set telemetry_disabled_roll = ON`, `set telemetry_disabled_heading = ON`, `set telemetry_disabled_altitude = ON`, daarna `save`.

Ontbreekt de sensor `FM` in het EdgeTX-model, dan wordt hij bij het opslaan toegevoegd, net als de andere instellingen die EdgeTX Switcher nodig heeft.

**In TEST** wordt onder het scherm en in het deel TEST van de pagina Model een drone gesimuleerd: aan of uit, en voor elk gecontroleerd kanaal bevestigt of bevestigt niet. De wachttijd, het kruis en de melding zijn die van de zender.

### Een knop of een vak kopiëren

Een knop kan naar een andere toets worden gekopieerd, op dezelfde pagina, op een andere pagina of in het Footer-menu. Een vak van de statustabel kan naar een ander vak worden gekopieerd.

1. **Druk lang** op de toets, of op de knop of het vak op het scherm: een rode ring vult zich.
2. **Sleep** zonder uw vinger op te tillen: de bron krijgt een rood kader en een rode pijl volgt het gebaar. Het doel krijgt een kader van rode streepjes, met zijn naam.
3. Blijf voor een andere pagina even op haar miniatuur: ze opent (bij een uiteinde scrolt de paginalijst vanzelf). Blijf voor het Footer-menu even op zijn knop bovenaan de kolom.
4. **Laat los** op het doel: de kopie wordt getoond met haar waarden (tekst, melding, kleuren), die u kunt wijzigen. Het doel mag leeg of al gevuld zijn: de nieuwe waarden gelden.
5. **Enter** of **Kopiëren** bevestigt; **Esc** of **Annuleren** breekt af.

In het kopieervenster wordt niets als code getypt:
- **de tekst** typt u, of vervangt u door een pictogram met **Pictogram…**;
- **de kleuren** kiest u in het palet;
- **wat de knop bedient** begint leeg. Voeg uitgangen toe met **+ Logische schakelaar** of **+ Globale variabele** (er wordt een vrij nummer voorgesteld), of klik op **Die van de gekopieerde knop nemen**. Zonder uitgang bedient de knop niets.

De kopie houdt het type van de gekopieerde knop zoveel mogelijk:
- in het Footer-menu **neemt de doeltoets het type van de gekopieerde knop over**: drukknop (MOMENTARY) of niet;
- een pagina heeft geen drukknop: een drukknop die naar een pagina wordt gekopieerd, wordt daar een gewone knop;
- een optie die daar niet kan gelden, wordt weggelaten, en het venster zegt dat (bijvoorbeeld TEXT_OFF op een toets van een groep);
- het **hangslot** (optie LOCK) gaat naar de doeltoets als die het kan dragen (losse knop): het verdwijnt van de oorspronkelijke knop, want er is maar één hangslot. Anders blijft het op de oorspronkelijke knop.

**Kopiëren** is alleen grijs bij een kopie die echt niet kan werken, bijvoorbeeld twee knoppen van dezelfde groep met dezelfde uitgangen. Het probleem wordt in rood getoond.

Op een toets van een pagina begint loslaten zonder slepen na de ring de groepering (zie "Groepen").

### Een wijziging ongedaan maken

De knoppen **Ongedaan maken** en **Opnieuw**, bovenaan, gaan wijziging voor wijziging terug of vooruit. Ze zijn op de pagina Knoppen en op de pagina Model dezelfde, in de volgorde waarin u werkte: elke stap opent de pagina en het deel waar de wijziging is gedaan, en noemt haar. Ze werken ook na het opslaan: de set moet dan opnieuw worden opgeslagen. Een ander project of een ander model openen maakt deze lijst leeg; de eerdere versies blijven in **Geschiedenis**.

## Meldingen

Onder het veld **Melding** van een knop toont de editor de toestand van het geluidsbestand in het project:

- ✓ en zijn formaat, als de zender het leest;
- ⚠ als het in het project ontbreekt;
- ⚠ als de zender het formaat niet leest, met een link **Omzetten…**.

De zender leest WAV-bestanden in mono, PCM 16 bits op 8, 16 of 32 kHz, of A-law of µ-law op 8 kHz.

**Een geluid kiezen…** opent een bestand van de computer: WAV, MP3, M4A of elk formaat dat de browser kan lezen.

1. Leest de zender dit formaat niet, dan wordt het geluid omgezet naar WAV mono 16 bits op 32 kHz. Beluister het resultaat voordat u het kopieert.
2. De voorgestelde naam wordt opgeschoond: letters zonder accenten, cijfers, `_` en `-`. Het volledige pad heeft hoogstens 42 tekens.
3. **Kopiëren naar /SOUNDS/…** schrijft het bestand in de meldingenmap van de structuur en leest het daarna terug. Een bestaand bestand wordt nooit zonder uw toestemming vervangen.

Kan de browser niet in het project schrijven, dan wordt het geluid gedownload: kopieer het zelf.

### Meldingen maken

De pagina **Meldingen** (pagina Model, groep Instellingen) maakt een melding uit een tekst, met de stem van een map met meldingen.

1. **Map kiezen…**: een map op uw apparaat met de meldingen van één stem, zo mogelijk een tiental. De map moet buiten het project en de zender staan. Hebt u geen eigen stem, gebruik dan **De meegeleverde vrije stem**.
2. **Stem analyseren**: de eerste keer wordt de spraakmodule van de taal gedownload (86 tot 200 MB); die blijft op uw apparaat. Druk opnieuw wanneer de inhoud van de map verandert.
3. Schrijf **Naam van de melding** (hoogstens 8 tekens) en bij **Uitspraak** wat de melding moet zeggen. Druk op **3 opnamen maken**. Beluister ze; **3 nieuwe opnamen** geeft andere. Stel zo nodig pauzes, toonhoogte, snelheid en volume in.
4. **Opname bewaren** slaat het bestand op in de map. Opnamen die u niet bewaart, worden nergens geschreven.

- “/” of een komma geeft een pauze; een woord in HOOFDLETTERS krijgt nadruk;
- wat u bij **Uitspraak** schrijft, wordt precies zo gezegd: schrijf getallen en afkortingen zoals ze klinken. **Automatisch** stelt een tekst voor op basis van de naam;
- **Deel van een melding overnemen** behoudt een deel van een bestaande melding, zodat ‘OSD 2’ en ‘OSD 3’ precies zo beginnen als ‘OSD 1’. Kies de melding in de map: de eerste keer vraagt de editor wat ze zegt. Schrijf alle woorden die u hoort, zo wordt op de juiste plaats geknipt. De tekst verschijnt bij **Uitspraak**, helemaal geselecteerd: verklein de selectie met de twee grepen en wijzig de rest. Het geselecteerde deel wordt ongewijzigd overgenomen. Hoort u de overgang, pas dan **Begin van het behouden deel** en **Einde van het behouden deel** aan, met de stap die u kiest.

Voor een knop: **Mijn meldingen…**. Alleen de gekozen melding wordt naar het project gekopieerd.

> ⚠️ Gebruik alleen uw eigen stem, een vrije stem of die van iemand die akkoord gaat, en verspreid geen meldingen zonder dit recht.

Beschikbaar in het Duits, Engels, Frans, Italiaans, Portugees en Spaans. Nodig is de geïnstalleerde toepassing of de officiële pagina. Op iPhone, iPad en in Firefox blijven de meldingen in de toepassing: **Meldingen toevoegen…** en **Exporteren (zip)** vervangen de map.

## De aanraakmodus en de bovenbalk

Zet onder **Algemene instellingen > Aanraakmodus** het aanraken van de vakken aan (`TOUCH = ON`) en, als u wilt, de door het widget getekende trims (`TRIMS = ON`). De aanraakmodus wordt aangeboden voor zenders met een aanraakscherm.

Het tabblad **Balk** (bovenbalk) is er altijd. Zijn schakelaar **Aanraakmodus (TOUCH)**, bovenaan, zet de aanraakmodus aan of uit; staat die uit, dan legt het tabblad uit dat de virtuele balk niet wordt gebruikt. Staat de aanraakmodus aan, dan stelt u in:

- een meter toont de gebruikte ruimte in de breedte van de balk;
- elke zone heeft haar breedte (− en +), haar plaats (← en →) en haar instellingen;
- **Een zone toevoegen** plaatst een nieuwe: pagina, tijd, toestand van de zender, waarde, timer, tekst, stand van een schakelaar;
- **Uit het model importeren (.yml)** neemt de echte bovenbalk van een EdgeTX-model (`.yml`) over. Widgets die de balk niet kan namaken, worden tekstzones, met een markering.

In TEST toont het voorbeeld de weergave van de aanraakmodus; een klik op een zone "state of a switch" verandert haar stand, een klik op de paginazone bladert.

## Zenders met een 6-standenschakelaar

> ⚠️ **Experimenteel**: deze modus is nog niet op een echte zender geprobeerd.

Kies voor de TX16S MK II en MK I, T16 en T18 uw zender in de lijst. Zet onder **Algemene instellingen > 6-standenschakelaar** **De 6 standen zijn de knoppen** aan:

- de bron van de schakelaar is meestal `6POS`;
- de schakelaar "de stand toepassen" is optioneel, bijvoorbeeld `SH_`;
- elke pagina heeft maar één RADIO-groep, zonder Footer-menu en hangslot; de editor wijst op elk verschil.

In TEST staan de toetsen voor de zes standen. De stand kiezen die al ingesteld is, doet niets, zoals op de zender. De led van de stand brandt wit, een gele markering toont de stand als dat niet de actieve knop is, en de knop **De stand toepassen** simuleert de schakelaar `SIXPOS_APPLY`.

De profielen houden rekening met deze keuzeschakelaar: één keuzegroep per pagina, geen losse knop.

## Controleren

Bovenaan bevestigt de aanduiding ✅ dat de zender het bestand zal aannemen. Zo niet, dan toont ze het aantal fouten: klik erop om ze te zien. De meldingen zijn die van de zender, in de taal van het bestand. Punten “to check” beletten het opslaan niet.

Het getal geldt voor de hele set en is gelijk op de pagina Knoppen en op de pagina Model. Het paneel beschrijft de getoonde pagina; een regel (“Pagina Model: …” of “Pagina Knoppen: …”) leidt naar de punten van de andere.

Heeft de set een EdgeTX-model, dan toont het paneel ook de toestand daarvan:

- klaar, of het aantal instellingen dat bij het opslaan wordt aangevuld;
- met de hand gemaakte instellingen die in de weg zitten, bij de betrokken knop, bijvoorbeeld een logische schakelaar op AND;
- de middelen van het model: gebruikte logische schakelaars van 64, gebruikte globale variabelen, met een waarschuwing dicht bij de grenzen.

## Het project

De editor werkt altijd aan **één project**, met alles wat voor een model bij elkaar hoort:

| Deel | Bestand op de kaart |
| --- | --- |
| EdgeTX Switcher (script en widget) | `/SCRIPTS/SWPAGE/`, `/SCRIPTS/FUNCTIONS/swpage.lua`, `/WIDGETS/SwPage/`, `/WIDGETS/SwPgNum/`, `/WIDGETS/SwAudio/` |
| De EdgeTX Switcher-configuratie | `/SCRIPTS/SWPAGE/<model>.txt` |
| Het EdgeTX-model | `/MODELS/<file>.yml`, dat met de naam van het model |
| De instellingen van de zender | `/RADIO/radio.yml` |
| De gebruikte bestanden | de afbeelding van het model (`/IMAGES/`), de meldingen van de knoppen en van de speciale functies (`/SOUNDS/`), de scripts van de speciale functies, leds en mixers met de geluiden die ze noemen en de bestanden die ze openen, de Lua-widgets van de schermen |

Het project staat bovenaan in beide menu's, met de toestand “alles is opgeslagen” of “niet opgeslagen wijzigingen”.

Drie eenvoudige regels:

- **Opslaan** schrijft alles in het project;
- **Een kopie exporteren naar…** schrijft alles ergens anders, bijvoorbeeld in de zender: het project verandert niet;
- **Bijwerken vanuit de zender** neemt de set van de zender over en schrijft hem meteen in het project: daarna is er niets meer op te slaan.

Zo wordt er nooit iets half gekopieerd: na een kopie heeft de zender precies wat de editor toont.

**Als een deel ontbreekt.** Een project wordt nooit half geopend. Heeft het model nog geen configuratie, of heeft de structuur geen EdgeTX-model, dan stelt de editor voor het ontbrekende te maken (zie [Nieuw model](#nieuw-model)), of te stoppen.

**Meerdere modellen.** Het model dat op de zender is gekozen, wordt geopend. In het menu **Project** opent **Ander model** een ander van hetzelfde project en voegt **Nieuw model** er een toe.

**Tijdens het lezen of schrijven** blijft er een venster vooraan staan:
- bij het lezen zegt het dat er niets wordt geschreven;
- bij het schrijven herinnert een rode band eraan: **“Maak de zender niet los en sluit deze pagina niet.”** (koppel de zender niet los en sluit deze pagina niet); het bestand dat wordt geschreven en zijn nummer worden getoond, met een voortgangsbalk; de rest van het gereedschap is geblokkeerd;
- aan het eind blijft het resultaat staan tot **OK** (of Enter): aantal geschreven en teruggelezen bestanden, map van de back-ups, en de herinnering om de zender uit te werpen voor u hem loskoppelt. Bij een fout zegt hetzelfde venster precies hoe de bestanden ervoor staan: er is niets geschreven, alles is teruggezet, of, als de zender is losgekoppeld, welke nog moeten worden teruggezet (zie [Als het schrijven wordt onderbroken](#als-het-schrijven-wordt-onderbroken)).

![Het schrijfvenster op de zender](../EN/img/editor_busy.jpg)

### Zonder toegang tot mappen

Safari en Firefox geven geen toegang tot de mappen van het apparaat. De editor leest dan de bestanden die u hem toont, een map of een volledige reservekopie, en bewaart het project in de app. **Opslaan** schrijft in dit project. Om de bestanden eruit te halen, maakt u een **Volledige reservekopie (.tar.gz)**.

> ⚠️ De gegevens van de browser wissen, wist ook deze projecten: maak volledige reservekopieën. Deze werkwijze is nog nooit op een echte iPhone of iPad geprobeerd; meld het als iets niet werkt.

## Het menu Project

De knop **Project** van de bovenste balk:

![Het menu Project](../EN/img/editor_open.jpg)

| Keuze | Gevolg |
| --- | --- |
| **Ander model** | Opent een ander model van het project. Deze keuze verschijnt alleen als het project meerdere EdgeTX-modellen heeft. |
| **Nieuw model** | Voegt een model aan het project toe, met zijn configuratie (zie [hieronder](#nieuw-model)). |
| **Ander project** | Opent een project dat de editor al kent, of een andere map. |
| **Nieuw project** | Maakt een project van de zender, een map of een reservekopie (zie [Eerste stappen](#eerste-stappen)). |
| **Bijwerken vanuit de zender** | Neemt de set opnieuw over zoals hij in de via USB aangesloten zender staat. |
| **Geschiedenis** | Gaat terug naar een eerdere versie van de configuratie, het model of de bestanden van het project (zie [Geschiedenissen](#geschiedenissen)). |

Zijn er niet opgeslagen wijzigingen, dan vraagt de editor eerst wat ermee moet gebeuren.

**Vóór het bijwerken vanuit de zender** toont de editor regel voor regel wat er verandert: configuratie, model (met de delen die veranderen), instellingen van de zender (elke instelling die verandert, in woorden: huidige waarde → nieuwe waarde), gebruikte bestanden. Een deel dat in de zender ontbreekt, blijft behouden. Daarna wordt de set meteen in het project geschreven, zoals met **Opslaan**: kopie van wat wordt vervangen, opnieuw gelezen, en de vorige versie blijft in de geschiedenis. Heeft de zender geen model met deze naam, dan wordt er niets gemengd: de editor stelt een nieuw project voor.

### Nieuw model

Geef het model een naam en kies dan het uitgangspunt:

| Uitgangspunt | Resultaat |
| --- | --- |
| **Een model kopiëren** | Hetzelfde EdgeTX-model en dezelfde configuratie onder een andere naam: bijvoorbeeld een tweede drone met dezelfde instellingen. Het origineel verandert niet. |
| Een profiel | Pagina's met knoppen, klaar om met de kanalen te verbinden. De mixen van een vleugel, een vliegtuig of een VTOL moeten nog worden gemaakt. |
| **Leeg** | Vier sticks op vier kanalen, knoppen nog te bepalen. |

De RF-module van een model van het project wordt overgenomen. Het ontvangernummer stelt u op de zender in: geef met "Model Match" van ELRS elk toestel een eigen nummer.

**Een model hernoemen.** Raak het potlood naast de naam aan. Het EdgeTX-model en zijn configuratie krijgen samen een andere naam; uw wijzigingen worden eerst opgeslagen.

## Opslaan of exporteren

De knop **Opslaan · Exporteren** biedt drie keuzes. Een oranje stip op deze knop betekent dat er wijzigingen nog niet zijn opgeslagen, in de knoppen of in het model.

![Het menu Opslaan · Exporteren](../EN/img/editor_export.jpg)

| Keuze | Gevolg |
| --- | --- |
| **Opslaan** (Ctrl+S) | Schrijft de hele set in het project. |
| **Een kopie exporteren naar…** (Ctrl+Shift+S) | Schrijft de hele set in de via USB aangesloten zender, of in een andere map. De recente plaatsen worden voorgesteld; het potlood hernoemt ze, het kruis vergeet ze. Het project verandert niet. |
| **Volledige reservekopie (.tar.gz)** | Maakt één bestand met de hele structuur van het project: alle modellen, geluiden, afbeeldingen en scripts. Om haar terug te zetten: **Project > Nieuw project > Volledige reservekopie…**. Een reservekopie van een oudere versie, of een reservekopie van Companion (`.etx`), bevat niet de hele structuur: de editor vraagt dan om de zender of de map die haar aanvult. |

**Voor het schrijven** doet de editor het volgende:

1. **hij controleert op internet of hij actueel is.** Bestaat er een nieuwere versie, dan stelt hij voor eerst bij te werken: de pagina wordt opnieuw geladen en uw werk komt terug zoals het was, wijzigingen inbegrepen. Zonder verbinding schrijft hij toch en zegt hij dat (“version not checked”);
2. **hij vergelijkt elk deel** met de bestemming en toont één regel per deel: EdgeTX Switcher (al actueel, geïnstalleerd of van de ene versie naar de andere bijgewerkt), configuratie, model (met de delen die veranderen en wat EdgeTX Switcher er aanvult), instellingen van de zender, gebruikte bestanden (nieuw, vervangen, gelijk). Is alles al gelijk, dan wordt er niets geschreven, en dat wordt gezegd.
3. **hij leest de instellingen van de gekozen zender** en controleert of EdgeTX Switcher daar zal werken (zie [EdgeTX Switcher op de zender installeren](#edgetx-switcher-op-de-zender-installeren)).

**Regels bij het schrijven:**

- het model op de bestemming is het model met dezelfde naam. Staat het er niet, dan vraagt de editor of het moet worden **toegevoegd** (de modellen die er al staan, veranderen niet) of een door u gekozen model moet **vervangen**: het vorige model en zijn configuratie blijven in de automatische kopie bewaard;
- de instellingen van de zender worden nooit naar een zender van een ander type gekopieerd (bijvoorbeeld die van een TX15 naar een TX16S): dat wordt gezegd, en die van de bestemming blijven;
- **wat bij één zender hoort, blijft altijd daar**: kalibratie van de sticks, accuspanning, interne module en gekozen model worden nooit vervangen door die van een andere zender. Heeft de bestemming nog geen `radio.yml`, dan wordt de kalibratie van de editor geschreven: dat wordt gezegd, en ze moet op de zender worden gecontroleerd;
- **de instellingen waar de vlucht van afhangt worden aangewezen** als ze veranderen: armen (en alles wat het aanstuurt), gas, sticks, trims, radiomodule, speciale functies die op de kanalen werken, opstartwaarschuwingen. Controleer ze op de grond, zonder propellers;
- EdgeTX Switcher heeft EdgeTX 2.12 of nieuwer nodig: op een oudere zender wordt niets geschreven, en dat wordt gezegd;
- een gebruikt maar niet gevonden bestand (geluid, afbeelding, script, thema) wordt voor het schrijven genoemd;
- de instellingen van de zender worden een voor een vergeleken. Zijn ze gelijk en is alleen het bestand anders geschreven (bijvoorbeeld door Companion), dan wordt er niets geschreven. Heeft de bestemming instellingen die de editor niet kent (een achtergrond, een opstartmelding die op de zender is gewijzigd), dan wordt elk ervan in woorden getoond, en u kiest: **Vervangen door de instellingen van de editor** of **De instellingen van “…” behouden**. Er is vooraf niets gekozen: het schrijven wacht op uw keuze. Wijzigingen in de editor zelf (deel Zenderinstellingen) worden zonder vraag geschreven;
- voor het schrijven worden de vervangen bestanden in een `.zip`-archief van `/SCRIPTS/SWPAGE/BACKUP/` op de bestemming gezet (de laatste 5 worden bewaard);
- een bestand dat is veranderd sinds de lijst werd getoond (door de zender of Companion) wordt nooit overschreven: er wordt niets geschreven, en het opslaan moet opnieuw worden gestart;
- elk bestand wordt na het schrijven teruggelezen; bij een fout wordt elk bestand teruggezet;
- een map die niet als EdgeTX-kaart wordt herkend, kan toch worden gebruikt: ze geldt dan als hoofdmap.

![De bevestiging van een kopie naar de zender](../EN/img/editor_copy.jpg)

Werp daarna de kaart uit en **start de zender opnieuw** of kies het model opnieuw.

### EdgeTX Switcher op de zender installeren

De editor doet de hele installatie: op de zender hoeft u niets in te stellen. De eerste keer heeft het bevestigingsvenster een deel **Op de zender**:

![Het deel "Op de zender": het scherm van de knoppen en de bovenbalk](img/install_editor.png)

- **Scherm van de knoppen**: voor de knoppen wordt een scherm toegevoegd, na de uwe. Raak een ander nummer aan om het elders te zetten: uw schermen houden hun inhoud en de volgende schuiven één nummer op.
- **Bovenbalk**: de pagina-indicator en de indicator AUDIO ON / OFF, vooraf aangevinkt, nemen elk één plaats in. Is er te weinig plaats, dan zegt het venster hoeveel plaatsen nodig zijn en hoeveel er vrij zijn: raak in de balk een onderdeel aan om het te verwijderen, of vink een indicator uit. Het verwijderde onderdeel staat onder de balk; raak het aan om het terug te zetten.

**Wat de editor zelf herstelt**, en ook zegt: een verkeerd ingesteld scherm van de knoppen, een uitgeschakelde speciale functie, speciale functies die op de zender uitstaan, de opstartwaarschuwingen voor SW1 tot SW6.

**Wat de installatie verhindert**, staat onder **Te corrigeren vóór de installatie**, en er wordt niets op de zender geschreven:

- de zender is ouder dan EdgeTX 2.12, of onbekend bij EdgeTX Switcher;
- het model heeft al 10 schermen, of geen vrije speciale functie meer;
- een logische schakelaar die een knop nodig heeft, is met de hand anders ingesteld.

In die gevallen kunt u altijd nog in het project opslaan.

**Aan het einde van de kopie** zegt de editor welk model u op de zender kiest en op welk scherm uw knoppen staan.

### Als het schrijven wordt onderbroken

Kabel losgetrokken, accu leeg, app gesloten: als het schrijven halverwege stopt, ziet de editor dat bij de volgende keer dat dit project wordt geopend, of wanneer deze zender opnieuw wordt gekozen. Hij noemt de betrokken bestanden en biedt **Terugzetten zoals voorheen** aan, uit de automatische kopie. Vlieg niet met deze zender voordat dit is gedaan.

**Zonder toegang tot mappen** (iPhone, iPad, Firefox): de editor kan niet in de zender schrijven. Gebruik **Volledige reservekopie (.tar.gz)** en kopieer de inhoud naar de SD-kaart.

> ⚠️ Probeer na elke wijziging elke knop op de zender, zonder propellers.

## Het EdgeTX-model

Het modelbestand (`/MODELS/*.yml`) bevat instellingen die EdgeTX Switcher nodig heeft. De editor vult ze aan, in de modellen die de naam van het bestand dragen:

| Instelling | Wat wordt geschreven |
| --- | --- |
| Knoppen SW1 tot SW6 | 2POS, geen groep, kleuren aangestuurd door het script (Allow Lua override). |
| Logische schakelaars van de uitgangen | Gemaakt als ze ontbreken: Sticky, Persistent. |
| Logische schakelaar van de vergrendeling (`LOCK_TOUCH`) | Gemaakt als hij ontbreekt: Sticky, niet persistent. |
| Speciale functies | "Run the script swpage" en "No Touch" tijdens de vergrendeling, als ze ontbreken; weer ingeschakeld als ze uitstaan. |
| Sensor `FM` (vliegmodus) | Toegevoegd als hij ontbreekt, wanneer de bevestiging via telemetrie hem leest en de module ELRS of Crossfire is. |
| Trims die in het bestand worden genoemd (`PAGE_PREV`, `PAGE_NEXT`, `SWITCH` van het Footer-menu) | Uitgeschakeld in de vliegfasen, zodat ze de stick niet meer bij elke druk verschuiven. De bevestiging meldt het in oranje, met de naam van de trim. Kies bij een vliegtuig, zwever of helikopter liever de pijlen van het Footer-menu. **Een trim die op geen enkele regel staat, wordt nooit aangeraakt**: hij blijft om te vliegen. |
| Scherm van de knoppen | Toegevoegd als het ontbreekt, daarna ingesteld: Full screen met alleen de bovenbalk, of App mode in de aanraakmodus. |
| Bovenbalk | De indicatoren die u bij de installatie hebt aangevinkt. |
| Opstartwaarschuwingen | Voor SW1 tot SW6 wordt geen stand meer verwacht: EdgeTX Switcher herstelt de toestand van de knoppen. |

**Regels:**

- alleen deze instellingen veranderen; de rest van het bestand blijft precies zoals het is;
- een met de hand gemaakte instelling wordt nooit veranderd: een logische schakelaar die anders wordt gebruikt, wordt bijvoorbeeld gemeld en blijft zoals hij is;
- het bestand wordt na de wijziging teruggelezen; bij de minste twijfel wordt het niet geschreven;
- alleen modellen van EdgeTX-versies 2.10 tot 2.12 worden geschreven; de andere blijven zoals ze zijn, met een melding.

Deze instellingen worden bij elk opslaan en elke kopie gemaakt, in het model van de set.

Bestanden die Companion heeft geschreven (teksten zonder aanhalingstekens, instellingen van een andere zender) worden normaal gelezen, gewijzigd en geschreven: de zender leest ze zonder moeite.

> ⚠️ **Met EdgeTX Companion**: een oude kopie van het model naar de zender schrijven wist deze instellingen. Lees de zender eerst in Companion in, of importeer hem in de editor.

## Een bediening met een doel verbinden

Het deel **Verbinden** van de pagina Model toont de zender, wat elke bediening doet, en de kabels daartussen. U hoeft zelf geen logische schakelaars te maken: u kiest een bediening, daarna wat ze moet doen; de editor schrijft de nodige logische schakelaars, mixers, ingangen, speciale functies of timer. Het zijn gewone EdgeTX-instellingen, leesbaar op de zender en in Companion.

![Verbinden: de zender, de instellingen van het model en de kabels daartussen](../EN/img/editor_wire.jpg)

### Wat wordt getoond

**De pagina's.** Pagina **0** bevat de bedieningen van de zender: schakelaars, momentknoppen, draaiknoppen, schuiven, 6-standenschakelaar, trims en leds van de sticks. De volgende pagina's zijn die van uw knoppen: het beeld komt dichter bij de toetsen en het scherm, en alleen de instellingen van die pagina worden getoond. De getekende zender is de zender die in de editor is gekozen; zijn bedieningen zitten op hun plaats en bewegen mee met de test. Heeft de zender bedieningen aan de achterkant (TX16S MK3, GX15, GX10, T22, V12, PA01, ST16), dan toont een kleiner **achteraanzicht** ze onder de zender: links en rechts zijn daar verwisseld, zoals wanneer u de zender omdraait.

**De kabels.** Elke instelling van het model heeft een kleur. De kabel van haar belangrijkste bediening is dik; die van de andere bedieningen die ze nodig heeft, van de piepjes en van de leds zijn dunner, elk met een eigen streepjespatroon. Raak een instelling of een bediening aan: alleen de betrokken kabels blijven. **Alle verbindingen** toont ze allemaal.

**De standen.** Onder elke naam zeggen tekens in welke stand de bedieningen moeten staan: `SB↓ + SF↓` voor de schildpadmodus, `S1 < −90 %` voor een draaiknop. **OFF:** voor de standen duidt een bediening aan die uitschakelt in plaats van inschakelt: `OFF: SB− + SF↓` schakelt een airmode uit die de rest van de tijd aan is. Is een instelling gekozen, dan verschijnen deze standen ook op de zender, naast de naam van elke bediening.

**De waarden.** Is een instelling gekozen, dan toont **Wat elke stand geeft** de verzonden waarde in µs, de tekst van de cel van de statustabel en de meldingen, met een knop om ze te beluisteren. Is een bediening gekozen, dan zegt **Rol van elke stand** wat elke stand ervan doet, voor alle instellingen die haar gebruiken. De waarden worden berekend door de mixer van het model, met de grenzen en de richting van de uitgang: geen enkele wordt uit een naam geraden.

**Meldingen dempen.** De schakelaar `MUTE` van de configuratie heeft een eigen kaart. De woorden “behalve SC−” na een melding of een piep zeggen in welke stand die niet te horen is. Een dunne kabel verbindt hem met elke instelling die hij dempt, en **Proberen** biedt hem met de andere bediening aan: het resultaat zegt of de meldingen toegestaan of gedempt zijn.

**Dit kanaal is voor.** De naam van een kanaal kan bij verschillende functies passen: een kanaal met de naam `OSD` kan een OSD-profiel kiezen of de OSD verbergen. Verzendt het drie waarden, dan kiest het een profiel. Verzendt het er maar twee, dan toont de editor de waarden en vraagt hij u wat het doet; **Dit kanaal is voor** verandert het antwoord. Dit antwoord wordt op dit apparaat bewaard, voor dit model.

**Lezen** toont alles en verandert niets. Met **Schrijven** kunt u verbinden en instellen.

### Verbinden

**Voor u begint** geeft u op wat voor toestel het is (drone, vliegtuig, zwever, helikopter, auto, boot) en welke vluchtcontroller (Betaflight, INAV, ArduPilot, Rotorflight of geen): de knop rechts van **Bladen om af te drukken…** verandert dat. De lijst met doelen en de teksten volgen. Deze keuze wordt op dit apparaat bewaard, per model. Het bestand `RADIO/radio.yml` is nodig: het geeft het type van elke schakelaar.

Drie manieren om te verbinden:

- raak een bediening aan, daarna **… verbinden met…**, en kies wat ze moet doen;
- of **Een ander doel…**, en raak daarna een van de omlijnde bedieningen aan, die geschikt zijn; **Uit een lijst kiezen…** geeft dezelfde, pagina voor pagina;
- of sleep de kabel van een bediening naar een instelling.

Een doel dat met **Een ander doel…** is toegevoegd, blijft in de Schrijven-modus in zicht tot de editor wordt gesloten. Het wordt pas in het model geschreven als het verbonden is; anders gaat het terug naar de lijst. De laatste van de lijst, onder **Eigen**, dragen de naam die u ze geeft.

Een bediening die op een instelling wordt losgelaten die er al een heeft, wordt nooit zonder vraag overgenomen: **Beide samen** (beide zijn nodig), of de ene **in plaats van** de andere.

**Knoppen van de pagina's.** Op zijn pagina wordt een knoppengroep verbonden als een schakelaar. Ook een vrije toets kan worden gekozen: de editor maakt de knop, of de knoppengroep voor een keuze met meerdere standen, en verbindt die. Knoppen die nog niets schakelen, hebben een gestreepte omtrek. **Ongedaan maken** neemt de knop en zijn verbinding in één keer terug.

**Trims.** Elke kant van een trim is een momentknop. Een trim die nog de neutrale stand van zijn stick instelt, zegt dat: **Zijn instelling van het midden uitzetten** maakt hem beschikbaar.

### Instellen

Onder de zender zegt een zin wat de verbinding doet. **Deze bediening geeft:** zegt of ze in- of uitschakelt, en keert het om. De editor herkent dat aan de teksten en meldingen van de statustabel, aan de naam van de knop of van de regels (“OFF”, “CUT”…), daarna aan de verzonden waarde. Afhankelijk van de bediening kiest u de stand die werkt, de optie van elke stand, of de manier van drukken (vasthouden, één druk, een seconde vasthouden, lange druk). Kies bij een draaiknop de kant die werkt, **Omhoog gedraaid** of **Omlaag gedraaid**, daarna de grens; de actieve zone wordt getekend.

**Beveiligingen.** Een verbinding kan alleen onder voorwaarden werken: gas laag of neutraal, terwijl een momentknop wordt vastgehouden, toestel gearmd of ontwapend, verbinding actief, een andere schakelaar in een stand, of een telemetriewaarde boven of onder een getal. De voorwaarden die bij elk doel het nuttigst zijn, worden eerst aangeboden.

**Geluiden, trilling en leds.** Voor elke toestand van de instelling: 1, 2 of 3 herhaalde piepjes, een melding van de SD-kaart, een geluid van de zender, een trilling of een kleur van de leds. Ze volgen de instelling: verandert haar bediening, dan veranderen ze mee; wordt de verbinding verwijderd, dan verdwijnen ze.

**Proberen.** Het kader **Proberen** bevat de bedieningen die de instelling nodig heeft. Het toont het resultaat en, als er niets gebeurt, de reden (“Geweigerd: het gas is niet laag”). Bij een gasbegrenzing of een motorstop toont het het werkelijk verzonden gas naast de stand van de stick: stick op 100 %, 80 % verzonden. Het is dezelfde test als in TEST en op de pagina Knoppen.

**In de vluchtcontroller.** Een regel geeft wat nog moet worden ingesteld: de modus en het bereik van Betaflight, INAV of Rotorflight (“ARM on AUX 1, from 1500 to 2100”), of de parameters van ArduPilot (`RC7_OPTION`, `FLTMODE1`…).

**Bediening wisselen** behoudt het kanaal, de opties, de voorwaarden en de geluiden. **Loskoppelen** verwijdert wat de verbinding had geschreven. **Ongedaan maken** gaat wijziging voor wijziging terug. Er wordt niets naar de zender geschreven vóór **Opslaan**.

### Armen

De verbinding **Armen** (of **De motor vrijgeven** bij een toestel zonder vluchtcontroller) volgt vier regels:

- ze armt wanneer de schakelaar wordt bewogen, als op dat moment aan alle voorwaarden is voldaan;
- ze armt nooit vanzelf wanneer het gas naar beneden gaat;
- ze armt niet als de zender wordt aangezet met de schakelaar al in de armstand;
- de schakelaar terugzetten ontwapent altijd, meteen, zonder enige voorwaarde.

Deze regels zijn gecontroleerd met de EdgeTX 2.12.5-firmware. De vluchtcontroller behoudt zijn eigen beveiligingen.

### Instellingen die al in het model staan

Een kanaal dat met de hand is ingesteld, op de zender of in Companion, stelt u hier in zoals de andere: bediening, stand, grens, voorwaarden, verzonden waarde, naam, piepjes, geluiden en leds. **Alleen wat u wijzigt, wordt aangepast**, daar waar het staat; de rest van het model blijft zoals het is. Een logische schakelaar die ook elders wordt gebruikt, wordt niet aangeraakt: de editor maakt er een kopie van.

Een met de hand gemaakte arming probeert de editor uit, en hij wijst op de gevallen waarin die zou armen zonder de verwachte handeling. **Deze punten corrigeren…** schrijft haar volgens de vier regels hierboven, met dezelfde waarden, dezelfde naam, dezelfde piepjes en dezelfde vertragingen, nadat het voor en het na zijn getoond. **Elke stand een naam geven…** doet hetzelfde voor een schakelaar die rechtstreeks naar een kanaal gaat, zoals de vliegmodi.

De knoppen die een globale variabele instellen, bijvoorbeeld een gasbegrenzing, tonen de waarde die elk ervan geeft, ter plekke te wijzigen. Vleugelmixers, curves en vliegfasen blijven in de andere delen van de pagina Model. **Bekijk wat de editor schrijft**, of **Zie de regels van deze instelling**, leidt naar elke instelling.

### De Lua-scripts van het model

Een model kan naast dat van EdgeTX Switcher andere Lua-scripts uitvoeren, door u of iemand anders geschreven: vanuit een speciale functie **Lua script** (`/SCRIPTS/FUNCTIONS/`), of als mixerscript (`/SCRIPTS/MIXES/`). De editor leest hun bestanden in de set of in het project en probeert ze op de achtergrond uit: elke bediening van de zender wordt bewogen, eerst alleen en dan met een andere, en de editor noteert wat het script zegt of doet.

- **Op de kaart van een instelling** geeft een regel de meldingen van elke stand: `annonc: ↑ osd1 · − osd2 · ↓ osd3, except SC−`. In de tabel **Wat elke stand geeft** kunt u ze beluisteren.
- **Bij een bediening** noemt **Rol van elke stand** de scripts die haar gebruiken, wat ze zeggen en welke meldingen ze door deze bediening niet geven.
- **Lua-scripts van het model**, lager, somt de scripts op met hun speciale functie, en wat er mis is: ontbrekend bestand, fout en regelnummer, script dat nooit eindigt, of een script te veel (de zender voert er hoogstens negen uit, mixer- en ledscripts inbegrepen).
- Wat een script doet met een telemetriemeting, de tijd of een berekende waarde wordt niet uitgewerkt: de namen van wat het leest worden gegeven.

Deze scripts horen bij de set: ze worden met het model opgeslagen en gekopieerd, net als de geluiden die ze noemen en de bestanden die ze openen. In het deel **TEST** draaien ze en zijn hun meldingen te horen.

Widgets en gereedschappen (menu **SYS**) sturen niets aan in het model: ze worden hier niet getoond. Een script dat alleen in gecompileerde vorm (`.luac`) wordt geleverd, kan niet worden gelezen.

### De bladen om af te drukken

**Bladen om af te drukken…** zet alle verbindingen op een of meer liggende A4-bladen, zonder de zender: een rij bedieningen, wat ze doen, de verzonden waarden, de piepjes en de geluiden; daarna elke knoppenpagina met de tekst van haar toetsen. Elke verbinding heeft aan beide uiteinden een nummer.

![Een blad in kleur: de bedieningen in het midden, wat ze doen erboven en eronder](../EN/img/editor_wire_print.jpg)

Kies de pagina's en dan **Kleur** of **Grijstinten**. In grijs verschillen de verbindingen door hun tint, dikte, streepjes en een holle lijn. **Afdrukken** opent het afdrukken van het apparaat; **Opslaan als PDF** zet alle bladen in één vector-PDF: scherp op elke grootte, met teksten die u kunt zoeken en kopiëren.

### De flightcontroller instellen

Het deel **Flightcontroller** van de pagina Model geeft de instellingen voor Betaflight, INAV, ArduPilot of Rotorflight: de ontvanger en de volgorde van de kanalen, elke modus met zijn kanaal (CH en AUX) en zijn bereik, de profielen, en tot slot wat alleen in de zender wordt ingesteld. Alles wordt uit het model gelezen.

![Flightcontroller: de modi van Betaflight, hun kanalen en hun bereiken](../EN/img/editor_fc.jpg)

Op elke balk is de gekleurde zone het bereik dat u invoert en de zwarte streep de waarde die de zender stuurt. **Te controleren** wijst op wat problemen zou geven: twee waarden te dicht bij elkaar, een modus die door twee kanalen wordt bediend, een stand die bij geen bekende modus hoort.

Deze pagina is alleen om te lezen: ze wijzigt niets. **Wijzigen** kiest het toestel en de flightcontroller; **Bladen om af te drukken…** zet deze instellingen op A4-bladen.

## De knoppen met de kanalen verbinden

Een knop stuurt een logische schakelaar of een globale variabele aan; om op de drone te werken, moet deze uitgang naar een **kanaal** gaan. De editor toont deze verbindingen en schrijft ze, zonder de omweg via Companion.

**Bij de knop.** In EDIT geeft onder “Wat de knop aanstuurt” de regel **Kanaal** het aangestuurde kanaal en de verzonden waarde (bijvoorbeeld “CH9: 1500 µs”), of “Werkt nergens op in het model” in oranje. **Verbinden…** kiest het kanaal en de waarde van elke toestand; **Wijzigen…** wijzigt of verwijdert ze (**Ontkoppelen**).

**Alles tegelijk.** **Automatisch verbinden…** stelt een vrij kanaal voor bij elke bediening die nog nergens op werkt. U wijzigt een kanaal of kiest “niet koppelen”, en bevestigt daarna. Deze knop wordt aangeboden na het maken van een profiel, in het controlepaneel van de pagina Knoppen en in het deel **Knoppen en kanalen** van het model (in Schrijven).

- De voorgestelde kanalen zijn vrij en worden door de module verzonden, vanaf CH6. **CH5 (AUX1) wordt nooit voorgesteld**: dat is bij ELRS en de meeste vluchtcontrollers het armkanaal.
- Een keuzegroep neemt één kanaal in, met één waarde per knop: −100, 0 en 100 % bij drie knoppen.
- De trim van de stick werkt niet op deze kanalen.
- Een kanaal dat met de hand anders is ingesteld (bijvoorbeeld een gasbegrenzer) wordt beschreven, nooit gewijzigd: **Het kanaal bekijken** leidt ernaartoe.
- De verbinding wacht in de editor; **Opslaan** schrijft haar met de hele set.

Het deel **Knoppen en kanalen** van het model somt elke bediening op, pagina voor pagina, met haar kanalen, haar waarden in µs en haar andere effecten (speciale functies, vliegfasen). De waarden worden berekend met de mixer van de zender, met de sticks beneden, in het midden en boven.

**Bereiken voor de vluchtcontroller.** Onderaan dit deel geeft een tabel voor elk kanaal vanaf AUX1 het bereik dat u voor elke toestand moet invullen op het tabblad Modes van Betaflight of INAV. Ze wijst op twee toestanden die te dicht bij elkaar liggen, en op de grenzen van ELRS: CH5 verzendt 2 standen; CH6 tot CH11 verzenden er 6 in de Hybrid-modus en 64 of meer in de Wide-modus.

![Knoppen en kanalen: elke bediening, haar kanaal en de bereiken](../EN/img/editor_links.jpg)

## De controle op de grond

Het deel **Controle op de grond** van het model is een blad om af te vinken, gemaakt uit het model zelf: sticks en trims, armen (hoe u armt, wat ontwapent, of armen met gas mogelijk is), schakelaars en draaiknoppen, elke knop van EdgeTX Switcher, andere kanalen, signaalverlies. Elke regel geeft de verwachte waarde in µs.

1. Haal de propellers eraf en open de kanaalmonitor van de zender, of het tabblad **Receiver** van Betaflight.
2. Doe wat de regel zegt en vergelijk; vink hem aan als het klopt.
3. **Afdrukken** geeft het blad op papier.

De vinkjes worden voor dit model bewaard, op dit apparaat. **Als een instelling verandert, moeten alleen de betrokken regels opnieuw**: hun vinkje verdwijnt en ze worden oranje. Het controlepaneel herinnert u eraan hoe ver u bent. Zijn sommige wijzigingen nog niet opgeslagen, dan zegt het blad dat: de zender heeft deze instellingen nog niet.

> ⚠️ Het blad helpt om niets te vergeten; het vervangt niet de echte test met de zender en de drone.

![Het blad voor de controle op de grond](../EN/img/editor_ground.jpg)

## Een heel EdgeTX-model lezen

De knop **Model** van de bovenbalk opent de pagina **Model**: alle instellingen van een EdgeTX-model, in gewone woorden, en de instellingen van de zender. Op deze pagina heet dezelfde knop **Knoppen**: die brengt de knoppenconfiguratie terug zoals ze was (Esc ook); het geopende model en zijn wachtende wijzigingen blijven daar.

![Pagina Model: kanaal CH5 en wat het aanstuurt](../EN/img/editor_model.jpg)

**Het getoonde model** is dat van de set: het EdgeTX-model met de naam van de configuratie, in het project. De naam en het bestand staan in de bovenbalk (op een computer) en in het controlepaneel. Het wordt getoond **zoals het opslaan het zal schrijven**: wat EdgeTX Switcher voor uw knoppen toevoegt (logische schakelaars, script, scherm van de widget…) staat er al, met het merk “EdgeTX Switcher”. Het bestand `RADIO/radio.yml` van de set geeft het type van elke schakelaar (2 of 3 standen, moment) en de naam van de draaiknoppen. Om een ander model te openen of dat van de zender te importeren, gebruikt u **Project** van de bovenbalk: het is hetzelfde menu als op de pagina Knoppen.

**De knoppen van de bovenbalk**, ook onderaan de pagina zichtbaar:

- **Schrijven / Lezen**, direct na de naam van het model, een knop met twee kanten; de andere knoppen staan in dezelfde volgorde als op de pagina Knoppen. De geldende modus is tot zijn beginletter verkort: **R** op groen in Lezen, **W** rood knipperend in Schrijven. De andere kant draagt de volledige naam van de modus die een klik kiest. Op een telefoon ziet u alleen de twee beginletters. In **Lezen** kan niets worden gewijzigd; met **Schrijven** kunt u de logische schakelaars, mixers, ingangen, uitgangen, curves, vliegfasen, globale variabelen, speciale functies, schermen, timers, modelinstellingen, modules, sensoren en de instellingen van de zender wijzigen (zie hieronder);
- **Ongedaan maken** en **Opnieuw**: dezelfde als op de pagina Knoppen (zie [Een wijziging ongedaan maken](#een-wijziging-ongedaan-maken));
- **de controle**: een groen vinkje als alles in orde is, anders het aantal te controleren punten. De tip vat samen; een klik opent de details: te controleren punten (elk leidt naar zijn deel), bestand en project, wachtende wijzigingen, **instellingen waar de vlucht van afhangt** (stickmodus, gas, armen, module, failsafe, gaswaarschuwing), gebruikte ruimte en resultaat van de formaatcontrole.

**De delen**, links, zijn op thema gesorteerd, elk met een pictogram; het getoonde deel staat op een oranje achtergrond. Op een telefoon of in een smal venster vormen ze een schuifbare band van pictogrammen, waarin alleen het getoonde deel zijn naam draagt.

| Thema | Deel | Inhoud |
| --- | --- | --- |
| Proberen | TEST | Het model, live berekend zoals de zender dat doet (zie hieronder). |
| | Ground check | Het blad om voor het vliegen af te vinken (zie [hierboven](#de-controle-op-de-grond)). |
| Bedieningen | Verbinden | Een bediening van de zender verbonden met een doel, zonder logische schakelaars te hoeven maken (zie [hierboven](#een-bediening-met-een-doel-verbinden)). |
| | Knoppen en kanalen | Wat elke knop van EdgeTX Switcher verzendt, en de bereiken voor de vluchtcontroller (zie [hierboven](#de-knoppen-met-de-kanalen-verbinden)). |
| | Physical switches | Type en startstand van elke schakelaar; elke draaiknop onder de naam van de zender (S1 en S2 op de TX15), zijn type en wat hem gebruikt; elke trim en zijn instelling in elke vliegfase. |
| | Logische schakelaars | Elk in een zin, met zijn voorwaarden (AND, duur, vertraging, persistent) en de lijst van wat hem gebruikt. |
| Mixen | Inputs | Waar elke ingang vandaan komt. |
| | Channels | Elk kanaal met zijn mixerregels in de volgorde van de zender. Onder elke regel wat hem aanstuurt: logische schakelaars, ingangen, globale variabelen, tot aan de fysieke schakelaars. Voorbeeld: CH5 ARM ← L9 (Sticky) ← L8 (SE↓ AND SF↓) ← L16 (Thr < −95). |
| | Outputs | Grenzen, midden en omkering van elk kanaal. |
| In vlucht | Flight modes | Schakelaar van elke fase en instelling van elke trim (uit, eigen of van een andere fase, waarde). |
| | Variables (GV) | Waarde van elke globale variabele in elke vliegfase. |
| | Functions (SF) | Wat elke speciale functie doet en wat haar activeert. |
| Instellingen | Screens | De hoofdweergaven van het model: indeling, widgets, en wat EdgeTX eromheen toont (bovenbalk, vliegfase, schuiven S1 / S2, trims). |
| | Modelinstellingen | Timers, curves, modules, sensoren en instellingen van het model. |
| | Zenderinstellingen | De instellingen die alle modellen delen, met het thema van het scherm. |
| Bestand | Whole file | De volledige inhoud van het bestand, zoals het geschreven is, met een filter. |
| | File check | Het resultaat van de controles. |

De nummers zijn die van de zender en van Companion: L1 is de eerste logische schakelaar, CH1 het eerste kanaal, GV1 de eerste globale variabele, SF1 de eerste speciale functie, I1 de eerste ingang, FM0 de standaardvliegfase. Een blauwe verwijzing (bijvoorbeeld **L9**) leidt naar het onderdeel.

**Eén wijziging tegelijk.** Een open formulier (een mix, een thema, een timer…) eindigt met **Bevestigen** of **Annuleren**. Tot dan zijn de andere delen gedimd en kan er niets anders worden gedaan: klikt u ergens anders, dan noemt een melding bovenaan de pagina wat er wordt gewijzigd en biedt ze **Bevestigen** en **Annuleren** aan. Moet een waarde worden verbeterd, dan zegt ze dat.

![Een open formulier: de melding die vraagt te bevestigen of te annuleren](../EN/img/editor_model_wait.jpg)

### TEST

Het deel **TEST** berekent het model zoals de zender dat doet, elke 10 ms: beweeg de sticks (met hun schuif of door hun tekening te slepen: het een volgt het ander) en de draaiknoppen S1 en S2 (dubbelklik om te centreren), de schakelaars (SA tot SF volgens hun type, SF is een momentschakelaar) en de trims. U ziet live elk kanaal (in % en µs), het scherm van EdgeTX Switcher, de vliegfase, de ingeschakelde logische schakelaars en de globale variabelen.

**Dezelfde zender als op de pagina Knoppen.** De schakelaars **Footer**, **Audio**, **Gearmd** en **[Radio](#de-echte-zender)** en de luidspreker **[Piepjes](#de-piepjes)** zijn dezelfde als op de pagina Knoppen, en alles wat u op de ene pagina doet, ziet u op de andere, meldingen inbegrepen. Een instelling die aan de ene kant wordt gewijzigd, werkt meteen aan de andere, zonder de test te onderbreken. **Alles in het midden** zet de sticks terug in het midden; **Terugzetten** begint opnieuw zoals wanneer het model wordt aangezet (persistente logische schakelaars in hun bewaarde toestand, knoppen in hun starttoestand), op beide pagina's.

**Momentschakelaars en trims.** SF en de twee knoppen van elke trim (− en +) werken zolang u drukt. Het **hangslot** ernaast houdt ze ingedrukt, om meerdere bedieningen samen te proberen; **Alles loslaten** laat ze allemaal los. Het Footer-menu tonen sluit het hangslot van de schakelaar die het oproept. De trims heten naar hun plaats op de zender (T1 rechts horizontaal, T2 rechts verticaal, T3 links verticaal, T4 links horizontaal) en naar hun stick. Ze zijn op hun plaats getekend: T3 en T2 tussen de twee sticks, T4 en T1 eronder. Hun waarde, of “off”, staat tussen de twee knoppen; een vastgehouden knop herhaalt zoals op de zender, en een trim die in `PAGE_PREV` / `PAGE_NEXT` is gekozen, bladert door de pagina's.

**De knoppen SW1 tot SW6** werken via de pagina's van EdgeTX Switcher, zoals op de zender. Het vak **EdgeTX Switcher** toont de huidige pagina (◀ ▶ om te bladeren) en haar zes knoppen; een druk doet wat het script doet: groepen RADIO of EXCLUSIVE, momentknoppen, omgezette logische Sticky-schakelaars, geschreven globale variabelen (actieve of inactieve waarde), pagina omgeslagen door de tellervariabele, knoppen geblokkeerd zolang de zender gearmd is (vergrendeling). Dit gedrag is gecontroleerd tegen de uit haar broncode gecompileerde firmware (3360 toestanden met de aanroepen van het script). Zonder de configuratie van dit model worden SW1 tot SW6 rechtstreeks bewogen, en het gereedschap zegt dat.

**De Lua-scripts** van het model en van de zender draaien 20 keer per seconde, zoals op de zender: die van de [leds van de sticks](#de-sticks-en-hun-leds), van de speciale functies en van de mixers. Hun meldingen zijn te horen, en wat ze veranderen (logische schakelaars, globale variabelen, mixeruitgangen) werkt in de test. Een ontbrekend of defect script wordt onder de bedieningen genoemd.

![TEST: model gearmd, kanalen, scherm en logische schakelaars live](../EN/img/editor_model_test.jpg)

Deze berekening is die van de EdgeTX 2.12-firmware: ze is toestand voor toestand vergeleken met de uit haar broncode gecompileerde firmware, op testmodellen die elke functie gebruiken (logische schakelaars, vliegfasen met overgangen, globale variabelen, ingangen, curves, mixerregels, vertragingen en vertraagde beweging, uitgangen, functies Override en Adjust GV, timers, piepjes, knoppengroepen, tuimelschijf van een helikopter). Wat een Lua-script van de zender krijgt, is op dezelfde manier vergeleken: elke bron, elke stand, de hele beschrijving van twee modellen, 209 aanroepen en 69 meldingen. Telemetrie en trainer worden niet gesimuleerd (waarde 0, schakelaar uit), behalve wat u in **Gesimuleerde telemetrie** vraagt; het gereedschap zegt het als het model ze gebruikt. Controleer voor het vliegen altijd op de grond, zonder propellers, op de zender zelf.

### De logische schakelaars bewerken

In de **Schrijven**-modus (knop van de bovenbalk) kunt u de logische schakelaars van het model wijzigen, toevoegen of verwijderen. Er wordt niets geschreven tot u het opslaan bevestigt.

![Schrijven-modus: L16 gewijzigd en wachtend, L9 in bewerking](../EN/img/editor_model_edit.jpg)

- **Bewerken** opent de logische schakelaar in gewone woorden: zijn type (waarde vergeleken met een drempel, twee waarden vergeleken, twee voorwaarden gecombineerd, Sticky-houdschakelaar, Edge-puls, Timer-knipperaar, verandering van een waarde), daarna zijn delen in de woorden van de zender (bron, vergelijking, waarde, schakelaar, tijden), “en alleen als”, de vertraging, de duur en, bij een houdschakelaar, Persistent. De resulterende zin verschijnt terwijl u typt. **Bevestigen** is alleen mogelijk als alles volledig is en binnen de bereiken van de zender valt (een drempel gaat van −100 tot 100 %, van −150 tot 150 % bij een kanaal; de aangeboden tijden zijn die welke de zender kan bewaren: 0.1 s tot 2 s, dan 0.5 s tot 60 s, dan 1 s tot 175 s).
- **Verwijderen** verwijdert de logische schakelaar; wordt hij elders gebruikt (kanaal, andere logische schakelaar, speciale functie), dan worden die plaatsen genoemd voordat u bevestigt.
- **+ Een logische schakelaar toevoegen** maakt er een op een vrij nummer.
- Een bevestigde wijziging **wacht**: de logische schakelaar krijgt het merk “gewijzigd”, “new” of “verwijderd”, en elk deel (Channels, TEST…) gebruikt hem al, net als de pagina Knoppen. **Terug naar het origineel** zet een logische schakelaar terug zoals in het bestand; **Alles verwerpen** verwijdert elke wachtende wijziging van het model en van de zender (**Ongedaan maken**, bovenaan, brengt ze terug).
- Logische schakelaars die door EdgeTX Switcher worden aangestuurd (houdschakelaar zonder trigger) hebben het merk **Lua**: ze wijzigen verandert hoe uw knoppen werken. Logische schakelaars met telemetrie wijzigt u voorlopig in Companion of op de zender.

De wijzigingen wachten in de editor, met de herinnering “nog niet opgeslagen”. **Bekijken** toont elke wijziging ervoor en erna, in zinnen, met wat haar gebruikt. **Opslaan** (of Ctrl+S, of het menu **Opslaan · Exporteren**) schrijft ze met de hele set, zoals bij de knoppen; **Een kopie exporteren naar…** schrijft ze met de set naar de zender of een andere kopie. De versies van het model, voor en na elke keer schrijven, blijven op dit apparaat bewaard: menu **Project**, **Geschiedenis**.

Voordat er iets wordt opgeslagen, wordt het gewijzigde bestand gecontroleerd: EdgeTX-formaat van de zender gerespecteerd, bestand identiek teruggelezen, elke gewijzigde logische schakelaar teruggelezen zoals gevraagd, geen andere instelling gewijzigd. Dit schrijven is gecontroleerd met de uit haar broncode gecompileerde EdgeTX 2.12.5-firmware: 2850 wijzigingen (logische schakelaars, mixers, ingangen, uitgangen, curves, vliegfasen, globale variabelen, speciale functies) die elke aangeboden keuze dekken, elk door de firmware gelezen en tot op de byte identiek teruggeschreven. Controleer voor het vliegen op de grond op de zender, zonder propellers.

### De mixers, ingangen, uitgangen en curves bewerken

In de **Schrijven**-modus (modellen van EdgeTX 2.12):

![Een mixerregel van CH1 bewerken](../EN/img/editor_model_mix.jpg)

- **Kanalen**: elke mixerregel heeft **Bewerken**, **Verwijderen**, **↑** en **↓** (volgorde in het kanaal); elk kanaal heeft **+ Een mix toevoegen**, en **+ Een mix toevoegen** bovenaan voegt een regel toe op het kanaal van uw keuze. Het formulier volgt de instellingen van de zender: kanaal, bewerking (optellen, vermenigvuldigen, vervangen), bron (met omkering), gewicht en offset (waarde of globale variabele), curve (differentieel, expo, functie of curve), schakelaar, actieve fasen, trim, vertragingen, vertraagde beweging, waarschuwing en naam;
- **Ingangen**: dezelfde knoppen voor de regels van elke ingang, **+ Nieuwe ingang**; het formulier voegt de naam van de ingang toe, de kant (beide, positief of negatief) en de trim (geen, die van de stick of een andere);
- **Uitgangen**: **Bewerken** bij elk kanaal, of **Een ander kanaal instellen…**: naam, minimum, maximum, subtrim, PPM-midden (µs), symmetrische subtrim, omgekeerd. De grenzen volgen de instelling “Uitgebreide grenzen” van het model (100 % of 150 %);
- **Modelinstellingen**: **Bewerken** bij elke curve, of **+ Nieuwe curve** (om te beginnen een rechte van 5 punten): naam, gelijk verdeelde of vrije punten, aantal punten (2 tot 17), vloeiend, waarde van elk punt en, bij vrije punten, hun plaats. De curve wordt getekend terwijl u typt. Alle curves delen hoogstens 512 punten, zoals op de zender.

Alleen volledige waarden binnen de bereiken van de zender worden aangenomen (anders “Aan te vullen: …”). Een gewijzigd kanaal, ingang, uitgang of curve krijgt het merk “gewijzigd”; **Terug naar het origineel** zet het terug zoals in het bestand. De wijzigingen wachten apart, zoals bij de logische schakelaars: TEST gebruikt ze meteen, en **Bekijken** toont ze ervoor en erna.

De mixers, ingangen, uitgangen en curves van een model van EdgeTX 2.10 of 2.11 blijven alleen-lezen (dat wordt gezegd).

### De vliegfasen en de globale variabelen bewerken

In de **Schrijven**-modus (modellen van EdgeTX 2.12):

- **Vliegmodi**: **Bewerken** bij elke fase, **Verwijderen** (behalve FM0), of **+ Een vliegmodus toevoegen**. Het formulier volgt de instellingen van de zender: naam, schakelaar (FM0, de standaardfase, heeft er geen; zonder schakelaar is een andere fase nooit actief), in- en uitfaden (0 tot 25 s), en voor elke trim: uit, gebruikt als 3-standenschakelaar, eigen trim van de fase (met zijn waarde), of de trim van een andere fase, met of zonder eigen verschuiving. Een fase verwijderen wist ook haar waarden van de globale variabelen;
- **Globale variabelen**: **Bewerken** bij elke variabele, of **Een andere variabele instellen…**: naam (3 tekens), eenheid (geen of %), nauwkeurigheid (1 of 0.1), minimum, maximum, waarde op de zender getoond als ze verandert, en de waarde in elke vliegfase: een eigen waarde tussen het minimum en het maximum, of “= FMn”, de waarde van een andere fase.

Zoals bij de andere delen wacht een wijziging apart, TEST gebruikt haar meteen, en **Bekijken** toont haar ervoor en erna.

### De speciale functies bewerken

In de **Schrijven**-modus (modellen van EdgeTX 2.12) biedt het deel **Functies (SF)** bij elke functie **Bewerken** en **Verwijderen**, en **+ Een speciale functie toevoegen** (op het eerste vrije nummer). Het formulier volgt de instellingen van de zender:

- de **trigger** (schakelaar, logische schakelaar, vliegfase, ON, One; met omkering). De zender bewaart geen functie zonder trigger, dus die is verplicht;
- de **functie**: alle functies die de zender in een model biedt (Override, Trainer, Instant trim, Reset, Set timer, Adjust GV, Volume, Set failsafe, Play sound, Play track, Play value, Lua script, BG music, Vario, Haptic, SD logs, Backlight, Screenshot, Racing mode, No touch, Set main screen, Audio amp off, RGB leds, Push CS), met een zin die zegt wat ze doet;
- haar **parameters**, met de bereiken van de zender: kanaal en waarde, timer en duur, globale variabele met haar wijze (vaste waarde, waarde van een bron, ruwe waarde, andere variabele, verhogen / verlagen), bron, geluid, bestand of script (1 tot 8 tekens), module, functieschakelaar en duur, scherm, interval;
- de **herhaling** bij functies die er een hebben (eenmaal, eenmaal behalve bij het opstarten, elke 1 tot 60 s; bij een script voortdurend of eenmaal);
- **Enabled**: zonder vinkje blijft de functie in het model zonder te werken.

De functies die EdgeTX Switcher zelf beheert (zijn paginascript en de aanraakvergrendeling) worden hier niet gewijzigd: u stelt ze in op de pagina Knoppen. Een gewijzigde functie Adjust GV of Override werkt meteen in TEST. Het schrijven van speciale functies is gecontroleerd tegen de uit haar broncode gecompileerde EdgeTX 2.12.5-firmware: 400 wijzigingen, elk type en elke parameter op zijn grenzen, door de firmware gelezen en identiek teruggeschreven.

### Schakelaars en draaiknoppen: opstarten en namen

In **Schrijven** kunt u in het deel **Fysieke schakelaars** voor elke schakelaar die geen momentschakelaar is, de **bij het opstarten verwachte stand** kiezen: de zender waarschuwt als de schakelaar bij het aanzetten niet daar staat. U kunt er ook elke schakelaar en draaiknop een **naam** van 3 tekens geven; de zender toont die overal, voor alle modellen. Het type van een schakelaar (2 of 3 standen, moment) wordt op de zender ingesteld, omdat het van het gemonteerde onderdeel afhangt.

### Schermen: de ruimte van de EdgeTX Switcher-widget

Het widget EdgeTX Switcher heeft het hele scherm nodig: de indeling **Full screen** (`1 x 1`) met alleen de bovenbalk, of **App mode** (aanraakmodus). Toont zijn scherm de vliegmodus, de schuiven S1 / S2 of de trims, dan is de zone kleiner en toont de zender "Dit scherm moet worden ingesteld".

- Bij elke keer opslaan en bij elke kopie herstelt de editor dit scherm: App mode als de aanraakmodus is ingesteld (`TOUCH = ON`), anders Full screen met alleen de bovenbalk; een scherm dat al in App mode staat, blijft zo. Heeft het model geen scherm voor de knoppen, dan wordt het toegevoegd (zie [EdgeTX Switcher op de zender installeren](#edgetx-switcher-op-de-zender-installeren)). De firmware schrijft dit resultaat identiek terug.
- In het deel **Schermen** toont elk scherm zijn instellingen. Het scherm van de widget verschijnt daar zoals het opslaan het zal schrijven; in de **Schrijven**-modus veranderen **De aanraakmodus inschakelen (App mode)** en **De aanraakmodus verlaten (1 x 1)** zowel het scherm van het model als de instelling `TOUCH` van de knoppen. Bij de andere schermen vinkt u de bovenbalk, vliegfase, schuiven S1 / S2, trims en spiegeling aan of uit: ze worden per scherm ingesteld, zoals in Companion.

### De timers, de modelinstellingen, de modules en de sensoren bewerken

Het deel **Modelinstellingen** toont in de **Schrijven**-modus op elke kaart een knop **Bewerken**:

| Kaart | Wat wordt ingesteld |
| --- | --- |
| **Modelafbeelding** | een afbeelding uit `/IMAGES`, of een foto van het apparaat, bijgesneden tot 192 × 114 punten en met de set bewaard. De zender toont die in de modellenlijst. |
| **Timers 1–3** | modus (loopt, gas boven stationair, evenredig met het gas, start bij de eerste activering…), schakelaar, duur (`m:ss`; `0:00` = stopwatch), getoonde richting, piep elke minuut, aftellen (stil, piepjes, stem, met trilling) en het begin ervan (5 tot 30 s), bewaren, naam. **Verwijderen** stopt een timer. |
| **Modelinstellingen** | uitgebreide grenzen en trims, trimweergave en -stap, gastrim alleen bij stationair, gas omgekeerd, gaswaarschuwing (en de stand ervan), telemetriewaarschuwing, draaiknopwaarschuwing, trillingsfilter. |
| **Trainer (model)** | modus (leraar, leerling, trainerbus, Bluetooth, externe module…), eerste kanaal, aantal kanalen. |
| **Waarschuwingen bij zwak signaal** | niveaus voor laag en kritiek signaal (het kritieke moet lager zijn). |
| **Interne module / Externe module** | eerste kanaal, aantal kanalen (nooit voorbij CH32), armen via kanaal 5 (CH5) of via een schakelaar bij een CRSF- / ELRS-module. **Failsafe**: alleen aangeboden bij modules waarvan de zender de failsafe verzendt (FrSky, FlySky, multiprotocolmodule), met één regel per kanaal voor gekozen standen. **Bij ELRS of Crossfire wordt de failsafe niet in de zender ingesteld**: dat gebeurt in de ontvanger en in de vluchtcontroller (Betaflight). Het type module wordt op de zender gekozen. |
| **Telemetriesensoren** | naam (4 tekens), decimalen, vastgelegd in de logs, waarde bewaard bij het uitzetten, filter, automatische offset, alleen positieve waarden. **Verwijderen** verwijdert een sensor die niet meer bestaat; de zender vindt hem bij de volgende zoekactie terug als hij nog bestaat. |

Alleen waarden die de zender kan bewaren, worden aangenomen; een onmogelijke waarde wordt genoemd en **Bevestigen** blijft grijs. Net als de andere wijzigingen wachten ze in de editor, TEST gebruikt ze, **Bekijken** toont ze ervoor en erna (alleen de waarden die veranderen), en **Opslaan** schrijft ze met de set. In het bestand veranderen alleen de regels van de gewijzigde waarden.

> ⚠️ Doe na een wijziging van het armen of de failsafe een controle op de grond, zonder propellers.

### De instellingen van de zender

Het deel **Zenderinstellingen** toont de instellingen van de zender zelf (`RADIO/radio.yml`), gedeeld door alle modellen, en de zender (type, EdgeTX-versie, stickmodus, thema, gekozen model). In de **Schrijven**-modus:

- **Schermthema**: de kleuren en de achtergrondafbeelding van de zender. Kies een thema van het project (map `THEMES`), of **Een thema van een foto maken…**: een bestand van het apparaat of een afbeelding van het project, om te plaatsen en te vergroten op de grootte van het scherm, met een naam en de kleuren van een bestaand thema. Het nieuwe thema wordt met de set geschreven;
- **Algemene zenderinstellingen**: geluid (piepjes, hoofdvolume, volumes van de piepjes, de meldingen, de variometer en de muziek, lengte van de piepjes), trilling (modus, sterkte, duur), opstarten en taal (geen melding bij het opstarten, geen trilling bij aan- en uitzetten, taal van de meldingen), scherm (verlichting, scherm uit na enkele seconden), waarschuwingen en accu (accuniveau, inactiviteitswaarschuwing, “geluid uit”, signaal- en trainerwaarschuwing bij het uitzetten, klokbatterij), overig (tijdzone, imperiale eenheden, eigenaars-ID);
- **Trainer (zender)**: voor elke stick van de leraar het kanaal van de leerling dat hem aanstuurt, de werking (uit, telt op, vervangt) en het gewicht.

![Het thema van het scherm kiezen of maken](../EN/img/editor_theme.jpg)

De stickmodus en de kalibratie worden op de zender ingesteld. De kalibratie van een zender wordt nooit vervangen. De gewijzigde instellingen worden met de set geschreven, in `RADIO/radio.yml`, met opnieuw berekende controlesom: de zender neemt het bestand bij het starten aan.

**Gecontroleerd met de firmware.** 2300 wijzigingen van deze instellingen, startstanden, namen en afbeelding inbegrepen (timers, modelinstellingen, trainer, waarschuwingen, modules, failsafe, sensoren, instellingen en trainer van de zender, elke waarde op haar grenzen), zijn gelezen en teruggeschreven door EdgeTX 2.12.5, gecompileerd uit zijn broncode: de bestanden zijn tot op de byte identiek.

**Controles:**

- het bestand wordt instelling voor instelling vergeleken met het EdgeTX-formaat van de zender (versies 2.10, 2.11 en 2.12, elke zender); het resultaat staat in het paneel van de controleknop;
- het bestand wordt gelezen en daarna met de regels van de zender teruggeschreven: het resultaat moet tot op de byte identiek zijn;
- de controlesom van `RADIO/radio.yml` wordt opnieuw berekend;
- nuttige opmerkingen worden getoond: logische schakelaar gebruikt maar niet aanwezig, logische schakelaar die er een gebruikt die na hem wordt berekend (het effect komt een cyclus later, enkele milliseconden).

Bij een andere EdgeTX-versie wordt de inhoud zonder formaatcontrole getoond, en dat wordt gezegd.

## Kant-en-klare profielen

De profielen worden aangeboden in **Nieuw project**, in **Nieuw model** en wanneer een model nog geen configuratie heeft. Het zijn er 15: Betaflight-quad, tinywhoop, cinewhoop, GPS-langeafstand, INAV-vliegtuig en vliegende vleugel, ArduPilot-drone (6 vliegmodi), klassiek RC-vliegtuig, zweefvliegtuig, helikopter, auto, boot, crawler, cameradrone en een leeg profiel.

![De profielen](../EN/img/editor_profiles.jpg)

Er volgt één vraag: het arm-kanaal voor de vergrendeling, en de richting ervan. Vervolgens worden de pagina's en knoppen gemaakt:

- elke **keuzegroep** (bijvoorbeeld ANGLE, HORIZON, ACRO) stuurt een **globale variabele** aan, met één waarde per knop;
- elke **losse knop** (bijvoorbeeld BEEPER) stuurt een **logische schakelaar** aan;
- de nummers vermijden die welke het model van de kaart al gebruikt.

Een overzicht somt de aan te sluiten uitgangen op. Staat het EdgeTX-model in het project, dan stuurt **Automatisch verbinden…** ze naar de vrije kanalen (zie [De knoppen met de kanalen verbinden](#de-knoppen-met-de-kanalen-verbinden)). Anders in EdgeTX: een mix met bron MAX en gewicht GVn voor een globale variabele, een door Ln geschakelde MAX-mix voor een logische schakelaar. Stel daarna de bereiken in Betaflight, INAV of ArduPilot in.

> Tot versie 0.12.0 raadde deze pagina een mix aan met *bron* GVn op 100 %. Die instelling verzendt maar ongeveer 10 % van de waarde: hebt u ze gebruikt, vervang ze dan door een mix met bron MAX en gewicht GVn.

Geen enkel profiel zet het armen of de motorstop op een schermknop: die blijven op fysieke schakelaars.

## Geschiedenissen

Het menu **Project** heeft een keuze **Geschiedenis**, met drie manieren om terug te gaan:

| | |
| --- | --- |
| **EdgeTX Switcher-configuratie** | Een gedateerde versie van de configuratie bij elke opening, elke keer opslaan en elke keer bijwerken vanuit de zender. |
| **EdgeTX-model** | Het model voor en na elke keer schrijven. **Terughalen** zet het weer in de editor (er wordt niets geschreven vóór **Opslaan**); **Downloaden** haalt het op als bestand. |
| **Automatische kopieën** | De bestanden die door de laatste 5 keren schrijven in het project zijn vervangen, model en instellingen van de zender inbegrepen. Kies een datum: de lijst met bestanden wordt getoond, daarna schrijft **Deze bestanden terugzetten** ze terug. De huidige kalibratie van de zender blijft behouden. |

Voor de configuratie:

![De geschiedenis van een bestand](../EN/img/editor_history.jpg)

- Er worden tot **100 versies** per bestand bewaard, en geen enkele wordt binnen een jaar gewist.
- **Laden** opent een versie opnieuw; **Downloaden** haalt haar op als bestand.
- Niet-opgeslagen werk wordt als concept bewaard, model en instellingen van de zender inbegrepen, zelfs als de telefoon de app sluit: het wordt bij de volgende keer openen aangeboden.

De geschiedenis staat op het apparaat, in de gebruikte browser of app.

### Van apparaat wisselen

Elk apparaat, en elke manier om de editor te openen, heeft zijn eigen instellingen en geschiedenis. Om ze te verplaatsen:

1. op het oude apparaat: **Project > Geschiedenis > EdgeTX Switcher-configuratie > Geschiedenis exporteren**, en **Instellingen van het programma > Exporteren**;
2. op het nieuwe: importeer deze twee bestanden.

Uw projecten neemt u mee met een **Volledige reservekopie (.tar.gz)**: op het nieuwe apparaat is dat het beginpunt van een nieuw project.

## Het logboek

Het tandwiel ⚙️, helemaal rechts in de bovenbalk, opent een paneel over de hele pagina; het wordt dan een kruis, dat het weer sluit. Bovenaan: de **taal** van de editor, het boek 📖 (de handleidingen online, in die taal) en de sleutel 🔧 (de instellingen van het programma). Linksonder: de versie van de editor.

In het midden het **logboek**: elke melding van de editor, elke vraag met het gekozen antwoord, en de geopende bestanden, met datum en alleen-lezen, de nieuwste onderaan. Fouten zijn gekleurd. De laatste 1.000 regels worden op het apparaat bewaard; **Kopiëren** zet ze op het klembord, **Logboek wissen** wist ze na bevestiging.

![Het logboek](../EN/img/editor_journal.jpg)

## Afsluiten

Het **✕** van de bovenbalk, op de pagina Knoppen en op de pagina Model, sluit de geopende set en gaat terug naar het welkomstscherm.

Op een computer sluit het kleine uitgangspictogram, uiterst rechts in de bovenbalk, de editor. Op een telefoon of tablet staat het er niet: Android en iOS houden de app in het geheugen, en hun eigen sluitgebaar werkt beter.

De editor vraagt het altijd voordat hij een set sluit of stopt, ook als alles is opgeslagen. De Terug-toets van een telefoon en het kruis van het venster vragen het ook. Is er iets niet opgeslagen, dan is de vraag **Wijzigingen verwerpen?**: **Blijven** (de voorgestelde keuze) houdt u op de pagina om op te slaan; **Afsluiten zonder opslaan** sluit de editor, en deze wijzigingen gaan verloren. Laat de browser niet toe dat de pagina zichzelf sluit (een gewoon tabblad), dan zegt een melding dat: sluit het tabblad. Sluit u het venster met zijn eigen kruis, dan is de vraag die van de browser; de tekst daarvan kan niet worden gewijzigd.

## Instellingen van het gereedschap

Het tandwiel ⚙️, helemaal rechts in de bovenbalk, en daarna de sleutel 🔧 openen de instellingen van de editor. Ze veranderen niets in het zenderbestand. De hulp bij elk deel zit achter het **?** naast de titel. Onderaan staan de versie van de editor en de versie van EdgeTX Switcher die hij installeert; dezelfde tekst verschijnt als u de naam van het gereedschap linksboven aanwijst, en in het logboek. Daaronder: het adres van de officiële pagina en **Een probleem melden** (zie [Een probleem melden](#een-probleem-melden)).

De instellingen zijn per thema ingeklapt. Tik op een regel om hem te openen; wat gekozen is, staat aan het eind. Het kruis rechtsboven sluit het instellingenvenster, zoals elk ander venster.

- **Weergave**: taal, getoonde instellingen, grote tekst, hulp, achtergrond van het voorbeeld;
- **Zender en schermformaten**: de zender van het voorbeeld, de vorm van zijn toetsen, het voorbeeld op alle schermformaten;
- **Gesproken meldingen**;
- **Project en bestanden**: projectmap, tekst van het bestand, kopie van deze instellingen;
- **Hulp en documentatie**: handleidingen, rondleiding, sneltoetsen, logboek, een probleem melden;
- **Versie van het programma**.

| Instelling | Rol |
| --- | --- |
| 🌐 **Taal van het programma** | Taal van de editor: 14 talen, dezelfde als die van het zenderscript en van de handleidingen (ook in de lijst rechtsboven). Bij de eerste start is het die van het apparaat. Arabisch wordt van rechts naar links geschreven. De taal van de meldingen van de zender wordt in de algemene instellingen van het bestand gekozen. |
| 🧩 **Getoonde instellingen** | **Volledig**: alle instellingen. **Vereenvoudigd**: zie [hieronder](#vereenvoudigde-weergave). |
| 👓 **Grote tekst**, **Hulp altijd zichtbaar** | Twee schakelaars, voor de hele editor. De rondleiding en de lijst met sneltoetsen staan in **Hulp en documentatie**. |
| 🔘 **Vorm van de toetsen onder het scherm** | Elke vorm wordt door haar tekening getoond: rond, vierkant, rechthoeken, staande rechthoeken, pijlen of vorken. De optie **Ruimte in het midden** laat bij elke vorm een kleine ruimte tussen de twee helften van de rij (3 en 3 knoppen, of 2 en 2 op een zender met 4 knoppen). Het voorbeeld toont het resultaat. Een zender kiezen stelt de vorm en de ruimte in zoals op zijn knoppen, als die bekend zijn; u kunt ze daarna wijzigen. |
| 💾 **Projectmap** | Waar het geopende project staat, en **Wijzigen** om een ander te openen. Hij dient ook voor de meldingen en de achtergronden. |
| 🔊 **Gesproken meldingen** | Zet de meldingen in TEST aan en regelt hun volume. |
| 🖼️ **Achtergrond van het voorbeeld** | In het begin de achtergrond van het thema dat in de zender is gekozen (`RADIO/radio.yml`), gelezen in de map `THEMES` van het project; staat dat thema er niet, dan de afbeelding van EdgeTX, zoals op de zender. Een regel zegt welke wordt getoond. U kunt een andere afbeelding kiezen, of geen, om de leesbaarheid van de teksten te beoordelen. De afbeeldingen van de SD-kaart worden gelezen nadat de instellingen zijn geopend, en daarna bewaard: op een telefoon kan het vullen van de lijst de eerste keer enkele seconden duren. |
| 📐 **Zender en schermformaten** | De zender van het voorbeeld: 20 zenders, één per regel, op merk gesorteerd. Bij het openen van een project wordt hij aan zijn instellingen herkend (`radio.yml`); een TX15 en een TX15 MAX zijn daar gelijk, uw keuze blijft behouden. U kunt een andere zender kiezen dan die van de geopende bestanden, om te zien hoe de pagina er daarop uitziet: hij wordt meteen getekend, ook op de pagina Model, blijft de volgende keer gekozen, en een regel wijst de weg terug. Schakelaars die de geopende bestanden niet hebben, worden in grijs getekend en benoemd. **Bekijk het voorbeeld op alle schermformaten** toont de pagina op de vier schermgroottes van EdgeTX (pas getekend als u het opent). |
| 📤 **Reservekopie van deze instellingen** | Exporteert of importeert de instellingen van het gereedschap, voor een ander apparaat. |
| 🔄 **Versie van het programma** | **Zoeken naar een update**: alleen als u op deze knop drukt, vraagt de editor zijn officiële pagina naar het nummer van de nieuwste versie; er wordt niets anders verzonden. Bestaat er een nieuwere versie, dan installeert **Nu bijwerken** die en start de editor opnieuw (uw lopende werk blijft behouden). Een offlinekopie (zip) verwijst naar de downloadpagina. |

### Vereenvoudigde weergave

De weergave **Vereenvoudigd** toont de gangbare instellingen en vouwt de andere in. U kiest haar in de instellingen van het gereedschap, en ze blijft op dit apparaat gekozen.

- **Pagina Knoppen**: in elk kader staan de minder gangbare instellingen onder één regel, **Geavanceerde opties**. De regel noemt de instellingen die uw bestand gebruikt; een klik opent ze.
- **Pagina Model**: er worden tien delen getoond. **Meer delen** opent de andere (logische schakelaars, ingangen, mixers, uitgangen, vliegfasen, variabelen, speciale functies, hele bestand). Een deel met een wachtende wijziging blijft zichtbaar.

Er wordt niets verwijderd of gewijzigd in uw bestanden, en een te controleren punt in een ingevouwen instelling opent die.

## Sneltoetsen

| Toets | Actie |
| --- | --- |
| Ctrl+S | Opslaan |
| Ctrl+Shift+S | Een kopie exporteren naar… |
| Ctrl+O | Menu Project |
| Ctrl+Z / Ctrl+Y | Ongedaan maken / opnieuw (pagina's Knoppen en Model) |
| Ctrl+, | Instellingen van het gereedschap |
| E / T | EDIT- / TEST-modus |
| PageUp / PageDown | Vorige / volgende pagina |
| 1 … 6 | EDIT: SW1 tot SW6 kiezen; TEST: drukken |
| ← → | TEST: vorige / volgende pagina; bij een gekozen bereik: vorige / volgende waarde |
| F | TEST: het Footer-menu tonen |
| V | De controle openen |
| H | Geschiedenis |
| Enter | De lopende groepering bevestigen |
| Esc | Sluiten, selectie opheffen, de lopende groepering annuleren |
| ? | Lijst met sneltoetsen |

Op een Mac is Ctrl de toets ⌘.

## Bijwerken, verwijderen

**De app bijwerken.** Vanaf de editorpagina geïnstalleerd, werkt ze zichzelf bij als ze met internet wordt geopend. Voor elke keer schrijven (Opslaan, Exporteren, Volledige reservekopie) controleert ze ook of ze de nieuwste versie is, en biedt ze zo nodig de update aan, zonder dat uw werk verloren gaat. Om meteen te controleren, gebruikt u **Zoeken naar een update** in de instellingen van het gereedschap. Nieuwe versies staan op de [downloadpagina](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest). Vanuit het zipbestand geïnstalleerd: vervang `index.html` in de map van de app door de nieuwe versie, start het startprogramma één keer en open daarna de app. Uw instellingen en geschiedenis blijven behouden.

**Verwijderen.** Open in de app het menu ⋮ en daarna **Uninstall** (op een telefoon: lange druk op het pictogram, daarna **Uninstall** of **Verwijderen**). Hebt u het zipbestand gebruikt, verwijder dan ook de map ervan. Uw modelbestanden op de zender worden niet aangeraakt.

## Veelgestelde vragen

**Is een internetverbinding nodig?** Niet om te werken: de editor werkt volledig op uw apparaat, en het script EdgeTX Switcher dat hij installeert, zit er al in. Voor het schrijven leest hij op internet alleen het nummer van zijn nieuwste versie, om zich zo nodig bij te werken; er wordt niets verzonden. Zonder verbinding schrijft hij toch en zegt hij dat. De pagina Meldingen downloadt ook haar spraakmodule, één keer en op uw verzoek; uw meldingen worden niet verstuurd.


**Mijn bestand verschijnt niet op de zender.** Controleer of het in `/SCRIPTS/SWPAGE/` staat en precies de naam van het model heeft, en start de zender opnieuw.

**“Opslaan” is grijs.** Er is geen project geopend: maak er een, of open er een.

**Het model van de zender is niet dat van de editor.** Gebruik **Project > Bijwerken vanuit de zender**: de set van de zender wordt meteen in het project geschreven, dat dan gelijk is aan de zender.

**De kopie naar de zender toont een verschil bij `radio.yml`.** De editor toont elke afwijkende instelling. Heeft de zender nieuwere instellingen (achtergrond, opstartmelding…), kies dan **Keep the settings of the destination**, of importeer eerst van de zender. Verschilt alleen de schrijfwijze van het bestand, dan wordt dat gezegd en wordt er niets geschreven.

**Mijn map wordt niet herkend.** Kies de hoofdmap van de kaart, die met `MODELS` en `SCRIPTS`. Bij de zender die via USB is aangesloten, is dat het station zelf. Een project heeft een herkende zenderstructuur nodig; voor een kopie kan toch een andere map worden gebruikt.

**Waar staan de oude versies die op de zender zijn vervangen?** In `/SCRIPTS/SWPAGE/BACKUP/` op de kaart, als `.zip`-archieven (de laatste 5). Om ze terug te zetten: **Project > Geschiedenis > Automatische kopieën**.

**De editor zegt dat een schrijfactie niet is voltooid.** De zender werd losgekoppeld of de app gesloten tijdens het schrijven. Kies **Terugzetten zoals voorheen** en sla daarna opnieuw op.

**Mijn trims zijn om te vliegen: kan de editor ze uitschakelen?** Nee, behalve die welke uw bestand noemt om te bladeren of het Footer-menu te tonen, en de bevestiging zegt dat. Tot versie 0.12.0 schakelde een bestand zonder regel `PAGE_PREV` / `PAGE_NEXT` bij het opslaan ook de rolroertrim uit. Om die terug te zetten: deel **Vliegmodi** van het model, in Schrijven, **Bewerken** bij de fase, en kies “own” voor deze trim.

**De geschiedenis is weg.** Ze hoort bij elke browser en bij elke manier om de editor te openen. Open de editor zoals gewoonlijk, of importeer een geëxporteerde geschiedenis.

**Kan ik het bestand nog met de hand wijzigen?** Ja. De editor behoudt uw opmerkingen en herschrijft alleen de gewijzigde regels. De [gebruikershandleiding](MANUAL.md) beschrijft elke regel van het bestand.

## Een probleem melden

Problemen, vragen en ideeën schrijft u op de projectpagina op GitHub: [github.com/edgetx-switcher/edgetx-switcher.github.io/issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues). Een gratis GitHub-account is nodig. Schrijf in het **Engels of Frans**.

1. Open in de editor het tandwiel ⚙️ > 🔧 en daarna **Een probleem melden**.
2. Druk op **Informatie kopiëren**: de versienummers, de browser en het logboek worden gekopieerd. Ze bevatten de namen van uw bestanden en modellen, verder niets.
3. Druk op **GitHub openen**, kies het soort melding, beschrijf wat u deed, wat u verwachtte en wat er gebeurde, en plak daarna de gegevens.

De editor zelf verzendt nooit iets: u kiest wat u publiceert. Meldingen zijn openbaar, dus laat alles wat persoonlijk is weg. Uw instellingenbestand (`/SCRIPTS/SWPAGE/<model>.txt`) of een foto van het scherm toevoegen helpt vaak.

## Versiegeschiedenis

De geschiedenis wordt in het Engels bijgehouden: [Version history](../EN/EDITOR.md#version-history).
