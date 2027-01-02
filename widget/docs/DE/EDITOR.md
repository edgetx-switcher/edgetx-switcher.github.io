# EdgeTX Switcher Config — Handbuch des Editors

Version 0.26.3

> Dieses Handbuch wurde mit KI-Unterstützung übersetzt und nicht von Muttersprachlern geprüft. Im Zweifel gelten die Handbücher auf [Englisch](../EN/EDITOR.md) und [Französisch](../FR/EDITOR.md). Die Namen der EdgeTX-Menüs bleiben englisch. Die Bilder zeigen den Editor auf Englisch.

**Stellen Sie EdgeTX Switcher ein und sehen Sie dabei den Bildschirm Ihrer Fernsteuerung.** EdgeTX Switcher Config arbeitet an einem Projekt: einer Kopie der Dateien Ihrer Fernsteuerung, aufbewahrt auf Ihrem Gerät. Sie ändern die Konfiguration, das EdgeTX-Modell und die Einstellungen der Fernsteuerung mit einem Klick; der Editor speichert alles zusammen und schreibt es dann in die Fernsteuerung. Er kann auch das Skript installieren und das EdgeTX-Modell ergänzen. Er läuft auf Computer und Smartphone, ohne Internetverbindung.

**Ihre Dateien und Einstellungen verlassen Ihr Gerät nie. Es wird nichts über das Internet gesendet.** Der Editor arbeitet vollständig ohne Verbindung, auch im Flugmodus. Vor dem Schreiben liest er nur die Nummer seiner neuesten Version, um sich bei Bedarf zu aktualisieren.

**Inhalt**

1. [Auf einen Blick](#auf-einen-blick)
2. [Den Editor installieren](#den-editor-installieren)
3. [Erste Schritte](#erste-schritte)
4. [TEST-Modus](#test-modus)
5. [EDIT-Modus](#edit-modus)
6. [Ansagen](#ansagen)
7. [Touch-Modus und die obere Leiste](#touch-modus-und-die-obere-leiste)
8. [Fernsteuerungen mit 6-Stufen-Wahlschalter](#fernsteuerungen-mit-6-stufen-wahlschalter)
9. [Prüfen](#prüfen)
10. [Das Projekt](#das-projekt)
11. [Das Menü Projekt](#das-menü-projekt)
12. [Speichern oder exportieren](#speichern-oder-exportieren)
13. [Das EdgeTX-Modell](#das-edgetx-modell)
14. [Ein Bedienelement mit einem Zweck verbinden](#ein-bedienelement-mit-einem-zweck-verbinden)
15. [Die Tasten mit den Kanälen verbinden](#die-tasten-mit-den-kanälen-verbinden)
16. [Die Bodenprüfung](#die-bodenprüfung)
17. [Ein ganzes EdgeTX-Modell lesen](#ein-ganzes-edgetx-modell-lesen)
18. [Fertige Profile](#fertige-profile)
19. [Verläufe](#verläufe)
20. [Das Protokoll](#das-protokoll)
21. [Beenden](#beenden)
22. [Einstellungen des Werkzeugs](#einstellungen-des-werkzeugs)
23. [Tastenkürzel](#tastenkürzel)
24. [Aktualisieren, deinstallieren](#aktualisieren-deinstallieren)
25. [Häufige Fragen](#häufige-fragen)
26. [Ein Problem melden](#ein-problem-melden)
27. [Versionsverlauf](#versionsverlauf)

## Auf einen Blick

| | |
| --- | --- |
| 👀 **Sie sehen das Ergebnis** | Die Vorschau bildet den Bildschirm der Fernsteuerung Pixel für Pixel nach, mit denselben Schriften und derselben Anordnung. |
| 🎮 **Sie probieren vor dem Flug** | Im TEST-Modus reagieren Tasten, Seiten, Footer-Menü, Sperre und Touch-Modus wie auf der Fernsteuerung, Sprachansagen inbegriffen. |
| ✅ **Sie speichern ohne Fehler** | Die Datei wird genau wie auf der Fernsteuerung geprüft, mit denselben Meldungen. Auch das EdgeTX-Modell wird geprüft. |
| 💾 **Alles gehört zusammen** | Der Editor arbeitet an einem Projekt, einer Kopie der Dateien der Fernsteuerung: EdgeTX Switcher, seine Konfiguration, das EdgeTX-Modell, die Einstellungen der Fernsteuerung und die benutzten Dateien werden zusammen gelesen, gespeichert und kopiert, nie halb. |
| 🧩 **Die Installation wird für Sie gemacht** | Tasten SW1 bis SW6, logische Schalter, Spezialfunktionen, der Bildschirm der Tasten und die obere Leiste werden vom Editor eingestellt, ohne zu berühren, was Sie von Hand eingestellt haben. |
| 🔌 **Ein Bedienelement, ein Zweck** | Sie verbinden einen Schalter mit einem Kabel mit „Arm“, „Flugmodus“ oder „Klappen“; der Editor schreibt die logischen Schalter und die Kanäle. |
| 🔗 **Die Tasten sind mit den Kanälen verbunden** | Der Editor sagt, was jede Taste sendet, schreibt die Mischer für Sie und nennt die Bereiche, die im Flugregler einzutragen sind. |
| 🛬 **Sie prüfen am Boden mit einem Blatt** | Alles, was das Modell tut, Zeile für Zeile, mit den erwarteten Werten und Kästchen zum Abhaken. |
| 🕒 **Sie verlieren nichts** | Jedes Öffnen und jedes Speichern bewahrt eine datierte Version auf; ein Protokoll behält jede Meldung. |
| 📝 **Ihre Datei bleibt Ihre** | Nur die geänderten Zeilen ändern sich; Ihre Kommentare bleiben erhalten. |

Der Editor ist optional: Die Einstellungsdatei bleibt reiner Text, den jeder Texteditor ändern kann. Alles läuft lokal auf Ihrem Gerät.

## Den Editor installieren

> 🔒 **Ihre Dateien und Einstellungen verlassen Ihr Gerät nie. Es wird nichts über das Internet gesendet.**
> Der Editor wird einmal installiert und arbeitet dann ohne Verbindung, auch im Flugmodus.

Wenn der Browser es anbietet, zeigt die Startseite auch die Schaltfläche **App installieren**.

Es gibt zwei Wege, ganz nach Wunsch:

| | |
| --- | --- |
| 🌐 **Von der Seite des Editors** (am einfachsten) | Eine Internetadresse wird **nur einmal** benutzt, um den Editor zu holen, wie bei einem Download. Danach öffnet er sich über sein Symbol, ohne Internet. Ihre Dateien gehen nie über das Internet. |
| 📦 **Aus der ZIP-Datei** (100 % offline) | Um nie eine Internetadresse zu benutzen: Sie laden `EdgeTX-Switcher-Config-App.zip` einmal herunter, und alles Weitere geschieht auf Ihrem Computer. |

**Adresse des Editors:** [https://edgetx-switcher.github.io/](https://edgetx-switcher.github.io/)  
**Sofort ausprobieren, ohne Installation:** [https://edgetx-switcher.github.io/#demo](https://edgetx-switcher.github.io/#demo) öffnet das Beispiel im TEST.  
Vollständig offline: `EdgeTX-Switcher-Config-App.zip` auf der [Download-Seite](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest).

**Welches Gerät haben Sie?** Folgen Sie dem passenden Teil unten.

| Gerät | Passender Teil |
| --- | --- |
| 🤖 **Android**-Smartphone oder -Tablet | „Android-Smartphone oder -Tablet“ |
| 📱 **iPhone** oder **iPad** | „iPhone oder iPad“ |
| 🪟 **Windows**-, 🍎 **Mac**- oder 🐧 **Linux**-Computer | „Computer: von der Seite des Editors“ oder „Computer: 100 % offline“ |

Empfohlener Browser: **Google Chrome** oder **Microsoft Edge**. Nur sie schreiben direkt auf die SD-Karte der Fernsteuerung. Andere Browser funktionieren auch, geben aber keinen Zugriff auf Ordner (siehe [Ohne Zugriff auf Ordner](#ohne-zugriff-auf-ordner)).

Die Namen der Menüs können je nach Browserversion leicht abweichen.

> ⚠️ **Haben Sie die Seite aus Facebook, Messenger oder einer anderen App geöffnet?** Von dort lässt sich der Editor nicht installieren. Tippen Sie auf **⋮** und dann auf **In externem Browser öffnen**, oder kopieren Sie die Adresse in Chrome (Safari auf dem iPhone).

### Android-Smartphone oder -Tablet

1. Öffnen Sie **Chrome** und geben Sie die Adresse des Editors ein.
   ➜ Der Editor erscheint.
2. Tippen Sie auf das Menü **⋮** (drei Punkte, oben rechts).
3. Tippen Sie auf **Install app** (oder **Add to Home screen**), dann auf **Install**.
   ➜ Das Symbol **Switcher Config** erscheint auf dem Startbildschirm.

![Den Editor auf Android installieren](../EN/img/install_android.jpg)

Das war es. Ab jetzt öffnen Sie den Editor über sein Symbol: Er öffnet sich im Vollbild und arbeitet ohne Internet.

Auf dem Smartphone landen vollständige Sicherungen und Prüfblätter im Ordner **Downloads**.

**Ohne Internetadresse:** Kopieren Sie `index.html` auf das Smartphone, zum Beispiel in Downloads, und öffnen Sie die Datei aus dem Dateimanager mit Chrome.

**Mehr Platz für den Bildschirm der Fernsteuerung:**
- die Schaltfläche **⛶ Full screen** in der oberen Leiste blendet die Adressleiste des Browsers und die Leiste des Smartphones aus; dieselbe Schaltfläche (oder die Zurück-Geste) beendet das;
- die Reiter **Global · Footer · Status** erscheinen nur ganz oben auf der Seite: Sie verschwinden, sobald Sie einige Pixel nach unten scrollen, und kommen zurück, wenn Sie ganz nach oben scrollen; die obere Leiste bleibt immer sichtbar;
- in der Leiste bleiben nur die Aktionsschaltflächen, die sich ihre Breite teilen, auch bei großem Text: Modell, Ordner und Zustand (gespeichert oder nicht) stehen in einer Zeile direkt unter der Leiste, Sprache, Dokumentation, Protokoll und Einstellungen des Programms liegen hinter dem Zahnrad ⚙️; ein orangefarbener Punkt auf **Speichern · Exportieren** zeigt nicht gespeicherte Änderungen;
- lange Hilfetexte sind auf wenige Wörter gekürzt, gefolgt von einem **?**: Tippen Sie darauf, um die ganze Hilfe zu lesen.

**Zugriff auf das Projekt unter Android.** Chrome unter Android fragt bei jedem Öffnen des Editors erneut nach dem Zugriff auf den Projektordner: Das ist eine Sicherheitsregel des Browsers, die der Editor nicht aufheben kann. Auf der Startseite genügt deshalb ein Tippen auf **Fortsetzen**: Es erlaubt den Ordner und öffnet Ihre Arbeit wieder, also das Modell, sein Hintergrundbild und die noch nicht gespeicherten Änderungen.

Ein Finger auf den Tasten SW1 bis SW6 scrollt die Seite, wie überall sonst. Ein langer Druck auf eine Taste kopiert sie weiterhin.

![Der Editor auf einem Smartphone](../EN/img/editor_phone.jpg)

### iPhone oder iPad

1. Öffnen Sie **Safari** und geben Sie die Adresse des Editors ein.
   ➜ Der Editor erscheint.
2. Tippen Sie auf die Schaltfläche **Share** (ein Quadrat mit einem Pfeil nach oben).
3. Tippen Sie auf **Add to Home Screen**, dann auf **Hinzufügen**.
   ➜ Das Symbol **Switcher Config** erscheint auf dem Home-Bildschirm.

![Den Editor auf iPhone oder iPad installieren](../EN/img/install_iphone.jpg)

Das war es. Ab jetzt öffnen Sie den Editor über sein Symbol.

Auf iPhone und iPad gibt der Browser keinen Zugriff auf Ordner: Der Editor bewahrt Ihre Projekte in der App auf. Um ein Projekt in die Fernsteuerung zu schreiben, erstellen Sie eine **Vollständige Sicherung (.tar.gz)** und kopieren ihren Inhalt mit einem Computer auf die SD-Karte (siehe [Ohne Zugriff auf Ordner](#ohne-zugriff-auf-ordner)).

Auf iPhone und iPad funktioniert nur die Seite des Editors: Diese Geräte öffnen den Editor nicht aus einer Datei. Das wurde noch nicht auf einem echten iPhone oder iPad erprobt; wenn etwas nicht funktioniert, melden Sie es bitte.

### Computer: von der Seite des Editors

1. Öffnen Sie **Chrome** oder **Edge** und geben Sie die Adresse des Editors ein.
   ➜ Der Editor erscheint.
2. Klicken Sie oben im Editor auf **App installieren** oder auf das kleine Installationssymbol rechts in der Adressleiste.
3. Bestätigen Sie mit **Install**.
   ➜ Der Editor öffnet sich in einem eigenen Fenster, und sein Symbol erscheint im Startmenü, im Dock oder auf dem Desktop.

![Den Editor auf einem Computer installieren](../EN/img/install_desktop.jpg)

Das war es. Ab jetzt öffnen Sie den Editor über sein Symbol, mit oder ohne Internet. Er merkt sich Ihre Einstellungen, den Ordner Ihrer SD-Karte und Ihre Ziele.

Auf einem Mac kann auch Safari ihn installieren (Menü **Datei** > **Add to Dock**), aber nur Chrome und Edge schreiben direkt auf die SD-Karte.

### Computer: 100 % offline

1. **Entpacken** Sie `EdgeTX-Switcher-Config-App.zip`:
   - **Windows**: Rechtsklick auf die ZIP-Datei > **Extract All…**, dann den neuen Ordner öffnen;
   - **Mac**: Doppelklick auf die ZIP-Datei: Daneben erscheint ein Ordner.
2. **Starten Sie den Editor:**
   - **Windows**: Doppelklick auf **Start EdgeTX Switcher Config (Windows).bat**.
     Zeigt Windows „Windows protected your PC“ (Der Computer wurde durch Windows geschützt), klicken Sie auf **More info**, dann auf **Run anyway**. Diese Meldung erscheint, weil die Datei kostenlos und nicht von einer Firma signiert ist; sie startet nur den Editor auf diesem Computer.
   - **Mac**: Rechtsklick auf **Start EdgeTX Switcher Config (Mac).command**, dann **Öffnen** (nur beim ersten Mal). Weigert sich der Mac weiterhin, öffnen Sie **System Settings** > **Privacy & Security** und klicken Sie auf **Open Anyway**. Python 3 wird gebraucht: Fehlt es, sagt es das Fenster; benutzen Sie dann die Seite des Editors.
   - **Linux**: Führen Sie `start-linux.sh` aus (Python 3 nötig).
   ➜ Ein kleines schwarzes Fenster öffnet sich: Lassen Sie es offen. Der Editor öffnet sich dann in Chrome oder Edge.
3. Klicken Sie oben im Editor auf **App installieren**, dann auf **Install**.
   ➜ Der Editor öffnet sich in einem eigenen Fenster, und sein Symbol erscheint im Startmenü, im Dock oder auf dem Desktop.

![Die Windows-Warnung beim ersten Start](../EN/img/install_smartscreen.jpg)

Das war es. Ab jetzt öffnen Sie den Editor über sein Symbol: Das schwarze Fenster wird nicht mehr gebraucht. Der kleine Server des Startprogramms ist nur von diesem Computer aus erreichbar.

### Prüfen, dass nichts über das Internet geht

Schalten Sie nach der Installation das WLAN aus (oder den Flugmodus ein) und öffnen Sie den Editor über sein Symbol: Er arbeitet normal. Der Editor nutzt keinen Online-Dienst: keine Statistik, keine Werbung, kein Konto. Er liest im Internet nur die Nummer seiner neuesten Version, vor jedem Schreiben, um aktuell zu bleiben. Der Server der Editorseite sieht nur, dass die Seite geöffnet wurde, wie bei jeder Seite; Ihre Dateien sieht er nie. Die Seite Ansagen lädt außerdem einmalig und auf Ihren Wunsch ihr Sprachmodul herunter; Ihre Ansagen werden nicht gesendet.

### Ohne etwas zu installieren

Auf einem Computer öffnet ein Doppelklick auf `index.html` den Editor im Browser. Das ist praktisch zum Ausprobieren. Der Browser fragt dann jedes Mal erneut nach dem Zugriff auf den Projektordner.

### Wenn die Installation nicht klappt

- **Ich sehe „App installieren“ nicht.** Benutzen Sie Chrome oder Edge (Safari auf iPhone und iPad). Schauen Sie unter Android im Menü **⋮** nach. Vielleicht ist der Editor schon installiert: Suchen Sie sein Symbol.
- **Die .bat-Datei sagt, das ZIP sei zu entpacken.** Das ZIP wurde nicht entpackt: Rechtsklick auf die ZIP-Datei > **Extract All…**, dann die .bat-Datei aus dem neuen Ordner starten.
- **Ich habe das schwarze Fenster geschlossen.** Die installierte App läuft ohne es. Vor der Installation starten Sie einfach das Startprogramm noch einmal.
- **Das Startprogramm sagt, der Port sei belegt.** Ein anderes Programm benutzt Port 8765. Schließen Sie es und starten Sie das Startprogramm erneut.

## Erste Schritte

**Ein Projekt ist eine Arbeitskopie der Dateien Ihrer Fernsteuerung, aufbewahrt auf Ihrem Gerät.** Es vereint drei Dinge, die immer zusammengehören: die Struktur der SD-Karte, das EdgeTX-Modell und die EdgeTX-Switcher-Konfiguration. Sie arbeiten am Projekt und schreiben es dann in die Fernsteuerung. Der Editor arbeitet nie direkt in der Fernsteuerung.

Beim ersten Mal tippen Sie auf **Neues Projekt**:

| Schritt | |
| --- | --- |
| **1. Ausgangsstruktur** | Die per USB angeschlossene Fernsteuerung, ein Ordner des Geräts (die Struktur von Companion, eine Kopie der SD-Karte) oder eine vollständige Sicherung. Der Editor prüft, dass es wirklich die Struktur einer Fernsteuerung ist. Darin wird nichts geändert. |
| **2. Modell und Konfiguration** | Das EdgeTX-Modell: Das auf der Fernsteuerung gewählte wird vorgeschlagen; **Neues Modell…** legt eines an. Seine Konfiguration: Behalten Sie die der Struktur, oder ersetzen Sie sie durch ein Profil (Quad, Tinywhoop, Flugzeug, Segler, Hubschrauber, Auto …) oder durch leere Einstellungen. |
| **3. Projektordner** | Ein leerer Ordner dieses Geräts: Sie können im Fenster, das sich öffnet, einen anlegen. Ein Ordner, der schon Dateien enthält, oder das Stammverzeichnis eines Laufwerks oder einer Karte wird abgelehnt. |

Die Schritte folgen nacheinander; **Ändern** führt zu einem erledigten Schritt zurück. **Projekt anlegen** kopiert dann die Dateien, liest sie erneut und vergleicht sie. Protokolle, Bildschirmfotos, Firmware und die Stimmen der anderen Sprachen bleiben weg.

Sie haben die Struktur einer Fernsteuerung schon in einem Ordner dieses Geräts, zum Beispiel die von Companion? **Projekt öffnen** öffnet sie unverändert.

![Der Startbildschirm des Editors](../EN/img/editor_home.jpg)

![Neues Projekt](../EN/img/editor_steps.jpg)

**Die nächsten Male.** Eine große Schaltfläche **Fortsetzen** zeigt das Modell und das Datum: Sie öffnet alles wieder, auch die noch nicht gespeicherten Änderungen. Darunter zeigt **Projektordner**, wo das Projekt liegt, und **Wechseln** öffnet ein anderes.

**Der Pfad des Ordners.** Ein Browser gibt dem Editor nur den Namen eines Ordners, nie seinen Pfad. Tippen Sie auf einem Computer auf den Stift neben dem Ordner und fügen Sie einmal seinen vollständigen Pfad ein: Der Editor prüft, ob er zu diesem Ordner führt, merkt ihn sich auf diesem Gerät und zeigt ihn überall. Ein Symbol unterscheidet das Stammverzeichnis einer Karte oder eines Laufwerks von einem gewöhnlichen Ordner.

![Fortsetzen](../EN/img/editor_resume.jpg)

**Woran Sie arbeiten.** Das Modell, das Projekt und der Hinweis „gespeichert“ oder „nicht gespeichert“ sind immer zu sehen, auf der Seite Tasten und auf der Seite Modell: neben dem Namen in der oberen Leiste oder, auf dem Smartphone und in einem schmalen Fenster, in einer Zeile direkt darunter. Tippen Sie auf diese Zeile, um das Menü **Projekt** zu öffnen.

Später finden Sie alles in den beiden Menüs der oberen Leiste, **Projekt** und **Speichern · Exportieren**, auf der Seite Tasten und auf der Seite Modell dieselben. Eine auf der Seite abgelegte vollständige Sicherung wird zum Ausgangspunkt eines neuen Projekts; eine einzelne Datei wird nicht geöffnet, denn sie gehört zu ihrem Modell und ihrer Struktur. Beim ersten Start stellt eine kurze Führung den Bildschirm vor; sie lässt sich in den Einstellungen des Programms erneut ansehen.

Um an die SD-Karte zu kommen, schließen Sie die Fernsteuerung per USB an und wählen Sie dort den Modus **USB Storage**: Die Karte erscheint wie ein USB-Stick.

**Ein Projekt liegt nie im Stammverzeichnis einer Karte oder eines Laufwerks.** Es ist ein Ordner Ihres Geräts. Wählen Sie die Fernsteuerung selbst, schlägt der Editor vor, daraus ein neues Projekt zu machen. Er prüft auch, ob der gewählte Ordner wirklich die Struktur einer Fernsteuerung ist (Datei `edgetx.sdcard.version`, Ordner `MODELS`, `SCRIPTS`…); sonst lehnt er ihn ab und sagt es. Siehe [Das Projekt](#das-projekt).

**Der Arbeitsbildschirm** liest sich von links nach rechts:

- links die **Seiten** als Miniaturen;
- in der Mitte die **Tasten** und der **Bildschirm** der Fernsteuerung;
- rechts die Reiter **Global**, **Footer**, **Status** (und **Leiste** im Touch-Modus), dann die **Einstellungen** des gewählten Elements.

Auf einem Smartphone oder in einem schmalen Fenster stehen diese Reiter (**Global**, **Footer**, **Status**, **Leiste**) über den Seiten.

Die **Fernsteuerung** wird beim Öffnen eines Projekts von selbst erkannt. Um eine andere zu wählen, klicken Sie auf ihren Namen unter dem Dateinamen (oder ⚙️ > 🔧 > **Fernsteuerung und Bildschirmgrößen**): Jede Fernsteuerung hat eine eigene Zeile, auch wenn zwei denselben Bildschirm haben. Die Vorschau nimmt die Größe ihres Bildschirms an, und die Tasten nehmen die Form ihrer Tasten an, wenn sie bekannt ist ([Einzelheiten](#einstellungen-des-werkzeugs)).

Jede Einstellung hat hinter einem kleinen **?** eine Hilfe in einem Satz, mit einem Link zum passenden Teil des Handbuchs. **Große Schrift** (große Schrift) und dauerhaft sichtbare Hilfe stellen Sie in den Einstellungen des Werkzeugs ein.

## TEST-Modus

Die Datei öffnet sich im **TEST**-Modus (grün). In der Vorschau erinnert ein grünes **T** oben links in der oberen Leiste, an der Stelle des EdgeTX-Logos der Fernsteuerung, an den Modus; in EDIT blinkt ein rotes **E**. Der Rest der Leiste bleibt sichtbar. Der Bildschirm reagiert wie der der Fernsteuerung: Probieren Sie Ihre Einstellungen aus, bevor Sie sie kopieren.

![TEST-Modus](../EN/img/editor_simulation.jpg)

| Um … | Tun Sie … |
| --- | --- |
| Eine Taste zu drücken | Klicken Sie auf ihre Taste oder ihr Feld, oder tippen Sie 1 bis 6 auf der Tastatur. |
| Umzublättern | Klicken Sie auf die Pfeile unter dem Bildschirm oder benutzen Sie ← und → auf der Tastatur. |
| Das Footer-Menü zu zeigen | Schalten Sie den Schalter **Footer** ein (der Name jedes Schalters steht direkt darüber). |
| Die Ansagen zu hören | Schalten Sie den Schalter **Audio** ein. Es sind die Ansagen der Tasten und der Seiten; die Namen in der Statustabelle sind Texte, auf der Fernsteuerung wie hier, und werden nicht gesprochen. Die der Play-track-Funktionen und der [Lua-Skripte des Modells](#die-lua-skripte-des-modells) sind immer zu hören: Auch auf der Fernsteuerung schaltet der Schalter `MUTE` sie nicht ab. |
| Die Pieptöne zu hören und zu sehen | Schauen Sie auf den Lautsprecher **Pieptöne** rechts von **Scharf**: Er leuchtet bei jedem Piepton der Fernsteuerung auf (siehe [unten](#die-pieptöne)). |
| Den Test mit der echten Fernsteuerung zu bedienen | Schließen Sie sie per USB an, im Joystick-Modus (siehe [unten](#die-echte-fernsteuerung)). |
| Die Sperre im Flug zu testen | Schalten Sie den Schalter **Scharf** ein. Ist das Schloss zu, erscheint LOCKED, und die Tasten sind gesperrt; blättern nur Trimmungen um, tun es die Pfeile nicht mehr. |
| Die Statustabelle zu ändern | Ziehen Sie die Bereiche der Kanäle unter dem Bildschirm (oder ← und →, wenn ein Bereich gewählt ist). |
| Einen Knüppel zu bewegen | Ziehen Sie seine Zeichnung unter dem Bildschirm, wenn die Fernsteuerung LEDs um die Knüppel hat (siehe [unten](#die-knüppel-und-ihre-leds)), oder benutzen Sie den Teil **TEST** der Seite **Modell**. |
| Die Antwort der Drohne zu simulieren | Tippen Sie unter **Simulierte Telemetrie** (wenn die [Bestätigung per Telemetrie](#bestätigung-per-telemetrie) an ist) einen Kanal an, damit die Drohne ihn nicht mehr bestätigt. |
| Zum Anfangszustand zurückzukehren | Klicken Sie auf **Zurücksetzen**. |

Unter jeder Taste steht der Text ihres Feldes, wie auf der Fernsteuerung.

**Es wird eine einzige Fernsteuerung getestet.** Hat der Satz ein EdgeTX-Modell, zeigen dieser Modus und der Teil **TEST** der Seite **Modell** dieselbe Fernsteuerung: Schärfen, Kanäle, Footer-Menü, Ton, aktuelle Seite, gedrückte Tasten und Trimmungen sind auf beiden Seiten gleich. Die Kanäle werden aus dem Modell berechnet, wie es nach dem Speichern sein wird.

- **Scharf** und die Bereiche der Kanäle bewegen die Bedienelemente des Modells: Um ein Modell zu schärfen, das SE unten, SF gedrückt und Gas auf null verlangt, macht der Editor diese Bewegungen, und die Seite Modell zeigt SE unten.
- Wird ein Kanal von einer Taste von EdgeTX Switcher gesteuert, drückt sein Bereich diese Taste.
- Kann kein Bedienelement den verlangten Wert geben, wird der Kanal **erzwungen**: Das steht unter dem Bereich und auf der Seite Modell, bis das Modell ihn ändert oder bis **Zurücksetzen**.

Ohne EdgeTX-Modell wirken der Schalter **Scharf** und die Bereiche nur auf den Bildschirm.

Klicken Sie auf **EDIT**, um die Einstellungen zu ändern.

### Die Knüppel und ihre LEDs

Manche Fernsteuerungen haben einen LED-Ring um jeden Knüppel. EdgeTX steuert ihn mit Lua-Skripten in `/SCRIPTS/RGBLED/`, gestartet von den Spezialfunktionen **RGB leds** des Modells oder der Fernsteuerung: feste Farbe, Regenbogen, wandernder Punkt, Licht, das dem Knüppel folgt …

![TEST: die Knüppel und ihre LEDs, auf beiden Seiten von Reset](../EN/img/editor_leds.jpg)

- **Seite Tasten**: Hat die Fernsteuerung diese LEDs und benutzt das Modell sie, ist auf jeder Seite von **Zurücksetzen** ein Knüppel gezeichnet.
- **Seite Modell**, Teil **TEST**: Beide Knüppel sind immer gezeichnet, mit ihren Trimmungen; der Ring leuchtet, wenn die Fernsteuerung einen hat.
- **Die echten Skripte laufen**, die des Projekts, 20-mal je Sekunde wie auf der Fernsteuerung. Löst eine Taste eine andere Spezialfunktion aus, ändert sich das Licht sofort. Hat das Projekt diesen Ordner nicht, benutzt der Editor die mit EdgeTX gelieferten Skripte.
- **Einen Knüppel bewegen**: Ziehen Sie seine Zeichnung; am Rand des Rings ist er am Ende seines Wegs. Doppelklick oder doppeltes Tippen: zurück zur Mitte. Die Schieberegler der Seite Modell und die Kanäle folgen.
- Ein Skript, das nicht auf der SD-Karte ist oder mit einem Fehler anhält, wird unter den Knüppeln genannt.

Fernsteuerungen, für die EdgeTX die Lage der LEDs angibt: RadioMaster TX15, TX15 MAX, GX15, GX10, TX16S MK3, FlySky ST16. Bei Jumper T15 Pro, T18-H7 und T22 steuert EdgeTX eine einzige Farbe für alles: Der Ring ist einfarbig. Die Ringe sind manchmal Zubehör: Der Editor zeigt, was das Modell verlangt, nicht, was an Ihrer Fernsteuerung verbaut ist. Die Farben wurden mit denen der aus den Quellen übersetzten Firmware EdgeTX 2.12.5 verglichen, über mehr als 6000 Zyklen, mit den 21 Skripten von EdgeTX.

### Die Pieptöne

Der Lautsprecher **Pieptöne** rechts vom Schalter **Scharf** auf den Seiten Tasten und Modell ist in Ruhe grau. Er leuchtet je Piepton einmal auf: zweimal kurz bei einem doppelten Piepton, dreimal bei einem dreifachen. Der Ton ist gleichzeitig zu hören, mit der Höhe und Länge der Fernsteuerung.

| Was piept | Einzelheiten |
| --- | --- |
| **Mix warning** (Warning 1, 2 oder 3 einer Mischerzeile) | 1, 2 oder 3 Pieptöne alle 4 Sekunden, solange die Zeile wirkt |
| Funktionen **Play sound** | Die 16 Töne von EdgeTX, mit ihrer Wiederholung |
| **Trimmungen** | Bei jedem Schritt, in der Mitte und am Ende; eine abgeschaltete Trimmung piept nicht |
| **Knüppel und Potis in der Mitte** | Wenn sie in **Center beep** gewählt sind, in den Modelleinstellungen der Fernsteuerung |
| **Timer** | Countdown und Ende; die Timer laufen in TEST, und eine Zone **Timer** der oberen Leiste zeigt ihren Wert |

- **Warum dieser Piepton?** Fahren Sie mit der Maus über den Lautsprecher oder tippen Sie ihn an: Der letzte Piepton wird erklärt, zum Beispiel „mix warning, CH8 BUZZER (1 beep)“.
- Hat das Projekt für ein Ereignis eine Sprachdatei (`SYSTEM/midtrim.wav`, `mixwarn1.wav`, `timovr1.wav` …), spielt die Fernsteuerung sie statt des Pieptons ab: der Editor auch.
- **Durchgestrichener Lautsprecher**: Die Einstellung **Pieptöne** der Fernsteuerung steht auf „keiner“ oder „nur Warnungen“ (Teil **Einstellungen der Fernsteuerung**).
- Der Ton wird in den Einstellungen des Werkzeugs abgeschaltet; der Lautsprecher leuchtet weiterhin auf.
- Nicht simuliert: die Warnungen der Fernsteuerung (Akku, Telemetrieverlust, Prüfungen beim Einschalten), der Piepton der Tasten und des Bildschirms und die Vibrationen.

Die Pieptöne und die Timer wurden mit der aus den Quellen übersetzten Firmware EdgeTX 2.12.5 verglichen: mehr als 340.000 identische Pieptöne, im selben Augenblick.

### Die echte Fernsteuerung

> ⚠️ **Experimentell**: Dieser Modus ist neu. Er wurde mit einer RadioMaster TX15 MAX erprobt.

Per USB angeschlossen kann Ihre Fernsteuerung den Test bedienen: Sie bewegen ihre Knüppel und Schalter, und die Seiten Tasten und Modell folgen. Es ist nichts zu installieren.

1. Öffnen Sie Ihr Modell im Editor und wählen Sie **TEST**.
2. Schließen Sie die eingeschaltete Fernsteuerung per USB an. Wählen Sie dort **USB Joystick (HID)**. Eine Fernsteuerung hat je Anschluss nur einen Modus: Ziehen Sie sie nach dem Storage-Modus ab und stecken Sie sie wieder an.
3. Wählen Sie auf der Fernsteuerung dasselbe Modell und bewegen Sie einen Knüppel. Der Schalter **Radio** rechts von **Pieptöne** schaltet sich von selbst ein, und eine grüne Zeile nennt die Fernsteuerung.

> ⚠️ **Die Fernsteuerung sendet weiter.** Lassen Sie Drohne oder Flugzeug ausgeschaltet oder nehmen Sie die Propeller ab.

![TEST: Die echte Fernsteuerung bedient; eine Taste, die sie nicht meldet, hat eine gepunktete Nummer](../EN/img/editor_usb.jpg)

In diesem Modus sendet eine EdgeTX-Fernsteuerung nur ihre Kanäle. Aus dem Modell findet der Editor die Bedienelemente, die sie erzeugen:

| Die Fernsteuerung sendet | Der Editor findet |
| --- | --- |
| **CH1 bis CH8**: ihren Wert, von −100 bis +100 % | Die Stellung der Knüppel und Potis, die Schalter und die Tasten, die diesen Wert ergeben |
| **CH9 bis CH32**: nur „über null“ oder nicht | Den Schalter oder die Taste, die den Kanal von einer Seite auf die andere bringt |
| Sonst nichts: weder die angezeigte Seite noch den Druck auf SW1 bis SW6 noch die Trimmungen | Eine Taste oder ein Schalter wird an dem Kanal erkannt, den er ändert; ändert er keinen, klickt man ihn im Editor an |

- **Gepunktete Nummer** unter einer Taste: Die Fernsteuerung meldet diese Taste nicht, weil sich beim Drücken kein empfangener Wert ändert. Klicken Sie sie im Editor an.
- **Was die Fernsteuerung über jedes Bedienelement sagt**: steht unter den Potis und Schaltern der Seite **Modell** und zusammengefasst hinter **Einzelheiten**. Beispiele: „reported only when it passes −90 % (CH12)“ für ein nur als Schwelle benutztes Poti, dessen Stellung die Fernsteuerung nicht sendet; „reported only with SF“ für eine Kombination; „von der Fernsteuerung nicht gemeldet“ für ein Bedienelement, von dem kein Kanal abhängt.
- **Footer-Menü**: Es öffnet sich auch im Editor, wenn sein Schalter allein einen Kanal ändert. Sonst benutzen Sie den Schalter **Footer** des Editors. Seine Tasten ◀ ▶ ändern keinen Kanal: Die Fernsteuerung meldet sie nicht.
- **Letzte empfangene Geste**: Die grüne Zeile sagt, was der Editor gerade gefunden hat, zum Beispiel „SE↓ + SF (CH5)“. Ergeben mehrere Bedienelemente denselben Wert, wählt er die einfachste Geste.
- **Noch nicht empfangen**: Bei manchen Geräten kommt ein Kanal erst an, wenn er sich bewegt hat. Bewegen Sie jeden Knüppel und jeden Schalter einmal.
- **Erzwungener Wert**: Kein Bedienelement des Modells ergibt den empfangenen Wert. Prüfen Sie, dass die Fernsteuerung auf demselben Modell mit denselben Einstellungen steht.
- **Töne**: Die Fernsteuerung spielt ihre Ansagen und Pieptöne, der Editor seine. Ist die Fernsteuerung angeschlossen, wird für dort bereits bewegte Bedienelemente nichts abgespielt. Um den Editor stummzuschalten, schalten Sie in **Einzelheiten** **Ansagen und Pieptöne auch im Editor abspielen** aus; der Lautsprecher **Pieptöne** leuchtet weiterhin auf.
- **Seiten**: Eine Trimmung oder Taste, die auf der Fernsteuerung umblättert, blättert nicht im Editor um, weil die Fernsteuerung es nicht sendet. Blättern Sie im Editor mit den Pfeilen oder den Trimmungen der Seite Modell um. Erkennt der Editor eine auf der Fernsteuerung gedrückte Taste, zeigt er die Seite dieser Taste.
- **Wieder selbst bedienen**: Schalten Sie den Schalter **Radio** aus. Solange er an ist, lässt sich ein von der Fernsteuerung gehaltenes Bedienelement im Editor nicht bewegen.

Nötig ist Chrome oder Edge auf einem Computer oder Chrome 156 (oder neuer) unter Android. Auf iPhone und iPad empfängt ein Browser die Fernsteuerung nicht. Der USB-Joystick des Modells muss im Modus **Classic** stehen, der Anfangseinstellung von EdgeTX.

Geprüft mit den USB-Berichten der aus den Quellen übersetzten Firmware EdgeTX 2.12.5, gelesen wie von Chrome unter Windows und Chrome unter Android: 216 Gesten an einem Quad, einem Tiny Whoop, einem Nurflügler, einem Segler und einem Hubschrauber, alle gefunden.

## EDIT-Modus

Klicken Sie im **EDIT**-Modus (rot) auf das, was Sie ändern möchten: Die Einstellungen öffnen sich rechts. Die Vorschau folgt jeder Änderung. Über dem Bildschirm und den Tasten ist der Mauszeiger in EDIT ein Stift und in TEST eine Hand. Dieser Schalter befindet sich in der oberen Leiste, an derselben Stelle wie Schreiben / Lesen auf der Modellseite; auf einem Telefon ist es **E** / **T**.

![EDIT-Modus: Einstellungen der Taste SW2](../EN/img/editor_edit.jpg)

### Seiten

Klicken Sie links in der Spalte auf eine Seite. Rechts stellen Sie Namen, Titel, Zahl der Tasten je Reihe, Gruppenanzeigen und Ton ein. Die Schaltflächen **Nach vorn**, **Nach hinten**, **Duplizieren** und **Löschen** verschieben, kopieren oder löschen die Seite.

Wenn Sie eine zweite Seite hinzufügen und noch nichts umblättert, fügt der Editor dem Footer-Menü die zwei Pfeile hinzu (SF halten, dann SW1 oder SW6) und sagt es. Eine Trimmung wird nie benutzt, ohne dass Sie sie wählen.

**Mit der Maus oder dem Finger** ziehen Sie eine Miniatur (mit dem Finger: lange drücken, dann ziehen):

- auf eine andere Seite: Beide Seiten werden rot umrahmt und mit einem Pfeil ⇄ verbunden; beim Loslassen bietet der Editor an, sie zu **vertauschen**, die Seite **nur zu verschieben** oder sie hinter der Zielseite zu **duplizieren**;
- auf **Seite hinzufügen**: Ein **+** erscheint mit „Am Ende duplizieren“; beim Loslassen wird die Seite ohne Rückfrage ans Ende kopiert;
- mit **Ctrl** (Option auf dem Mac) erscheint ein **+**: Beim Loslassen bietet der Editor gleich an, die Seite hinter der Zielseite zu **duplizieren**.

Nähert sich der Finger oder die Maus einem Ende der Seitenliste, scrollt die Liste von selbst, am Rand schneller; sie hält an, sobald Sie sich entfernen. Die Liste bleibt stehen, wenn Sie etwas ändern oder eine andere Seite sich öffnet.

Eine Kopie einer Seite übernimmt die Ausgänge der Tasten nicht (logische Schalter, globale Variablen), da sie doppelt wirken würden: Legen Sie sie auf der Kopie fest.

**Seiten übernehmen aus…** unter der Liste kopiert Seiten einer anderen Konfiguration (eine Datei des Projekts oder eine andere Datei). Haken Sie die Seiten an: Sie kommen hinter Ihre. Eine Option übernimmt auch die allgemeinen Einstellungen, das Footer-Menü und die Statustabelle. Die Ausgänge erhalten Nummern, die hier und im EdgeTX-Modell frei sind; die geänderten Nummern werden gezeigt.

### Tasten

Klicken Sie auf eine Taste oder ein Feld des Bildschirms. Sie stellen ein:

- den **angezeigten Text** oder ein **Symbol**;
- die **Ansage**, mit ▶ anzuhören (siehe [Ansagen](#ansagen));
- **was die Taste steuert**: einen logischen Schalter oder eine globale Variable. Die vorgeschlagene Nummer ist in den Einstellungen und im EdgeTX-Modell frei. Direkt darunter sagt die Zeile **Kanal**, welchen Kanal des Modells sie steuert und welcher Wert gesendet wird, mit einer Schaltfläche zum Wählen oder Ändern (siehe [Tasten mit den Kanälen verbinden](#die-tasten-mit-den-kanälen-verbinden));
- die **Farben**, wenn sie an und wenn sie aus ist;
- das **Blinken**, den Text im ausgeschalteten Zustand und den Zustand beim Einschalten;
- ein **Informationsfenster**: ein Text, der bei jedem Druck über allem erscheint, während die Taste wirkt, mit der Versionsnummer von EdgeTX Switcher in klein. Seine Dauer steht in den allgemeinen Einstellungen (Vorgabe 3 s). In TEST erscheint es wie auf der Fernsteuerung. In der mitgelieferten Datei hat das Zahnrad des Footer-Menüs eines: So sehen Sie auf der Fernsteuerung einfach die installierte Version.

Um dieselbe Funktion von zwei Stellen aus zu steuern (zwei Seiten oder eine Seite und das Footer-Menü), geben Sie zwei Tasten außerhalb jeder Gruppe genau dieselben Ausgänge: Sie werden **verknüpfte Tasten** und teilen sich einen einzigen Zustand, in TEST wie auf der Fernsteuerung.

### Gruppen

Über dem Bildschirm sind die Tasten einer Gruppe in einer **Blase** zusammengefasst. Eine Gruppe lässt sich auf zwei Arten bilden:

- **die Griffe**: Ist der Zeiger über der Reihe oder ist die Blase gewählt (tippen Sie eine ihrer Tasten an), erscheint an jedem Ende ein schmaler Griff, auch am Rand der Reihe. Ziehen Sie ihn nach außen, um eine Nachbartaste hinzuzufügen, nach innen, um eine zu entfernen (zum Beispiel lässt der rechte Griff einer Gruppe SW4–SW6, auf SW5 gezogen, SW6 allein). Auf einem Smartphone liegen die Griffe unter der Reihe, mit einer feinen gepunkteten Linie mit dem Rand der Blase verbunden;
- **ein langer Druck** auf eine Taste: Um sie füllt sich ein Ring. Ist er geschlossen, tippen Sie die Nachbartasten an, um sie zur Gruppe hinzuzufügen oder herauszunehmen. Ein **grünes Häkchen** markiert die Ausgangstaste: Tippen Sie es an oder drücken Sie die Eingabetaste, um zu bestätigen. Esc bricht die ganze laufende Gruppierung ab.

Die Art der Gruppe, RADIO oder EXCLUSIVE, wird in ihren Einstellungen gewählt.

**Die Einstellung gehört zur Gruppe, der Wert zur Taste.** Ist das Modell geöffnet, steht auf der Blase, was die Gruppe steuert, und unter jeder Taste ihr Wert (60 %, 80 %, PIDMIN…). Tippen Sie auf einen Wert, um ihn mit einem Schieberegler zu ändern; derselbe Regler ist auch in der Verbindungsansicht des Modells. Ist die Gruppe eine Auswahl (zum Beispiel ein Tuning-Profil), gibt es keinen Schieberegler: Das Fenster bietet die Namen an, und die Taste, die den gewählten Namen hatte, erhält den anderen; der Name wird dort geändert, und der genaue Wert steht in den erweiterten Einstellungen. Die Gesten an der Blase genügen:

- eine **hinzugefügte** Taste übernimmt die Einstellung der Gruppe, mit einem vorgeschlagenen Wert zwischen den vorhandenen;
- eine **herausgenommene** Taste steuert nichts mehr: Ihre Blase ist gepunktet, sie kann neu verbunden werden. Zurück in der Gruppe erhält sie ihren Wert wieder, auch nach dem Schließen des Editors: Er bleibt auf diesem Gerät, nicht in der Datei;
- eine Taste, die in eine andere Gruppe **wechselt**, verlässt die alte Einstellung und übernimmt die neue;
- einzelne Tasten, die **zusammengefasst** werden, behalten, was sie steuerten; nur eine ist jeweils aktiv.

Eine Meldung sagt, was sich geändert hat; **Rückgängig** nimmt die Geste in einem Schritt zurück, Tasten und Modell zusammen. Eine zu besondere, von Hand gemachte Einstellung wird nicht verändert: Die hinzugefügte Taste bleibt frei, und das wird gesagt.

### Footer-Menü, Statustabelle und allgemeine Einstellungen

Die Reiter oben in der rechten Spalte öffnen:

- **Footer** (Footer-Menü): seine Tasten, die Bedienelemente, die es zeigen, und die Dauer der Impulse;
- **Status** (Statustabelle): ihre Felder, die beobachteten Kanäle, den Text jedes Werts und die Bestätigung per Telemetrie;
- **Global** (allgemeine Einstellungen): die Sprache, die Bedienelemente zum Umblättern, die Ansagen, die Farben, die Sperre im Flug, den Touch-Modus und den 6-Stufen-Wahlschalter.

In den allgemeinen Einstellungen und der Statustabelle bleiben die Tasten der aktuellen Seite mit ihren Blasen sichtbar, wie beim Footer-Menü. Tippen Sie eine an, um sie zu bearbeiten: Ihre Seite öffnet sich, mit dieser Taste gewählt. Nur der Schalter **Footer** über den Tasten (oder das Bedienelement, das es anzeigt) blendet dieses Menü in der Vorschau ein oder aus: Ein Wechsel des Reiters oder der Seite ändert daran nichts.

Ein Link **Standardwert** setzt eine Einstellung auf ihren ursprünglichen Wert zurück.

### Bestätigung per Telemetrie

Die Drohne kann bestätigen, dass der verlangte Zustand wirklich ihrer ist: Im Feld der Statustabelle erscheint ein kleines grünes Häkchen oder, wenn sie ihn nicht bestätigt, ein kleines rotes Kreuz mit einer Ansage. Das Prinzip, was die Drohne bestätigen kann und was auf Seiten der Drohne und von ELRS nötig ist, steht im Handbuch des Skripts, Teil [Bestätigung per Telemetrie](MANUAL.md#bestätigung-per-telemetrie).

![Reiter Status: Bestätigung per Telemetrie](../EN/img/editor_telemetry.jpg)

Schalten Sie im Reiter **Status** **Den tatsächlichen Zustand der Drohne prüfen** ein. Der Editor erkennt das Schärfen und den Flugmodus an Ihren Feldern und an der Sperre und bereitet ihre Prüfung vor. Danach stellen Sie bei Bedarf ein:

- die **gemeinsame Fehleransage**: „Telemetriefehler“, mitgeliefert, oder Ihre eigene;
- die **gemeinsame Frist**: die Zeit, die die Drohne zum Antworten hat, von 0.5 bis 20 Sekunden (am Anfang 5 Sekunden);
- für **jeden geprüften Kanal**: die erwartete Antwort bei jedem Wert (Armed, Disarmed, Modus Angle …), eine eigene Ansage und Frist und den zu lesenden Sensor. `FM` gibt den Flugmodus; ein anderer Sensor der Drohne gibt eine Zahl. Die Sensoren der **Funkverbindung** (`RQly`, `TPWR`, `1RSS` …) stehen in der Liste getrennt: Sie sagen nichts über die Drohne;
- **Kanal hinzufügen…**: Auch ein Kanal ohne Feld lässt sich prüfen; die Ansage ist dann das einzige Zeichen.

Dieselben Einstellungen stehen auch in jedem Feld unter seinen Werten. Ändert sich ein Wert oder der Kanal des Feldes, folgt die Prüfung. Lässt sich nichts prüfen (Turtle-Modus, Piepser, Videoleistung oder PIT-Modus mit Betaflight), sagt es der Editor.

Damit der Flugmodus bei Betaflight öfter kommt, schalten Sie die Messungen ab, die Sie nicht benutzen. In dessen CLI: `set telemetry_disabled_pitch = ON`, `set telemetry_disabled_roll = ON`, `set telemetry_disabled_heading = ON`, `set telemetry_disabled_altitude = ON`, dann `save`.

Fehlt der Sensor `FM` im EdgeTX-Modell, wird er beim Speichern hinzugefügt, wie die anderen Einstellungen, die EdgeTX Switcher braucht.

**In TEST** wird unter dem Bildschirm und im Teil TEST der Seite Modell eine Drohne simuliert: an oder aus, und für jeden geprüften Kanal bestätigt oder nicht bestätigt. Frist, Kreuz und Ansage sind die der Fernsteuerung.

### Eine Taste oder ein Feld kopieren

Eine Taste lässt sich auf eine andere kopieren, auf derselben Seite, auf einer anderen Seite oder ins Footer-Menü. Ein Feld der Statustabelle lässt sich in ein anderes Feld kopieren.

1. **Drücken Sie lange** auf die Taste oder auf die Taste bzw. das Feld auf dem Bildschirm: Ein roter Ring füllt sich.
2. **Ziehen** Sie, ohne den Finger zu heben: Die Quelle ist rot umrahmt, und ein roter Pfeil folgt der Geste. Das Ziel ist rot gestrichelt umrahmt, mit seinem Namen.
3. Für eine andere Seite bleiben Sie kurz auf ihrer Miniatur: Sie öffnet sich (nahe einem Ende scrollt die Seitenliste von selbst). Für das Footer-Menü bleiben Sie kurz auf seiner Schaltfläche oben in der Spalte.
4. **Loslassen** über dem Ziel: Die Kopie wird mit ihren Werten gezeigt (Text, Ansage, Farben), die Sie ändern können. Das Ziel darf leer oder schon belegt sein: Die neuen Werte gelten.
5. **Enter** oder **Kopieren** bestätigt; **Esc** oder **Abbrechen** bricht ab.

Im Kopierfenster wird nichts als Code eingegeben:
- **der Text** wird getippt oder mit **Piktogramm…** durch ein Symbol ersetzt;
- **die Farben** werden in der Palette gewählt;
- **was die Taste steuert**, ist am Anfang leer. Fügen Sie Ausgänge mit **+ Logischer Schalter** oder **+ Globale Variable** hinzu (eine freie Nummer wird vorgeschlagen), oder klicken Sie auf **Die der kopierten Taste nehmen**. Ohne Ausgang steuert die Taste nichts.

Die Kopie behält die Art der kopierten Taste so weit wie möglich:
- im Footer-Menü **übernimmt die Zieltaste die Art der kopierten Taste**: Taster (MOMENTARY) oder nicht;
- eine Seite hat keine Taster-Tasten: Eine auf eine Seite kopierte Taster-Taste wird dort eine normale Taste;
- eine Option, die dort nicht gelten kann, wird weggelassen, und das Fenster sagt es (zum Beispiel TEXT_OFF auf einer Taste einer Gruppe);
- das **Schloss** (Option LOCK) wandert zur Zieltaste, wenn sie es tragen kann (Einzeltaste): Es wird von der ursprünglichen Taste entfernt, da es nur ein Schloss gibt. Sonst bleibt es auf der ursprünglichen Taste.

**Kopieren** ist nur bei einer Kopie ausgegraut, die wirklich nicht funktionieren kann, zum Beispiel zwei Tasten derselben Gruppe mit denselben Ausgängen. Das Problem wird rot angezeigt.

Auf einer Taste einer Seite beginnt ein Loslassen ohne Ziehen nach dem Ring die Gruppierung (siehe „Gruppen“).

### Eine Änderung rückgängig machen

Die Schaltflächen **Rückgängig** und **Wiederholen** oben gehen Änderung für Änderung zurück oder vor. Sie sind auf der Seite Tasten und auf der Seite Modell dieselben, in der Reihenfolge Ihrer Arbeit: Jeder Schritt öffnet die Seite und den Teil, in dem die Änderung gemacht wurde, und nennt sie. Sie funktionieren auch nach dem Speichern: Der Satz ist dann erneut zu speichern. Das Öffnen eines anderen Projekts oder Modells leert diese Liste; die früheren Versionen bleiben unter **Verlauf**.

## Ansagen

Unter dem Feld **Ansage** einer Taste zeigt der Editor den Zustand der Tondatei im Projekt:

- ✓ und ihr Format, wenn die Fernsteuerung sie liest;
- ⚠, wenn sie im Projekt fehlt;
- ⚠, wenn die Fernsteuerung ihr Format nicht liest, mit einem Link **Umwandeln…**.

Die Fernsteuerung liest WAV-Dateien in Mono, PCM 16 Bit mit 8, 16 oder 32 kHz, oder A-law oder µ-law mit 8 kHz.

**Ton wählen…** öffnet eine Datei des Computers: WAV, MP3, M4A oder jedes Format, das der Browser lesen kann.

1. Liest die Fernsteuerung dieses Format nicht, wird der Ton in WAV Mono 16 Bit mit 32 kHz umgewandelt. Hören Sie das Ergebnis an, bevor Sie es kopieren.
2. Der vorgeschlagene Name wird bereinigt: Buchstaben ohne Akzente, Ziffern, `_` und `-`. Der vollständige Pfad hat höchstens 42 Zeichen.
3. **Nach /SOUNDS/… kopieren** schreibt die Datei in den Ansagenordner der Struktur und liest sie dann zurück. Eine vorhandene Datei wird nie ohne Ihre Zustimmung ersetzt.

Kann der Browser im Projekt nicht schreiben, wird der Ton heruntergeladen: Kopieren Sie ihn selbst.

### Ansagen erstellen

Die Seite **Ansagen** (Seite Modell, Gruppe Einstellungen) erstellt eine Ansage aus einem Text, mit der Stimme eines Ansagen-Ordners.

1. **Ordner wählen…**: ein Ordner Ihres Geräts mit den Ansagen einer einzigen Stimme, möglichst etwa zehn. Er muss außerhalb des Projekts und der Fernsteuerung liegen. Ohne eigene Stimme nehmen Sie **Die mitgelieferte freie Stimme**.
2. **Stimme analysieren**: Beim ersten Mal wird das Sprachmodul der Sprache heruntergeladen (86 bis 200 MB) und bleibt dann auf Ihrem Gerät. Drücken Sie erneut, wenn sich der Inhalt des Ordners ändert.
3. Schreiben Sie **Name der Ansage** (höchstens 8 Zeichen) und unter **Aussprache**, was die Ansage sagen soll. Drücken Sie **3 Aufnahmen erstellen**. Hören Sie sie an; **3 neue Aufnahmen** liefert weitere. Stellen Sie bei Bedarf Pausen, Tonhöhe, Tempo und Lautstärke ein.
4. **Aufnahme behalten** speichert die Datei im Ordner. Nicht behaltene Aufnahmen werden nirgends geschrieben.

- „/“ oder ein Komma setzt eine Pause; ein Wort in GROSSBUCHSTABEN wird betont;
- was unter **Aussprache** steht, wird genau so gesprochen: Schreiben Sie Zahlen und Abkürzungen so, wie sie klingen. **Automatisch** schlägt einen Text aus dem Namen vor;
- **Ansage teilweise übernehmen** behält einen Teil einer vorhandenen Ansage, damit „OSD 2“ und „OSD 3“ genau wie „OSD 1“ beginnen. Wählen Sie die Ansage im Ordner: Beim ersten Mal fragt der Editor, was sie sagt. Schreiben Sie alle Wörter, die Sie hören, damit er an der richtigen Stelle schneidet. Der Text erscheint vollständig ausgewählt unter **Aussprache**: Verkleinern Sie die Auswahl mit den beiden Griffen und ändern Sie den Rest. Der ausgewählte Teil wird unverändert übernommen. Ist der Übergang hörbar, passen Sie **Anfang des behaltenen Teils** und **Ende des behaltenen Teils** an, mit einem Schritt Ihrer Wahl.

Für eine Taste: **Meine Ansagen…**. Nur die gewählte Ansage wird in das Projekt kopiert.

> ⚠️ Verwenden Sie nur Ihre eigene Stimme, eine freie Stimme oder die einer Person, die zugestimmt hat, und geben Sie Ansagen ohne dieses Recht nicht weiter.

Verfügbar auf Deutsch, Englisch, Französisch, Italienisch, Portugiesisch und Spanisch. Nötig ist die installierte Anwendung oder die offizielle Seite. Auf iPhone, iPad und in Firefox bleiben die Ansagen in der Anwendung: **Ansagen hinzufügen…** und **Exportieren (zip)** ersetzen den Ordner.

## Touch-Modus und die obere Leiste

Schalten Sie unter **Allgemeine Einstellungen > Touch-Modus** das Antippen der Felder ein (`TOUCH = ON`) und auf Wunsch die vom Widget gezeichneten Trimmungen (`TRIMS = ON`). Der Touch-Modus wird für Fernsteuerungen mit Touchscreen angeboten.

Der Reiter **Leiste** (obere Leiste) ist immer da. Sein Schalter **Touch-Modus (TOUCH)** oben schaltet den Touch-Modus ein oder aus; ist er aus, erklärt der Reiter, dass die virtuelle Leiste nicht benutzt wird. Ist der Touch-Modus an, stellen Sie ein:

- eine Anzeige zeigt den benutzten Platz in der Breite der Leiste;
- jede Zone hat ihre Breite (− und +), ihren Platz (← und →) und ihre Einstellungen;
- **Zone hinzufügen** setzt eine neue: Seite, Uhrzeit, Zustand der Fernsteuerung, Wert, Timer, Text, Zustand eines Schalters;
- **Aus dem Modell importieren (.yml)** übernimmt die echte obere Leiste eines EdgeTX-Modells (`.yml`). Widgets, die die Leiste nicht nachbilden kann, werden zu gekennzeichneten Textzonen.

In TEST zeigt die Vorschau die Ansicht des Touch-Modus; ein Klick auf eine Zone „state of a switch“ ändert ihren Zustand, ein Klick auf die Seitenzone blättert um.

## Fernsteuerungen mit 6-Stufen-Wahlschalter

> ⚠️ **Experimentell**: Dieser Modus wurde noch nicht an einer echten Fernsteuerung erprobt.

Für TX16S MK II und MK I, T16 und T18 wählen Sie Ihre Fernsteuerung in der Liste. Schalten Sie unter **Allgemeine Einstellungen > 6-Stufen-Wahlschalter** **Die 6 Stellungen sind die Tasten** ein:

- die Quelle des Wahlschalters ist meist `6POS`;
- der Schalter „Stellung anwenden“ ist optional, zum Beispiel `SH_`;
- jede Seite hat nur eine RADIO-Gruppe, ohne Footer-Menü und Schloss; der Editor weist auf jede Abweichung hin.

In TEST stehen die Tasten für die sechs Stellungen. Die bereits eingestellte Stellung zu wählen bewirkt nichts, wie auf der Fernsteuerung. Die LED der Stellung leuchtet weiß, eine gelbe Marke zeigt die Stellung, wenn sie nicht die aktive Taste ist, und die Schaltfläche **Stellung anwenden** simuliert den Schalter `SIXPOS_APPLY`.

Die Profile berücksichtigen diesen Wahlschalter: eine Auswahlgruppe je Seite, keine Einzeltaste.

## Prüfen

Oben bestätigt die Anzeige ✅, dass die Fernsteuerung die Datei annehmen wird. Andernfalls zeigt sie die Zahl der Fehler: Klicken Sie darauf, um sie zu sehen. Die Meldungen sind die der Fernsteuerung, in der Sprache der Datei. Punkte „to check“ verhindern das Speichern nicht.

Die Zahl gilt für den ganzen Satz und ist auf der Seite Tasten und auf der Seite Modell gleich. Das Feld beschreibt die angezeigte Seite genau; eine Zeile („Seite Modell: …“ oder „Seite Tasten: …“) führt zu den Punkten der anderen.

Hat der Satz ein EdgeTX-Modell, zeigt das Feld auch dessen Zustand:

- bereit, oder die Zahl der Einstellungen, die beim Speichern ergänzt werden;
- von Hand gemachte Einstellungen, die im Weg stehen, an der betroffenen Taste, zum Beispiel ein auf AND gestellter logischer Schalter;
- die Mittel des Modells: benutzte logische Schalter von 64, benutzte globale Variablen, mit einer Warnung nahe den Grenzen.

## Das Projekt

Der Editor arbeitet immer an **einem Projekt**, mit allem, was für ein Modell zusammengehört:

| Teil | Datei auf der Karte |
| --- | --- |
| EdgeTX Switcher (Skript und Widget) | `/SCRIPTS/SWPAGE/`, `/SCRIPTS/FUNCTIONS/swpage.lua`, `/WIDGETS/SwPage/`, `/WIDGETS/SwPgNum/`, `/WIDGETS/SwAudio/` |
| Die EdgeTX-Switcher-Konfiguration | `/SCRIPTS/SWPAGE/<Modell>.txt` |
| Das EdgeTX-Modell | `/MODELS/<file>.yml`, das mit dem Namen des Modells |
| Die Einstellungen der Fernsteuerung | `/RADIO/radio.yml` |
| Die benutzten Dateien | das Bild des Modells (`/IMAGES/`), die Ansagen der Tasten und Spezialfunktionen (`/SOUNDS/`), die Skripte der Spezialfunktionen, LEDs und Mischer mit den Tönen, die sie nennen, und den Dateien, die sie öffnen, die Lua-Widgets der Bildschirme |

Das Projekt steht oben in beiden Menüs, mit dem Zustand „alles ist gespeichert“ oder „nicht gespeicherte Änderungen“.

Drei einfache Regeln:

- **Speichern** schreibt alles in das Projekt;
- **Eine Kopie exportieren nach…** schreibt alles an einen anderen Ort, zum Beispiel in die Fernsteuerung: Das Projekt ändert sich nicht;
- **Von der Fernsteuerung aktualisieren** nimmt den Satz der Fernsteuerung und schreibt ihn sofort in das Projekt: Danach bleibt nichts zu speichern.

So wird nie etwas halb kopiert: Nach einer Kopie hat die Fernsteuerung genau das, was der Editor zeigt.

**Wenn ein Teil fehlt.** Ein Projekt wird nie halb geöffnet. Hat das Modell noch keine Konfiguration oder die Struktur kein EdgeTX-Modell, schlägt der Editor vor, das Fehlende anzulegen (siehe [Neues Modell](#neues-modell)) oder zu verlassen.

**Mehrere Modelle.** Das auf der Fernsteuerung gewählte Modell öffnet sich. Im Menü **Projekt** öffnet **Modell wechseln** ein anderes desselben Projekts, und **Neues Modell** fügt eines hinzu.

**Beim Lesen oder Schreiben** bleibt ein Fenster vorn:
- beim Lesen sagt es, dass nichts geschrieben wird;
- beim Schreiben mahnt ein rotes Band **„Ziehen Sie die Fernsteuerung nicht ab und schließen Sie diese Seite nicht.“** (Fernsteuerung nicht abziehen und Seite nicht schließen); die gerade geschriebene Datei und ihre Nummer werden mit einem Fortschrittsbalken gezeigt; der Rest des Werkzeugs ist gesperrt;
- am Ende bleibt das Ergebnis bis **OK** (oder Eingabetaste) stehen: Zahl der geschriebenen und zurückgelesenen Dateien, Ordner der Sicherungen und der Hinweis, die Fernsteuerung vor dem Abziehen auszuwerfen. Bei einem Fehler sagt dasselbe Fenster genau, wie es um die Dateien steht: Nichts wurde geschrieben, alles wurde zurückgesetzt, oder, falls die Fernsteuerung abgezogen wurde, welche noch zurückzusetzen sind (siehe [Wenn ein Schreibvorgang unterbrochen wird](#wenn-ein-schreibvorgang-unterbrochen-wird)).

![Das Schreibfenster auf der Fernsteuerung](../EN/img/editor_busy.jpg)

### Ohne Zugriff auf Ordner

Safari und Firefox geben keinen Zugriff auf die Ordner des Geräts. Der Editor liest dann die Dateien, die Sie ihm zeigen, einen Ordner oder eine vollständige Sicherung, und bewahrt das Projekt in der App auf. **Speichern** schreibt in dieses Projekt. Um die Dateien herauszuholen, erstellen Sie eine **Vollständige Sicherung (.tar.gz)**.

> ⚠️ Das Löschen der Browserdaten löscht auch diese Projekte: Erstellen Sie vollständige Sicherungen. Diese Arbeitsweise wurde noch nie auf einem echten iPhone oder iPad ausprobiert; wenn etwas nicht funktioniert, melden Sie es.

## Das Menü Projekt

Die Schaltfläche **Projekt** der oberen Leiste:

![Das Menü Projekt](../EN/img/editor_open.jpg)

| Auswahl | Wirkung |
| --- | --- |
| **Modell wechseln** | Öffnet ein anderes Modell des Projekts. Diese Auswahl erscheint nur, wenn das Projekt mehrere EdgeTX-Modelle hat. |
| **Neues Modell** | Fügt dem Projekt ein Modell mit seiner Konfiguration hinzu (siehe [unten](#neues-modell)). |
| **Projekt wechseln** | Öffnet ein Projekt, das der Editor schon kennt, oder einen anderen Ordner. |
| **Neues Projekt** | Legt ein Projekt aus der Fernsteuerung, einem Ordner oder einer Sicherung an (siehe [Erste Schritte](#erste-schritte)). |
| **Von der Fernsteuerung aktualisieren** | Übernimmt den Satz erneut, wie er in der per USB angeschlossenen Fernsteuerung ist. |
| **Verlauf** | Kehrt zu einer früheren Version der Konfiguration, des Modells oder der Dateien des Projekts zurück (siehe [Verläufe](#verläufe)). |

Gibt es nicht gespeicherte Änderungen, fragt der Editor zuerst, was damit geschehen soll.

**Vor einer Aktualisierung von der Fernsteuerung** zeigt der Editor Zeile für Zeile, was sich ändert: Konfiguration, Modell (mit den Teilen, die sich ändern), Einstellungen der Fernsteuerung (jede geänderte Einstellung in Worten: aktueller Wert → neuer Wert), benutzte Dateien. Ein auf der Fernsteuerung fehlender Teil bleibt erhalten. Danach wird der Satz sofort in das Projekt geschrieben, wie mit **Speichern**: Kopie des Ersetzten, erneutes Lesen, und die vorige Version bleibt im Verlauf. Hat die Fernsteuerung kein Modell dieses Namens, wird nichts vermischt: Der Editor schlägt ein neues Projekt vor.

### Neues Modell

Geben Sie dem Modell einen Namen und wählen Sie dann den Ausgangspunkt:

| Ausgangspunkt | Ergebnis |
| --- | --- |
| **Ein Modell kopieren** | Dasselbe EdgeTX-Modell und dieselbe Konfiguration unter einem anderen Namen: zum Beispiel eine zweite Drohne mit denselben Einstellungen. Das Original ändert sich nicht. |
| Ein Profil | Tastenseiten, bereit zum Verbinden mit den Kanälen. Die Mischer eines Nurflüglers, eines Flugzeugs oder eines VTOL sind noch anzulegen. |
| **Leer** | Vier Knüppelachsen auf vier Kanälen, Tasten noch festzulegen. |

Das HF-Modul eines Modells des Projekts wird übernommen. Die Empfängernummer wird an der Fernsteuerung eingestellt: Mit „Model Match“ von ELRS geben Sie jedem Modell eine eigene.

**Ein Modell umbenennen.** Tippen Sie auf den Stift neben seinem Namen. Das EdgeTX-Modell und seine Konfiguration wechseln den Namen gemeinsam; Ihre Änderungen werden zuerst gespeichert.

## Speichern oder exportieren

Die Schaltfläche **Speichern · Exportieren** bietet drei Möglichkeiten. Ein orangefarbener Punkt darauf bedeutet noch nicht gespeicherte Änderungen, bei den Tasten wie im Modell.

![Das Menü Speichern · Exportieren](../EN/img/editor_export.jpg)

| Auswahl | Wirkung |
| --- | --- |
| **Speichern** (Strg+S) | Schreibt den ganzen Satz in das Projekt. |
| **Eine Kopie exportieren nach…** (Strg+Umschalt+S) | Schreibt den ganzen Satz in die per USB angeschlossene Fernsteuerung oder in einen anderen Ordner. Die letzten Orte werden vorgeschlagen; der Stift benennt sie um, das Kreuz vergisst sie. Das Projekt ändert sich nicht. |
| **Vollständige Sicherung (.tar.gz)** | Erstellt eine einzige Datei mit der ganzen Struktur des Projekts: alle Modelle, Töne, Bilder und Skripte. Zum Wiederherstellen: **Projekt > Neues Projekt > Vollständige Sicherung…**. Eine Sicherung einer älteren Version oder eine Sicherung von Companion (`.etx`) enthält nicht die ganze Struktur: Der Editor fragt dann nach der Fernsteuerung oder dem Ordner, der sie ergänzt. |

**Vor dem Schreiben** tut der Editor Folgendes:

1. **Er prüft im Internet, ob er aktuell ist.** Gibt es eine neuere Version, bietet er an, sich zuerst zu aktualisieren: Die Seite lädt neu, und Ihre Arbeit ist wieder da wie zuvor, Änderungen inbegriffen. Ohne Verbindung schreibt er trotzdem und sagt es („version not checked“);
2. **Er vergleicht jeden Teil** mit dem Ziel und zeigt eine Zeile je Teil: EdgeTX Switcher (schon aktuell, installiert oder von einer Version auf die andere aktualisiert), Konfiguration, Modell (mit den Teilen, die sich ändern, und dem, was EdgeTX Switcher dort ergänzt), Einstellungen der Fernsteuerung, benutzte Dateien (neu, ersetzt, gleich). Ist schon alles gleich, wird nichts geschrieben, und das wird gesagt.
3. **Er liest die Einstellungen der gewählten Fernsteuerung** und prüft, dass EdgeTX Switcher dort laufen wird (siehe [EdgeTX Switcher auf der Fernsteuerung installieren](#edgetx-switcher-auf-der-fernsteuerung-installieren)).

**Regeln beim Schreiben:**

- das Modell am Ziel ist das mit demselben Namen. Ist es dort nicht vorhanden, fragt der Editor, ob es **hinzugefügt** werden soll (die vorhandenen Modelle ändern sich nicht) oder ein von Ihnen gewähltes Modell **ersetzen** soll: Das alte Modell und seine Konfiguration bleiben in der automatischen Kopie erhalten;
- die Einstellungen der Fernsteuerung werden nie auf eine Fernsteuerung anderen Typs kopiert (zum Beispiel die einer TX15 auf eine TX16S): Das wird gesagt, und die des Ziels bleiben;
- **was zu einer Fernsteuerung gehört, bleibt immer dort**: Knüppelkalibrierung, Akkuspannung, internes Modul und gewähltes Modell werden nie durch die einer anderen ersetzt. Hat das Ziel noch keine `radio.yml`, wird die Kalibrierung des Editors geschrieben: Das wird gesagt, und sie ist auf der Fernsteuerung zu prüfen;
- **auf die Einstellungen, von denen der Flug abhängt, wird hingewiesen**, wenn sie sich ändern: Schärfen (und alles, was es steuert), Gas, Knüppel, Trimmungen, Funkmodul, auf die Kanäle wirkende Spezialfunktionen, Startwarnungen. Prüfen Sie sie am Boden, ohne Propeller;
- EdgeTX Switcher braucht EdgeTX 2.12 oder neuer: Auf eine ältere Fernsteuerung wird nichts geschrieben, und das wird gesagt;
- eine benutzte, aber nicht gefundene Datei (Ton, Bild, Skript, Design) wird vor dem Schreiben genannt;
- die Einstellungen der Fernsteuerung werden einzeln verglichen. Sind sie gleich und ist nur die Datei anders geschrieben (zum Beispiel von Companion), wird nichts geschrieben. Hat das Ziel Einstellungen, die der Editor nicht kennt (ein Hintergrund, eine auf der Fernsteuerung geänderte Startansage), wird jede in Worten gezeigt, und Sie wählen: **Durch die Einstellungen des Editors ersetzen** oder **Einstellungen von „…“ behalten**. Nichts ist vorausgewählt: Das Schreiben wartet auf Ihre Wahl. Im Editor selbst gemachte Änderungen (Teil Einstellungen der Fernsteuerung) werden ohne Frage geschrieben;
- vor dem Schreiben kommen die ersetzten Dateien in ein `.zip`-Archiv in `/SCRIPTS/SWPAGE/BACKUP/` am Ziel (die letzten 5 werden aufbewahrt);
- eine Datei, die sich seit der Anzeige der Liste geändert hat (durch die Fernsteuerung oder Companion), wird nie überschrieben: Nichts wird geschrieben, und das Speichern ist neu zu starten;
- jede Datei wird nach dem Schreiben zurückgelesen; bei einem Fehler wird jede Datei zurückgesetzt;
- ein nicht als EdgeTX-Karte erkannter Ordner lässt sich trotzdem benutzen: Er gilt als Stammverzeichnis.

![Die Bestätigung einer Kopie auf die Fernsteuerung](../EN/img/editor_copy.jpg)

Werfen Sie danach die Karte aus und **starten Sie die Fernsteuerung neu** oder wählen Sie das Modell erneut.

### EdgeTX Switcher auf der Fernsteuerung installieren

Der Editor macht die ganze Installation: An der Fernsteuerung ist nichts einzustellen. Beim ersten Mal hat das Bestätigungsfenster einen Teil **Auf der Fernsteuerung**:

![Der Teil „Auf der Fernsteuerung“: der Bildschirm der Tasten und die obere Leiste](img/install_editor.png)

- **Bildschirm der Tasten**: Für die Tasten wird nach Ihren Bildschirmen einer hinzugefügt. Tippen Sie auf eine andere Nummer, um ihn anderswo einzufügen: Ihre Bildschirme behalten ihren Inhalt, die folgenden rücken um eine Nummer weiter.
- **Obere Leiste**: Die Seitenanzeige und die Anzeige AUDIO ON / OFF sind schon angehakt und brauchen je einen Platz. Reicht der Platz nicht, sagt das Fenster, wie viele Plätze nötig und wie viele frei sind: Tippen Sie in der Leiste auf ein Element, um es zu entfernen, oder wählen Sie eine Anzeige ab. Das entfernte Element steht unter der Leiste; tippen Sie darauf, um es zurückzusetzen.

**Was der Editor selbst berichtigt** und auch sagt: einen falsch eingestellten Bildschirm der Tasten, eine deaktivierte Spezialfunktion, an der Fernsteuerung ausgeschaltete Spezialfunktionen, die Startwarnungen für SW1 bis SW6.

**Was die Installation verhindert**, steht unter **Vor der Installation zu korrigieren**, und auf die Fernsteuerung wird nichts geschrieben:

- die Fernsteuerung ist älter als EdgeTX 2.12 oder EdgeTX Switcher unbekannt;
- das Modell hat schon 10 Bildschirme oder keine freie Spezialfunktion mehr;
- ein logischer Schalter, den eine Taste braucht, ist von Hand anders eingestellt.

In diesen Fällen können Sie weiterhin im Projekt speichern.

**Am Ende der Kopie** sagt der Editor, welches Modell an der Fernsteuerung zu wählen ist und auf welchem Bildschirm Ihre Tasten sind.

### Wenn ein Schreibvorgang unterbrochen wird

Kabel abgezogen, Akku leer, App geschlossen: Bricht ein Schreibvorgang mittendrin ab, sieht der Editor es beim nächsten Öffnen dieses Projekts oder wenn diese Fernsteuerung erneut gewählt wird. Er nennt die betroffenen Dateien und bietet **Wie vorher herstellen** an, aus der automatischen Kopie. Fliegen Sie mit dieser Fernsteuerung nicht, bevor das erledigt ist.

**Ohne Zugriff auf Ordner** (iPhone, iPad, Firefox): Der Editor kann nicht in die Fernsteuerung schreiben. Benutzen Sie **Vollständige Sicherung (.tar.gz)** und kopieren Sie den Inhalt auf die SD-Karte.

> ⚠️ Probieren Sie nach jeder Änderung jede Taste auf der Fernsteuerung aus, ohne Propeller.

## Das EdgeTX-Modell

Die Modelldatei (`/MODELS/*.yml`) enthält Einstellungen, die EdgeTX Switcher braucht. Der Editor ergänzt sie in den Modellen, die den Namen der Datei tragen:

| Einstellung | Was geschrieben wird |
| --- | --- |
| Tasten SW1 bis SW6 | 2POS, keine Gruppe, Farben vom Skript gesteuert (Allow Lua override). |
| Logische Schalter der Ausgänge | Angelegt, falls sie fehlen: Sticky, Persistent. |
| Logischer Schalter der Sperre (`LOCK_TOUCH`) | Angelegt, falls er fehlt: Sticky, nicht persistent. |
| Spezialfunktionen | „Run the script swpage“ und „No Touch“ während der Sperre, falls sie fehlen; wieder eingeschaltet, falls sie deaktiviert sind. |
| Sensor `FM` (Flugmodus) | Hinzugefügt, falls er fehlt, wenn die Bestätigung per Telemetrie ihn liest und das Modul ELRS oder Crossfire ist. |
| In der Datei genannte Trimmungen (`PAGE_PREV`, `PAGE_NEXT`, `SWITCH` des Footer-Menüs) | In den Flugphasen abgeschaltet, damit sie den Knüppel nicht mehr bei jedem Druck verstellen. Die Bestätigung weist orange darauf hin, mit dem Namen der Trimmung. Wählen Sie bei Flugzeug, Segler oder Hubschrauber lieber die Pfeile des Footer-Menüs. **Eine Trimmung, die keine Zeile nennt, wird nie angerührt**: Sie bleibt fürs Fliegen. |
| Bildschirm der Tasten | Hinzugefügt, falls er fehlt, dann eingestellt: Full screen nur mit der oberen Leiste, oder App mode im Touch-Modus. |
| Obere Leiste | Die Anzeigen, die Sie bei der Installation angehakt haben. |
| Startwarnungen | Für SW1 bis SW6 wird keine Stellung mehr erwartet: EdgeTX Switcher stellt den Zustand der Tasten wieder her. |

**Regeln:**

- nur diese Einstellungen ändern sich; der Rest der Datei bleibt genau, wie er ist;
- eine von Hand gemachte Einstellung wird nie geändert: Ein anders benutzter logischer Schalter etwa wird gemeldet und bleibt, wie er ist;
- die Datei wird nach der Änderung zurückgelesen; beim geringsten Zweifel wird sie nicht geschrieben;
- nur Modelle der EdgeTX-Versionen 2.10 bis 2.12 werden geschrieben; die anderen bleiben mit einer Meldung, wie sie sind.

Diese Einstellungen erfolgen bei jedem Speichern und jeder Kopie, im Modell des Satzes.

Von Companion geschriebene Dateien (Texte ohne Anführungszeichen, Einstellungen einer anderen Fernsteuerung) werden normal gelesen, geändert und geschrieben: Die Fernsteuerung liest sie ohne Weiteres.

> ⚠️ **Mit EdgeTX Companion**: Wer eine alte Kopie des Modells auf die Fernsteuerung schreibt, löscht diese Einstellungen. Lesen Sie die Fernsteuerung zuerst in Companion ein oder importieren Sie sie in den Editor.

## Ein Bedienelement mit einem Zweck verbinden

Der Teil **Verbinden** der Seite Modell zeigt die Fernsteuerung, was jedes Bedienelement tut, und die Kabel dazwischen. Sie brauchen keine logischen Schalter selbst anzulegen: Sie wählen ein Bedienelement, dann, was es tun soll; der Editor schreibt die nötigen logischen Schalter, Mischer, Eingaben, Spezialfunktionen oder Timer. Es sind gewöhnliche EdgeTX-Einstellungen, lesbar auf der Fernsteuerung und in Companion.

![Verbinden: die Fernsteuerung, die Einstellungen des Modells und die Kabel dazwischen](../EN/img/editor_wire.jpg)

### Was gezeigt wird

**Die Seiten.** Seite **0** enthält die Bedienelemente der Fernsteuerung: Schalter, Taster, Potis, Schieber, 6-Stufen-Wahlschalter, Trimmungen und LEDs der Knüppel. Die nächsten Seiten sind die Ihrer Tasten: Das Bild rückt an die Tasten und den Bildschirm heran, und nur die Einstellungen dieser Seite werden gezeigt. Gezeichnet ist die im Editor gewählte Fernsteuerung; ihre Bedienelemente sitzen am richtigen Platz und bewegen sich mit dem Test. Hat sie Bedienelemente hinten (TX16S MK3, GX15, GX10, T22, V12, PA01, ST16), zeigt eine kleinere **Rückansicht** sie unter der Fernsteuerung: Links und rechts sind dort vertauscht, wie beim Umdrehen.

**Die Kabel.** Jede Einstellung des Modells hat eine Farbe. Das Kabel ihres wichtigsten Bedienelements ist dick; die der übrigen nötigen Bedienelemente, der Pieptöne und der LEDs sind dünner, mit eigenen Strichen. Tippen Sie eine Einstellung oder ein Bedienelement an: Nur die betroffenen Kabel bleiben. **Alle Verbindungen** zeigt alle.

**Die Stellungen.** Unter jedem Namen sagen Zeichen, in welcher Stellung die Bedienelemente sein müssen: `SB↓ + SF↓` für den Turtle-Modus, `S1 < −90 %` für ein Poti. **OFF:** vor den Stellungen kennzeichnet ein Bedienelement, das aus- statt einschaltet: `OFF: SB− + SF↓` schaltet einen sonst eingeschalteten Airmode aus. Ist eine Einstellung gewählt, stehen diese Stellungen auch auf der Fernsteuerung, neben dem Namen jedes Bedienelements.

**Die Werte.** Ist eine Einstellung gewählt, zeigt **Was jede Stellung ergibt** den gesendeten Wert in µs, den Text des Feldes der Statustabelle und die Ansagen, mit einer Schaltfläche zum Anhören. Ist ein Bedienelement gewählt, sagt **Aufgabe jeder Stellung**, was jede seiner Stellungen tut, für alle Einstellungen, die es benutzen. Die Werte berechnet der Mischer des Modells, mit den Grenzen und der Richtung des Ausgangs: Keiner wird aus einem Namen erraten.

**Ansagen stummschalten.** Der Schalter `MUTE` der Konfiguration hat eine eigene Karte. Die Worte „außer SC−“ hinter einer Ansage oder einem Piepton sagen, in welcher Stellung er nicht zu hören ist. Ein feines Kabel führt von ihm zu jeder Einstellung, die er stummschaltet, und **Ausprobieren** bietet ihn mit den anderen Bedienelementen an: Das Ergebnis sagt, ob die Ansagen erlaubt oder stumm sind.

**Dieser Kanal dient für.** Der Name eines Kanals kann zu mehreren Funktionen passen: Ein Kanal namens `OSD` kann ein OSD-Profil wählen oder das OSD ausblenden. Sendet er drei Werte, wählt er ein Profil. Sendet er nur zwei, zeigt der Editor die Werte und fragt Sie, was er tut; **Dieser Kanal dient für** ändert die Antwort. Sie wird auf diesem Gerät für dieses Modell aufbewahrt.

**Lesen** zeigt alles und ändert nichts. **Schreiben** erlaubt das Verbinden und Einstellen.

### Verbinden

**Bevor Sie anfangen**, geben Sie die Art des Geräts an (Drohne, Flugzeug, Segler, Hubschrauber, Auto, Boot) und den Flugregler (Betaflight, INAV, ArduPilot, Rotorflight oder keinen): Die Schaltfläche rechts von **Blätter zum Drucken…** ändert das. Die Liste der Zwecke und die Texte richten sich danach. Diese Wahl wird auf diesem Gerät je Modell aufbewahrt. Die Datei `RADIO/radio.yml` ist nötig: Sie gibt den Typ jedes Schalters an.

Drei Wege zu verbinden:

- Tippen Sie ein Bedienelement an, dann **… verbinden mit…**, und wählen Sie, was es tun soll;
- oder **Anderer Zweck…**, dann eines der hervorgehobenen, passenden Bedienelemente; **Aus einer Liste wählen…** nennt dieselben, Seite für Seite;
- oder ziehen Sie das Kabel von einem Bedienelement zu einer Einstellung.

Ein mit **Anderer Zweck…** hinzugefügter Zweck bleibt im Schreiben-Modus sichtbar, bis der Editor geschlossen wird. Er wird nur ins Modell geschrieben, wenn er verbunden ist; sonst geht er in die Liste zurück. Die letzten der Liste, unter **Eigene**, tragen den Namen, den Sie ihnen geben.

Ein Bedienelement, das auf eine schon versorgte Einstellung gezogen wird, wird nie ohne Frage übernommen: **Beide zusammen** (beide sind nötig) oder eines **anstelle** des anderen.

**Tasten der Seiten.** Auf ihrer Seite wird eine Tastengruppe wie ein Schalter verbunden. Auch eine freie Taste lässt sich wählen: Der Editor legt die Taste an, oder für eine Auswahl mit mehreren Stellungen die Tastengruppe, und verbindet sie. Tasten, die noch nichts schalten, haben einen gestrichelten Umriss. **Rückgängig** nimmt Taste und Verbindung in einem Zug zurück.

**Trimmungen.** Jede Seite einer Trimmung ist ein Taster. Eine Trimmung, die noch die Neutrallage ihres Knüppels einstellt, sagt es: **Ihre Neutralstellung abschalten** macht sie verfügbar.

### Einstellen

Unter der Fernsteuerung sagt ein Satz, was die Verbindung tut. **Dieses Bedienelement gibt:** sagt, ob sie ein- oder ausschaltet, und kehrt es um. Der Editor erkennt es an den Texten und Ansagen der Statustabelle, am Namen der Taste oder der Zeilen („OFF“, „CUT“ …), dann am gesendeten Wert. Je nach Bedienelement wählen Sie die wirkende Stellung, die Option jeder Stellung oder die Art des Drückens (halten, ein Druck, eine Sekunde halten, langer Druck). Bei einem Poti wählen Sie die wirkende Seite, **Beim Aufdrehen** oder **Beim Zudrehen**, dann die Grenze; der wirksame Bereich ist eingezeichnet.

**Sicherheiten.** Eine Verbindung kann nur unter Bedingungen wirken: Gas unten oder neutral, solange ein Taster gehalten wird, Gerät scharf oder entschärft, Verbindung steht, ein anderer Schalter in einer Stellung oder ein Telemetriewert über oder unter einer Zahl. Die für jeden Zweck nützlichsten Bedingungen werden zuerst angeboten.

**Töne, Vibration und LEDs.** Für jeden Zustand der Einstellung: 1, 2 oder 3 wiederholte Pieptöne, eine Ansage der SD-Karte, ein Ton der Fernsteuerung, eine Vibration oder eine Farbe der LEDs. Sie folgen der Einstellung: Ändert sich ihr Bedienelement, ändern sie sich mit; wird die Verbindung entfernt, verschwinden sie.

**Ausprobieren.** Der Rahmen **Ausprobieren** enthält die nötigen Bedienelemente. Er zeigt das Ergebnis und, wenn nichts geschieht, den Grund („Abgelehnt: das Gas ist nicht unten“). Bei einer Gasbegrenzung oder Motorabschaltung zeigt er das wirklich gesendete Gas neben der Knüppelstellung: Knüppel bei 100 %, 80 % gesendet. Es ist derselbe Test wie in TEST und auf der Seite Tasten.

**Im Flugregler.** Eine Zeile nennt, was noch einzustellen ist: den Modus und den Bereich von Betaflight, INAV oder Rotorflight („ARM on AUX 1, from 1500 to 2100“) oder die Parameter von ArduPilot (`RC7_OPTION`, `FLTMODE1` …).

**Bedienelement wechseln** behält Kanal, Optionen, Bedingungen und Töne. **Trennen** entfernt, was die Verbindung geschrieben hatte. **Rückgängig** geht Änderung für Änderung zurück. Vor **Speichern** wird nichts auf die Fernsteuerung geschrieben.

### Schärfen

Die Verbindung **Scharfschalten** (oder **Motor freigeben** bei einem Gerät ohne Flugregler) folgt vier Regeln:

- sie schärft beim Bewegen des Schalters, wenn in diesem Augenblick alle Bedingungen erfüllt sind;
- sie schärft nie von selbst, wenn das Gas zurückgenommen wird;
- sie schärft nicht, wenn die Fernsteuerung mit dem Schalter schon in der Schärfstellung eingeschaltet wird;
- den Schalter zurückzulegen entschärft immer, sofort und ohne jede Bedingung.

Diese Regeln wurden mit der Firmware EdgeTX 2.12.5 geprüft. Der Flugregler behält seine eigenen Sicherheiten.

### Schon im Modell vorhandene Einstellungen

Ein von Hand, auf der Fernsteuerung oder in Companion eingestellter Kanal wird hier wie die anderen eingestellt: Bedienelement, Stellung, Grenze, Bedingungen, gesendeter Wert, Name, Pieptöne, Töne und LEDs. **Nur was Sie ändern, wird geändert**, dort, wo es steht; der ganze Rest des Modells bleibt, wie er ist. Ein auch anderswo benutzter logischer Schalter wird nicht angerührt: Der Editor macht eine Kopie davon.

Ein von Hand gemachtes Schärfen probiert der Editor aus und weist auf die Fälle hin, in denen es ohne die erwartete Geste schärfen würde. **Diese Punkte korrigieren…** schreibt es nach den vier Regeln oben, mit denselben Werten, demselben Namen, denselben Pieptönen und denselben Verzögerungen, nachdem Vorher und Nachher gezeigt wurden. **Jede Stellung benennen…** tut dasselbe für einen direkt auf einen Kanal gelegten Schalter, etwa die Flugmodi.

Die Tasten, die eine globale Variable setzen, zum Beispiel eine Gasbegrenzung, zeigen den Wert, den jede gibt, an Ort und Stelle änderbar. Flächenmischer, Kurven und Flugphasen bleiben in den anderen Teilen der Seite Modell. **Ansehen, was der Editor schreibt** oder **Die Zeilen dieser Einstellung ansehen** führt zu jeder Einstellung.

### Die Lua-Skripte des Modells

Ein Modell kann außer dem Skript von EdgeTX Switcher weitere Lua-Skripte ausführen, von Ihnen oder jemand anderem geschrieben: aus einer Spezialfunktion **Lua script** (`/SCRIPTS/FUNCTIONS/`) oder als Mischerskript (`/SCRIPTS/MIXES/`). Der Editor liest ihre Dateien im Satz oder im Projekt und probiert sie im Hintergrund aus: Jedes Bedienelement der Fernsteuerung wird bewegt, allein und dann mit einem anderen, und der Editor notiert, was das Skript sagt oder tut.

- **Auf der Karte einer Einstellung** nennt eine Zeile die Ansagen jeder Stellung: `annonc: ↑ osd1 · − osd2 · ↓ osd3, except SC−`. In der Tabelle **Was jede Stellung ergibt** lassen sie sich anhören.
- **Bei einem Bedienelement** nennt **Aufgabe jeder Stellung** die Skripte, die es benutzen, was sie sagen und welche Ansagen es bei ihnen unterdrückt.
- **Lua-Skripte des Modells**, weiter unten, führt die Skripte mit ihrer Spezialfunktion auf und was nicht stimmt: fehlende Datei, Fehler und Zeilennummer, nie endendes Skript oder ein Skript zu viel (die Fernsteuerung führt höchstens neun aus, Mischer- und LED-Skripte inbegriffen).
- Was ein Skript mit einem Telemetriewert, der Uhrzeit oder einem berechneten Wert tut, wird nicht im Einzelnen gezeigt: Genannt werden die Namen dessen, was es liest.

Diese Skripte gehören zum Satz: Sie werden mit dem Modell gespeichert und kopiert, ebenso die Töne, die sie nennen, und die Dateien, die sie öffnen. Im Teil **TEST** laufen sie, und ihre Ansagen sind zu hören.

Widgets und Werkzeuge (Menü **SYS**) steuern im Modell nichts: Sie werden hier nicht gezeigt. Ein nur in übersetzter Form (`.luac`) geliefertes Skript lässt sich nicht lesen.

### Die Blätter zum Drucken

**Blätter zum Drucken…** bringt alle Verbindungen auf ein oder mehrere A4-Blätter im Querformat, ohne die Fernsteuerung: eine Reihe Bedienelemente, was sie tun, die gesendeten Werte, die Pieptöne und die Töne; dann jede Tastenseite mit dem Text ihrer Tasten. Jede Verbindung trägt an beiden Enden eine Nummer.

![Ein Blatt in Farbe: die Bedienelemente in der Mitte, was sie tun darüber und darunter](../EN/img/editor_wire_print.jpg)

Wählen Sie die Seiten, dann **Farbe** oder **Graustufen**. In Grau unterscheiden sich die Verbindungen durch Ton, Dicke, Strichelung und eine hohle Linie. **Drucken** öffnet das Drucken des Geräts; **Als PDF speichern** legt alle Blätter in eine einzige Vektor-PDF: scharf in jeder Größe, mit durchsuchbaren und kopierbaren Texten.

### Den Flugcontroller einstellen

Der Teil **Flugcontroller** der Seite Modell nennt die Einstellungen für Betaflight, INAV, ArduPilot oder Rotorflight: den Empfänger und die Reihenfolge der Kanäle, jeden Modus mit seinem Kanal (CH und AUX) und seinem Bereich, die Profile und schließlich, was nur in der Fernsteuerung eingestellt wird. Alles wird aus dem Modell gelesen.

![Flugcontroller: die Modi von Betaflight, ihre Kanäle und ihre Bereiche](../EN/img/editor_fc.jpg)

Auf jedem Balken ist die farbige Zone der einzutragende Bereich und der schwarze Strich der Wert, den die Fernsteuerung sendet. **Zu prüfen** weist auf mögliche Probleme hin: zwei zu nahe Werte, einen von zwei Kanälen gesteuerten Modus, eine Stellung, die zu keinem bekannten Modus passt.

Diese Seite dient nur zum Lesen: Sie ändert nichts. **Ändern** wählt die Modellart und den Flugcontroller; **Blätter zum Drucken…** bringt diese Einstellungen auf A4-Blätter.

## Die Tasten mit den Kanälen verbinden

Eine Taste steuert einen logischen Schalter oder eine globale Variable; damit das auf die Drohne wirkt, muss dieser Ausgang auf einen **Kanal** gehen. Der Editor zeigt diese Verbindungen und schreibt sie, ohne den Umweg über Companion.

**An der Taste.** In EDIT nennt unter „Was die Taste steuert“ die Zeile **Kanal** den gesteuerten Kanal und den gesendeten Wert (zum Beispiel „CH9: 1500 µs“) oder orange „Wirkt im Modell auf nichts“. **Verbinden…** wählt den Kanal und den Wert jedes Zustands; **Ändern…** ändert oder entfernt sie (**Trennen**).

**Alles auf einmal.** **Automatisch verbinden…** schlägt für jedes Bedienelement, das noch auf nichts wirkt, einen freien Kanal vor. Sie ändern einen Kanal oder wählen „nicht verbinden“ und bestätigen. Diese Schaltfläche wird nach dem Anlegen eines Profils angeboten, im Prüffeld der Seite Tasten und im Teil **Tasten und Kanäle** des Modells (in Schreiben).

- Die vorgeschlagenen Kanäle sind frei und werden vom Modul gesendet, ab CH6. **CH5 (AUX1) wird nie vorgeschlagen**: Das ist bei ELRS und den meisten Flugreglern der Kanal zum Schärfen.
- Eine Auswahlgruppe belegt einen einzigen Kanal, mit einem Wert je Taste: −100, 0 und 100 % bei drei Tasten.
- Die Trimmung des Knüppels wirkt auf diese Kanäle nicht.
- Ein von Hand anders eingestellter Kanal (zum Beispiel eine Gasbegrenzung) wird beschrieben, nie geändert: **Kanal ansehen** führt dorthin.
- Die Verbindung wartet im Editor; **Speichern** schreibt sie mit dem ganzen Satz.

Der Teil **Tasten und Kanäle** des Modells führt jedes Bedienelement Seite für Seite auf, mit seinen Kanälen, seinen Werten in µs und seinen weiteren Wirkungen (Spezialfunktionen, Flugphasen). Die Werte werden mit dem Mischer der Fernsteuerung berechnet, Knüppel unten, in der Mitte und oben.

**Bereiche für den Flugregler.** Am Ende dieses Teils gibt eine Tabelle für jeden Kanal ab AUX1 den Bereich an, der für jeden Zustand im Reiter Modes von Betaflight oder INAV einzutragen ist. Sie weist auf zwei zu nahe Zustände hin und auf die Grenzen von ELRS: CH5 sendet 2 Stellungen; CH6 bis CH11 senden 6 im Hybrid-Modus und 64 oder mehr im Wide-Modus.

![Tasten und Kanäle: jedes Bedienelement, sein Kanal und die Bereiche](../EN/img/editor_links.jpg)

## Die Bodenprüfung

Der Teil **Prüfung am Boden** des Modells ist ein Blatt zum Abhaken, aus dem Modell selbst erstellt: Knüppel und Trimmungen, Schärfen (wie geschärft wird, was entschärft, ob es mit Gas möglich ist), Schalter und Potis, jede Taste von EdgeTX Switcher, weitere Kanäle, Signalverlust. Jede Zeile nennt den erwarteten Wert in µs.

1. Nehmen Sie die Propeller ab und öffnen Sie den Kanalmonitor der Fernsteuerung oder den Reiter **Receiver** von Betaflight.
2. Tun Sie, was die Zeile sagt, und vergleichen Sie; haken Sie ab, wenn es stimmt.
3. **Drucken** gibt das Blatt auf Papier aus.

Die Häkchen werden für dieses Modell auf diesem Gerät aufbewahrt. **Ändert sich eine Einstellung, sind nur die betroffenen Zeilen zu wiederholen**: Ihr Häkchen verschwindet, und sie werden orange. Das Prüffeld erinnert daran, wie weit Sie sind. Sind Änderungen noch nicht gespeichert, sagt es das Blatt: Die Fernsteuerung hat diese Einstellungen dann noch nicht.

> ⚠️ Das Blatt hilft, nichts zu vergessen; es ersetzt nicht den echten Test an Fernsteuerung und Drohne.

![Das Blatt der Bodenprüfung](../EN/img/editor_ground.jpg)

## Ein ganzes EdgeTX-Modell lesen

Die Schaltfläche **Modell** in der oberen Leiste öffnet die Seite **Modell**: alle Einstellungen eines EdgeTX-Modells in einfachen Worten und die Einstellungen der Fernsteuerung. Auf dieser Seite heißt dieselbe Schaltfläche **Tasten**: Sie bringt die Tastenkonfiguration zurück, wie sie war (Esc ebenso); das geöffnete Modell und seine wartenden Änderungen bleiben dort.

![Seite Modell: Kanal CH5 und was ihn steuert](../EN/img/editor_model.jpg)

**Das gezeigte Modell** ist das des Satzes: das EdgeTX-Modell mit dem Namen der Konfiguration im Projekt. Name und Datei stehen in der oberen Leiste (am Computer) und im Prüffeld. Es wird gezeigt, **wie das Speichern es schreiben wird**: Was EdgeTX Switcher für Ihre Tasten hinzufügt (logische Schalter, Skript, Bildschirm des Widgets …), ist schon da, mit dem Vermerk „EdgeTX Switcher“. Die Datei `RADIO/radio.yml` des Satzes gibt den Typ jedes Schalters an (2 oder 3 Stellungen, tastend) und den Namen der Potis. Um ein anderes Modell zu öffnen oder das der Fernsteuerung zu importieren, benutzen Sie **Projekt** in der oberen Leiste: Es ist dasselbe Menü wie auf der Seite Tasten.

**Die Schaltflächen der oberen Leiste**, auch unten auf der Seite sichtbar:

- **Schreiben / Lesen**, gleich hinter dem Namen des Modells, eine Schaltfläche mit zwei Seiten; die anderen Schaltflächen stehen in derselben Reihenfolge wie auf der Seite Tasten. Der geltende Modus ist auf seinen Anfangsbuchstaben verkürzt: **R** auf Grün in Lesen, **W** rot blinkend in Schreiben. Die andere Seite trägt den vollen Namen des Modus, den ein Klick wählt. Auf dem Smartphone sieht man nur die beiden Buchstaben. In **Lesen** lässt sich nichts ändern; **Schreiben** erlaubt das Ändern der logischen Schalter, Mischer, Eingaben, Ausgänge, Kurven, Flugphasen, globalen Variablen, Spezialfunktionen, Bildschirme, Timer, Modelleinstellungen, Module, Sensoren und der Einstellungen der Fernsteuerung (siehe unten);
- **Rückgängig** und **Wiederholen**: dieselben wie auf der Seite Tasten (siehe [Eine Änderung rückgängig machen](#eine-änderung-rückgängig-machen));
- **die Prüfung**: ein grüner Haken, wenn alles in Ordnung ist, sonst die Zahl der zu prüfenden Punkte. Der Hinweis fasst zusammen; ein Klick öffnet die Einzelheiten: zu prüfende Punkte (jeder führt zu seinem Teil), Datei und Projekt, wartende Änderungen, **Einstellungen, von denen der Flug abhängt** (Knüppelmodus, Gas, Schärfen, Modul, Failsafe, Gaswarnung), benutzter Platz und Ergebnis der Formatprüfung.

**Die Teile** links sind nach Themen geordnet, jeder mit seinem Piktogramm; der gezeigte Teil steht auf orangefarbenem Grund. Auf dem Smartphone oder in einem schmalen Fenster bilden sie ein rollbares Band aus Piktogrammen, in dem nur der gezeigte Teil seinen Namen trägt.

| Thema | Teil | Inhalt |
| --- | --- | --- |
| Probieren | TEST | Das Modell, live berechnet wie von der Fernsteuerung (siehe unten). |
| | Ground check | Das Blatt zum Abhaken vor dem Fliegen (siehe [oben](#die-bodenprüfung)). |
| Bedienelemente | Verbinden | Ein Bedienelement der Fernsteuerung mit einem Zweck verbunden, ohne mit logischen Schaltern umzugehen (siehe [oben](#ein-bedienelement-mit-einem-zweck-verbinden)). |
| | Tasten und Kanäle | Was jede Taste von EdgeTX Switcher sendet, und die Bereiche für den Flugregler (siehe [oben](#die-tasten-mit-den-kanälen-verbinden)). |
| | Physical switches | Typ und Startstellung jedes Schalters; jedes Poti unter dem Namen der Fernsteuerung (S1 und S2 bei der TX15), sein Typ und was es benutzt; jede Trimmung und ihre Einstellung in jeder Flugphase. |
| | Logische Schalter | Jeder in einem Satz, mit seinen Bedingungen (AND, Dauer, Verzögerung, persistent) und der Liste dessen, was ihn benutzt. |
| Mischung | Inputs | Woher jede Eingabe kommt. |
| | Channels | Jeder Kanal mit seinen Mischerzeilen in der Reihenfolge der Fernsteuerung. Unter jeder Zeile, was sie steuert: logische Schalter, Eingaben, globale Variablen, bis zu den echten Schaltern. Beispiel: CH5 ARM ← L9 (Sticky) ← L8 (SE↓ AND SF↓) ← L16 (Thr < −95). |
| | Outputs | Grenzen, Mitte und Umkehr jedes Kanals. |
| Im Flug | Flight modes | Schalter jeder Flugphase und Einstellung jeder Trimmung (aus, eigene oder aus einer anderen Phase, Wert). |
| | Variables (GV) | Wert jeder globalen Variable in jeder Flugphase. |
| | Functions (SF) | Was jede Spezialfunktion tut und was sie auslöst. |
| Einstellungen | Screens | Die Hauptansichten des Modells: Aufteilung, Widgets und was EdgeTX darum herum zeigt (obere Leiste, Flugphase, Schieber S1 / S2, Trimmungen). |
| | Modelleinstellungen | Timer, Kurven, Module, Sensoren und Einstellungen des Modells. |
| | Einstellungen der Fernsteuerung | Die für alle Modelle gemeinsamen Einstellungen, mit dem Design des Bildschirms. |
| Datei | Whole file | Der vollständige Inhalt der Datei, wie er geschrieben ist, mit einem Filter. |
| | File check | Das Ergebnis der Prüfungen. |

Die Nummern sind die der Fernsteuerung und von Companion: L1 ist der erste logische Schalter, CH1 der erste Kanal, GV1 die erste globale Variable, SF1 die erste Spezialfunktion, I1 die erste Eingabe, FM0 die Standard-Flugphase. Ein blauer Verweis (zum Beispiel **L9**) führt zum Element.

**Eine Änderung nach der anderen.** Ein offenes Formular (ein Mischer, ein Design, ein Timer …) endet mit **Bestätigen** oder **Abbrechen**. Bis dahin sind die anderen Teile abgeblendet, und nichts anderes ist möglich: Klicken Sie anderswo, nennt eine Meldung oben auf der Seite, was gerade geändert wird, und bietet **Bestätigen** und **Abbrechen** an. Ist ein Wert zu berichtigen, sagt sie es.

![Ein offenes Formular: die Meldung, die zum Bestätigen oder Abbrechen auffordert](../EN/img/editor_model_wait.jpg)

### TEST

Der Teil **TEST** berechnet das Modell wie die Fernsteuerung, alle 10 ms: Bewegen Sie die Knüppel (mit dem Schieber oder durch Ziehen der Zeichnung: eins folgt dem anderen) und die Potis S1 und S2 (Doppelklick zum Zentrieren), die Schalter (SA bis SF nach ihrem Typ, SF tastend) und die Trimmungen. Sie sehen live jeden Kanal (in % und µs), den Bildschirm von EdgeTX Switcher, die Flugphase, die eingeschalteten logischen Schalter und die globalen Variablen.

**Dieselbe Fernsteuerung wie auf der Seite Tasten.** Die Schalter **Footer**, **Audio**, **Scharf** und **[Radio](#die-echte-fernsteuerung)** und der Lautsprecher **[Pieptöne](#die-pieptöne)** sind dieselben wie auf der Seite Tasten, und alles, was Sie auf einer Seite tun, zeigt sich auf der anderen, Ansagen inbegriffen. Eine auf der einen Seite geänderte Einstellung wirkt sofort auf der anderen, ohne den Test zu unterbrechen. **Alles zentrieren** stellt die Knüppel in die Mitte; **Zurücksetzen** beginnt neu wie beim Einschalten des Modells (persistente logische Schalter im gespeicherten Zustand, Tasten im Startzustand), auf beiden Seiten.

**Tastende Schalter und Trimmungen.** SF und die beiden Tasten jeder Trimmung (− und +) wirken, solange Sie drücken. Das **Schloss** daneben hält sie gedrückt, um mehrere Bedienelemente zusammen zu testen; **Alle loslassen** gibt alle frei. Das Einblenden des Footer-Menüs schließt das Schloss des Schalters, der es aufruft. Die Trimmungen heißen nach ihrem Platz auf der Fernsteuerung (T1 rechts waagerecht, T2 rechts senkrecht, T3 links senkrecht, T4 links waagerecht) und nach ihrem Knüppel. Sie sind an ihrem Platz gezeichnet: T3 und T2 zwischen den beiden Knüppeln, T4 und T1 darunter. Ihr Wert oder „off“ steht zwischen den beiden Tasten; eine gehaltene Taste wiederholt sich wie auf der Fernsteuerung, und eine in `PAGE_PREV` / `PAGE_NEXT` gewählte Trimmung blättert um.

**Die Tasten SW1 bis SW6** wirken über die Seiten von EdgeTX Switcher, wie auf der Fernsteuerung. Das Feld **EdgeTX Switcher** zeigt die aktuelle Seite (◀ ▶ zum Blättern) und ihre sechs Tasten; ein Druck tut, was das Skript tut: Gruppen RADIO oder EXCLUSIVE, tastende Tasten, umgeschaltete logische Sticky-Schalter, geschriebene globale Variablen (aktiver oder inaktiver Wert), durch die Zählervariable umgeblätterte Seite, gesperrte Tasten, solange die Fernsteuerung scharf ist (Sperre). Dieses Verhalten wurde gegen die aus ihren Quellen übersetzte Firmware geprüft (3360 Zustände mit den Aufrufen des Skripts). Ohne die Konfiguration dieses Modells werden SW1 bis SW6 direkt bewegt, und das Werkzeug sagt es.

**Die Lua-Skripte** des Modells und der Fernsteuerung laufen 20-mal je Sekunde, wie auf der Fernsteuerung: die der [LEDs der Knüppel](#die-knüppel-und-ihre-leds), der Spezialfunktionen und der Mischer. Ihre Ansagen sind zu hören, und was sie ändern (logische Schalter, globale Variablen, Mischerausgaben), wirkt im Test. Ein fehlendes oder fehlerhaftes Skript wird unter den Bedienelementen genannt.

![TEST: Modell scharf, Kanäle, Bildschirm und logische Schalter live](../EN/img/editor_model_test.jpg)

Diese Berechnung ist die der Firmware EdgeTX 2.12: Sie wurde Zustand für Zustand mit der aus ihren Quellen übersetzten Firmware verglichen, an Testmodellen, die jede Funktion benutzen (logische Schalter, Flugphasen mit Überblendung, globale Variablen, Eingaben, Kurven, Mischerzeilen, Verzögerungen und Verlangsamung, Ausgänge, Funktionen Override und Adjust GV, Timer, Pieptöne, Tastengruppen, Taumelscheibe des Hubschraubers). Was ein Lua-Skript von der Fernsteuerung erhält, wurde ebenso verglichen: jede Quelle, jede Stellung, die ganze Beschreibung zweier Modelle, 209 Aufrufe und 69 Ansagen. Telemetrie und Lehrer/Schüler werden nicht simuliert (Wert 0, Schalter aus), außer was Sie in **Simulierte Telemetrie** verlangen; das Werkzeug sagt es, wenn das Modell sie benutzt. Prüfen Sie vor dem Fliegen immer am Boden, ohne Propeller, an der Fernsteuerung selbst.

### Logische Schalter ändern

Im Modus **Schreiben** (Schaltfläche der oberen Leiste) können Sie die logischen Schalter des Modells ändern, hinzufügen oder löschen. Nichts wird geschrieben, bis Sie das Speichern bestätigen.

![Modus Schreiben: L16 geändert und wartend, L9 in Bearbeitung](../EN/img/editor_model_edit.jpg)

- **Bearbeiten** öffnet den logischen Schalter in einfachen Worten: seinen Typ (Wert mit einer Schwelle verglichen, zwei Werte verglichen, zwei Bedingungen verknüpft, Sticky-Verriegelung, Edge-Impuls, Timer-Blinker, Änderung eines Werts), dann seine Teile in den Worten der Fernsteuerung (Quelle, Vergleich, Wert, Schalter, Zeiten), „und nur wenn“, die Verzögerung, die Dauer und, bei einer Verriegelung, Persistent. Der entstehende Satz erscheint beim Tippen. **Bestätigen** ist nur möglich, wenn alles vollständig und innerhalb der Bereiche der Fernsteuerung ist (eine Schwelle geht von −100 bis 100 %, bei einem Kanal von −150 bis 150 %; angeboten werden die Zeiten, die die Fernsteuerung speichern kann: 0.1 s bis 2 s, dann 0.5 s bis 60 s, dann 1 s bis 175 s).
- **Löschen** entfernt den logischen Schalter; wird er anderswo benutzt (Kanal, anderer logischer Schalter, Spezialfunktion), werden diese Stellen vor dem Bestätigen genannt.
- **+ Logischen Schalter hinzufügen** legt einen unter einer freien Nummer an.
- Eine bestätigte Änderung **wartet**: Der logische Schalter ist mit „geändert“, „new“ oder „gelöscht“ gekennzeichnet, und jeder Teil (Channels, TEST …) benutzt ihn schon, ebenso die Seite Tasten. **Zurück zum Original** setzt einen logischen Schalter auf den Stand der Datei zurück; **Alle verwerfen** entfernt alle wartenden Änderungen des Modells und der Fernsteuerung (**Rückgängig** oben holt sie zurück).
- Von EdgeTX Switcher gesteuerte logische Schalter (Verriegelung ohne Auslöser) tragen den Vermerk **Lua**: Sie zu ändern ändert die Arbeitsweise Ihrer Tasten. Logische Schalter mit Telemetrie werden vorerst in Companion oder auf der Fernsteuerung geändert.

Die Änderungen warten im Editor, mit dem Hinweis „noch nicht gespeichert“. **Ansehen** zeigt jede vorher und nachher, in Sätzen, mit dem, was sie benutzt. **Speichern** (oder Ctrl+S oder das Menü **Speichern · Exportieren**) schreibt sie mit dem ganzen Satz, wie bei den Tasten; **Eine Kopie exportieren nach…** schreibt sie mit dem Satz auf die Fernsteuerung oder in eine andere Kopie. Die Versionen des Modells vor und nach jedem Schreiben bleiben auf diesem Gerät: Menü **Projekt**, **Verlauf**.

Bevor etwas gespeichert wird, wird die geänderte Datei geprüft: EdgeTX-Format der Fernsteuerung eingehalten, Datei identisch zurückgelesen, jeder geänderte logische Schalter wie verlangt zurückgelesen, keine andere Einstellung geändert. Dieses Schreiben wurde mit der aus ihren Quellen übersetzten Firmware EdgeTX 2.12.5 geprüft: 2850 Änderungen (logische Schalter, Mischer, Eingaben, Ausgänge, Kurven, Flugphasen, globale Variablen, Spezialfunktionen), die jede angebotene Wahl abdecken, jede von der Firmware gelesen und bytegenau gleich zurückgeschrieben. Prüfen Sie vor dem Fliegen am Boden an der Fernsteuerung, ohne Propeller.

### Mischer, Eingaben, Ausgänge und Kurven ändern

Im Modus **Schreiben** (Modelle von EdgeTX 2.12):

![Bearbeiten einer Mischerzeile von CH1](../EN/img/editor_model_mix.jpg)

- **Kanäle**: Jede Mischerzeile hat **Bearbeiten**, **Löschen**, **↑** und **↓** (Reihenfolge im Kanal); jeder Kanal hat **+ Mischer hinzufügen**, und **+ Mischer hinzufügen** oben fügt eine Zeile auf dem Kanal Ihrer Wahl hinzu. Das Formular übernimmt die Einstellungen der Fernsteuerung: Kanal, Operation (addieren, multiplizieren, ersetzen), Quelle (mit Umkehr), Gewicht und Versatz (Wert oder globale Variable), Kurve (Differenzierung, Expo, Funktion oder Kurve), Schalter, aktive Phasen, Trimmung, Verzögerungen, Verlangsamung, Warnung und Name;
- **Eingänge**: dieselben Schaltflächen für die Zeilen jeder Eingabe, **+ Neuer Eingang**; das Formular ergänzt den Namen der Eingabe, die Seite (beide, positiv oder negativ) und die Trimmung (keine, die des Knüppels oder eine andere);
- **Ausgänge**: **Bearbeiten** an jedem Kanal oder **Weiteren Kanal einstellen…**: Name, Minimum, Maximum, Subtrim, PPM-Mitte (µs), symmetrischer Subtrim, umgekehrt. Die Grenzen folgen der Einstellung „Erweiterte Grenzen“ des Modells (100 % oder 150 %);
- **Modelleinstellungen**: **Bearbeiten** an jeder Kurve oder **+ Neue Kurve** (anfangs eine Gerade aus 5 Punkten): Name, gleichmäßig verteilte oder freie Punkte, Zahl der Punkte (2 bis 17), Glättung, Wert jedes Punkts und bei freien Punkten ihre Lage. Die Kurve wird beim Tippen gezeichnet. Alle Kurven teilen sich höchstens 512 Punkte, wie auf der Fernsteuerung.

Angenommen werden nur vollständige Werte innerhalb der Bereiche der Fernsteuerung (sonst „Zu ergänzen: …“). Ein geänderter Kanal, eine geänderte Eingabe, ein geänderter Ausgang oder eine geänderte Kurve ist mit „geändert“ gekennzeichnet; **Zurück zum Original** setzt auf den Stand der Datei zurück. Die Änderungen warten gesondert, wie bei den logischen Schaltern: TEST benutzt sie sofort, und **Ansehen** zeigt sie vorher und nachher.

Mischer, Eingaben, Ausgänge und Kurven eines Modells von EdgeTX 2.10 oder 2.11 bleiben nur lesbar (das wird gesagt).

### Flugphasen und globale Variablen ändern

Im Modus **Schreiben** (Modelle von EdgeTX 2.12):

- **Flugmodi**: **Bearbeiten** an jeder Phase, **Löschen** (außer FM0) oder **+ Flugmodus hinzufügen**. Das Formular folgt den Einstellungen der Fernsteuerung: Name, Schalter (FM0, die Standardphase, hat keinen; ohne Schalter ist eine andere Phase nie aktiv), Ein- und Ausblenden (0 bis 25 s) und für jede Trimmung: aus, als 3-Stufen-Schalter benutzt, eigene Trimmung der Phase (mit ihrem Wert) oder die Trimmung einer anderen Phase, mit oder ohne eigenen Versatz. Das Löschen einer Phase löscht auch ihre Werte der globalen Variablen;
- **Globale Variablen**: **Bearbeiten** an jeder Variable oder **Weitere Variable einstellen…**: Name (3 Zeichen), Einheit (keine oder %), Genauigkeit (1 oder 0.1), Minimum, Maximum, Anzeige des Werts auf der Fernsteuerung bei einer Änderung und der Wert in jeder Flugphase: ein eigener Wert zwischen Minimum und Maximum oder „= FMn“, der Wert einer anderen Phase.

Wie bei den anderen Teilen wartet eine Änderung gesondert, TEST benutzt sie sofort, und **Ansehen** zeigt sie vorher und nachher.

### Spezialfunktionen ändern

Im Modus **Schreiben** (Modelle von EdgeTX 2.12) bietet der Teil **Funktionen (SF)** an jeder Funktion **Bearbeiten** und **Löschen** sowie **+ Spezialfunktion hinzufügen** (unter der ersten freien Nummer). Das Formular folgt den Einstellungen der Fernsteuerung:

- der **Auslöser** (Schalter, logischer Schalter, Flugphase, ON, One; mit Umkehr). Die Fernsteuerung behält keine Funktion ohne Auslöser, daher ist er Pflicht;
- die **Funktion**: alle, die die Fernsteuerung in einem Modell anbietet (Override, Trainer, Instant trim, Reset, Set timer, Adjust GV, Volume, Set failsafe, Play sound, Play track, Play value, Lua script, BG music, Vario, Haptic, SD logs, Backlight, Screenshot, Racing mode, No touch, Set main screen, Audio amp off, RGB leds, Push CS), mit einem Satz, der sagt, was sie tut;
- ihre **Parameter** mit den Bereichen der Fernsteuerung: Kanal und Wert, Timer und Dauer, globale Variable mit ihrer Art (fester Wert, Wert einer Quelle, Rohwert, andere Variable, erhöhen / verringern), Quelle, Ton, Datei oder Skript (1 bis 8 Zeichen), Modul, Funktionstaste und Dauer, Bildschirm, Intervall;
- die **Wiederholung** bei Funktionen, die eine haben (einmal, einmal außer beim Start, alle 1 bis 60 s; bei einem Skript ständig oder einmal);
- **Enabled**: Ohne Häkchen bleibt die Funktion im Modell, ohne zu wirken.

Die Funktionen, die EdgeTX Switcher selbst pflegt (sein Seitenskript und die Touch-Sperre), werden hier nicht geändert: Sie werden auf der Seite Tasten eingestellt. Eine geänderte Funktion Adjust GV oder Override wirkt sofort in TEST. Das Schreiben der Spezialfunktionen wurde gegen die aus ihren Quellen übersetzte Firmware EdgeTX 2.12.5 geprüft: 400 Änderungen, jeder Typ und jeder Parameter an seinen Grenzen, von der Firmware gelesen und identisch zurückgeschrieben.

### Schalter und Potis: Start und Namen

In **Schreiben** können Sie im Teil **Physische Schalter** für jeden nicht tastenden Schalter die **beim Start erwartete Stellung** wählen: Die Fernsteuerung warnt, wenn der Schalter beim Einschalten nicht dort steht. Außerdem können Sie jedem Schalter und Poti einen **Namen** aus 3 Zeichen geben; die Fernsteuerung zeigt ihn überall, bei allen Modellen. Der Typ eines Schalters (2 oder 3 Stellungen, tastend) wird auf der Fernsteuerung eingestellt, denn er hängt vom eingebauten Teil ab.

### Bildschirme: der Platz des Widgets EdgeTX Switcher

Das Widget EdgeTX Switcher braucht den ganzen Bildschirm: das Layout **Full screen** (`1 x 1`) nur mit der oberen Leiste oder den **App mode** (Touch-Modus). Zeigt sein Bildschirm die Flugphase, die Schieber S1 / S2 oder die Trimmungen, ist die Zone kleiner, und die Fernsteuerung meldet „Dieser Bildschirm ist einzustellen“.

- Bei jedem Speichern und jeder Kopie berichtigt der Editor diesen Bildschirm: App mode, wenn der Touch-Modus eingestellt ist (`TOUCH = ON`), sonst Full screen nur mit der oberen Leiste; ein Bildschirm, der schon im App mode ist, bleibt so. Hat das Modell keinen Bildschirm für die Tasten, wird er hinzugefügt (siehe [EdgeTX Switcher auf der Fernsteuerung installieren](#edgetx-switcher-auf-der-fernsteuerung-installieren)). Die Firmware schreibt dieses Ergebnis identisch zurück.
- Im Teil **Bildschirme** zeigt jeder Bildschirm seine Einstellungen. Der Bildschirm des Widgets erscheint dort, wie das Speichern ihn schreiben wird; im Modus **Schreiben** ändern **Touch-Modus einschalten (App mode)** und **Touch-Modus verlassen (1 x 1)** zugleich den Bildschirm des Modells und die Einstellung `TOUCH` der Tasten. Bei den anderen Bildschirmen haken Sie obere Leiste, Flugphase, Schieber S1 / S2, Trimmungen und Spiegelung an oder ab: Sie werden je Bildschirm eingestellt, wie in Companion.

### Timer, Modelleinstellungen, Module und Sensoren ändern

Der Teil **Modelleinstellungen** zeigt im Modus **Schreiben** auf jeder Karte eine Schaltfläche **Bearbeiten**:

| Karte | Was eingestellt wird |
| --- | --- |
| **Bild des Modells** | ein Bild aus `/IMAGES` oder ein Foto des Geräts, auf 192 × 114 Punkte zugeschnitten und mit dem Satz gespeichert. Die Fernsteuerung zeigt es in der Modellliste. |
| **Timer 1–3** | Modus (läuft, Gas über Leerlauf, proportional zum Gas, startet beim ersten Auslösen …), Schalter, Dauer (`m:ss`; `0:00` = Stoppuhr), angezeigte Richtung, Piepton jede Minute, Countdown (stumm, Pieptöne, Stimme, mit Vibration) und sein Beginn (5 bis 30 s), Beibehalten, Name. **Löschen** beendet einen Timer. |
| **Modelleinstellungen** | erweiterte Grenzen und Trimmungen, Trimmanzeige und -schritt, Gastrimmung nur im Leerlauf, Gas umgekehrt, Gaswarnung (und ihre Stellung), Telemetriewarnung, Potiwarnung, Zitterfilter. |
| **Trainer (Modell)** | Modus (Lehrer, Schüler, Trainerbuchse, Bluetooth, externes Modul …), erster Kanal, Zahl der Kanäle. |
| **Warnungen bei schwachem Signal** | Schwellen für niedriges und kritisches Signal (die kritische muss tiefer liegen). |
| **Internes Modul / Externes Modul** | erster Kanal, Zahl der Kanäle (nie über CH32 hinaus), Schärfen über Kanal 5 (CH5) oder über einen Schalter bei einem CRSF-/ELRS-Modul. **Failsafe**: nur für die Module angeboten, deren Failsafe die Fernsteuerung sendet (FrSky, FlySky, Multiprotokollmodul), mit einer Zeile je Kanal für gewählte Stellungen. **Bei ELRS oder Crossfire wird das Failsafe nicht in der Fernsteuerung eingestellt**, sondern im Empfänger und im Flugregler (Betaflight). Der Modultyp wird auf der Fernsteuerung gewählt. |
| **Telemetriesensoren** | Name (4 Zeichen), Nachkommastellen, in den Protokollen aufgezeichnet, Wert beim Ausschalten behalten, Filter, automatischer Versatz, nur positive Werte. **Löschen** entfernt einen Sensor, den es nicht mehr gibt; die Fernsteuerung findet ihn bei der nächsten Suche wieder, wenn es ihn noch gibt. |

Angenommen werden nur Werte, die die Fernsteuerung speichern kann; ein unmöglicher Wert wird genannt, und **Bestätigen** bleibt grau. Wie die anderen Änderungen warten sie im Editor, TEST benutzt sie, **Ansehen** zeigt sie vorher und nachher (nur die Werte, die sich ändern), und **Speichern** schreibt sie mit dem Satz. In der Datei ändern sich nur die Zeilen der geänderten Werte.

> ⚠️ Machen Sie nach einer Änderung am Schärfen oder Failsafe eine Bodenprüfung, ohne Propeller.

### Die Einstellungen der Fernsteuerung

Der Teil **Einstellungen der Fernsteuerung** zeigt die Einstellungen der Fernsteuerung selbst (`RADIO/radio.yml`), die für alle Modelle gelten, und die Fernsteuerung (Typ, EdgeTX-Version, Knüppelmodus, Design, gewähltes Modell). Im Modus **Schreiben**:

- **Thema des Bildschirms**: die Farben und das Hintergrundbild der Fernsteuerung. Wählen Sie ein Design des Projekts (Ordner `THEMES`) oder **Thema aus einem Foto erstellen…**: eine Datei des Geräts oder ein Bild des Projekts, das in der Größe des Bildschirms platziert und vergrößert wird, mit einem Namen und den Farben eines vorhandenen Designs. Das neue Design wird mit dem Satz geschrieben;
- **Allgemeine Einstellungen der Fernsteuerung**: Ton (Pieptöne, Hauptlautstärke, Lautstärken der Pieptöne, der Ansagen, des Variometers und der Musik, Länge der Pieptöne), Vibration (Modus, Stärke, Länge), Start und Sprache (keine Ansage beim Start, keine Vibration beim Ein- und Ausschalten, Sprache der Ansagen), Bildschirm (Beleuchtung, Bildschirm nach einigen Sekunden aus), Warnungen und Akku (Akkustand, Inaktivitätswarnung, „Ton aus“, Signal- und Trainerwarnung beim Ausschalten, Uhrenbatterie), Sonstiges (Zeitzone, imperiale Einheiten, Kennung des Besitzers);
- **Trainer (Fernsteuerung)**: für jeden Knüppel des Lehrers der Kanal des Schülers, der ihn steuert, die Wirkung (aus, addiert, ersetzt) und das Gewicht.

![Das Design des Bildschirms wählen oder erstellen](../EN/img/editor_theme.jpg)

Knüppelmodus und Kalibrierung werden auf der Fernsteuerung eingestellt. Die Kalibrierung einer Fernsteuerung wird nie ersetzt. Die geänderten Einstellungen werden mit dem Satz in `RADIO/radio.yml` geschrieben, mit neu berechneter Prüfsumme: Die Fernsteuerung nimmt die Datei beim Start an.

**Mit der Firmware geprüft.** 2300 Änderungen dieser Einstellungen, Startstellungen, Namen und Bild inbegriffen (Timer, Modelleinstellungen, Trainer, Warnungen, Module, Failsafe, Sensoren, Einstellungen und Trainer der Fernsteuerung, jeder Wert an seinen Grenzen), wurden von der aus ihren Quellen übersetzten Firmware EdgeTX 2.12.5 gelesen und zurückgeschrieben: Die Dateien sind bytegenau gleich.

**Prüfungen:**

- die Datei wird Einstellung für Einstellung mit dem EdgeTX-Format der Fernsteuerung verglichen (Versionen 2.10, 2.11 und 2.12, alle Fernsteuerungen); das Ergebnis steht im Feld der Prüfschaltfläche;
- die Datei wird gelesen und nach den Regeln der Fernsteuerung zurückgeschrieben: Das Ergebnis muss bytegenau gleich sein;
- die Prüfsumme von `RADIO/radio.yml` wird neu berechnet;
- nützliche Hinweise werden gezeigt: logischer Schalter benutzt, aber nicht vorhanden; logischer Schalter, der einen nach ihm berechneten benutzt (seine Wirkung kommt einen Zyklus später, einige Millisekunden).

Bei einer anderen EdgeTX-Version wird der Inhalt ohne Formatprüfung gezeigt, und das wird gesagt.

## Fertige Profile

Die Profile gibt es in **Neues Projekt**, in **Neues Modell** und wenn ein Modell noch keine Konfiguration hat. Es sind 15: Betaflight-Quad, Tinywhoop, Cinewhoop, GPS-Langstrecke, INAV-Flugzeug und Nurflügler, ArduPilot-Drohne (6 Flugmodi), klassisches RC-Flugzeug, Segler, Hubschrauber, Auto, Boot, Crawler, Kameradrohne und ein leeres Profil.

![Die Profile](../EN/img/editor_profiles.jpg)

Es folgt eine Frage: der Schärfkanal für die Sperre und seine Richtung. Dann werden Seiten und Tasten angelegt:

- jede **Auswahlgruppe** (zum Beispiel ANGLE, HORIZON, ACRO) steuert eine **globale Variable**, mit einem Wert je Taste;
- jede **Einzeltaste** (zum Beispiel BEEPER) steuert einen **logischen Schalter**;
- die Nummern meiden die, die das Modell der Karte schon benutzt.

Eine Übersicht führt die anzuschließenden Ausgänge auf. Liegt das EdgeTX-Modell im Projekt, sendet **Automatisch verbinden…** sie auf die freien Kanäle (siehe [Die Tasten mit den Kanälen verbinden](#die-tasten-mit-den-kanälen-verbinden)). Sonst in EdgeTX: ein Mischer mit Quelle MAX und Gewicht GVn für eine globale Variable, ein durch Ln geschalteter MAX-Mischer für einen logischen Schalter. Stellen Sie dann die Bereiche in Betaflight, INAV oder ArduPilot ein.

> Bis zur Version 0.12.0 empfahl diese Seite einen Mischer mit *Quelle* GVn bei 100 %. Diese Einstellung sendet nur etwa 10 % des Werts: Haben Sie sie benutzt, ersetzen Sie sie durch einen Mischer mit Quelle MAX und Gewicht GVn.

Kein Profil legt Schärfen oder Motorabschaltung auf eine Taste des Bildschirms: Sie bleiben auf echten Schaltern.

## Verläufe

Das Menü **Projekt** hat eine Auswahl **Verlauf** mit drei Wegen zurück:

| | |
| --- | --- |
| **EdgeTX-Switcher-Konfiguration** | Eine datierte Version der Konfiguration bei jedem Öffnen, jedem Speichern und jeder Aktualisierung von der Fernsteuerung. |
| **EdgeTX-Modell** | Das Modell vor und nach jedem Schreiben. **Zurückholen** bringt es wieder in den Editor (vor **Speichern** wird nichts geschrieben); **Herunterladen** holt es als Datei. |
| **Automatische Kopien** | Die Dateien, die von den letzten 5 Schreibvorgängen im Projekt ersetzt wurden, Modell und Einstellungen der Fernsteuerung inbegriffen. Wählen Sie ein Datum: Die Dateiliste wird gezeigt, dann schreibt **Diese Dateien zurücklegen** sie zurück. Die aktuelle Kalibrierung der Fernsteuerung bleibt erhalten. |

Für die Konfiguration:

![Der Verlauf einer Datei](../EN/img/editor_history.jpg)

- Bis zu **100 Versionen** je Datei werden aufbewahrt, und keine wird vor Ablauf eines Jahres gelöscht.
- **Laden** öffnet eine Version wieder; **Herunterladen** holt sie als Datei.
- Nicht gespeicherte Arbeit wird als Entwurf aufbewahrt, Modell und Einstellungen der Fernsteuerung inbegriffen, auch wenn das Smartphone die App schließt: Sie wird beim nächsten Öffnen angeboten.

Der Verlauf liegt auf dem Gerät, im benutzten Browser oder in der benutzten App.

### Das Gerät wechseln

Jedes Gerät und jede Art, den Editor zu öffnen, hat eigene Einstellungen und einen eigenen Verlauf. So nehmen Sie sie mit:

1. auf dem alten Gerät: **Projekt > Verlauf > EdgeTX-Switcher-Konfiguration > Verlauf exportieren** und **Einstellungen des Programms > Exportieren**;
2. auf dem neuen: Importieren Sie diese beiden Dateien.

Ihre Projekte nehmen Sie mit einer **Vollständige Sicherung (.tar.gz)** mit: Auf dem neuen Gerät ist sie der Ausgangspunkt eines neuen Projekts.

## Das Protokoll

Das Zahnrad ⚙️ ganz rechts in der oberen Leiste öffnet ein Feld über die ganze Seite; es wird dann zum Kreuz, das es wieder schließt. Oben: die **Sprache** des Editors, das Buch 📖 (die Handbücher online, in dieser Sprache) und der Schraubenschlüssel 🔧 (die Einstellungen des Programms). Unten links: die Version des Editors.

In der Mitte das **Protokoll**: jede Meldung des Editors, jede Frage mit der gewählten Antwort und die geöffneten Dateien, mit Datum und nur lesbar, die neuesten unten. Fehler sind farbig. Die letzten 1.000 Zeilen bleiben auf dem Gerät; **Kopieren** legt sie in die Zwischenablage, **Protokoll leeren** löscht sie nach Bestätigung.

![Das Protokoll](../EN/img/editor_journal.jpg)

## Beenden

Das **✕** der oberen Leiste, auf der Seite Tasten und auf der Seite Modell, schließt den geöffneten Satz und führt zum Startbildschirm zurück.

Am Computer schließt das kleine Ausgangssymbol ganz rechts in der oberen Leiste den Editor. Auf Smartphone und Tablet gibt es es nicht: Android und iOS behalten die App im Speicher, und ihre eigene Geste zum Schließen ist besser.

Der Editor fragt immer, bevor er einen Satz schließt oder beendet wird, auch wenn alles gespeichert ist. Ebenso fragen die Zurück-Taste eines Smartphones und das Kreuz des Fensters. Ist etwas nicht gespeichert, lautet die Frage **Änderungen verwerfen?**: **Bleiben** (die vorgeschlagene Wahl) lässt Sie zum Speichern auf der Seite; **Beenden ohne Speichern** schließt den Editor, und diese Änderungen gehen verloren. Lässt der Browser nicht zu, dass die Seite sich selbst schließt (ein gewöhnlicher Tab), sagt es eine Meldung: Schließen Sie den Tab. Wenn Sie das Fenster über sein eigenes Kreuz schließen, stammt die Frage vom Browser; ihr Text lässt sich nicht ändern.

## Einstellungen des Werkzeugs

Das Zahnrad ⚙️ ganz rechts in der oberen Leiste, dann der Schraubenschlüssel 🔧 öffnen die Einstellungen des Editors. Sie ändern nichts an der Datei der Fernsteuerung. Die Hilfe zu jedem Teil steckt hinter dem **?** neben seinem Titel. Unten stehen die Version des Editors und die Version von EdgeTX Switcher, die er installiert; derselbe Text erscheint beim Überfahren des Werkzeugnamens oben links und im Protokoll. Darunter: die Adresse der offiziellen Seite und **Ein Problem melden** (siehe [Ein Problem melden](#ein-problem-melden)).

Die Einstellungen sind nach Themen eingeklappt. Tippen Sie auf eine Zeile, um sie zu öffnen; was gewählt ist, steht an ihrem Ende. Das Kreuz oben rechts schließt das Einstellungsfenster, wie jedes andere Fenster.

- **Anzeige**: Sprache, angezeigte Einstellungen, große Schrift, Hilfe, Hintergrund der Vorschau;
- **Fernsteuerung und Bildschirmgrößen**: die Fernsteuerung der Vorschau, die Form ihrer Tasten, die Vorschau in allen Bildschirmgrößen;
- **Sprachansagen**;
- **Projekt und Dateien**: Projektordner, Text der Datei, Sicherung dieser Einstellungen;
- **Hilfe und Dokumentation**: Handbücher, Rundgang, Tastenkürzel, Protokoll, Problem melden;
- **Version des Programms**.

| Einstellung | Aufgabe |
| --- | --- |
| 🌐 **Sprache des Programms** | Sprache des Editors: 14 Sprachen, dieselben wie beim Skript der Fernsteuerung und bei den Handbüchern (auch in der Liste oben rechts). Beim ersten Start ist es die des Geräts. Arabisch wird von rechts nach links geschrieben. Die Sprache der Meldungen der Fernsteuerung wird in den allgemeinen Einstellungen der Datei gewählt. |
| 🧩 **Angezeigte Einstellungen** | **Vollständig**: alle Einstellungen. **Vereinfacht**: siehe [unten](#vereinfachte-anzeige). |
| 👓 **Große Schrift**, **Hilfe immer sichtbar** | Zwei Schalter, für den ganzen Editor. Der Rundgang und die Liste der Tastenkürzel stehen unter **Hilfe und Dokumentation**. |
| 🔘 **Form der Tasten unter dem Bildschirm** | Jede Form wird durch ihre Zeichnung gezeigt: rund, quadratisch, Rechtecke, senkrechte Rechtecke, Pfeile oder Gabeln. Die Option **Abstand in der Mitte** lässt bei jeder Form einen kleinen Abstand zwischen den beiden Hälften der Reihe (3 und 3 Tasten oder 2 und 2 bei einer Fernsteuerung mit 4 Tasten). Das Beispiel zeigt das Ergebnis. Die Wahl einer Fernsteuerung stellt Form und Abstand wie bei ihren Tasten ein, wenn sie bekannt sind; Sie können sie danach ändern. |
| 💾 **Projektordner** | Wo das geöffnete Projekt liegt, und **Wechseln**, um ein anderes zu öffnen. Er dient auch für die Ansagen und die Hintergrundbilder. |
| 🔊 **Sprachansagen** | Schaltet die Ansagen in TEST ein und stellt ihre Lautstärke ein. |
| 🖼️ **Hintergrund der Vorschau** | Zuerst der Hintergrund des in der Fernsteuerung gewählten Designs (`RADIO/radio.yml`), gelesen im Ordner `THEMES` des Projekts; fehlt dieses Design dort, das Bild von EdgeTX, wie auf der Fernsteuerung. Eine Zeile sagt, welches gezeigt wird. Sie können ein anderes Bild oder keines wählen, um die Lesbarkeit der Texte zu beurteilen. Die Bilder der SD-Karte werden nach dem Öffnen der Einstellungen gelesen und dann behalten: Auf einem Smartphone kann das Füllen der Liste beim ersten Mal einige Sekunden dauern. |
| 📐 **Fernsteuerung und Bildschirmgrößen** | Die Fernsteuerung der Vorschau: 20 Fernsteuerungen, eine je Zeile, nach Marke geordnet. Beim Öffnen eines Projekts wird sie an ihren Einstellungen erkannt (`radio.yml`); eine TX15 und eine TX15 MAX sind dort gleich, Ihre Wahl bleibt erhalten. Sie können eine andere als die der geöffneten Dateien wählen, um zu sehen, wie die Seite darauf aussieht: Sie wird sofort gezeichnet, auch auf der Seite Modell, bleibt beim nächsten Mal gewählt, und eine Zeile führt zurück. Schalter, die die geöffneten Dateien nicht haben, werden grau gezeichnet und benannt. **Vorschau auf allen Bildschirmgrößen ansehen** zeigt die Seite in den vier Bildschirmgrößen von EdgeTX (erst beim Öffnen gezeichnet). |
| 📤 **Diese Einstellungen sichern** | Exportiert oder importiert die Einstellungen des Werkzeugs, für ein anderes Gerät. |
| 🔄 **Version des Programms** | **Nach einem Update suchen**: Nur wenn Sie diese Schaltfläche drücken, fragt der Editor seine offizielle Seite nach der Nummer der neuesten Version; sonst wird nichts gesendet. Gibt es eine neuere, installiert **Jetzt aktualisieren** sie und startet den Editor neu (Ihre laufende Arbeit bleibt erhalten). Eine Offline-Kopie (Zip) verweist auf die Download-Seite. |

### Vereinfachte Anzeige

Die Anzeige **Vereinfacht** zeigt die gängigen Einstellungen und klappt die anderen ein. Sie wird in den Einstellungen des Werkzeugs gewählt und bleibt auf diesem Gerät gewählt.

- **Seite Tasten**: In jedem Rahmen stehen die selteneren Einstellungen unter einer einzigen Zeile, **Erweiterte Optionen**. Die Zeile nennt die, die Ihre Datei benutzt; ein Klick öffnet sie.
- **Seite Modell**: Zehn Teile werden gezeigt. **Mehr Teile** öffnet die anderen (logische Schalter, Eingaben, Mischer, Ausgänge, Flugphasen, Variablen, Spezialfunktionen, ganze Datei). Ein Teil mit einer wartenden Änderung bleibt sichtbar.

An Ihren Dateien wird nichts entfernt oder geändert, und ein zu prüfender Punkt in einer eingeklappten Einstellung öffnet sie.

## Tastenkürzel

| Taste | Aktion |
| --- | --- |
| Ctrl+S | Speichern |
| Ctrl+Shift+S | Eine Kopie exportieren nach … |
| Strg+O | Menü Projekt |
| Ctrl+Z / Ctrl+Y | Rückgängig / wiederholen (Seiten Tasten und Modell) |
| Ctrl+, | Einstellungen des Werkzeugs |
| E / T | Modus EDIT / TEST |
| PageUp / PageDown | Vorige / nächste Seite |
| 1 … 6 | EDIT: SW1 bis SW6 wählen; TEST: drücken |
| ← → | TEST: vorige / nächste Seite; bei gewähltem Bereich: voriger / nächster Wert |
| F | TEST: Footer-Menü zeigen |
| V | Die Prüfung öffnen |
| H | Verlauf |
| Enter | Die laufende Gruppierung bestätigen |
| Esc | Schließen, Auswahl aufheben, laufende Gruppierung abbrechen |
| ? | Liste der Tastenkürzel |

Auf einem Mac ist Ctrl die Taste ⌘.

## Aktualisieren, deinstallieren

**Die App aktualisieren.** Von der Editorseite installiert, aktualisiert sie sich beim Öffnen mit Internet selbst. Vor jedem Schreiben (Speichern, Exportieren, Vollständige Sicherung) prüft sie außerdem, ob sie die neueste Version ist, und bietet bei Bedarf die Aktualisierung an, ohne dass Ihre Arbeit verloren geht. Um sofort zu prüfen, benutzen Sie **Nach einem Update suchen** in den Einstellungen des Werkzeugs. Neue Versionen stehen auf der [Download-Seite](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest). Aus der Zip-Datei installiert: Ersetzen Sie `index.html` im Ordner der App durch die neue Version, starten Sie den Starter einmal und öffnen Sie dann die App. Ihre Einstellungen und Ihr Verlauf bleiben erhalten.

**Deinstallieren.** Öffnen Sie in der App das Menü ⋮, dann **Uninstall** (auf dem Smartphone: langer Druck auf das Symbol, dann **Uninstall** oder **Entfernen**). Haben Sie die Zip-Datei benutzt, löschen Sie auch deren Ordner. Ihre Modelldateien auf der Fernsteuerung werden nicht angerührt.

## Häufige Fragen

**Ist eine Internetverbindung nötig?** Zum Arbeiten nicht: Der Editor läuft vollständig auf Ihrem Gerät, und das Skript EdgeTX Switcher, das er installiert, bringt er selbst mit. Vor dem Schreiben liest er im Internet nur die Nummer seiner neuesten Version, um sich bei Bedarf zu aktualisieren; gesendet wird nichts. Ohne Verbindung schreibt er trotzdem und sagt es. Die Seite Ansagen lädt außerdem einmalig und auf Ihren Wunsch ihr Sprachmodul herunter; Ihre Ansagen werden nicht gesendet.


**Meine Datei erscheint nicht auf der Fernsteuerung.** Prüfen Sie, ob sie in `/SCRIPTS/SWPAGE/` liegt und genau den Namen des Modells trägt, und starten Sie die Fernsteuerung neu.

**„Speichern“ ist ausgegraut.** Es ist kein Projekt geöffnet: Legen Sie eines an oder öffnen Sie eines.

**Das Modell der Fernsteuerung ist nicht das des Editors.** Benutzen Sie **Projekt > Von der Fernsteuerung aktualisieren**: Der Satz der Fernsteuerung wird sofort in das Projekt geschrieben, das dann der Fernsteuerung gleicht.

**Die Kopie auf die Fernsteuerung zeigt einen Unterschied bei `radio.yml`.** Der Editor zeigt jede abweichende Einstellung. Hat die Fernsteuerung neuere Einstellungen (Hintergrund, Startansage …), wählen Sie **Keep the settings of the destination** oder importieren Sie zuerst von der Fernsteuerung. Weicht nur die Schreibweise der Datei ab, wird das gesagt, und nichts wird geschrieben.

**Mein Ordner wird nicht erkannt.** Wählen Sie das Stammverzeichnis der Karte, das `MODELS` und `SCRIPTS` enthält. Bei der per USB angeschlossenen Fernsteuerung ist es das Laufwerk selbst. Ein Projekt braucht eine erkannte Struktur einer Fernsteuerung; für eine Kopie lässt sich ein anderer Ordner trotzdem benutzen.

**Wo sind die auf der Fernsteuerung ersetzten alten Versionen?** In `/SCRIPTS/SWPAGE/BACKUP/` auf der Karte, als `.zip`-Archive (die letzten 5). Um sie zurückzuholen: **Projekt > Verlauf > Automatische Kopien**.

**Der Editor sagt, dass ein Schreibvorgang nicht beendet wurde.** Die Fernsteuerung wurde abgezogen oder die App während des Schreibens geschlossen. Wählen Sie **Wie vorher herstellen** und speichern Sie dann erneut.

**Meine Trimmungen sind zum Fliegen da: Kann der Editor sie abschalten?** Nein, außer denen, die Ihre Datei zum Blättern oder zum Zeigen des Footer-Menüs nennt, und die Bestätigung sagt es. Bis zur Version 0.12.0 schaltete eine Datei ohne Zeile `PAGE_PREV` / `PAGE_NEXT` beim Speichern auch die Querrudertrimmung ab. Um sie zurückzuholen: Teil **Flugmodi** des Modells, in Schreiben, **Bearbeiten** an der Flugphase, dann „own“ für diese Trimmung wählen.

**Der Verlauf ist verschwunden.** Er gehört zu jedem Browser und zu jeder Art, den Editor zu öffnen. Öffnen Sie den Editor wie gewohnt oder importieren Sie einen exportierten Verlauf.

**Kann ich die Datei weiterhin von Hand ändern?** Ja. Der Editor behält Ihre Kommentare und schreibt nur die geänderten Zeilen neu. Das [Benutzerhandbuch](MANUAL.md) beschreibt jede Zeile der Datei.

## Ein Problem melden

Probleme, Fragen und Ideen werden auf der Projektseite bei GitHub geschrieben: [github.com/edgetx-switcher/edgetx-switcher.github.io/issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues). Ein kostenloses GitHub-Konto ist nötig. Bitte schreiben Sie auf **Englisch oder Französisch**.

1. Öffnen Sie im Editor das Zahnrad ⚙️ > 🔧, dann **Ein Problem melden**.
2. Drücken Sie **Informationen kopieren**: Kopiert werden die Versionsnummern, der Browser und das Protokoll. Sie enthalten die Namen Ihrer Dateien und Modelle, sonst nichts.
3. Drücken Sie **GitHub öffnen**, wählen Sie die Art der Meldung, beschreiben Sie, was Sie getan haben, was Sie erwartet haben und was geschah, und fügen Sie dann die Angaben ein.

Der Editor selbst sendet nie etwas: Sie wählen, was Sie veröffentlichen. Meldungen sind öffentlich, lassen Sie also alles Persönliche weg. Oft hilft es, Ihre Einstellungsdatei (`/SCRIPTS/SWPAGE/<model>.txt`) oder ein Foto des Bildschirms beizufügen.

## Versionsverlauf

Der Verlauf wird auf Englisch geführt: [Version history](../EN/EDITOR.md#version-history).
