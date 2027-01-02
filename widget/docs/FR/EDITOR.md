# EdgeTX Switcher Config — Manuel de l'éditeur

Version 0.26.3

**Réglez EdgeTX Switcher en voyant l'écran de votre radio.** EdgeTX Switcher Config travaille sur un projet : une copie des fichiers de votre radio, gardée sur votre appareil. Vous modifiez le paramétrage, le modèle EdgeTX et les réglages de la radio d'un clic ; il sauvegarde tout ensemble, puis l'écrit dans la radio. Il peut aussi installer le script et compléter le modèle EdgeTX. Il fonctionne sur ordinateur et sur téléphone, sans connexion Internet.

**Vos fichiers et vos réglages ne quittent jamais votre appareil. Rien n'est envoyé sur Internet.** L'éditeur fonctionne entièrement sans connexion, même en mode avion. Avant d'écrire, il lit seulement le numéro de sa dernière version, pour se mettre à jour au besoin. La page Annonces télécharge aussi son moteur vocal, une seule fois et à votre demande ; vos annonces ne sont pas envoyées.

**Sommaire**

1. [En bref](#en-bref)
2. [Installer l'éditeur](#installer-léditeur)
3. [Premiers pas](#premiers-pas)
4. [Le mode TEST](#le-mode-test)
5. [Le mode EDITION](#le-mode-edition)
6. [Les annonces](#les-annonces)
7. [Le mode tactile et la barre du haut](#le-mode-tactile-et-la-barre-du-haut)
8. [Radios à sélecteur 6 positions](#radios-à-sélecteur-6-positions)
9. [Vérifier](#vérifier)
10. [Le projet](#le-projet)
11. [Le menu Projet](#le-menu-projet)
12. [Sauvegarder ou exporter](#sauvegarder-ou-exporter)
13. [Le modèle EdgeTX](#le-modèle-edgetx)
14. [Relier un bouton à un besoin](#relier-un-bouton-à-un-besoin)
15. [Relier les boutons aux voies](#relier-les-boutons-aux-voies)
16. [Le contrôle au sol](#le-contrôle-au-sol)
17. [Lire tout un modèle EdgeTX](#lire-tout-un-modèle-edgetx)
18. [Les profils prêts à l'emploi](#les-profils-prêts-à-lemploi)
19. [Les historiques](#les-historiques)
20. [Le journal](#le-journal)
21. [Quitter](#quitter)
22. [Les réglages de l'outil](#les-réglages-de-loutil)
23. [Raccourcis clavier](#raccourcis-clavier)
24. [Mettre à jour, désinstaller](#mettre-à-jour-désinstaller)
25. [Questions fréquentes](#questions-fréquentes)
26. [Signaler un problème](#signaler-un-problème)
27. [Historique des versions](#historique-des-versions)

## En bref

| | |
| --- | --- |
| 👀 **Vous voyez le résultat** | L'aperçu reproduit l'écran de la radio au pixel près, avec les mêmes polices et la même mise en page. |
| 🎮 **Vous l'essayez avant de voler** | En mode TEST, les boutons, les pages, le menu Footer, le verrouillage et le mode tactile réagissent comme sur la radio, annonces vocales comprises. |
| ✅ **Vous enregistrez sans erreur** | Le fichier est contrôlé exactement comme sur la radio, avec les mêmes messages. Le modèle EdgeTX est contrôlé aussi. |
| 💾 **Tout va ensemble** | L'éditeur travaille sur un projet, une copie des fichiers de la radio : EdgeTX Switcher, son paramétrage, le modèle EdgeTX, les réglages de la radio et les fichiers utilisés sont lus, sauvegardés et copiés ensemble, jamais à moitié. |
| 🧩 **L'installation est faite pour vous** | Boutons SW1 à SW6, inters logiques, fonctions spéciales, écran des boutons et barre du haut sont réglés par l'éditeur, sans toucher à ce que vous avez réglé à la main. |
| 🔌 **Un bouton, un besoin** | Vous reliez un interrupteur à « Armer », « Mode de vol » ou « Volets » par un câble ; l'éditeur écrit les interrupteurs logiques et les voies. |
| 🔗 **Les boutons sont reliés aux voies** | L'éditeur dit ce que chaque bouton envoie, écrit les mixages à votre place et donne les plages à saisir dans le contrôleur de vol. |
| 🛬 **Vous contrôlez au sol avec une fiche** | Tout ce que fait le modèle, ligne par ligne, avec les valeurs attendues et des cases à cocher. |
| 🕒 **Vous ne perdez rien** | Chaque ouverture et chaque enregistrement gardent une version datée ; un journal garde chaque message. |
| 📝 **Votre fichier reste le vôtre** | Seules les lignes modifiées changent ; vos commentaires sont conservés. |

L'éditeur est facultatif : le fichier de paramétrage reste un simple texte, modifiable avec n'importe quel éditeur de texte. Tout fonctionne en local, sur votre appareil.

## Installer l'éditeur

> 🔒 **Vos fichiers et vos réglages ne quittent jamais votre appareil. Rien n'est envoyé sur Internet.**
> L'éditeur s'installe une fois, puis il fonctionne sans connexion, même en mode avion.

Quand le navigateur le propose, la page d'accueil montre aussi le bouton **Installer l’application**.

Deux façons de l'installer, au choix :

| | |
| --- | --- |
| 🌐 **Par la page de l'éditeur** (le plus simple) | Une adresse Internet sert **une seule fois**, pour récupérer l'éditeur, comme un téléchargement. Ensuite, il s'ouvre depuis son icône, sans Internet. Vos fichiers ne passent jamais par Internet. |
| 📦 **Par le fichier zip** (100 % hors ligne) | Pour ne jamais passer par une adresse Internet : vous téléchargez `EdgeTX-Switcher-Config-App.zip` une fois, et tout se passe ensuite sur votre ordinateur. |

**Adresse de l'éditeur :** [https://edgetx-switcher.github.io/](https://edgetx-switcher.github.io/)  
**Essayer tout de suite, sans rien installer :** [https://edgetx-switcher.github.io/#demo](https://edgetx-switcher.github.io/#demo) ouvre l'exemple en TEST.  
100 % hors ligne : `EdgeTX-Switcher-Config-App.zip` sur la [page de téléchargement](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest).

**Quel appareil avez-vous ?** Suivez la partie qui le concerne, juste en dessous.

| Appareil | Partie à suivre |
| --- | --- |
| 🤖 Téléphone ou tablette **Android** | « Téléphone ou tablette Android » |
| 📱 **iPhone** ou **iPad** | « iPhone ou iPad » |
| 🪟 Ordinateur **Windows**, 🍎 **Mac** ou 🐧 **Linux** | « Ordinateur : par la page de l'éditeur » ou « Ordinateur : 100 % hors ligne » |

Navigateur conseillé : **Google Chrome** ou **Microsoft Edge**. Ce sont les seuls qui écrivent directement sur la carte SD de la radio. Les autres fonctionnent aussi, mais ils ne donnent pas accès aux dossiers (voir [Sans accès aux dossiers](#sans-accès-aux-dossiers)).

Les noms des menus peuvent changer un peu selon la version du navigateur.

> ⚠️ **Vous avez ouvert la page depuis Facebook, Messenger ou une autre application ?** L'éditeur ne peut pas s'installer de là. Touchez **⋮**, puis **Ouvrir dans un navigateur externe**, ou copiez l'adresse dans Chrome (Safari sur iPhone).

### Téléphone ou tablette Android

1. Ouvrez **Chrome** et tapez l'adresse de l'éditeur.
   ➜ L'éditeur s'affiche.
2. Touchez le menu **⋮** (trois points, en haut à droite).
3. Touchez **Installer l'application** (ou **Ajouter à l'écran d'accueil**), puis **Installer**.
   ➜ L'icône **Switcher Config** apparaît sur l'écran d'accueil.

![Installer l'éditeur sur Android](img/install_android.jpg)

C'est fini. Ouvrez désormais l'éditeur en touchant son icône : il s'ouvre en plein écran et fonctionne sans Internet.

Sur téléphone, les sauvegardes complètes et les fiches arrivent dans le dossier **Téléchargements**.

**Sans adresse Internet :** copiez `index.html` sur le téléphone, par exemple dans Téléchargements, puis ouvrez-le avec Chrome depuis le gestionnaire de fichiers.

**Plus de place pour l'écran de la radio :**
- le bouton **⛶ Plein écran**, dans la barre du haut, cache la barre d'adresse du navigateur et celle du téléphone ; le même bouton (ou le geste Retour) en sort ;
- les onglets **Global · Footer · État · Barre** ne s'affichent que lorsque la page est tout en haut : ils s'effacent dès que vous la faites défiler de quelques points vers le bas, et reviennent quand vous remontez jusqu'en haut ; la barre du haut reste toujours visible ;
- la barre ne garde que les boutons d'action, qui se partagent sa largeur, même en grands caractères : le modèle, son dossier et son état (sauvegardé ou non) sont sur une ligne juste sous la barre, la langue, la documentation, le journal et les réglages de l'outil sont derrière l'engrenage ⚙️ ; un point orange sur **Sauvegarder · Exporter** signale des modifications non sauvegardées ;
- les longues aides se résument à quelques mots suivis d'un **?** : touchez-le pour lire l'aide complète.

**Accès au projet sur Android.** Chrome sur Android redemande l'accès au dossier du projet à chaque ouverture de l'éditeur : c'est une règle de sécurité du navigateur, que l'éditeur ne peut pas lever. Sur la page d'accueil, une seule touche sur **Reprendre** autorise donc le dossier, puis rouvre votre travail : le modèle, son fond d'écran et les modifications pas encore sauvegardées.

Un doigt posé sur les touches SW1 à SW6 fait défiler la page, comme ailleurs. Un appui long sur une touche sert toujours à la copier.

![L'éditeur sur un téléphone](img/editor_phone.jpg)

### iPhone ou iPad

1. Ouvrez **Safari** et tapez l'adresse de l'éditeur.
   ➜ L'éditeur s'affiche.
2. Touchez le bouton **Partager** (un carré avec une flèche vers le haut).
3. Touchez **Sur l'écran d'accueil**, puis **Ajouter**.
   ➜ L'icône **Switcher Config** apparaît sur l'écran d'accueil.

![Installer l'éditeur sur iPhone ou iPad](img/install_iphone.jpg)

C'est fini. Ouvrez désormais l'éditeur en touchant son icône.

Sur iPhone et iPad, le navigateur ne donne pas accès aux dossiers : l'éditeur garde vos projets dans l'application. Pour écrire un projet dans la radio, faites une **Sauvegarde complète (.tar.gz)**, puis copiez son contenu sur la carte SD avec un ordinateur (voir [Sans accès aux dossiers](#sans-accès-aux-dossiers)).

Sur iPhone et iPad, seule la page de l'éditeur est possible : ces appareils n'ouvrent pas l'éditeur depuis un fichier. Cette façon de faire n'a pas encore été essayée sur un vrai iPhone ou iPad ; si quelque chose ne fonctionne pas, signalez-le.

### Ordinateur : par la page de l'éditeur

1. Ouvrez **Chrome** ou **Edge** et tapez l'adresse de l'éditeur.
   ➜ L'éditeur s'affiche.
2. Cliquez sur **Installer l'application**, en haut de l'éditeur, ou sur la petite icône d'installation à droite de la barre d'adresse.
3. Confirmez avec **Installer**.
   ➜ L'éditeur s'ouvre dans sa propre fenêtre, et son icône apparaît dans le menu Démarrer, le Dock ou sur le bureau.

![Installer l'éditeur sur un ordinateur](img/install_desktop.jpg)

C'est fini. Ouvrez désormais l'éditeur depuis son icône, avec ou sans Internet. Il se souvient de vos réglages, de votre dossier de carte SD et de vos destinations.

Sur Mac, Safari permet aussi l'installation (menu **Fichier** > **Ajouter au Dock**), mais seuls Chrome et Edge écrivent directement sur la carte SD.

### Ordinateur : 100 % hors ligne

1. **Extrayez** `EdgeTX-Switcher-Config-App.zip` :
   - **Windows** : clic droit sur le fichier zip > **Extraire tout…**, puis ouvrez le nouveau dossier ;
   - **Mac** : double-cliquez sur le fichier zip : un dossier apparaît à côté.
2. **Lancez l'éditeur :**
   - **Windows** : double-cliquez sur **Start EdgeTX Switcher Config (Windows).bat**.
     Si Windows affiche « Windows a protégé votre ordinateur », cliquez sur **Informations complémentaires**, puis sur **Exécuter quand même**. Ce message apparaît parce que le fichier est gratuit et n'est pas signé par une société ; il ne fait que lancer l'éditeur sur cet ordinateur.
   - **Mac** : faites un clic droit sur **Start EdgeTX Switcher Config (Mac).command**, puis **Ouvrir** (la première fois seulement). Si le Mac refuse quand même, ouvrez **Réglages Système** > **Confidentialité et sécurité**, puis cliquez sur **Ouvrir quand même**. Python 3 est nécessaire : s'il manque, la fenêtre l'indique ; utilisez alors la page de l'éditeur.
   - **Linux** : lancez `start-linux.sh` (Python 3 nécessaire).
   ➜ Une petite fenêtre noire s'ouvre : laissez-la ouverte. L'éditeur s'ouvre ensuite dans Chrome ou Edge.
3. Cliquez sur **Installer l'application**, en haut de l'éditeur, puis sur **Installer**.
   ➜ L'éditeur s'ouvre dans sa propre fenêtre, et son icône apparaît dans le menu Démarrer, le Dock ou sur le bureau.

![L'avertissement de Windows au premier lancement](img/install_smartscreen.jpg)

C'est fini. Ouvrez désormais l'éditeur depuis son icône : il n'a plus besoin de la fenêtre noire. Le petit serveur du lanceur n'est joignable que depuis cet ordinateur.

### Vérifier que rien ne passe par Internet

Après l'installation, coupez le Wi-Fi (ou passez en mode avion), puis ouvrez l'éditeur depuis son icône : il fonctionne normalement. L'éditeur n'utilise aucun service en ligne : pas de statistiques, pas de publicité, pas de compte. Sa seule lecture sur Internet est le numéro de sa dernière version, avant chaque écriture, pour rester à jour. Le site qui héberge la page de l'éditeur voit seulement qu'elle a été ouverte, comme n'importe quelle page ; il ne voit jamais vos fichiers. La page Annonces télécharge aussi son moteur vocal, une seule fois et à votre demande ; vos annonces ne sont pas envoyées.

### Sans rien installer

Sur un ordinateur, un double-clic sur `index.html` ouvre l'éditeur dans le navigateur. C'est pratique pour un essai. Dans ce cas, le navigateur redemande l'accès au dossier du projet à chaque ouverture.

### Si l'installation ne marche pas

- **Je ne vois pas « Installer l'application ».** Utilisez Chrome ou Edge (Safari sur iPhone et iPad). Sur Android, cherchez dans le menu **⋮**. L'éditeur est peut-être déjà installé : cherchez son icône.
- **Le fichier .bat indique qu'il faut extraire le zip.** Le zip n'a pas été extrait : clic droit sur le fichier zip > **Extraire tout…**, puis lancez le fichier .bat depuis le nouveau dossier.
- **J'ai fermé la fenêtre noire.** L'application installée fonctionne sans elle. Avant l'installation, relancez simplement le lanceur.
- **Le lanceur indique que le port est déjà pris.** Un autre logiciel utilise le port 8765. Fermez-le, puis relancez le lanceur.

## Premiers pas

**Un projet est une copie de travail des fichiers de votre radio, gardée sur votre appareil.** Il réunit trois choses qui vont toujours ensemble : la structure de la carte SD, le modèle EdgeTX et le paramétrage EdgeTX Switcher. Vous travaillez sur le projet, puis vous l'écrivez dans la radio. L'éditeur ne travaille jamais directement dans la radio.

À la première ouverture, touchez **Nouveau projet** :

| Étape | |
| --- | --- |
| **1. Structure de départ** | La radio branchée en USB, un dossier de l'appareil (la structure de Companion, une copie de la carte SD) ou une sauvegarde complète. L'éditeur vérifie qu'il s'agit bien de la structure d'une radio. Rien n'y est modifié. |
| **2. Modèle et paramétrage** | Le modèle EdgeTX : celui choisi sur la radio est proposé ; **Nouveau modèle…** en crée un. Son paramétrage : gardez celui de la structure, remplacez-le par un profil (quad, tinywhoop, avion, planeur, hélicoptère, voiture…) ou par un paramétrage vide. |
| **3. Dossier du projet** | Un dossier vide de cet appareil : vous pouvez en créer un dans la fenêtre de choix. Un dossier déjà occupé, ou la racine d'un disque ou d'une carte, est refusé. |

Les étapes se font l'une après l'autre ; **Modifier** revient sur une étape déjà faite. **Créer le projet** copie ensuite les fichiers, les relit et les compare. Les journaux, les captures d'écran, les firmwares et les voix des autres langues sont laissés de côté.

Vous avez déjà la structure d'une radio dans un dossier de cet appareil, par exemple celle de Companion ? **Ouvrir un projet** l'ouvre telle quelle.

![L'accueil de l'éditeur](img/editor_home.jpg)

![Nouveau projet](img/editor_steps.jpg)

**Les fois suivantes.** Un grand bouton **Reprendre** montre le modèle et la date : il rouvre tout, y compris les modifications pas encore sauvegardées. Dessous, **Dossier du projet** montre où est le projet, et **Changer** en ouvre un autre.

**Le chemin du dossier.** Un navigateur ne donne à l'éditeur que le nom d'un dossier, jamais son chemin. Sur un ordinateur, touchez le crayon à côté du dossier et collez une fois son chemin complet : l'éditeur vérifie qu'il mène bien à ce dossier, le garde sur cet appareil et le montre partout. Un symbole distingue la racine d'une carte ou d'un disque d'un simple dossier.

![Reprendre](img/editor_resume.jpg)

**Sur quoi vous travaillez.** Le modèle, le projet et la mention « sauvegardé » ou « non sauvegardé » restent toujours visibles, sur la page Boutons comme sur la page Modèle : à côté du nom dans la barre du haut, ou sur une ligne juste en dessous sur un téléphone et dans une fenêtre étroite. Touchez cette ligne pour ouvrir le menu **Projet**.

Plus tard, tout se trouve dans les deux menus de la barre du haut, **Projet** et **Sauvegarder · Exporter**, les mêmes sur la page Boutons et sur la page Modèle. Une sauvegarde complète déposée sur la page devient le point de départ d'un nouveau projet ; un fichier seul ne s'ouvre pas, car il va avec son modèle et sa structure. Au premier lancement, une courte visite guidée présente l'écran ; elle peut être revue depuis les réglages de l'outil.

Pour atteindre la carte SD, branchez la radio en USB et choisissez le mode **Stockage USB** sur la radio : la carte apparaît comme une clé USB.

**Un projet n'est jamais à la racine d'une carte ou d'un disque.** C'est un dossier de votre appareil. Si vous choisissez la radio elle-même, l'éditeur propose d'en faire un nouveau projet. Il vérifie aussi que le dossier choisi est bien la structure d'une radio (fichier `edgetx.sdcard.version`, dossiers `MODELS`, `SCRIPTS`…) ; sinon, il le refuse et le dit. Voir [Le projet](#le-projet).

**L'écran de travail** se lit de gauche à droite :

- à gauche, les **pages** en miniature ;
- au centre, les **touches** de la radio et l'**écran** de la radio ;
- à droite, les onglets **Global**, **Footer**, **État** (et **Barre** en mode tactile), puis les **réglages** de l'élément choisi.

Sur un téléphone ou dans une fenêtre étroite, ces onglets (**Global**, **Footer**, **État**, **Barre**) sont au-dessus des pages.

La **radio** est reconnue toute seule quand vous ouvrez un projet. Pour en choisir une autre, cliquez sur son nom, sous le nom du fichier (ou ⚙️ > 🔧 > **Radio et tailles d'écran**) : chaque radio a sa ligne, même quand deux radios ont le même écran. L'aperçu prend la taille de son écran, et les touches prennent la forme de ses boutons quand elle est connue ([détails](#les-réglages-de-loutil)).

Chaque réglage a une aide d'une phrase derrière un petit **?**, avec un lien vers la partie du manuel. Les **grands caractères** et l'affichage permanent des aides se règlent dans les réglages de l'outil.

## Le mode TEST

Le fichier s'ouvre en mode **TEST** (en vert). Sur l'aperçu, une pastille verte **T** en haut à gauche de la barre du haut, à la place du logo EdgeTX de la radio, rappelle le mode ; en EDITION, c'est un **E** rouge qui clignote. Le reste de la barre reste visible. L'écran réagit comme celui de la radio : essayez votre paramétrage avant de le copier.

![Le mode TEST](img/editor_simulation.jpg)

| Pour… | Faites… |
| --- | --- |
| Appuyer sur un bouton | Cliquez sur sa touche ou sur sa case, ou tapez 1 à 6 au clavier. |
| Changer de page | Cliquez sur les flèches sous l'écran, ou utilisez ← et → au clavier. |
| Afficher le menu Footer | Activez l'interrupteur **Footer** (le nom de chaque interrupteur est écrit juste au-dessus). |
| Entendre les annonces | Activez l'interrupteur **Audio**. Les annonces sont celles des boutons et des pages ; les noms du tableau d'état sont des textes, sur la radio comme ici, et ne sont pas dits. Celles des fonctions Play track et des [scripts Lua du modèle](#les-scripts-lua-du-modèle) s'entendent toujours : sur la radio non plus, l'interrupteur `MUTE` ne les coupe pas. |
| Entendre et voir les bips | Regardez le haut-parleur **Bips**, à droite d'**Armé** : il s'allume à chaque bip de la radio (voir [ci-dessous](#les-bips)). |
| Commander le test avec la vraie radio | Branchez-la en USB, en mode Joystick (voir [ci-dessous](#la-vraie-radio)). |
| Essayer le verrouillage en vol | Activez l'interrupteur **Armé**. Si le cadenas est fermé, VERROUILLE s'affiche et les boutons sont bloqués ; si seuls des trims tournent les pages, les flèches ne les tournent plus. |
| Faire varier le tableau d'état | Faites glisser les plages des voies sous l'écran (ou ← et → quand une plage est choisie). |
| Bouger un manche | Faites glisser son dessin sous l'écran, quand la radio a des LEDs autour des manches (voir [ci-dessous](#les-manches-et-leurs-leds)), ou utilisez la partie **TEST** de la page **Modèle**. |
| Simuler la réponse du drone | Sous **Télémétrie simulée** (quand la [confirmation par la télémétrie](#la-confirmation-par-la-télémétrie) est activée), touchez une voie pour que le drone ne la confirme plus. |
| Repartir de l'état de départ | Cliquez sur **Remettre à zéro**. |

Sous chaque touche s'affiche le texte de sa case, comme sur la radio.

**Une seule radio est testée.** Quand l'ensemble a un modèle EdgeTX, ce mode et la partie **TEST** de la page **Modèle** montrent la même radio : armement, voies, menu Footer, son, page en cours, boutons enfoncés et trims sont les mêmes des deux côtés. Les voies sont calculées à partir du modèle, tel qu'il sera après la sauvegarde.

- **Armé** et les plages des voies déplacent les commandes du modèle : pour armer un modèle dont l'armement demande SE en bas, SF appuyé et les gaz à zéro, l'éditeur fait ces gestes, et la page Modèle montre SE en bas.
- Quand une voie est commandée par un bouton d'EdgeTX Switcher, sa plage appuie sur ce bouton.
- Quand aucune commande ne peut donner la valeur demandée, la voie est **imposée** : c'est écrit sous la plage et sur la page Modèle, jusqu'à ce que le modèle la change ou jusqu'à **Remettre à zéro**.

Sans modèle EdgeTX, l'interrupteur **Armé** et les plages agissent seuls sur l'écran.

Cliquez sur **EDITION** pour modifier le paramétrage.

### Les manches et leurs LEDs

Certaines radios ont un anneau de LEDs autour de chaque manche. EdgeTX les allume avec des scripts Lua rangés dans `/SCRIPTS/RGBLED/`, lancés par les fonctions spéciales **LEDs RGB** du modèle ou de la radio : couleur fixe, arc-en-ciel, point qui tourne, lumière qui suit le manche…

![TEST : les manches et leurs LEDs, de chaque côté de Remettre à zéro](img/editor_leds.jpg)

- **Page Boutons** : quand la radio a ces LEDs et que le modèle les utilise, un manche est dessiné de chaque côté de **Remettre à zéro**.
- **Page Modèle**, partie **TEST** : les deux manches sont toujours dessinés, avec leurs trims ; l'anneau s'allume si la radio en a un.
- **Les vrais scripts sont exécutés**, ceux du projet, 20 fois par seconde comme sur la radio. Quand un bouton déclenche une autre fonction spéciale, la lumière change aussitôt. Quand le projet n'a pas ce dossier, l'éditeur utilise les scripts fournis par EdgeTX.
- **Bouger un manche** : faites glisser son dessin ; au bord de l'anneau, il est en butée. Double-clic ou double appui : retour au centre. Les curseurs de la page Modèle et les voies suivent.
- Un script absent de la carte SD, ou qui s'arrête sur une erreur, est nommé sous les manches.

Radios dont EdgeTX donne la place des LEDs : RadioMaster TX15, TX15 MAX, GX15, GX10, TX16S MK3, FlySky ST16. Sur les Jumper T15 Pro, T18-H7 et T22, EdgeTX ne commande qu'une couleur pour l'ensemble : l'anneau est uni. Les anneaux sont parfois en option : l'éditeur montre ce que le modèle demande, pas ce qui est monté sur votre radio. Les couleurs ont été comparées à celles du firmware EdgeTX 2.12.5 compilé depuis ses sources, sur plus de 6000 cycles, avec les 21 scripts d'EdgeTX.

### Les bips

Le haut-parleur **Bips**, à droite de l'interrupteur **Armé** sur les pages Boutons et Modèle, est gris au repos. Il s'allume une fois par bip : deux éclats rapides pour un double bip, trois pour un triple. Le bip s'entend en même temps, avec la hauteur et la durée de la radio.

| Ce qui bipe | Précisions |
| --- | --- |
| **Avertissement de mixage** (Warning 1, 2 ou 3 d'une ligne de mixage) | 1, 2 ou 3 bips toutes les 4 secondes tant que la ligne agit |
| Fonctions **Play sound** | Les 16 sons d'EdgeTX, avec leur répétition |
| **Trims** | À chaque pas, au centre et en butée ; un trim désactivé ne bipe pas |
| **Manches et potentiomètres au centre** | S'ils sont choisis dans **Center beep**, dans les réglages du modèle sur la radio |
| **Minuteurs** | Compte à rebours et fin ; les minuteurs tournent en TEST, et une zone **Minuteur** de la barre du haut montre leur valeur |

- **Pourquoi ce bip ?** Survolez le haut-parleur, ou touchez-le : le dernier bip est expliqué, par exemple « avertissement de mixage, CH8 BUZZER (1 bip) ».
- Quand le projet a un fichier vocal pour un événement (`SYSTEM/midtrim.wav`, `mixwarn1.wav`, `timovr1.wav`…), la radio le joue à la place du bip : l'éditeur aussi.
- **Haut-parleur barré** : le réglage **Bips** de la radio est sur « aucun » ou sur « alertes seulement » (partie **Réglages radio**).
- Le son se coupe dans les réglages de l'outil ; le haut-parleur continue de s'allumer.
- Ne sont pas simulés : les alertes de la radio (batterie, perte de télémétrie, contrôles à l'allumage), le bip des touches et de l'écran, et les vibrations.

Les bips et les minuteurs ont été comparés au firmware EdgeTX 2.12.5 compilé depuis ses sources : plus de 340 000 bips identiques, au même instant.

### La vraie radio

> ⚠️ **Expérimental** : ce mode est récent. Il a été essayé avec une RadioMaster TX15 MAX.

Branchée en USB, votre radio peut commander le test : vous bougez ses manches et ses interrupteurs, et les pages Boutons et Modèle suivent. Il n'y a rien à installer.

1. Ouvrez votre modèle dans l'éditeur et choisissez **TEST**.
2. Branchez la radio allumée en USB. Sur la radio, choisissez **Joystick USB (HID)**. Une radio n'a qu'un mode par branchement : après le mode Stockage, débranchez-la puis rebranchez-la.
3. Sur la radio, choisissez le même modèle, puis bougez un manche. L'interrupteur **Radio**, à droite de **Bips**, s'allume tout seul et une ligne verte nomme la radio.

> ⚠️ **La radio continue d'émettre.** Gardez le drone ou l'avion éteint, ou retirez ses hélices.

![TEST : la vraie radio commande, un bouton que la radio ne signale pas a son numéro en pointillés](img/editor_usb.jpg)

Dans ce mode, une radio EdgeTX n'envoie que ses voies. À partir du modèle, l'éditeur retrouve les commandes qui les produisent :

| La radio envoie | L'éditeur retrouve |
| --- | --- |
| **CH1 à CH8** : leur valeur, de −100 à +100 % | La position des manches et des potentiomètres, les interrupteurs et les boutons qui donnent cette valeur |
| **CH9 à CH32** : seulement « au-dessus de zéro » ou non | L'interrupteur ou le bouton qui fait passer la voie d'un côté à l'autre |
| Rien d'autre : ni la page affichée, ni l'appui sur SW1 à SW6, ni les trims | Un bouton ou un interrupteur est retrouvé par la voie qu'il change ; s'il n'en change aucune, il se clique dans l'éditeur |

- **Numéro en pointillés** sous une touche : la radio ne signale pas ce bouton, parce qu'aucune valeur reçue ne change quand on l'appuie. Cliquez-le dans l'éditeur.
- **Ce que la radio dit de chaque commande** : écrit sous les potentiomètres et les interrupteurs de la page **Modèle**, et résumé derrière **Détails**. Exemples : « signalé seulement au passage de −90 % (CH12) » pour un potentiomètre qui ne sert que de seuil, dont la radio n'envoie pas la position ; « signalé seulement avec SF » pour une combinaison ; « non signalé par la radio » pour une commande dont aucune voie ne dépend.
- **Menu Footer** : il s'ouvre aussi dans l'éditeur si son interrupteur change une voie à lui seul. Sinon, utilisez l'interrupteur **Footer** de l'éditeur. Ses boutons ◀ ▶ ne changent aucune voie : la radio ne les signale pas.
- **Dernier geste reçu** : la ligne verte dit ce que l'éditeur vient de retrouver, par exemple « SE↓ + SF (CH5) ». Quand plusieurs commandes donnent la même valeur, il choisit le geste le plus simple.
- **Pas encore reçues** : sur certains appareils, une voie n'arrive qu'une fois qu'elle a bougé. Bougez chaque manche et chaque interrupteur une fois.
- **Valeur imposée** : aucune commande du modèle ne donne la valeur reçue. Vérifiez que la radio est bien sur le même modèle, avec les mêmes réglages.
- **Sons** : la radio joue ses annonces et ses bips, et l'éditeur joue les siens. Au branchement, il ne joue rien pour les commandes déjà déplacées sur la radio. Pour le faire taire, éteignez **Jouer aussi les annonces et les bips dans l'éditeur** dans **Détails** ; le haut-parleur **Bips** continue de s'allumer.
- **Pages** : un trim ou une touche qui tourne les pages sur la radio ne tourne pas celles de l'éditeur, parce que la radio ne l'envoie pas. Tournez-les dans l'éditeur, avec les flèches ou les trims de la page Modèle. Quand l'éditeur reconnaît un bouton appuyé sur la radio, il affiche la page de ce bouton.
- **Reprendre la main** : éteignez l'interrupteur **Radio**. Tant qu'il est allumé, une commande que la radio tient ne peut pas être bougée dans l'éditeur.

Il faut Chrome ou Edge sur ordinateur, ou Chrome 156 (ou plus récent) sur Android. Sur iPhone et iPad, un navigateur ne reçoit pas la radio. Le joystick USB du modèle doit être en mode **Classique**, le réglage de départ d'EdgeTX.

Vérifié avec les trames USB calculées par le firmware EdgeTX 2.12.5 compilé depuis ses sources, lues comme le font Chrome sur Windows et Chrome sur Android : 216 gestes sur un quadri, un tiny whoop, une aile volante, un planeur et un hélicoptère, tous retrouvés.

## Le mode EDITION

En mode **EDITION** (en rouge), cliquez sur ce que vous voulez modifier : ses réglages s'ouvrent à droite. L'aperçu suit chaque changement. Sur l'écran et les touches, le pointeur de la souris est un crayon en EDITION et une main en TEST. Ce bouton est dans la barre du haut, au même endroit qu'Écriture / Lecture sur la page Modèle ; sur un téléphone, c'est **E** / **T**.

![Le mode EDITION : réglages du bouton SW2](img/editor_edit.jpg)

### Les pages

Cliquez sur une page dans la colonne de gauche. À droite, vous réglez son nom, son titre, le nombre de boutons par ligne, ses témoins de groupe et son son. Les boutons **Avant**, **Après**, **Dupliquer** et **Supprimer** déplacent, copient ou retirent la page.

Quand vous ajoutez une deuxième page et que rien ne permet encore de tourner les pages, l'éditeur ajoute les deux flèches au menu Footer (maintenez SF, puis SW1 ou SW6) et le dit. Aucun trim n'est jamais pris sans que vous l'ayez choisi.

**À la souris ou au doigt**, faites glisser une miniature (au doigt : appui long, puis glisser) :

- sur une autre page : les deux pages s'encadrent de rouge, reliées par une flèche ⇄ ; au relâcher, l'éditeur propose de les **intervertir**, de **seulement déplacer** la page ou de la **dupliquer** après la page visée ;
- sur **Ajouter une page** : un **+** apparaît avec « Dupliquer à la fin » ; au relâcher, la page est copiée à la fin, sans question ;
- avec **Ctrl** (Option sur Mac), un **+** apparaît : au relâcher, l'éditeur propose directement de **dupliquer** la page après la page visée.

Quand le doigt ou la souris approche d'un bout de la liste des pages, elle défile toute seule, plus vite près du bord ; elle s'arrête dès que vous vous en éloignez. La liste reste à la même place quand vous modifiez quelque chose ou qu'une autre page s'ouvre.

Une copie de page ne reprend pas les sorties des boutons (inters logiques, variables globales), qui agiraient deux fois : réglez-les sur la copie.

**Reprendre des pages…**, sous la liste, copie des pages d'un autre paramétrage (un fichier du projet ou un autre fichier). Cochez les pages : elles arrivent à la fin des vôtres. Une option reprend aussi ses réglages généraux, son menu Footer et son tableau d'état. Les sorties prennent des numéros libres ici et dans le modèle EdgeTX ; les numéros changés sont indiqués.

### Les boutons

Cliquez sur une touche ou sur une case de l'écran. Vous réglez :

- le **texte affiché**, ou un **pictogramme** ;
- l'**annonce**, à écouter avec ▶ (voir [Les annonces](#les-annonces)) ;
- **ce que commande le bouton** : un inter logique ou une variable globale. Le numéro proposé est libre dans le paramétrage et dans le modèle EdgeTX. Juste en dessous, la ligne **Voie** dit quelle voie du modèle il commande et la valeur envoyée, avec un bouton pour la choisir ou la changer (voir [Relier les boutons aux voies](#relier-les-boutons-aux-voies)) ;
- les **couleurs** quand il est actif et quand il est inactif ;
- le **clignotement**, le texte quand il est éteint et l'état au démarrage ;
- une **fenêtre d'information** : un texte affiché au-dessus de tout à chaque appui, pendant que le bouton agit, avec en petit le numéro de version d'EdgeTX Switcher. Sa durée se règle dans les réglages généraux (3 s par défaut). En TEST, elle s'affiche comme sur la radio. Dans le fichier livré, la roue dentée du menu Footer en a une : c'est le moyen simple de voir sur la radio la version installée.

Pour commander la même fonction depuis deux endroits (deux pages, ou une page et le menu Footer), donnez à deux boutons hors groupe exactement les mêmes sorties : ils deviennent des **boutons liés** et partagent un seul état, en TEST comme sur la radio.

### Les groupes

Au-dessus de l'écran, les touches d'un même groupe sont réunies dans une **bulle**. Deux façons de former un groupe :

- **les poignées** : au survol de la rangée, ou quand la bulle est choisie (touchez une de ses touches), une fine poignée apparaît à chaque bout, y compris au bord de la rangée. Étirez-la vers l'extérieur pour ajouter un bouton voisin, vers l'intérieur pour en retirer un (par exemple, la poignée de droite d'un groupe SW4–SW6 tirée sur SW5 rend SW6 seul). Sur un téléphone, les poignées sont sous la rangée, reliées au bord de la bulle par un fin pointillé ;
- **l'appui long** sur une touche : un anneau se remplit autour d'elle. Une fois fermé, touchez les touches voisines pour les ajouter au groupe ou les en retirer. Une **coche verte** marque la touche de départ : touchez-la, ou appuyez sur Entrée, pour valider. Échap annule tout le regroupement en cours.

Le type du groupe, RADIO ou EXCLUSIVE, se choisit dans ses réglages.

**Le réglage appartient au groupe, la valeur au bouton.** Quand le modèle est ouvert, ce que le groupe commande est écrit sur sa bulle (par exemple « Limiter les gaz »), et la valeur de chaque bouton est écrite sous lui (60 %, 80 %, PIDMIN…). C'est le nom donné à sa ligne dans le modèle quand elle en a un, sinon la valeur elle-même. Touchez une valeur pour la changer avec un curseur ; le même curseur se trouve dans **Relier**. Quand le groupe est un choix (un profil de réglages, par exemple), il n'y a pas de curseur : la fenêtre propose les noms, et le bouton qui avait le nom choisi reçoit l'autre ; le nom se change au même endroit, et la valeur exacte est sous **Réglages avancés**. Les gestes sur la bulle suffisent :

- un bouton **ajouté** à un groupe prend son réglage, avec une valeur proposée entre celles qui existent déjà ;
- un bouton **sorti** d'un groupe ne commande plus rien : sa bulle est en pointillés, il est prêt à être relié. Remis dans le groupe, il retrouve sa valeur, même après la fermeture de l'éditeur : elle est gardée sur cet appareil, pas dans le fichier ;
- un bouton **passé** d'un groupe à un autre quitte l'ancien réglage et prend le nouveau ;
- des boutons seuls **réunis** gardent chacun ce qu'ils commandaient ; un seul est actif à la fois.

Un message dit ce qui a changé ; **Annuler** défait le geste en une fois, boutons et modèle ensemble. Un réglage fait à la main d'une façon trop particulière n'est pas modifié : le bouton ajouté reste libre, et c'est dit.

### Menu Footer, tableau d'état et réglages généraux

Les onglets en haut de la colonne de droite ouvrent :

- **Footer** (menu Footer) : ses boutons, les commandes qui l'affichent et la durée des impulsions ;
- **État** (tableau d'état) : ses cases, les voies surveillées, le texte de chaque valeur et la confirmation par la télémétrie ;
- **Global** (réglages généraux) : la langue, les commandes qui tournent les pages, les annonces, les couleurs, le verrouillage en vol, le mode tactile et le sélecteur 6 positions.

Dans les réglages généraux et le tableau d'état, les touches de la page en cours restent affichées avec leurs bulles, comme pour le menu Footer. Touchez-en une pour la modifier : sa page s'ouvre, avec cette touche choisie. Seul l'interrupteur **Footer**, au-dessus des touches (ou la commande qui l'affiche), montre ou masque ce menu dans l'aperçu : changer d'onglet ou de page ne le change pas.

Un lien **Valeur par défaut** remet un réglage à sa valeur d'origine.

### La confirmation par la télémétrie

Le drone peut confirmer que l'état demandé est bien le sien : une petite coche verte apparaît dans la case du tableau d'état, ou une petite croix rouge avec une annonce s'il ne le confirme pas. Le principe, ce que le drone peut confirmer et ce qu'il faut côté drone et ELRS sont décrits dans le manuel du script, partie [La confirmation par la télémétrie](MANUAL.md#la-confirmation-par-la-télémétrie).

![Onglet État : la confirmation par la télémétrie](img/editor_telemetry.jpg)

Dans l'onglet **État**, activez **Contrôler l'état réel du drone**. L'éditeur reconnaît l'armement et le mode de vol à vos cases et au verrouillage, et prépare leur contrôle. Vous réglez ensuite, au besoin :

- l'**annonce d'échec commune** : « Échec télémétrie », fournie, ou l'une des vôtres ;
- le **délai commun** : le temps laissé au drone pour répondre, de 0,5 à 20 secondes (5 secondes au départ) ;
- pour **chaque voie contrôlée** : la réponse attendue pour chaque valeur (Armé, Désarmé, Mode Angle…), une annonce et un délai qui lui sont propres, et le capteur à lire. `FM` donne le mode de vol ; un autre capteur du drone donne un nombre. Les capteurs de la **liaison radio** (`RQly`, `TPWR`, `1RSS`…) sont à part dans la liste : ils ne disent rien du drone ;
- **Ajouter une voie…** : une voie sans case peut aussi être contrôlée ; l'annonce est alors le seul signe.

Les mêmes réglages sont aussi dans chaque case, sous ses valeurs. Quand une valeur ou la voie de la case change, le contrôle suit. Si rien ne peut être vérifié (mode tortue, buzzer, puissance vidéo ou mode PIT avec Betaflight), l'éditeur le dit.

Pour que le mode de vol revienne plus souvent avec Betaflight, coupez les mesures dont vous ne vous servez pas. Dans son CLI : `set telemetry_disabled_pitch = ON`, `set telemetry_disabled_roll = ON`, `set telemetry_disabled_heading = ON`, `set telemetry_disabled_altitude = ON`, puis `save`.

Quand le capteur `FM` manque dans le modèle EdgeTX, il y est ajouté à la sauvegarde, comme les autres réglages dont EdgeTX Switcher a besoin.

**En TEST**, un drone est simulé sous l'écran, et dans la partie TEST de la page Modèle : allumé ou éteint, et pour chaque voie contrôlée, confirme ou ne confirme pas. Le délai, la croix et l'annonce sont ceux de la radio.

### Copier un bouton ou une case

Un bouton se copie vers une autre touche, sur la même page, sur une autre page ou dans le menu Footer. Une case du tableau d'état se copie vers une autre case.

1. **Appui long** sur la touche, ou sur le bouton ou la case dans l'écran : un anneau rouge se remplit.
2. **Glissez** sans lever le doigt : la source est encadrée en rouge et une flèche rouge suit le geste. La cible est encadrée en pointillés rouges, avec son nom.
3. Pour une autre page, restez un instant sur sa vignette : elle s'ouvre (près d'un bout, la liste des pages défile toute seule). Pour le menu Footer, restez un instant sur son bouton en haut de la colonne.
4. **Relâchez** sur la cible : la copie s'affiche avec ses valeurs (texte, annonce, couleurs), modifiables. La cible peut être vide ou déjà remplie : ce sont les nouvelles valeurs qui s'appliquent.
5. **Entrée** ou **Copier** valide ; **Échap** ou **Annuler** abandonne.

Dans la fenêtre de copie, rien ne se tape sous forme de code :
- **le texte** se tape, ou se remplace par un pictogramme avec **Pictogramme…** ;
- **les couleurs** se choisissent dans la palette ;
- **ce que commande le bouton** est vide au départ. Ajoutez les sorties avec **+ Inter logique** ou **+ Variable globale** (un numéro libre est proposé), ou cliquez sur **Reprendre celles du bouton copié**. Sans sortie, le bouton ne commande rien.

La copie garde autant que possible le type du bouton copié :
- dans le menu Footer, la touche cible **prend le type du bouton copié** : temporaire (MOMENTARY) ou non ;
- une page n'a pas de bouton temporaire : un bouton temporaire copié sur une page y devient un bouton normal ;
- une option impossible à cet endroit est retirée, et la fenêtre le dit (par exemple TEXT_OFF sur une touche d'un groupe) ;
- le **cadenas** (option LOCK) passe sur la touche cible quand elle peut le porter (bouton seul) : il est retiré du bouton d'origine, car il n'y a qu'un cadenas. Sinon, il reste sur le bouton d'origine.

**Copier** n'est grisé que pour une copie vraiment impossible, par exemple deux boutons d'un même groupe avec les mêmes sorties. Le problème s'affiche en rouge.

Sur une touche d'une page, relâcher sans glisser après l'anneau lance le regroupement (voir « Les groupes »).

### Annuler une modification

Les boutons **Annuler** et **Rétablir**, en haut, reviennent en arrière ou en avant, modification par modification. Ils sont les mêmes sur la page Boutons et sur la page Modèle, dans l'ordre où vous avez travaillé : chaque retour ouvre la page et la partie où la modification avait été faite, et la nomme. Ils fonctionnent aussi après une sauvegarde : il reste alors à sauvegarder de nouveau. Ouvrir un autre projet ou un autre modèle vide cette liste ; les versions précédentes restent dans **Historique**.

## Les annonces

Sous le champ **Annonce** d'un bouton, l'éditeur indique l'état du fichier son dans le projet :

- ✓ et son format, quand la radio le lit ;
- ⚠ quand il manque dans le projet ;
- ⚠ quand la radio ne lit pas son format, avec un lien **Convertir…**.

La radio lit les fichiers WAV mono, en PCM 16 bits à 8, 16 ou 32 kHz, ou en A-law ou µ-law à 8 kHz.

**Choisir un son…** ouvre un fichier de l'ordinateur : WAV, MP3, M4A ou tout format que le navigateur sait lire.

1. Si la radio ne lit pas ce format, le son est converti en WAV mono 16 bits à 32 kHz. Écoutez le résultat avant de le copier.
2. Le nom proposé est nettoyé : lettres sans accent, chiffres, `_` et `-`. Le chemin complet ne dépasse pas 42 caractères.
3. **Copier dans /SOUNDS/…** écrit le fichier dans le dossier des annonces du projet, puis le relit. Un fichier existant n'est jamais remplacé sans votre accord.

Si le navigateur ne peut pas écrire dans le projet, le son est téléchargé : copiez-le vous-même.

### Créer des annonces

La page **Annonces** (page Modèle, groupe Réglages) fabrique une annonce à partir d'un texte, avec la voix d'un dossier d'annonces.

1. **Choisir le dossier…** : un dossier de votre appareil qui contient les annonces d'une seule voix, une dizaine si possible. Il doit être hors du projet et de la radio : les essais n'alourdissent ainsi ni l'un ni l'autre. Sans voix à vous, prenez **La voix libre fournie** ; le dossier reçoit alors seulement vos créations.
2. **Analyser la voix** : la première fois, le moteur vocal de la langue est téléchargé (86 à 200 Mo), puis gardé sur votre appareil. Appuyez à nouveau sur ce bouton quand le contenu du dossier change.
3. Écrivez le **Nom de l'annonce** (8 caractères au plus), puis, dans **Se prononce**, ce qu'elle doit dire. Appuyez sur **Créer 3 prises**. Écoutez-les ; **Refaire 3 prises** en donne d'autres. Réglez au besoin les pauses, la hauteur, la vitesse et le volume.
4. **Garder la prise** enregistre le fichier dans le dossier. Les prises non gardées ne sont écrites nulle part.

- « / » ou une virgule marque une pause ; un mot en MAJUSCULES est dit avec insistance ;
- ce que vous écrivez dans **Se prononce** est dit tel quel : écrivez les nombres et les sigles comme ils s'entendent (« o esse dé deux »). **Automatique** propose un texte d'après le nom ;
- **Copier partiellement une annonce** garde une partie d'une annonce existante, pour que « OSD 2 » et « OSD 3 » commencent exactement comme « OSD 1 ». Choisissez l'annonce dans le dossier : la première fois, l'éditeur demande ce qu'elle dit. Écrivez tous les mots entendus, c'est ce qui lui permet de couper au bon endroit. Son texte s'affiche dans **Se prononce**, entièrement sélectionné : réduisez la sélection avec les deux poignées et changez le reste. Le passage sélectionné est repris tel quel. Si le raccord s'entend, affinez **Début du passage gardé** et **Fin du passage gardé**, au pas de votre choix.

Pour donner l'annonce à un bouton : **Mes annonces…**, à côté de **Choisir un son…**. Seule l'annonce choisie est copiée dans le projet.

> ⚠️ N'utilisez que votre voix, une voix libre, ou celle d'une personne qui vous a donné son accord, et ne diffusez pas d'annonces sans ce droit.

La création existe en allemand, anglais, espagnol, français, italien et portugais. Elle demande l'application installée ou la page officielle. Sur iPhone, iPad et Firefox, les annonces restent dans l'application : **Ajouter des annonces…** et **Exporter (zip)** remplacent le dossier. Comptez quelques secondes par prise, davantage sur un téléphone.

## Le mode tactile et la barre du haut

Dans **Réglages généraux > Mode tactile**, activez le toucher des cases (`TOUCH = ON`) et, si vous le souhaitez, les trims dessinés par le widget (`TRIMS = ON`). Le mode tactile est proposé pour les radios à écran tactile.

L'onglet **Barre** (barre du haut) est toujours là. Son interrupteur **Mode tactile (TOUCH)**, en haut, active ou désactive le mode tactile ; mode tactile désactivé, l'onglet explique que la barre virtuelle ne sert pas. Mode tactile activé, il permet de régler :

- une jauge montre la place occupée sur la largeur de la barre ;
- chaque zone a sa largeur (− et +), sa place (← et →) et ses réglages ;
- **Ajouter une zone** en place une nouvelle : page, heure, état radio, valeur, minuteur, texte, état d'un inter ;
- **Importer depuis le modèle (.yml)** reprend la barre réelle d'un modèle EdgeTX (`.yml`). Les widgets que la barre ne sait pas reproduire deviennent des zones de texte, signalées.

En TEST, l'aperçu montre la vue du mode tactile ; un clic sur une zone « état d'un inter » change son état, un clic sur la zone de page tourne la page.

## Radios à sélecteur 6 positions

> ⚠️ **Expérimental** : ce mode n'a pas encore été essayé sur une vraie radio.

Pour les TX16S MK II et MK I, T16 et T18, choisissez votre radio dans la liste. Dans **Réglages généraux > Sélecteur 6 positions**, activez **Les 6 positions sont les boutons** :

- la source du sélecteur est `6POS` en général ;
- l'inter « appliquer la position » est facultatif, par exemple `SH_` ;
- chaque page n'a qu'un groupe RADIO, sans menu Footer ni cadenas ; l'éditeur signale tout écart.

En TEST, les touches représentent les six positions. Choisir la position déjà en place ne fait rien, comme sur la radio. La LED de la position est allumée en blanc, un repère jaune montre la position quand ce n'est pas le bouton actif, et le bouton **Appliquer la position** simule l'inter `SIXPOS_APPLY`.

Les profils tiennent compte de ce sélecteur : un groupe de choix par page, sans bouton seul.

## Vérifier

En haut, l'indicateur ✅ confirme que le fichier sera accepté par la radio. Sinon, il indique le nombre d'erreurs : cliquez dessus pour les voir. Les messages sont ceux de la radio, dans la langue du fichier. Les points « à vérifier » n'empêchent pas d'enregistrer.

Le nombre est celui de tout l'ensemble, le même sur la page Boutons et sur la page Modèle. Le panneau détaille la page affichée ; une ligne (« Page Modèle : … » ou « Page Boutons : … ») mène aux points de l'autre.

Quand l'ensemble a un modèle EdgeTX, le panneau montre aussi son état :

- prêt, ou le nombre de réglages qui seront complétés à la sauvegarde ;
- les réglages faits à la main qui gênent, sur le bouton concerné, par exemple un inter logique réglé en AND ;
- les ressources du modèle : inters logiques utilisés sur 64, variables globales utilisées, avec une alerte à l'approche des limites.

## Le projet

L'éditeur travaille toujours sur **un projet**, avec tout ce qui va ensemble pour un modèle :

| Partie | Fichier sur la carte |
| --- | --- |
| EdgeTX Switcher (script et widget) | `/SCRIPTS/SWPAGE/`, `/SCRIPTS/FUNCTIONS/swpage.lua`, `/WIDGETS/SwPage/`, `/WIDGETS/SwPgNum/`, `/WIDGETS/SwAudio/` |
| Le paramétrage EdgeTX Switcher | `/SCRIPTS/SWPAGE/<modèle>.txt` |
| Le modèle EdgeTX | `/MODELS/<fichier>.yml`, celui qui porte le nom du modèle |
| Les réglages de la radio | `/RADIO/radio.yml` |
| Les fichiers utilisés | l'image du modèle (`/IMAGES/`), les annonces des boutons et des fonctions spéciales (`/SOUNDS/`), les scripts des fonctions spéciales, des LED et des mixages avec les sons qu'ils nomment et les fichiers qu'ils ouvrent, les widgets Lua des écrans |

Le projet est rappelé en haut des deux menus, avec l'état « tout est sauvegardé » ou « modifications non sauvegardées ».

Trois règles simples :

- **Sauvegarder** écrit tout dans le projet ;
- **Exporter une copie sous…** écrit tout ailleurs, par exemple dans la radio : le projet ne change pas ;
- **Mettre à jour depuis la radio** prend l'ensemble de la radio et l'écrit tout de suite dans le projet : il ne reste rien à sauvegarder ensuite.

Ainsi, rien n'est jamais copié à moitié : après une copie, la radio a exactement ce que montre l'éditeur.

**S'il manque une partie.** Un projet ne s'ouvre jamais à moitié. Si le modèle n'a pas encore de paramétrage, ou si la structure n'a pas de modèle EdgeTX, l'éditeur propose de créer ce qui manque (voir [Nouveau modèle](#nouveau-modèle)), ou de sortir.

**Plusieurs modèles.** Le modèle choisi sur la radio s'ouvre. Dans le menu **Projet**, **Changer de modèle** en ouvre un autre du même projet, et **Nouveau modèle** en ajoute un.

**Pendant une lecture ou une écriture**, une fenêtre reste au premier plan :
- en lecture, elle indique que rien n'est écrit ;
- en écriture, un bandeau rouge rappelle **« Ne débranchez pas la radio et ne fermez pas cette page. »** ; le fichier en cours et son numéro s'affichent, avec une barre de progression ; le reste de l'outil est bloqué ;
- à la fin, le résultat reste affiché jusqu'à **OK** (ou Entrée) : nombre de fichiers écrits et relus, dossier des sauvegardes, et le rappel d'éjecter la radio avant de la débrancher. En cas d'échec, la même fenêtre dit exactement où en sont les fichiers : rien n'a été écrit, tout a été remis comme avant, ou, si la radio a été débranchée, lesquels restent à remettre (voir [Si une écriture est interrompue](#si-une-écriture-est-interrompue)).

![La fenêtre d'écriture sur la radio](img/editor_busy.jpg)

### Sans accès aux dossiers

Safari et Firefox ne donnent pas accès aux dossiers de l'appareil. L'éditeur lit alors les fichiers que vous lui montrez, un dossier ou une sauvegarde complète, et garde le projet dans l'application. **Sauvegarder** écrit dans ce projet. Pour en sortir les fichiers, faites une **Sauvegarde complète (.tar.gz)**.

> ⚠️ Effacer les données du navigateur efface aussi ces projets : faites des sauvegardes complètes. Cette façon de faire n'a jamais été essayée sur un vrai iPhone ou iPad ; si quelque chose ne fonctionne pas, signalez-le.

## Le menu Projet

Le bouton **Projet** de la barre du haut :

![Le menu Projet](img/editor_open.jpg)

| Choix | Effet |
| --- | --- |
| **Changer de modèle** | Ouvre un autre modèle du projet. Ce choix n'apparaît que si le projet a plusieurs modèles EdgeTX. |
| **Nouveau modèle** | Ajoute un modèle au projet, avec son paramétrage (voir [ci-dessous](#nouveau-modèle)). |
| **Changer de projet** | Ouvre un projet déjà connu de l'éditeur, ou un autre dossier. |
| **Nouveau projet** | Crée un projet à partir de la radio, d'un dossier ou d'une sauvegarde (voir [Premiers pas](#premiers-pas)). |
| **Mettre à jour depuis la radio** | Reprend l'ensemble tel qu'il est dans la radio branchée en USB. |
| **Historique** | Revient à une version précédente du paramétrage, du modèle ou des fichiers du projet (voir [Les historiques](#les-historiques)). |

Si des modifications ne sont pas sauvegardées, l'éditeur demande d'abord quoi en faire.

**Avant une mise à jour depuis la radio**, l'éditeur montre ce qui change, ligne par ligne : paramétrage, modèle (avec les parties qui changent), réglages de la radio (chaque réglage qui change, en clair : valeur actuelle → nouvelle valeur), fichiers utilisés. Une partie absente de la radio est gardée. L'ensemble est ensuite écrit aussitôt dans le projet, comme avec **Sauvegarder** : copie de ce qui est remplacé, relecture, et la version précédente reste dans l'historique. Si la radio n'a pas de modèle de ce nom, rien n'est mélangé : l'éditeur propose de créer un nouveau projet.

### Nouveau modèle

Donnez un nom au modèle, puis choisissez son point de départ :

| Point de départ | Résultat |
| --- | --- |
| **Copier un modèle** | Le même modèle EdgeTX et le même paramétrage, sous un autre nom : un deuxième drone avec les mêmes réglages, par exemple. L'original ne change pas. |
| Un profil | Des pages de boutons prêtes à relier aux voies. Les mixages d'une aile, d'un avion ou d'un VTOL restent à faire. |
| **Vide** | Quatre manches sur quatre voies, boutons à définir. |

Le module radio d'un modèle du projet est repris. Le numéro de récepteur se règle sur la radio : avec « Model Match » d'ELRS, donnez-en un différent à chaque appareil.

**Renommer un modèle.** Touchez le crayon à côté de son nom. Le modèle EdgeTX et son paramétrage changent de nom ensemble ; vos modifications sont sauvegardées d'abord.

## Sauvegarder ou exporter

Le bouton **Sauvegarder · Exporter** propose trois choix. Un point orange sur ce bouton signale des modifications pas encore sauvegardées, dans les boutons comme dans le modèle.

![Le menu Sauvegarder · Exporter](img/editor_export.jpg)

| Choix | Effet |
| --- | --- |
| **Sauvegarder** (Ctrl+S) | Écrit tout l'ensemble dans le projet. |
| **Exporter une copie sous…** (Ctrl+Maj+S) | Écrit tout l'ensemble dans la radio branchée en USB, ou dans un autre dossier. Les endroits récents sont proposés ; le crayon les renomme, la croix les oublie. Le projet ne change pas. |
| **Sauvegarde complète (.tar.gz)** | Crée un seul fichier avec toute la structure du projet : tous les modèles, sons, images et scripts. Pour la restaurer : **Projet > Nouveau projet > Sauvegarde complète…**. Une sauvegarde d'une version plus ancienne, ou une sauvegarde `.etx` de Companion, ne contient pas toute la structure : l'éditeur demande alors la radio ou le dossier qui la complète. |

**Avant d'écrire**, l'éditeur :

1. **vérifie sur Internet qu'il est à jour.** Si une version plus récente existe, il propose de la mettre à jour d'abord : la page se recharge et votre travail revient tel quel, modifications comprises. Sans connexion, il écrit quand même et le dit (« version non vérifiée ») ;
2. **compare chaque partie** avec la destination et montre une ligne par partie : EdgeTX Switcher (déjà à jour, installé, ou mis à jour d'une version à l'autre), paramétrage, modèle (avec les parties qui changent et ce qu'EdgeTX Switcher y complète), réglages de la radio, fichiers utilisés (nouveaux, remplacés, identiques). Si tout est déjà identique, rien n'est écrit, et c'est dit.
3. **lit les réglages de la radio** choisie et vérifie qu'EdgeTX Switcher pourra y fonctionner (voir [Installer EdgeTX Switcher sur la radio](#installer-edgetx-switcher-sur-la-radio)).

**Règles d'écriture :**

- le modèle de la destination est celui qui porte le même nom. S'il n'y est pas, l'éditeur demande s'il faut l'**ajouter** (les modèles déjà présents ne changent pas) ou **remplacer** un modèle que vous choisissez : l'ancien modèle et son paramétrage sont gardés dans la copie automatique ;
- les réglages de la radio ne sont jamais copiés sur une radio d'un autre type (par exemple ceux d'une TX15 sur une TX16S) : c'est dit, et ceux de la destination restent ;
- **ce qui est propre à une radio y reste toujours** : étalonnage des manches, tension de la batterie, module interne et modèle sélectionné ne sont jamais remplacés par ceux d'une autre radio. Si la destination n'a pas encore de `radio.yml`, l'étalonnage écrit est celui de l'éditeur : c'est dit, et il est à vérifier sur la radio ;
- **les réglages dont dépend le vol sont signalés** quand ils changent : armement (et tout ce qui le commande), gaz, manches, trims, module radio, fonctions spéciales qui agissent sur les voies, alertes au démarrage. Contrôlez-les au sol, hélices retirées ;
- EdgeTX Switcher demande EdgeTX 2.12 ou plus récent : sur une radio plus ancienne, rien n'est écrit et c'est dit ;
- un fichier utilisé mais introuvable (son, image, script, thème) est nommé avant l'écriture ;
- les réglages de la radio sont comparés réglage par réglage. S'ils sont les mêmes et que seul le fichier est écrit autrement (par exemple par Companion), rien n'est écrit. Si la destination a des réglages que l'éditeur ne connaît pas (un fond d'écran, une annonce de démarrage changés sur la radio), chacun est montré en clair, et vous choisissez : **Remplacer par les réglages de l'éditeur** ou **Garder les réglages de la destination**. Rien n'est choisi d'avance : l'écriture attend votre choix. Les changements faits dans l'éditeur lui-même (partie Réglages de la radio) sont écrits sans question ;
- avant d'écrire, les fichiers remplacés sont rangés dans une archive `.zip` de `/SCRIPTS/SWPAGE/BACKUP/` de la destination (les 5 dernières sont gardées) ;
- un fichier qui a changé depuis l'affichage de la liste (par la radio ou Companion) n'est jamais écrasé : rien n'est écrit, et la sauvegarde est à relancer ;
- chaque fichier est relu après écriture ; en cas d'échec, tous les fichiers sont remis comme avant ;
- un dossier non reconnu comme une carte EdgeTX peut être utilisé quand même : il est pris comme racine.

![La confirmation d'une copie sur la radio](img/editor_copy.jpg)

Ensuite, éjectez la carte et **redémarrez la radio** ou sélectionnez de nouveau le modèle.

### Installer EdgeTX Switcher sur la radio

L'éditeur fait toute l'installation : il n'y a rien à régler sur la radio. La première fois, la fenêtre de confirmation a une partie **Sur la radio** :

![La partie « Sur la radio » : l'écran des boutons et la barre du haut](img/install_editor.png)

- **Écran des boutons** : un écran est ajouté pour les boutons, après les vôtres. Touchez un autre numéro pour le placer ailleurs : vos écrans gardent leur contenu, et ceux qui suivent avancent d'un numéro.
- **Barre du haut** : l'indicateur de page et l'indicateur AUDIO ON / OFF, cochés d'avance, prennent chacun une place. S'il en manque, la fenêtre dit combien il en faut et combien sont libres : touchez dans la barre un élément à retirer, ou décochez un indicateur. L'élément retiré est noté sous la barre ; touchez-le pour le remettre.

**Ce que l'éditeur corrige seul**, en le disant : un écran des boutons mal réglé, une fonction spéciale désactivée, des fonctions spéciales coupées sur la radio, les alertes de démarrage sur SW1 à SW6.

**Ce qui bloque l'installation** s'affiche sous **À corriger avant l'installation**, et rien n'est écrit dans la radio :

- la radio est plus ancienne qu'EdgeTX 2.12, ou inconnue d'EdgeTX Switcher ;
- le modèle a déjà 10 écrans, ou plus aucune fonction spéciale libre ;
- un inter logique demandé par un bouton est réglé autrement à la main.

Dans ces cas, vous pouvez toujours sauvegarder dans le projet.

**À la fin de la copie**, l'éditeur dit quel modèle choisir sur la radio et sur quel écran sont vos boutons.

### Si une écriture est interrompue

Câble débranché, batterie vide, application fermée : si une écriture s'arrête en cours de route, l'éditeur le voit à la prochaine ouverture de ce projet, ou quand cette radio est choisie de nouveau. Il nomme les fichiers concernés et propose **Remettre comme avant**, à partir de la copie automatique. Ne volez pas avec cette radio tant que ce n'est pas fait.

**Sans accès aux dossiers** (iPhone, iPad, Firefox) : l'éditeur ne peut pas écrire dans la radio. Utilisez **Sauvegarde complète (.tar.gz)**, puis copiez son contenu sur la carte SD.

> ⚠️ Après chaque modification, essayez chaque bouton sur la radio, hélices retirées.

## Le modèle EdgeTX

Le fichier du modèle (`/MODELS/*.yml`) contient des réglages dont EdgeTX Switcher a besoin. L'éditeur les complète, dans les modèles qui portent le nom du fichier :

| Réglage | Ce qui est écrit |
| --- | --- |
| Boutons SW1 à SW6 | 2POS, sans groupe, couleurs pilotées par le script (Allow Lua override). |
| Inters logiques des sorties | Créés s'ils manquent : Bistable, Persistant. |
| Inter logique du verrouillage (`LOCK_TOUCH`) | Créé s'il manque : Bistable, non persistant. |
| Fonctions spéciales | « Lancer le script swpage » et « Non tactile » pendant le verrouillage, si elles manquent ; remises en marche si elles sont désactivées. |
| Capteur `FM` (mode de vol) | Ajouté s'il manque, quand la confirmation par la télémétrie le lit et que le module est ELRS ou Crossfire. |
| Trims nommés dans le fichier (`PAGE_PREV`, `PAGE_NEXT`, `SWITCH` du menu Footer) | Désactivés dans les phases de vol, pour ne plus décaler le manche à chaque appui. La confirmation le signale en orange, avec le nom du trim. Sur un avion, un planeur ou un hélicoptère, choisissez plutôt les flèches du menu Footer. **Un trim qu'aucune ligne ne nomme n'est jamais touché** : il reste au pilotage. |
| Écran des boutons | Ajouté s'il manque, puis réglé : Full screen avec la barre du haut seule, ou App mode en mode tactile. |
| Barre du haut | Les indicateurs que vous avez cochés à l'installation. |
| Alertes au démarrage | SW1 à SW6 n'y sont plus attendus dans une position : c'est EdgeTX Switcher qui remet l'état des boutons. |

**Règles :**

- seuls ces réglages changent ; le reste du fichier reste exactement tel quel ;
- un réglage fait à la main n'est jamais modifié : un inter logique utilisé autrement, par exemple, est signalé et laissé tel quel ;
- le fichier est relu après modification ; au moindre doute, il n'est pas écrit ;
- seuls les modèles des versions 2.10 à 2.12 d'EdgeTX sont écrits ; les autres sont laissés tels quels, avec un message.

Ces réglages sont faits à chaque sauvegarde et à chaque copie, dans le modèle de l'ensemble.

Les fichiers écrits par Companion (textes sans guillemets, réglages d'une autre radio) sont lus, modifiés et écrits normalement : la radio les lit sans problème.

> ⚠️ **Avec EdgeTX Companion** : écrire sur la radio une ancienne copie du modèle efface ces réglages. Relisez d'abord la radio dans Companion, ou importez-la dans l'éditeur.

## Relier un bouton à un besoin

La partie **Relier** de la page Modèle montre la radio, ce que fait chaque commande, et les câbles entre les deux. Elle évite de créer soi-même des interrupteurs logiques : vous choisissez une commande, puis ce qu'elle doit faire ; l'éditeur écrit les interrupteurs logiques, les mixages, les entrées, les fonctions spéciales ou le chronomètre nécessaires. Ce sont des réglages EdgeTX ordinaires, lisibles sur la radio et dans Companion.

![Relier : la radio, les réglages du modèle et les câbles qui les relient](img/editor_wire.jpg)

### Ce qui est affiché

**Les pages.** La page **0** contient les commandes de la radio : interrupteurs, boutons à retour, potentiomètres, curseurs, sélecteur 6 positions, trims et LEDs des manches. Les pages suivantes sont celles de vos boutons : l'image se rapproche des touches et de l'écran, et seuls les réglages de cette page sont montrés. La radio dessinée est celle choisie dans l'éditeur ; ses commandes sont à leur place et bougent avec l'essai. Quand la radio a des commandes au dos (TX16S MK3, GX15, GX10, T22, V12, PA01, ST16), une **vue de dos** plus petite les montre sous la radio : la gauche et la droite y sont inversées, comme lorsque la radio est retournée.

**Les câbles.** Chaque réglage du modèle a une couleur. Le câble de sa commande principale est épais ; ceux des autres commandes nécessaires, des bips et des LEDs sont plus fins, avec leurs propres pointillés. Touchez un réglage, ou une commande : seuls les câbles concernés restent. **Tous les liens** les montre tous.

**Les positions.** Sous chaque nom, les signes disent dans quelle position les commandes doivent être : `SB↓ + SF↓` pour le mode tortue, `S1 < −90 %` pour un potentiomètre. **OFF :** devant les positions signale une commande qui coupe au lieu d'activer : `OFF : SB− + SF↓` coupe un airmode actif le reste du temps. Quand un réglage est choisi, ces positions apparaissent aussi sur la radio, à côté du nom de chaque commande.

**Les valeurs.** Quand un réglage est choisi, **Ce que donne chaque position** montre la valeur envoyée en µs, le texte de la case du tableau d'état et les annonces, avec un bouton pour les entendre. Quand une commande est choisie, **Rôle de chaque position** dit ce que fait chacune de ses positions, pour tous les réglages qui l'utilisent. Les valeurs sont calculées par le mixeur du modèle, avec les limites et le sens de la sortie : aucune n'est déduite d'un nom.

**Couper les annonces.** L'interrupteur `MUTE` du paramétrage a sa propre carte. Les mots « sauf SC− », derrière une annonce ou un bip, disent dans quelle position il ne s'entend pas. Un câble fin le relie à chaque réglage qu'il fait taire, et **Essayer** le propose avec les autres commandes : le résultat dit si les annonces sont permises ou coupées.

**Cette voie sert à.** Le nom d'une voie peut convenir à plusieurs fonctions : une voie nommée `OSD` peut choisir un profil d'OSD ou masquer l'OSD. Si elle envoie trois valeurs, c'est un choix de profil. Si elle n'en envoie que deux, l'éditeur montre les valeurs et vous demande ce qu'elle fait ; **Cette voie sert à** permet d'en changer. Cette réponse est gardée sur cet appareil, pour ce modèle.

**Lecture** montre tout sans rien pouvoir changer. **Écriture** permet de relier et de régler.

### Relier

**Avant de commencer**, indiquez l'appareil (drone, avion, planeur, hélicoptère, voiture, bateau) et le contrôleur de vol (Betaflight, INAV, ArduPilot, Rotorflight, ou aucun) : le bouton à droite de **Planches à imprimer…** permet d'en changer. La liste des besoins et les textes s'y adaptent. Ce choix est gardé sur cet appareil, pour chaque modèle. Le fichier `RADIO/radio.yml` est nécessaire : il donne le type de chaque interrupteur.

Trois façons de relier :

- touchez une commande, puis **Relier … à…** et choisissez ce qu'elle doit faire ;
- ou **Autre besoin…**, puis touchez une des commandes entourées, celles qui conviennent ; **Choisir dans une liste…** donne les mêmes, page par page ;
- ou tirez le câble d'une commande jusqu'à un réglage.

Un besoin ajouté par **Autre besoin…** reste affiché en Écriture jusqu'à la fermeture de l'éditeur. Il n'est écrit dans le modèle que lorsqu'il est relié ; sinon, il retourne dans la liste. Les derniers de la liste, sous **À vous**, portent le nom que vous leur donnez.

Une commande déposée sur un réglage qui en a déjà une n'est jamais prise sans question : **Les deux ensemble** (il faut les deux), ou l'une **à la place** de l'autre.

**Boutons des pages.** Sur leur page, un groupe de boutons se relie comme un interrupteur. Une touche libre peut être choisie aussi : l'éditeur crée le bouton, ou le groupe de boutons pour un choix à plusieurs positions, puis le relie. Les boutons qui ne commandent encore rien sont entourés de pointillés. **Annuler** retire le bouton et son lien en une fois.

**Trims.** Chaque côté d'un trim est un bouton à retour. Un trim qui règle encore le neutre de son manche le dit : **Couper son réglage du neutre** le rend disponible.

### Régler

Sous la radio, une phrase dit ce que fait le lien. **Cette commande donne :** indique si elle active ou si elle coupe, et permet de l'inverser. L'éditeur le reconnaît aux textes et aux annonces du tableau d'état, au nom du bouton ou des lignes (« OFF », « COUPÉ »…), puis à la valeur envoyée. Selon la commande, vous choisissez la position qui agit, l'option de chaque position, ou la façon d'appuyer (tenir, un appui, tenir une seconde, appui long). Pour un potentiomètre, choisissez le côté qui agit, **En tournant vers le haut** ou **En tournant vers le bas**, puis la limite ; la zone active est dessinée.

**Sécurités.** Un lien peut n'agir que sous conditions : gaz en bas ou au neutre, en tenant un bouton à retour, appareil armé ou désarmé, liaison établie, un autre interrupteur dans une position, ou une mesure de télémétrie au-dessus ou au-dessous d'une valeur. Les conditions les plus utiles à chaque besoin sont proposées d'avance.

**Sons, vibreur et LEDs.** Pour chaque état du réglage : 1, 2 ou 3 bips répétés, une annonce de la carte SD, un son de la radio, une vibration ou une couleur des LEDs. Ils suivent le réglage : si sa commande change, ils changent avec elle ; si le lien est défait, ils sont retirés.

**Essayer.** Le cadre **Essayer** contient les commandes utiles au réglage. Il montre le résultat et, si rien ne se passe, la raison (« Refusé : les gaz ne sont pas en bas »). Pour une limite de gaz ou une coupure du moteur, il montre les gaz vraiment envoyés à côté de la position du manche : manche à 100 %, 80 % envoyés. C'est le même essai que dans TEST et sur la page Boutons.

**Dans le contrôleur de vol.** Une ligne donne ce qu'il reste à régler : le mode et la plage de Betaflight, d'INAV ou de Rotorflight (« ARM sur AUX 1, de 1500 à 2100 »), ou les paramètres d'ArduPilot (`RC7_OPTION`, `FLTMODE1`…).

**Changer de commande** garde la voie, les options, les conditions et les sons. **Défaire le lien** retire ce qu'il avait écrit. **Annuler** revient en arrière, un changement à la fois. Rien n'est écrit dans la radio avant **Sauvegarder**.

### L'armement

Le lien **Armer** (ou **Autoriser le moteur** pour un appareil sans contrôleur de vol) suit quatre règles :

- il arme au moment où l'interrupteur bouge, si toutes les conditions sont réunies à cet instant ;
- il n'arme jamais tout seul quand les gaz redescendent ;
- il n'arme pas si la radio est allumée avec l'interrupteur déjà en position d'armement ;
- remettre l'interrupteur désarme toujours, tout de suite, sans condition.

Ces règles ont été vérifiées avec le firmware EdgeTX 2.12.5. Le contrôleur de vol garde ses propres sécurités.

### Les réglages déjà présents dans le modèle

Une voie réglée à la main, sur la radio ou dans Companion, se règle ici comme les autres : commande, position, seuil, conditions, valeur envoyée, nom, bips, sons et LEDs. **Seul ce que vous changez est modifié**, à l'endroit où c'est écrit ; tout le reste du modèle est gardé tel quel. Un interrupteur logique qui sert aussi ailleurs n'est pas touché : l'éditeur en fait une copie.

Pour un armement réglé à la main, l'éditeur l'essaie et signale les cas où il armerait sans le geste attendu. **Corriger ces points…** l'écrit selon les quatre règles ci-dessus, avec les mêmes valeurs, le même nom, les mêmes bips et les mêmes délais, après avoir montré l'avant et l'après. **Donner un nom à chaque position…** fait de même pour un interrupteur envoyé directement sur une voie, comme les modes de vol.

Les boutons qui règlent une variable globale, par exemple une limite de gaz, montrent la valeur donnée par chacun, à changer sur place, et les gaz obtenus manche à fond. Les mélanges d'ailes, les courbes et les phases de vol restent dans les autres parties de la page Modèle. **Voir ce que l'éditeur écrit**, ou **Voir les lignes de ce réglage**, mène à chaque réglage.

### Les scripts Lua du modèle

Un modèle peut lancer d'autres scripts Lua que celui d'EdgeTX Switcher, écrits par vous ou par quelqu'un d'autre : par une fonction spéciale **Lua script** (`/SCRIPTS/FUNCTIONS/`), ou comme script de mixage (`/SCRIPTS/MIXES/`). L'éditeur lit leurs fichiers dans l'ensemble ou dans le projet, et les essaie en arrière-plan : chaque commande de la radio est bougée, seule puis avec une autre, et l'éditeur note ce que le script dit ou fait.

- **Sur la carte d'un réglage**, une ligne donne les annonces de chaque position : `annonc : ↑ osd1 · − osd2 · ↓ osd3, sauf SC−`. Le tableau **Ce que donne chaque position** permet de les entendre.
- **Sur une commande**, **Rôle de chaque position** nomme les scripts qui l'utilisent, ce qu'ils disent et ce qu'elle les empêche de dire.
- **Scripts Lua du modèle**, plus bas, donne la liste des scripts avec leur fonction spéciale, et ce qui ne va pas : fichier absent, erreur et numéro de ligne, script qui ne se termine jamais, ou script en trop (la radio en exécute neuf au plus, scripts de mixage et de LED compris).
- Ce qu'un script fait d'une mesure de télémétrie, de l'heure ou d'une valeur calculée n'est pas détaillé : les noms de ce qu'il lit sont donnés.

Ces scripts font partie de l'ensemble : ils sont sauvegardés et copiés avec le modèle, comme les sons qu'ils nomment et les fichiers qu'ils ouvrent. Dans la partie **TEST**, ils sont exécutés et leurs annonces s'entendent.

Les widgets et les outils (menu **SYS**) ne commandent rien dans le modèle : ils ne sont pas montrés ici. Un script fourni seulement sous sa forme compilée (`.luac`) ne peut pas être lu.

### Les planches à imprimer

**Planches à imprimer…** met tous les liens sur une ou plusieurs feuilles A4 en paysage, sans la radio : une rangée de commandes, ce qu'elles font, les valeurs envoyées, les bips et les sons ; puis chaque page de boutons avec le texte de ses touches. Chaque lien porte un numéro, à ses deux bouts.

![Une planche en couleurs : les commandes au milieu, ce qu'elles font au-dessus et au-dessous](img/editor_wire_print.jpg)

Choisissez les pages, puis **Couleurs** ou **Niveaux de gris**. En gris, les liens se distinguent par leur teinte, leur épaisseur, leurs pointillés et un trait creux. **Imprimer** ouvre l'impression de l'appareil ; **Enregistrer en PDF** met toutes les planches dans un seul fichier PDF vectoriel : nettes à toutes les tailles, avec des textes que l'on peut chercher et copier.

### Régler le contrôleur de vol

La partie **Contrôleur de vol** de la page Modèle donne les réglages à saisir dans Betaflight, INAV, ArduPilot ou Rotorflight : la réception et l'ordre des voies, chaque mode avec sa voie (CH et AUX) et sa plage, les profils, puis ce qui se règle seulement dans la radio. Tout est lu dans le modèle.

![Contrôleur de vol : les modes de Betaflight, leurs voies et leurs plages](img/editor_fc.jpg)

Sur chaque barre, la zone colorée est la plage à saisir et le trait noir la valeur envoyée par la radio. **À vérifier** signale ce qui poserait problème : deux valeurs trop proches, un mode commandé par deux voies, une position qui ne correspond à aucun mode connu.

Cette page se lit : elle ne modifie rien. **Changer** choisit l'appareil et le contrôleur de vol ; **Planches à imprimer…** met ces réglages sur des feuilles A4.

## Relier les boutons aux voies

Un bouton commande un inter logique ou une variable globale ; pour agir sur le drone, cette sortie doit partir sur une **voie**. L'éditeur montre ces liaisons et les écrit, sans passer par Companion.

**Au bouton.** En EDITION, sous « Ce que commande le bouton », la ligne **Voie** indique la voie commandée et la valeur envoyée (par exemple « CH9 : 1500 µs »), ou « N'agit sur rien dans le modèle » en orange. **Relier…** choisit la voie et la valeur de chaque état ; **Modifier…** les change ou les retire (**Délier**).

**Toutes à la fois.** **Relier automatiquement…** propose une voie libre pour chaque commande qui n'agit encore sur rien. Vous changez une voie ou vous choisissez « ne pas relier », puis vous validez. Ce bouton est proposé après la création d'un profil, dans le panneau de contrôle de la page Boutons, et dans la partie **Boutons et voies** du modèle (en Écriture).

- Les voies proposées sont libres et transmises par le module, à partir de CH6. **CH5 (AUX1) n'est jamais proposée** : c'est la voie de l'armement avec ELRS et la plupart des contrôleurs de vol.
- Un groupe de choix occupe une seule voie, avec une valeur par bouton : −100, 0 et 100 % pour trois boutons.
- Le trim du manche n'agit pas sur ces voies.
- Une voie réglée à la main autrement (un limiteur de gaz, par exemple) est décrite, jamais modifiée : **Voir la voie** y mène.
- La liaison attend dans l'éditeur ; **Sauvegarder** l'écrit avec tout l'ensemble.

La partie **Boutons et voies** du modèle liste chaque commande, page par page, avec ses voies, ses valeurs en µs et ses autres effets (fonctions spéciales, phases de vol). Les valeurs sont calculées avec le mixage de la radio, manches en bas, au milieu et en haut.

**Plages pour le contrôleur de vol.** En bas de cette partie, un tableau donne, pour chaque voie à partir d'AUX1, la plage à saisir pour chaque état dans l'onglet Modes de Betaflight ou d'INAV. Il signale deux états trop proches, et les limites d'ELRS : CH5 transmet 2 positions ; de CH6 à CH11, 6 en mode Hybrid et 64 ou plus en mode Wide.

![Boutons et voies : chaque commande, sa voie et les plages](img/editor_links.jpg)

## Le contrôle au sol

La partie **Contrôle au sol** du modèle est une fiche à cocher, faite à partir du modèle lui-même : manches et trims, armement (comment armer, ce qui désarme, si l'armement est possible gaz en haut), interrupteurs et potentiomètres, chaque bouton d'EdgeTX Switcher, autres voies, perte de signal. Chaque ligne donne la valeur attendue en µs.

1. Retirez les hélices et ouvrez le moniteur de voies de la radio, ou l'onglet **Récepteur** de Betaflight.
2. Faites ce que dit la ligne et comparez ; cochez si cela correspond.
3. **Imprimer** donne la fiche sur papier.

Les coches sont gardées pour ce modèle, sur cet appareil. **Quand un réglage change, seules les lignes concernées sont à refaire** : elles se décochent et sont signalées en orange. Le panneau de contrôle rappelle où vous en êtes. Si des modifications ne sont pas encore sauvegardées, la fiche le dit : la radio n'a pas encore ces réglages.

> ⚠️ La fiche aide à ne rien oublier ; elle ne remplace pas l'essai réel sur la radio et le drone.

![La fiche de contrôle au sol](img/editor_ground.jpg)

## Lire tout un modèle EdgeTX

Le bouton **Modèle** de la barre du haut ouvre la page **Modèle** : tout le paramétrage d'un modèle EdgeTX, en clair, et les réglages de la radio. Sur cette page, le même bouton s'appelle **Boutons** : il ramène à la configuration des boutons, telle qu'elle était (Échap aussi) ; le modèle ouvert et ses modifications en attente restent là.

![Page Modèle : la voie CH5 et ce qui la commande](img/editor_model.jpg)

**Le modèle affiché** est celui de l'ensemble : le modèle EdgeTX qui porte le nom du paramétrage, dans le projet. Son nom et son fichier sont rappelés dans la barre du haut (sur ordinateur) et dans le panneau de contrôle. Il est montré **tel que la sauvegarde l'écrira** : ce qu'EdgeTX Switcher ajoute pour vos boutons (inters logiques, script, écran du widget…) y figure déjà, avec la marque « EdgeTX Switcher ». Le fichier `RADIO/radio.yml` de l'ensemble donne le type de chaque interrupteur (2 ou 3 positions, momentané) et le nom des potentiomètres. Pour ouvrir un autre modèle, ou importer celui de la radio, utilisez **Projet** de la barre du haut : c'est le même menu que sur la page Boutons.

**Les boutons de la barre du haut**, visibles même en bas de page :

- **Écriture / Lecture**, juste après le nom du modèle, un bouton à deux côtés ; les autres boutons sont dans le même ordre que sur la page Boutons. Le mode en cours est réduit à son initiale : **L** sur fond vert en Lecture, **E** (Écriture) en rouge qui clignote en Écriture. L'autre côté porte en entier le nom du mode qu'un clic choisit. Sur un téléphone, seules les deux initiales sont affichées. En **Lecture**, rien ne peut être changé ; l'**Écriture** permet de changer les inters logiques, les mixages, les entrées, les sorties, les courbes, les phases de vol, les variables globales, les fonctions spéciales, les écrans, les minuteurs, les réglages du modèle, les modules, les capteurs et les réglages de la radio (voir plus bas) ;
- **Annuler** et **Rétablir** : les mêmes que sur la page Boutons (voir [Annuler une modification](#annuler-une-modification)) ;
- **le contrôle** : coche verte si tout est en ordre, sinon le nombre de points à vérifier. Au survol, un résumé ; au clic, le détail : points à vérifier (chacun mène à sa partie), fichier et projet, modifications en attente, **réglages dont dépend le vol** (mode des manches, gaz, armement, module, failsafe, alerte des gaz), place utilisée et résultat du contrôle du format.

**Les parties**, à gauche, sont rangées par thème, chacune avec son pictogramme ; la partie affichée est sur fond orange. Sur un téléphone ou dans une fenêtre étroite, elles forment un bandeau de pictogrammes à faire défiler, où seule la partie affichée porte son nom.

| Thème | Partie | Contenu |
| --- | --- | --- |
| Essayer | TEST | Le modèle calculé comme la radio, en direct (voir plus bas). |
| | Contrôle au sol | La fiche à cocher avant de voler (voir [plus haut](#le-contrôle-au-sol)). |
| Commandes | Relier | Une commande de la radio reliée à un besoin, sans interrupteur logique à gérer (voir [plus haut](#relier-un-bouton-à-un-besoin)). |
| | Boutons et voies | Ce que chaque bouton d'EdgeTX Switcher envoie, et les plages du contrôleur de vol (voir [plus haut](#relier-les-boutons-aux-voies)). |
| | Inters physiques | Type et position de départ de chaque interrupteur ; chaque potentiomètre sous le nom de la radio (S1 et S2 sur la TX15), son type et ce qui l'utilise ; chaque trim et son réglage dans chaque phase de vol. |
| | Inters logiques | Chaque inter en une phrase, avec ses conditions (ET, durée, délai, persistant) et la liste de ce qui l'utilise. |
| Mixage | Entrées | D'où vient chaque entrée. |
| | Voies | Chaque voie avec ses lignes de mixage dans l'ordre de la radio. Sous chaque ligne, ce qui la commande : inters logiques, entrées, variables globales, jusqu'aux interrupteurs physiques. Exemple : CH5 ARM ← L9 (Sticky) ← L8 (SE↓ ET SF↓) ← L16 (Thr < −95). |
| | Sorties | Limites, neutre et inversion de chaque voie. |
| En vol | Phases de vol | Interrupteur de chaque phase et réglage de chaque trim (désactivé, propre ou celui d'une autre phase, valeur). |
| | Variables (GV) | Valeur de chaque variable globale dans chaque phase de vol. |
| | Fonctions (SF) | Ce que fait chaque fonction spéciale et ce qui la déclenche. |
| Réglages | Écrans | Les vues principales du modèle : disposition, widgets, et ce qu'EdgeTX affiche autour (barre du haut, mode de vol, curseurs S1 / S2, trims). |
| | Réglages modèle | Minuteurs, courbes, modules, capteurs et réglages du modèle. |
| | Réglages radio | Les réglages communs à tous les modèles, dont le thème de l'écran. |
| Fichier | Tout le fichier | Le contenu complet du fichier, tel qu'il est écrit, avec un filtre. |
| | Vérification | Le résultat des contrôles. |

Les numéros sont ceux de la radio et de Companion : L1 est le premier inter logique, CH1 la première voie, GV1 la première variable globale, SF1 la première fonction spéciale, I1 la première entrée, FM0 la phase par défaut. Une référence en bleu (par exemple **L9**) mène à l'élément.

**Une modification à la fois.** Quand un formulaire est ouvert (un mixage, un thème, un minuteur…), il se termine par **Valider** ou **Annuler**. D'ici là, les autres parties sont estompées et rien d'autre ne peut être fait : si vous cliquez ailleurs, un message en haut de la page nomme ce qui est en cours de modification et propose **Valider** et **Annuler**. Si une valeur est à corriger, il le dit.

![Un formulaire ouvert : le message qui demande de valider ou d'annuler](img/editor_model_wait.jpg)

### TEST

La partie **TEST** calcule le modèle comme la radio, toutes les 10 ms : bougez les manches (par leur curseur ou en faisant glisser leur dessin : l'un suit l'autre) et les potentiomètres S1 et S2 (double-clic pour revenir au centre), les interrupteurs (SA à SF selon leur type, SF momentané) et les trims. Vous voyez en direct chaque voie (en % et en µs), l'écran d'EdgeTX Switcher, la phase de vol, les inters logiques allumés et les variables globales.

**La même radio que la page Boutons.** Les interrupteurs **Footer**, **Audio**, **Armé** et **[Radio](#la-vraie-radio)** et le haut-parleur **[Bips](#les-bips)** sont les mêmes que sur la page Boutons, et tout ce que vous faites sur une page se retrouve sur l'autre, annonces comprises. Un réglage changé d'un côté agit aussitôt de l'autre, sans interrompre l'essai. **Tout au centre** remet les manches au centre ; **Remettre à zéro** repart comme à l'allumage du modèle (inters logiques persistants dans leur état enregistré, boutons à leur état de départ), sur les deux pages.

**Interrupteurs momentanés et trims.** SF et les deux boutons de chaque trim (− et +) agissent tant que vous appuyez. Le **cadenas** à côté garde l'appui, pour essayer plusieurs commandes ensemble ; **Tout relâcher** les libère tous. Afficher le menu Footer ferme le cadenas de l'interrupteur qui l'appelle. Les trims portent le nom de leur place sur la radio (T1 horizontal droit, T2 vertical droit, T3 vertical gauche, T4 horizontal gauche) et celui de leur manche. Ils sont dessinés à leur place : T3 et T2 entre les deux manches, T4 et T1 dessous. Leur valeur, ou « désactivé », s'affiche entre les deux boutons ; un appui maintenu se répète comme sur la radio, et un trim choisi dans `PAGE_PREV` / `PAGE_NEXT` tourne la page.

**Les boutons SW1 à SW6** agissent par les pages d'EdgeTX Switcher, comme sur la radio. Le cadre **EdgeTX Switcher** montre la page en cours (◀ ▶ pour tourner les pages) et ses six boutons ; un appui fait ce que fait le script : groupes RADIO ou EXCLU, boutons momentanés, inters logiques Sticky basculés, variables globales écrites (valeur active ou inactive), page tournée par la variable de compteur, boutons bloqués quand la radio est armée (verrouillage). Ce comportement a été vérifié avec le firmware compilé depuis ses sources (3360 états avec les appels du script). Sans le paramétrage de ce modèle, SW1 à SW6 se manipulent directement, et c'est indiqué. 

**Les scripts Lua** du modèle et de la radio sont exécutés 20 fois par seconde, comme sur la radio : ceux des [LEDs des manches](#les-manches-et-leurs-leds), des fonctions spéciales et des mixages. Leurs annonces s'entendent, et ce qu'ils changent (inters logiques, variables globales, sorties de mixage) agit sur l'essai. Un script absent ou en erreur est nommé sous les commandes.

![TEST : modèle armé, voies, écran et inters logiques en direct](img/editor_model_test.jpg)

Ce calcul est celui du firmware EdgeTX 2.12 : il a été comparé, état par état, au firmware compilé depuis ses sources, sur des modèles d'essai qui utilisent toutes les fonctions (inters logiques, phases de vol avec fondus, variables globales, entrées, courbes, mixages, délais et ralentis, sorties, fonctions Override et Adjust GV, minuteurs, bips, groupes de boutons, plateau d'hélicoptère). Ce qu'un script Lua reçoit de la radio a été comparé de la même façon : toutes les sources, toutes les positions, la description complète de deux modèles, 209 appels et 69 annonces. La télémétrie et l'écolage ne sont pas simulés (valeur 0, inter éteint), sauf ce que vous demandez dans **Télémétrie simulée** ; l'outil l'indique quand le modèle les utilise. Avant de voler, vérifiez toujours au sol, hélices retirées, sur la radio elle-même.

### Modifier les inters logiques

En **Écriture** (bouton de la barre du haut), vous pouvez modifier, ajouter ou supprimer les inters logiques du modèle. Rien n'est écrit tant que vous n'avez pas validé l'enregistrement.

![En Écriture : L16 modifié en attente, L9 en cours de modification](img/editor_model_edit.jpg)

- **Modifier** ouvre l'inter en clair : son type (valeur comparée à un seuil, deux valeurs comparées, deux conditions combinées, bascule Sticky, impulsion Edge, clignotant Timer, variation d'une valeur), puis ses éléments avec les mots de la radio (source, comparaison, valeur, interrupteur, durées), « et seulement si », le délai, la durée et, pour une bascule, Persistant. La phrase obtenue s'affiche pendant la saisie. **Valider** n'est possible que si tout est complet et dans les plages de la radio (un seuil va de −100 à 100 %, de −150 à 150 % pour une voie ; les durées proposées sont celles que la radio sait garder : 0,1 s jusqu'à 2 s, puis 0,5 s jusqu'à 60 s, puis 1 s jusqu'à 175 s).
- **Supprimer** retire l'inter ; s'il est utilisé ailleurs (voie, autre inter, fonction spéciale), ces utilisateurs sont nommés avant de confirmer.
- **+ Ajouter un inter logique** en crée un sur un numéro libre.
- Une modification validée est **en attente** : l'inter est marqué « modifié », « nouveau » ou « supprimé », et toutes les parties (Voies, TEST…) l'utilisent déjà, ainsi que la page Boutons. **Revenir à l'original** remet un inter comme dans le fichier ; **Tout abandonner** retire toutes les modifications en attente du modèle et de la radio (**Annuler**, en haut, les remet).
- Les inters pilotés par EdgeTX Switcher (bascule sans déclencheur) sont marqués **Lua** : les modifier change le comportement de vos boutons. Les inters qui utilisent la télémétrie se modifient pour l'instant dans Companion ou sur la radio.

Les modifications attendent dans l'éditeur, avec le rappel « pas encore sauvegardées ». **Voir** montre chacune avant et après, en phrases, avec ce qui l'utilise. **Sauvegarder** (ou Ctrl+S, ou le menu **Sauvegarder · Exporter**) les écrit avec tout l'ensemble, comme pour les boutons ; **Exporter une copie sous…** les écrit avec l'ensemble sur la radio ou une autre copie. Les versions du modèle, avant et après chaque écriture, sont gardées sur cet appareil : menu **Projet**, **Historique**.

Avant tout enregistrement, le fichier modifié est contrôlé : format EdgeTX de la radio respecté, fichier relu identique, chaque inter modifié relu tel que demandé, aucun autre réglage changé. Cette écriture a été contrôlée avec le firmware EdgeTX 2.12.5 compilé depuis ses sources : 2850 modifications (inters logiques, mixages, entrées, sorties, courbes, phases de vol, variables globales, fonctions spéciales) couvrant tous les choix proposés, chacune relue puis réécrite par le firmware à l'identique, à l'octet près. Avant de voler, vérifiez au sol sur la radio, hélices retirées.

### Modifier les mixages, les entrées, les sorties et les courbes

En **Écriture** (modèles EdgeTX 2.12) :

![Modification d'une ligne de mixage de CH1](img/editor_model_mix.jpg)

- **Voies** : chaque ligne de mixage a **Modifier**, **Supprimer**, **↑** et **↓** (ordre dans la voie) ; chaque voie a **+ Ajouter un mixage**, et **+ Ajouter un mixage** en haut ajoute une ligne sur la voie de votre choix. Le formulaire reprend les réglages de la radio : voie, opération (ajouter, multiplier, remplacer), source (avec inversion), poids et décalage (valeur ou variable globale), courbe (différentiel, expo, fonction ou courbe), interrupteur, phases actives, trim, délais, ralentis, avertissement et nom ;
- **Entrées** : mêmes boutons pour les lignes de chaque entrée, **+ Nouvelle entrée** ; le formulaire ajoute le nom de l'entrée, le côté (les deux, positif ou négatif) et le trim (aucun, celui du manche, ou un autre) ;
- **Sorties** : **Modifier** sur chaque voie, ou **Régler une autre voie…** : nom, minimum, maximum, sous-trim, centre PPM (µs), sous-trim symétrique, inversion. Les limites suivent le réglage « limites étendues » du modèle (100 % ou 150 %) ;
- **Réglages modèle** : **Modifier** sur chaque courbe, ou **+ Nouvelle courbe** (une droite de 5 points pour commencer) : nom, points répartis ou libres, nombre de points (2 à 17), lissée, valeur de chaque point et, pour des points libres, leur position. La courbe est dessinée pendant la saisie. Toutes les courbes partagent 512 points au plus, comme sur la radio.

Seules des valeurs complètes et dans les plages de la radio sont acceptées (« À compléter : … » sinon). Une voie, une entrée, une sortie ou une courbe modifiée est marquée « modifié » ; **Revenir à l'original** la remet comme dans le fichier. Les modifications attendent à part, comme pour les inters logiques : le TEST les utilise aussitôt, et **Voir** les montre avant et après.

Les mixages, entrées, sorties et courbes d'un modèle EdgeTX 2.10 ou 2.11 restent en lecture seule (c'est indiqué).

### Modifier les phases de vol et les variables globales

En **Écriture** (modèles EdgeTX 2.12) :

- **Phases de vol** : **Modifier** sur chaque phase, **Supprimer** (sauf FM0), ou **+ Ajouter une phase de vol**. Le formulaire reprend les réglages de la radio : nom, interrupteur (FM0, la phase par défaut, n'en a pas ; sans interrupteur, une autre phase n'est jamais active), fondus d'entrée et de sortie (0 à 25 s), et pour chaque trim : désactivé, utilisé comme inter 3 positions, trim propre à la phase (avec sa valeur), ou celui d'une autre phase, avec ou sans décalage propre. Supprimer une phase efface aussi ses valeurs des variables globales ;
- **Variables (GV)** : **Modifier** sur chaque variable, ou **Régler une autre variable…** : nom (3 caractères), unité (aucune ou %), précision (1 ou 0,1), minimum, maximum, affichage de la valeur sur la radio quand elle change, et la valeur dans chaque phase de vol : une valeur propre, comprise entre le minimum et le maximum, ou « = FMn », la valeur d'une autre phase.

Comme pour les autres parties, une modification attend à part, le TEST l'utilise aussitôt, et **Voir** la montre avant et après.

### Modifier les fonctions spéciales

En **Écriture** (modèles EdgeTX 2.12), la partie **Fonctions (SF)** propose **Modifier** et **Supprimer** sur chaque fonction, et **+ Ajouter une fonction spéciale** (sur le premier numéro libre). Le formulaire reprend les réglages de la radio :

- le **déclencheur** (interrupteur, inter logique, phase de vol, ON, One ; avec inversion). Une fonction sans déclencheur n'est pas gardée par la radio : il est donc obligatoire ;
- la **fonction** : toutes celles que la radio propose dans un modèle (Override, Trainer, Instant trim, Reset, Set timer, Adjust GV, Volume, Set failsafe, Play sound, Play track, Play value, Lua script, BG music, Vario, Haptic, SD logs, Backlight, Screenshot, Racing mode, No touch, Set main screen, Audio amp off, RGB leds, Push CS), avec une phrase qui dit ce qu'elle fait ;
- ses **paramètres**, avec les plages de la radio : voie et valeur, chrono et durée, variable globale avec son mode (valeur fixe, valeur d'une source, valeur brute, autre variable, augmenter / diminuer), source, son, fichier ou script (1 à 8 caractères), module, inter de fonction et durée, écran, intervalle ;
- la **répétition** pour les fonctions qui en ont une (une fois, une fois sauf au démarrage, toutes les 1 à 60 s ; en continu ou une fois pour un script) ;
- **Activée** : décochée, la fonction reste dans le modèle sans agir.

Les fonctions qu'EdgeTX Switcher garde lui-même (son script de pages et le verrouillage tactile) ne se modifient pas ici : elles se règlent depuis la page Boutons. Une fonction Adjust GV ou Override modifiée agit aussitôt dans le TEST. L'écriture des fonctions spéciales a été contrôlée avec le firmware EdgeTX 2.12.5 compilé depuis ses sources : 400 modifications, chaque type et chaque paramètre à ses limites, relues puis réécrites par le firmware à l'identique.

### Interrupteurs et potentiomètres : départ et noms

En **Écriture**, la partie **Inters physiques** permet de choisir, pour chaque interrupteur non momentané, la **position attendue au démarrage** : la radio avertit si l'interrupteur n'y est pas à l'allumage. Elle permet aussi de donner un **nom** de 3 caractères à chaque interrupteur et potentiomètre ; la radio l'affiche partout, pour tous les modèles. Le type d'un interrupteur (2 ou 3 positions, momentané) se règle sur la radio, car il dépend de la pièce montée.

### Écrans : la place du widget EdgeTX Switcher

Le widget EdgeTX Switcher exige tout l'écran : la disposition **Full screen** (`1 x 1`) avec la barre du haut seule, ou **App mode** (mode tactile). Si le mode de vol, les curseurs S1 / S2 ou les trims sont affichés sur son écran, la zone est plus petite et la radio affiche « Cet écran est à régler ».

- À chaque sauvegarde et à chaque copie, l'éditeur remet cet écran comme il faut : App mode si le mode tactile est réglé (`TOUCH = ON`), sinon Full screen avec la barre du haut seule ; un écran déjà en App mode est gardé. Si le modèle n'a pas d'écran pour les boutons, il est ajouté (voir [Installer EdgeTX Switcher sur la radio](#installer-edgetx-switcher-sur-la-radio)). Ce résultat a été réécrit à l'identique par le firmware.
- Dans la partie **Écrans**, chaque écran montre ses réglages. L'écran du widget y apparaît comme la sauvegarde l'écrira ; en **Écriture**, **Activer le mode tactile (App mode)** et **Quitter le mode tactile (1 x 1)** changent à la fois l'écran du modèle et le réglage `TOUCH` des boutons. Pour les autres écrans, cochez ou décochez la barre du haut, le mode de vol, les curseurs S1 / S2, les trims et le miroir : ils se règlent écran par écran, comme dans Companion.

### Modifier les minuteurs, les réglages du modèle, les modules et les capteurs

La partie **Réglages modèle** montre, en **Écriture**, un bouton **Modifier** sur chaque carte :

| Carte | Ce qui se règle |
| --- | --- |
| **Image du modèle** | une image de `/IMAGES`, ou une photo de l'appareil, recadrée à 192 × 114 points et enregistrée avec l'ensemble. La radio l'affiche dans la liste des modèles. |
| **Minuteurs 1 à 3** | mode (en marche, gaz au-dessus du ralenti, proportionnel aux gaz, démarrage à la première activation…), interrupteur, durée (`m:ss` ; `0:00` = chronomètre), sens d'affichage, bip chaque minute, compte à rebours (silencieux, bips, voix, avec vibration) et son début (5 à 30 s), mémorisation, nom. **Supprimer** arrête un minuteur. |
| **Réglages du modèle** | limites et trims étendus, affichage et pas des trims, trim des gaz au ralenti seulement, gaz inversés, alerte des gaz (et sa position), alerte de télémétrie, alerte des potentiomètres, filtre anti-tremblement. |
| **Écolage (modèle)** | mode (maître, élève, prise écolage, Bluetooth, module externe…), première voie, nombre de voies. |
| **Alertes de signal faible** | seuils d'alerte faible et critique (la critique doit être plus basse). |
| **Module interne / externe** | première voie, nombre de voies (jamais au-delà de CH32), armement par la voie 5 (CH5) ou par un interrupteur pour un module CRSF / ELRS. **Failsafe** : proposé seulement pour les modules dont la radio l'envoie (FrSky, FlySky, module multiprotocole), avec une ligne par voie en positions choisies. **Avec ELRS ou Crossfire, le failsafe ne se règle pas dans la radio** : il se règle dans le récepteur et dans le contrôleur de vol (Betaflight). Le type de module se choisit sur la radio. |
| **Capteurs de télémétrie** | nom (4 caractères), décimales, enregistrement dans les journaux, valeur gardée à l'extinction, filtre, décalage automatique, valeurs positives seulement. **Supprimer** retire un capteur qui n'existe plus ; la radio le retrouve à la prochaine découverte s'il existe toujours. |

Seules les valeurs que la radio peut garder sont acceptées ; une valeur impossible est nommée et **Valider** reste grisé. Comme les autres modifications, elles attendent dans l'éditeur, le TEST les utilise, **Voir** les montre avant et après (seules les valeurs qui changent), et **Sauvegarder** les écrit avec l'ensemble. Seules les lignes des valeurs changées sont modifiées dans le fichier.

> ⚠️ Après un changement d'armement ou de failsafe, faites un essai au sol, hélices retirées.

### Les réglages de la radio

La partie **Réglages radio** montre les réglages de la radio elle-même (`RADIO/radio.yml`), communs à tous les modèles, et la radio (type, version d'EdgeTX, mode des manches, thème, modèle sélectionné). En **Écriture** :

- **Thème de l'écran** : les couleurs et l'image de fond de la radio. Choisissez un thème du projet (dossier `THEMES`), ou **Créer un thème à partir d'une photo…** : un fichier de l'appareil ou une image du projet, à placer et à agrandir au format de l'écran, avec un nom et les couleurs d'un thème existant. Le nouveau thème est écrit avec l'ensemble ;
- **Réglages généraux de la radio** : son (bips, volume général, volumes des bips, des annonces, du vario et de la musique, durée des bips), vibreur (mode, force, durée), démarrage et langue (pas d'annonce au démarrage, pas de vibration à l'allumage et à l'extinction, langue des annonces), écran (rétroéclairage, extinction après quelques secondes), alertes et batterie (seuil de batterie, alerte d'inactivité, alertes « son coupé », de signal et d'écolage à l'extinction, pile de l'horloge), divers (fuseau horaire, unités impériales, identifiant du propriétaire) ;
- **Écolage (radio)** : pour chaque manche du maître, la voie de l'élève qui le commande, son action (désactivé, ajoute, remplace) et son poids.

![Choisir ou créer le thème de l'écran](img/editor_theme.jpg)

Le mode des manches et l'étalonnage se règlent sur la radio. L'étalonnage d'une radio n'est jamais remplacé. Les réglages changés sont écrits avec l'ensemble, dans `RADIO/radio.yml`, avec sa somme de contrôle recalculée : la radio accepte le fichier à son démarrage.

**Vérification par le firmware.** 2300 changements de ces réglages, positions de départ, noms et image compris (minuteurs, réglages du modèle, écolage, alertes, modules, failsafe, capteurs, réglages de la radio et écolage de la radio, chaque valeur à ses limites) ont été relus puis réécrits par EdgeTX 2.12.5 compilé depuis ses sources : les fichiers sont identiques à l'octet près.

**Contrôles :**

- le fichier est comparé, réglage par réglage, au format d'EdgeTX pour la radio (versions 2.10, 2.11 et 2.12, toutes les radios) ; le résultat s'affiche dans le panneau du bouton de contrôle ;
- le fichier est relu puis réécrit selon les règles de la radio : le résultat doit être identique à l'octet près ;
- la somme de contrôle de `RADIO/radio.yml` est recalculée ;
- les remarques utiles sont signalées : inter logique utilisé mais absent, inter logique qui utilise un inter calculé après lui (son effet arrive un cycle plus tard, quelques millisecondes).

Pour une autre version d'EdgeTX, le contenu est affiché sans contrôle du format, et c'est indiqué.

## Les profils prêts à l'emploi

Les profils sont proposés dans **Nouveau projet**, dans **Nouveau modèle**, et quand un modèle n'a pas encore de paramétrage. Il y en a 15 : quad Betaflight, tinywhoop, cinewhoop, longue portée GPS, avion et aile volante INAV, drone ArduPilot (6 modes de vol), avion RC classique, planeur, hélicoptère, voiture, bateau, crawler, drone de prise de vues, et un profil vide.

![Les profils](img/editor_profiles.jpg)

Une question suit : la voie d'armement pour le verrouillage, et son sens. Les pages et les boutons sont alors créés :

- chaque **groupe de choix** (par exemple ANGLE, HORIZON, ACRO) pilote une **variable globale**, avec une valeur par bouton ;
- chaque **bouton seul** (par exemple BEEPER) pilote un **inter logique** ;
- les numéros évitent ceux qu'utilise déjà le modèle du projet.

Un récapitulatif liste les sorties à relier. Si le modèle EdgeTX est dans le projet, **Relier automatiquement…** les envoie sur les voies libres (voir [Relier les boutons aux voies](#relier-les-boutons-aux-voies)). Sinon, dans EdgeTX : un mixage de source MAX et de poids GVn pour une variable globale, un mixage MAX activé par Ln pour un inter logique. Réglez ensuite les plages dans Betaflight, INAV ou ArduPilot.

> Jusqu'à la version 0.12.0, cette page conseillait un mixage de *source* GVn à 100 %. Ce réglage n'envoie qu'environ 10 % de la valeur : si vous l'avez utilisé, remplacez-le par un mixage de source MAX et de poids GVn.

Aucun profil ne place l'armement ou la coupure moteur sur un bouton de l'écran : ils restent sur des inters physiques.

## Les historiques

Le menu **Projet** a un choix **Historique**, avec trois façons de revenir en arrière :

| | |
| --- | --- |
| **Paramétrage EdgeTX Switcher** | Une version datée du paramétrage à chaque ouverture, chaque sauvegarde et chaque mise à jour depuis la radio. |
| **Modèle EdgeTX** | Le modèle avant et après chaque écriture. **Reprendre** le remet dans l'éditeur (rien n'est écrit avant **Sauvegarder**) ; **Télécharger** le récupère en fichier. |
| **Copies automatiques** | Les fichiers remplacés par les 5 dernières écritures dans le projet, modèle et réglages de la radio compris. Choisissez une date : la liste des fichiers s'affiche, puis **Remettre ces fichiers** les écrit. L'étalonnage actuel de la radio est gardé. |

Pour le paramétrage :

![L'historique d'un fichier](img/editor_history.jpg)

- Jusqu'à **100 versions** par fichier sont gardées, et aucune n'est supprimée avant un an.
- **Charger** rouvre une version ; **Télécharger** la récupère en fichier.
- Un travail non enregistré est gardé en brouillon, modèle et réglages de la radio compris, même si le téléphone ferme l'application : il vous est proposé à l'ouverture suivante.

L'historique est conservé sur l'appareil, dans le navigateur ou l'application utilisés.

### Changer d'appareil

Chaque appareil, et chaque façon d'ouvrir l'éditeur, garde ses propres réglages et son propre historique. Pour les transporter :

1. sur l'ancien appareil : **Projet > Historique > Paramétrage EdgeTX Switcher > Exporter l'historique**, et **Réglages de l'outil > Exporter** ;
2. sur le nouveau : importez ces deux fichiers.

Vos projets se transportent avec une **Sauvegarde complète (.tar.gz)** : sur le nouvel appareil, elle est le point de départ d'un nouveau projet.

## Le journal

L'engrenage ⚙️, tout à droite de la barre du haut, ouvre un panneau sur toute la page ; il devient alors une croix, qui le referme. En haut du panneau : la **langue** de l'éditeur, le livre 📖 (les manuels en ligne, dans cette langue) et la clé 🔧 ([les réglages de l'outil](#les-réglages-de-loutil)). En bas à gauche : la version de l'éditeur.

Au milieu, le **journal** : chaque message de l'éditeur, chaque question avec la réponse choisie, et les fichiers ouverts, datés et en lecture seule, les plus récents en bas. Les échecs sont en couleur. Les 1 000 dernières lignes sont gardées sur l'appareil ; **Copier** les met dans le presse-papiers, **Vider le journal** les efface après confirmation.

![Le journal](img/editor_journal.jpg)

## Quitter

La croix **✕** de la barre du haut, sur la page Boutons et sur la page Modèle, ferme l'ensemble ouvert et revient à l'écran d'accueil.

Sur un ordinateur, le petit pictogramme de sortie, tout à droite de la barre du haut, ferme l'éditeur. Il n'existe pas sur téléphone ni sur tablette : Android et iOS gardent l'application en mémoire, et leur propre geste de fermeture fait mieux.

L'éditeur demande toujours confirmation avant de fermer un ensemble ou de quitter, même quand tout est sauvegardé. La touche Retour d'un téléphone et la croix de la fenêtre la demandent aussi. Si quelque chose n'est pas sauvegardé, la question est **Abandonner les modifications ?** : **Rester** (le choix proposé) vous laisse sur la page pour sauvegarder ; **Quitter sans sauvegarder** ferme l'éditeur, et ces modifications sont perdues. Si le navigateur ne laisse pas la page se fermer elle-même (un onglet ordinaire), un message le dit : fermez l'onglet. Quand vous fermez la fenêtre par sa propre croix, la question est celle du navigateur, dont le texte ne peut pas être changé.

## Les réglages de l'outil

L'engrenage ⚙️, tout à droite de la barre du haut, puis la clé 🔧 ouvrent les réglages de l'éditeur, sur toute la page ; à la place de la clé, une flèche revient au panneau ; à droite, la croix ramène à la page de départ. Le livre 📖 ouvre la documentation de la même façon. Ils ne changent rien au fichier de la radio. L'aide de chaque partie est derrière le **?** placé à côté de son titre. En bas, ils indiquent la version de l'éditeur et celle d'EdgeTX Switcher qu'il installe ; le même texte s'affiche en survolant le nom de l'outil, en haut à gauche, et dans le journal. Dessous : l'adresse de la page officielle et **Signaler un problème** (voir [Signaler un problème](#signaler-un-problème)).

Les réglages sont repliés par thème. Touchez une ligne pour l'ouvrir ; ce qui est choisi est écrit au bout. La croix en haut à droite ferme la fenêtre des réglages, comme toutes les autres fenêtres.

- **Affichage** : langue, réglages affichés, grands caractères, aides, fond d'écran de l'aperçu ;
- **Radio et tailles d'écran** : la radio de l'aperçu, la forme de ses boutons, l'aperçu sur toutes les tailles d'écran ;
- **Annonces vocales** ;
- **Projet et fichiers** : dossier du projet, texte du fichier, sauvegarde de ces réglages ;
- **Aide et documentation** : manuels, visite guidée, raccourcis clavier, journal, signalement d'un problème ;
- **Version de l'outil**.

| Réglage | Rôle |
| --- | --- |
| 🌐 **Langue de l'outil** | Langue de l'éditeur : 14 langues, les mêmes que celles du script de la radio et des manuels (aussi dans la liste en haut à droite). Au premier démarrage, c'est celle de l'appareil. L'arabe s'écrit de droite à gauche. La langue des messages de la radio se règle dans les réglages généraux du fichier. |
| 🧩 **Réglages affichés** | **Complet** : tous les réglages. **Simplifié** : voir [ci-dessous](#laffichage-simplifié). |
| 👓 **Grands caractères**, **Aides toujours visibles** | Deux interrupteurs, pour tout l'éditeur. La visite guidée et la liste des raccourcis clavier sont dans **Aide et documentation**. |
| 🔘 **Forme des boutons sous l'écran** | Chaque forme est montrée par son dessin : ronds, carrés, rectangles, rectangles verticaux, flèches ou fourches. L'option **Espace au centre** laisse un petit espace entre les deux moitiés de la rangée (3 et 3 boutons, ou 2 et 2 sur une radio à 4 boutons), pour toutes les formes. L'exemple montre le résultat. Choisir une radio règle la forme et l'espace comme sur ses boutons, quand ils sont connus ; vous pouvez les changer ensuite. |
| 💾 **Dossier du projet** | Où est le projet ouvert, et **Changer** pour en ouvrir un autre. Il sert aussi aux annonces et aux fonds d'écran. |
| 🔊 **Annonces vocales** | Active les annonces en TEST et règle leur volume. |
| 🖼️ **Fond d'écran de l'aperçu** | Au départ, l'image de fond du thème choisi dans la radio (`RADIO/radio.yml`), lue dans le dossier `THEMES` du projet ; si ce thème n'y est pas, l'image d'EdgeTX, comme sur la radio. Une ligne dit laquelle est affichée. Vous pouvez choisir une autre image, ou aucune, pour juger la lisibilité des textes. Les images de la carte SD sont lues après l'ouverture des réglages, puis gardées : sur un téléphone, la liste peut mettre quelques secondes à se remplir la première fois. |
| 📐 **Radio et tailles d'écran** | La radio de l'aperçu : 20 radios, une par ligne, rangées par marque. À l'ouverture d'un projet, elle est reconnue par ses réglages (`radio.yml`) ; une TX15 et une TX15 MAX y sont identiques, votre choix est gardé. Vous pouvez choisir une autre radio que celle des fichiers ouverts, pour voir la page dessus : elle est dessinée tout de suite, sur la page Modèle aussi, elle reste choisie à la prochaine ouverture, et une ligne permet d'en revenir. Les interrupteurs que les fichiers ouverts n'ont pas sont dessinés et nommés, en gris. **Voir l'aperçu sur toutes les tailles d'écran** montre la page sur les quatre tailles d'écran d'EdgeTX (dessinées seulement quand vous l'ouvrez). |
| 📤 **Sauvegarder ces réglages** | Exporte ou importe les réglages de l'outil, pour un autre appareil. |
| 🔄 **Version de l'outil** | **Rechercher une mise à jour** : seulement quand vous appuyez sur ce bouton, l'éditeur demande à sa page officielle le numéro de la dernière version ; rien d'autre n'est envoyé. Si une version plus récente existe, **Mettre à jour maintenant** l'installe et redémarre l'éditeur (votre travail en cours est gardé). Une copie hors ligne (zip) renvoie à la page de téléchargement. |

### L'affichage simplifié

L'affichage **Simplifié** montre les réglages courants et replie les autres. Il se choisit dans les réglages de l'outil, et reste choisi sur cet appareil.

- **Page Boutons** : dans chaque cadre, les réglages les moins courants sont sous une seule ligne, **Options avancées**. La ligne nomme ceux que votre fichier utilise ; un clic les ouvre.
- **Page Modèle** : dix parties sont affichées. **Plus de parties** ouvre les autres (inters logiques, entrées, mixages, sorties, phases de vol, variables, fonctions spéciales, tout le fichier). Une partie qui contient une modification en attente reste affichée.

Rien n'est retiré ni changé dans vos fichiers, et un point à vérifier dans un réglage replié l'ouvre.

## Raccourcis clavier

| Touche | Action |
| --- | --- |
| Ctrl+S | Sauvegarder |
| Ctrl+Maj+S | Exporter une copie sous… |
| Ctrl+O | Menu Projet |
| Ctrl+Z / Ctrl+Y | Annuler / rétablir (pages Boutons et Modèle) |
| Ctrl+, | Réglages de l'outil |
| E / T | Mode EDITION / TEST |
| PageUp / PageDown | Page précédente / suivante |
| 1 … 6 | EDITION : choisir SW1 à SW6 ; TEST : appuyer |
| ← → | TEST : page précédente / suivante ; sur une plage choisie : valeur précédente / suivante |
| F | TEST : afficher le menu Footer |
| V | Ouvrir la vérification |
| H | Historique |
| Entrée | Valider le regroupement en cours |
| Échap | Fermer, désélectionner, annuler le regroupement en cours |
| ? | Liste des raccourcis |

Sur Mac, Ctrl correspond à la touche ⌘.

## Mettre à jour, désinstaller

**Mettre à jour l'application.** Installée depuis la page de l'éditeur, elle se met à jour toute seule, lors d'une ouverture avec Internet. Avant chaque écriture (Sauvegarder, Exporter, Sauvegarde complète), elle vérifie aussi qu'elle est la dernière version, et propose la mise à jour si besoin, sans perdre votre travail. Pour vérifier tout de suite, utilisez **Rechercher une mise à jour** dans les réglages de l'outil. Les nouvelles versions sont sur la [page de téléchargement](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest). Installée depuis le fichier zip : remplacez `index.html` dans le dossier de l'application par la nouvelle version, lancez une fois le lanceur, puis ouvrez l'application. Vos réglages et votre historique sont conservés.

**Désinstaller.** Dans l'application, ouvrez le menu ⋮ puis **Désinstaller** (sur téléphone : appui long sur l'icône, puis **Désinstaller** ou **Supprimer**). Si vous aviez utilisé le fichier zip, supprimez aussi son dossier. Les fichiers de vos modèles sur la radio ne sont pas touchés.

## Questions fréquentes

**Faut-il une connexion Internet ?** Non pour travailler : l'éditeur fonctionne entièrement sur votre appareil, et le script EdgeTX Switcher qu'il installe est celui qu'il contient. Avant d'écrire, il lit seulement sur Internet le numéro de sa dernière version, pour se mettre à jour au besoin ; rien n'est envoyé. Sans connexion, il écrit quand même et le dit. La page Annonces télécharge aussi son moteur vocal, une seule fois et à votre demande ; vos annonces ne sont pas envoyées.


**Mon fichier n'apparaît pas sur la radio.** Vérifiez qu'il est dans `/SCRIPTS/SWPAGE/`, qu'il porte le nom exact du modèle, puis redémarrez la radio.

**« Sauvegarder » est grisé.** Aucun projet n'est ouvert : créez-en un, ou ouvrez-en un.

**Le modèle de la radio n'est pas celui de l'éditeur.** Utilisez **Projet > Mettre à jour depuis la radio** : l'ensemble de la radio est écrit aussitôt dans le projet, qui est alors identique à la radio.

**La copie sur la radio signale une différence sur `radio.yml`.** L'éditeur montre chaque réglage qui diffère. Si la radio a des réglages plus récents (fond d'écran, annonce de démarrage…), choisissez **Garder les réglages de la destination**, ou importez d'abord depuis la radio. Si seuls la façon d'écrire le fichier diffère, c'est dit et rien n'est écrit.

**Mon dossier n'est pas reconnu.** Choisissez la racine de la carte, celle qui contient `MODELS` et `SCRIPTS`. Sur la radio branchée en USB, c'est le lecteur lui-même. Un projet demande une structure de radio reconnue ; pour une copie, un autre dossier peut être utilisé quand même.

**Où sont les anciennes versions remplacées sur la radio ?** Dans `/SCRIPTS/SWPAGE/BACKUP/` de la carte, en archives `.zip` (les 5 dernières). Pour les remettre : **Projet > Historique > Copies automatiques**.

**L'éditeur dit qu'une écriture ne s'est pas terminée.** La radio a été débranchée ou l'application fermée pendant une écriture. Choisissez **Remettre comme avant**, puis refaites la sauvegarde.

**Mes trims servent au pilotage : l'éditeur peut-il les désactiver ?** Non, sauf ceux que votre fichier nomme pour tourner les pages ou afficher le menu Footer, et la confirmation l'annonce. Jusqu'à la version 0.12.0, un fichier sans ligne `PAGE_PREV` / `PAGE_NEXT` désactivait aussi le trim des ailerons à la sauvegarde. Pour le remettre : partie **Phases de vol** du modèle, en Écriture, **Modifier** la phase, puis choisissez « propre » pour ce trim.

**L'historique a disparu.** Il est propre à chaque navigateur et à chaque façon d'ouvrir l'éditeur. Ouvrez l'éditeur comme d'habitude, ou importez un historique exporté.

**Puis-je encore modifier le fichier à la main ?** Oui. L'éditeur conserve vos commentaires et ne réécrit que les lignes modifiées. Le [manuel d'utilisation](MANUAL.md) décrit chaque ligne du fichier.

## Signaler un problème

Les problèmes, questions et idées s'écrivent sur la page du projet, sur GitHub : [github.com/edgetx-switcher/edgetx-switcher.github.io/issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues). Un compte GitHub gratuit est nécessaire. Écrivez en **français ou en anglais**.

1. Dans l'éditeur, ouvrez la roue dentée ⚙️ > 🔧, puis **Signaler un problème**.
2. Appuyez sur **Copier les informations** : les numéros de version, le navigateur et le journal sont copiés. Ils contiennent les noms de vos fichiers et de vos modèles, rien d'autre.
3. Appuyez sur **Ouvrir GitHub**, choisissez le type de signalement, décrivez ce que vous avez fait, ce que vous attendiez et ce qui s'est passé, puis collez les informations.

L'éditeur n'envoie jamais rien lui-même : c'est vous qui choisissez ce que vous publiez. Les signalements sont publics : n'y mettez rien de personnel. Joindre votre fichier de paramétrage (`/SCRIPTS/SWPAGE/<modèle>.txt`) ou une photo de l'écran aide souvent.

## Historique des versions

| Version | Apports |
| --- | --- |
| 0.26.3 | **Annonces** : sur un petit écran en grands caractères, le texte d'un bouton passe à la ligne au lieu de dépasser. |
| 0.26.2 | **Annonces** : le nom de l'annonce vient en premier ; **Se prononce** est dit tel quel. **Copier partiellement une annonce** demande une seule fois ce que dit l'annonce choisie, puis affiche son texte entièrement sélectionné. Le début et la fin du passage gardé se règlent plus loin, au pas de votre choix. Une prise dont le début manque est refaite toute seule. |
| 0.26.1 | **Annonces** : **Copier partiellement une annonce** garde le passage choisi d'une annonce existante, tel quel, et dit seulement le reste ; ses deux limites se règlent. Les noms se limitent à 8 caractères. **Export** : la version d'EdgeTX affichée est celle du firmware de la radio, et non plus celle des fichiers de la carte SD. |
| 0.26.0 | **Annonces** : une page crée des annonces à partir d'un texte, avec la voix d'un dossier d'annonces ou une voix libre fournie ; pauses, insistance, hauteur, vitesse et volume réglables ; trois prises à chaque fois. Tout se fait sur l'appareil ; le moteur vocal est téléchargé une fois. **Mes annonces…** donne une de ces annonces à un bouton. |
| 0.25.1 | **Installer plus facilement** : ouverte depuis Facebook, Messenger ou une autre application, la page d'accueil dit comment passer dans le navigateur, d'où l'éditeur s'installe ; quand le navigateur ne propose pas de bouton, elle mène au manuel. **Manuels** : l'installation se fait avec l'éditeur, du début à la fin ; l'installation à la main est dans une annexe. |
| 0.25.0 | **Installation faite par l'éditeur** : l'écran des boutons est ajouté à la place que vous choisissez, avec l'indicateur de page et l'indicateur AUDIO ON / OFF dans la barre du haut ; s'il manque de la place, un élément de la barre se retire d'un toucher. Avant d'écrire, l'éditeur lit la radio : il corrige ce qui empêcherait EdgeTX Switcher de démarrer, ou dit quoi changer et n'écrit rien. À la fin, il dit sur quel écran sont les boutons. **Nouveau modèle**, **Renommer** et choix **ajouter ou remplacer** à l'export. **Nouveau projet** étape par étape, dans un dossier vide. Nouvelle partie **Contrôleur de vol** : les réglages à saisir dans Betaflight, INAV, ArduPilot ou Rotorflight, avec leurs planches à imprimer. **Fond d'écran** de l'aperçu trouvé comme le fait la radio. |
| 0.24.0 | **Projets** : l'éditeur travaille toujours sur une copie locale des fichiers de la radio, jamais directement dedans. **Nouveau projet** en crée un en trois étapes, à partir de la radio, d'un dossier ou d'une sauvegarde : structure de départ, modèle et paramétrage, dossier du projet. Un projet réunit toujours la structure, le modèle EdgeTX et le paramétrage ; s'il en manque un, l'éditeur propose de le créer. Page d'accueil réduite à **Reprendre**, au dossier du projet et à **Nouveau projet**. **Chemin complet** du projet, donné une fois et affiché partout. Menu **Projet** : changer de projet ou de modèle, nouveau projet, mise à jour depuis la radio, historique. **Sauvegarde complète** : toujours toute la structure, et elle redevient un projet. **iPhone, iPad, Firefox** : projets gardés dans l'application. **Boutons** : les valeurs et les titres des groupes prennent toute la place disponible, sans être coupés. **Betaflight** : le choix PID1 à PID3 s'appelle **Profil de taux (rates)**. |
| 0.23.0 | **Page d'accueil refaite** : une question, deux réponses, **Dans ma radio** ou **Déjà sur cet appareil**. **Copie de la radio** guidée en trois étapes : fichiers copiés, relus et comparés ; une copie existante n'est jamais remplacée. **Reprendre**, tout en haut, rouvre tout en une touche, y compris les modifications pas encore sauvegardées ; ouvrir autre chose demande d'abord ce qu'il faut en faire. **Démo isolée** : rien n'est enregistré, vos fichiers et vos réglages reviennent tels quels en la quittant. **Sur quoi vous travaillez** : le modèle, son dossier et « sauvegardé » ou « non sauvegardé » toujours visibles, aussi sur téléphone. |
| 0.22.3 | **Réglages de l'outil et documentation** : les deux s'ouvrent sur toute la page. Une flèche, à la place exacte de la clé ou du livre, revient à la page précédente ; la croix, à droite, ramène directement à la page de départ (Boutons ou Modèle). **Groupes** : quand un groupe est un choix (un profil de réglages), un bouton se règle par le nom du choix (PIDMIN, PIDMID, PIDMAX) et non par une valeur en µs ; deux boutons échangent leurs choix, le nom peut être changé, la valeur exacte est sous les réglages avancés. Sur les petits téléphones, les valeurs ne se touchent plus. **EdgeTX 2.12.6** : format des fichiers vérifié sur les sources (inchangé pour les radios déjà connues), RadioMaster GX10 ajoutée, nouvel arrêt des trims étendus dans le TEST. |
| 0.22.2 | **Lumières** : la lumière d'une touche est toujours celle de ce que l'écran dessine ; une touche à impulsion reprend sa couleur dès qu'elle est relâchée, même si autre chose bouge à l'écran. **Réglages de l'outil** (clé) : ils s'ouvrent sur toute la page, et leur croix prend exactement la place de la clé ; les fermer ramène au panneau de l'engrenage. **Groupes** : sous un bouton, le nom de sa ligne dans le modèle (PIDMIN, PIDMID, PIDMAX…) au lieu d'une impulsion en µs, en caractères plus petits ; l'impulsion reste dans le curseur et dans la bulle d'aide. **Grands écrans** : la page Modèle utilise toute la largeur : cartes côte à côte, radio plus grande dans **Relier**, tout le TEST d'un seul coup d'œil. |
| 0.22.1 | **Adresse d'essai** (`#demo`) : l'exemple s'ouvre avec un vrai modèle de drone ; les valeurs des boutons, **Relier**, les manches et toute la page Modèle s'essaient sans radio. Sans réglages de radio, le modèle est lu pour la radio choisie dans l'éditeur. |
| 0.22.0 | **L'engrenage** ouvre aussitôt un seul panneau sur toute la page : le journal, les langues, les manuels (livre) et les réglages (clé) ; il devient la croix qui le referme. Le bouton qui ferme le fichier a son propre dessin. **Groupes** : ce que commande un groupe est écrit sur sa bulle, et la valeur de chaque bouton sous lui, réglée par un curseur, sur la page Boutons et dans **Relier**. Un bouton ajouté à un groupe prend son réglage avec une valeur proposée ; sorti, il est libre ; remis, il retrouve sa valeur, même après la fermeture de l'éditeur ; les lignes du modèle suivent, et **Annuler** défait tout en une fois. **Adresse d'essai** : `https://edgetx-switcher.github.io/#demo` ouvre l'exemple en TEST. |
| 0.21.4 | **Groupes** : sortir un bouton de son groupe ne provoque plus l'erreur « GV déjà utilisée » ; sa valeur attend et revient avec lui. **Footer** : aucun onglet, aucune page ne change plus son interrupteur, le même sur les pages Boutons et Modèle. **TEST** de la page Modèle : les touches du menu Footer sont à leur place, cases vides comprises. **Toutes les fenêtres** ont une croix en haut à droite, toujours visible. **Téléphone** : une fois confirmé, Quitter ferme vraiment l'éditeur, sans le message noir. |
| 0.21.3 | **EDITION / TEST** est dans la barre du haut sur tous les écrans, avec l'aspect et la place d'Écriture / Lecture de la page Modèle (**E** / **T** sur un téléphone). La barre du haut reste toujours visible sur la page des boutons aussi. |
| 0.21.2 | **Petits écrans** : les réglages de l'outil restent dans leur fenêtre ; sur un téléphone tenu droit, EDITION / TEST est le bouton **E** / **T** de la barre du haut, les pages de **Relier** ne montrent que leur numéro et **Tous** remplace « Tous les liens » ; les noms des touches ne sont plus coupés. Dans les 14 langues, les textes tiennent dans leurs boutons, grands caractères compris. Corrigé : sur téléphone, toucher une commande sur **Relier** ne peut plus actionner en même temps le bouton qui vient prendre sa place. |
| 0.21.1 | **Relier** : un câble lâché sur la flèche au bout d'une carte est relié comme sur son nom. |
| 0.21.0 | L'éditeur parle les **14 langues** de la radio et des manuels ; l'arabe s'écrit de droite à gauche. **Manuels en ligne**, dans la langue de l'éditeur, ouverts depuis la barre du haut, les réglages et l'aide de chaque réglage. **Relier** : la commande qui coupe les annonces est reliée à chaque réglage qu'elle fait taire et s'essaie avec lui ; les mots des besoins disent ce qui se passe vraiment (**Buzzer** : sonne ou arrêté ; **Puissance vidéo (mode PIT)** : puissance minimale ou normale). En TEST, les noms du tableau d'état ne sont plus joués : une annonce ne s'entend plus deux fois. **Réglages de l'outil** repliés par thème. **✕** ferme l'ensemble sur la page Modèle aussi ; fermer et quitter demandent toujours confirmation. |
| 0.20.0 | **Relier** dit exactement ce que fait le modèle : valeur, texte et annonces de chaque position, calculés par le mixeur ; rôle de chaque position d'une commande ; carte **Couper les annonces**. **Scripts Lua du modèle**, quel qu'en soit l'auteur : lus, essayés, leurs annonces placées sur les commandes, exécutés dans **TEST**, copiés avec leurs sons. Une voie dont le nom convient à plusieurs fonctions (`OSD`, `LED`) est reconnue à ses valeurs, ou demandée. Profils de LEDs de Betaflight et écrans d'OSD d'INAV ajoutés aux besoins. Groupes de boutons de la radio, boutons des modèles EdgeTX 2.10 et 2.11, plateau d'hélicoptère et capteurs utilisés comme interrupteurs simulés comme sur la radio. Une fonction spéciale écrite par une ancienne version d'EdgeTX n'est plus montrée comme désactivée. Manuels traduits dans les 14 langues de la radio. |
| 0.19.2 | **Relier** : une commande qui coupe au lieu d'activer est reconnue et signalée par **OFF**, sur l'écran, dans l'essai et sur les planches. Les 20 radios sont redessinées d'après les manuels des fabricants : contours, interrupteurs d'épaule, curseurs des flancs, boutons plats, molettes, et une vue de dos pour les commandes placées derrière. |
| 0.19.1 | **Relier** : les interrupteurs d'épaule sont dessinés là où tombent les doigts, les câbles passent au-dessus de la rangée d'interrupteurs au lieu de la traverser. Les planches s'enregistrent en un seul PDF vectoriel. Une limite de gaz montre les gaz vraiment envoyés. Une radio choisie dans les réglages apparaît tout de suite, sur la page Modèle aussi, et reste choisie à la prochaine ouverture ; tous ses interrupteurs, potentiomètres et trims sont dessinés et nommés, même ceux que les fichiers ouverts n'ont pas. |
| 0.19.0 | **Relier** refait : la radio dessinée avec ses commandes à leur place (20 radios), trims et LEDs des manches compris, une page par page de boutons, un câble différent par lien, les positions écrites (`SB↓ + SF↓`), seuls les câbles de ce qui est choisi. Les réglages faits à la main se changent sur place, sans toucher au reste. Bips, annonces, vibreur et LEDs par position ; potentiomètre vers le haut ou vers le bas ; boutons créés sur les touches libres. **Planches à imprimer**, en couleurs ou en gris. Le fond de l'aperçu est celui du thème de la radio, sans réglage. |
| 0.18.0 | **Relier un bouton à un besoin** : nouvelle partie de la page Modèle. Une commande de la radio est reliée par un câble à ce qu'elle doit faire (plus de 60 besoins pour drone, avion, planeur, hélicoptère, voiture et bateau, avec Betaflight, INAV, ArduPilot, Rotorflight ou sans contrôleur) ; l'éditeur écrit les interrupteurs logiques, les mixages et les entrées, donne la ligne à régler dans le contrôleur de vol et laisse essayer aussitôt. Sécurités en mots, armement vérifié avec le firmware. Les réglages faits à la main sont reconnus et jamais modifiés. Le contrôle au sol reconnaît un armement interrupteur vers le haut. |
| 0.17.2 | Corrigé : avec la vraie radio, tourner S1 ou S2 pouvait arrêter le test jusqu'au redémarrage de l'éditeur. Une erreur n'arrête plus le test ni la lecture de la radio. Ce que la radio dit de chaque commande est écrit sur la page Modèle et dans **Détails**. |
| 0.17.1 | **La vraie radio commande le test** : branchée en USB en mode Joystick, elle fait bouger les manches, les interrupteurs, l'armement, les voies et les boutons des pages Boutons et Modèle, sans rien installer. Les boutons qu'elle ne signale pas ont leur numéro en pointillés. Sur ordinateur et sur Android. |
| 0.16.1 | **Bips** : un haut-parleur, sur les pages Boutons et Modèle, s'allume et sonne à chaque bip de la radio (avertissements de mixage, Play sound, trims, centres, minuteurs) et dit pourquoi. **Minuteurs** simulés en TEST. **Page Modèle** : bouton Écriture / Lecture à côté du nom du modèle, mêmes positions que sur la page Boutons pour le reste. **Touches** des RadioMaster GX10 et GX10 MAX et des Jumper T15-H7, T18-H7 et T22, avec une nouvelle forme, les fourches. Corrigé : avec les touches en flèche, l'anneau de l'appui long et le cadre des groupes ne se voyaient pas ; en TEST, **Audio** coupait aussi les fonctions Play track du modèle. |
| 0.16.0 | **LEDs des manches** en TEST, sur les deux pages, avec les vrais scripts Lua du modèle. **Manches dessinés**, liés aux curseurs dans les deux sens, trims à leur place autour. **Une ligne par radio** (20 radios), reconnue à l'ouverture ; les touches prennent la forme et l'espace de ses boutons ; écran tactile connu pour chaque radio. **Télémétrie** : capteurs de la liaison radio à part, contrôle remis à zéro quand le capteur change de nature, maintien d'altitude et de position, mode manuel et mode tortue d'INAV, délai de 5 s au départ. Corrigé : l'aide proposait à tort un autre capteur pour la puissance vidéo et le mode PIT. |
| 0.15.1 | Corrigé : en TEST, une annonce jouée à la fois par une fonction spéciale du modèle et par une case du tableau d'état pouvait être entendue deux fois, selon l'instant de l'appui. |
| 0.15.0 | **Confirmation par la télémétrie** (EdgeTX Switcher 0.7.3) : coche verte ou croix rouge dans le tableau d'état, annonce d'échec commune ou propre à chaque voie, délai réglable, capteur `FM` ajouté au modèle, drone simulé en TEST. **Affichage simplifié**, au choix : les réglages les moins courants sont repliés. Page Modèle : nom du modèle, fichier, radio et version d'EdgeTX en haut à gauche ; bouton Écriture / Lecture de largeur fixe ; choix d'un thème sans que la page bouge, vignette choisie en orange. |
| 0.14.0 | **Pages Boutons et Modèle, une seule radio** : l'essai est commun (armement, voies, Footer, son, annonces, pages, trims), un réglage changé d'un côté agit aussitôt de l'autre, le modèle est montré tel que la sauvegarde l'écrira, et le nombre de points à vérifier est le même. **Annuler et Rétablir** sur les deux pages, dans l'ordre du travail, même après une sauvegarde. **Page Modèle** : parties aux noms courts, rangées par thème avec un pictogramme, partie affichée sur fond orange, bandeau de pictogrammes sur téléphone ; bouton Écriture / Lecture à deux côtés ; un formulaire ouvert se termine par Valider ou Annuler, et un message l'explique. Mode tactile réglable depuis la partie Écrans. Corrigé : le seuil d'un inter logique hors des plages de la radio était accepté ; les flèches du clavier tournaient la page pendant le réglage d'une plage. |
| 0.13.0 | **Boutons reliés aux voies** : la voie et la valeur de chaque bouton, reliées une par une ou toutes à la fois, et les plages à saisir dans Betaflight ou INAV. **Contrôle au sol** : une fiche à cocher faite à partir du modèle, imprimable, où seules les lignes modifiées sont à refaire. **Trims** : un trim qu'aucune ligne du fichier ne nomme n'est plus jamais désactivé ; une deuxième page apporte les flèches du menu Footer. **Nouveaux réglages** : position des interrupteurs au démarrage, noms des interrupteurs et potentiomètres, image du modèle, duplication pour un autre appareil. Pages plus réactives sur un appareil lent. Corrigé : la consigne donnée après un profil pour une variable globale. |
| 0.12.0 | **Écritures plus sûres** : l'étalonnage, le module interne et le modèle sélectionné d'une radio ne sont jamais remplacés ; un fichier changé entre-temps n'est pas écrasé ; une écriture interrompue est retrouvée et réparée à l'ouverture suivante ; les réglages dont dépend le vol sont signalés quand ils changent ; une version d'EdgeTX plus ancienne demande confirmation ; les fichiers manquants sont nommés. **Partie Modèle** : plus de cadre en haut de page, un seul bouton **Lecture / Écriture** et le bouton de contrôle dans la barre du haut, toujours visibles. **Historiques** dans le menu Ouvrir · Importer, avec les **copies automatiques** à remettre et les versions du modèle à reprendre. **Essai en direct** : trims (vérifiés avec le firmware, 28800 états) et cadenas sur chaque interrupteur momentané. **Thème de l'écran** : choix, et création à partir d'une photo. Les modifications du modèle non sauvegardées sont gardées si l'application se ferme. Corrigé : le failsafe était proposé avec ELRS / Crossfire, où la radio ne l'envoie pas ; les trims du modèle portaient un mauvais numéro (T1 à T4). |
| 0.11.0 | **Import écrit aussitôt** : importer (depuis la radio, une autre copie, une sauvegarde complète ou `.etx`) écrit l'ensemble dans le lieu de travail ; il ne reste rien à sauvegarder. **Réglages de la radio comparés un par un** : mêmes réglages écrits autrement (Companion) = rien à écrire ; réglages inconnus de l'éditeur sur la destination = montrés en clair, avec le choix de les garder ou de les remplacer. **Nouveaux réglages modifiables** : minuteurs, réglages du modèle, écolage, alertes de signal, modules (failsafe et ses positions, armement ELRS), capteurs de télémétrie (renommer, supprimer), et les réglages de la radio (son, vibreur, annonce de démarrage, langue, écran, alertes, écolage), écrits avec la somme de contrôle de `radio.yml` recalculée ; 2000 changements vérifiés avec le firmware. |
| 0.10.0 | **Un lieu de travail, un ensemble** : EdgeTX Switcher, fichier des boutons, modèle EdgeTX, réglages de la radio et fichiers utilisés (image du modèle, sons, scripts, widgets) sont lus, sauvegardés, copiés et importés ensemble. **Sauvegarder** écrit tout dans le lieu de travail ; **Exporter une copie sous…** écrit tout ailleurs ; **Importer** prend tout d'ailleurs sans changer de lieu de travail. Les deux menus sont les mêmes sur la page des boutons et dans la partie Modèle, qui perd son propre cadre de chargement et d'enregistrement. Nouveau : **Sauvegarde complète** (.tar.gz) et son import, import des sauvegardes `.etx` de Companion, vérification de la version de l'éditeur avant d'écrire (mise à jour sans perte du travail). Corrigé : les fichiers écrits par Companion (textes sans guillemets) étaient refusés ; l'image du modèle se perdait sur la radio ; « null » et « [object HTMLDivElement] » dans l'essai en direct, page 2. |
| 0.9.9 | **Écran du widget** : à chaque enregistrement, EdgeTX Switcher remet son écran en 1 x 1 avec la barre du haut seule (ou App mode en mode tactile) ; un modèle dont l'écran affichait le mode de vol et les curseurs donnait « écran en disposition 1x1 exigé ». Partie Modèle : nouvelle partie **Écrans** (réglages de chaque écran, place du widget, curseurs S1 / S2 à désactiver) ; potentiomètres nommés comme sur la radio (S1 / S2, et non P1 / P2), avec les trims, dans **Interrupteurs, potentiomètres, trims** ; **Essai en direct** : SW1 à SW6 agissent par les pages d'EdgeTX Switcher, comme le script (groupes, inters logiques, variables globales, pages, verrouillage), vérifié avec le firmware ; **modification des fonctions spéciales** (toutes les fonctions du modèle, vérifiée avec le firmware : 400 modifications). Deux écarts du calcul corrigés : limites de sortie par variable globale (jusqu'à ±1500 %), Adjust GV en valeur brute d'une source. |
| 0.9.8 | **Exporter une copie sous…** fait une copie complète : le modèle EdgeTX et le fichier de paramétrage d'EdgeTX Switcher vont ensemble et remplacent ceux de la destination (radio, structure, autre copie), depuis la partie Modèle comme depuis la page des boutons ; la confirmation dit ce qui change. Partie Modèle : modification des **phases de vol** (nom, interrupteur, fondus, trims) et des **variables globales** (nom, unité, précision, plage, valeur par phase), contrôlée avec le firmware EdgeTX 2.12.5. |
| 0.9.7 | Partie Modèle, export : un réglage exporté vers la radio, puis modifié à nouveau ici, était proposé décoché (« aussi changé sur la radio ») ; il est maintenant coché. **Voir la différence** sous chaque case : le réglage ici et sur la destination, et les champs du fichier qui diffèrent. |
| 0.9.6 | Partie Modèle : **Exporter une copie sous…** compare le modèle avec la destination et propose, case à cocher par case, chaque inter logique, voie, entrée, sortie ou courbe différente (une modification enregistrée lors d'une séance précédente n'était pas reportée : « aucune modification »). Les autres réglages de la destination restent les siens. |
| 0.9.5 | Partie Modèle : **Exporter une copie sous…** reporte toutes les modifications faites depuis l'ouverture du modèle, même déjà enregistrées, et les nomme avant d'écrire (une copie exportée après un enregistrement ne reportait rien, tout en annonçant la copie faite) ; une destination qui a déjà ces réglages n'est plus vue comme un conflit ; rien à reporter = rien d'écrit, et c'est dit. Étiquette d'emplacement « Structure » (sans « PC » : même chose sur un téléphone ou un Mac). |
| 0.9.4 | Partie Modèle : modification des **mixages**, **entrées**, **sorties** et **courbes** en clair, contrôlée avec le firmware EdgeTX 2.12.5 ; cadre de l'emplacement toujours visible (structure, autre emplacement, fichier seul), qui suit le fichier des boutons, avec annonce de chaque changement ; **Enregistrer**, **Exporter une copie sous…** (radio, structure, autre copie, téléchargement) et **Historique** du modèle, aussi par la barre du haut ; à l'écriture, seules vos modifications sont appliquées si le fichier a changé ailleurs, refus si les mêmes choses ont changé ; bouton **Modèle / Boutons** de la barre du haut (le bouton « ← Boutons » de la page est retiré). Corrigé : trim des mixages affiché à l'envers ; essai en direct faux avec une courbe dont des points valent 0. |
| 0.9.3 | Partie Modèle : mode **Modification** des inters logiques : modifier, ajouter, supprimer en clair, modifications en attente utilisées par toutes les parties et l'essai en direct, revue avant / après avec les lignes du fichier, enregistrement sur la carte avec copie zip de l'original et relecture, ou téléchargement. Écriture contrôlée avec le firmware EdgeTX 2.12.5 (1400 modifications réécrites identiques). Edge : « - » et « < » affichés avec leur vrai sens. |
| 0.9.2 | Partie Modèle : **Essai en direct**, le modèle calculé comme la radio (manches, interrupteurs, voies, inters logiques, phase de vol, variables globales), calcul comparé au firmware EdgeTX compilé depuis ses sources. |
| 0.9.1 | Partie Modèle : trims de chaque phase de vol affichés (désactivé, propre, celui d'une autre phase, valeur) ; interrupteurs SW1 à SW6 correctement nommés (un élément « SWNaN » apparaissait en trop). |
| 0.9.0 | Nouvelle partie **Modèle** : tout le paramétrage d'un modèle EdgeTX en clair (voies et ce qui les commande, inters logiques, entrées, variables globales, phases de vol, fonctions spéciales, interrupteurs, sorties, tout le fichier), en lecture seule, avec contrôle du format d'EdgeTX 2.10 à 2.12 pour toutes les radios. |
| 0.8.2 | Le mode est rappelé par une pastille en haut à gauche de la barre du haut (E rouge clignotant en EDITION, T vert en TEST), dans les deux types de barre : la barre reste entièrement visible. L'onglet **Barre** est toujours affiché, avec l'interrupteur du mode tactile. À l'ouverture, la date de modification du fichier s'affiche. |
| 0.8.1 | Mode tactile : « MODE EDITION » clignote aussi dans la barre du haut virtuelle. Ctrl+Maj+I est laissé au navigateur. Les erreurs de la page sont notées dans le journal. |
| 0.8.0 | Le mode SIMULATION s'appelle maintenant **TEST** (touche T, S reste possible). « MODE EDITION » clignote sans jamais se figer. Le point orange disparaît quand on annule toutes ses modifications. Ordinateur : une seule colonne de pages, aux vignettes plus grandes, et une colonne de droite plus large. Téléphone : Footer et Armé ne bougent plus quand on change de mode. |
| 0.7.9 | Ordinateur : onglets **Global**, **Footer**, **État**, **Barre** en haut de la colonne de droite ; bouton **Sauvegarder · Exporter**, avec un point orange quand il y a quelque chose à sauvegarder, et **Exporter une copie sous…** ; Quitter ne demande que s'il faut abandonner des modifications ; barre du haut qui tient à toutes les largeurs de fenêtre. Touches rondes et carrées qui restent rondes et carrées en grands caractères. |
| 0.7.8 | Téléphone : **Tout reprendre** au démarrage quand Android redemande l'accès à la carte SD (fichier et fond d'écran revenus en une touche) ; un doigt sur les touches SW1 à SW6 fait défiler la page ; réglages de l'outil ouverts aussitôt, même quand la carte est lente à lire ; touches et exemple de formes qui ne se chevauchent plus, aussi en grands caractères ; bouton Quitter réservé aux ordinateurs. |
| 0.7.7 | Téléphone : noms des interrupteurs au-dessus d'eux, aides résumées derrière un **?**, barre du haut qui tient même en grands caractères, **Nouveau fichier** dans le menu Ouvrir, pictogramme pour quitter. Touches et bulles affichées aussi dans les réglages généraux et le tableau d'état. **Rechercher une mise à jour** dans les réglages de l'outil. Aperçu et réglages de l'outil bien plus rapides. Android : accès à la carte SD demandé une seule fois, au premier besoin. |
| 0.7.6 | Pages : dupliquer au relâcher ou sur « Ajouter une page », défilement automatique de la liste pendant un glisser, liste qui ne revient plus à la page 1. Poignées aux deux bouts des groupes (bord de la rangée compris), reliées à la bulle par un pointillé sur téléphone. Téléphone : barres du haut affichées seulement tout en haut de la page. |
| 0.7.5 | Aide à l'installation sur l'écran d'accueil (les étapes de chaque appareil), affichée tant que l'éditeur n'est pas installé. |
| 0.7.4 | Première version publiée : EdgeTX Switcher Config, l'éditeur d'EdgeTX Switcher. |
