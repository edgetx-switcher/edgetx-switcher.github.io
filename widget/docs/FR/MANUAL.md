# EdgeTX Switcher — Manuel d'utilisation

Version 0.7.5

![Les six boutons de la radio et leur page à l'écran](../img/radio.png)

**EdgeTX Switcher donne plusieurs vies aux six boutons lumineux SW1 à SW6 de votre radio.** Chaque page de l'écran leur attribue un nouveau jeu de fonctions : modes de vol, limiteur de gaz, LEDs du drone, bips… Les LEDs des boutons prennent la couleur de la page affichée et un tableau en bas de l'écran montre l'état du modèle d'un coup d'œil.

**Sommaire**

1. [En bref](#en-bref)
2. [Installer sur la radio](#installer-sur-la-radio)
3. [L'écran](#lécran)
4. [Les boutons](#les-boutons)
5. [Changer de page](#changer-de-page)
6. [Le menu Footer](#le-menu-footer)
7. [Le verrouillage en vol](#le-verrouillage-en-vol)
8. [La confirmation par la télémétrie](#la-confirmation-par-la-télémétrie)
9. [Le mode tactile](#le-mode-tactile)
10. [Radios à sélecteur 6 positions](#radios-à-sélecteur-6-positions)
11. [Paramétrer](#paramétrer)
12. [Référence du fichier de paramétrage](#référence-du-fichier-de-paramétrage)
13. [Messages et dépannage](#messages-et-dépannage)
14. [Sûreté](#sûreté)
15. [Radios compatibles](#radios-compatibles)
16. [Lexique](#lexique)
17. [Signaler un problème](#signaler-un-problème)
18. [Historique des versions](#historique-des-versions)
19. [Annexe : installer à la main](#annexe--installer-à-la-main)

## En bref

| | |
| --- | --- |
| 📄 **Jusqu'à 15 pages** | Chaque page donne un nouveau rôle aux six boutons SW1 à SW6. |
| 💡 **Des LEDs qui parlent** | Chaque bouton s'allume de la couleur de sa fonction, page par page. |
| 🔊 **Des annonces vocales** | La radio annonce le réglage choisi et le numéro de la page. |
| 📊 **Un tableau d'état** | Le bas de l'écran montre en clair l'état des voies importantes : armé, mode de vol, puissance vidéo… |
| ⬅️➡️ **Le menu Footer** | Un menu de boutons supplémentaire, toujours le même, appelé en maintenant un inter. Il sert entre autres à tourner les pages. |
| 🔒 **Le verrouillage en vol** | Une fois le drone armé, les boutons et l'écran tactile peuvent être bloqués. |
| 👆 **Le mode tactile** | En option, les boutons se touchent aussi à l'écran ; la barre du haut et les trims sont redessinés. |
| 🎛️ **Le sélecteur 6 positions** | Sur TX16S MK II, T16 et T18, ses six positions remplacent SW1 à SW6. |
| ✏️ **Un éditeur visuel** | Tout se règle depuis un ordinateur ou un téléphone, en voyant l'écran de la radio. L'éditeur peut aussi installer le script et compléter le modèle EdgeTX sur la carte SD. |

EdgeTX Switcher est gratuit et libre. Il fonctionne sur les radios à écran couleur sous EdgeTX 2.12 ou plus récent, équipées des boutons de fonction SW1 à SW6 ou d'un sélecteur 6 positions. Il a été conçu sur la RadioMaster TX15 et la TX15 MAX.

> **Ce qu'il ne fait pas.** EdgeTX Switcher ne pilote pas directement le drone : il commande des inters logiques et des variables globales de votre modèle. C'est votre modèle qui les utilise ensuite, dans ses mixages, ses modes de vol ou ses fonctions spéciales.

## Installer sur la radio

L'éditeur fait lui-même toute l'installation : il n'y a rien à régler sur la radio. L'installation se fait une seule fois par modèle.

> ⚠️ **Avant de commencer** : sauvegardez votre modèle, retirez les hélices pour tous les essais et vérifiez que la radio est en EdgeTX 2.12 ou plus récent.

1. Ouvrez **https://edgetx-switcher.github.io/** dans Chrome ou Edge, sur un ordinateur ou un téléphone Android, et [installez l'éditeur](EDITOR.md#installer-léditeur).
2. Branchez la radio en USB (mode **Stockage USB**), touchez **Nouveau projet** et choisissez la radio : l'éditeur copie ses fichiers sur votre appareil.
3. Ouvrez votre projet dans EdgeTX Switcher Config, préparez vos boutons, puis choisissez **Sauvegarder · Exporter > Sauvegarder**.
4. La première fois, choisissez où mettre EdgeTX Switcher **sur la radio** (voir l'image), puis confirmez.
5. Branchez la radio en USB (mode **Stockage USB**), puis **Sauvegarder · Exporter > Exporter une copie sous…** et choisissez la radio. L'éditeur lit d'abord ses réglages : si quelque chose empêche l'installation, il dit quoi changer et n'écrit rien.
6. À la fin de la copie, l'éditeur dit sur quel écran de la radio sont vos boutons. Éjectez la radio, débranchez-la, glissez jusqu'à cet écran, puis passez à [Vérifier](#-vérifier).

L'éditeur copie les fichiers, règle les boutons SW1 à SW6 et les inters logiques, lance le moteur, ajoute l'écran des boutons et les indicateurs, et libère les trims utilisés.

![La partie « Sur la radio » de la fenêtre : l'écran des boutons et la barre du haut](img/install_editor.png)

- **Écran des boutons** : touchez le numéro voulu. Il est ajouté après vos écrans, sauf si vous en choisissez un autre. Vos écrans gardent leur contenu ; ceux qui suivent avancent d'un numéro.
- **Barre du haut** : l'indicateur de page et l'indicateur AUDIO ON / OFF prennent chacun une place. S'il en manque, la fenêtre dit combien il en faut et combien sont libres : touchez dans la barre un élément à retirer, ou décochez un indicateur.

Vous ne voulez pas utiliser l'éditeur ? Voir [Annexe : installer à la main](#annexe--installer-à-la-main).

### ✅ Vérifier

1. Redémarrez la radio : le tableau s'affiche et la barre de titre indique « 1/5 » avec l'exemple fourni.
2. Maintenez SF et appuyez sur SW6 : la page change, avec ses textes et ses LEDs.
3. Appuyez sur chaque bouton : sa case et sa LED changent, et les sorties suivent.
4. Éteignez puis rallumez la radio : les boutons reprennent leur état.

### Si un message s'affiche à la place des boutons

Rien n'est cassé : le message dit ce qu'il reste à faire. Il apparaît quand une étape manque dans une installation à la main, quand un réglage a été changé ensuite sur la radio, ou quand la copie a été interrompue. Avec l'éditeur, exportez à nouveau vers la radio : il remet ce qui manque. Sans l'éditeur, suivez ce tableau.

![Deux messages : l'écran à régler, et le moteur non démarré](img/install_check.png)

| Vous voyez | Pourquoi | Faites |
| --- | --- | --- |
| « Cet écran est à régler » | Le mode de vol, les curseurs ou les trims sont encore affichés, ou la disposition a plusieurs cadres. | Étape ⑤, points **5** et **6**. |
| « EdgeTX Switcher n'est pas démarré », « -/- » ou « AUDIO - » dans la barre | La fonction spéciale manque ou n'est pas activée. C'est normal avant l'étape ④. | Étape ④. Si elle est déjà faite, redémarrez la radio. |
| « EdgeTX Switcher est arrêté : à corriger » et « Fichier absent » | Le modèle n'a pas encore son fichier, ou le fichier n'a pas le nom du modèle. | Étape ①. |
| « EdgeTX Switcher est arrêté : à corriger » et un numéro de ligne, « ERR » dans la barre | Une ligne du fichier est fausse. | Corrigez cette ligne, ou ouvrez le fichier dans l'éditeur : il la montre. |
| Une alerte qui cite SW1 à SW6 au démarrage | La radio vérifie encore la position des boutons. | Étape ②, **Vérifs avant vol**. |
| Aucun bouton | Vous êtes sur un autre écran. | Glissez jusqu'à l'écran des boutons (ou touche PAGE). |

## L'écran

EdgeTX Switcher occupe un écran entier de la radio. En haut, les boutons de la page ; en bas, le tableau d'état.

![L'écran d'EdgeTX Switcher, éléments numérotés](../img/screen.png)

| | Élément | Ce qu'il montre |
| --- | --- | --- |
| ① | **Indicateur de page** | La page affichée et le nombre de pages : « 3/5 ». Il reste visible dans la barre de titre, sur tous les écrans de la radio. |
| ② | **Témoin de groupe** | Le numéro du bouton actif du groupe, sur fond de sa couleur. |
| ③ | **Bouton actif** | Sa case est encadrée ou remplie de sa couleur. |
| ④ | **Groupe sur deux lignes** | Le bord en pointillés indique que le groupe continue sur la ligne suivante. |
| ⑤ | **Bouton seul** | Une case arrondie des deux côtés, détachée de ses voisines. |
| ⑥ | **Tableau d'état** | L'état des voies importantes, identique sur toutes les pages. Un cadre ou un fond coloré signale un état à surveiller. En option, une coche ou une croix dit si le drone [confirme cet état](#la-confirmation-par-la-télémétrie). |

Sur la radio, les six boutons portent les numéros 1 à 6 : ce sont les boutons SW1 à SW6 d'EdgeTX.

Sur l'écran, les boutons sont rangés sur deux lignes : SW1 à SW3 en haut, SW4 à SW6 en bas. Chaque page peut choisir une autre disposition, jusqu'à six boutons sur une seule ligne.

**Lire la forme des cases.** Les boutons d'un même groupe sont reliés : le groupe commence par un bord arrondi, ses boutons sont séparés par des pointillés et il se termine par un bord arrondi. Un bouton seul est arrondi des deux côtés.

## Les boutons

### Trois façons de réagir

Chaque bouton appartient à un groupe ou reste seul. L'effet d'un appui en dépend.

| Type | Un appui | Un nouvel appui sur le bouton actif |
| --- | --- | --- |
| 🔘 **Groupe RADIO** | Le bouton s'active, l'ancien s'éteint. Un bouton est toujours actif. | Rien ne change, l'annonce est répétée. |
| 🔲 **Groupe EXCLUSIVE** | Le bouton s'active, l'ancien s'éteint. | Le bouton s'éteint : plus aucun bouton du groupe n'est actif. |
| ⏻ **Bouton seul** | Le bouton s'active. | Le bouton s'éteint. |

Un groupe RADIO convient à un réglage à plusieurs positions, comme un limiteur de gaz à 20, 60 ou 100 %. Un bouton seul convient à une fonction marche-arrêt, comme les bips du drone.

![Trois façons de répartir les six boutons en groupes](img/groups.png)

Un groupe réunit de 2 à 6 boutons qui se suivent. Les sorties et les LEDs réagissent tout de suite. Deux boutons pressés en même temps sont pris en compte tous les deux.

### Les LEDs

Les LEDs montrent toujours la page affichée.

| Le bouton est… | Sa LED |
| --- | --- |
| actif | prend sa couleur « ON » |
| inactif | prend sa couleur « OFF », ou la couleur de repos de la radio |
| inutilisé sur cette page | reste éteinte |

### Les annonces

À chaque appui, la radio annonce le réglage choisi, après un court délai. En passant vite d'un bouton à l'autre dans un groupe, seul le dernier est annoncé. Un inter de la radio peut couper toutes les annonces.

### Changer de page ne change rien

Chaque page garde ses réglages, qu'elle soit affichée ou non. Si le limiteur de gaz est sur 60 % en page 1, passer en page 4 pour régler le volume le laisse sur 60 %.

### À la mise sous tension

Les boutons reprennent l'état laissé à l'extinction. La page 1 s'affiche. Un bouton sans mémoire repart de son état par défaut.

## Changer de page

Le plus simple est d'utiliser les flèches du menu Footer :

1. **Maintenez l'inter SF** vers le bas. Le menu Footer apparaît en bas de l'écran.
2. **Appuyez sur SW6** ➡️ pour la page suivante, ou sur **SW1** ⬅️ pour la page précédente.
3. **Relâchez SF.** Les boutons commandent de nouveau la page affichée.

Les pages tournent en boucle : après la dernière vient la première. L'indicateur de page suit, les LEDs prennent aussitôt les couleurs de la nouvelle page et la radio annonce son numéro.

> 💡 **D'autres commandes peuvent tourner les pages**, à la place des flèches ou en plus : un trim, un inter momentané ou un inter logique, jusqu'à six par sens. Ce choix se fait avec les paramètres `PAGE_PREV` et `PAGE_NEXT` (voir la référence). Le changement de page fonctionne depuis n'importe quel écran de la radio. Aucun trim n'est utilisé sans avoir été choisi : un trim choisi ici ne trime plus son manche. Sur un avion, un planeur ou un hélicoptère, gardez plutôt les flèches du menu Footer.

## Le menu Footer

Le menu Footer est une rangée de boutons supplémentaire, la même sur toutes les pages. Il fonctionne comme la touche Maj d'un clavier : il reste affiché **tant que vous maintenez son inter**, et disparaît dès que vous le relâchez.

![Le menu Footer affiché en bas de l'écran](img/footer.png)

Pendant qu'il est affiché :

- il prend la place du tableau d'état, en bas de l'écran ;
- les boutons de la page restent visibles en haut, sans changer ;
- SW1 à SW6 commandent les boutons du menu, et leurs LEDs prennent ses couleurs.

### Le menu fourni

| Bouton | Pictogramme | Rôle |
| --- | --- | --- |
| SW1 | ⬅️ | Page précédente. |
| SW4 | ⚙️ | Réservé à vos propres réglages. |
| SW5 | 🔒 | Cadenas du verrouillage en vol. |
| SW6 | ➡️ | Page suivante. |

Dans le fichier fourni, le menu apparaît avec l'inter **SF** maintenu vers le bas, ou avec les trims verticaux T2 et T3 poussés dans un sens ou l'autre. Vous pouvez choisir d'autres commandes, jusqu'à six : elles doivent revenir seules au repos quand on les lâche (inter momentané, trim ou inter logique).

### Deux sortes de boutons

- **Bouton MOMENTARY** : chaque appui donne une courte impulsion, puis le bouton se relâche seul. Au repos, sa case est en pointillés. C'est le cas des flèches.
- **Bouton seul** : chaque appui l'allume ou l'éteint, et son état est conservé quand le menu disparaît. C'est le cas du cadenas.

### Les alarmes restent visibles

Une case du tableau d'état qui clignote, comme « ARMED », reste visible par-dessus le menu Footer, à sa place habituelle. Vous ne manquez donc aucune alerte.

## Le verrouillage en vol

En vol, un appui involontaire sur un bouton peut changer un réglage. Le verrouillage l'empêche.

![La radio verrouillée pendant le vol](img/lock.png)

### Comment ça marche

La radio se verrouille quand **le drone est armé** et que **le cadenas est fermé** 🔒. Le cadenas se ferme à chaque mise sous tension.

Pendant le verrouillage :

- SW1 à SW6 n'ont plus d'effet, sur les pages comme dans le menu Footer ;
- l'écran tactile est désactivé ; en mode tactile, le widget reste en plein écran mais ne réagit plus ni au toucher ni aux touches ;
- le mot **VERROUILLE** s'affiche en rouge au milieu de l'écran ;
- les trims choisis dans `PAGE_PREV`, `PAGE_NEXT` et pour le menu Footer n'ont plus d'effet : les autres trims, ceux du pilotage, restent à EdgeTX ;
- les autres commandes de `PAGE_PREV` et `PAGE_NEXT` (inter momentané, inter logique) tournent toujours les pages, et l'inter du menu Footer l'affiche toujours.

**Désarmer déverrouille toujours tout.** Le cadenas reste fermé : il verrouillera de nouveau au prochain armement.

### Voler sans verrouillage

Avant d'armer, maintenez SF et appuyez sur **SW5** : le cadenas s'ouvre 🔓. Le cadenas ne peut pas être ouvert en vol, puisque les boutons sont bloqués.

> ℹ️ Les touches SYS, MDL, TELE, PAGE, RTN et la molette ne peuvent pas être bloquées par EdgeTX Switcher. EdgeTX propose son propre verrouillage : dans **Radio > Réglages**, activez **Key lock (SYS+MDL hold)**, puis maintenez SYS et MDL ensemble pour verrouiller ou déverrouiller.

## La confirmation par la télémétrie

Le tableau d'état montre ce que la radio **demande**. Avec la télémétrie, il peut aussi montrer si le drone l'a **fait** : l'armement, par exemple, peut être refusé par le contrôleur de vol alors que l'inter de la radio est bien en position.

![Deux tableaux d'état : armement confirmé, armement non confirmé](img/telemetry.png)

| Signe | Sens | Son |
| --- | --- | --- |
| Coche verte | Le drone confirme l'état demandé. | Aucun. |
| Croix rouge | Le drone ne l'a pas confirmé après le délai (3 secondes par défaut). | Une annonce, une seule fois : « Échec télémétrie », ou la vôtre. |
| Aucun signe | Rien n'est vérifié : attente de la réponse, drone éteint, ou état dont le drone ne dit rien. | Aucun. |

Une voie qui n'a pas de case dans le tableau d'état peut aussi être contrôlée : l'annonce est alors le seul signe.

### Ce que le drone peut confirmer

La réponse vient d'un **capteur de télémétrie** du modèle. Le capteur `FM` (mode de vol), envoyé par Betaflight et INAV à travers un récepteur ELRS ou Crossfire, suffit pour l'essentiel :

| État | Confirmé par `FM` |
| --- | --- |
| Armement | Oui. |
| Mode de vol Angle, Horizon, Acro | Oui. |
| Airmode | En Acro seulement : en Angle et en Horizon, le drone n'en dit rien. |
| Mode tortue, buzzer, puissance, mode PIT | Non avec Betaflight. |

### Ce qu'il faut

1. **Sur le drone** : la télémétrie activée. Dans Betaflight, c'est la fonction **Telemetry** de l'onglet Configuration.
2. **Sur la radio** : le capteur `FM` dans **Modèle > Télémétrie**. L'éditeur l'ajoute au modèle ; sans l'éditeur, lancez la recherche de capteurs avec le drone allumé.
3. **Avec ELRS** : un réglage **Telem Ratio** suffisant, par exemple 1:8 ou 1:16. Plus il est faible, plus la réponse tarde : allongez alors le délai. Le réglage **Race** coupe la télémétrie une fois armé : l'armement ne pourrait jamais être confirmé.
4. **Dans le fichier** : la section [`[TELEMETRY]`](#telemetry--la-confirmation-par-la-télémétrie), écrite par l'éditeur ou à la main.

Le capteur a au moins 10 secondes pour donner sa première valeur après l'arrivée de la liaison : allumer le drone ne déclenche pas d'annonce. Une liaison perdue efface les signes sans annonce : EdgeTX la signale déjà. Les annonces d'échec suivent l'inter `MUTE`.

> ⚠️ Une coche verte dit que le contrôleur de vol annonce cet état. Elle ne remplace pas la vérification avant de voler.

## Le mode tactile

En option, les boutons de la page se touchent aussi à l'écran. Le mode tactile se règle par modèle avec `TOUCH = ON`. Il demande une radio à écran tactile : TX15, TX16S, T18…

![Le mode tactile : écran habituel, puis toucher actif](img/touch_normal.png)

### Comment ça marche

EdgeTX ne transmet le toucher à un widget que lorsqu'il occupe l'écran en plein écran. EdgeTX Switcher utilise donc la disposition **App mode** d'EdgeTX : le widget est seul sur la vue et dessine lui-même la barre du haut et, si vous le souhaitez, les trims.

- **Sans geste**, l'écran ressemble à l'écran habituel et les boutons SW1 à SW6 fonctionnent normalement. Au premier affichage, le message « Appui long : tactile » le rappelle.
- **Un appui long sur l'écran (environ 1 seconde)** active le toucher. Un coin jaune replié apparaît dans la case du numéro de page.
- **RTN maintenu** désactive le toucher. SYS, MDL et TELE le désactivent aussi : la radio répond dès l'appui suivant.

![Toucher actif : coin jaune replié, case touchée encadrée](img/touch_active.png)

| Geste ou touche | Effet |
| --- | --- |
| Toucher une case | Appui sur ce bouton. La case s'encadre au contact ; l'action a lieu au relâchement, avec une courte vibration. |
| Glisser le doigt vers la gauche / vers la droite | Page suivante / page précédente. |
| PAGE >, PAGE <, molette | Page suivante ou précédente. |
| SYS, MDL, TELE, RTN maintenu | Sortie du mode tactile. |

Le geste est à refaire après chaque changement de vue et chaque redémarrage : EdgeTX ne mémorise pas le plein écran.

**Pendant le verrouillage en vol**, le widget reste en plein écran mais ne réagit plus à rien : ni au toucher, ni aux touches. Le coin jaune disparaît.

### La barre du haut

EdgeTX Switcher dessine la barre du haut aux mêmes places et tailles que celle d'EdgeTX. Le petit bouton EdgeTX, en haut à gauche, reste visible. Les zones se choisissent dans la section `[TOPBAR]`, ou dans l'éditeur, qui sait reprendre la barre réelle du modèle.

| Zone | Ce qu'elle montre |
| --- | --- |
| `PAGE` | Le numéro de la page, et le coin replié quand le toucher est actif. |
| `TIME` | L'heure et la date de la radio. |
| `RADIO` | Les barres de réception et la batterie de la radio. |
| `VALUE` | Une valeur d'EdgeTX : tension, télémétrie (RSSI, LQ, RxBt…), voie. |
| `TIMER` | Un minuteur du modèle, de 1 à 3. |
| `TEXT` | Un texte fixe, dans la couleur choisie. |
| `SWITCH` | L'état d'un inter : un texte et une couleur pour ON, un texte et une couleur pour OFF. |

La largeur d'une zone se compte en unités de la barre d'EdgeTX : la barre en compte 6 sur un écran de 480 px de large, 5 sur 320 px et 7 sur 800 px.

### Les trims

Avec `TRIMS = ON`, les quatre trims sont dessinés à leur place habituelle, d'après les valeurs du modèle. Le contenu est alors un peu plus petit.

### Installer le mode tactile

À la place de l'étape ⑤ de l'installation :

1. Touchez le logo EdgeTX, puis **UI Setup**, l'onglet **+** et **Add Screen**.
2. **Disposition** (Layout) : choisissez **App mode**.
3. Placez le widget **SwPage** dans l'unique zone. Les widgets SwPgNum et SwAudio ne sont pas nécessaires : les zones `PAGE` et `SWITCH` les remplacent.
4. Dans le fichier, réglez `TOUCH = ON`, et `TRIMS = ON` pour voir les trims, puis redémarrez la radio.

## Radios à sélecteur 6 positions

> ⚠️ **Expérimental** : ce mode n'a pas encore été essayé sur une vraie radio. Faites un essai complet au sol, hélices retirées, avant de voler, et signalez ce qui ne va pas.

Les RadioMaster TX16S MK II et MK I, Jumper T16 et T18 n'ont pas de boutons SW1 à SW6 mais un sélecteur 6 positions : six touches lumineuses dont une seule est enfoncée à la fois. Avec `SIXPOS = 6POS`, ses six positions deviennent les boutons.

- **Passer à une nouvelle position, c'est appuyer sur ce bouton.** La position au démarrage n'est pas un appui : chaque page garde son état mémorisé.
- **Un seul groupe RADIO par page**, qui réunit tous ses boutons : une seule position est allumée à la fois. Pas de bouton seul, pas de groupe EXCLUSIVE, pas de menu Footer ni de cadenas.
- **Les LEDs sont gérées par la radio** : elles montrent la position du sélecteur, pas les couleurs des pages.
- **Les pages se tournent** avec les commandes choisies dans `PAGE_PREV` et `PAGE_NEXT` : un inter momentané (SH sur la TX16S) ou des trims.

**Après un changement de page**, le sélecteur est déjà sur une position. Pour choisir le bouton de cette position, passez d'abord par une autre position, ou utilisez l'une de ces aides :

- un **repère jaune**, dans le coin de la case, montre la position du sélecteur quand ce n'est pas le bouton actif ;
- l'inter **`SIXPOS_APPLY`**, par exemple `SH_` (momentané sur la TX16S), applique la position actuelle à la page ;
- en **mode tactile**, toucher la case choisit le bouton directement.

> ⚠️ Avant de voler, essayez chaque position, page par page, hélices retirées.

## Paramétrer

Tout le paramétrage d'un modèle tient dans un fichier texte, `/SCRIPTS/SWPAGE/<nom du modèle>.txt`. Deux façons de le modifier :

| | |
| --- | --- |
| ✏️ **L'éditeur EdgeTX Switcher Config** | La méthode conseillée. Vous voyez l'écran de la radio pendant les réglages, et le fichier est contrôlé exactement comme sur la radio. Il fonctionne sur ordinateur et sur téléphone. Il peut aussi installer le script, compléter le modèle EdgeTX et copier le tout sur la radio. Il a son propre manuel : [EdgeTX Switcher Config — Manuel de l'éditeur](EDITOR.md). |
| 📝 **Un éditeur de texte** | Le fichier reste un simple texte. La partie suivante décrit chaque ligne. |

Après chaque modification, copiez le fichier sur la carte SD (l'éditeur peut le faire) et **redémarrez la radio** : le fichier est lu à la mise sous tension.

Gardez toujours une copie de votre fichier hors de la radio.

## Référence du fichier de paramétrage

Cette partie décrit chaque ligne du fichier. Avec l'éditeur, vous n'avez pas besoin de la lire : elle sert de référence.

### Règles d'écriture

- Une instruction par ligne : `PARAMETRE = valeur`.
- Tout ce qui suit un `#` est un commentaire.
- Le fichier est découpé en sections, avec un titre entre crochets.
- Les mots-clés s'écrivent en anglais, en majuscules ou en minuscules. Les nombres décimaux prennent un point : `0.3`.
- Texte simple, enregistré en UTF-8 ou en ANSI.

| Section | Nombre | Contenu |
| --- | --- | --- |
| `[GENERAL]` | 1 | Réglages communs à toutes les pages. |
| `[PAGE]` | 1 à 15 | Une section par page, dans l'ordre d'affichage. |
| `[STATUS]` | 0 ou 1 | Le tableau d'état. |
| `[FOOTER_MENU]` | 0 ou 1 | Le menu Footer. |
| `[TELEMETRY]` | 0 ou 1 | Ce que la télémétrie doit confirmer. |
| `[TOPBAR]` | 0 ou 1 | La barre du haut du mode tactile. |

Le plus petit fichier valide crée une page avec un groupe de trois boutons :

```
[GENERAL]
LANGUAGE = FR

[PAGE]
NAME  = MODES
GROUP = SW1 SW2 SW3 : RADIO
SW1 = angle,   ANGLE,   L10, GREEN, -
SW2 = horizon, HORIZON, L11, AMBER, -
SW3 = acro,    ACRO,    L12, RED,   -
```

### [GENERAL]

| Paramètre | Valeurs | Par défaut | Rôle |
| --- | --- | --- | --- |
| `LANGUAGE` | `EN FR ES DE IT PT NL PL RU JA KO ZH AR ID` | `EN` | Langue des messages et des textes de l'outil. |
| `PAGE_PREV` | 1 à 6 inters, ou `AUTO` | vide | Commandes qui affichent la page précédente. `AUTO` : trim horizontal du manche droit, vers la gauche. Vide : aucune commande (les flèches du menu Footer tournent les pages). |
| `PAGE_NEXT` | 1 à 6 inters, ou `AUTO` | vide | Commandes qui affichent la page suivante. `AUTO` : le même trim, vers la droite. Vide : aucune commande. |
| `SOUND_DIR` | dossier | dossier de la langue | Dossier des fichiers son, par exemple `/SOUNDS/fr/`. |
| `MUTE` | inter | vide | Position d'inter qui coupe les annonces. |
| `ANNOUNCE_PAGE` | `YES`, `NO` | `YES` | Annonce le numéro de la page. |
| `ANNOUNCE_DELAY` | 0 à 5 s | 0.6 | Attente avant l'annonce d'un bouton. |
| `ANNOUNCE_PAGE_DELAY` | 0 à 5 s | 0.3 | Attente avant l'annonce d'une page. |
| `POPUP_TIME` | 0.5 à 10 s | 3 | Durée d'affichage des fenêtres d'information (option `POPUP=`). |
| `STARTUP` | `MEMORY`, `DEFAULT` | `MEMORY` | État des boutons au démarrage : mémorisé, ou par défaut. |
| `LED_OFF` | couleur | `RM_BLUE` | LED d'un bouton inactif sans couleur OFF. |
| `HIGHLIGHT` | `FILL`, `FRAME`, `NONE` | `FILL` | Bouton actif : case remplie, encadrée, ou sans mise en évidence. |
| `INDICATOR_STYLE` | `FILL`, `FRAME` | `FILL` | Aspect des témoins de groupe. |
| `GROUP_INDICATOR_MAIN` | `ON`, `OFF` | `ON` | Témoins de groupe des pages réglées sur `MAIN`. |
| `SHADOW` | `YES`, `NO` | `YES` | Ombre sous les textes, pour les lire sur une image de fond. |
| `EMPTY_TEXT` | 8 caractères | `VIDE` en français | Texte des boutons inutilisés. Vide : case vide. |
| `LOCK_ARMED` | voie, `>` ou `<`, seuil en % | absent | Condition « drone armé », par exemple `CH5 > 50`. |
| `LOCK_TOUCH` | `L1` à `L64` | absent | Inter logique qui coupe l'écran tactile pendant le verrouillage. |
| `LOCK_TEXT` | 16 caractères, sans accent | `VERROUILLE` en français | Texte affiché pendant le verrouillage. |
| `BUTTONS` | `SW1` à `SW6`, `-` | les six dans l'ordre | Ordre des boutons, `-` pour un bouton absent (radios à quatre boutons). |
| `PAGE_COUNTER_GV` | 1 à 15 | absent | Le firmware compte les changements de page dans cette variable globale (avec deux fonctions spéciales « Ajuster »). |
| `TOUCH` | `ON`, `OFF` | `OFF` | Mode tactile : vue en disposition App mode, barre du haut dessinée par le widget. |
| `TRIMS` | `ON`, `OFF` | `OFF` | Mode tactile : dessine les quatre trims. |
| `SIXPOS` | source, par exemple `6POS` | absent | Radios à sélecteur 6 positions : les six positions sont les boutons. |
| `SIXPOS_APPLY` | inter | absent | Avec `SIXPOS` : l'inter qui applique la position actuelle à la page. |

**Noms des inters.** Ils s'écrivent comme la radio les affiche.

| Inter | Écriture | Exemple |
| --- | --- | --- |
| Inter physique : haut, milieu, bas | `^`, `-`, `_` | `SA^`, `SC-`, `SF_` |
| Toutes les positions sauf une | `!` devant | `!SA_` |
| Trim, par sa place : T1 horizontal droit, T2 vertical droit, T3 vertical gauche, T4 horizontal gauche | T, numéro, `-` ou `+` | `T3-`, `T2+` |
| Trim, par son manche | manche, `-` ou `+` | `Ail-`, `Ail+` |
| Inter logique | `L` et son numéro | `L25` |

### [PAGE]

| Ligne | Par défaut | Rôle |
| --- | --- | --- |
| `NAME = texte` | vide | Nom de la page, 50 caractères au plus. |
| `TITLE = YES` | `NO` | Affiche le nom entre les boutons et le tableau d'état. |
| `MAX_COLUMNS = n` | 3 | Boutons par ligne, de 1 à 6, sur deux lignes au plus. |
| `GROUP_INDICATOR = ON`, `OFF` ou `MAIN` | `MAIN` | Témoins de groupe de la page. |
| `SOUND = fichier` | aucun | Son joué à l'affichage de la page, à la place de son numéro. |
| `GROUP = SW1 SW2 SW3 : RADIO` | aucun | Crée un groupe `RADIO` ou `EXCLUSIVE` de boutons qui se suivent. |
| `SWn = ...` | — | Décrit le bouton n. Sans ligne, ou avec `SWn = NONE`, le bouton est inutilisé. |

Un seul groupe peut commencer par ligne de boutons quand les témoins sont affichés. Sinon, un **E** rouge apparaît dans le témoin : changez la répartition, le nombre de colonnes, ou réglez `GROUP_INDICATOR = OFF`.

### La ligne d'un bouton

```
SWn = annonce, texte, sorties, couleur ON, couleur OFF, options
```

| Champ | Contenu | Si vide |
| --- | --- | --- |
| annonce | Nom du fichier son, sans `.wav`. | Obligatoire. |
| texte | Texte de la case, 8 caractères au plus, ou un pictogramme. | Le nom de l'annonce. |
| sorties | Ce que commande le bouton, séparé par des espaces (16 au plus). | Aucune sortie. |
| couleur ON | Couleur du bouton actif. | `GREEN` |
| couleur OFF | Couleur du bouton inactif. | LED à `LED_OFF`, case sans couleur. |
| options | Mots-clés séparés par des virgules. | Aucune. |

Un tiret `-` signifie « rien ».

| Sortie | Effet | Pour |
| --- | --- | --- |
| `L22` | L'inter logique 22 suit le bouton. | Tout bouton. |
| `GV3=100` | La variable globale 3 vaut 100 quand le bouton est actif. | Groupe RADIO. |
| `GV3=100/0` | 100 si le bouton est actif, 0 sinon. | Bouton seul, groupe EXCLUSIVE. |
| `PAGE_PREV`, `PAGE_NEXT` | Tourne la page à chaque appui. | Bouton MOMENTARY du menu Footer. |

Une sortie n'appartient qu'à un bouton. Une variable globale peut être partagée par les boutons d'un même groupe.

**Boutons liés.** Plusieurs boutons hors groupe (sur des pages différentes, ou sur une page et dans le menu Footer) peuvent avoir exactement les mêmes sorties, par exemple `L30`. Ils partagent alors un seul état : un appui sur l'un agit sur tous, et leurs cases et LEDs montrent le même état. Les boutons liés sont tous MOMENTARY, ou aucun ; un bouton d'un groupe ne peut pas partager ses sorties.

| Option | Effet |
| --- | --- |
| `DEFAULT` | Bouton actif quand rien n'est mémorisé. |
| `MUTE` | Pas d'annonce pour ce bouton. |
| `SOUND_OFF=fichier` | Son joué à la désactivation. |
| `TEXT_OFF=texte` | Texte du bouton inactif. Boutons seuls uniquement. |
| `BLINK=ACTIVE`, `BLINK=INACTIVE` | La case clignote quand le bouton est actif, ou inactif. Rythme réglable : `BLINK=ACTIVE 0.7/0.3`. |
| `LOCK` | Fait du bouton le cadenas du verrouillage en vol. Un seul par fichier, bouton seul, sans sortie. |
| `POPUP=texte` | À chaque appui, une fenêtre d'information affiche ce texte au-dessus de tout, pendant `POPUP_TIME` secondes, avec le numéro de version d'EdgeTX Switcher. Le bouton agit en même temps. 60 caractères au plus, sans virgule. Pour tous les boutons, des pages comme du menu Footer. |

Dans le fichier livré, la roue dentée du menu Footer (SW4) a une fenêtre d'information : un appui montre aussi la version d'EdgeTX Switcher installée.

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

| Paramètre | Par défaut | Rôle |
| --- | --- | --- |
| `SWITCH` | `SF_` | 1 à 6 commandes qui affichent le menu tant qu'elles sont maintenues : inter momentané, trim ou inter logique. Ni bouton SW1 à SW6, ni commande déjà utilisée pour tourner les pages. |
| `MAX_COLUMNS` | 3 | Boutons par ligne. Le menu ne doit pas recouvrir les boutons des pages. |
| `MOMENTARY_TIME` | 0.3 | Durée de l'impulsion d'un bouton MOMENTARY, de 0.1 à 5 s. |
| `GROUP = SWn : MOMENTARY` | — | Rend le bouton MOMENTARY. Sans cette ligne, c'est un bouton seul. |

Le menu Footer n'a pas de groupe de plusieurs boutons.

### Pictogrammes

Le texte d'un bouton peut être un pictogramme, écrit seul dans le champ : `£P£NOM£P£` pour la forme pleine, `£P£NOM_OFF£P£` pour le contour.

![Les pictogrammes disponibles](../img/pictograms.png)

### [STATUS] : le tableau d'état

Chaque case surveille une voie et affiche un texte selon sa valeur. Elle choisit la ligne dont la valeur est la plus proche de celle de la voie.

```
[STATUS]
CELLS       = 6
MAX_COLUMNS = 3
S1 = CH5
S1 = 0,   disarm, DISARMED, NONE
S1 = 100, armed,  ARMED,    FRAME, RED, BLINK=YES
```

| Ligne | Rôle |
| --- | --- |
| `CELLS` | Nombre de cases, de 1 à 12 (6 par défaut). |
| `MAX_COLUMNS` | Cases par ligne (3 par défaut). |
| `Sn = CHn` | La case n surveille la voie n (CH1 à CH32). |
| `Sn = valeur, nom, texte, affichage, couleur, BLINK=` | Une ligne par valeur : valeur en % (-150 à 150), nom, texte de 8 caractères au plus, `NONE`, `FRAME` ou `FILL`, couleur, clignotement `BLINK=YES` ou `BLINK=0.7/0.3`. |

Sans ligne `Sn`, il n'y a pas de tableau : les boutons prennent toute la hauteur.

### [TELEMETRY] : la confirmation par la télémétrie

La section est facultative et demande EdgeTX Switcher 0.7.3 ou plus récent : un script plus ancien refuse un fichier qui la contient. Elle décrit jusqu'à 12 voies ; pour chacune, un capteur et ce qu'il doit dire pour chaque valeur de la voie.

```
[TELEMETRY]
FAIL_DELAY = 3
CH5 = FM
CH5 = 0,    DISARMED
CH5 = 100,  ARMED
CH6 = FM, echec_mode, 5
CH6 = -100, IS ANGL STAB
CH6 = 0,    IS HOR
CH6 = 100,  IS ACRO AIR
```

| Ligne | Rôle |
| --- | --- |
| `FAIL_DELAY` | Délai commun avant la croix et l'annonce, de 0.5 à 20 secondes (3 par défaut). |
| `FAIL_SOUND` | Annonce d'échec commune, dans `SOUND_DIR`. Sans cette ligne : « Échec télémétrie », fournie dans `/SCRIPTS/SWPAGE/LANG/`. |
| `CHn = capteur, annonce, délai` | Voie contrôlée et nom du capteur, tel que la radio l'affiche. L'annonce et le délai propres à cette voie sont facultatifs ; `-` prend le réglage commun. |
| `CHn = valeur, contrôle` | Une ligne par valeur de la voie, comme dans le tableau d'état : valeur en %, puis ce que le capteur doit dire. |

| Contrôle | Confirmé quand |
| --- | --- |
| `ARMED`, `DISARMED` | Le drone est armé, désarmé (capteur `FM`). |
| `IS ANGL STAB` | Le texte du capteur est l'un de ces mots. |
| `NOT RTH` | Le texte du capteur n'est aucun de ces mots. |
| `> 50`, `< 50` | Le nombre donné par le capteur est supérieur, inférieur. |
| `-` | Jamais vérifié : ni signe, ni annonce. |

Écrivez **toutes** les valeurs de la voie, avec `-` pour celles qui ne se vérifient pas : une valeur absente serait lue comme la plus proche. Le signe apparaît dans chaque case du tableau d'état qui surveille la voie. Si aucun fichier son n'est trouvé, la radio joue deux bips.

### Couleurs

| Nom | Code | Nom | Code |
| --- | --- | --- | --- |
| `RED` | FF0000 | `CYAN` | 00FFFF |
| `GREEN` | 00FF00 | `PURPLE` | 8000FF |
| `BLUE` | 0000FF | `MAGENTA` | FF00FF |
| `ORANGE` | FF8800 | `PINK` | FF4080 |
| `AMBER` | FFAA00 | `WHITE` | FFFFFF |
| `YELLOW` | FFFF00 | `BLACK`, `OFF` | 000000 (LED éteinte) |
| `RM_BLUE` | 105C98 | | |

Toute autre couleur s'écrit en six chiffres hexadécimaux, sans `#` : `FF8800`.

> 🎨 **Conseils de lisibilité.** Réservez le rouge et le clignotement aux états dangereux. Gardez une couleur par signification sur toutes les pages. Si tout clignote, plus rien ne se remarque.

### [TOPBAR] : la barre du haut du mode tactile

Une ligne `ZONE = …` par zone, de gauche à droite, 8 zones au plus. La largeur va de 1 à 7 unités ; leur total ne dépasse pas la largeur de la barre (6 unités sur 480 px). Sans section `[TOPBAR]`, la barre montre l'état de la radio, la page et l'heure.

| Zone | Ligne | Exemple |
| --- | --- | --- |
| `PAGE` | `ZONE = PAGE, largeur` | `ZONE = PAGE, 1` |
| `TIME` | `ZONE = TIME, largeur` | `ZONE = TIME, 1` |
| `RADIO` | `ZONE = RADIO, largeur` | `ZONE = RADIO, 1` |
| `VALUE` | `ZONE = VALUE, largeur, source, libellé` | `ZONE = VALUE, 1, tx-voltage, BAT` |
| `TIMER` | `ZONE = TIMER, largeur, numéro` | `ZONE = TIMER, 1, 1` |
| `TEXT` | `ZONE = TEXT, largeur, texte, couleur` | `ZONE = TEXT, 2, TINYWHOOP, WHITE` |
| `SWITCH` | `ZONE = SWITCH, largeur, inter, texte ON, couleur ON, texte OFF, couleur OFF` | `ZONE = SWITCH, 2, !SC-, AUDIO ON, 64D264, AUDIO OFF, FF6464` |

Le libellé de `VALUE`, le numéro de `TIMER` et la couleur de `TEXT` sont facultatifs. Les textes font 12 caractères au plus. Une couleur est un nom ou une valeur `RRGGBB` ; `-` garde la couleur par défaut.

### Langues

`LANGUAGE` choisit la langue des messages : anglais, français, espagnol, allemand, italien, portugais, néerlandais, polonais, russe, japonais, coréen, chinois, arabe, indonésien. Le russe, le japonais, le coréen et le chinois demandent un firmware EdgeTX dans la même langue. Sans police arabe dans EdgeTX, les messages restent en anglais avec `AR`. Les mots-clés et les textes des boutons ne sont jamais traduits.

## Messages et dépannage

EdgeTX Switcher ne reste jamais silencieux : chaque anomalie produit un message.

### Où lire les messages

| Endroit | Ce qu'on y lit |
| --- | --- |
| Écran des boutons | Le message complet : un titre, puis ce qu'il faut faire. Une erreur du fichier donne le numéro de la ligne en cause. |
| Barre de titre | « -/- » : le moteur ne tourne pas. « ERR » : le fichier contient une erreur. « AUDIO - » : l'un ou l'autre. |
| Carte SD | `/SCRIPTS/SWPAGE/error.log` contient le dernier message d'erreur. |

### Messages les plus courants

| Message | Que faire |
| --- | --- |
| « EdgeTX Switcher n'est pas démarré » | Créez ou réactivez la fonction spéciale **Script Lua > swpage** (étape ④), puis redémarrez la radio. |
| « Fichier absent » | Donnez au fichier le nom exact du modèle, dans `/SCRIPTS/SWPAGE/`. |
| « bibliothèque absente ou illisible » | Recopiez `swlib.lua` sur la carte SD. |
| « EdgeTX 2.12 ou plus récent est nécessaire » | Mettez la radio à jour. |
| « Cet écran est à régler » | Dans UI Setup, onglet de cet écran : Disposition = Full screen, Barre titre activée, Mode de vol, Curseurs et Trims désactivés (étape ⑤). En mode tactile : disposition App mode. |
| « Les boutons ont changé » | Redémarrez la radio. |
| « le fichier n'est pas un texte simple » | Enregistrez le fichier en UTF-8 ou en ANSI. |
| « [TOPBAR] : n unités au plus sur cet écran » | Réduisez la largeur ou le nombre des zones de `[TOPBAR]`. |
| « SIXPOS : … inconnu sur cette radio » | Écrivez le nom de la source du sélecteur comme la radio l'affiche, ou retirez `SIXPOS` sur une radio à boutons SW1 à SW6. |
| Message avec un numéro de ligne | Corrigez la ligne indiquée. L'éditeur affiche les mêmes messages et montre la ligne. |

### Symptômes sans message

| Symptôme | Cause probable et remède |
| --- | --- |
| Les pages ne tournent pas. | L'inter de `PAGE_PREV` ou `PAGE_NEXT` est mal écrit : écrivez-le comme la radio l'affiche. |
| Tourner les pages décale un manche. | Le trim utilisé trimme encore : désactivez-le dans les modes de vol. |
| Une LED a une mauvaise couleur une fois sur deux. | Une case « Allow Lua override » n'est pas cochée. |
| Un appui agit sur plusieurs boutons. | Les boutons sont dans un groupe EdgeTX : réglez « Group » sur « --- ». |
| Un « ! » rouge marque une case. | L'inter logique n'est pas Bistable, ou V1 et V2 ne sont pas à « ---- ». |
| Un « E » rouge occupe un témoin. | Deux groupes commencent sur la même ligne : revoyez la disposition de la page. |
| L'état n'est pas repris au démarrage. | Le bouton n'a pas de sortie, ou l'inter logique n'est pas « Persistant ». |
| Un bouton n'est pas annoncé. | Le fichier son manque, ou l'inter `MUTE` est en position. |
| L'indicateur de page ou AUDIO n'apparaît pas. | Placez le widget SwPgNum ou SwAudio dans la barre de titre (étape ⑤, points **9** à **12**). |
| Une modification reste sans effet. | Redémarrez la radio. |
| Une croix rouge alors que le drone est armé. | La télémétrie est coupée ou trop lente (réglage Telem Ratio d'ELRS, jamais **Race**), ou le délai est trop court. |
| Ni coche ni croix. | Le capteur `FM` manque dans le modèle, la télémétrie est coupée sur le drone, ou cet état n'a pas de contrôle dans `[TELEMETRY]`. |
| Un texte ou un trait manque à l'écran, ou reste affiché à tort. | Créez un fichier vide `/WIDGETS/SwPage/classic.txt` sur la carte SD et redémarrez la radio : l'écran est alors redessiné en entier à chaque fois, comme avant la version 0.7.4. Signalez-le aussi, avec une photo. |
| Le toucher ne fait rien. | Faites un appui long sur l'écran. Vérifiez `TOUCH = ON` et la disposition App mode. Pendant le verrouillage en vol, le toucher est coupé. |
| Sélecteur 6 positions : une position ne fait rien. | C'est la position déjà en place : passez par une autre position, ou utilisez l'inter `SIXPOS_APPLY`. |

> 🧭 **Méthode.** Regardez la barre de titre, lisez le message, corrigez la ligne indiquée, puis redémarrez la radio. En cas de doute, revenez à la dernière copie du fichier qui fonctionnait : l'éditeur garde un historique de vos versions.

## Sûreté

EdgeTX Switcher est conçu pour ne jamais laisser une sortie dans un état inconnu.

- **Le fichier est contrôlé avant toute action.** À la moindre erreur, aucune sortie n'est modifiée.
- **Seuls les boutons SW1 à SW6 déclenchent une fonction** (ou les positions du sélecteur 6 positions), ainsi que le toucher des cases en mode tactile, si vous l'activez. Jamais un inter.
- **Pendant le verrouillage en vol**, ni les boutons, ni le toucher, ni les touches du widget n'agissent.
- **Un groupe RADIO a toujours une sortie active.** La nouvelle sortie s'active avant que l'ancienne se coupe.
- **L'écran montre l'état réel.** Une sortie modifiée ailleurs dans le modèle est rétablie aussitôt.
- **La radio ne démarre jamais verrouillée**, et désarmer déverrouille toujours, même si le script rencontre une erreur. Si la voie d'armement est un instant illisible en vol, la radio reste verrouillée.
- **Si la radio redémarre d'elle-même en vol** (coupure ou blocage), EdgeTX repart sans lancer les scripts Lua. Les inters logiques Bistables gardent leur état : vos fonctions restent comme avant la coupure, mais les boutons SW1 à SW6 et leur affichage n'agissent plus. Posez-vous, puis éteignez et rallumez la radio.

> ⚠️ **Précautions**
>
> - Retirez les hélices avant d'essayer un paramétrage qui touche aux gaz.
> - Gardez l'armement sur un inter physique de la radio.
> - Après chaque modification, contrôlez chaque bouton, page par page.
> - Gardez une copie de votre fichier hors de la radio.

### La charge de la radio

EdgeTX Switcher est prévu pour rester léger, même sur les radios les moins puissantes :

- EdgeTX calcule et envoie les voies dans une tâche prioritaire ; les scripts Lua passent toujours après. EdgeTX Switcher ne peut donc pas retarder les ordres de pilotage.
- L'écran n'est redessiné que là où quelque chose change. Vingt fois par seconde, le script utilise environ 580 instructions Lua et l'affichage environ 300, pour une limite de 20 000 fixée par EdgeTX. L'appui sur un bouton en demande environ 5 000, et un changement de page 14 000 au plus. Avec douze voies contrôlées par la télémétrie, le maximum, le script monte à 3 000. Ces mesures sont faites sur le banc d'essai, avec le vrai code du script.
- Avec le firmware EdgeTX 2.12.5 compilé pour ordinateur, l'affichage de la radio demande environ deux fois moins de travail qu'avec la version 0.7.3, pour la même image.
- Le fichier de paramétrage est lu par petits morceaux au démarrage, puis les parties qui ne servent qu'à le lire sont libérées de la mémoire.

Pour voir la charge réelle sur votre radio, ouvrez l'écran **Statistiques** du menu principal, page **DEBUG** : **Tmix max** est le calcul des voies le plus long, et **Lua scripts** donne la durée la plus longue des scripts. Remettez les valeurs à zéro sur cette page, utilisez la radio au sol quelques minutes en changeant de page, puis relisez-les.

## Radios compatibles

EdgeTX Switcher s'adapte seul à la taille de l'écran, aux polices et aux LEDs de la radio. Le même fichier donne le même écran sur chaque radio.

![Le même paramétrage sur quatre tailles d'écran](../img/radios.png)

| Radio | Écran | À faire | État |
| --- | --- | --- | --- |
| RadioMaster TX15 MAX | 480 × 320 | Rien | ✅ Essayée sur la radio |
| RadioMaster TX15, GX15 | 480 × 320 | Rien | Prévue, pas encore essayée |
| RadioMaster TX16S MK3 | 800 × 480 | Rien | Prévue, pas encore essayée |
| RadioMaster GX10 | 320 × 240 | Rien (version d'EdgeTX plus récente que 2.12.5) | Prévue, pas encore essayée |
| Jumper T15 Pro, T15-H7, T22 | 480 × 320 | Rien | Prévue, pas encore essayée |
| Jumper T18H7 | 480 × 272 | Rien | Prévue, pas encore essayée |
| HelloRadioSky V15 | 480 × 272 | Rien | Prévue, pas encore essayée |
| HelloRadioSky V12 | 320 × 240 | Rien | Prévue, pas encore essayée |
| FlySky ST16 | 480 × 320 | Rien | Prévue, pas encore essayée |
| Jumper T15 | 480 × 320 | Boutons réglés sur **Toggle** : ses LEDs ne sont pas pilotables. | Prévue, pas encore essayée |
| FlySky PA01 | 320 × 240 | Quatre boutons : `BUTTONS = SW1 SW2 SW3 SW4 - -` | Prévue, pas encore essayée |
| RadioMaster TX16S MK II et MK I, Jumper T16 et T18 | 480 × 272 | Sélecteur 6 positions : `SIXPOS = 6POS` | ⚠️ Expérimentale : jamais essayée sur une vraie radio |

« Prévue, pas encore essayée » : la radio est prise en compte (taille d'écran, polices, LEDs, boutons) et vérifiée par le banc d'essai, mais personne ne l'a encore essayée en vrai. Faites un essai complet au sol, hélices retirées, avant de voler.

| Non prises en charge | Raison |
| --- | --- |
| Radios à écran monochrome (Boxer, Zorro, TX12, Pocket, MT12…) | Le widget a besoin d'un écran couleur. |
| Radios couleur sans boutons de fonction ni sélecteur 6 positions (FlySky NV14, EL18…) | Il n'y a pas de boutons à transformer en pages de boutons. |

Le mode tactile demande une radio à écran tactile (TX15, TX16S, T18…). Sur un écran de 320 px de large, préférez trois colonnes au plus et des textes courts.

## Lexique

| Terme | Définition |
| --- | --- |
| 2POS | Type de bouton qui change de position à chaque appui. |
| App mode | Disposition d'une vue d'EdgeTX : un seul widget sur tout l'écran, sans barre du haut ni trims d'EdgeTX. |
| Barre du haut | Bandeau en haut de l'écran : état de la radio, heure, widgets de la barre. |
| Mode tactile | Option d'EdgeTX Switcher qui permet de toucher les cases à l'écran. |
| Plein écran | État d'un widget qui reçoit le toucher et les touches de la radio. Il s'obtient par un appui long. |
| Sélecteur 6 positions | Six touches lumineuses dont une seule est enfoncée à la fois (TX16S MK II, T16, T18). |
| Capteur | Valeur reçue du drone par la télémétrie, listée dans **Modèle > Télémétrie**. `FM` est le mode de vol. |
| Bistable | Type d'inter logique qui garde son état. C'est le seul qu'un script peut commander. |
| Bouton MOMENTARY | Bouton du menu Footer qui donne une courte impulsion à chaque appui. |
| Bouton seul | Bouton qui n'est dans aucun groupe : chaque appui l'allume ou l'éteint. |
| Fonction spéciale | Ligne du modèle qui déclenche une action. L'une d'elles lance le moteur. |
| Groupe | Boutons qui se suivent et forment un même réglage : un seul est actif à la fois. |
| Inter logique | Interrupteur virtuel du modèle, de L01 à L64. |
| Menu Footer | Rangée de boutons commune à toutes les pages, affichée tant qu'on maintient son inter. |
| Moteur | Le script `swpage.lua`. Il lit les boutons et commande les sorties, les LEDs et les annonces. |
| Page | Un jeu de fonctions pour les six boutons. |
| Sortie | Ce qu'un bouton commande : un inter logique ou une variable globale. |
| SwPage, SwPgNum, SwAudio | Noms techniques des widgets : le tableau des boutons, l'indicateur de page et l'indicateur AUDIO ON / OFF. |
| Tableau d'état | Les cases du bas de l'écran, qui affichent l'état des voies. |
| Témoin de groupe | Case carrée à gauche d'une ligne : numéro du bouton actif du groupe. |
| Télémétrie | Informations envoyées par le drone à la radio. |
| Toggle | Type de bouton actif seulement pendant l'appui. |
| Variable globale | Valeur numérique du modèle, de GV1 à GV15, lue par les mixages. |
| Voie | Signal envoyé au drone, de CH1 à CH32. |
| Widget | Petit programme d'affichage placé dans une zone de l'écran. |

## Signaler un problème

Les problèmes, questions et idées s'écrivent sur la page du projet, sur GitHub : [github.com/edgetx-switcher/edgetx-switcher.github.io/issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues). Un compte GitHub gratuit est nécessaire. Écrivez en **français ou en anglais**.

Indiquez la radio, sa version d'EdgeTX, la version d'EdgeTX Switcher (affichée par la roue dentée du menu Footer dans le fichier livré), ce que vous avez fait, ce que vous attendiez et ce qui s'est passé. Le message affiché par la radio, votre fichier de paramétrage (`/SCRIPTS/SWPAGE/<modèle>.txt`) et une photo de l'écran aident beaucoup. Avec l'éditeur, ⚙️ > **Signaler un problème** copie pour vous les informations utiles.

Les signalements sont publics : n'y mettez rien de personnel.

## Historique des versions

| Version | Apports |
| --- | --- |
| 0.7.5 | **Installation plus simple** : si l'écran est mal réglé ou si le moteur n'est pas lancé, le message dit quoi faire, avec les mots des menus de la radio. Nouveau widget **SwAudio** pour la barre de titre : AUDIO ON ou AUDIO OFF selon l'inter `MUTE`. Le paramétrage et les fichiers restent les mêmes. |
| 0.7.4 | **Affichage plus léger**, sans changement d'aspect : la radio garde à l'écran ce qui ne change pas, au lieu de tout redessiner vingt fois par seconde. Le paramétrage et les fichiers restent les mêmes. |
| 0.7.3 | **Confirmation par la télémétrie** (section facultative `[TELEMETRY]`) : une petite coche verte dans la case du tableau d'état quand le drone confirme l'état demandé, une petite croix rouge et une annonce quand il ne le confirme pas. Délai et annonce communs ou propres à chaque voie. Sans cette section, rien ne change. |
| 0.7.2 | Verrouillage en vol plus sûr : si la voie d’armement est un instant illisible, la radio reste verrouillée ; en cas d’erreur du script, désarmer rend toujours l’écran tactile. |
| 0.7.1 | Première version publiée : EdgeTX Switcher (le script de la radio) et son éditeur EdgeTX Switcher Config. |

## Annexe : installer à la main

Cette annexe ne sert que si vous ne voulez pas utiliser l'éditeur : il fait lui-même tout ce qui suit.

Les images viennent d'une radio en 480 x 320. Les mots entre parenthèses sont ceux d'une radio en anglais ; certains menus restent en anglais même sur une radio en français. Sur une radio sans écran tactile, la molette et la touche ENTER remplacent le toucher.

### ① Copier les fichiers sur la carte SD

Téléchargez `EdgeTX-Switcher_v<version>.zip` sur la [page de téléchargement](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest). Décompressez le paquet et copiez son contenu à la racine de la carte SD : les dossiers `SCRIPTS` et `WIDGETS` se placent d'eux-mêmes. Sur la carte, les fichiers gardent leurs noms techniques.

| Fichier | Dossier de la carte SD |
| --- | --- |
| `swpage.lua` (le moteur) | `/SCRIPTS/FUNCTIONS/` |
| `swlib.lua` et le dossier `LANG` | `/SCRIPTS/SWPAGE/` |
| votre fichier de paramétrage | `/SCRIPTS/SWPAGE/` |
| widget **SwPage** (les boutons et le tableau) | `/WIDGETS/SwPage/` |
| widget **SwPgNum** (l'indicateur de page) | `/WIDGETS/SwPgNum/` |
| widget **SwAudio** (l'indicateur AUDIO ON / OFF) | `/WIDGETS/SwAudio/` |

**Le fichier de paramétrage porte le nom exact du modèle.** Pour le modèle « TinyWhoop », il s'appelle `TinyWhoop.txt`. Un exemple commenté se trouve dans chaque langue : `LANG/FR/MODEL_EXAMPLE.txt`, `LANG/EN/MODEL_EXAMPLE.txt`…

Les fichiers son des annonces (`.wav`) vont dans le dossier des sons de votre langue, par exemple `/SOUNDS/fr/`.

### ② Préparer les boutons SW1 à SW6

Touchez le logo EdgeTX, puis **Modèles Settings** (Model Settings), et descendez jusqu'à **Inters paramétrables** (Customizable Switches). Réglez les six boutons ainsi :

| Réglage | Valeur |
| --- | --- |
| Type | **2-POS** |
| Group | **---** (aucun) |
| Allow Lua override, sous la couleur OFF | **activé** |
| Allow Lua override, sous la couleur ON | **activé** |

Dans **Vérifs avant vol** (Pre-start Checks), partie **Inters** (Switches), touchez SW1 à SW6 jusqu'à ce qu'ils soient blancs. Sinon, la radio s'arrête sur une alerte à chaque démarrage : c'est EdgeTX Switcher qui remet l'état des boutons.

Sur une radio à sélecteur 6 positions, cette étape ne s'applique pas.

### ③ Préparer les inters logiques

Chaque inter logique commandé par un bouton se règle ainsi : fonction **Bistable**, V1 et V2 à **---**, **Persistant activé**. Les variables globales ne demandent aucun réglage.

Pour le verrouillage en vol, ajoutez :

- l'inter logique **L60** : Bistable, V1 et V2 à **---**, **Persistant désactivé** ;
- une fonction spéciale : inter **L60**, action **Non tactile**, activée.

### ④ Lancer le moteur

Dans **Modèles Settings** (Model Settings), onglet **Fonctions spéciales** (Special Functions), touchez **+**, choisissez une ligne libre et remplissez-la :

| Interrupteur (Trigger) | Fonction (Function) | Valeur (Value) | Répéter (Repeat) | Activer (Enable) |
| --- | --- | --- | --- | --- |
| **ON** | **Script Lua** (Lua Script) | **swpage** | **On** | **activé** |

![À gauche, la fonction spéciale ; à droite, les six boutons de l'étape ②](img/install_model.png)

### ⑤ Placer les widgets

Réservez un écran aux boutons : vos autres écrans ne changent pas.

![Le menu UI Setup, puis l'onglet + et le bouton Add Screen](img/install_screen1.png)

- **1** et **2** : touchez le logo EdgeTX, en haut à gauche, puis **UI Setup**.
- **3** et **4** : touchez l'onglet **+**, puis **Add Screen**. Les réglages du nouvel écran s'ouvrent.

![La disposition Full screen, puis les trois réglages à couper](img/install_screen2.png)

- **5** : touchez le dessin de **Disposition** (Layout) et choisissez **Full screen**.
- **6** : coupez **Mode de vol** (Flight mode), **Curseurs** (Sliders) et **Trims**. Laissez **Barre titre** (Top bar) activée.
- **7** : touchez **Configurer widgets** (Setup widgets), puis le cadre.

![Le widget SwPage, puis l'onglet de la barre du haut](img/install_screen3.png)

- **8** : choisissez **SwPage**. Touchez le logo EdgeTX pour revenir aux réglages.
- **9** et **10** : touchez le premier onglet, **Barre sup.** (Top Bar), puis **Configurer widgets**.

![Une case libre de la barre, puis le widget SwPgNum](img/install_bar.png)

- **11** : touchez une case libre. Si la radio propose « Remove widget », la case est prise, même si elle paraît vide : essayez la suivante.
- **12** : choisissez **SwPgNum**, l'indicateur de page. Faites de même avec **SwAudio** dans une autre case si votre fichier a une ligne `MUTE` : il montre quand les annonces sont coupées.

Revenez à l'écran principal, puis glissez jusqu'au nouvel écran (ou touche PAGE).

![Les boutons, avec les deux indicateurs dans la barre du haut](img/install_done.png)

### ⑥ Libérer les trims utilisés

Un trim qui tourne les pages ou affiche le menu Footer ne doit plus décaler son manche. Dans les **modes de vol** du modèle, désactivez chacun de ces trims. Il reste utilisable par EdgeTX Switcher.

> ⚠️ Le trim désactivé ne trime plus son manche. Sur un drone FPV (Betaflight, iNav), les trims ne servent pas en vol : c'est sans conséquence. Sur un avion, un planeur ou un hélicoptère, n'utilisez pas les trims des manches pour EdgeTX Switcher.
