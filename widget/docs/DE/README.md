# EdgeTX Switcher — Deutsch

> Diese Kurzanleitung wurde mit KI-Unterstützung übersetzt und nicht von Muttersprachlern geprüft. Die vollständigen Handbücher gibt es auch auf Deutsch ([Benutzerhandbuch](MANUAL.md), [Editor](EDITOR.md)); im Zweifel gelten Englisch und Französisch.

Mehrere Funktionsseiten für die sechs beleuchteten Tasten SW1 bis SW6 Ihrer EdgeTX-Farbfernsteuerung und ein grafischer Editor (EdgeTX Switcher Config), um sie am Computer, Smartphone oder Tablet einzurichten. Frei und quelloffen (GPL-3.0). In der Praxis erprobt an einer RadioMaster TX15 MAX (EdgeTX 2.12.5).

🔒 **Ihre Dateien und Einstellungen verlassen Ihr Gerät nie.** Es wird nichts über das Internet gesendet. Die Adresse des Editors wird nur einmal gebraucht, um ihn zu laden; danach arbeitet er ohne Verbindung: https://edgetx-switcher.github.io/

## 1. Den Editor installieren (nur einmal)

Öffnen Sie **https://edgetx-switcher.github.io/** und folgen Sie den Schritten für Ihr Gerät:

- **Computer (Chrome oder Edge)**: Installationssymbol rechts in der Adressleiste oder Browsermenü → „Seite als App installieren“.
- **Android (Chrome)**: Menü ⋮ → „App installieren“.
- **iPhone und iPad (Safari)**: Teilen → „Zum Home-Bildschirm“. Einschränkung von Apple: Safari kann nicht auf die SD-Karte schreiben. Der Editor lädt die Dateien dann herunter; kopieren Sie sie mit der App „Dateien“ oder einem Computer auf die Karte.
- **Mac (Safari 17 oder neuer)**: Menü Ablage → „Zum Dock hinzufügen“.
- Firefox installiert keine Webseiten: Nutzen Sie die Offline-Version (`EdgeTX-Switcher-Config-App_v<Version>.zip`) von der [Download-Seite](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest).

> ⚠️ **Haben Sie die Seite aus Facebook, Messenger oder einer anderen App geöffnet?** Von dort lässt sich der Editor nicht installieren. Tippen Sie auf **⋮** und dann auf **In externem Browser öffnen**, oder kopieren Sie die Adresse in Chrome (Safari auf dem iPhone).

## 2. Auf der Fernsteuerung installieren

Der Editor macht die ganze Installation selbst: An der Fernsteuerung ist nichts einzustellen. ([Installation auf der Fernsteuerung](MANUAL.md#installation-auf-der-fernsteuerung))

1. Schließen Sie die Fernsteuerung per USB an (Modus **USB Speicher (SD)**), tippen Sie auf **Neues Projekt** und wählen Sie die Fernsteuerung: Der Editor kopiert ihre Dateien auf Ihr Gerät.
2. Öffnen Sie Ihr Projekt in EdgeTX Switcher Config, bereiten Sie Ihre Tasten vor und wählen Sie dann **Speichern · Exportieren > Speichern**.
3. Beim ersten Mal wählen Sie, wohin EdgeTX Switcher **auf der Fernsteuerung** kommt (siehe Bild), und bestätigen Sie.
4. Schließen Sie die Fernsteuerung per USB an (Modus **USB Speicher (SD)**), dann **Speichern · Exportieren > Eine Kopie exportieren nach…**, und wählen Sie die Fernsteuerung. Der Editor liest zuerst ihre Einstellungen: Verhindert etwas die Installation, sagt er, was zu ändern ist, und schreibt nichts.
5. Am Ende der Kopie sagt der Editor, auf welchem Bildschirm der Fernsteuerung Ihre Tasten sind. Werfen Sie die Fernsteuerung aus, ziehen Sie sie ab, wischen Sie zu diesem Bildschirm und fahren Sie mit [Prüfen](MANUAL.md#-prüfen) fort.

Sie möchten den Editor nicht verwenden? Siehe [Anhang: Installation von Hand](MANUAL.md#anhang-installation-von-hand).

## Vor dem Fliegen

⚠️ Testen Sie immer am Boden und ohne Propeller. Lassen Sie das Scharfschalten (Arming) auf einem physischen Schalter der Fernsteuerung. Der Modus für den 6-Positionen-Wähler ist experimentell.

## Hilfe

- Vollständige Handbücher: [Benutzerhandbuch](MANUAL.md) · [Editor-Handbuch](EDITOR.md)
- Maßgeblich: [English — User manual](../EN/MANUAL.md) · [English — Editor manual](../EN/EDITOR.md) · [Français — Manuel d’utilisation](../FR/MANUAL.md) · [Français — Manuel de l’éditeur](../FR/EDITOR.md)
- Probleme, Ideen und Berichte zu anderen Fernsteuerungen: Seite [Issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues/new/choose) (bitte auf Englisch oder Französisch schreiben).
