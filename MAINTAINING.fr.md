# Guide du mainteneur : mettre en ligne et faire vivre le projet

*Pour le mainteneur (compte `tech8core`, organisation `edgetx-switcher`). Les menus de GitHub sont en anglais : leurs noms sont écrits tels qu'ils s'affichent.*

**Contenu**

1. [Mettre le projet en ligne (une seule fois)](#1-mettre-le-projet-en-ligne-une-seule-fois)
2. [Les réglages du dépôt (une seule fois)](#2-les-réglages-du-dépôt-une-seule-fois)
3. [La première publication](#3-la-première-publication)
4. [Recevoir un ticket](#4-recevoir-un-ticket)
5. [Recevoir une proposition de code (pull request)](#5-recevoir-une-proposition-de-code-pull-request)
6. [Publier une nouvelle version](#6-publier-une-nouvelle-version)
7. [Réponses toutes prêtes](#7-réponses-toutes-prêtes)

## 1. Mettre le projet en ligne (une seule fois)

### 1.1 Créer le dépôt vide

1. Sur github.com, connecté en `tech8core`, cliquez sur **+** (en haut à droite) puis **New repository**.
2. **Owner** : choisissez `edgetx-switcher` (l'organisation, pas votre compte).
3. **Repository name** : `edgetx-switcher.github.io`, exactement.
4. Cochez **Public**. Ne cochez **rien** d'autre (ni README, ni .gitignore, ni licence : tout est déjà dans les fichiers fournis).
5. Cliquez sur **Create repository**.

➜ Une page presque vide s'affiche, avec « Quick setup ». C'est normal.

### 1.2 Installer GitHub Desktop

GitHub Desktop est le logiciel gratuit de GitHub qui envoie des fichiers sans taper de commande.

1. Téléchargez-le sur **desktop.github.com** et installez-le.
2. Au premier lancement : **Sign in to GitHub.com**. Le navigateur s'ouvre : connectez-vous en `tech8core` (avec la double authentification), puis acceptez **Authorize desktop**.
3. Dans **Configure Git**, laissez le nom proposé et cochez l'adresse e-mail en `…@users.noreply.github.com` si elle est proposée (elle garde votre vraie adresse privée).

### 1.3 Récupérer le dépôt sur l'ordinateur

1. Dans GitHub Desktop : **File > Clone repository**, onglet **GitHub.com**.
2. Choisissez `edgetx-switcher/edgetx-switcher.github.io`. Gardez le dossier proposé (**Local path**, en général `Documents\GitHub\edgetx-switcher.github.io`).
3. Cliquez sur **Clone**.

➜ Le dossier existe maintenant sur votre ordinateur. **Repository > Show in Explorer** (Windows) ou **Show in Finder** (Mac) l'ouvre.

### 1.4 Copier les fichiers du projet

1. Décompressez `edgetx-switcher.github.io_depot_v0.7.4_v0.22.0.zip` (clic droit > **Extraire tout**).
2. Ouvrez le dossier extrait `edgetx-switcher.github.io` : vous voyez `.github`, `config`, `tools`, `widget`, `README.md`, `LICENSE`…
3. Sélectionnez **tout son contenu** (Ctrl+A) et copiez-le (Ctrl+C).
4. Collez-le (Ctrl+V) dans le dossier ouvert à l'étape 1.3.

⚠️ **Sur Mac**, les éléments dont le nom commence par un point (`.github`, `.gitignore`) sont cachés : appuyez sur **Cmd+Maj+.** dans le Finder pour les voir avant de tout sélectionner. Ils sont indispensables (tickets, tests automatiques).

➜ Dans GitHub Desktop, la colonne de gauche affiche plusieurs centaines de fichiers modifiés (« changed files »).

### 1.5 Envoyer sur GitHub

1. En bas à gauche de GitHub Desktop, dans **Summary**, écrivez : `First version`.
2. Cliquez sur **Commit to main**.
3. Cliquez sur **Publish branch** (ou **Push origin**) en haut.

➜ Sur github.com, la page du dépôt montre les dossiers et, dessous, le texte du README avec l'image de la radio.

## 2. Les réglages du dépôt (une seule fois)

Tous ces réglages sont dans l'onglet **Settings** du dépôt (pas ceux de votre compte).

| Où | Quoi faire | Pourquoi |
| --- | --- | --- |
| **Pages** | **Source** : choisissez **GitHub Actions**. | La page de l'éditeur est fabriquée et publiée automatiquement. |
| **Environments > github-pages** | Dans **Deployment branches and tags**, cliquez sur **Add deployment branch or tag rule**, choisissez **Tag**, écrivez `switcher-v*`, puis **Add rule**. Gardez la règle `main` déjà présente. | Autorise la publication de la page à chaque nouvelle version. (Si `github-pages` n'apparaît pas encore, faites-le après la première publication, partie 3.) |
| **Actions > General** | **Fork pull request workflows from outside collaborators** : **Require approval for all external contributors**. **Workflow permissions** : laissez **Read repository contents and packages permissions**, et laissez décoché **Allow GitHub Actions to create and approve pull requests**. | Aucun test proposé par un inconnu ne tourne sans votre accord. |
| **Rules > Rulesets** | **New ruleset > New branch ruleset**. Nom : `main`. **Enforcement status** : Active. **Target branches** : **Add target > Include default branch**. Cochez **Restrict deletions** et **Block force pushes**. **Create**. | Personne, pas même vous par erreur, ne peut effacer l'historique. |
| **Advanced Security** (ou **Code security**) | **Private vulnerability reporting** : **Enable**. | Une faille peut vous être signalée en privé. |
| **General > Features** | Décochez **Wikis**, **Projects** et **Discussions** (s'ils sont cochés). Laissez **Issues** coché. | Un seul endroit pour les échanges : les tickets. |
| Onglet **Issues > Labels** | **New label** : `radio test`, une couleur, **Create label**. | Étiquette posée automatiquement sur les essais de radios. |
| Page d'accueil du dépôt, roue dentée ⚙️ à côté de **About** | **Description** : `Pages of buttons for EdgeTX radios, and their visual editor`. **Website** : `https://edgetx-switcher.github.io/`. **Topics** : `edgetx`, `radiomaster`, `fpv`, `rc`, `lua`. **Save changes**. | Le projet est trouvé par les recherches, et l'adresse de l'éditeur est en haut de la page. |
| Bouton **Watch** (en haut du dépôt) | **Custom** : cochez **Issues**, **Pull requests**, **Releases**, **Security alerts**. | Vous recevez un e-mail à chaque ticket ou proposition. |

### Les tests automatiques

Après l'envoi (1.5), l'onglet **Actions** montre la tâche **Tests** : un rond jaune pendant qu'elle tourne (une dizaine de minutes), puis ✅ vert. Les tests de l'éditeur sont répartis entre 12 machines qui travaillent en même temps (**Editor, part 1 of 12**…) ; aucun n'est retiré. Si une croix rouge apparaît : cliquez dessus, puis sur la partie en rouge, copiez le texte d'erreur et donnez-le-moi.

## 3. La première publication

1. Onglet **Actions**, à gauche **Prepare a release**, puis à droite **Run workflow** > **Run workflow** (bouton vert).
   ➜ Après 2 à 3 minutes, ✅ vert : les deux fichiers zip sont fabriqués. Les tests ne sont pas rejoués si la tâche **Tests** a déjà réussi sur ce même envoi ; si elle tourne encore, sa fin est attendue ; sinon, tous les tests sont lancés ici.
2. Onglet **Code**, puis le lien **Releases** dans la colonne de droite (ou directement `https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases`). Un brouillon n'apparaît pas dans la colonne : ouvrez la page **Releases**. La version marquée **Draft** est là. Cliquez sur le crayon ✏️.
3. Relisez le texte (il vient de `RELEASE_NOTES.md`) et vérifiez que les fichiers sont en bas (les deux zips et `index_v….html`). **Set as the latest release** doit être coché.
4. Descendez tout en bas et cliquez sur **Publish release**. Si le bouton affiche **Update release**, la version est déjà publiée : ne cliquez pas.
   ➜ La tâche **Publish the editor page** démarre dans **Actions** (2 à 3 minutes).
5. Ouvrez **https://edgetx-switcher.github.io/** : l'éditeur s'affiche, avec la promesse de confidentialité sur l'accueil.

Si la tâche **Publish the editor page** échoue avec « not allowed to deploy to github-pages », faites le réglage **Environments** de la partie 2, puis dans **Actions > Publish the editor page**, **Run workflow**… sur **Use workflow from** choisissez l'onglet **Tags** et la version publiée.

## 4. Recevoir un ticket

Vous recevez un e-mail. Sur la page du ticket :

- **Répondre** : écrivez en bas, puis **Comment**. Pour une réponse fréquente, reprenez une [réponse toute prête](#7-réponses-toutes-prêtes).
- **Ranger** : à droite, **Labels** (`bug`, `enhancement`, `question`, `duplicate`, `wontfix`, `radio test`…).
- **Fermer** quand c'est réglé ou refusé : **Close issue** (flèche à côté : **Close as not planned** pour un refus).
- **Me le confier** : copiez le texte du ticket (et ses fichiers) dans une conversation avec moi.
- Un message déplacé : menu **⋯** du commentaire > **Delete** ou **Hide** ; en dernier recours, **Block user** depuis le profil de la personne.

## 5. Recevoir une proposition de code (pull request)

Rien n'entre dans le projet sans que vous cliquiez sur **Merge**. Vérifiez dans l'ordre :

1. **Un ticket accepté existe** (lien « Closes #… » en haut de la description). Sinon : [réponse « pas de ticket »](#7-réponses-toutes-prêtes) et **Close pull request**.
2. **La description est remplie, en anglais**, et dit ce que la modification apporte. Sinon : demandez-le avec la réponse toute prête.
3. **Les tests** : pour un premier contributeur, GitHub affiche **Approve and run workflows**. Avant d'approuver, ouvrez l'onglet **Files changed** : si un fichier du dossier `.github/` est modifié, n'approuvez pas et demandez-moi conseil. Sinon, approuvez : les tests doivent finir en ✅ vert.
4. **Le fond** : donnez-moi l'adresse de la pull request suivie de `.patch` (exemple : `https://github.com/edgetx-switcher/edgetx-switcher.github.io/pull/12.patch`) en joignant le fichier téléchargé ; je relis le code, vérifie la sécurité en vol et la cohérence radio / éditeur, et vous dis quoi répondre.
5. **Décider** :
   - accepter : **Squash and merge** puis **Confirm squash and merge** ;
   - demander des changements : onglet **Files changed** > **Review changes** > **Request changes** ;
   - refuser : un commentaire poli ([réponse toute prête](#7-réponses-toutes-prêtes)), puis **Close pull request**.

En cas de doute, ne fusionnez pas : une proposition peut attendre.

### Si la page affiche le README au lieu de l'éditeur

Cela est arrivé à la toute première publication : GitHub n'a pas remplacé la page automatique du README, parce que la mise en ligne portait le même numéro de version du dépôt (le même « commit »). Il suffit qu'un nouvel envoi ait eu lieu (donc un nouveau numéro), puis de relancer à la main : **Actions > Publish the editor page > Run workflow**, branche `main`. Pour que `main` soit accepté, l'environnement **github-pages** (Settings > Environments) doit contenir une règle de branche `main` en plus de la règle `switcher-v*`. Pour savoir si l'éditeur est en ligne, ouvrez `https://edgetx-switcher.github.io/manifest.webmanifest` : du texte = en ligne, « 404 » = pas encore. Une fenêtre de navigation privée évite l'ancienne copie en cache. Pour les versions suivantes, chaque version a son propre numéro : le cas ne se reproduit pas.

## 6. Publier une nouvelle version

1. Je vous livre le dépôt mis à jour (un zip) avec la liste des fichiers supprimés, s'il y en a.
2. **D'abord**, dans GitHub Desktop, cliquez sur **Fetch origin** : si le bouton devient **Pull origin** (parce que vous avez modifié un fichier sur le site de GitHub), cliquez dessus. Ensuite, dans le dossier du dépôt sur votre ordinateur, supprimez les fichiers de la liste, puis ouvrez le dossier `edgetx-switcher.github.io` extrait du zip, sélectionnez **tout son contenu** (Ctrl+A, `.github` compris) et collez-le par-dessus (**Remplacer les fichiers**). Ne collez pas le dossier lui-même : les fichiers se retrouveraient un cran trop bas. Contrôle : GitHub Desktop doit montrer `config/VERSION` parmi les fichiers modifiés, et non `edgetx-switcher.github.io/config/VERSION`.
3. GitHub Desktop montre les changements : **Summary** = le résumé que je vous donne, **Commit to main**, **Push origin**.
4. Attendez ✅ vert dans **Actions > Tests**, puis refaites la [partie 3](#3-la-première-publication) (étapes 1 à 5).

La tâche **Prepare a release** refuse de refaire une version qui existe déjà : un numéro publié n'est jamais réutilisé.

## 7. Réponses toutes prêtes

Pour les enregistrer une fois pour toutes : photo de profil > **Settings > Saved replies**. Elles apparaissent ensuite par l'icône ↩️ au-dessus de chaque zone de réponse.

**Demander des informations**
> Thanks for the report! Could you add the radio, its EdgeTX version, the EdgeTX Switcher version, and, if you use the editor, ⚙️ > 🔧 > Report a problem > Copy the information? Your settings file (/SCRIPTS/SWPAGE/<model>.txt) would help too.
>
> Merci pour le signalement ! Pourriez-vous ajouter la radio, sa version d'EdgeTX, la version d'EdgeTX Switcher et, si vous utilisez l'éditeur, ⚙️ > 🔧 > Signaler un problème > Copier les informations ? Votre fichier de paramétrage (/SCRIPTS/SWPAGE/<modèle>.txt) aiderait aussi.

**Écrire en anglais ou en français**
> Thanks for your message. I can only answer in English or French: could you write it again in one of these languages? An online translator is fine.
>
> Merci pour votre message. Je ne peux répondre qu'en français ou en anglais : pourriez-vous l'écrire à nouveau dans l'une de ces langues ? Un traducteur en ligne convient très bien.

**Idée acceptée**
> Good idea, thank you! I keep it for a next version. I will post here when it is available.

**Idée refusée**
> Thank you for the idea. I prefer not to add it: it would make EdgeTX Switcher harder to use or to maintain for most pilots. I close this issue, but thank you for taking the time to write it.

**Pull request sans ticket**
> Thank you for your work! As explained in CONTRIBUTING.md, every change starts with an issue where we agree on it first. Could you open one describing what this brings and why? I close this pull request for now; it can be reopened once the issue is agreed.

**Description à compléter**
> Thank you! Before I can review it, please fill in every part of the pull request template in English: what it brings to users, why, how it works and how it was tested.

**Pull request refusée**
> Thank you very much for your work. I have decided not to merge it, because [reason]. I know it is disappointing; your interest in the project is really appreciated.

**Doublon**
> Thanks! This is already followed in #[number], so I close this one. Please add your remarks there.

**Pas de réponse depuis longtemps**
> I close this issue as there has been no news for a while. Feel free to reopen it with the requested information.

**Essai sur une radio reçu**
> Thank you very much for this test! It helps every pilot with this radio. I will update the compatibility table of the manual.
