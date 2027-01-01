# EdgeTX Switcher — Benutzerhandbuch

Version 0.7.5

> Dieses Handbuch wurde mit KI-Unterstützung übersetzt und nicht von Muttersprachlern geprüft. Im Zweifel gelten die Handbücher auf [Englisch](../EN/MANUAL.md) und [Französisch](../FR/MANUAL.md). Die Namen der EdgeTX-Menüs bleiben englisch; im Kapitel zur Installation stehen sie in der Sprache der Fernsteuerung, das Englische in Klammern.

![Die sechs Tasten der Fernsteuerung und ihre Seite auf dem Bildschirm](../img/radio.png)

**EdgeTX Switcher gibt den sechs beleuchteten Tasten SW1 bis SW6 Ihrer Fernsteuerung mehrere Leben.** Jede Seite des Bildschirms weist ihnen neue Funktionen zu: Flugmodi, Gasbegrenzer, LEDs der Drohne, Pieptöne … Die LEDs der Tasten übernehmen die Farben der angezeigten Seite, und eine Tabelle unten auf dem Bildschirm zeigt den Zustand des Modells auf einen Blick.

**Inhalt**

1. [Auf einen Blick](#auf-einen-blick)
2. [Installation auf der Fernsteuerung](#installation-auf-der-fernsteuerung)
3. [Der Bildschirm](#der-bildschirm)
4. [Die Tasten](#die-tasten)
5. [Seiten umblättern](#seiten-umblättern)
6. [Das Footer-Menü](#das-footer-menü)
7. [Sperre im Flug](#sperre-im-flug)
8. [Bestätigung per Telemetrie](#bestätigung-per-telemetrie)
9. [Touch-Modus](#touch-modus)
10. [Fernsteuerungen mit 6-Stufen-Wahlschalter](#fernsteuerungen-mit-6-stufen-wahlschalter)
11. [Einrichten](#einrichten)
12. [Referenz der Einstellungsdatei](#referenz-der-einstellungsdatei)
13. [Meldungen und Fehlersuche](#meldungen-und-fehlersuche)
14. [Sicherheit](#sicherheit)
15. [Kompatible Fernsteuerungen](#kompatible-fernsteuerungen)
16. [Glossar](#glossar)
17. [Ein Problem melden](#ein-problem-melden)
18. [Versionsverlauf](#versionsverlauf)
19. [Anhang: Installation von Hand](#anhang-installation-von-hand)

## Auf einen Blick

| | |
| --- | --- |
| 📄 **Bis zu 15 Seiten** | Jede Seite gibt den sechs Tasten SW1 bis SW6 eine neue Rolle. |
| 💡 **Sprechende LEDs** | Jede Taste leuchtet Seite für Seite in der Farbe ihrer Funktion. |
| 🔊 **Sprachansagen** | Die Fernsteuerung sagt die gewählte Einstellung und die Seitennummer an. |
| 📊 **Eine Statustabelle** | Unten auf dem Bildschirm steht der Zustand wichtiger Kanäle in klaren Worten: scharf, Flugmodus, Videoleistung … |
| ⬅️➡️ **Das Footer-Menü** | Eine zusätzliche Tastenreihe, immer dieselbe, die beim Halten eines Schalters erscheint. Sie blättert unter anderem die Seiten um. |
| 🔒 **Sperre im Flug** | Sobald die Drohne scharf ist, lassen sich Tasten und Touchscreen sperren. |
| 👆 **Touch-Modus** | Auf Wunsch lassen sich die Tasten auch auf dem Bildschirm antippen; obere Leiste und Trimmungen werden neu gezeichnet. |
| 🎛️ **Der 6-Stufen-Wahlschalter** | Bei TX16S MK II, T16 und T18 ersetzen seine sechs Stellungen SW1 bis SW6. |
| ✏️ **Ein grafischer Editor** | Alles wird am Computer oder Smartphone eingerichtet, mit Blick auf den Bildschirm der Fernsteuerung. Der Editor kann auch das Skript installieren und das EdgeTX-Modell auf der SD-Karte ergänzen. |

EdgeTX Switcher ist frei und quelloffen. Es läuft auf Fernsteuerungen mit Farbbildschirm ab EdgeTX 2.12, die die Funktionstasten SW1 bis SW6 oder einen 6-Stufen-Wahlschalter haben. Entwickelt wurde es auf der RadioMaster TX15 und TX15 MAX.

> **Was es nicht tut.** EdgeTX Switcher fliegt die Drohne nicht selbst: Es steuert logische Schalter und globale Variablen Ihres Modells. Das Modell verwendet sie dann in seinen Mischern, Flugphasen oder Spezialfunktionen.

## Installation auf der Fernsteuerung

Der Editor macht die ganze Installation selbst: An der Fernsteuerung ist nichts einzustellen. Die Installation erfolgt einmal je Modell.

> ⚠️ **Bevor Sie anfangen**: Sichern Sie Ihr Modell, nehmen Sie für jeden Test die Propeller ab und prüfen Sie, dass auf der Fernsteuerung EdgeTX 2.12 oder neuer läuft.

1. Öffnen Sie **https://edgetx-switcher.github.io/** in Chrome oder Edge, am Computer oder auf einem Android-Smartphone, und [installieren Sie den Editor](EDITOR.md#den-editor-installieren).
2. Schließen Sie die Fernsteuerung per USB an (Modus **USB Speicher (SD)**), tippen Sie auf **Neues Projekt** und wählen Sie die Fernsteuerung: Der Editor kopiert ihre Dateien auf Ihr Gerät.
3. Öffnen Sie Ihr Projekt in EdgeTX Switcher Config, bereiten Sie Ihre Tasten vor und wählen Sie dann **Speichern · Exportieren > Speichern**.
4. Beim ersten Mal wählen Sie, wohin EdgeTX Switcher **auf der Fernsteuerung** kommt (siehe Bild), und bestätigen Sie.
5. Schließen Sie die Fernsteuerung per USB an (Modus **USB Speicher (SD)**), dann **Speichern · Exportieren > Eine Kopie exportieren nach…**, und wählen Sie die Fernsteuerung. Der Editor liest zuerst ihre Einstellungen: Verhindert etwas die Installation, sagt er, was zu ändern ist, und schreibt nichts.
6. Am Ende der Kopie sagt der Editor, auf welchem Bildschirm der Fernsteuerung Ihre Tasten sind. Werfen Sie die Fernsteuerung aus, ziehen Sie sie ab, wischen Sie zu diesem Bildschirm und fahren Sie mit [Prüfen](#-prüfen) fort.

Der Editor kopiert die Dateien, stellt die Tasten SW1 bis SW6 und die logischen Schalter ein, startet den Motor, fügt den Bildschirm der Tasten und die Anzeigen hinzu und gibt die benutzten Trimmungen frei.

![Der Teil „Auf der Fernsteuerung“ des Fensters: der Bildschirm der Tasten und die obere Leiste](img/install_editor.png)

- **Bildschirm der Tasten**: Tippen Sie auf die gewünschte Nummer. Er kommt nach Ihren Bildschirmen, wenn Sie keine andere wählen. Ihre Bildschirme behalten ihren Inhalt; die folgenden rücken um eine Nummer weiter.
- **Obere Leiste**: Die Seitenanzeige und die Anzeige AUDIO ON / OFF brauchen je einen Platz. Reicht der Platz nicht, sagt das Fenster, wie viele Plätze nötig und wie viele frei sind: Tippen Sie in der Leiste auf ein Element, um es zu entfernen, oder wählen Sie eine Anzeige ab.

Sie möchten den Editor nicht verwenden? Siehe [Anhang: Installation von Hand](#anhang-installation-von-hand).

### ✅ Prüfen

1. Starten Sie die Fernsteuerung neu: Die Tabelle erscheint, und die obere Leiste zeigt beim mitgelieferten Beispiel „1/5“.
2. Halten Sie SF und drücken Sie SW6: Die Seite wechselt mit ihren Texten und LEDs.
3. Drücken Sie jede Taste: Ihr Feld und ihre LED ändern sich, und die Ausgänge folgen.
4. Schalten Sie die Fernsteuerung aus und wieder ein: Die Tasten nehmen ihren Zustand wieder an.

### Wenn anstelle der Tasten eine Meldung erscheint

Nichts ist kaputt: Die Meldung sagt, was noch zu tun ist. Sie erscheint, wenn bei einer Installation von Hand ein Schritt fehlt, wenn danach an der Fernsteuerung eine Einstellung geändert wurde oder wenn die Kopie unterbrochen wurde. Mit dem Editor: Exportieren Sie erneut auf die Fernsteuerung, er setzt das Fehlende wieder ein. Ohne den Editor: Folgen Sie dieser Tabelle.

![Zwei Meldungen: der einzustellende Bildschirm und der nicht gestartete Motor](img/install_check.png)

| Sie sehen | Grund | Abhilfe |
| --- | --- | --- |
| „Dieser Bildschirm ist einzustellen“ | Flugphase, Schieber oder Trimmungen werden noch angezeigt, oder das Layout hat mehrere Rahmen. | Schritt ⑤, Punkte **5** und **6**. |
| „EdgeTX Switcher ist nicht gestartet“, „-/-“ oder „AUDIO -“ in der Leiste | Die Spezialfunktion fehlt oder ist nicht eingeschaltet. Vor Schritt ④ ist das normal. | Schritt ④. Ist er schon erledigt, starten Sie die Fernsteuerung neu. |
| „EdgeTX Switcher ist angehalten“ und „Datei fehlt“ | Das Modell hat noch keine Datei, oder die Datei trägt nicht den Namen des Modells. | Schritt ①. |
| „EdgeTX Switcher ist angehalten“ und eine Zeilennummer, „ERR“ in der Leiste | Eine Zeile der Datei ist falsch. | Korrigieren Sie diese Zeile, oder öffnen Sie die Datei im Editor: Er zeigt die Zeile. |
| Eine Warnung, die beim Start SW1 bis SW6 nennt | Die Fernsteuerung prüft noch die Stellung der Tasten. | Schritt ②, **Vorflug-Checkliste**. |
| Gar keine Taste | Sie sind auf einem anderen Bildschirm. | Wischen Sie zum Bildschirm der Tasten (oder Taste PAGE). |

## Der Bildschirm

EdgeTX Switcher füllt einen ganzen Bildschirm der Fernsteuerung. Oben stehen die Tasten der Seite, unten die Statustabelle.

![Der Bildschirm von EdgeTX Switcher mit nummerierten Elementen](../img/screen.png)

| | Element | Was es zeigt |
| --- | --- | --- |
| ① | **Seitenanzeige** | Die angezeigte Seite und die Zahl der Seiten: „3/5“. Sie bleibt auf jedem Bildschirm der Fernsteuerung in der oberen Leiste sichtbar. |
| ② | **Gruppenanzeige** | Die Nummer der aktiven Taste der Gruppe auf einem Hintergrund in ihrer Farbe. |
| ③ | **Aktive Taste** | Ihr Feld ist in ihrer Farbe umrahmt oder gefüllt. |
| ④ | **Gruppe über zwei Reihen** | Der gepunktete Rand zeigt, dass die Gruppe in der nächsten Reihe weitergeht. |
| ⑤ | **Einzeltaste** | Ein auf beiden Seiten abgerundetes Feld, von den Nachbarn abgesetzt. |
| ⑥ | **Statustabelle** | Der Zustand wichtiger Kanäle, auf jeder Seite gleich. Ein farbiger Rahmen oder Hintergrund weist auf einen Zustand hin, den man im Auge behalten sollte. Auf Wunsch zeigt ein Häkchen oder ein Kreuz, ob die Drohne [diesen Zustand bestätigt](#bestätigung-per-telemetrie). |

An der Fernsteuerung sind die sechs Tasten von 1 bis 6 nummeriert: Es sind die EdgeTX-Tasten SW1 bis SW6.

Auf dem Bildschirm stehen die Tasten in zwei Reihen: SW1 bis SW3 oben, SW4 bis SW6 darunter. Jede Seite kann eine andere Anordnung wählen, bis zu sechs Tasten in einer einzigen Reihe.

**Die Form der Felder lesen.** Die Tasten einer Gruppe sind verbunden: Die Gruppe beginnt mit einem runden Rand, ihre Tasten sind durch gepunktete Linien getrennt, und sie endet mit einem runden Rand. Eine Einzeltaste ist auf beiden Seiten rund.

## Die Tasten

### Drei Arten zu reagieren

Jede Taste gehört zu einer Gruppe oder steht allein. Davon hängt ab, was ein Druck bewirkt.

| Art | Ein Druck | Ein weiterer Druck auf die aktive Taste |
| --- | --- | --- |
| 🔘 **RADIO-Gruppe** | Die Taste geht an, die vorige geht aus. Eine Taste ist immer an. | Nichts ändert sich, die Ansage wird wiederholt. |
| 🔲 **EXCLUSIVE-Gruppe** | Die Taste geht an, die vorige geht aus. | Die Taste geht aus: Keine Taste der Gruppe ist mehr an. |
| ⏻ **Einzeltaste** | Die Taste geht an. | Die Taste geht aus. |

Eine RADIO-Gruppe passt zu einer Einstellung mit mehreren Stufen, etwa einem Gasbegrenzer mit 20, 60 oder 100 %. Eine Einzeltaste passt zu einer Ein/Aus-Funktion wie dem Piepser der Drohne.

![Drei Arten, die sechs Tasten in Gruppen aufzuteilen](../EN/img/groups.png)

Eine Gruppe verbindet 2 bis 6 aufeinanderfolgende Tasten. Ausgänge und LEDs reagieren sofort. Zwei gleichzeitig gedrückte Tasten werden beide berücksichtigt.

### Die LEDs

Die LEDs zeigen immer die angezeigte Seite.

| Die Taste ist … | Ihre LED |
| --- | --- |
| an | nimmt ihre „ON“-Farbe an |
| aus | nimmt ihre „OFF“-Farbe oder die Ruhefarbe der Fernsteuerung an |
| auf dieser Seite unbenutzt | bleibt dunkel |

### Die Ansagen

Bei jedem Druck sagt die Fernsteuerung die gewählte Einstellung nach kurzer Verzögerung an. Wechseln Sie innerhalb einer Gruppe schnell von Taste zu Taste, wird nur die letzte angesagt. Ein Schalter der Fernsteuerung kann alle Ansagen stummschalten.

### Umblättern ändert nichts

Jede Seite behält ihre Einstellungen, ob sie angezeigt wird oder nicht. Steht der Gasbegrenzer auf Seite 1 auf 60 %, bleibt er bei 60 %, wenn Sie auf Seite 4 die Lautstärke einstellen.

### Beim Einschalten

Die Tasten nehmen den Zustand vom Ausschalten wieder an. Seite 1 wird angezeigt. Eine Taste ohne Gedächtnis beginnt in ihrem Startzustand.

## Seiten umblättern

Am einfachsten geht es mit den Pfeilen des Footer-Menüs:

1. **Halten Sie den Schalter SF** gedrückt. Das Footer-Menü erscheint unten auf dem Bildschirm.
2. **Drücken Sie SW6** ➡️ für die nächste Seite oder **SW1** ⬅️ für die vorige.
3. **Lassen Sie SF los.** Die Tasten steuern wieder die angezeigte Seite.

Die Seiten laufen im Kreis: Nach der letzten kommt die erste. Die Seitenanzeige folgt, die LEDs nehmen sofort die Farben der neuen Seite an, und die Fernsteuerung sagt ihre Nummer an.

> 💡 **Andere Bedienelemente können umblättern**, statt der Pfeile oder zusätzlich: eine Trimmung, ein Taster oder ein logischer Schalter, bis zu sechs je Richtung. Sie wählen sie mit den Parametern `PAGE_PREV` und `PAGE_NEXT` (siehe Referenz). Umblättern geht von jedem Bildschirm der Fernsteuerung aus. Ohne Auswahl wird keine Trimmung benutzt: Eine hier gewählte Trimmung trimmt ihren Knüppel nicht mehr. Bei Flugzeug, Segler oder Hubschrauber bleiben Sie besser bei den Pfeilen des Footer-Menüs.

## Das Footer-Menü

Das Footer-Menü ist eine zusätzliche Tastenreihe, auf jeder Seite dieselbe. Es funktioniert wie die Umschalttaste einer Tastatur: Es bleibt sichtbar, **solange Sie seinen Schalter halten**, und verschwindet beim Loslassen.

![Das Footer-Menü unten auf dem Bildschirm](../EN/img/footer.png)

Solange es angezeigt wird:

- nimmt es unten den Platz der Statustabelle ein;
- bleiben die Tasten der Seite oben unverändert sichtbar;
- steuern SW1 bis SW6 die Tasten des Menüs, und ihre LEDs nehmen dessen Farben an.

### Das mitgelieferte Menü

| Taste | Symbol | Aufgabe |
| --- | --- | --- |
| SW1 | ⬅️ | Vorige Seite. |
| SW4 | ⚙️ | Frei für eigene Einstellungen. |
| SW5 | 🔒 | Schloss der Sperre im Flug. |
| SW6 | ➡️ | Nächste Seite. |

In der mitgelieferten Datei erscheint das Menü, solange der Schalter **SF** gehalten oder eine der senkrechten Trimmungen T2 und T3 in eine beliebige Richtung gedrückt wird. Sie können andere Bedienelemente wählen, bis zu sechs: Sie müssen beim Loslassen von selbst zurückgehen (Taster, Trimmung oder logischer Schalter).

### Zwei Arten von Tasten

- **MOMENTARY-Taste**: Jeder Druck gibt einen kurzen Impuls, dann löst sich die Taste von selbst. In Ruhe ist ihr Feld gepunktet. Die Pfeile sind MOMENTARY-Tasten.
- **Einzeltaste**: Jeder Druck schaltet sie ein oder aus, und ihr Zustand bleibt erhalten, wenn das Menü verschwindet. Das Schloss ist eine Einzeltaste.

### Warnungen bleiben sichtbar

Ein blinkendes Statusfeld wie „ARMED“ bleibt über dem Footer-Menü an seinem gewohnten Platz sichtbar. So entgeht Ihnen keine Warnung.

## Sperre im Flug

Im Flug kann ein versehentlicher Tastendruck eine Einstellung ändern. Die Sperre verhindert das.

![Die gesperrte Fernsteuerung im Flug](../EN/img/lock.png)

### So funktioniert es

Die Fernsteuerung sperrt, wenn **die Drohne scharf ist** und **das Schloss geschlossen ist** 🔒. Das Schloss schließt sich bei jedem Einschalten.

Während der Sperre:

- haben SW1 bis SW6 keine Wirkung, weder auf den Seiten noch im Footer-Menü;
- ist der Touchscreen abgeschaltet; im Touch-Modus bleibt das Widget im Vollbild, reagiert aber weder auf Berührung noch auf Tasten;
- steht das Wort **GESPERRT** rot in der Mitte des Bildschirms;
- haben die in `PAGE_PREV`, `PAGE_NEXT` und für das Footer-Menü gewählten Trimmungen keine Wirkung mehr; die übrigen, zum Fliegen benutzten Trimmungen bleiben bei EdgeTX;
- blättern die übrigen Bedienelemente von `PAGE_PREV` und `PAGE_NEXT` (Taster, logischer Schalter) weiter um, und der Schalter des Footer-Menüs zeigt es weiter an.

**Entschärfen entsperrt immer alles.** Das Schloss bleibt geschlossen: Beim nächsten Schärfen sperrt es wieder.

### Ohne Sperre fliegen

Halten Sie vor dem Schärfen SF und drücken Sie **SW5**: Das Schloss öffnet sich 🔓. Im Flug lässt es sich nicht öffnen, da die Tasten gesperrt sind.

> ℹ️ Die Tasten SYS, MDL, TELE, PAGE und RTN sowie das Rollrad kann EdgeTX Switcher nicht sperren. EdgeTX hat eine eigene Sperre: Schalten Sie in **Radio Setup** **Key lock (SYS+MDL hold)** ein und halten Sie dann SYS und MDL zusammen, um zu sperren oder zu entsperren.

## Bestätigung per Telemetrie

Die Statustabelle zeigt, was die Fernsteuerung **verlangt**. Mit Telemetrie kann sie auch zeigen, ob die Drohne es **getan** hat: Der Flugregler kann etwa das Schärfen verweigern, obwohl der Schalter in Stellung ist.

![Zwei Statustabellen: Schärfen bestätigt, Schärfen nicht bestätigt](../EN/img/telemetry.png)

| Zeichen | Bedeutung | Ton |
| --- | --- | --- |
| Grünes Häkchen | Die Drohne bestätigt den verlangten Zustand. | Keiner. |
| Rotes Kreuz | Die Drohne hat ihn nach der Frist nicht bestätigt (3 Sekunden, wenn nichts anderes eingestellt ist). | Eine einzige Ansage: „Telemetriefehler“ oder Ihre eigene. |
| Kein Zeichen | Nichts wird geprüft: Antwort steht aus, Drohne aus oder ein Zustand, zu dem die Drohne nichts sagt. | Keiner. |

Auch ein Kanal ohne Feld in der Statustabelle lässt sich prüfen: Die Ansage ist dann das einzige Zeichen.

### Was die Drohne bestätigen kann

Die Antwort kommt von einem **Telemetriesensor** des Modells. Der Sensor `FM` (Flugmodus), den Betaflight und INAV über einen ELRS- oder Crossfire-Empfänger senden, reicht für das Wichtigste:

| Zustand | Von `FM` bestätigt |
| --- | --- |
| Schärfen | Ja. |
| Flugmodi Angle, Horizon und Acro | Ja. |
| Airmode | Nur in Acro: In Angle und Horizon sagt die Drohne nichts dazu. |
| Turtle-Modus, Piepser, Leistung, PIT-Modus | Nicht mit Betaflight. |

### Was gebraucht wird

1. **An der Drohne**: eingeschaltete Telemetrie. In Betaflight ist es die Funktion **Telemetry** im Reiter Configuration.
2. **An der Fernsteuerung**: der Sensor `FM` unter **Modell > Telemetry**. Der Editor fügt ihn dem Modell hinzu; ohne Editor starten Sie die Sensorsuche bei eingeschalteter Drohne.
3. **Mit ELRS**: ein ausreichendes **Telem Ratio**, zum Beispiel 1:8 oder 1:16. Je niedriger es ist, desto später kommt die Antwort: Verlängern Sie die Frist entsprechend. Die Einstellung **Race** stoppt die Telemetrie nach dem Schärfen: Das Schärfen könnte dann nie bestätigt werden.
4. **In der Datei**: der Abschnitt [`[TELEMETRY]`](#telemetry-bestätigung-per-telemetrie), vom Editor oder von Hand geschrieben.

Der Sensor hat nach dem Verbindungsaufbau mindestens 10 Sekunden Zeit für seinen ersten Wert: Das Einschalten der Drohne löst keine Ansage aus. Bei Verbindungsverlust verschwinden die Zeichen ohne Ansage: EdgeTX meldet ihn bereits. Fehleransagen folgen dem Schalter `MUTE`.

> ⚠️ Ein grünes Häkchen bedeutet, dass der Flugregler diesen Zustand meldet. Es ersetzt nicht die Kontrolle vor dem Flug.

## Touch-Modus

Auf Wunsch lassen sich die Tasten der Seite auch auf dem Bildschirm antippen. Der Touch-Modus wird je Modell mit `TOUCH = ON` eingeschaltet. Er braucht eine Fernsteuerung mit Touchscreen: TX15, TX16S, T18 …

![Touch-Modus: der übliche Bildschirm, dann Touch eingeschaltet](../EN/img/touch_normal.png)

### So funktioniert es

EdgeTX gibt Berührungen nur dann an ein Widget weiter, wenn es den Bildschirm im Vollbildmodus füllt. EdgeTX Switcher nutzt daher das Layout **App mode** von EdgeTX: Das Widget steht allein auf der Ansicht und zeichnet die obere Leiste und auf Wunsch die Trimmungen selbst.

- **Ohne jede Geste** sieht der Bildschirm aus wie gewohnt, und die Tasten SW1 bis SW6 funktionieren normal. Bei der ersten Anzeige erinnert ein Hinweis daran, dass ein langer Druck Touch einschaltet.
- **Ein langer Druck auf den Bildschirm (etwa 1 Sekunde)** schaltet Touch ein. Im Feld der Seitennummer erscheint eine gelbe umgeknickte Ecke.
- **RTN halten** schaltet Touch aus. SYS, MDL und TELE schalten es ebenfalls aus: Ab dem nächsten Druck reagiert die Fernsteuerung.

![Touch eingeschaltet: gelbe umgeknickte Ecke, berührtes Feld umrahmt](../EN/img/touch_active.png)

| Geste oder Taste | Wirkung |
| --- | --- |
| Ein Feld antippen | Druck auf diese Taste. Das Feld wird beim Berühren umrahmt; die Aktion erfolgt beim Loslassen, mit kurzer Vibration. |
| Finger nach links / nach rechts ziehen | Nächste Seite / vorige Seite. |
| PAGE >, PAGE <, Rollrad | Nächste oder vorige Seite. |
| SYS, MDL, TELE, RTN halten | Verlässt den Touch-Modus. |

Die Geste ist nach jedem Wechsel der Ansicht und jedem Neustart zu wiederholen: EdgeTX merkt sich den Vollbildmodus nicht.

**Während der Sperre im Flug** bleibt das Widget im Vollbild, reagiert aber auf nichts mehr: weder Berührung noch Tasten. Die gelbe Ecke verschwindet.

### Die obere Leiste

EdgeTX Switcher zeichnet die obere Leiste an denselben Stellen und in denselben Größen wie EdgeTX. Der kleine EdgeTX-Knopf oben links bleibt sichtbar. Die Zonen werden im Abschnitt `[TOPBAR]` gewählt oder im Editor, der die echte obere Leiste des Modells übernehmen kann.

| Zone | Was sie zeigt |
| --- | --- |
| `PAGE` | Die Seitennummer, und die umgeknickte Ecke, wenn Touch eingeschaltet ist. |
| `TIME` | Uhrzeit und Datum der Fernsteuerung. |
| `RADIO` | Die Empfangsbalken und der Akku der Fernsteuerung. |
| `VALUE` | Ein EdgeTX-Wert: Spannung, Telemetrie (RSSI, LQ, RxBt …), Kanal. |
| `TIMER` | Ein Timer des Modells, 1 bis 3. |
| `TEXT` | Ein fester Text in der gewählten Farbe. |
| `SWITCH` | Der Zustand eines Schalters: Text und Farbe für ON, Text und Farbe für OFF. |

Die Breite einer Zone wird in Einheiten der oberen EdgeTX-Leiste gezählt: Die Leiste hat 6 auf einem 480 px breiten Bildschirm, 5 bei 320 px und 7 bei 800 px.

### Die Trimmungen

Mit `TRIMS = ON` werden die vier Trimmungen an ihrem gewohnten Platz gezeichnet, nach den Werten des Modells. Der Inhalt ist dann etwas kleiner.

### Touch-Modus installieren

Anstelle von Schritt ⑤ der Installation:

1. Tippen Sie auf das EdgeTX-Logo, dann auf **UI Setup**, auf den Reiter **+** und auf **Neue Seite** (Add Screen).
2. **Layout**: Wählen Sie **App mode**.
3. Setzen Sie das Widget **SwPage** in die einzige Zone. Die Widgets SwPgNum und SwAudio werden nicht gebraucht: Die Zonen `PAGE` und `SWITCH` ersetzen sie.
4. Setzen Sie in der Datei `TOUCH = ON` und, um die Trimmungen zu sehen, `TRIMS = ON`; starten Sie dann die Fernsteuerung neu.

## Fernsteuerungen mit 6-Stufen-Wahlschalter

> ⚠️ **Experimentell**: Dieser Modus wurde noch nicht an einer echten Fernsteuerung erprobt. Machen Sie vor dem Flug einen vollständigen Test am Boden, ohne Propeller, und melden Sie, was nicht funktioniert.

RadioMaster TX16S MK II und MK I sowie Jumper T16 und T18 haben keine Tasten SW1 bis SW6, sondern einen 6-Stufen-Wahlschalter: sechs beleuchtete Tasten, von denen immer nur eine gedrückt ist. Mit `SIXPOS = 6POS` werden seine sechs Stellungen zu den Tasten.

- **Der Wechsel in eine neue Stellung ist ein Druck auf diese Taste.** Die Stellung beim Einschalten ist kein Druck: Jede Seite behält ihren gemerkten Zustand.
- **Nur eine RADIO-Gruppe je Seite**, die alle ihre Tasten umfasst: Es leuchtet immer nur eine Stellung. Keine Einzeltaste, keine EXCLUSIVE-Gruppe, kein Footer-Menü, kein Schloss.
- **Die LEDs steuert die Fernsteuerung**: Sie zeigen die Stellung des Wahlschalters, nicht die Farben der Seiten.
- **Umgeblättert wird** mit den in `PAGE_PREV` und `PAGE_NEXT` gewählten Bedienelementen: einem Taster (SH bei der TX16S) oder Trimmungen.

**Nach einem Seitenwechsel** steht der Wahlschalter bereits in einer Stellung. Um die Taste dieser Stellung zu wählen, gehen Sie zuerst über eine andere Stellung oder nutzen Sie eine dieser Hilfen:

- eine **gelbe Marke** in der Ecke des Feldes zeigt die Stellung des Wahlschalters, wenn sie nicht die aktive Taste ist;
- der Schalter **`SIXPOS_APPLY`**, zum Beispiel `SH_` (Taster bei der TX16S), wendet die aktuelle Stellung auf die Seite an;
- im **Touch-Modus** wählt ein Antippen des Feldes die Taste direkt.

> ⚠️ Probieren Sie vor dem Flug jede Stellung Seite für Seite aus, mit abgenommenen Propellern.

## Einrichten

Alle Einstellungen eines Modells stehen in einer Textdatei, `/SCRIPTS/SWPAGE/<model name>.txt`. Es gibt zwei Wege, sie zu bearbeiten:

| | |
| --- | --- |
| ✏️ **Der Editor EdgeTX Switcher Config** | Der empfohlene Weg. Sie sehen beim Einrichten den Bildschirm der Fernsteuerung, und die Datei wird genau wie auf der Fernsteuerung geprüft. Er läuft auf Computern und Smartphones. Er kann auch das Skript installieren, das EdgeTX-Modell ergänzen und alles auf die Fernsteuerung kopieren. Er hat ein eigenes Handbuch: [EdgeTX Switcher Config — Handbuch des Editors](EDITOR.md). |
| 📝 **Ein Texteditor** | Die Datei ist reiner Text. Der nächste Teil beschreibt jede Zeile. |

Kopieren Sie die Datei nach jeder Änderung auf die SD-Karte (der Editor kann das übernehmen) und **starten Sie die Fernsteuerung neu**: Die Datei wird beim Einschalten gelesen.

Bewahren Sie immer eine Kopie Ihrer Datei außerhalb der Fernsteuerung auf.

## Referenz der Einstellungsdatei

Dieser Teil beschreibt jede Zeile der Datei. Mit dem Editor brauchen Sie ihn nicht zu lesen: Er dient zum Nachschlagen.

### Schreibregeln

- Eine Anweisung je Zeile: `PARAMETER = value`.
- Alles nach einem `#` ist ein Kommentar.
- Die Datei ist in Abschnitte geteilt, jeder mit einem Titel in eckigen Klammern.
- Schlüsselwörter werden englisch geschrieben, groß oder klein. Dezimalzahlen haben einen Punkt: `0.3`.
- Reiner Text, als UTF-8 oder ANSI gespeichert.

| Abschnitt | Anzahl | Inhalt |
| --- | --- | --- |
| `[GENERAL]` | 1 | Einstellungen für alle Seiten. |
| `[PAGE]` | 1 bis 15 | Ein Abschnitt je Seite, in der Reihenfolge der Anzeige. |
| `[STATUS]` | 0 oder 1 | Die Statustabelle. |
| `[FOOTER_MENU]` | 0 oder 1 | Das Footer-Menü. |
| `[TELEMETRY]` | 0 oder 1 | Was die Telemetrie bestätigen soll. |
| `[TOPBAR]` | 0 oder 1 | Die obere Leiste des Touch-Modus. |

Die kleinste gültige Datei erzeugt eine Seite mit einer Gruppe aus drei Tasten:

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

| Parameter | Werte | Vorgabe | Aufgabe |
| --- | --- | --- | --- |
| `LANGUAGE` | `EN FR ES DE IT PT NL PL RU JA KO ZH AR ID` | `EN` | Sprache der Meldungen und Texte. |
| `PAGE_PREV` | 1 bis 6 Schalter oder `AUTO` | leer | Bedienelemente für die vorige Seite. `AUTO`: waagerechte Trimmung des rechten Knüppels, nach links. Leer: kein Bedienelement (die Pfeile des Footer-Menüs blättern um). |
| `PAGE_NEXT` | 1 bis 6 Schalter oder `AUTO` | leer | Bedienelemente für die nächste Seite. `AUTO`: dieselbe Trimmung, nach rechts. Leer: kein Bedienelement. |
| `SOUND_DIR` | Ordner | Ordner der Sprache | Ordner der Tondateien, zum Beispiel `/SOUNDS/en/`. |
| `MUTE` | Schalter | leer | Schalterstellung, die die Ansagen stummschaltet. |
| `ANNOUNCE_PAGE` | `YES`, `NO` | `YES` | Sagt die Seitennummer an. |
| `ANNOUNCE_DELAY` | 0 bis 5 s | 0.6 | Wartezeit vor der Ansage einer Taste. |
| `ANNOUNCE_PAGE_DELAY` | 0 bis 5 s | 0.3 | Wartezeit vor der Ansage einer Seite. |
| `POPUP_TIME` | 0.5 bis 10 s | 3 | Wie lange Informationsfenster sichtbar bleiben (Option `POPUP=`). |
| `STARTUP` | `MEMORY`, `DEFAULT` | `MEMORY` | Zustand der Tasten beim Einschalten: gemerkt oder Vorgabe. |
| `LED_OFF` | Farbe | `RM_BLUE` | LED einer inaktiven Taste ohne OFF-Farbe. |
| `HIGHLIGHT` | `FILL`, `FRAME`, `NONE` | `FILL` | Aktive Taste: gefülltes Feld, umrahmtes Feld oder keine Hervorhebung. |
| `INDICATOR_STYLE` | `FILL`, `FRAME` | `FILL` | Aussehen der Gruppenanzeigen. |
| `GROUP_INDICATOR_MAIN` | `ON`, `OFF` | `ON` | Gruppenanzeigen der auf `MAIN` gestellten Seiten. |
| `SHADOW` | `YES`, `NO` | `YES` | Schatten unter den Texten, damit sie auf einem Hintergrundbild lesbar sind. |
| `EMPTY_TEXT` | 8 Zeichen | `EMPTY` auf Englisch | Text unbenutzter Tasten. Leer: leeres Feld. |
| `LOCK_ARMED` | Kanal, `>` oder `<`, Schwelle in % | nicht vorhanden | Bedingung „Drohne scharf“, zum Beispiel `CH5 > 50`. |
| `LOCK_TOUCH` | `L1` bis `L64` | nicht vorhanden | Logischer Schalter, der den Touchscreen während der Sperre abschaltet. |
| `LOCK_TEXT` | 16 Zeichen, ohne Akzente | `LOCKED` auf Englisch | Text während der Sperre. |
| `BUTTONS` | `SW1` bis `SW6`, `-` | alle sechs der Reihe nach | Reihenfolge der Tasten, `-` für eine fehlende Taste (Fernsteuerungen mit vier Tasten). |
| `PAGE_COUNTER_GV` | 1 bis 15 | nicht vorhanden | Die Firmware zählt die Seitenwechsel in dieser globalen Variablen (mit zwei Spezialfunktionen „Adjust“). |
| `TOUCH` | `ON`, `OFF` | `OFF` | Touch-Modus: Ansicht im Layout App mode, obere Leiste vom Widget gezeichnet. |
| `TRIMS` | `ON`, `OFF` | `OFF` | Touch-Modus: zeichnet die vier Trimmungen. |
| `SIXPOS` | Quelle, zum Beispiel `6POS` | nicht vorhanden | Fernsteuerungen mit 6-Stufen-Wahlschalter: Die sechs Stellungen sind die Tasten. |
| `SIXPOS_APPLY` | Schalter | nicht vorhanden | Mit `SIXPOS`: der Schalter, der die aktuelle Stellung auf die Seite anwendet. |

**Schalternamen.** Schreiben Sie sie so, wie die Fernsteuerung sie anzeigt.

| Schalter | Schreibweise | Beispiel |
| --- | --- | --- |
| Echter Schalter: oben, Mitte, unten | `^`, `-`, `_` | `SA^`, `SC-`, `SF_` |
| Alle Stellungen außer einer | `!` davor | `!SA_` |
| Trimmung nach ihrem Platz: T1 rechts waagerecht, T2 rechts senkrecht, T3 links senkrecht, T4 links waagerecht | T, Nummer, `-` oder `+` | `T3-`, `T2+` |
| Trimmung nach ihrem Knüppel | Knüppel, `-` oder `+` | `Ail-`, `Ail+` |
| Logischer Schalter | `L` und seine Nummer | `L25` |

### [PAGE]

| Zeile | Vorgabe | Aufgabe |
| --- | --- | --- |
| `NAME = text` | leer | Name der Seite, höchstens 50 Zeichen. |
| `TITLE = YES` | `NO` | Zeigt den Namen zwischen den Tasten und der Statustabelle. |
| `MAX_COLUMNS = n` | 3 | Tasten je Reihe, 1 bis 6, in höchstens zwei Reihen. |
| `GROUP_INDICATOR = ON`, `OFF` oder `MAIN` | `MAIN` | Gruppenanzeigen der Seite. |
| `SOUND = file` | keine | Ton beim Anzeigen der Seite, anstelle ihrer Nummer. |
| `GROUP = SW1 SW2 SW3 : RADIO` | keine | Erzeugt eine `RADIO`- oder `EXCLUSIVE`-Gruppe aus aufeinanderfolgenden Tasten. |
| `SWn = ...` | — | Beschreibt Taste n. Ohne Zeile oder mit `SWn = NONE` ist die Taste unbenutzt. |

Werden Anzeigen gezeigt, kann in jeder Tastenreihe nur eine Gruppe beginnen. Sonst erscheint ein rotes **E** in der Anzeige: Ändern Sie die Aufteilung der Gruppen oder die Zahl der Spalten, oder setzen Sie `GROUP_INDICATOR = OFF`.

### Die Zeile einer Taste

```
SWn = announcement, text, outputs, ON colour, OFF colour, options
```

| Feld | Inhalt | Wenn leer |
| --- | --- | --- |
| Ansage | Name der Tondatei, ohne `.wav`. | Pflichtangabe. |
| Text | Text des Feldes, höchstens 8 Zeichen, oder ein Symbol. | Der Name der Ansage. |
| Ausgänge | Was die Taste steuert, durch Leerzeichen getrennt (höchstens 16). | Kein Ausgang. |
| ON-Farbe | Farbe der aktiven Taste. | `GREEN` |
| OFF-Farbe | Farbe der inaktiven Taste. | LED auf `LED_OFF`, Feld ohne Farbe. |
| Optionen | Schlüsselwörter, durch Kommas getrennt. | Keine. |

Ein Strich `-` bedeutet „nichts“.

| Ausgang | Wirkung | Für |
| --- | --- | --- |
| `L22` | Der logische Schalter 22 folgt der Taste. | Jede Taste. |
| `GV3=100` | Die globale Variable 3 ist 100, wenn die Taste an ist. | RADIO-Gruppe. |
| `GV3=100/0` | 100, wenn die Taste an ist, sonst 0. | Einzeltaste, EXCLUSIVE-Gruppe. |
| `PAGE_PREV`, `PAGE_NEXT` | Blättert bei jedem Druck um. | MOMENTARY-Taste des Footer-Menüs. |

Ein Ausgang gehört nur zu einer Taste. Eine globale Variable können sich die Tasten einer Gruppe teilen.

**Verknüpfte Tasten.** Mehrere Tasten außerhalb jeder Gruppe (auf verschiedenen Seiten oder auf einer Seite und im Footer-Menü) können genau dieselben Ausgänge haben, zum Beispiel `L30`. Sie teilen sich dann einen einzigen Zustand: Ein Druck auf eine wirkt auf alle, und ihre Felder und LEDs zeigen denselben Zustand. Verknüpfte Tasten sind entweder alle MOMENTARY oder keine; eine Taste aus einer Gruppe kann ihre Ausgänge nicht teilen.

| Option | Wirkung |
| --- | --- |
| `DEFAULT` | Taste an, wenn nichts gemerkt ist. |
| `MUTE` | Keine Ansage für diese Taste. |
| `SOUND_OFF=file` | Ton beim Ausschalten der Taste. |
| `TEXT_OFF=text` | Text der inaktiven Taste. Nur für Einzeltasten. |
| `BLINK=ACTIVE`, `BLINK=INACTIVE` | Das Feld blinkt, wenn die Taste an bzw. aus ist. Rhythmus einstellbar: `BLINK=ACTIVE 0.7/0.3`. |
| `LOCK` | Macht die Taste zum Schloss der Sperre im Flug. Eine je Datei, Einzeltaste, kein Ausgang. |
| `POPUP=text` | Bei jedem Druck zeigt ein Informationsfenster diesen Text `POPUP_TIME` Sekunden lang über allem anderen, mit der Versionsnummer von EdgeTX Switcher. Die Taste wirkt gleichzeitig. Höchstens 60 Zeichen, kein Komma. Für alle Tasten, auf den Seiten und im Footer-Menü. |

In der mitgelieferten Datei hat das Zahnrad des Footer-Menüs (SW4) ein Informationsfenster: Ein Druck zeigt auch die installierte Version von EdgeTX Switcher.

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

| Parameter | Vorgabe | Aufgabe |
| --- | --- | --- |
| `SWITCH` | `SF_` | 1 bis 6 Bedienelemente, die das Menü zeigen, solange sie gehalten werden: Taster, Trimmung oder logischer Schalter. Weder eine Taste SW1 bis SW6 noch ein Bedienelement, das bereits umblättert. |
| `MAX_COLUMNS` | 3 | Tasten je Reihe. Das Menü darf die Tasten der Seiten nicht verdecken. |
| `MOMENTARY_TIME` | 0.3 | Dauer des Impulses einer MOMENTARY-Taste, 0.1 bis 5 s. |
| `GROUP = SWn : MOMENTARY` | — | Macht die Taste zu MOMENTARY. Ohne diese Zeile ist sie eine Einzeltaste. |

Das Footer-Menü hat keine Gruppe aus mehreren Tasten.

### Symbole

Der Text einer Taste kann ein Symbol sein, allein im Feld geschrieben: `£P£NAME£P£` für die gefüllte Form, `£P£NAME_OFF£P£` für den Umriss.

![Die verfügbaren Symbole](../img/pictograms.png)

### [STATUS]: die Statustabelle

Jedes Feld beobachtet einen Kanal und zeigt je nach Wert einen Text. Es wählt die Zeile, deren Wert dem Kanalwert am nächsten ist.

```
[STATUS]
CELLS       = 6
MAX_COLUMNS = 3
S1 = CH5
S1 = 0,   disarm, DISARMED, NONE
S1 = 100, armed,  ARMED,    FRAME, RED, BLINK=YES
```

| Zeile | Aufgabe |
| --- | --- |
| `CELLS` | Zahl der Felder, 1 bis 12 (Vorgabe 6). |
| `MAX_COLUMNS` | Felder je Reihe (Vorgabe 3). |
| `Sn = CHn` | Feld n beobachtet Kanal n (CH1 bis CH32). |
| `Sn = value, name, text, display, colour, BLINK=` | Eine Zeile je Wert: Wert in % (-150 bis 150), Name, Text mit höchstens 8 Zeichen, `NONE`, `FRAME` oder `FILL`, Farbe, Blinken `BLINK=YES` oder `BLINK=0.7/0.3`. |

Ohne `Sn`-Zeile gibt es keine Tabelle: Die Tasten nehmen die ganze Höhe ein.

### [TELEMETRY]: Bestätigung per Telemetrie

Der Abschnitt ist optional und braucht EdgeTX Switcher 0.7.3 oder neuer: Ein älteres Skript lehnt eine Datei mit diesem Abschnitt ab. Er beschreibt bis zu 12 Kanäle; für jeden einen Sensor und was dieser bei jedem Wert des Kanals sagen muss.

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

| Zeile | Aufgabe |
| --- | --- |
| `FAIL_DELAY` | Gemeinsame Frist bis zu Kreuz und Ansage, 0.5 bis 20 Sekunden (Vorgabe 3). |
| `FAIL_SOUND` | Gemeinsame Fehleransage, in `SOUND_DIR`. Ohne diese Zeile: „Telemetriefehler“, mitgeliefert in `/SCRIPTS/SWPAGE/LANG/`. |
| `CHn = sensor, announcement, delay` | Geprüfter Kanal und Name des Sensors, wie ihn die Fernsteuerung zeigt. Ansage und Frist dieses Kanals sind optional; `-` nimmt die gemeinsame Einstellung. |
| `CHn = value, check` | Eine Zeile je Kanalwert, wie in der Statustabelle: Wert in %, dann was der Sensor sagen muss. |

| Prüfung | Bestätigt, wenn |
| --- | --- |
| `ARMED`, `DISARMED` | die Drohne scharf bzw. entschärft ist (Sensor `FM`). |
| `IS ANGL STAB` | der Text des Sensors eines dieser Wörter ist. |
| `NOT RTH` | der Text des Sensors keines dieser Wörter ist. |
| `> 50`, `< 50` | die Zahl des Sensors darüber bzw. darunter liegt. |
| `-` | Nie geprüft: kein Zeichen, keine Ansage. |

Schreiben Sie **jeden** Wert des Kanals, mit `-` für die nicht geprüften: Ein fehlender Wert würde als der nächstliegende gelesen. Das Zeichen erscheint in jedem Feld der Statustabelle, das den Kanal beobachtet. Wird keine Tondatei gefunden, gibt die Fernsteuerung zwei Pieptöne aus.

### Farben

| Name | Code | Name | Code |
| --- | --- | --- | --- |
| `RED` | FF0000 | `CYAN` | 00FFFF |
| `GREEN` | 00FF00 | `PURPLE` | 8000FF |
| `BLUE` | 0000FF | `MAGENTA` | FF00FF |
| `ORANGE` | FF8800 | `PINK` | FF4080 |
| `AMBER` | FFAA00 | `WHITE` | FFFFFF |
| `YELLOW` | FFFF00 | `BLACK`, `OFF` | 000000 (LED aus) |
| `RM_BLUE` | 105C98 | | |

Jede andere Farbe wird mit sechs Hexadezimalziffern geschrieben, ohne `#`: `FF8800`.

> 🎨 **Tipps zur Lesbarkeit.** Behalten Sie Rot und Blinken gefährlichen Zuständen vor. Verwenden Sie auf jeder Seite eine Farbe je Bedeutung. Wenn alles blinkt, fällt nichts auf.

### [TOPBAR]: die obere Leiste des Touch-Modus

Eine Zeile `ZONE = …` je Zone, von links nach rechts, höchstens 8 Zonen. Die Breite geht von 1 bis 7 Einheiten; die Summe überschreitet nicht die Breite der Leiste (6 Einheiten bei 480 px). Ohne Abschnitt `[TOPBAR]` zeigt die Leiste den Zustand der Fernsteuerung, die Seite und die Uhrzeit.

| Zone | Zeile | Beispiel |
| --- | --- | --- |
| `PAGE` | `ZONE = PAGE, width` | `ZONE = PAGE, 1` |
| `TIME` | `ZONE = TIME, width` | `ZONE = TIME, 1` |
| `RADIO` | `ZONE = RADIO, width` | `ZONE = RADIO, 1` |
| `VALUE` | `ZONE = VALUE, width, source, label` | `ZONE = VALUE, 1, tx-voltage, BAT` |
| `TIMER` | `ZONE = TIMER, width, number` | `ZONE = TIMER, 1, 1` |
| `TEXT` | `ZONE = TEXT, width, text, colour` | `ZONE = TEXT, 2, TINYWHOOP, WHITE` |
| `SWITCH` | `ZONE = SWITCH, width, switch, text ON, colour ON, text OFF, colour OFF` | `ZONE = SWITCH, 2, !SC-, AUDIO ON, 64D264, AUDIO OFF, FF6464` |

Die Beschriftung von `VALUE`, die Nummer von `TIMER` und die Farbe von `TEXT` sind optional. Texte haben höchstens 12 Zeichen. Eine Farbe ist ein Name oder ein Wert `RRGGBB`; `-` behält die Vorgabefarbe.

### Sprachen

`LANGUAGE` wählt die Sprache der Meldungen: Englisch, Französisch, Spanisch, Deutsch, Italienisch, Portugiesisch, Niederländisch, Polnisch, Russisch, Japanisch, Koreanisch, Chinesisch, Arabisch, Indonesisch. Russisch, Japanisch, Koreanisch und Chinesisch brauchen eine EdgeTX-Firmware in derselben Sprache. Da EdgeTX keine arabische Schrift hat, bleiben die Meldungen mit `AR` englisch. Schlüsselwörter und Tastentexte werden nie übersetzt.

## Meldungen und Fehlersuche

EdgeTX Switcher schweigt nie: Jedes Problem erzeugt eine Meldung.

### Wo die Meldungen stehen

| Ort | Was dort steht |
| --- | --- |
| Bildschirm der Tasten | Die vollständige Meldung: ein Titel, dann was zu tun ist. Bei einem Fehler in der Datei steht die Nummer der betroffenen Zeile dabei. |
| Obere Leiste | „-/-“: Der Motor läuft nicht. „ERR“: Die Datei enthält einen Fehler. „AUDIO -“: das eine oder das andere. |
| SD-Karte | `/SCRIPTS/SWPAGE/error.log` enthält die letzte Fehlermeldung. |

### Häufigste Meldungen

| Meldung | Was zu tun ist |
| --- | --- |
| „EdgeTX Switcher ist nicht gestartet“ | Legen Sie die Spezialfunktion **Lua-Skript > swpage** an oder schalten Sie sie wieder ein (Schritt ④), dann starten Sie die Fernsteuerung neu. |
| „Datei fehlt“ | Geben Sie der Datei genau den Namen des Modells, in `/SCRIPTS/SWPAGE/`. |
| „library missing or unreadable“ (Bibliothek fehlt oder ist unlesbar) | Kopieren Sie `swlib.lua` erneut auf die SD-Karte. |
| „EdgeTX 2.12 or newer is required“ (EdgeTX 2.12 oder neuer nötig) | Aktualisieren Sie die Fernsteuerung. |
| „Dieser Bildschirm ist einzustellen“ | In UI Setup, Reiter dieses Bildschirms: Layout = Full screen, Infozeile ein, Flugphase, Schieber und Trimmer aus (Schritt ⑤). Im Touch-Modus: Layout App mode. |
| „Die Tasten haben sich geändert“ | Starten Sie die Fernsteuerung neu. |
| „die Datei ist kein reiner Text“ | Speichern Sie die Datei als UTF-8 oder ANSI. |
| „[TOPBAR]: höchstens n Einheiten auf diesem Bildschirm“ | Verringern Sie Breite oder Zahl der `[TOPBAR]`-Zonen. |
| „SIXPOS: … unknown on this radio“ (auf dieser Fernsteuerung unbekannt) | Schreiben Sie den Namen der Wahlschalterquelle, wie ihn die Fernsteuerung zeigt, oder entfernen Sie `SIXPOS` bei einer Fernsteuerung mit Tasten SW1 bis SW6. |
| Meldung mit Zeilennummer | Korrigieren Sie die genannte Zeile. Der Editor zeigt dieselben Meldungen und weist auf die Zeile hin. |

### Symptome ohne Meldung

| Symptom | Wahrscheinliche Ursache und Abhilfe |
| --- | --- |
| Die Seiten blättern nicht um. | Der Schalter von `PAGE_PREV` oder `PAGE_NEXT` ist falsch geschrieben: Schreiben Sie ihn, wie ihn die Fernsteuerung zeigt. |
| Umblättern verstellt einen Knüppel. | Die benutzte Trimmung trimmt noch: Schalten Sie sie in den Flugphasen ab. |
| Eine LED hat jedes zweite Mal eine falsche Farbe. | Ein Kästchen „Allow Lua override“ ist nicht angehakt. |
| Ein Druck wirkt auf mehrere Tasten. | Die Tasten sind in einer EdgeTX-Gruppe: Stellen Sie „Group“ auf „---“. |
| Ein rotes „!“ markiert ein Feld. | Der logische Schalter ist nicht Sticky, oder V1 und V2 stehen nicht auf „----“. |
| Ein rotes „E“ füllt eine Anzeige. | Zwei Gruppen beginnen in derselben Reihe: Überprüfen Sie die Anordnung der Seite. |
| Der Zustand wird beim Einschalten nicht übernommen. | Die Taste hat keinen Ausgang, oder der logische Schalter ist nicht „Persistent“. |
| Eine Taste wird nicht angesagt. | Die Tondatei fehlt, oder der Schalter `MUTE` steht in Stellung. |
| Die Seiten- oder AUDIO-Anzeige erscheint nicht. | Setzen Sie das Widget SwPgNum oder SwAudio in die obere Leiste (Schritt ⑤, Punkte **9** bis **12**). |
| Eine Änderung hat keine Wirkung. | Starten Sie die Fernsteuerung neu. |
| Ein rotes Kreuz, obwohl die Drohne scharf ist. | Die Telemetrie ist aus oder zu langsam (ELRS-Einstellung Telem Ratio, nie **Race**), oder die Frist ist zu kurz. |
| Weder Häkchen noch Kreuz. | Der Sensor `FM` fehlt im Modell, die Telemetrie der Drohne ist aus, oder dieser Zustand hat keine Prüfung in `[TELEMETRY]`. |
| Ein Text oder eine Linie fehlt auf dem Bildschirm oder bleibt stehen, obwohl sie es nicht sollte. | Legen Sie auf der SD-Karte eine leere Datei `/WIDGETS/SwPage/classic.txt` an und starten Sie die Fernsteuerung neu: Der ganze Bildschirm wird dann jedes Mal neu gezeichnet, wie vor Version 0.7.4. Bitte melden Sie es auch, mit einem Foto. |
| Antippen bewirkt nichts. | Drücken Sie lange auf den Bildschirm. Prüfen Sie `TOUCH = ON` und das Layout App mode. Während der Sperre im Flug ist Touch aus. |
| 6-Stufen-Wahlschalter: Eine Stellung bewirkt nichts. | Es ist die bereits eingestellte Stellung: Gehen Sie über eine andere oder benutzen Sie den Schalter `SIXPOS_APPLY`. |

> 🧭 **Vorgehen.** Schauen Sie auf die obere Leiste, lesen Sie die Meldung, korrigieren Sie die genannte Zeile und starten Sie die Fernsteuerung neu. Im Zweifel gehen Sie zur letzten funktionierenden Kopie der Datei zurück: Der Editor führt einen Verlauf Ihrer Versionen.

## Sicherheit

EdgeTX Switcher ist so entworfen, dass nie ein Ausgang in einem unbekannten Zustand bleibt.

- **Die Datei wird vor jeder Aktion geprüft.** Beim kleinsten Fehler ändert sich kein Ausgang.
- **Nur die Tasten SW1 bis SW6 lösen eine Funktion aus** (oder die Stellungen des 6-Stufen-Wahlschalters) sowie das Antippen der Felder im Touch-Modus, wenn Sie ihn einschalten. Nie ein Schalter.
- **Während der Sperre im Flug** wirken weder die Tasten noch Touch noch die Tasten des Widgets.
- **Eine RADIO-Gruppe hat immer einen aktiven Ausgang.** Der neue Ausgang geht an, bevor der alte ausgeht.
- **Der Bildschirm zeigt den wirklichen Zustand.** Ein an anderer Stelle im Modell geänderter Ausgang wird sofort wiederhergestellt.
- **Die Fernsteuerung startet nie gesperrt**, und Entschärfen entsperrt immer, selbst wenn das Skript auf einen Fehler stößt. Ist der Schärfkanal im Flug kurz nicht lesbar, bleibt die Fernsteuerung gesperrt.
- **Startet die Fernsteuerung im Flug von selbst neu** (Stromausfall oder Absturz), startet EdgeTX wieder, ohne die Lua-Skripte auszuführen. Logische Schalter vom Typ Sticky behalten ihren Zustand: Ihre Funktionen bleiben wie vor dem Ausfall, aber die Tasten SW1 bis SW6 und ihre Anzeige wirken nicht mehr. Landen Sie und schalten Sie die Fernsteuerung dann aus und wieder ein.

> ⚠️ **Vorsichtsmaßnahmen**
>
> - Nehmen Sie die Propeller ab, bevor Sie Einstellungen ausprobieren, die das Gas betreffen.
> - Lassen Sie das Schärfen auf einem echten Schalter der Fernsteuerung.
> - Prüfen Sie nach jeder Änderung jede Taste, Seite für Seite.
> - Bewahren Sie eine Kopie Ihrer Datei außerhalb der Fernsteuerung auf.

### Die Last der Fernsteuerung

EdgeTX Switcher ist darauf ausgelegt, leicht zu bleiben, auch auf den schwächsten Fernsteuerungen:

- EdgeTX berechnet und sendet die Kanäle in einer Aufgabe mit Vorrang; Lua-Skripte kommen immer danach. EdgeTX Switcher kann die Steuerung des Fluges also nicht verzögern.
- Der Bildschirm wird nur dort neu gezeichnet, wo sich etwas ändert. Zwanzigmal je Sekunde braucht das Skript etwa 580 Lua-Anweisungen und die Anzeige etwa 300, bei einer Grenze von 20.000 in EdgeTX. Ein Tastendruck braucht etwa 5.000, ein Seitenwechsel höchstens 14.000. Bei zwölf per Telemetrie geprüften Kanälen, dem Maximum, kommt das Skript auf 3.000. Diese Werte sind auf dem Prüfstand gemessen, mit dem echten Code des Skripts.
- Mit der für einen Computer übersetzten Firmware EdgeTX 2.12.5 braucht die Anzeige der Fernsteuerung für dasselbe Bild etwa halb so viel Arbeit wie mit Version 0.7.3.
- Die Einstellungsdatei wird beim Start in kleinen Stücken gelesen; danach werden die nur zum Lesen benötigten Teile aus dem Speicher entfernt.

Um die wirkliche Last auf Ihrer Fernsteuerung zu sehen, öffnen Sie im Hauptmenü den Bildschirm **Statistics**, Seite **DEBUG**: **Tmix max** ist die längste Berechnung der Kanäle, **Lua scripts** die längste Dauer der Skripte. Setzen Sie die Werte auf dieser Seite zurück, benutzen Sie die Fernsteuerung einige Minuten am Boden, blättern Sie dabei um, und lesen Sie die Werte dann erneut.

## Kompatible Fernsteuerungen

EdgeTX Switcher passt sich von selbst an Bildschirmgröße, Schriften und LEDs der Fernsteuerung an. Dieselbe Datei ergibt auf jeder Fernsteuerung denselben Bildschirm.

![Dieselben Einstellungen auf vier Bildschirmgrößen](../img/radios.png)

| Fernsteuerung | Bildschirm | Zu tun | Stand |
| --- | --- | --- | --- |
| RadioMaster TX15 MAX | 480 × 320 | Nichts | ✅ Auf der Fernsteuerung erprobt |
| RadioMaster TX15, GX15 | 480 × 320 | Nichts | Vorgesehen, noch nicht erprobt |
| RadioMaster TX16S MK3 | 800 × 480 | Nichts | Vorgesehen, noch nicht erprobt |
| RadioMaster GX10 | 320 × 240 | Nichts (EdgeTX neuer als 2.12.5) | Vorgesehen, noch nicht erprobt |
| Jumper T15 Pro, T15-H7, T22 | 480 × 320 | Nichts | Vorgesehen, noch nicht erprobt |
| Jumper T18H7 | 480 × 272 | Nichts | Vorgesehen, noch nicht erprobt |
| HelloRadioSky V15 | 480 × 272 | Nichts | Vorgesehen, noch nicht erprobt |
| HelloRadioSky V12 | 320 × 240 | Nichts | Vorgesehen, noch nicht erprobt |
| FlySky ST16 | 480 × 320 | Nichts | Vorgesehen, noch nicht erprobt |
| Jumper T15 | 480 × 320 | Tasten auf **Toggle**: Ihre LEDs lassen sich nicht steuern. | Vorgesehen, noch nicht erprobt |
| FlySky PA01 | 320 × 240 | Vier Tasten: `BUTTONS = SW1 SW2 SW3 SW4 - -` | Vorgesehen, noch nicht erprobt |
| RadioMaster TX16S MK II und MK I, Jumper T16 und T18 | 480 × 272 | 6-Stufen-Wahlschalter: `SIXPOS = 6POS` | ⚠️ Experimentell: nie an einer echten Fernsteuerung erprobt |

„Vorgesehen, noch nicht erprobt“: Die Fernsteuerung ist berücksichtigt (Bildschirmgröße, Schriften, LEDs, Tasten) und auf dem Prüfstand getestet, aber noch niemand hat sie wirklich ausprobiert. Machen Sie vor dem Flug einen vollständigen Test am Boden, ohne Propeller.

| Nicht unterstützt | Grund |
| --- | --- |
| Fernsteuerungen mit einfarbigem Bildschirm (Boxer, Zorro, TX12, Pocket, MT12 …) | Das Widget braucht einen Farbbildschirm. |
| Fernsteuerungen mit Farbbildschirm ohne Funktionstasten und ohne 6-Stufen-Wahlschalter (FlySky NV14, EL18 …) | Es gibt keine Tasten, aus denen Tastenseiten werden könnten. |

Der Touch-Modus braucht eine Fernsteuerung mit Touchscreen (TX15, TX16S, T18 …). Auf einem 320 px breiten Bildschirm sind höchstens drei Spalten und kurze Texte zu empfehlen.

## Glossar

| Begriff | Erklärung |
| --- | --- |
| 2POS | Tastentyp, der bei jedem Druck die Stellung wechselt. |
| 6-Stufen-Wahlschalter | Sechs beleuchtete Tasten, von denen immer nur eine gedrückt ist (TX16S MK II, T16, T18). |
| App mode | Layout einer EdgeTX-Ansicht: ein einziges Widget über den ganzen Bildschirm, ohne die obere EdgeTX-Leiste und die Trimmungen. |
| Vollbild | Zustand eines Widgets, das Berührungen und die Tasten der Fernsteuerung empfängt. Man erreicht ihn durch einen langen Druck. |
| Obere Leiste | Streifen oben auf dem Bildschirm: Zustand der Fernsteuerung, Uhrzeit, Widgets der Leiste. |
| Touch-Modus | Option von EdgeTX Switcher, mit der sich die Felder auf dem Bildschirm antippen lassen. |
| Globale Variable | Zahl des Modells, GV1 bis GV15, die die Mischer lesen. |
| Gruppe | Aufeinanderfolgende Tasten, die eine Einstellung bilden: Nur eine ist jeweils an. |
| Gruppenanzeige | Quadratisches Feld links in einer Reihe: Nummer der aktiven Taste der Gruppe. |
| Logischer Schalter | Virtueller Schalter des Modells, L01 bis L64. |
| Kanal | An die Drohne gesendetes Signal, CH1 bis CH32. |
| Motor | Das Skript `swpage.lua`. Es liest die Tasten und steuert Ausgänge, LEDs und Ansagen. |
| Footer-Menü | Tastenreihe, die alle Seiten gemeinsam haben; sichtbar, solange ihr Schalter gehalten wird. |
| MOMENTARY-Taste | Taste des Footer-Menüs, die bei jedem Druck einen kurzen Impuls gibt. |
| Ausgang | Was eine Taste steuert: ein logischer Schalter oder eine globale Variable. |
| Seite | Ein Satz von Funktionen für die sechs Tasten. |
| Sensor | Per Telemetrie von der Drohne empfangener Wert, aufgeführt unter **Modell > Telemetry**. `FM` ist der Flugmodus. |
| Einzeltaste | Taste in keiner Gruppe: Jeder Druck schaltet sie ein oder aus. |
| Spezialfunktion | Zeile des Modells, die eine Aktion auslöst. Eine davon startet den Motor. |
| Statustabelle | Die Felder unten auf dem Bildschirm, die den Zustand der Kanäle zeigen. |
| Sticky | Art des logischen Schalters, die ihren Zustand behält. Nur diese kann ein Skript steuern. |
| SwPage, SwPgNum, SwAudio | Technische Namen der Widgets: die Tastentabelle, die Seitenanzeige und die Anzeige AUDIO ON / OFF. |
| Telemetrie | Informationen, die die Drohne an die Fernsteuerung sendet. |
| Toggle | Tastentyp, der nur an ist, solange er gedrückt wird. |
| Widget | Kleines Anzeigeprogramm in einer Zone des Bildschirms. |

## Ein Problem melden

Probleme, Fragen und Ideen schreiben Sie auf der Projektseite bei GitHub: [github.com/edgetx-switcher/edgetx-switcher.github.io/issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues). Dazu ist ein kostenloses GitHub-Konto nötig. Bitte schreiben Sie auf **Englisch oder Französisch**.

Nennen Sie die Fernsteuerung, ihre EdgeTX-Version, die Version von EdgeTX Switcher (in der mitgelieferten Datei zeigt sie das Zahnrad des Footer-Menüs), was Sie getan haben, was Sie erwartet haben und was passiert ist. Die Meldung der Fernsteuerung, Ihre Einstellungsdatei (`/SCRIPTS/SWPAGE/<model>.txt`) und ein Foto des Bildschirms helfen sehr. Im Editor kopiert ⚙️ > **Ein Problem melden** die nützlichen Angaben für Sie.

Meldungen sind öffentlich: Lassen Sie alles Persönliche weg.

## Versionsverlauf

Der Verlauf wird auf Englisch geführt: [Version history](../EN/MANUAL.md#version-history).

## Anhang: Installation von Hand

Dieser Anhang ist nur für alle, die den Editor nicht verwenden möchten: Der Editor erledigt alles Folgende selbst.

Die Bilder stammen von einer Fernsteuerung mit 480 x 320. Die Wörter in Klammern sind die einer englischen Fernsteuerung. Ohne Touchscreen ersetzen das Drehrad und die Taste ENTER das Tippen.

### ① Dateien auf die SD-Karte kopieren

Laden Sie `EdgeTX-Switcher_v<version>.zip` von der [Download-Seite](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest) herunter. Entpacken Sie das Paket und kopieren Sie seinen Inhalt in das Stammverzeichnis der SD-Karte: Die Ordner `SCRIPTS` und `WIDGETS` landen von selbst am richtigen Platz. Auf der Karte behalten die Dateien ihre technischen Namen.

| Datei | Ordner der SD-Karte |
| --- | --- |
| `swpage.lua` (der Motor) | `/SCRIPTS/FUNCTIONS/` |
| `swlib.lua` und der Ordner `LANG` | `/SCRIPTS/SWPAGE/` |
| Ihre Einstellungsdatei | `/SCRIPTS/SWPAGE/` |
| Widget **SwPage** (die Tasten und die Tabelle) | `/WIDGETS/SwPage/` |
| Widget **SwPgNum** (die Seitenanzeige) | `/WIDGETS/SwPgNum/` |
| Widget **SwAudio** (die Anzeige AUDIO ON / OFF) | `/WIDGETS/SwAudio/` |

**Die Einstellungsdatei trägt genau den Namen des Modells.** Beim Modell „TinyWhoop“ heißt sie `TinyWhoop.txt`. Ein kommentiertes Beispiel liegt in jeder Sprache bei: `LANG/EN/MODEL_EXAMPLE.txt`, `LANG/FR/MODEL_EXAMPLE.txt` …

Die Tondateien der Ansagen (`.wav`) gehören in den Tonordner Ihrer Sprache, zum Beispiel `/SOUNDS/en/`.

### ② Tasten SW1 bis SW6 vorbereiten

Tippen Sie auf das EdgeTX-Logo, dann auf **Modell Einst.** (Model Settings), und blättern Sie hinunter zu **Anpassbare Schalter** (Customizable Switches). Stellen Sie die sechs Tasten so ein:

| Einstellung | Wert |
| --- | --- |
| Typ (Type) | **2POS** |
| Gruppe (Group) | **---** (keine) |
| Lua darf überschr. (Allow Lua override), unter der Farbe AUS (OFF) | **ein** |
| Lua darf überschr. (Allow Lua override), unter der Farbe ON | **ein** |

Tippen Sie in **Vorflug-Checkliste** (Pre-start Checks), Teil **Schalter** (Switches), auf SW1 bis SW6, bis sie weiß sind. Sonst hält die Fernsteuerung bei jedem Start mit einer Warnung an: EdgeTX Switcher stellt den Zustand der Tasten wieder her.

Bei einer Fernsteuerung mit 6-Stufen-Wahlschalter entfällt dieser Schritt.

### ③ Logische Schalter vorbereiten

Jeder von einer Taste gesteuerte logische Schalter wird so eingestellt: Funktion **SRFF** (Sticky), V1 und V2 auf **---**, **Permanent** (Persistent) **ein**. Globale Variablen brauchen keine Einstellung.

Für die Sperre im Flug fügen Sie hinzu:

- den logischen Schalter **L60**: SRFF, V1 und V2 auf **---**, **Permanent aus**;
- eine Spezialfunktion: Schalter **L60**, Aktion **Kein Touch** (No Touch), eingeschaltet.

### ④ Motor starten

Tippen Sie in **Modell Einst.** (Model Settings), Reiter **Spezial Funktionen** (Special Functions), auf **+**, wählen Sie eine freie Zeile und füllen Sie sie aus:

| Auslöser (Trigger) | Funktion (Function) | Wert (Value) | Wiederholung (Repeat) | Aktivieren (Enable) |
| --- | --- | --- | --- | --- |
| **ON** | **Lua-Skript** (Lua Script) | **swpage** | **On** | **ein** |

![Links die Spezialfunktion, rechts die sechs Tasten von Schritt ②](img/install_model.png)

### ⑤ Die Widgets setzen

Geben Sie den Tasten einen eigenen Bildschirm: Ihre anderen Bildschirme ändern sich nicht.

![Das Menü UI Setup, dann der Reiter + und die Schaltfläche Neue Seite](img/install_screen1.png)

- **1** und **2**: Tippen Sie oben links auf das EdgeTX-Logo, dann auf **UI Setup**.
- **3** und **4**: Tippen Sie auf den Reiter **+**, dann auf **Neue Seite** (Add Screen). Die Einstellungen des neuen Bildschirms öffnen sich.

![Das Layout Full screen, dann die drei auszuschaltenden Einstellungen](img/install_screen2.png)

- **5**: Tippen Sie auf das Bild neben **Layout** und wählen Sie **Full screen**.
- **6**: Schalten Sie **Flugphase** (Flight mode), **Schieber** (Sliders) und **Trimmer** (Trims) aus. Lassen Sie **Infozeile** (Top bar) eingeschaltet.
- **7**: Tippen Sie auf **Widget einrichten** (Setup widgets), dann auf den Rahmen.

![Das Widget SwPage, dann der Reiter der oberen Leiste](img/install_screen3.png)

- **8**: Wählen Sie **SwPage**. Tippen Sie auf das EdgeTX-Logo, um zu den Einstellungen zurückzukehren.
- **9** und **10**: Tippen Sie auf den ersten Reiter, **Infozeile** (Top Bar), dann auf **Widget einrichten**.

![Ein freies Feld der Leiste, dann das Widget SwPgNum](img/install_bar.png)

- **11**: Tippen Sie auf ein freies Feld. Bietet die Fernsteuerung „Widget löschen“ (Remove widget) an, ist das Feld belegt, auch wenn es leer aussieht: Versuchen Sie das nächste.
- **12**: Wählen Sie **SwPgNum**, die Seitenanzeige. Machen Sie dasselbe mit **SwAudio** in einem anderen Feld, wenn Ihre Datei eine Zeile `MUTE` hat: Es zeigt, wann die Ansagen stumm sind.

Kehren Sie zum Hauptbildschirm zurück und wischen Sie zum neuen Bildschirm (oder Taste PAGE).

![Die Tasten mit den beiden Anzeigen in der oberen Leiste](img/install_done.png)

### ⑥ Benutzte Trimmungen freigeben

Eine Trimmung, die umblättert oder das Footer-Menü zeigt, darf ihren Knüppel nicht mehr verstellen. Schalten Sie diese Trimmungen in den **Flugphasen** des Modells ab. EdgeTX Switcher kann sie weiter benutzen.

> ⚠️ Die abgeschaltete Trimmung trimmt ihren Knüppel nicht mehr. Bei einer FPV-Drohne (Betaflight, iNav) werden Trimmungen im Flug nicht benutzt: Es macht keinen Unterschied. Bei Flugzeug, Segler oder Hubschrauber benutzen Sie die Knüppeltrimmungen nicht für EdgeTX Switcher.
