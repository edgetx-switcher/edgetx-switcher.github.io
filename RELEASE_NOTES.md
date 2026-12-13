## EdgeTX Switcher 0.7.1 · EdgeTX Switcher Config 0.9.1

**Editor 0.9.1: read a whole EdgeTX model in plain words. / Éditeur 0.9.1 : lire tout un modèle EdgeTX en clair.**

🔒 **Your files and settings never leave your device. Nothing is sent over the Internet.** The editor page is used once to get the editor; after that it works with no connection.
🔒 **Vos fichiers et vos réglages ne quittent jamais votre appareil. Rien n'est envoyé sur Internet.** La page de l'éditeur ne sert qu'une fois, pour le récupérer ; ensuite il fonctionne sans connexion.

### Downloads / Téléchargements

| File / Fichier | For / Pour |
| --- | --- |
| `EdgeTX-Switcher_v0.7.1.zip` | **The radio script**: copy `SCRIPTS` and `WIDGETS` to the SD card. Manuals in `DOCS/`. / **Le script de la radio** : copiez `SCRIPTS` et `WIDGETS` sur la carte SD. Manuels dans `DOCS/`. |
| `EdgeTX-Switcher-Config-App_v0.9.1.zip` | **The editor, 100 % offline** (Windows, Mac, Linux). / **L'éditeur, 100 % hors ligne** (Windows, Mac, Linux). |
| `index_v0.9.1.html` | **The editor as a single file**, to open on Android or from any folder. / **L'éditeur en un seul fichier**, à ouvrir sur Android ou depuis n'importe quel dossier. |

Or open the editor at / ou ouvrez l'éditeur à l'adresse **https://edgetx-switcher.github.io/** and install it / et installez-le.

### What's new / Nouveautés

- 0.9.1 — Model part: trims of each flight mode shown; switches SW1 to SW6 named correctly (an extra “SWNaN” item appeared). / Partie Modèle : trims de chaque phase de vol affichés ; interrupteurs SW1 à SW6 correctement nommés (un élément « SWNaN » apparaissait en trop).
- New **Model** part (button in the top bar, or **Read an EdgeTX model** on the welcome screen): all the settings of an EdgeTX model in plain words, read only. Each channel with its mixer lines and what drives them, down to the physical switches (for example CH5 ARM ← L9 ← L8 ← L16); logical switches in one sentence each, with what uses them; inputs, global variables per flight mode, flight modes, special functions, switches, outputs, timers, curves, sensors, and the whole file with a filter. Numbers as on the radio and in Companion (L1, CH1, GV1, SF1). / Nouvelle partie **Modèle** (bouton de la barre du haut, ou **Lire un modèle EdgeTX** sur l'écran d'accueil) : tout le paramétrage d'un modèle EdgeTX en clair, en lecture seule. Chaque voie avec ses lignes de mixage et ce qui les commande, jusqu'aux interrupteurs physiques (par exemple CH5 ARM ← L9 ← L8 ← L16) ; les inters logiques en une phrase chacun, avec ce qui les utilise ; entrées, variables globales par phase de vol, phases de vol, fonctions spéciales, interrupteurs, sorties, minuteurs, courbes, capteurs, et tout le fichier avec un filtre. Numéros comme sur la radio et dans Companion (L1, CH1, GV1, SF1).
- The file is checked setting by setting against the EdgeTX format of the radio, made from the EdgeTX sources (EdgeTX 2.10, 2.11 and 2.12, every radio), and must come out identical to the byte when written back the radio's way; the checksum of `RADIO/radio.yml` is recomputed. Nothing is written. / Le fichier est contrôlé réglage par réglage avec le format d'EdgeTX de la radio, tiré des sources d'EdgeTX (EdgeTX 2.10, 2.11 et 2.12, toutes les radios), et doit ressortir identique à l'octet près une fois réécrit à la manière de la radio ; la somme de contrôle de `RADIO/radio.yml` est recalculée. Rien n'est écrit.
- 0.8.2 — The mode is shown by a badge at the top left of the preview's top bar, in place of the radio's EdgeTX logo: red blinking E in EDITION, green T in TEST, for the classic bar and the touch-mode bar. The rest of the bar is never covered. / Le mode est rappelé par une pastille en haut à gauche de la barre du haut de l'aperçu, à la place du logo EdgeTX de la radio : E rouge clignotant en EDITION, T vert en TEST, pour la barre classique et la barre du mode tactile. Le reste de la barre n'est jamais caché.
- The **Bar** tab is always shown, with a switch to turn touch mode on or off. / L'onglet **Barre** est toujours affiché, avec un interrupteur pour activer ou désactiver le mode tactile.
- When a file opens, its change date is shown (toast and journal): two different copies of a file are easy to tell apart. / À l'ouverture, la date de modification du fichier s'affiche (message et journal) : deux copies différentes d'un fichier se repèrent facilement.
- 0.8.1 — Ctrl+Shift+I is left to the browser (developer tools); errors of the page are written to the journal, so **Report a problem > Copy the information** carries them. / Ctrl+Maj+I est laissé au navigateur (outils de développement) ; les erreurs de la page sont notées dans le journal, et **Signaler un problème > Copier les informations** les emporte.
- 0.8.0 — The SIMULATION mode is now called **TEST** (key T; S still works). / Le mode SIMULATION s'appelle maintenant **TEST** (touche T ; S reste possible).
- "MODE EDITION" in red on the screen preview blinks and can no longer freeze. / « MODE EDITION » en rouge sur l'aperçu clignote et ne peut plus se figer.
- The orange dot on **Save · Export** goes when all changes are undone. / Le point orange de **Sauvegarder · Exporter** disparaît quand toutes les modifications sont annulées.
- Computer: one column of page thumbnails, a third bigger, and a wider right column. Phone: Footer and Armed stay in place when the mode changes. / Ordinateur : une seule colonne de vignettes, un tiers plus grandes, et une colonne de droite plus large. Téléphone : Footer et Armé restent en place quand on change de mode.
- 0.7.9 — Computer: the tabs **Global**, **Footer**, **Status**, **Bar** are at the top of the right column, which they act on (above the pages on a phone, as before). / Ordinateur : les onglets **Global**, **Footer**, **État**, **Barre** sont en haut de la colonne de droite, sur laquelle ils agissent (au-dessus des pages sur téléphone, comme avant).
- **Save · Export** button (like **Open · Import**), with an orange dot when there is something to save; **Export a copy to…** in its menu. / Bouton **Sauvegarder · Exporter** (comme **Ouvrir · Importer**), avec un point orange quand il y a quelque chose à sauvegarder ; **Exporter une copie sous…** dans son menu.
- Quit: closes at once when nothing is to be saved; otherwise asks **Discard the changes?** (Stay, or Quit without saving). / Quitter : ferme aussitôt quand rien n'est à sauvegarder ; sinon demande **Abandonner les modifications ?** (Rester, ou Quitter sans sauvegarder).
- The top bar fits at every window width, in large text too. Round and square keys stay round and square in large text. / La barre du haut tient à toutes les largeurs de fenêtre, en grands caractères aussi. Les touches rondes et carrées restent rondes et carrées en grands caractères.
- 0.7.8 — Android: at opening, the welcome screen offers **Continue all**: one touch allows the SD card folder and brings back the last file with its background (0.7.7 opened the file without the card, on a black screen). / Android : à l'ouverture, l'écran d'accueil propose **Tout reprendre** : une touche autorise le dossier de la carte SD et ramène le dernier fichier avec son fond d'écran (la 0.7.7 ouvrait le fichier sans la carte, sur un écran noir).
- A finger on the keys SW1 to SW6 scrolls the page again; a long press still copies a key. / Un doigt posé sur les touches SW1 à SW6 fait de nouveau défiler la page ; un appui long copie toujours une touche.
- Tool settings open at once: the pictures of the SD card are read afterwards, then kept. / Les réglages de l'outil s'ouvrent aussitôt : les images de la carte SD sont lues ensuite, puis gardées.
- Keys under the screen and example of shapes no longer overlap, on every shape and in large text; the stage bar stays on one line in large text. / Les touches sous l'écran et l'exemple de formes ne se chevauchent plus, pour toutes les formes et en grands caractères ; la barre EDITION / SIMULATION reste sur une ligne en grands caractères.
- Quit only on a computer (Android keeps the app in memory). / Quitter seulement sur ordinateur (Android garde l'application en mémoire).
- Also in 0.7.7: faster preview, help behind a **?**, **New file** in the Open menu, keys shown under the general settings and the status table, **Check for an update** in the tool settings. / Aussi depuis la 0.7.7 : aperçu plus rapide, aides derrière un **?**, **Nouveau fichier** dans le menu Ouvrir, touches affichées sous les réglages généraux et le tableau d'état, **Rechercher une mise à jour** dans les réglages de l'outil.
- The script is unchanged (0.7.1); its manual only follows the new names of the editor's buttons. / Le script ne change pas (0.7.1) ; son manuel suit seulement les nouveaux noms des boutons de l'éditeur.

### Highlights / Points forts

- Up to 15 pages for the buttons SW1–SW6, LED colours, voice announcements, status table, Footer menu, in-flight lock, touch mode, 14 languages for the radio. / Jusqu'à 15 pages pour les boutons SW1–SW6, couleurs des LEDs, annonces vocales, tableau d'état, menu Footer, verrouillage en vol, mode tactile, 14 langues pour la radio.
- The editor shows the radio screen pixel for pixel, simulates it, checks the file exactly as the radio does, installs the script and completes the EdgeTX model, after confirmation. / L'éditeur montre l'écran de la radio au pixel près, le simule, vérifie le fichier exactement comme la radio, installe le script et complète le modèle EdgeTX, après confirmation.

### Before flying / Avant de voler

Free software, **no warranty, use at your own risk**. Tried for real on the RadioMaster TX15 MAX (EdgeTX 2.12.5). Other radios are planned but not tried yet; the 6-position selector mode is experimental. **Always test on the ground, propellers removed.** Reports on other radios are very welcome (form “Test on a radio”).
Logiciel libre, **sans garantie, à vos risques et périls**. Essayé en vrai sur la RadioMaster TX15 MAX (EdgeTX 2.12.5). Les autres radios sont prévues mais pas encore essayées ; le mode sélecteur 6 positions est expérimental. **Essayez toujours au sol, hélices retirées.** Les retours sur d'autres radios sont les bienvenus (formulaire « Test on a radio »).

Problems and questions, in English or French: [Issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues/new/choose). / Problèmes et questions, en français ou en anglais : [Issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues/new/choose).
