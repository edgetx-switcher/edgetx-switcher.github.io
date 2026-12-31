# Atelier de développement EdgeTX Switcher (script de la radio, nom technique SwPage) — v0.7.5

*English summary: this folder holds the radio script (`sd/`), its documentation (`docs/`), its test bench (`test/`), generators (`tools/`) and packaging (`make_package.sh`). Quick start: `sh tools/get_edgetx.sh` then `sh run_tests.sh`. See also [../DEVELOPMENT.md](../DEVELOPMENT.md).*

Dossier `widget/` du dépôt https://github.com/edgetx-switcher/edgetx-switcher.github.io. Le paquet à copier sur la carte SD est `EdgeTX-Switcher_v<version>.zip`, fabriqué par `make_package.sh`. Les noms techniques sur la carte SD restent inchangés (`swpage.lua`, `/SCRIPTS/SWPAGE/`, widgets `SwPage` et `SwPgNum`).

## Installation (Linux, Python 3.10 ou plus)

```
pip install -r requirements-dev.txt      # depuis la racine du dépôt (lupa, pillow…)
sh widget/tools/get_edgetx.sh            # extraits des sources d'EdgeTX 2.12.5 (polices, traductions), ~30 Mo, une fois
sh widget/run_tests.sh                   # 13 suites ; code de sortie 0 seulement si toutes réussissent
```

`get_edgetx.sh` télécharge depuis GitHub les seuls dossiers utiles d'EdgeTX 2.12.5 dans `widget/third_party/edgetx/` (non conservé dans le dépôt). `EDGETX_SRC` permet d'indiquer un autre emplacement. Le moteur de rendu `lvsim/render` est un exécutable Linux x86-64 qui ne dépend que de la libc.

Résultat attendu de `run_tests.sh` : 13 suites, `EXIT 0` pour chacune (environ 1,4 million de vérifications, quelques minutes).

## Contenu

| Dossier | Rôle |
| --- | --- |
| `sd/` | Arborescence de la carte SD, **source de référence** : `SCRIPTS/FUNCTIONS/swpage.lua` (moteur), `SCRIPTS/SWPAGE/swlib.lua` (bibliothèque), `SCRIPTS/SWPAGE/TinyWhoop.txt`, `SCRIPTS/SWPAGE/LANG/<code>/` (générés), `WIDGETS/SwPage/`, `WIDGETS/SwPgNum/`. |
| `paquet/` | `README.md` placé à la racine du paquet (renvoi vers la documentation). |
| `docs/` | Documentation de toutes les langues retenues, copiée dans le paquet sous `DOCS/` : `README.md` (index), `<LANG>/MANUAL.md` (manuel d'utilisation), `<LANG>/EDITOR.md` (manuel de l'éditeur), `img/` (images sans texte d'une langue) et `<LANG>/img/` (images avec les textes de la langue). Langues présentes : FR, EN. Images du widget : `python3 test/docfigs.py ../docs` (façade de radio `test/tx15art.py`, fond `test/fixtures/fond_whoop.png`) ; captures de l'éditeur : `tools/docshots.py <dossier docs>` de l'atelier de l'éditeur, enregistrées en JPEG sous `<LANG>/img/editor_*.jpg`. |
| `test/` | Banc d'essai (voir plus bas). `fixtures/` : fichiers de paramétrage figés pour les tests. |
| `tools/` | Génération des fichiers de langue et des exemples commentés. |
| `run_tests.sh` | Lance les 13 suites en parallèle. |
| `make_package.sh` | Fabrique `EdgeTX-Switcher_v<version>.zip` (contrôle que la version est celle de `swlib.lua` et du titre de `paquet/README.md`). Le paquet contient les manuels de `docs/`, dont celui de l'éditeur : mettre `docs/<LANG>/EDITOR.md` à jour avant de fabriquer le paquet. |
| `lvsim/` | Moteur de rendu : le vrai code de dessin LVGL d'EdgeTX 2.12.5 compilé pour le PC (`render`, source `render.c`, `lv_conf.h`). |
| `third_party/edgetx/radio/src/` | Téléchargé par `tools/get_edgetx.sh` (hors dépôt). Extraits des sources d'EdgeTX 2.12.5 : polices LVGL et Roboto, fichiers de traduction `translations/i18n/*.h` (jeux de caractères des firmwares RU, JA, KO, ZH). |

## Sélecteur 6 positions (0.9.7)

`SIXPOS = 6POS` (TX16S MK II et radios à sélecteur 6 positions) : les six positions du sélecteur remplacent SW1 à SW6 (une page = un groupe RADIO de 6 boutons). Le moteur lit la position par `getValue` sur l'id de la source (`swlib.sixPos`, 1 à 6), sinon par les positions `6POS1`…`6POS6` ; un changement de position vaut un appui. `SIXPOS_APPLY = <inter>` : la position n'est appliquée qu'au front montant de l'inter. Au démarrage, la position présente n'est pas un appui. Pas de LED, pas de Footer, pas de groupe autre que RADIO (`checkSix`, erreurs `SIX_*`, `SIXPOS_*`). Le widget marque d'un disque jaune la case de la position quand elle diffère du bouton actif. Banc : `R.six` (valeur), `getFieldInfo('6POS')` → id 9000 ; profil `tx16s` avec sélecteur. **Non essayé sur une vraie radio.**

## Boutons liés et verrouillage des trims (0.9.7)

`checkOutputs` (swlib) : des boutons hors groupe qui ont exactement les mêmes sorties (signature `b.lsig`, ordre indifférent) sont liés (`b.link`, `b.lead`) et peuvent partager L et GV ; tous MOMENTARY ou aucun (`LINK_MOM`) ; sinon `LINK_RULE` (hors groupe) ou `LS_USED` / `GV_USED` (dans un groupe). Moteur : `follow(b)` recopie l'état (et la fin d'impulsion) sur les boutons liés ; au démarrage, actifs si l'un l'est. Verrouillage : `M.isTrim(idx)` ; `cfg.trimSet` = trims parmi PAGE_PREV / PAGE_NEXT / SWITCH du Footer, ignorés par le moteur quand la radio est verrouillée ; `navSync` évite un changement de page au passage verrouillé / déverrouillé.

## Confirmation par la télémétrie (0.7.3)

Section `[TELEMETRY]` lue par `parseTele` (swlib) dans `cfg.tele` ; le contrôle est lié à la voie, et `cell.tw` donne le rang de la voie à chaque case du tableau d'état qui la surveille. Le moteur (`teleCycle`, une lecture toutes les 100 ms) lit chaque capteur une fois (`getSourceValue`, qui dit aussi si la valeur est en cours), compare avec le contrôle de la valeur demandée (`watch`) et publie les signes dans la variable partagée 11 : 2 bits par voie, 0 rien, 1 confirmé, 2 non confirmé. Le widget dessine les signes par-dessus les cases. Règles : un seul son par échec ; l'annonce commune n'est pas répétée avant 5 s ; 10 s au moins pour la première valeur d'un capteur ; liaison absente depuis 10 s : plus rien n'est attendu. Une erreur dans cette partie est notée dans `error.log` sans arrêter les boutons (`pcall` séparé).

Textes du capteur `FM` : Betaflight ajoute `*` (désarmé), `!` (armement refusé) ou `?` ; INAV écrit `OK`, `WAIT` ou `!ERR` quand il est désarmé. `!FS!` ne dit rien de l'armement.

`LANG/<CODE>/telfail.wav` (DE, EN, ES, FR, NL) : 16 kHz, mono, faits avec la synthèse vocale Piper (voix et licences : `THIRD_PARTY.md`). Les autres langues utilisent l'anglais.

L'éditeur a un portage de ce moteur (`config/src/tele.js`). Après un changement de `swpage.lua` : `python3 test/record_tele.py`, qui enregistre la référence rejouée par `config/test/tele.js`.

## Dessin retenu (0.7.4)

Les deux widgets déclarent `useLvgl = true` : la radio garde à l'écran des objets LVGL, et le widget ne crée ou ne change que ceux qui diffèrent. Le code de mise en page est le même qu'avant : seules les fonctions de dessin (`dFill`, `dRect`, `dText`, `dAnn`, `dTri`, `dCirc`) changent, et chacune compare sa demande avec l'objet déjà posé au même rang de la couche. Une page très chargée est composée en plusieurs appels (`WORK`, `PAUSE`, `HALT`). Sans `lvgl`, ou avec un fichier vide `/WIDGETS/SwPage/classic.txt`, les fonctions `lcd` d'origine servent.

Ce qui est propre à EdgeTX 2.12.5 : `set` ne change ni l'épaisseur, ni le remplissage, ni les arrondis (l'objet est refait) ; un triangle modifié passe devant (il a sa propre boîte) ; un rectangle ou une boîte posés en plein écran deviennent sensibles au toucher (traits épais à la place) ; un seul appui peut être compté deux ou trois fois (`w.tapped`) ; un appel est limité à 20 000 instructions.

Dans le banc, `test/lvfake.py` remplace chaque widget par deux exemplaires du même code, l'un classique, l'autre retenu : à chaque affichage de chaque suite, les deux images doivent être les mêmes, dans le même ordre, sans objet de trop, et chaque appel doit rester sous 18 000 instructions. Le firmware entier a servi d'arbitre (`config/tools/oracle/zz_screen.cpp`) : mêmes images avec l'ancien et le nouveau script, au pixel près sauf les bords obliques des triangles.

## Messages et indicateurs (0.7.5)

Un message qui remplace les boutons a un titre, puis des lignes (`compose` et `wrap` dans `WIDGETS/SwPage/main.lua`) : la première ligne du texte est le titre, le corps passe à la police inférieure s'il ne tient pas. La place donnée au widget est contrôlée avant l'état du moteur : `W_LAYOUT_1X1`, ou `W_LAYOUT_APP` en mode tactile. Les mots des menus sont ceux d'une radio dans la langue du message, l'anglais entre parenthèses ; ils viennent de `translations/i18n/*.h` et ont été vérifiés sur le firmware EdgeTX 2.12.5 compilé pour ordinateur.

`WIDGETS/SwAudio/main.lua` : indicateur AUDIO ON / OFF de la barre du haut. Le moteur ajoute l'état de l'inter `MUTE` à son battement (`SHM_BEAT` : +32768 audible, +65536 muet) ; sans moteur, le widget affiche « AUDIO - ».

Les images `docs/<LANG>/img/install_*.png` (sauf `install_editor.png`) sont des captures de ce firmware, dans chaque langue de radio (AR et ID utilisent les images anglaises), avec les repères ajoutés ensuite.

## Banc d'essai

`test/harness.py` simule la radio : API Lua d'EdgeTX exécutée par `lupa` (Lua 5.x), inters, boutons SW1–SW6 et leurs LEDs, inters logiques, variables globales, voies, mémoire partagée (`shmVar`), sons, carte SD, polices et mesure des polices, **compte des instructions par appel** (limite EdgeTX : 20 000) et de la mémoire. Profils de radios dans `harness.PROFILES` (TX15, TX16S, TX16S MK3, GX10, T18H7, EL18, PA01…).

| Suite | Contenu |
| --- | --- |
| `test_swpage.py` | Fonctions de base : pages, groupes, sorties, annonces, mémoire, erreurs de paramétrage, widgets, configuration maximale. |
| `test_robust.py` | Robustesse : 700 fichiers abîmés au hasard, longue durée (mémoire), coût au pire cas, toutes tailles de zone, absence d'allocation au repos. |
| `test_radios.py` | Les différentes radios et leurs boutons, inters et sélecteurs refusés. |
| `test_layout080.py` | Mise en page : colonnes, titre, témoins de groupe, paliers de police, pixels exacts. |
| `test_footer.py` | Menu Footer, MOMENTARY, plusieurs inters (dont T1- à T4+), pictogrammes, alarmes, coût. |
| `test_lock.py` | Verrouillage en vol (LOCK, LOCK_ARMED, LOCK_TOUCH, LOCK_TEXT), affichage sur 5 radios. |
| `test_popup.py` | Fenêtre d'information (option `POPUP=`, `POPUP_TIME`, 0.9.9) : lecture et refus (plus de 60 caractères, durée hors de 0.5 à 10 s), demande du moteur à chaque appui (variable partagée 12 : `numéro * 16 + Footer 8 + bouton`), affichage par le widget au-dessus de tout avec la version, disparition après la durée, coût d'un affichage. |
| `test_tele.py` | Confirmation par la télémétrie : contrôles, délais, coche, croix et annonces, liaison absente ou perdue, démarrage du drone, sections fausses, dessin du signe sur 4 tailles d'écran, exemples livrés, fichiers son, coût avec 12 voies, événements au hasard. |
| `test_i18n.py` | 14 langues : fichiers complets, exemples chargés sans erreur, messages dans la langue, dossier d'annonces, fichier livré. |
| `test_six.py` | Sélecteur 6 positions (`SIXPOS`, `SIXPOS_APPLY`) : appuis par les positions et par la valeur, application par un inter, repère du widget, erreurs de paramétrage, refus sur une radio sans sélecteur. |
| `test_link.py` | Boutons liés : boutons hors groupe aux mêmes sorties (page et Footer, MOMENTARY), état commun, démarrage, erreurs (`LS_USED`, `LINK_RULE`, `LINK_MOM`). |
| `test_touch.py` | Mode tactile (TOUCH, TRIMS, [TOPBAR]) : refus des lignes fausses, géométrie d'EdgeTX (zones de la barre, trims, zone du contenu sur 320, 480 et 800 px), barre et trims dessinés, contenu décalé, commandes du toucher et des touches vers le moteur (SHM 13), verrouillage, coût en instructions, aperçus dans `out/`. |

Les attentes des tests sont en français (`sd_with()` ajoute `LANGUAGE = FR` aux paramétrages qui n'en ont pas). Une suite seule : `python3 test_footer.py` ; un test seul : `python3 test_footer.py test_footer_several_switches_and_trim_names`.

Aperçus : `test/lvshot.py <dossier>` dessine des écrans avec le vrai moteur LVGL (`lvrender.py` + `lvsim/render`) ; `test/radios.py <dossier>` produit les aperçus par radio ; `test/docfigs.py` produit les illustrations des manuels (dans `/tmp/figs`) ; `test/docfigs_touch.py` écrit `docs/<LANG>/img/touch_normal.png` et `touch_active.png`. Les autres scripts de `test/` sont des outils ponctuels d'anciennes versions.

## Outils de génération

| Fichier | Rôle |
| --- | --- |
| `tools/catalog.py` | Messages de référence : `FR` et `EN` (clé → texte, `%1`…`%9`, `\n`). |
| `tools/catalog_<code>.py` | Messages des 12 autres langues (`AR` vide : aucune police arabe dans EdgeTX). |
| `tools/gen_lang.py` | Écrit `sd/SCRIPTS/SWPAGE/LANG/<code>/messages.txt`. Contrôle les paramètres `%n`, la taille, et les caractères : pour RU/JA/KO/ZH seulement ceux du firmware de la langue, sinon la ligne reste en anglais (nombre affiché à la fin). |
| `tools/gen_examples.py` + `examples_text*.py`, `examples_extra.py` | Écrit `LANG/<code>/MODEL_EXAMPLE.txt` : un même modèle, commentaires traduits (lignes ≤ 240 octets ; le moteur refuse au-delà de 250). |
| `tools/i18n_lib.py` | Script ponctuel de la 0.9.0 (passage de `swlib.lua` aux messages par clés) : ne plus l'exécuter. |

## Méthode pour une nouvelle version

1. Modifier `sd/` (et `M.VERSION` dans `swlib.lua` : seul le dernier chiffre augmente pour une petite version).
2. **Même changement dans l'éditeur** (`index.html`) dès qu'il touche au format, aux contrôles, aux messages ou à la mise en page : l'éditeur reprend en JavaScript le chargeur de `swlib.lua` et le dessin du widget.
3. Nouveau message : ajouter la clé dans `catalog.py` (FR et EN) et dans les 12 `catalog_<code>.py`, puis `python3 tools/gen_lang.py`. Commentaires des exemples : `examples_text*.py`, puis `python3 tools/gen_examples.py`.
4. Ajouter les tests de la nouveauté ; `sh run_tests.sh` doit finir sans erreur.
5. Mettre à jour la documentation : documents en ligne « EdgeTX Switcher — Manuel d'utilisation » et « EdgeTX Switcher — Éditeur de paramètres », `docs/<LANG>/MANUAL.md` et `EDITOR.md` de chaque langue (même contenu que les onglets de langue des documents en ligne, version et historique), documents du projet (« État du projet », guide, fiche de l'éditeur).
6. `sh make_package.sh <version>`.

## Rappels

- Robustesse absolue, ressources de la radio économisées (mémoire, 20 000 instructions par appel).
- Mots-clés et noms de variables en anglais ; textes des boutons jamais traduits ; SW1 à SW6 toujours en 2POS.
- Documentation : version en cours seulement, ton factuel et neutre, historique des versions conservé.

## Mode tactile (0.9.3, verrouillage 0.9.7)

`TOUCH = ON` : seul sur une vue en disposition « App mode » (plein écran), le widget dessine la barre du haut (`[TOPBAR]`, zones PAGE, TIME, RADIO, VALUE, TIMER, TEXT, SWITCH) et les trims (`TRIMS = ON`) aux places d'EdgeTX (`swlib.appGeom`), et décale le contenu (fonctions de dessin remplacées, `origin()` dans `main.lua`). Un appui long donne le plein écran : le toucher des cases et les touches PAGE / molette sont envoyés au moteur par la variable partagée 13 (`numéro * 16 + code` : 1 à 6 appui, 7 / 8 page) ; SYS, MDL et TELE font sortir du plein écran. Radio verrouillée (0.9.7) : le widget reste en plein écran mais ne réagit plus à rien (ni toucher, ni touches, coin replié retiré), et le moteur ignore toute commande de la variable 13 (boutons et pages), sans la rejouer au déverrouillage. Les essais effacent leurs copies temporaires de la carte (atexit) : sans cela, /tmp se remplissait.


## Fenêtre d'information (0.9.9)

Option de bouton `POPUP=texte` (60 caractères au plus, casse gardée) et clé `POPUP_TIME` de `[GENERAL]` (0.5 à 10 s, 3 par défaut). Le moteur (`pop()` dans `swpage.lua`) écrit à chaque appui accepté d'un bouton qui a l'option la valeur `numéro * 16 + (Footer 8) + bouton` dans la variable partagée 12 (`lib.SHM_POP`, remise à 0 au démarrage du moteur). Le widget (`popup()` dans `main.lua`) compare avec la dernière valeur vue (une demande antérieure à son démarrage est ignorée), retrouve le texte dans son paramétrage, coupe le texte en 3 lignes au plus (police 24, puis 16 gras, puis 13) une seule fois, et dessine la fenêtre en dernier (au-dessus de tout), avec « EdgeTX Switcher <version> » en petit. Exemples : la roue dentée du Footer (SW4) a une fenêtre (texte en anglais dans les langues sans traduction, `POPUP_EX` des textes d'exemple).


## Numérotation et commandes de page (0.7.0)

Avant la première publication, la numérotation repart à 0.7.0 pour le script et pour l'éditeur (les numéros 0.7.x à 0.9.9 précédents étaient des étapes de développement ; l'historique détaillé est dans les documents du projet). Sans ligne `PAGE_PREV` / `PAGE_NEXT`, aucun trim ne tourne les pages (`AUTO` seulement écrit) ; avec plusieurs pages et aucune commande (ni flèche du Footer, ni mode tactile), `cfg.noNav` fait afficher une fois la fenêtre d'information `W_NO_NAV` au démarrage du widget. `SWn = GLOBAL` est refusé (`GLOBAL_NAME`). Le banc d'essai de robustesse admet un verdict différent du widget pour les contrôles que seul le moteur fait (inters du Footer, verrouillage tactile, détection du trim).
