# Atelier de développement — EdgeTX Switcher Config, éditeur de paramétrage (v0.9.2)

*English summary: this folder holds the editor (`src/`), its test bench (`test/`), its tools and the reference copy of the radio script (`reference/`). Quick start: `sh install.sh` then `sh run_tests.sh`. See also [../DEVELOPMENT.md](../DEVELOPMENT.md).*

Dossier `config/` du dépôt https://github.com/edgetx-switcher/edgetx-switcher.github.io : sources, banc d'essai, outils (polices, messages, exemples, icônes, fabrication de l'application locale) et la version du script de la radio qui sert de référence.

L'éditeur est un seul fichier `index.html`. Il est publié sous trois formes à partir du même fichier : page officielle https://edgetx-switcher.github.io/ (installable, puis hors connexion ; `dist/site/`), application locale du zip `EdgeTX-Switcher-Config-App.zip` (PC, Mac, Linux, servie sur `127.0.0.1`), fichier ouvert directement (Android).

## Installation

```
sh config/install.sh          # depuis la racine du dépôt : vérifie Node et Python, installe ce qui manque, fabrique dist/
sh config/run_tests.sh        # tous les essais (30 suites) ; code de sortie 0 seulement si tout réussit
```

`install.sh` vérifie Node (18 ou plus) et Python 3, installe au besoin les modules Python `lupa` (Lua dans Python, pour le vrai `swlib.lua`), `pillow` (icônes), `lz4` (polices) et `playwright` (essais d'interface) — versions fixées dans `requirements-dev.txt` à la racine. Il utilise le Chrome de la machine s'il existe, sinon le Chromium de Playwright, puis fabrique une première fois `dist/`. Sur un poste, un module impossible à installer ne bloque rien : les essais qui en dépendent sont signalés « ignoré ». Sur GitHub (variable `CI`), une suite ignorée compte comme un échec.

## Essais (`run_tests.sh`)

| Suite | Fichier | Vérifie |
| --- | --- | --- |
| build | `tools/make_app.sh` | Assemblage de `dist/index.html` et de `dist/EdgeTX-Switcher-Config-App.zip` (BOM UTF-8 de `server.ps1` contrôlé). |
| unit | `test/test.js` | Lecture, écriture, contrôles du format (cœur `src/core.js`). |
| roundtrip | `test/roundtrip.js` | TinyWhoop et les 14 exemples réécrits octet pour octet ; une modification ne touche que sa ligne. |
| fuzz | `test/fuzz.js` | 3 000 sessions de modifications aléatoires : relecture identique et fichier stable. |
| loader | `test/loader.js` | Portage du chargeur (`src/radio.js`) sur 4 tailles d'écran ; trois erreurs injectées doivent être refusées. |
| regroup | `test/regroup.js` | Regroupement de boutons sans perte. |
| global | `test/global_removed.js` | Un ancien fichier avec `[GLOBAL]` : réécrit à l'identique, refusé comme par la radio. |
| widget_lua | `test/widget_lua.py` | Le vrai `swlib.lua` (phases 1 à 3 : lecture, liaison, sorties) et le portage de l'éditeur donnent le même verdict sur les exemples et sur `test/fixtures/*.txt`. |
| ui, ui2, ui3, ui4, ui5 | `test/ui.py` … `test/ui5.py` | Interface dans Chrome : démarrage en mode SIMULATION, édition, enregistrement, dossier de structure (`test/fixtures/fakesd`), annonces, noms d'inters lus dans `MODELS/*.yml`, passage à 4 boutons, reprise, fermeture ; interrupteur « Armé » et voie d'armement liés, texte des touches comme leur case (TEXT_OFF), couleurs EDITION / SIMULATION. |
| ui6 | `test/ui6.py` | Nom EdgeTX Switcher Config, pictogramme d'état compact, Importer / Exporter (fichier identique, fichier modifié sur la carte, export bloqué si le fichier a changé ailleurs, contenu remplacé gardé dans l'historique), aides « ? » et aides toujours visibles, grands caractères, raccourcis clavier, visite guidée (une seule fois, relançable), poignées des bulles (cachées au repos, sous la rangée sur téléphone), regroupement par appui long. Une poignée de fichier simulée en mémoire remplace le disque. |
| ui7 | `test/ui7.py` | Mode tactile : réglages TOUCH / TRIMS, entrée « Barre du haut », zones (ajout, largeur, ordre, retrait, réglages), capacité, import de la barre d'un modèle EdgeTX (`test/fixtures/model1.yml`), fichier écrit, aperçu de la vue tactile (barre, trims, coin replié en SIMULATION, zone SWITCH basculée d'un clic), téléphone. |
| ui8 | `test/ui8.py` | Exporter : « Sauvegarder » (là où le fichier a été ouvert) et « Exporter une copie sous… » (autre arborescence EdgeTX) : contrôle de la racine (sous-dossier, dossier parent), confirmation, sauvegardes zippées (5 gardées), relecture et remise en état après un échec, installation / mise à jour du script, destinations récentes, dossier de structure, dossier non reconnu utilisé quand même, dossier SWPAGE (copie directe) ; pages : intervertir, déplacer, dupliquer au relâcher ou avec Ctrl (confirmations), dupliquer à la fin sur « Ajouter une page » (sans question) ; modèle EdgeTX (complété, vérifié, choisi à l’ouverture, ressources) ; journal. Faux système de fichiers en mémoire. |
| model | `test/model.js` | Modèle EdgeTX : lecture du modèle réel (`fixtures/model1.yml`, fins de ligne Windows), plan sur un modèle vide, écriture à la manière d'EdgeTX, réglage fait à la main laissé tel quel, version refusée, trims AUTO selon le mode des manches (`fixtures/radio.yml`). |
| profiles | `test/profiles.js` | Chaque profil, FR et EN, avec et sans verrouillage : aucune erreur, chargement sur les 4 tailles d'écran, ressources évitées, radio à 4 boutons. |
| ui9 | `test/ui9.py` | Annonces : état du fichier son sous le champ, conversion en WAV mono 16 bits 32 kHz (sur place ou depuis l'ordinateur), nom nettoyé et longueur, remplacement confirmé, copie des annonces utilisées avec « copie sous » ; Importer (relire l’origine, depuis la radio / une autre structure, récents) ; profils (questions, sorties, création dans la structure) ; reprendre des pages d’un autre fichier (sorties renumérotées) ; formes de touches (comme la radio, flèches, écart SW3 / SW4). `test/fakefs.py` : faux système de fichiers commun à ui8 et ui9. |
| ui10 | `test/ui10.py` | Sélecteur 6 positions (TX16S MK II, T16, T18) : profil sur cette radio, touches en flèches, une page par groupe de choix, position physique simulée (même position sans effet, LED de la position, repère jaune, « appliquer la position »), menu Footer refusé. |
| ui11 | `test/ui11.py` | Boutons liés (mêmes sorties, hors groupe) en SIMULATION, verrouillage (les trims ne tournent plus les pages, raccourcis gardés après un clic sur un interrupteur), formes des touches et option « Espace au centre », pointeurs (crayon en EDITION, main en SIMULATION). |
| ui12 | `test/ui12.py` | Un seul bouton « Ouvrir · Importer » (deux choix séparés), copie d'un bouton par appui long et glisser (même page, autre page en restant sur sa vignette, menu Footer en restant sur son onglet), refus tant qu'une valeur est invalide, Échap / Entrée, copie d'une case du tableau d'état sur l'écran ; sorties laissées vides, la cible du menu Footer prend le type de la source (temporaire ou non), source temporaire devenue bouton normal sur une page, option sans objet retirée, cadenas déplacé. |
| ui13 | `test/ui13.py` | Fenêtre de lecture / écriture (ouvrir, importer, sauvegarder, copie vers la radio) : avertissement « Ne débranchez pas la radio », fichier en cours et numéro, page bloquée (clics, raccourcis, fermeture de la page), résultat gardé jusqu'à OK / Entrée, échec dans la même fenêtre. Carte SD simulée lente. |
| ui14 | `test/ui14.py` | Fenêtre d'information d'un bouton (`POPUP=`, `POPUP_TIME`) : champ de l'inspecteur, écrite dans le fichier (virgule retirée), réglage général de durée, affichée par-dessus l'écran en SIMULATION puis disparue après 3 s ; numéros de version (nom de l'outil, réglages de l'outil). |
| ui15 | `test/ui15.py` | Téléphone (412 px, écran tactile) : une seule barre compacte avec toutes les actions à portée de doigt, bouton plein écran, barre et onglets affichés seulement quand la page est tout en haut (effacés dès quelques points de défilement, sans clignotement ni saut de la page), point orange sur Exporter. |
| ui16 | `test/ui16.py` | Confidentialité : sans aucun réseau (toute requête hors de la page est refusée et comptée), sur ordinateur et sur téléphone : aucune requête tentée, polices intégrées chargées, aucune erreur. |
| ui17 | `test/ui17.py` | Diffusion simulée : iPhone / iPad (Chrome avec les limites de Safari : pas d'accès aux dossiers, pas de plein écran, pas d'invite d'installation ; WebKit ne peut pas être téléchargé ici) : ouvrir, modifier, exporter = téléchargement ; page officielle en https (`dist/site/`) : manifeste, service worker, balises iPhone, réouverture réseau coupé et serveur arrêté. |
| ui18 | `test/ui18.py` | Page officielle et « Signaler un problème » : lien dans les réglages de l'outil, après la promesse de confidentialité ; fenêtre en français et en anglais (écrire en français ou en anglais, contenu des informations dit) ; informations copiées (versions, navigateur, journal) ; rien ne part sur le réseau avant « Ouvrir GitHub », qui ouvre la page des signalements. |
| ui19 | `test/ui19.py` | Téléphone : la liste des pages garde sa place (modification, page ouverte en copiant un bouton), défile toute seule près de ses bouts pendant un glisser (bouton ou page) et s'arrête au relâcher ; poignées aux deux bouts des groupes (bord de la rangée compris), visibles sur la bulle choisie, reliées par un pointillé ; poignée de droite tirée sur SW5 = SW6 seul ; aide « touchez ». |
| ui20 | `test/ui20.py` | Téléphone (0.7.7) : noms des interrupteurs au-dessus d'eux, touches et bulles sous les réglages généraux et le tableau d'état, aides « titre court + ? », « Nouveau fichier » dans le menu Ouvrir, Quitter (confirmation, brouillon gardé), réglages de l'outil (aides, tailles d'écran à la demande, recherche de mise à jour simulée), lettres de l'aperçu gardées, barre du haut en grands caractères. |
| ui21 | `test/ui21.py` | Téléphone et ordinateur (0.7.8) : démarrage avec la carte SD à réautoriser (accueil, « Tout reprendre », fichier et fond revenus), réglages ouverts aussitôt avec une carte lente, Quitter seulement sur ordinateur, doigt qui fait défiler la page depuis les touches, appui long qui copie toujours, touches et exemple de formes sans chevauchement (412 et 360 px, grands caractères, 1280 px). |
| ui22 | `test/ui22.py` | Ordinateur et téléphone (0.7.9) : onglets Global / Footer / État / Barre en haut de la colonne de droite (au-dessus des pages sur téléphone et fenêtre étroite), « Sauvegarder · Exporter » et « Exporter une copie sous… », point orange tant qu'il y a quelque chose à sauvegarder, Quitter sans question quand rien n'est à sauvegarder, barre du haut qui tient de 1024 à 1600 px (grands caractères compris), touches rondes et carrées qui gardent leur forme. |
| ui23 | `test/ui23.py` | 0.8.0 : bouton TEST et « MODE TEST » vert ; « MODE EDITION » qui clignote sur ordinateur (1400 px, échelle 1,25) et téléphone, aussi après un dessin fait à la limite d'une demi-seconde ; touches E / T ; point orange qui part quand on annule tout, revient avec Rétablir ; Footer et Armé immobiles entre EDITION et TEST ; une colonne de vignettes et colonne de droite plus large de 1100 à 2560 px. |
| ui24 | `test/ui24.py` | 0.8.2 : pastille E (rouge, clignotante) / T (verte) en haut à gauche, barre classique et barre tactile, PC et téléphone, reste de la barre jamais caché ; onglet Barre toujours là (explication et activation du mode tactile). 0.8.1 : mode tactile, « MODE EDITION » qui clignote dans la barre du haut virtuelle (ordinateur 2560 px et téléphone), rien en TEST ; Ctrl+Maj+I laissé au navigateur, Ctrl+I ouvre le menu ; erreurs de la page notées une fois chacune dans le journal. |
| modelread | `test/modelread.js` | 0.9.0 : lecture d'un modèle EdgeTX en clair. Format tiré des sources d'EdgeTX (`src/etxschema.js`, fabriqué par `tools/make_schemas.py` : 2.10.7, 2.11.9, 2.12.5, toutes les radios ; limites TX15) ; fichiers des essais relus puis réécrits à l'octet près, chaque clé contrôlée ; fichiers faux détectés ; somme de contrôle de `radio.yml` (CRC16 CCITT, valeur de référence 0x29B1) ; décodage de toutes les formes de sources, d'inters, d'inters logiques et de fonctions spéciales, numérotation de la radio ; le TinyWhoop de l'utilisateur (voies, chaînes, L, SF, GV). |
| modelsim | `test/modelsim.js` | 0.9.2 : moteur de simulation (`src/modelsim.js`, mixeur d'EdgeTX 2.12 porté ligne à ligne) contre le firmware lui-même : 96 scénarios enregistrés depuis EdgeTX 2.12.5 (TX15) compilé depuis ses sources (`tools/oracle/`, voir son README), sur le TinyWhoop et trois modèles d'essai (`test/fixtures/sim_*.yml`, toutes les fonctions) avec trois radios (modes 1, 2 et 4, fonctions globales) : 6720 états identiques (32 voies, 64 L, phase, 15 GV) ; armement du TinyWhoop pas à pas. |
| ui26 | `test/ui26.py` | 0.9.2 : Essai en direct de la vue Modèle, PC et téléphone : armement du TinyWhoop (L16, L8, L9, CH5 100,0 % · 2012 µs), manches, interrupteurs 3 / 2 positions, SF momentané maintenu, SW1–SW6, Tout au centre, Redémarrer, défilement au doigt sur les curseurs et les boutons (échoue avec `touch-action:none`), pas de NaN ni d'erreur. |
| ui25 | `test/ui25.py` | 0.9.0 : vue Modèle (lecture seule) sur ordinateur et téléphone, en français et en anglais : ouverture depuis l'accueil et la barre du haut, modèle et `radio.yml` choisis ensemble ou trouvés sur la carte, état du contrôle, chaîne de CH5, références cliquables, toutes les parties, raccourcis inactifs, Échap, langue changée, fichier illisible, version inconnue, retour à la configuration intacte, rien d'écrit ni de téléchargé. |
| render | `test/render.py` | Aperçu de l'écran image par image (217 images : TinyWhoop, 14 exemples, fichiers d'essai ; toutes les pages en EDITION et TEST, menu Footer), comparé aux empreintes de `test/render_golden.json` (faites avec l'éditeur 0.7.6 ; en 0.8.1, les 6 images de `touch_ok.txt` en EDITION montrent « MODE EDITION » dans la barre virtuelle). Changement voulu du dessin : `python3 test/render.py --update`. |
| app_pwa | `test/app_pwa.py` | Application locale : `server.py` ne sert que les fichiers de l'outil, Chrome propose l'installation, l'outil s'ouvre serveur arrêté. |
| app_clean | `test/app_clean.py` | Machine vierge simulée : zip extrait dans un dossier vide, seulement Python ; messages des lanceurs en anglais (français sur un système français), lanceurs sans Python 3 qui expliquent quoi faire, `.bat` en ASCII avec fins de ligne Windows et refus de démarrer depuis le zip, BOM de `server.ps1`, README anglais puis français. |

Les copies d'écran des essais sont écrites dans `shots/`. Limite : la phase 4 du chargement (inters et voies de la radio) ne peut pas être exécutée hors de la radio.

## Organisation

| Chemin | Contenu |
| --- | --- |
| `src/core.js` | Format du fichier : lecture, écriture fidèle (lignes d'origine conservées), contrôles, messages de l'éditeur. |
| `src/radio.js` | Portage JavaScript de `swlib.lua` et du dessin de `WIDGETS/SwPage/main.lua` (chargeur, mise en page, rendu de l'écran). |
| `src/etxdata.js` | Données générées : polices EdgeTX 2.12.5, tables d'encre et d'approche, pictogrammes, messages des 14 langues. |
| `src/pkg.js` | Données générées : le script EdgeTX Switcher (sans `annonc.lua` ni fichiers de modèle), compressé, pour l'installer sur une carte SD. |
| `src/model.js` | Le fichier du modèle EdgeTX (`/MODELS/*.yml`) : lecture, réglages demandés par le paramétrage (SW1–SW6, inters logiques de sortie et de verrouillage, fonctions spéciales, trims des pages), modifications ligne par ligne (le reste du fichier ne bouge pas), contrôle après modification. Ne modifie jamais un réglage fait à la main ; versions d'EdgeTX acceptées : `MODEL.SUPPORTED`. |
| `src/profiles.js` | Profils prêts à l'emploi (15) : pages de boutons par type d'appareil, bâties sur l'exemple de la langue ; groupes de choix -> une variable globale (une valeur par bouton), boutons seuls -> un inter logique ; numéros qui évitent ceux du modèle ; verrouillage selon la voie d'armement. Jamais d'armement ni de coupure moteur sur un bouton. |
| `src/sample.js` | Données générées : exemples FR et EN du widget (bouton « Nouveau »). |
| `src/app.js`, `src/i18n.js`, `src/style.css`, `src/shell.html`, `src/draw.js` | Interface, textes FR / EN, styles, squelette de page, icônes. |
| `build.py` | Assemble `dist/index.html`. |
| `reference/swpage/` | Widget de référence (EdgeTX Switcher 0.7.1) : `SCRIPTS/` et `WIDGETS/` du paquet de la carte SD. |
| `tools/data.py` | Régénère `src/etxdata.js` à partir de `reference/swpage/` et de `tools/fonts.json`. |
| `tools/make_samples.py` | Régénère `src/sample.js`. |
| `tools/make_pkg.py` | Régénère `src/pkg.js` à partir de `reference/swpage/` (appelé par `tools/sync_widget.sh`). |
| `tools/fonts.py`, `tools/fonts.json` | Extraction des polices depuis les sources d'EdgeTX, et son résultat. |
| `tools/checkink.py` | Diagnostic : tables d'encre et d'approche du widget comparées aux glyphes (résultat de référence pour 0.9.1 et 0.9.2 : 44 / 945 et 176 / 1134 écarts). |
| `tools/make_app.sh`, `tools/app_template/` | Fabrication de `EdgeTX-Switcher-Config-App.zip` et de `dist/site/` (la page à publier en https : `index.html`, manifeste, service worker, icônes) : lanceurs Windows (`.bat` + `server.ps1`), Mac, Linux (`server.py`), `manifest.webmanifest`, `sw.js`, icônes, `LISEZMOI.txt`. |
| `tools/make_icons.py` | Redessine les icônes de l'application. |
| `tools/sync_widget.sh` | Prend une nouvelle version du widget comme référence. |
| `tools/shots.py` | Copies d'écran de démonstration. |
| `tools/docshots.py` | Captures de l'éditeur pour les manuels : `python3 tools/docshots.py <dossier docs>` écrit `FR/img/editor_*.jpg` et `EN/img/editor_*.jpg` (accueil, simulation, édition, export, copie, historique, journal, profils, téléphone). `tools/doc_shots.py` est l'ancienne version (une langue à la fois). |
| `tools/install_figs.py` | Dessins des pages « Installer » du manuel (sans marque ni logo : téléphone Android, iPhone, navigateur d'ordinateur, avertissement Windows), étapes entourées et numérotées : `python3 tools/install_figs.py <dossier docs>` écrit `FR/img/install_*.jpg` et `EN/img/install_*.jpg`. |
| `test/` | Banc d'essai, `paths.js` / `paths.py` (chemins de l'atelier), `fixtures/` (fichiers d'essai, fausse carte SD). |

## Tâches courantes

- **Modifier l'éditeur** : changer `src/`, puis `sh run_tests.sh`. Les livrables sont `dist/index.html` (Android, page en ligne) et `dist/EdgeTX-Switcher-Config-App.zip` (PC, Mac, Linux).
- **Mettre à jour l'application installée** : remplacer `index.html` dans le dossier de l'application de l'utilisateur (« EdgeTX Switcher Config », ou « EdgeTX Switcher » pour une installation plus ancienne : le port 8765 reste le même, réglages et historique sont conservés), lancer une fois le lanceur, puis ouvrir l'application.
- **Nouvelle version du widget** : `sh ../widget/make_package.sh X.Y.Z /tmp/pk` puis `sh tools/sync_widget.sh /tmp/pk/EdgeTX-Switcher_vX.Y.Z.zip`, puis reporter à la main les changements de `swlib.lua` / `main.lua` dans `src/radio.js` (et dans `src/core.js` pour les contrôles et le format), mettre à jour `FORMAT` dans `src/core.js` et l'en-tête de `src/radio.js`, ajouter les essais, puis `sh run_tests.sh`. `test/widget_lua.py` signale tout écart de verdict entre le widget et l'éditeur.
- **Polices** : seulement si EdgeTX change ses polices. `sh ../widget/tools/get_edgetx.sh`, puis `python3 tools/fonts.py` et `python3 tools/data.py` (`ETX_SRC=<dossier>` pour d'autres sources).
- **Variable d'environnement** : `SWPAGE_REF=<dossier>` fait utiliser une autre copie du widget (dossier contenant `SCRIPTS/` et `WIDGETS/`) à tous les outils et essais. `CHROME=<chemin>` choisit le navigateur des essais.

## Règles de l'éditeur

- **Données sur l'appareil** : base IndexedDB `edgetx-switcher-config` (historique, dossiers mémorisés), cache hors ligne `edgetx-switcher-config`, réglages exportés `app: edgetx-switcher-config`. Au premier lancement, le contenu de l'ancienne base (`edgetx-menu-editor`, nom interne des premières versions) est recopié une fois ; l'ancienne base n'est pas supprimée, et un ancien fichier de réglages s'importe toujours.

- **Cohérence avec le widget** : toute modification du format, des contrôles, des messages ou de la mise en page se fait dans `swlib.lua` / le widget et dans l'éditeur. Les messages viennent des fichiers `LANG/*/messages.txt` du widget, jamais recopiés à la main.
- **Fichier de l'utilisateur** : un fichier non modifié est réécrit octet pour octet ; une modification ne touche que sa ligne ; une section inconnue reste à sa place. Avant chaque écriture, le texte produit est relu et comparé ; sinon rien n'est écrit.
- **Démarrage** : toujours en mode SIMULATION. Seuls « Nouveau » et un clic sur une erreur à corriger passent en édition.
- **Textes** : en français et en anglais dans `src/i18n.js`, ton factuel et neutre, pour tout public (aucune référence à une installation personnelle). Une clé de texte ne doit pas en écraser une autre (vérifier qu'elle n'existe pas déjà).
- **Versions** : numéro de l'éditeur dans `VERSION` (v0.7.3) et dans la fiche du projet ; numérotation : le dernier chiffre pour une évolution moyenne, celui du milieu pour une très grosse évolution ou quand le dernier est à 9 ; nom de l'outil livré : toujours `index.html`.

## Essais d'interface et visite guidée

La visite guidée s'ouvre une seule fois, au premier affichage de l'éditeur. Les essais et les outils de copies d'écran qui ne la testent pas la sautent avec `NO_TOUR` (`test/paths.py`) : `await ctx.add_init_script(NO_TOUR)` juste après chaque `new_context`. Tout nouvel essai d'interface doit faire de même.

## Mode tactile (widget 0.9.3)

`[GENERAL] TOUCH / TRIMS` et la section `[TOPBAR]` (lignes `ZONE = type, largeur, ...`) sont lus par `src/core.js` (modèle, réécriture, contrôles, `newZone`, `ZTYPES`) et par `src/radio.js` (portage de `swlib.lua` : `parseZone`, `appGeom`, `topbarUnits`, double vérification de la mise en page comme le moteur, et `renderApp` qui dessine la vue « App mode » : barre du haut, trims, contenu décalé). Les verdicts de `swlib.lua` et du portage sont comparés sur `test/fixtures/touch_*.txt` (suite widget_lua).
