# EdgeTX Switcher — Gebruikershandleiding

Versie 0.7.5

> Deze handleiding is met hulp van AI vertaald en niet door een moedertaalspreker nagelezen. Bij twijfel gelden de handleidingen in het [Engels](../EN/MANUAL.md) en het [Frans](../FR/MANUAL.md). De namen van de EdgeTX-menu’s blijven in het Engels; in het hoofdstuk over de installatie staan ze in de taal van de zender, met het Engels tussen haakjes.

![De zes knoppen van de zender en hun pagina op het scherm](../img/radio.png)

**EdgeTX Switcher geeft de zes verlichte knoppen SW1 tot SW6 van uw zender meerdere levens.** Elke pagina van het scherm geeft ze een nieuwe reeks functies: vliegmodi, gasbegrenzer, leds van de drone, piepjes… De leds van de knoppen nemen de kleuren van de getoonde pagina aan, en een tabel onderaan het scherm toont in één oogopslag de toestand van het model.

**Inhoud**

1. [In het kort](#in-het-kort)
2. [Installeren op de zender](#installeren-op-de-zender)
3. [Het scherm](#het-scherm)
4. [De knoppen](#de-knoppen)
5. [Bladeren](#bladeren)
6. [Het Footer-menu](#het-footer-menu)
7. [Vergrendeling tijdens de vlucht](#vergrendeling-tijdens-de-vlucht)
8. [Bevestiging via telemetrie](#bevestiging-via-telemetrie)
9. [Aanraakmodus](#aanraakmodus)
10. [Zenders met een 6-standenschakelaar](#zenders-met-een-6-standenschakelaar)
11. [Instellen](#instellen)
12. [Naslag van het instellingenbestand](#naslag-van-het-instellingenbestand)
13. [Meldingen en problemen oplossen](#meldingen-en-problemen-oplossen)
14. [Veiligheid](#veiligheid)
15. [Geschikte zenders](#geschikte-zenders)
16. [Begrippenlijst](#begrippenlijst)
17. [Een probleem melden](#een-probleem-melden)
18. [Versiegeschiedenis](#versiegeschiedenis)
19. [Bijlage: met de hand installeren](#bijlage-met-de-hand-installeren)

## In het kort

| | |
| --- | --- |
| 📄 **Tot 15 pagina's** | Elke pagina geeft de zes knoppen SW1 tot SW6 een nieuwe rol. |
| 💡 **Leds die spreken** | Elke knop brandt per pagina in de kleur van zijn functie. |
| 🔊 **Gesproken meldingen** | De zender zegt de gekozen instelling en het paginanummer. |
| 📊 **Een statustabel** | Onderaan het scherm staat de toestand van belangrijke kanalen in gewone woorden: gearmd, vliegmodus, videovermogen… |
| ⬅️➡️ **Het Footer-menu** | Een extra rij knoppen, altijd dezelfde, die verschijnt zolang u een schakelaar vasthoudt. Ze bladert onder meer door de pagina's. |
| 🔒 **Vergrendeling tijdens de vlucht** | Zodra de drone gearmd is, kunnen de knoppen en het aanraakscherm worden vergrendeld. |
| 👆 **Aanraakmodus** | Naar keuze kunt u de knoppen ook op het scherm aanraken; de bovenbalk en de trims worden opnieuw getekend. |
| 🎛️ **De 6-standenschakelaar** | Op de TX16S MK II, T16 en T18 vervangen zijn zes standen SW1 tot SW6. |
| ✏️ **Een visuele editor** | Alles stelt u in op een computer of telefoon, terwijl u het scherm van de zender ziet. De editor kan ook het script installeren en het EdgeTX-model op de SD-kaart aanvullen. |

EdgeTX Switcher is vrij en open source. Het werkt op zenders met kleurenscherm met EdgeTX 2.12 of nieuwer die de functieknoppen SW1 tot SW6 of een 6-standenschakelaar hebben. Het is ontworpen op de RadioMaster TX15 en TX15 MAX.

> **Wat het niet doet.** EdgeTX Switcher bestuurt de drone niet rechtstreeks: het bedient logische schakelaars en globale variabelen van uw model. Het model gebruikt die vervolgens in zijn mixen, vliegfasen of speciale functies.

## Installeren op de zender

De editor doet de hele installatie zelf: op de zender hoeft u niets in te stellen. De installatie gebeurt één keer per model.

> ⚠️ **Voordat u begint**: maak een reservekopie van uw model, haal bij elke test de propellers eraf en controleer of de zender EdgeTX 2.12 of nieuwer heeft.

1. Open **https://edgetx-switcher.github.io/** in Chrome of Edge, op een computer of een Android-telefoon, en [installeer de editor](EDITOR.md#de-editor-installeren).
2. Sluit de zender aan via USB (modus **USB Storage (SD)**), raak **Nieuw project** aan en kies de zender: de editor kopieert de bestanden ervan naar uw apparaat.
3. Open uw project in EdgeTX Switcher Config, bereid uw knoppen voor en kies dan **Opslaan · Exporteren > Opslaan**.
4. Kies de eerste keer waar EdgeTX Switcher **op de zender** komt (zie de afbeelding) en bevestig.
5. Sluit de zender aan via USB (modus **USB Storage (SD)**), dan **Opslaan · Exporteren > Een kopie exporteren naar…**, en kies de zender. De editor leest eerst de instellingen ervan: als iets de installatie verhindert, zegt hij wat er moet veranderen en schrijft hij niets.
6. Aan het einde van de kopie zegt de editor op welk scherm van de zender uw knoppen staan. Werp de zender uit, koppel hem los, veeg naar dat scherm en ga verder met [Controleren](#-controleren).

De editor kopieert de bestanden, stelt de knoppen SW1 tot SW6 en de logische schakelaars in, start de motor, voegt het scherm van de knoppen en de indicatoren toe, en geeft de gebruikte trims vrij.

![Het deel "Op de zender" van het venster: het scherm van de knoppen en de bovenbalk](img/install_editor.png)

- **Scherm van de knoppen**: raak het gewenste nummer aan. Het komt na uw schermen, tenzij u een ander nummer kiest. Uw schermen houden hun inhoud; de volgende schuiven één nummer op.
- **Bovenbalk**: de pagina-indicator en de indicator AUDIO ON / OFF nemen elk één plaats in. Is er te weinig plaats, dan zegt het venster hoeveel plaatsen nodig zijn en hoeveel er vrij zijn: raak in de balk een onderdeel aan om het te verwijderen, of vink een indicator uit.

Wilt u de editor niet gebruiken? Zie [Bijlage: met de hand installeren](#bijlage-met-de-hand-installeren).

### ✅ Controleren

1. Start de zender opnieuw: de tabel verschijnt en de bovenbalk toont "1/5" bij het meegeleverde voorbeeld.
2. Houd SF vast en druk op SW6: de pagina wisselt, met haar teksten en leds.
3. Druk op elke knop: zijn vak en led veranderen, en de uitgangen volgen.
4. Zet de zender uit en weer aan: de knoppen nemen hun toestand weer aan.

### Als er een melding verschijnt in plaats van de knoppen

Er is niets stuk: de melding zegt wat er nog moet gebeuren. Ze verschijnt als bij een installatie met de hand een stap ontbreekt, als daarna op de zender een instelling is gewijzigd, of als de kopie is onderbroken. Met de editor: exporteer opnieuw naar de zender, hij zet het ontbrekende terug. Zonder de editor: volg deze tabel.

![Twee meldingen: het scherm dat moet worden ingesteld en de motor die niet is gestart](img/install_check.png)

| U ziet | Waarom | Doe dit |
| --- | --- | --- |
| "Dit scherm moet worden ingesteld" | De vliegmodus, de sliders of de trims zijn nog zichtbaar, of de indeling heeft meerdere kaders. | Stap ⑤, punten **5** en **6**. |
| "EdgeTX Switcher is niet gestart", "-/-" of "AUDIO -" in de balk | De speciale functie ontbreekt of staat uit. Vóór stap ④ is dat normaal. | Stap ④. Is die al gedaan, start de zender dan opnieuw. |
| "EdgeTX Switcher is gestopt" en "Bestand ontbreekt" | Het model heeft nog geen bestand, of het bestand heeft niet de naam van het model. | Stap ①. |
| "EdgeTX Switcher is gestopt" en een regelnummer, "ERR" in de balk | Een regel van het bestand is fout. | Verbeter die regel, of open het bestand in de editor: die toont de regel. |
| Een waarschuwing met SW1 tot SW6 bij het opstarten | De zender controleert nog de stand van de knoppen. | Stap ②, **Preflight Checks**. |
| Geen enkele knop | U bent op een ander scherm. | Veeg naar het scherm van de knoppen (of toets PAGE). |

## Het scherm

EdgeTX Switcher vult een heel scherm van de zender. Bovenaan de knoppen van de pagina, onderaan de statustabel.

![Het scherm van EdgeTX Switcher met genummerde onderdelen](../img/screen.png)

| | Onderdeel | Wat het toont |
| --- | --- | --- |
| ① | **Pagina-aanduiding** | De getoonde pagina en het aantal pagina's: "3/5". Ze blijft zichtbaar in de bovenbalk, op elk scherm van de zender. |
| ② | **Groepsaanduiding** | Het nummer van de actieve knop van de groep, op een achtergrond in zijn kleur. |
| ③ | **Actieve knop** | Zijn vak is omkaderd of gevuld met zijn kleur. |
| ④ | **Groep over twee rijen** | De gestippelde rand laat zien dat de groep op de volgende rij doorloopt. |
| ⑤ | **Losse knop** | Een vak met aan beide kanten ronde hoeken, los van zijn buren. |
| ⑥ | **Statustabel** | De toestand van belangrijke kanalen, op elke pagina gelijk. Een gekleurd kader of een gekleurde achtergrond wijst op een toestand om in de gaten te houden. Naar keuze geeft een vinkje of een kruis aan of de drone [die toestand bevestigt](#bevestiging-via-telemetrie). |

Op de zender zijn de zes knoppen genummerd van 1 tot 6: het zijn de EdgeTX-knoppen SW1 tot SW6.

Op het scherm staan de knoppen in twee rijen: SW1 tot SW3 boven, SW4 tot SW6 eronder. Elke pagina kan een andere indeling kiezen, tot zes knoppen op één rij.

**De vorm van de vakken lezen.** De knoppen van een groep zitten aan elkaar: de groep begint met een ronde rand, zijn knoppen zijn gescheiden door stippellijnen en hij eindigt met een ronde rand. Een losse knop is aan beide kanten rond.

## De knoppen

### Drie manieren van reageren

Elke knop hoort bij een groep of staat alleen. Daarvan hangt af wat een druk doet.

| Soort | Een druk | Nog een druk op de actieve knop |
| --- | --- | --- |
| 🔘 **RADIO-groep** | De knop gaat aan, de vorige gaat uit. Er is altijd één knop aan. | Er verandert niets, de melding wordt herhaald. |
| 🔲 **EXCLUSIVE-groep** | De knop gaat aan, de vorige gaat uit. | De knop gaat uit: geen enkele knop van de groep is nog aan. |
| ⏻ **Losse knop** | De knop gaat aan. | De knop gaat uit. |

Een RADIO-groep past bij een instelling met meerdere standen, zoals een gasbegrenzer op 20, 60 of 100 %. Een losse knop past bij een aan/uit-functie, zoals de piepjes van de drone.

![Drie manieren om de zes knoppen in groepen te verdelen](../EN/img/groups.png)

Een groep verbindt 2 tot 6 opeenvolgende knoppen. Uitgangen en leds reageren meteen. Twee tegelijk ingedrukte knoppen tellen allebei.

### De leds

De leds tonen altijd de getoonde pagina.

| De knop is… | Zijn led |
| --- | --- |
| aan | neemt zijn "ON"-kleur aan |
| uit | neemt zijn "OFF"-kleur aan, of de rustkleur van de zender |
| ongebruikt op deze pagina | blijft donker |

### De gesproken meldingen

Bij elke druk zegt de zender na een korte vertraging de gekozen instelling. Gaat u binnen een groep snel van de ene knop naar de andere, dan wordt alleen de laatste gemeld. Een schakelaar van de zender kan alle meldingen dempen.

### Bladeren verandert niets

Elke pagina houdt haar instellingen, of ze nu getoond wordt of niet. Staat de gasbegrenzer op pagina 1 op 60 %, dan blijft hij op 60 % als u op pagina 4 het volume instelt.

### Bij het inschakelen

De knoppen nemen de toestand van bij het uitschakelen weer aan. Pagina 1 wordt getoond. Een knop zonder geheugen begint in zijn begintoestand.

## Bladeren

Het eenvoudigst zijn de pijlen van het Footer-menu:

1. **Houd de schakelaar SF** vast. Het Footer-menu verschijnt onderaan het scherm.
2. **Druk op SW6** ➡️ voor de volgende pagina, of op **SW1** ⬅️ voor de vorige.
3. **Laat SF los.** De knoppen bedienen weer de getoonde pagina.

De pagina's lopen rond: na de laatste komt de eerste. De pagina-aanduiding volgt, de leds nemen meteen de kleuren van de nieuwe pagina aan en de zender zegt haar nummer.

> 💡 **Andere bedieningen kunnen bladeren**, in plaats van de pijlen of erbij: een trim, een drukschakelaar of een logische schakelaar, tot zes per richting. U kiest ze met de parameters `PAGE_PREV` en `PAGE_NEXT` (zie de naslag). Bladeren kan vanaf elk scherm van de zender. Zonder keuze wordt geen enkele trim gebruikt: een hier gekozen trim trimt zijn stick niet meer. Houd het bij een vliegtuig, zweefvliegtuig of helikopter bij de pijlen van het Footer-menu.

## Het Footer-menu

Het Footer-menu is een extra rij knoppen, op elke pagina dezelfde. Het werkt als de Shift-toets van een toetsenbord: het blijft op het scherm **zolang u zijn schakelaar vasthoudt** en verdwijnt zodra u loslaat.

![Het Footer-menu onderaan het scherm](../EN/img/footer.png)

Zolang het getoond wordt:

- neemt het onderaan de plaats van de statustabel in;
- blijven de knoppen van de pagina bovenaan onveranderd zichtbaar;
- bedienen SW1 tot SW6 de knoppen van het menu, en nemen hun leds de kleuren daarvan aan.

### Het meegeleverde menu

| Knop | Pictogram | Rol |
| --- | --- | --- |
| SW1 | ⬅️ | Vorige pagina. |
| SW4 | ⚙️ | Vrij voor uw eigen instellingen. |
| SW5 | 🔒 | Hangslot van de vergrendeling tijdens de vlucht. |
| SW6 | ➡️ | Volgende pagina. |

In het meegeleverde bestand verschijnt het menu zolang u de schakelaar **SF** vasthoudt, of de verticale trims T2 en T3 in een van beide richtingen duwt. U kunt andere bedieningen kiezen, tot zes: ze moeten bij loslaten vanzelf terugkeren (drukschakelaar, trim of logische schakelaar).

### Twee soorten knoppen

- **MOMENTARY-knop**: elke druk geeft een korte puls, daarna laat de knop vanzelf los. In rust is zijn vak gestippeld. De pijlen zijn MOMENTARY-knoppen.
- **Losse knop**: elke druk zet hem aan of uit, en zijn toestand blijft als het menu verdwijnt. Het hangslot is een losse knop.

### Alarmen blijven zichtbaar

Een knipperend statusvak, zoals "ARMED", blijft op zijn gewone plaats zichtbaar boven het Footer-menu. U mist nooit een waarschuwing.

## Vergrendeling tijdens de vlucht

Tijdens de vlucht kan een onbedoelde druk op een knop een instelling veranderen. De vergrendeling voorkomt dat.

![De zender vergrendeld tijdens de vlucht](../EN/img/lock.png)

### Hoe het werkt

De zender vergrendelt wanneer **de drone gearmd is** en **het hangslot dicht is** 🔒. Het hangslot sluit bij elk inschakelen.

Tijdens de vergrendeling:

- hebben SW1 tot SW6 geen effect, niet op de pagina's en niet in het Footer-menu;
- staat het aanraakscherm uit; in de aanraakmodus blijft de widget schermvullend, maar reageert hij niet meer op aanraking of toetsen;
- staat het woord **VERGRENDELD** in rood midden op het scherm;
- hebben de trims gekozen in `PAGE_PREV`, `PAGE_NEXT` en voor het Footer-menu geen effect meer; de andere trims, die voor het vliegen, blijven van EdgeTX;
- bladeren de andere bedieningen van `PAGE_PREV` en `PAGE_NEXT` (drukschakelaar, logische schakelaar) nog steeds, en toont de schakelaar van het Footer-menu het nog steeds.

**Disarmen ontgrendelt altijd alles.** Het hangslot blijft dicht: bij het volgende armen vergrendelt het weer.

### Vliegen zonder vergrendeling

Houd vóór het armen SF vast en druk op **SW5**: het hangslot gaat open 🔓. Tijdens de vlucht kan het niet open, omdat de knoppen vergrendeld zijn.

> ℹ️ EdgeTX Switcher kan de toetsen SYS, MDL, TELE, PAGE en RTN en het wieltje niet vergrendelen. EdgeTX heeft een eigen vergrendeling: zet in **Radio Setup** **Key lock (SYS+MDL hold)** aan en houd dan SYS en MDL samen vast om te vergrendelen of te ontgrendelen.

## Bevestiging via telemetrie

De statustabel toont wat de zender **vraagt**. Met telemetrie kan ze ook tonen of de drone het **gedaan** heeft: de vluchtcontroller kan bijvoorbeeld het armen weigeren, ook al staat de schakelaar van de zender in de juiste stand.

![Twee statustabellen: armen bevestigd, armen niet bevestigd](../EN/img/telemetry.png)

| Teken | Betekenis | Geluid |
| --- | --- | --- |
| Groen vinkje | De drone bevestigt de gevraagde toestand. | Geen. |
| Rood kruis | De drone heeft hem na de wachttijd niet bevestigd (standaard 3 seconden). | Eén melding, één keer: "Telemetriefout", of uw eigen melding. |
| Geen teken | Er wordt niets gecontroleerd: wachten op antwoord, drone uit, of een toestand waarover de drone niets zegt. | Geen. |

Ook een kanaal zonder vak in de statustabel kan worden gecontroleerd: de melding is dan het enige teken.

### Wat de drone kan bevestigen

Het antwoord komt van een **telemetriesensor** van het model. De sensor `FM` (vliegmodus), die Betaflight en INAV via een ELRS- of Crossfire-ontvanger sturen, volstaat voor het belangrijkste:

| Toestand | Bevestigd door `FM` |
| --- | --- |
| Armen | Ja. |
| Vliegmodi Angle, Horizon en Acro | Ja. |
| Airmode | Alleen in Acro: in Angle en Horizon zegt de drone er niets over. |
| Schildpadmodus, zoemer, vermogen, PIT-modus | Niet met Betaflight. |

### Wat er nodig is

1. **Op de drone**: telemetrie ingeschakeld. In Betaflight is dat de functie **Telemetry** op het tabblad Configuration.
2. **Op de zender**: de sensor `FM` in **Model > Telemetry**. De editor voegt hem aan het model toe; zonder editor start u het zoeken naar sensoren met de drone aan.
3. **Met ELRS**: een voldoende **Telem Ratio**, bijvoorbeeld 1:8 of 1:16. Hoe lager, hoe later het antwoord komt: maak de wachttijd naar verhouding langer. De stand **Race** stopt de telemetrie na het armen: het armen zou dan nooit bevestigd kunnen worden.
4. **In het bestand**: de sectie [`[TELEMETRY]`](#telemetry-bevestiging-via-telemetrie), geschreven door de editor of met de hand.

De sensor heeft minstens 10 seconden om na het tot stand komen van de verbinding zijn eerste waarde te geven: de drone inschakelen veroorzaakt geen melding. Bij verlies van de verbinding verdwijnen de tekens zonder melding: EdgeTX meldt dat al. Foutmeldingen volgen de schakelaar `MUTE`.

> ⚠️ Een groen vinkje betekent dat de vluchtcontroller deze toestand meldt. Het vervangt de controle vóór de vlucht niet.

## Aanraakmodus

Naar keuze kunt u de knoppen van de pagina ook op het scherm aanraken. De aanraakmodus stelt u per model in met `TOUCH = ON`. Er is een zender met aanraakscherm voor nodig: TX15, TX16S, T18…

![Aanraakmodus: het gewone scherm, daarna met aanraking aan](../EN/img/touch_normal.png)

### Hoe het werkt

EdgeTX geeft aanrakingen alleen door aan een widget dat het scherm vult in de modus volledig scherm. EdgeTX Switcher gebruikt daarom de indeling **App mode** van EdgeTX: het widget staat alleen op de weergave en tekent zelf de bovenbalk en, als u wilt, de trims.

- **Zonder enig gebaar** lijkt het scherm op het gewone scherm en werken de knoppen SW1 tot SW6 normaal. Bij de eerste weergave herinnert een melding eraan dat lang drukken de aanraking inschakelt.
- **Lang op het scherm drukken (ongeveer 1 seconde)** zet de aanraking aan. In het vak met het paginanummer verschijnt een gele omgevouwen hoek.
- **RTN vasthouden** zet de aanraking uit. SYS, MDL en TELE doen dat ook: de zender reageert vanaf de volgende druk.

![Aanraking aan: gele omgevouwen hoek, aangeraakt vak omkaderd](../EN/img/touch_active.png)

| Gebaar of toets | Effect |
| --- | --- |
| Een vak aanraken | Druk op die knop. Het vak wordt bij aanraking omkaderd; de actie volgt bij het loslaten, met een korte trilling. |
| De vinger naar links / naar rechts schuiven | Volgende pagina / vorige pagina. |
| PAGE >, PAGE <, wieltje | Volgende of vorige pagina. |
| SYS, MDL, TELE, RTN vasthouden | Verlaat de aanraakmodus. |

Het gebaar moet na elke wisseling van weergave en elke herstart opnieuw: EdgeTX onthoudt het volledige scherm niet.

**Tijdens de vergrendeling in de vlucht** blijft het widget schermvullend, maar het reageert nergens meer op: geen aanraking, geen toetsen. De gele hoek verdwijnt.

### De bovenbalk

EdgeTX Switcher tekent de bovenbalk op dezelfde plaatsen en even groot als EdgeTX. Het kleine EdgeTX-knopje linksboven blijft zichtbaar. De zones kiest u in de sectie `[TOPBAR]` of in de editor, die de echte bovenbalk van het model kan overnemen.

| Zone | Wat ze toont |
| --- | --- |
| `PAGE` | Het paginanummer, en de omgevouwen hoek als de aanraking aan is. |
| `TIME` | De tijd en datum van de zender. |
| `RADIO` | De ontvangstbalkjes en de accu van de zender. |
| `VALUE` | Een EdgeTX-waarde: spanning, telemetrie (RSSI, LQ, RxBt…), kanaal. |
| `TIMER` | Een timer van het model, 1 tot 3. |
| `TEXT` | Een vaste tekst in de gekozen kleur. |
| `SWITCH` | De stand van een schakelaar: een tekst en kleur voor ON, een tekst en kleur voor OFF. |

De breedte van een zone wordt geteld in eenheden van de EdgeTX-bovenbalk: de balk heeft er 6 op een scherm van 480 px breed, 5 op 320 px en 7 op 800 px.

### De trims

Met `TRIMS = ON` worden de vier trims op hun gewone plaats getekend, naar de waarden van het model. De inhoud is dan iets kleiner.

### De aanraakmodus installeren

In plaats van stap ⑤ van de installatie:

1. Raak het EdgeTX-logo aan, dan **UI Setup**, het tabblad **+** en **Add Screen**.
2. **Layout**: kies **App mode**.
3. Plaats het widget **SwPage** in de enige zone. De widgets SwPgNum en SwAudio zijn niet nodig: de zones `PAGE` en `SWITCH` vervangen ze.
4. Zet in het bestand `TOUCH = ON`, en `TRIMS = ON` om de trims te zien, en start de zender opnieuw.

## Zenders met een 6-standenschakelaar

> ⚠️ **Experimenteel**: deze modus is nog niet op een echte zender geprobeerd. Doe vóór het vliegen een volledige test op de grond, zonder propellers, en meld wat er misgaat.

De RadioMaster TX16S MK II en MK I en de Jumper T16 en T18 hebben geen knoppen SW1 tot SW6, maar een 6-standenschakelaar: zes verlichte toetsen waarvan er steeds één is ingedrukt. Met `SIXPOS = 6POS` worden zijn zes standen de knoppen.

- **Naar een andere stand gaan is die knop indrukken.** De stand bij het inschakelen is geen druk: elke pagina houdt haar onthouden toestand.
- **Eén RADIO-groep per pagina**, met al haar knoppen: er brandt steeds maar één stand. Geen losse knop, geen EXCLUSIVE-groep, geen Footer-menu, geen hangslot.
- **De leds worden door de zender geregeld**: ze tonen de stand van de schakelaar, niet de kleuren van de pagina's.
- **Bladeren** gaat met de bedieningen uit `PAGE_PREV` en `PAGE_NEXT`: een drukschakelaar (SH op de TX16S) of trims.

**Na het bladeren** staat de schakelaar al in een stand. Om de knop van die stand te kiezen, gaat u eerst via een andere stand, of gebruikt u een van deze hulpmiddelen:

- een **gele markering** in de hoek van het vak toont de stand van de schakelaar als dat niet de actieve knop is;
- de schakelaar **`SIXPOS_APPLY`**, bijvoorbeeld `SH_` (drukschakelaar op de TX16S), past de huidige stand toe op de pagina;
- in de **aanraakmodus** kiest u de knop rechtstreeks door het vak aan te raken.

> ⚠️ Probeer vóór het vliegen elke stand uit, pagina voor pagina, zonder propellers.

## Instellen

Alle instellingen van een model staan in één tekstbestand, `/SCRIPTS/SWPAGE/<model name>.txt`. U kunt het op twee manieren bewerken:

| | |
| --- | --- |
| ✏️ **De editor EdgeTX Switcher Config** | De aanbevolen manier. U ziet het scherm van de zender terwijl u instelt, en het bestand wordt precies zo gecontroleerd als op de zender. Hij werkt op computers en telefoons. Hij kan ook het script installeren, het EdgeTX-model aanvullen en alles naar de zender kopiëren. Hij heeft een eigen handleiding: [EdgeTX Switcher Config — Handleiding van de editor](EDITOR.md). |
| 📝 **Een teksteditor** | Het bestand blijft gewone tekst. Het volgende deel beschrijft elke regel. |

Kopieer het bestand na elke wijziging naar de SD-kaart (de editor kan dat doen) en **start de zender opnieuw**: het bestand wordt bij het inschakelen gelezen.

Bewaar altijd een kopie van uw bestand buiten de zender.

## Naslag van het instellingenbestand

Dit deel beschrijft elke regel van het bestand. Met de editor hoeft u het niet te lezen: het is bedoeld als naslag.

### Schrijfregels

- Eén opdracht per regel: `PARAMETER = value`.
- Alles na een `#` is commentaar.
- Het bestand is verdeeld in secties, elk met een titel tussen vierkante haken.
- Sleutelwoorden schrijft u in het Engels, in hoofdletters of kleine letters. Decimale getallen hebben een punt: `0.3`.
- Gewone tekst, opgeslagen als UTF-8 of ANSI.

| Sectie | Aantal | Inhoud |
| --- | --- | --- |
| `[GENERAL]` | 1 | Instellingen voor alle pagina's. |
| `[PAGE]` | 1 tot 15 | Eén sectie per pagina, in de volgorde van weergave. |
| `[STATUS]` | 0 of 1 | De statustabel. |
| `[FOOTER_MENU]` | 0 of 1 | Het Footer-menu. |
| `[TELEMETRY]` | 0 of 1 | Wat de telemetrie moet bevestigen. |
| `[TOPBAR]` | 0 of 1 | De bovenbalk van de aanraakmodus. |

Het kleinste geldige bestand maakt één pagina met een groep van drie knoppen:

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

| Parameter | Waarden | Standaard | Rol |
| --- | --- | --- | --- |
| `LANGUAGE` | `EN FR ES DE IT PT NL PL RU JA KO ZH AR ID` | `EN` | Taal van de meldingen en teksten. |
| `PAGE_PREV` | 1 tot 6 schakelaars, of `AUTO` | leeg | Bedieningen die de vorige pagina tonen. `AUTO`: horizontale trim van de rechterstick, naar links. Leeg: geen bediening (de pijlen van het Footer-menu bladeren). |
| `PAGE_NEXT` | 1 tot 6 schakelaars, of `AUTO` | leeg | Bedieningen die de volgende pagina tonen. `AUTO`: dezelfde trim, naar rechts. Leeg: geen bediening. |
| `SOUND_DIR` | map | map van de taal | Map van de geluidsbestanden, bijvoorbeeld `/SOUNDS/en/`. |
| `MUTE` | schakelaar | leeg | Schakelaarstand die de meldingen dempt. |
| `ANNOUNCE_PAGE` | `YES`, `NO` | `YES` | Meldt het paginanummer. |
| `ANNOUNCE_DELAY` | 0 tot 5 s | 0.6 | Wachttijd voordat een knop wordt gemeld. |
| `ANNOUNCE_PAGE_DELAY` | 0 tot 5 s | 0.3 | Wachttijd voordat een pagina wordt gemeld. |
| `POPUP_TIME` | 0.5 tot 10 s | 3 | Hoelang informatievensters op het scherm blijven (optie `POPUP=`). |
| `STARTUP` | `MEMORY`, `DEFAULT` | `MEMORY` | Toestand van de knoppen bij het inschakelen: onthouden of standaard. |
| `LED_OFF` | kleur | `RM_BLUE` | Led van een inactieve knop zonder OFF-kleur. |
| `HIGHLIGHT` | `FILL`, `FRAME`, `NONE` | `FILL` | Actieve knop: gevuld vak, omkaderd vak of geen markering. |
| `INDICATOR_STYLE` | `FILL`, `FRAME` | `FILL` | Uiterlijk van de groepsaanduidingen. |
| `GROUP_INDICATOR_MAIN` | `ON`, `OFF` | `ON` | Groepsaanduidingen van de pagina's op `MAIN`. |
| `SHADOW` | `YES`, `NO` | `YES` | Schaduw onder de teksten, om ze op een achtergrondfoto te kunnen lezen. |
| `EMPTY_TEXT` | 8 tekens | `EMPTY` in het Engels | Tekst van ongebruikte knoppen. Leeg: leeg vak. |
| `LOCK_ARMED` | kanaal, `>` of `<`, drempel in % | afwezig | Voorwaarde "drone gearmd", bijvoorbeeld `CH5 > 50`. |
| `LOCK_TOUCH` | `L1` tot `L64` | afwezig | Logische schakelaar die het aanraakscherm uitzet tijdens de vergrendeling. |
| `LOCK_TEXT` | 16 tekens, zonder accenten | `LOCKED` in het Engels | Tekst tijdens de vergrendeling. |
| `BUTTONS` | `SW1` tot `SW6`, `-` | de zes op volgorde | Volgorde van de knoppen, `-` voor een ontbrekende knop (zenders met vier knoppen). |
| `PAGE_COUNTER_GV` | 1 tot 15 | afwezig | De firmware telt de paginawissels in deze globale variabele (met twee speciale functies "Adjust"). |
| `TOUCH` | `ON`, `OFF` | `OFF` | Aanraakmodus: weergave in de indeling App mode, bovenbalk getekend door het widget. |
| `TRIMS` | `ON`, `OFF` | `OFF` | Aanraakmodus: tekent de vier trims. |
| `SIXPOS` | bron, bijvoorbeeld `6POS` | afwezig | Zenders met een 6-standenschakelaar: de zes standen zijn de knoppen. |
| `SIXPOS_APPLY` | schakelaar | afwezig | Met `SIXPOS`: de schakelaar die de huidige stand op de pagina toepast. |

**Schakelaarnamen.** Schrijf ze zoals de zender ze toont.

| Schakelaar | Schrijfwijze | Voorbeeld |
| --- | --- | --- |
| Fysieke schakelaar: omhoog, midden, omlaag | `^`, `-`, `_` | `SA^`, `SC-`, `SF_` |
| Alle standen behalve één | `!` ervoor | `!SA_` |
| Trim, naar zijn plaats: T1 rechts horizontaal, T2 rechts verticaal, T3 links verticaal, T4 links horizontaal | T, nummer, `-` of `+` | `T3-`, `T2+` |
| Trim, naar zijn stick | stick, `-` of `+` | `Ail-`, `Ail+` |
| Logische schakelaar | `L` en zijn nummer | `L25` |

### [PAGE]

| Regel | Standaard | Rol |
| --- | --- | --- |
| `NAME = text` | leeg | Naam van de pagina, hoogstens 50 tekens. |
| `TITLE = YES` | `NO` | Toont de naam tussen de knoppen en de statustabel. |
| `MAX_COLUMNS = n` | 3 | Knoppen per rij, 1 tot 6, op hoogstens twee rijen. |
| `GROUP_INDICATOR = ON`, `OFF` of `MAIN` | `MAIN` | Groepsaanduidingen van de pagina. |
| `SOUND = file` | geen | Geluid bij het tonen van de pagina, in plaats van haar nummer. |
| `GROUP = SW1 SW2 SW3 : RADIO` | geen | Maakt een `RADIO`- of `EXCLUSIVE`-groep van opeenvolgende knoppen. |
| `SWn = ...` | — | Beschrijft knop n. Zonder regel, of met `SWn = NONE`, is de knop ongebruikt. |

Als de aanduidingen zichtbaar zijn, kan in elke rij knoppen maar één groep beginnen. Anders verschijnt er een rode **E** in de aanduiding: verander de verdeling van de groepen of het aantal kolommen, of zet `GROUP_INDICATOR = OFF`.

### De regel van een knop

```
SWn = announcement, text, outputs, ON colour, OFF colour, options
```

| Veld | Inhoud | Indien leeg |
| --- | --- | --- |
| melding | Naam van het geluidsbestand, zonder `.wav`. | Verplicht. |
| tekst | Tekst van het vak, hoogstens 8 tekens, of een pictogram. | De naam van de melding. |
| uitgangen | Wat de knop bedient, gescheiden door spaties (hoogstens 16). | Geen uitgang. |
| ON-kleur | Kleur van de actieve knop. | `GREEN` |
| OFF-kleur | Kleur van de inactieve knop. | Led op `LED_OFF`, vak zonder kleur. |
| opties | Sleutelwoorden, gescheiden door komma's. | Geen. |

Een streepje `-` betekent "niets".

| Uitgang | Effect | Voor |
| --- | --- | --- |
| `L22` | Logische schakelaar 22 volgt de knop. | Elke knop. |
| `GV3=100` | Globale variabele 3 is 100 als de knop aan is. | RADIO-groep. |
| `GV3=100/0` | 100 als de knop aan is, anders 0. | Losse knop, EXCLUSIVE-groep. |
| `PAGE_PREV`, `PAGE_NEXT` | Bladert bij elke druk. | MOMENTARY-knop van het Footer-menu. |

Een uitgang hoort bij één knop. Een globale variabele kan door de knoppen van één groep worden gedeeld.

**Gekoppelde knoppen.** Meerdere knoppen buiten elke groep (op verschillende pagina's, of op een pagina en in het Footer-menu) kunnen precies dezelfde uitgangen hebben, bijvoorbeeld `L30`. Ze delen dan één toestand: een druk op de ene werkt op alle, en hun vakken en leds tonen dezelfde toestand. Gekoppelde knoppen zijn allemaal MOMENTARY, of geen enkele; een knop van een groep kan zijn uitgangen niet delen.

| Optie | Effect |
| --- | --- |
| `DEFAULT` | Knop aan als er niets onthouden is. |
| `MUTE` | Geen melding voor deze knop. |
| `SOUND_OFF=file` | Geluid bij het uitgaan van de knop. |
| `TEXT_OFF=text` | Tekst van de inactieve knop. Alleen voor losse knoppen. |
| `BLINK=ACTIVE`, `BLINK=INACTIVE` | Het vak knippert als de knop aan of uit is. Ritme instelbaar: `BLINK=ACTIVE 0.7/0.3`. |
| `LOCK` | Maakt van de knop het hangslot van de vergrendeling tijdens de vlucht. Eén per bestand, losse knop, geen uitgang. |
| `POPUP=text` | Bij elke druk toont een informatievenster deze tekst `POPUP_TIME` seconden lang bovenop alles, met het versienummer van EdgeTX Switcher. De knop werkt tegelijk. Hoogstens 60 tekens, geen komma. Voor alle knoppen, op de pagina's en in het Footer-menu. |

In het meegeleverde bestand heeft het tandwiel van het Footer-menu (SW4) een informatievenster: een druk toont ook de geïnstalleerde versie van EdgeTX Switcher.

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

| Parameter | Standaard | Rol |
| --- | --- | --- |
| `SWITCH` | `SF_` | 1 tot 6 bedieningen die het menu tonen zolang ze worden vastgehouden: drukschakelaar, trim of logische schakelaar. Geen knop SW1 tot SW6, en geen bediening die al bladert. |
| `MAX_COLUMNS` | 3 | Knoppen per rij. Het menu mag de knoppen van de pagina's niet bedekken. |
| `MOMENTARY_TIME` | 0.3 | Duur van de puls van een MOMENTARY-knop, 0.1 tot 5 s. |
| `GROUP = SWn : MOMENTARY` | — | Maakt de knop MOMENTARY. Zonder deze regel is het een losse knop. |

Het Footer-menu heeft geen groepen van meerdere knoppen.

### Pictogrammen

De tekst van een knop kan een pictogram zijn, alleen in het veld geschreven: `£P£NAME£P£` voor de gevulde vorm, `£P£NAME_OFF£P£` voor de omtrek.

![De beschikbare pictogrammen](../img/pictograms.png)

### [STATUS]: de statustabel

Elk vak volgt een kanaal en toont een tekst naargelang zijn waarde. Het kiest de regel waarvan de waarde het dichtst bij die van het kanaal ligt.

```
[STATUS]
CELLS       = 6
MAX_COLUMNS = 3
S1 = CH5
S1 = 0,   disarm, DISARMED, NONE
S1 = 100, armed,  ARMED,    FRAME, RED, BLINK=YES
```

| Regel | Rol |
| --- | --- |
| `CELLS` | Aantal vakken, 1 tot 12 (standaard 6). |
| `MAX_COLUMNS` | Vakken per rij (standaard 3). |
| `Sn = CHn` | Vak n volgt kanaal n (CH1 tot CH32). |
| `Sn = value, name, text, display, colour, BLINK=` | Eén regel per waarde: waarde in % (-150 tot 150), naam, tekst van hoogstens 8 tekens, `NONE`, `FRAME` of `FILL`, kleur, knipperen `BLINK=YES` of `BLINK=0.7/0.3`. |

Zonder `Sn`-regel is er geen tabel: de knoppen nemen de hele hoogte in.

### [TELEMETRY]: bevestiging via telemetrie

De sectie is optioneel en vereist EdgeTX Switcher 0.7.3 of nieuwer: een ouder script weigert een bestand dat haar bevat. Ze beschrijft tot 12 kanalen; voor elk een sensor en wat die bij elke waarde van het kanaal moet zeggen.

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

| Regel | Rol |
| --- | --- |
| `FAIL_DELAY` | Gezamenlijke wachttijd vóór het kruis en de melding, van 0.5 tot 20 seconden (standaard 3). |
| `FAIL_SOUND` | Gezamenlijke foutmelding, in `SOUND_DIR`. Zonder deze regel: "Telemetriefout", meegeleverd in `/SCRIPTS/SWPAGE/LANG/`. |
| `CHn = sensor, announcement, delay` | Gecontroleerd kanaal en naam van de sensor, zoals de zender die toont. De melding en de wachttijd van dit kanaal zijn optioneel; `-` neemt de gezamenlijke instelling. |
| `CHn = value, check` | Eén regel per waarde van het kanaal, zoals in de statustabel: waarde in %, dan wat de sensor moet zeggen. |

| Controle | Bevestigd wanneer |
| --- | --- |
| `ARMED`, `DISARMED` | de drone gearmd, gedisarmd is (sensor `FM`). |
| `IS ANGL STAB` | de tekst van de sensor een van deze woorden is. |
| `NOT RTH` | de tekst van de sensor geen van deze woorden is. |
| `> 50`, `< 50` | het getal van de sensor erboven, eronder ligt. |
| `-` | Nooit gecontroleerd: geen teken, geen melding. |

Schrijf **elke** waarde van het kanaal, met `-` voor de waarden die niet worden gecontroleerd: een ontbrekende waarde zou als de dichtstbijzijnde worden gelezen. Het teken verschijnt in elk vak van de statustabel dat het kanaal volgt. Wordt er geen geluidsbestand gevonden, dan geeft de zender twee piepjes.

### Kleuren

| Naam | Code | Naam | Code |
| --- | --- | --- | --- |
| `RED` | FF0000 | `CYAN` | 00FFFF |
| `GREEN` | 00FF00 | `PURPLE` | 8000FF |
| `BLUE` | 0000FF | `MAGENTA` | FF00FF |
| `ORANGE` | FF8800 | `PINK` | FF4080 |
| `AMBER` | FFAA00 | `WHITE` | FFFFFF |
| `YELLOW` | FFFF00 | `BLACK`, `OFF` | 000000 (led uit) |
| `RM_BLUE` | 105C98 | | |

Elke andere kleur schrijft u met zes hexadecimale cijfers, zonder `#`: `FF8800`.

> 🎨 **Tips voor de leesbaarheid.** Houd rood en knipperen voor gevaarlijke toestanden. Gebruik op elke pagina één kleur per betekenis. Als alles knippert, valt niets op.

### [TOPBAR]: de bovenbalk van de aanraakmodus

Eén regel `ZONE = …` per zone, van links naar rechts, hoogstens 8 zones. De breedte gaat van 1 tot 7 eenheden; het totaal is niet groter dan de breedte van de balk (6 eenheden op 480 px). Zonder sectie `[TOPBAR]` toont de balk de toestand van de zender, de pagina en de tijd.

| Zone | Regel | Voorbeeld |
| --- | --- | --- |
| `PAGE` | `ZONE = PAGE, width` | `ZONE = PAGE, 1` |
| `TIME` | `ZONE = TIME, width` | `ZONE = TIME, 1` |
| `RADIO` | `ZONE = RADIO, width` | `ZONE = RADIO, 1` |
| `VALUE` | `ZONE = VALUE, width, source, label` | `ZONE = VALUE, 1, tx-voltage, BAT` |
| `TIMER` | `ZONE = TIMER, width, number` | `ZONE = TIMER, 1, 1` |
| `TEXT` | `ZONE = TEXT, width, text, colour` | `ZONE = TEXT, 2, TINYWHOOP, WHITE` |
| `SWITCH` | `ZONE = SWITCH, width, switch, text ON, colour ON, text OFF, colour OFF` | `ZONE = SWITCH, 2, !SC-, AUDIO ON, 64D264, AUDIO OFF, FF6464` |

Het label van `VALUE`, het nummer van `TIMER` en de kleur van `TEXT` zijn optioneel. Teksten hebben hoogstens 12 tekens. Een kleur is een naam of een waarde `RRGGBB`; `-` houdt de standaardkleur.

### Talen

`LANGUAGE` kiest de taal van de meldingen: Engels, Frans, Spaans, Duits, Italiaans, Portugees, Nederlands, Pools, Russisch, Japans, Koreaans, Chinees, Arabisch, Indonesisch. Russisch, Japans, Koreaans en Chinees vereisen een EdgeTX-firmware in dezelfde taal. Omdat EdgeTX geen Arabisch lettertype heeft, blijven de meldingen met `AR` in het Engels. Sleutelwoorden en knopteksten worden nooit vertaald.

## Meldingen en problemen oplossen

EdgeTX Switcher zwijgt nooit: elk probleem geeft een melding.

### Waar u de meldingen leest

| Plaats | Wat u daar leest |
| --- | --- |
| Scherm van de knoppen | De volledige melding: een titel, dan wat u moet doen. Bij een fout in het bestand staat het nummer van de betreffende regel erbij. |
| Bovenbalk | "-/-": de motor draait niet. "ERR": het bestand bevat een fout. "AUDIO -": het een of het ander. |
| SD-kaart | `/SCRIPTS/SWPAGE/error.log` bevat de laatste foutmelding. |

### Meest voorkomende meldingen

| Melding | Wat te doen |
| --- | --- |
| "EdgeTX Switcher is niet gestart" | Maak de speciale functie **Lua Script > swpage** aan of zet haar weer aan (stap ④), en start de zender opnieuw. |
| "Bestand ontbreekt" | Geef het bestand precies de naam van het model, in `/SCRIPTS/SWPAGE/`. |
| "library missing or unreadable" (bibliotheek ontbreekt of is onleesbaar) | Kopieer `swlib.lua` opnieuw naar de SD-kaart. |
| "EdgeTX 2.12 or newer is required" (EdgeTX 2.12 of nieuwer nodig) | Werk de zender bij. |
| "Dit scherm moet worden ingesteld" | In UI Setup, tabblad van dat scherm: Layout = Full screen, Info aan, Flight mode, Sliders en Trims uit (stap ⑤). In de aanraakmodus: indeling App mode. |
| "De knoppen zijn gewijzigd" | Start de zender opnieuw. |
| "het bestand is geen platte tekst" | Sla het bestand op als UTF-8 of ANSI. |
| "[TOPBAR]: hoogstens n eenheden op dit scherm" | Verklein de breedte of het aantal van de `[TOPBAR]`-zones. |
| "SIXPOS: … unknown on this radio" (onbekend op deze zender) | Schrijf de naam van de bron van de schakelaar zoals de zender die toont, of verwijder `SIXPOS` op een zender met knoppen SW1 tot SW6. |
| Melding met een regelnummer | Verbeter de genoemde regel. De editor toont dezelfde meldingen en wijst de regel aan. |

### Symptomen zonder melding

| Symptoom | Waarschijnlijke oorzaak en oplossing |
| --- | --- |
| De pagina's bladeren niet. | De schakelaar van `PAGE_PREV` of `PAGE_NEXT` is verkeerd geschreven: schrijf hem zoals de zender hem toont. |
| Bladeren verstelt een stick. | De gebruikte trim trimt nog: schakel hem uit in de vliegfasen. |
| Een led heeft om de andere keer een verkeerde kleur. | Een vakje "Allow Lua override" is niet aangevinkt. |
| Eén druk werkt op meerdere knoppen. | De knoppen zitten in een EdgeTX-groep: zet "Group" op "---". |
| Een rode "!" markeert een vak. | De logische schakelaar is niet Sticky, of V1 en V2 staan niet op "----". |
| Een rode "E" vult een aanduiding. | Twee groepen beginnen op dezelfde rij: herzie de indeling van de pagina. |
| De toestand komt bij het inschakelen niet terug. | De knop heeft geen uitgang, of de logische schakelaar is niet "Persistent". |
| Een knop wordt niet gemeld. | Het geluidsbestand ontbreekt, of de schakelaar `MUTE` staat in positie. |
| De pagina- of AUDIO-indicator verschijnt niet. | Plaats het widget SwPgNum of SwAudio in de bovenbalk (stap ⑤, punten **9** tot **12**). |
| Een wijziging heeft geen effect. | Start de zender opnieuw. |
| Een rood kruis terwijl de drone gearmd is. | De telemetrie staat uit of is te traag (ELRS-instelling Telem Ratio, nooit **Race**), of de wachttijd is te kort. |
| Geen vinkje en geen kruis. | De sensor `FM` ontbreekt in het model, de telemetrie van de drone staat uit, of deze toestand heeft geen controle in `[TELEMETRY]`. |
| Een tekst of lijn ontbreekt op het scherm, of blijft staan terwijl dat niet hoort. | Maak op de SD-kaart een leeg bestand `/WIDGETS/SwPage/classic.txt` en start de zender opnieuw: het hele scherm wordt dan elke keer opnieuw getekend, zoals vóór versie 0.7.4. Meld het ook, met een foto. |
| Aanraken doet niets. | Druk lang op het scherm. Controleer `TOUCH = ON` en de indeling App mode. Tijdens de vergrendeling in de vlucht staat de aanraking uit. |
| 6-standenschakelaar: een stand doet niets. | Het is de stand die al ingesteld was: ga via een andere stand, of gebruik de schakelaar `SIXPOS_APPLY`. |

> 🧭 **Werkwijze.** Kijk naar de bovenbalk, lees de melding, verbeter de genoemde regel en start de zender opnieuw. Ga bij twijfel terug naar de laatste kopie van het bestand die werkte: de editor bewaart een geschiedenis van uw versies.

## Veiligheid

EdgeTX Switcher is zo ontworpen dat een uitgang nooit in een onbekende toestand blijft.

- **Het bestand wordt vóór elke actie gecontroleerd.** Bij de kleinste fout verandert er geen enkele uitgang.
- **Alleen de knoppen SW1 tot SW6 starten een functie** (of de standen van de 6-standenschakelaar), en het aanraken van de vakken in de aanraakmodus, als u die aanzet. Nooit een schakelaar.
- **Tijdens de vergrendeling in de vlucht** werken de knoppen, de aanraking en de toetsen van het widget niet.
- **Een RADIO-groep heeft altijd een actieve uitgang.** De nieuwe uitgang gaat aan voordat de oude uitgaat.
- **Het scherm toont de werkelijke toestand.** Een uitgang die elders in het model is veranderd, wordt meteen hersteld.
- **De zender start nooit vergrendeld**, en disarmen ontgrendelt altijd, ook als het script op een fout stuit. Kan het armkanaal tijdens de vlucht even niet worden gelezen, dan blijft de zender vergrendeld.
- **Als de zender tijdens de vlucht vanzelf herstart** (stroomonderbreking of vastloper), start EdgeTX weer zonder de Lua-scripts uit te voeren. Logische schakelaars van het type Sticky houden hun toestand: uw functies blijven zoals vóór de onderbreking, maar de knoppen SW1 tot SW6 en hun weergave werken niet meer. Land, zet de zender daarna uit en weer aan.

> ⚠️ **Voorzorgen**
>
> - Haal de propellers eraf voordat u instellingen probeert die het gas beïnvloeden.
> - Houd het armen op een fysieke schakelaar van de zender.
> - Controleer na elke wijziging elke knop, pagina voor pagina.
> - Bewaar een kopie van uw bestand buiten de zender.

### De belasting van de zender

EdgeTX Switcher is gemaakt om licht te blijven, ook op de minst krachtige zenders:

- EdgeTX berekent en verstuurt de kanalen in een taak met voorrang; Lua-scripts komen altijd daarna. EdgeTX Switcher kan de besturing dus niet vertragen.
- Het scherm wordt alleen opnieuw getekend waar iets verandert. Twintig keer per seconde gebruikt het script ongeveer 580 Lua-instructies en de weergave ongeveer 300, bij een grens van 20.000 van EdgeTX. Een druk op een knop kost er ongeveer 5.000, en bladeren hoogstens 14.000. Met twaalf door telemetrie gecontroleerde kanalen, het maximum, komt het script op 3.000. Deze cijfers zijn gemeten op de testbank, met de echte code van het script.
- Met de voor een computer gecompileerde firmware EdgeTX 2.12.5 kost de weergave van de zender voor hetzelfde beeld ongeveer de helft van het werk van versie 0.7.3.
- Het instellingenbestand wordt bij het opstarten in kleine stukken gelezen; daarna worden de delen die alleen voor het lezen dienen uit het geheugen gehaald.

Wilt u de werkelijke belasting van uw zender zien, open dan in het hoofdmenu het scherm **Statistics**, pagina **DEBUG**: **Tmix max** is de langste berekening van de kanalen en **Lua scripts** geeft de langste duur van de scripts. Zet de waarden op deze pagina op nul, gebruik de zender een paar minuten op de grond terwijl u bladert, en lees ze dan opnieuw.

## Geschikte zenders

EdgeTX Switcher past zich vanzelf aan de schermgrootte, de lettertypen en de leds van de zender aan. Hetzelfde bestand geeft op elke zender hetzelfde scherm.

![Dezelfde instellingen op vier schermgroottes](../img/radios.png)

| Zender | Scherm | Te doen | Status |
| --- | --- | --- | --- |
| RadioMaster TX15 MAX | 480 × 320 | Niets | ✅ Geprobeerd op de zender |
| RadioMaster TX15, GX15 | 480 × 320 | Niets | Voorzien, nog niet geprobeerd |
| RadioMaster TX16S MK3 | 800 × 480 | Niets | Voorzien, nog niet geprobeerd |
| RadioMaster GX10 | 320 × 240 | Niets (EdgeTX nieuwer dan 2.12.5) | Voorzien, nog niet geprobeerd |
| Jumper T15 Pro, T15-H7, T22 | 480 × 320 | Niets | Voorzien, nog niet geprobeerd |
| Jumper T18H7 | 480 × 272 | Niets | Voorzien, nog niet geprobeerd |
| HelloRadioSky V15 | 480 × 272 | Niets | Voorzien, nog niet geprobeerd |
| HelloRadioSky V12 | 320 × 240 | Niets | Voorzien, nog niet geprobeerd |
| FlySky ST16 | 480 × 320 | Niets | Voorzien, nog niet geprobeerd |
| Jumper T15 | 480 × 320 | Knoppen op **Toggle**: hun leds kunnen niet worden aangestuurd. | Voorzien, nog niet geprobeerd |
| FlySky PA01 | 320 × 240 | Vier knoppen: `BUTTONS = SW1 SW2 SW3 SW4 - -` | Voorzien, nog niet geprobeerd |
| RadioMaster TX16S MK II en MK I, Jumper T16 en T18 | 480 × 272 | 6-standenschakelaar: `SIXPOS = 6POS` | ⚠️ Experimenteel: nooit op een echte zender geprobeerd |

"Voorzien, nog niet geprobeerd": er is rekening gehouden met de zender (schermgrootte, lettertypen, leds, knoppen) en hij is op de testbank gecontroleerd, maar nog niemand heeft hem echt geprobeerd. Doe vóór het vliegen een volledige test op de grond, zonder propellers.

| Niet ondersteund | Reden |
| --- | --- |
| Zenders met een zwart-witscherm (Boxer, Zorro, TX12, Pocket, MT12…) | Het widget heeft een kleurenscherm nodig. |
| Kleurenzenders zonder functieknoppen en zonder 6-standenschakelaar (FlySky NV14, EL18…) | Er zijn geen knoppen om pagina's van te maken. |

De aanraakmodus vereist een zender met aanraakscherm (TX15, TX16S, T18…). Kies op een scherm van 320 px breed liever hoogstens drie kolommen en korte teksten.

## Begrippenlijst

| Begrip | Uitleg |
| --- | --- |
| 2POS | Knoptype dat bij elke druk van stand wisselt. |
| 6-standenschakelaar | Zes verlichte toetsen waarvan er steeds één is ingedrukt (TX16S MK II, T16, T18). |
| App mode | Indeling van een EdgeTX-weergave: één widget over het hele scherm, zonder de EdgeTX-bovenbalk en de trims. |
| Volledig scherm | Toestand van een widget dat aanrakingen en de toetsen van de zender ontvangt. U komt er met een lange druk. |
| Bovenbalk | Strook bovenaan het scherm: toestand van de zender, tijd, widgets van de balk. |
| Aanraakmodus | Optie van EdgeTX Switcher waarmee u de vakken op het scherm kunt aanraken. |
| Globale variabele | Getal van het model, GV1 tot GV15, dat de mixen lezen. |
| Groep | Opeenvolgende knoppen die samen één instelling vormen: er is er steeds maar één aan. |
| Groepsaanduiding | Vierkant vak links van een rij: nummer van de actieve knop van de groep. |
| Logische schakelaar | Virtuele schakelaar van het model, L01 tot L64. |
| Kanaal | Signaal naar de drone, CH1 tot CH32. |
| Motor | Het script `swpage.lua`. Het leest de knoppen en bedient de uitgangen, de leds en de meldingen. |
| Footer-menu | Rij knoppen die alle pagina's gemeen hebben, zichtbaar zolang zijn schakelaar wordt vastgehouden. |
| MOMENTARY-knop | Knop van het Footer-menu die bij elke druk een korte puls geeft. |
| Uitgang | Wat een knop bedient: een logische schakelaar of een globale variabele. |
| Pagina | Een reeks functies voor de zes knoppen. |
| Sensor | Waarde die via telemetrie van de drone komt, te vinden in **Model > Telemetry**. `FM` is de vliegmodus. |
| Losse knop | Knop zonder groep: elke druk zet hem aan of uit. |
| Speciale functie | Regel van het model die een actie start. Eén ervan start de motor. |
| Statustabel | De vakken onderaan het scherm die de toestand van de kanalen tonen. |
| Sticky | Type logische schakelaar dat zijn toestand houdt. Alleen dit type kan een script bedienen. |
| SwPage, SwPgNum, SwAudio | Technische namen van de widgets: de knoppentabel, de pagina-indicator en de indicator AUDIO ON / OFF. |
| Telemetrie | Informatie die de drone naar de zender stuurt. |
| Toggle | Knoptype dat alleen aan is zolang het wordt ingedrukt. |
| Widget | Klein weergaveprogramma in een zone van het scherm. |

## Een probleem melden

Problemen, vragen en ideeën schrijft u op de projectpagina op GitHub: [github.com/edgetx-switcher/edgetx-switcher.github.io/issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues). U hebt er een gratis GitHub-account voor nodig. Schrijf in het **Engels of Frans**.

Vermeld de zender, zijn EdgeTX-versie, de versie van EdgeTX Switcher (te zien bij het tandwiel van het Footer-menu in het meegeleverde bestand), wat u deed, wat u verwachtte en wat er gebeurde. De melding van de zender, uw instellingenbestand (`/SCRIPTS/SWPAGE/<model>.txt`) en een foto van het scherm helpen veel. In de editor kopieert ⚙️ > **Een probleem melden** de nuttige gegevens voor u.

Meldingen zijn openbaar: laat alles wat persoonlijk is weg.

## Versiegeschiedenis

De geschiedenis wordt in het Engels bijgehouden: [Version history](../EN/MANUAL.md#version-history).

## Bijlage: met de hand installeren

Deze bijlage is alleen voor wie de editor niet wil gebruiken: de editor doet alles hieronder zelf.

De afbeeldingen komen van een zender van 480 x 320. De woorden tussen haakjes zijn die van een zender in het Engels. Op een zender zonder aanraakscherm vervangen het draaiwiel en de toets ENTER het aanraken.

### ① De bestanden naar de SD-kaart kopiëren

Download `EdgeTX-Switcher_v<version>.zip` van de [downloadpagina](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest). Pak het pakket uit en kopieer de inhoud naar de hoofdmap van de SD-kaart: de mappen `SCRIPTS` en `WIDGETS` komen vanzelf op hun plaats. Op de kaart houden de bestanden hun technische namen.

| Bestand | Map op de SD-kaart |
| --- | --- |
| `swpage.lua` (de motor) | `/SCRIPTS/FUNCTIONS/` |
| `swlib.lua` en de map `LANG` | `/SCRIPTS/SWPAGE/` |
| uw instellingenbestand | `/SCRIPTS/SWPAGE/` |
| widget **SwPage** (de knoppen en de tabel) | `/WIDGETS/SwPage/` |
| widget **SwPgNum** (de pagina-aanduiding) | `/WIDGETS/SwPgNum/` |
| widget **SwAudio** (de indicator AUDIO ON / OFF) | `/WIDGETS/SwAudio/` |

**Het instellingenbestand heeft precies de naam van het model.** Voor het model "TinyWhoop" heet het `TinyWhoop.txt`. In elke taal zit er een voorbeeld met uitleg bij: `LANG/EN/MODEL_EXAMPLE.txt`, `LANG/FR/MODEL_EXAMPLE.txt`…

De geluidsbestanden van de meldingen (`.wav`) horen in de geluidsmap van uw taal, bijvoorbeeld `/SOUNDS/en/`.

### ② De knoppen SW1 tot SW6 voorbereiden

Raak het EdgeTX-logo aan, dan **Model Settings**, en ga omlaag naar **Customizable switches**. Stel de zes knoppen zo in:

| Instelling | Waarde |
| --- | --- |
| Type | **2POS** |
| Group | **---** (geen) |
| Allow Lua override, onder de kleur UIT (OFF) | **aan** |
| Allow Lua override, onder de kleur ON | **aan** |

Raak in **Preflight Checks** (Pre-start Checks), deel **Schakelaars** (Switches), SW1 tot SW6 aan tot ze wit zijn. Anders stopt de zender bij elke start op een waarschuwing: EdgeTX Switcher herstelt de toestand van de knoppen.

Op een zender met een keuzeschakelaar met 6 standen is deze stap niet nodig.

### ③ De logische schakelaars voorbereiden

Elke logische schakelaar die door een knop wordt bediend, stelt u zo in: functie **Stcky** (Sticky), V1 en V2 op **---**, **Vasthouden** (Persistent) **aan**. Globale variabelen hebben geen instelling nodig.

Voeg voor de vergrendeling tijdens de vlucht toe:

- de logische schakelaar **L60**: Stcky, V1 en V2 op **---**, **Vasthouden uit**;
- een speciale functie: schakelaar **L60**, actie **No Touch**, ingeschakeld.

### ④ De motor starten

Raak in **Model Settings**, tabblad **Speciale-Funkties** (Special Functions), **+** aan, kies een vrije regel en vul die in:

| Trigger | Funktie (Function) | Waarde (Value) | Repeat | Enable |
| --- | --- | --- | --- | --- |
| **ON** | **Lua Script** | **swpage** | **On** | **aan** |

![Links de speciale functie, rechts de zes knoppen van stap ②](img/install_model.png)

### ⑤ De widgets plaatsen

Geef de knoppen een eigen scherm: uw andere schermen veranderen niet.

![Het menu UI Setup, dan het tabblad + en de knop Add Screen](img/install_screen1.png)

- **1** en **2**: raak linksboven het EdgeTX-logo aan, dan **UI Setup**.
- **3** en **4**: raak het tabblad **+** aan, dan **Add Screen**. De instellingen van het nieuwe scherm gaan open.

![De indeling Full screen, dan de drie instellingen die uit moeten](img/install_screen2.png)

- **5**: raak de tekening naast **Layout** aan en kies **Full screen**.
- **6**: zet **Flight mode**, **Sliders** en **Trims** uit. Laat **Info** (Top bar) aan.
- **7**: raak **Setup widgets** aan, dan het kader.

![Het widget SwPage, dan het tabblad van de bovenbalk](img/install_screen3.png)

- **8**: kies **SwPage**. Raak het EdgeTX-logo aan om terug te gaan naar de instellingen.
- **9** en **10**: raak het eerste tabblad aan, dat van de bovenbalk (Top Bar), dan **Setup widgets**.

![Een vrij vak van de balk, dan het widget SwPgNum](img/install_bar.png)

- **11**: raak een vrij vak aan. Biedt de zender "Widget wissen" (Remove widget) aan, dan is het vak bezet, ook als het leeg lijkt: probeer het volgende.
- **12**: kies **SwPgNum**, de pagina-indicator. Doe hetzelfde met **SwAudio** in een ander vak als uw bestand een regel `MUTE` heeft: het toont wanneer de aankondigingen uit staan.

Ga terug naar het hoofdscherm en veeg naar het nieuwe scherm (of toets PAGE).

![De knoppen, met de twee indicatoren in de bovenbalk](img/install_done.png)

### ⑥ De gebruikte trims vrijmaken

Een trim die bladert of het Footer-menu toont, mag zijn stick niet meer verstellen. Schakel deze trims uit in de **vliegfasen** van het model. EdgeTX Switcher kan ze blijven gebruiken.

> ⚠️ De uitgeschakelde trim trimt zijn stick niet meer. Op een FPV-drone (Betaflight, iNav) worden trims tijdens de vlucht niet gebruikt: het maakt geen verschil. Gebruik op een vliegtuig, zweefvliegtuig of helikopter de sticktrims niet voor EdgeTX Switcher.
