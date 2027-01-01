# EdgeTX Switcher — Nederlands

> Deze beknopte handleiding is met hulp van AI vertaald en niet door een moedertaalspreker nagelezen. De volledige handleidingen bestaan ook in het Nederlands ([gebruik](MANUAL.md), [editor](EDITOR.md)); bij twijfel gelden het Engels en het Frans.

Meerdere pagina’s met functies voor de zes verlichte knoppen SW1 tot SW6 van uw EdgeTX-kleurenzender, en een visuele editor (EdgeTX Switcher Config) om ze in te stellen vanaf een computer, telefoon of tablet. Vrij en open source (GPL-3.0). Echt getest op een RadioMaster TX15 MAX (EdgeTX 2.12.5).

🔒 **Uw bestanden en instellingen verlaten uw apparaat nooit.** Er wordt niets via internet verstuurd. Het adres van de editor wordt maar één keer gebruikt om hem op te halen; daarna werkt hij zonder verbinding: https://edgetx-switcher.github.io/

## 1. De editor installeren (eenmalig)

Open **https://edgetx-switcher.github.io/** en volg de stappen voor uw apparaat:

- **Computer (Chrome of Edge)**: installatiepictogram rechts in de adresbalk, of browsermenu → „Pagina installeren als app”.
- **Android (Chrome)**: menu ⋮ → „App installeren”.
- **iPhone en iPad (Safari)**: Deel → „Zet op beginscherm”. Beperking van Apple: Safari kan niet naar de SD-kaart schrijven. De editor downloadt de bestanden dan; kopieer ze naar de kaart met de app Bestanden of met een computer.
- **Mac (Safari 17 of nieuwer)**: menu Bestand → „Voeg toe aan Dock”.
- Firefox installeert geen webpagina’s: gebruik de offlineversie (`EdgeTX-Switcher-Config-App_v<versie>.zip`) van de [downloadpagina](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest).

> ⚠️ **Hebt u de pagina geopend vanuit Facebook, Messenger of een andere app?** Daar kan de editor niet worden geïnstalleerd. Raak **⋮** aan en dan **Openen in externe browser**, of kopieer het adres naar Chrome (Safari op een iPhone).

## 2. Op de zender installeren

De editor doet de hele installatie zelf: op de zender hoeft u niets in te stellen. ([Installeren op de zender](MANUAL.md#installeren-op-de-zender))

1. Sluit de zender aan via USB (modus **USB Storage (SD)**), raak **Nieuw project** aan en kies de zender: de editor kopieert de bestanden ervan naar uw apparaat.
2. Open uw project in EdgeTX Switcher Config, bereid uw knoppen voor en kies dan **Opslaan · Exporteren > Opslaan**.
3. Kies de eerste keer waar EdgeTX Switcher **op de zender** komt (zie de afbeelding) en bevestig.
4. Sluit de zender aan via USB (modus **USB Storage (SD)**), dan **Opslaan · Exporteren > Een kopie exporteren naar…**, en kies de zender. De editor leest eerst de instellingen ervan: als iets de installatie verhindert, zegt hij wat er moet veranderen en schrijft hij niets.
5. Aan het einde van de kopie zegt de editor op welk scherm van de zender uw knoppen staan. Werp de zender uit, koppel hem los, veeg naar dat scherm en ga verder met [Controleren](MANUAL.md#-controleren).

Wilt u de editor niet gebruiken? Zie [Bijlage: met de hand installeren](MANUAL.md#bijlage-met-de-hand-installeren).

## Voor het vliegen

⚠️ Test altijd op de grond, zonder propellers. Houd het armeren op een fysieke schakelaar van de zender. De modus met 6-standenkiezer is experimenteel.

## Hulp

- Volledige handleidingen: [Gebruikershandleiding](MANUAL.md) · [Handleiding van de editor](EDITOR.md)
- Referentie: [English — User manual](../EN/MANUAL.md) · [English — Editor manual](../EN/EDITOR.md) · [Français — Manuel d’utilisation](../FR/MANUAL.md) · [Français — Manuel de l’éditeur](../FR/EDITOR.md)
- Problemen, ideeën en meldingen over andere zenders: pagina [Issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues/new/choose) (schrijf in het Engels of Frans).
