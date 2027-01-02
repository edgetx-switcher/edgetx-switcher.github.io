# EdgeTX Switcher

**Plusieurs pages de fonctions pour les six boutons lumineux SW1 à SW6 de votre radio EdgeTX couleur**, et **EdgeTX Switcher Config**, un éditeur visuel pour les régler depuis un ordinateur, un téléphone ou une tablette.

*[English version: README.md](README.md)*

![Les six boutons de la radio et leur page à l'écran](widget/docs/img/radio.png)

## Installer : l'éditeur fait tout

1. Ouvrez **[https://edgetx-switcher.github.io/](https://edgetx-switcher.github.io/)** dans Chrome ou Edge, sur un ordinateur ou un téléphone Android, et **installez-le** : c'est l'éditeur, EdgeTX Switcher Config ([pas à pas, pour chaque appareil](widget/docs/FR/EDITOR.md#installer-léditeur)).
2. Branchez la radio en USB (mode **Stockage USB**), touchez **Nouveau projet** et choisissez la radio.
3. Préparez vos boutons, puis **Sauvegarder**.
4. **Exporter une copie sous…** vers la radio : l'éditeur y installe tout et dit sur quel écran sont vos boutons.

Il n'y a rien à copier ni à régler à la main sur la radio. Tous les détails : [manuel d'utilisation, « Installer sur la radio »](widget/docs/FR/MANUAL.md#installer-sur-la-radio).

> ⚠️ **Page ouverte depuis Facebook, Messenger ou une autre application ?** L'éditeur ne peut pas s'installer de là. Touchez **⋮**, puis **Ouvrir dans un navigateur externe**.

**Essayer tout de suite, sans rien installer : [l'exemple, en TEST](https://edgetx-switcher.github.io/#demo).**

> 🔒 **Vos fichiers et vos réglages ne quittent jamais votre appareil. Rien n'est envoyé sur Internet.** La page **Annonces** télécharge son moteur vocal une seule fois, seulement si vous le demandez ; vos annonces ne sont pas envoyées.
>
> L'adresse ci-dessus ne sert **qu'une seule fois**, pour récupérer l'éditeur, comme un téléchargement. Ensuite, l'éditeur fonctionne sans connexion, même en mode avion. GitHub, qui héberge la page, voit que la page a été visitée ; il ne voit jamais vos fichiers. Vous pouvez le vérifier vous-même : coupez le Wi-Fi, puis ouvrez l'éditeur.

Vous préférez ne jamais ouvrir d'adresse Internet ? Téléchargez **`EdgeTX-Switcher-Config-App_v….zip`** sur la [page de téléchargement](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest) : tout se passe ensuite sur votre ordinateur.

## Ce qu'il fait

| | |
| --- | --- |
| 📄 **Jusqu'à 15 pages** | Chaque page donne aux six boutons un nouveau rôle : modes de vol, limiteur de gaz, LEDs, bips… |
| 💡 **Des LEDs qui parlent** | Chaque bouton s'allume de la couleur de sa fonction, page par page. |
| 🔊 **Annonces vocales** | La radio annonce le réglage choisi et le numéro de page. L'éditeur crée de nouvelles annonces à partir d'un texte, avec la voix de votre choix. |
| 📊 **Tableau d'état** | Le bas de l'écran montre en clair l'état des voies importantes. |
| ⬅️➡️ **Menu Footer** | Une rangée de boutons en plus, appelée en maintenant un inter ; elle sert entre autres à tourner les pages. |
| 📡 **Confirmation par la télémétrie** | En option, une coche verte dans le tableau d'état quand le drone confirme l'état demandé ; une croix rouge et une annonce sinon. |
| 🔌 **Un bouton, un besoin** | Dans l'éditeur, un câble relie un interrupteur à « Armer », « Mode de vol » ou « Volets » ; les interrupteurs logiques et les voies sont écrits pour vous. |
| 🔒 **Verrouillage en vol** | Une fois armé, les boutons et l'écran tactile peuvent être verrouillés. |
| 👆 **Mode tactile** | En option, les boutons se touchent aussi à l'écran. |
| 🌍 **14 langues** | Messages de la radio, éditeur et manuels en anglais, français, espagnol, allemand, italien, portugais, néerlandais, polonais, russe, japonais, coréen, chinois, arabe et indonésien. |

Nécessite **EdgeTX 2.12 ou plus récent** sur une radio couleur à boutons de fonction (RadioMaster TX15, TX16S MK3, GX10, Jumper T15, T18H7, HelloRadioSky V12 / V15, FlySky ST16, PA01…) ou à sélecteur 6 positions (expérimental). Essayé en vrai sur la RadioMaster TX15 MAX ; l'état de chaque radio est dans [Radios compatibles](widget/docs/FR/MANUAL.md#radios-compatibles). **Essayez toujours au sol, hélices retirées, avant de voler.**

## Manuels

| Langue | Manuel d'utilisation | Manuel de l'éditeur |
| --- | --- | --- |
| English | [MANUAL.md](widget/docs/EN/MANUAL.md) | [EDITOR.md](widget/docs/EN/EDITOR.md) |
| Français | [MANUAL.md](widget/docs/FR/MANUAL.md) | [EDITOR.md](widget/docs/FR/EDITOR.md) |
| Español | [MANUAL.md](widget/docs/ES/MANUAL.md) | [EDITOR.md](widget/docs/ES/EDITOR.md) |
| Deutsch | [MANUAL.md](widget/docs/DE/MANUAL.md) | [EDITOR.md](widget/docs/DE/EDITOR.md) |
| Italiano | [MANUAL.md](widget/docs/IT/MANUAL.md) | [EDITOR.md](widget/docs/IT/EDITOR.md) |
| Português | [MANUAL.md](widget/docs/PT/MANUAL.md) | [EDITOR.md](widget/docs/PT/EDITOR.md) |
| Nederlands | [MANUAL.md](widget/docs/NL/MANUAL.md) | [EDITOR.md](widget/docs/NL/EDITOR.md) |
| Polski | [MANUAL.md](widget/docs/PL/MANUAL.md) | [EDITOR.md](widget/docs/PL/EDITOR.md) |
| Русский | [MANUAL.md](widget/docs/RU/MANUAL.md) | [EDITOR.md](widget/docs/RU/EDITOR.md) |
| 日本語 | [MANUAL.md](widget/docs/JA/MANUAL.md) | [EDITOR.md](widget/docs/JA/EDITOR.md) |
| 한국어 | [MANUAL.md](widget/docs/KO/MANUAL.md) | [EDITOR.md](widget/docs/KO/EDITOR.md) |
| 中文 | [MANUAL.md](widget/docs/ZH/MANUAL.md) | [EDITOR.md](widget/docs/ZH/EDITOR.md) |
| العربية | [MANUAL.md](widget/docs/AR/MANUAL.md) | [EDITOR.md](widget/docs/AR/EDITOR.md) |
| Bahasa Indonesia | [MANUAL.md](widget/docs/ID/MANUAL.md) | [EDITOR.md](widget/docs/ID/EDITOR.md) |

L'éditeur, les manuels, les messages de la radio et un guide rapide existent dans les 14 langues de la radio. Les manuels se lisent aussi en ligne : [edgetx-switcher.github.io/docs](https://edgetx-switcher.github.io/docs/). Le français et l'anglais font référence ; les 12 autres ont été traduits avec l'aide de l'IA et n'ont pas été relus par des personnes dont c'est la langue maternelle. Les corrections sont les bienvenues ([index de la documentation](widget/docs/README.md)).

## Signaler un problème, poser une question

Utilisez la page [Issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues/new/choose) (compte GitHub gratuit nécessaire). **Écrivez en français ou en anglais.** Dans l'éditeur, ⚙️ > 🔧 > **Signaler un problème** copie pour vous les numéros de version et le journal. Les signalements sont publics : n'y mettez rien de personnel.

Problème de sécurité ? Voir [SECURITY.md](SECURITY.md).

## Contribuer

Les idées, les essais sur d'autres radios et les traductions sont les bienvenus. Lisez d'abord [CONTRIBUTING.fr.md](CONTRIBUTING.fr.md) : ouvrez un ticket avant tout code, et décrivez chaque modification en anglais. Le mainteneur relit chaque contribution et peut la refuser.

Développeurs : [DEVELOPMENT.md](DEVELOPMENT.md) (organisation du dépôt, tests, fabrication).

## Sans garantie, à vos risques et périls

EdgeTX Switcher et EdgeTX Switcher Config sont des logiciels libres fournis **tels quels, sans aucune garantie** (voir l'article 15 de la [licence](LICENSE)). Vous les utilisez à vos risques et périls. Les commandes de pilotage ne sont jamais gérées par EdgeTX Switcher et restent indépendantes de lui, mais les boutons peuvent commander l'armement, les modes de vol, la puissance du VTX et plus encore : **après chaque modification, essayez au sol, hélices retirées, avant de voler.**

## Licence

Logiciel libre sous [licence publique générale GNU v3.0 ou ultérieure](LICENSE). Parties de tiers : [THIRD_PARTY.md](THIRD_PARTY.md).

EdgeTX Switcher est un projet indépendant, **ni affilié au projet EdgeTX, ni approuvé par lui**. EdgeTX, RadioMaster, Jumper, FlySky, HelloRadioSky et les autres noms appartiennent à leurs propriétaires et ne servent qu'à dire avec quoi le logiciel fonctionne.
