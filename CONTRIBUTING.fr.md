# Contribuer à EdgeTX Switcher

*[English version: CONTRIBUTING.md](CONTRIBUTING.md)*

Merci de votre intérêt ! EdgeTX Switcher est un projet gratuit et non commercial, tenu par un seul mainteneur sur son temps libre. Ces règles le gardent sûr pour les pilotes et gérable pour lui.

## Langues

**Les tickets (issues), discussions et relectures se font en français ou en anglais uniquement** (le mainteneur lit les deux). Le code, les commentaires du nouveau code, les messages de commit et les descriptions de pull request sont **en anglais**.

## Signaler un problème

Ouvrez un [ticket](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues/new/choose) et choisissez le formulaire adapté. Donnez les versions (dans l'éditeur : ⚙️ > 🔧 > **Signaler un problème** > **Copier les informations**), la radio et sa version d'EdgeTX, ce que vous avez fait, ce que vous attendiez et ce qui s'est passé. Les tickets sont publics : n'y mettez rien de personnel.

## Proposer une modification

1. **Ouvrez d'abord un ticket** qui décrit ce que vous voulez changer et pourquoi. Attendez l'accord du mainteneur avant d'écrire du code : une pull request sans ticket accepté au préalable peut être fermée.
2. Faites une copie du dépôt (fork) et travaillez sur une branche.
3. Ouvrez une pull request et remplissez **toutes les parties du modèle, en anglais** : ce que la modification apporte aux utilisateurs, pourquoi, comment elle a été essayée, et le ticket lié.
4. Tous les tests automatiques doivent réussir. Ajoutez des tests pour ce que vous changez.
5. Le mainteneur relit, peut demander des changements et **peut refuser toute contribution**, même bonne, si elle ne convient pas au projet. Rien n'est intégré sans sa relecture.

## Règles du projet

- **La sécurité en vol d'abord.** Rien ne doit changer ce que la radio envoie au modèle sans que le pilote le sache. En cas de doute, le comportement le plus sûr l'emporte.
- **Confidentialité.** L'éditeur n'envoie jamais rien sur Internet : ni statistiques, ni polices, scripts ou services chargés de l'extérieur. Le test `config/test/ui16.py` le vérifie.
- **Ne jamais écraser sans demander.** Toute écriture sur la carte SD ou dans un modèle demande confirmation et garde une copie de ce qu'elle remplace.
- **La radio et l'éditeur restent identiques.** Toute modification du format, des contrôles, des messages ou de la mise en page se fait à la fois dans le script de la radio (`widget/sd/…/swlib.lua`, widgets) et dans l'éditeur (`config/src/core.js`, `config/src/radio.js`), avec des tests des deux côtés.
- **Ressources de la radio.** Le script doit rester dans les limites d'EdgeTX (mémoire, 20 000 instructions par appel) ; le banc d'essai les mesure.
- **Personne ne saisit de code balisé.** Dans l'éditeur, tout se choisit dans des listes, palettes et fenêtres.
- **Les nouveaux messages** sont traduits dans les 14 langues de la radio (générateurs dans `widget/tools/`).
- **La documentation** décrit seulement la version en cours, pour les utilisateurs en général, avec des mots simples. Les manuels anglais et français sont mis à jour ensemble.
- **Les mots-clés** du fichier de paramétrage restent en anglais ; les textes des boutons ne sont jamais traduits.

## Traductions

Les corrections des traductions sont les bienvenues sous forme de pull request : les manuels dans `widget/docs/<LANG>/`, les textes de l'éditeur dans `config/src/lang/<code>.json` (voir [widget/docs/README.md](widget/docs/README.md)). Les échanges à leur sujet se font quand même en français ou en anglais.

## Licence des contributions

En contribuant, vous acceptez que votre contribution soit publiée sous la licence [GPL-3.0 ou ultérieure](LICENSE) du projet, et vous confirmez avoir le droit de la publier.

## Comportement

Soyez aimable et patient : voir [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
