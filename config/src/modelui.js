/* ===== MODELUI: the "EdgeTX model" view: every setting of a model in plain words, and the logical switches edited =====
   Opened from the top bar or the welcome screen; uses the shell of the editor (top bar, SD card folder, journal,
   language). Read mode: nothing is written. Edit mode (logical switches): the changes wait aside, the views and the live
   test use them; MODELEDIT applies them to the original file and checks them; the review shows each change before / after,
   then the model is saved on the card (after a zip copy of the original, read back identical) or downloaded.
   Data from MODELREAD (decoding), ETXYAML (format check), MODELEDIT (changes), MODELSIM (live test).
   The model is the one of the set of the editor (app.js): read from the working place or imported, saved with the
   whole set by the menus of the top bar. Created by app.js: MODELUI({h, t, $, toast, Struct, needSD, logAdd, dialog,
   Busy, enc8, dec8, BACKUP_DIR, save, openMenu, hasSet, placeName, ensureModel, modelChanged, ownLs, onEnter, onLeave}). ===== */
const MODELUI_TEXT = {
fr:{
  mvBtn:'Modèle', mvBtnTip:'Lire tout le paramétrage d’un modèle EdgeTX (.yml), en clair', mvBack:'Boutons', mvBackTip:'Revenir à la configuration des boutons (le modèle ouvert et ses modifications en attente restent là)',
  mvTitle:'Modèle EdgeTX', mvRO:'Lecture seule : rien n’est écrit sur la carte ni dans le fichier. Le bouton Modification permet de changer les inters logiques.',
  mvPick:'Modèle de la carte SD', mvOpenFile:'Ouvrir un fichier .yml…', mvOpenTip:'Choisissez le fichier du modèle (/MODELS/modelN.yml). Vous pouvez ajouter RADIO/radio.yml dans la même sélection pour les types d’interrupteurs.',
  mvNone:'Aucun modèle ouvert.', mvNoneHelp:'Choisissez un modèle de la carte SD (dossier de la radio en stockage USB) ou ouvrez un fichier .yml. Le fichier RADIO/radio.yml, s’il est trouvé, donne les types d’interrupteurs (2 ou 3 positions, momentané) et le nom des potentiomètres.',
  mvSdBtn:'Choisir le dossier de la carte SD…', mvLoading:'Lecture de la carte SD…', mvNoModels:'Aucun modèle trouvé dans /MODELS de la carte.',
  mvWelcome:'Lire un modèle EdgeTX', mvWelcomeSub:'Tout le paramétrage d’un modèle, en clair',
  mvHead:'{name} · EdgeTX {ver}', mvFile:'Fichier : {file}', mvRadioFile:'avec RADIO/radio.yml', mvNoRadio:'sans RADIO/radio.yml (positions des interrupteurs affichées en 3 positions)',
  mvOkFmt:'Format vérifié : {n} réglages conformes au format EdgeTX {ver} de la radio « {board} ».', mvGuess:'(radio déduite du fichier)',
  mvMild:'(écrit par un autre outil, comme Companion : {n} texte(s) sans guillemets ou réglage(s) d’une autre radio, que la radio lit sans problème)', mvBadFmt:'{n} écart(s) avec le format EdgeTX {ver} de la radio « {board} » : voir Vérification.', mvUnknownVer:'Version d’EdgeTX non couverte ({ver}) : lecture sans vérification du format (versions vérifiées : {list}).',
  mvReadErr:'Ce fichier n’est pas un modèle EdgeTX lisible (ligne {line}).',
  sChannels:'Voies', sLs:'Inters logiques', sInputs:'Entrées', sGv:'Variables globales', sFm:'Phases de vol et trims', sSf:'Fonctions spéciales', sSw:'Interrupteurs, potentiomètres, trims', sOut:'Sorties', sMore:'Minuteurs, courbes, télémétrie', sAll:'Tout le fichier', sCheck:'Vérification',
  mvChHelp:'Chaque voie avec ses lignes de mixage dans l’ordre de la radio, et sous chaque ligne ce qui la commande (inters logiques, entrées, variables globales), jusqu’aux interrupteurs physiques.',
  mvNoMix:'Aucune ligne de mixage.', mvOps:'ADD:+= (ajoute)|MULT:*= (multiplie)|REPL::= (remplace)',
  mvWhen:'si {sw}', mvAlways:'toujours', mvFmOff:'inactif en {list}', mvTrimOff:'sans trim', mvDelay:'délai ↑{u} ↓{d}', mvSlow:'lent ↑{u} ↓{d}', mvOffset:'décalage {v}', mvCurve:'courbe {v}',
  mvOut:'Sortie : {min} à {max} %, neutre {ofs} %{rev}', mvRev:', inversée', mvUsedBy:'Utilisé par : {list}',
  mvLsAnd:'ET', mvLsOr:'OU', mvLsXor:'OU exclusif', mvLsSticky:'s’allume avec {a}, s’éteint avec {b}', mvLsEdge:'{a} relâché après une durée de {b} à {c}', mvLsEdgeMin:'{a} relâché après plus de {b}', mvLsEdgeHold:'{a} maintenu {b} (sans attendre le relâchement)',
  mvLsTimer:'{a} allumé, {b} éteint', mvLsDiff:'variation de {a} ≥ {b}', mvLsAdiff:'variation absolue de {a} ≥ {b}',
  mvLsAndSw:'et seulement si {sw}', mvLsDur:'reste allumé {v}', mvLsDelay:'s’allume après {v}', mvLsPersist:'Persistant (état gardé à l’extinction)', mvLsTele:'valeur dans l’unité brute du capteur', mvLsLua:'sans déclencheur : seul un script Lua (comme EdgeTX Switcher) peut le basculer',
  mvLsNone:'Aucun inter logique.', mvLoop:'(déjà montré plus haut)', mvMissing:'(n’existe pas dans ce modèle)',
  mvInHelp:'Entrées (onglet Entrées / Inputs de la radio) : d’où vient chaque entrée I1, I2…', mvInNone:'Aucune entrée.',
  mvGvHelp:'Valeur de chaque variable globale par phase de vol. « = FM0 » : reprend la valeur de la phase 0.', mvGvRange:'de {min} à {max}', mvGvUnused:'non utilisée',
  mvFmHelp:'Phases de vol définies, avec le réglage de chaque trim. FM0 est la phase par défaut. Un trim désactivé ne règle plus le neutre de son manche : ses boutons peuvent alors servir à autre chose, par exemple à tourner les pages d’EdgeTX Switcher.', mvFmFade:'fondu entrée {i} / sortie {o}', mvPotsH:'Potentiomètres et curseurs', mvPotsHelp:'Leur type et leur nom se règlent dans la radio (Matériel), pour toute la radio. Les curseurs affichés à l’écran (S1 / S2) se règlent, eux, par écran du modèle : partie Écrans.', mvTrimsH:'Trims', mvTrimCard:'Trim {s}', mvPotNone:'désactivé dans la radio (aucun)', mvPotPot:'potentiomètre', mvPotDet:'potentiomètre avec cran central', mvPotSl:'curseur', mvPotMp:'sélecteur multipositions', mvPotAxis:'axe', mvPotSw:'interrupteur', mvPotUnknown:'type inconnu (pas de RADIO/radio.yml)', mvPotInv:'inversé', mvPotUnused:'utilisé par aucun réglage du modèle', mvSwPage:'Page {n} / {of}', mvSwPrev:'Page précédente', mvSwNext:'Page suivante', mvSwFooter:'Menu Footer', mvSwLocked:'Radio verrouillée (armée) : les boutons ne répondent plus, comme sur la radio.', mvNoSwitcher:'SW1–SW6 manipulés directement : ouvrez le fichier des boutons de ce modèle pour les essayer par les pages d’EdgeTX Switcher.', sScr:'Écrans', mvGScr:'Écran {n}', mvScrApp:'App mode', mvScrTop:'Barre du haut', mvScrFm:'Mode de vol', mvScrSl:'Curseurs ({pots})', mvScrTr:'Trims', mvScrMir:'Miroir', mvScrEmpty:'aucun widget', mvScrAppNote:'App mode : un seul widget sur tout l’écran, sans barre du haut, curseurs ni trims d’EdgeTX (mode tactile d’EdgeTX Switcher).', mvScrHelp:'Les vues principales du modèle (écrans) : disposition, widgets, et ce qu’EdgeTX affiche autour (barre du haut, mode de vol, curseurs, trims). Chaque élément affiché réduit la place des widgets.', mvScrFitOk:'Le widget EdgeTX Switcher a la place qu’il exige.', mvScrFitBad:'Le widget EdgeTX Switcher n’a pas sa place : il exige la disposition 1 x 1 avec la barre du haut seule (sans mode de vol, curseurs {pots} ni trims), ou App mode. La radio affichera « écran en disposition 1x1 exigé ». EdgeTX Switcher le corrige à chaque sauvegarde ou copie depuis la page des boutons ; ici : « Donner sa place au widget ».', mvScrFix:'Donner sa place au widget', mvScrToApp:'Passer en App mode (mode tactile)', mvScrTo1x1:'Passer en 1 x 1 avec la barre du haut', mvAddFm:'Ajouter une phase de vol', mvFmUsed:'FM{n} est utilisée par : {list}. Ces réglages ne la trouveront plus.', mvFm0:'phase par défaut, active quand aucune autre ne l’est', mvFmDelQ:'Supprimer la phase FM{n} ?', mvFmDelNote:'Son nom, son inter, ses fondus, ses trims et ses valeurs des variables globales sont effacés.', mvFmNoSw:'Sans inter, cette phase ne sera jamais active.', mvFFadeIn:'Fondu d’entrée', mvFFadeOut:'Fondu de sortie', mvFmTrimHelp:'« celui de FMn » : le trim de cette phase est partagé avec FMn ; « + » : avec un décalage propre à cette phase. Un trim désactivé ne règle plus le neutre de son manche.', mvTrimPlus:'+ décalage', mvGvOther:'Régler une autre variable…', mvGvPopup:'valeur affichée quand elle change', mvGvPopupL:'Afficher la valeur sur la radio quand elle change', mvGvUnit:'Unité', mvGvUnitNone:'aucune', mvGvPrec:'Précision', mvGvPrec0:'unité (1)', mvGvPrec1:'dixième (0,1)', mvGvVals:'Valeur dans chaque phase de vol', mvGvOwn:'Valeur propre', mvGvValHelp:'« = FMn » : la phase reprend la valeur de la phase n. La valeur reste comprise entre le minimum et le maximum.', mvP_range:'minimum et maximum', mvP_gvval:'valeur hors de la plage', mvP_trim:'trim', mvP_fadeIn:'fondu d’entrée', mvP_fadeOut:'fondu de sortie', mvTrimNone:'désactivé', mvTrimOwn:'propre', mvTrimFrom:'celui de FM{n}', mvTrimAdd:' (+)', mvTrims:'Trims :', mvTrim3pos:'utilisé comme inter 3 positions',
  mvAddSf:'Ajouter une fonction spéciale', mvSfOwn:'Gérée par EdgeTX Switcher (script des pages ou verrouillage tactile) : elle se règle depuis la page des boutons.', mvSfWhen:'Déclencheur', mvSfType:'Fonction', mvSfRepeat:'Répétition', mvSfActive:'Activée (sinon la fonction reste dans le modèle sans agir)', mvRepOn:'en continu', mvRep1x:'une fois', mvRepNo1x:'une fois, sauf au démarrage', mvRepEvery:'toutes les {n} s', mvSfCh:'Voie', mvSfValue:'Valeur', mvSfTrainer:'Commandes reprises', mvSfTrSticks:'tous les manches', mvSfTrChans:'les voies de l’écolage', mvSfReset:'Remettre à zéro', mvSfAll:'tout (chronos, télémesure)', mvSfTele:'la télémesure', mvSfTimer:'Chrono', mvSfSeconds:'Valeur (secondes)', mvSfGv:'Variable', mvSfGvMode:'Mode', mvSfGvM_Cst:'valeur fixe', mvSfGvM_Src:'valeur d’une source (avec ses réglages)', mvSfGvM_SrcRaw:'valeur brute d’une source', mvSfGvM_GVar:'valeur d’une autre variable', mvSfGvM_IncDec:'augmenter / diminuer', mvSfStep:'Pas (+ ou -)', mvSfFromGv:'Variable copiée', mvSfSrc:'Source', mvSfSound:'Son', mvSfFile:'Fichier (sans extension)', mvSfScript:'Script (dossier SCRIPTS/FUNCTIONS)', mvSfLed:'Script de lumières (SCRIPTS/RGBLED)', mvSfFileHint:'1 à 8 caractères : lettres, chiffres, _ ou -', mvSfModule:'Module', mvSfInt:'interne', mvSfExt:'externe', mvSfFsw:'Inter de fonction', mvSfDuration:'Durée (s)', mvSfDurHint:'0 = tant que le déclencheur est actif ; sinon 0,1 à 25,5 s', mvSfScreen:'Écran', mvSfHaptic:'Force', mvSfPeriod:'Intervalle', mvP_sfSw:'déclencheur (une fonction sans déclencheur n’est pas enregistrée par la radio)', mvP_sfFile:'nom de fichier', mvP_sfValue:'valeur', mvP_sfTime:'durée', mvP_sfRepeat:'répétition', mvSfT_OVERRIDE_CHANNEL:'Impose une valeur à une voie, à la place du mixage, tant que le déclencheur est actif.', mvSfT_TRAINER:'Écolage : l’élève reprend les commandes choisies.', mvSfT_INSTANT_TRIM:'Trim instantané : les manches deviennent le neutre des trims.', mvSfT_RESET:'Remet à zéro un chrono, la télémesure, les trims ou un capteur.', mvSfT_SET_TIMER:'Donne une valeur à un chrono.', mvSfT_ADJUST_GVAR:'Change la valeur d’une variable globale.', mvSfT_VOLUME:'Règle le volume de la radio par une source.', mvSfT_SET_FAILSAFE:'Enregistre les positions actuelles comme failsafe du module.', mvSfT_PLAY_SOUND:'Joue un son de la radio.', mvSfT_PLAY_TRACK:'Joue un fichier son de la carte SD.', mvSfT_PLAY_VALUE:'Annonce la valeur d’une source.', mvSfT_PLAY_SCRIPT:'Lance un script Lua de fonction.', mvSfT_BACKGND_MUSIC:'Joue une musique de fond.', mvSfT_BACKGND_MUSIC_PAUSE:'Met la musique de fond en pause.', mvSfT_VARIO:'Active le variomètre.', mvSfT_HAPTIC:'Fait vibrer la radio.', mvSfT_LOGS:'Enregistre la télémesure sur la carte SD.', mvSfT_BACKLIGHT:'Règle le rétroéclairage par une source.', mvSfT_SCREENSHOT:'Fait une capture d’écran.', mvSfT_RACING_MODE:'Mode course (latence réduite).', mvSfT_DISABLE_TOUCH:'Désactive l’écran tactile.', mvSfT_SET_SCREEN:'Affiche un écran principal du modèle.', mvSfT_DISABLE_AUDIO_AMP:'Coupe l’amplificateur audio.', mvSfT_RGB_LED:'Lance un script de lumières RGB.', mvSfT_PUSH_CUST_SWITCH:'Active un inter de fonction (SW1–SW6) pendant une durée.', mvSfHelp:'Fonctions spéciales du modèle (SF1, SF2…), avec ce qui les déclenche. Chacune agit tant que son déclencheur est actif.', mvSfNone:'Aucune fonction spéciale.', mvSfOff:'désactivée', mvRepeat:'répétition {v}',
  mvSwHelp:'Interrupteurs de la radio (types tirés de RADIO/radio.yml) et position attendue au démarrage du modèle.', mvSwNoRadio:'Ouvrez aussi RADIO/radio.yml pour voir les types des interrupteurs.',
  mvSwStart:'au démarrage : {p}', mvSwPos:'up:haut|mid:milieu|down:bas|none:non vérifié', mvSwTypes:'3POS:3 positions|2POS:2 positions|TOGGLE:momentané|NONE:aucun|GLOBAL:réglage de la radio',
  mvOutHelp:'Sorties des voies (onglet Sorties / Outputs). Les voies absentes du fichier sont aux réglages par défaut : -100 à 100 %, neutre 0, non inversées.', mvDefault:'par défaut',
  mvTimers:'Minuteurs', mvCurves:'Courbes', mvSensors:'Capteurs de télémétrie', mvModules:'Modules', mvNoneShort:'aucun',
  mvAllHelp:'Tout le contenu du fichier, tel qu’il est écrit (numérotation du fichier : 0 = premier élément). Filtrez par mot.', mvFilter:'Filtrer (ex. logicalSw, SA, gv)…',
  mvCheckHelp:'Contrôles faits en lisant le fichier, sans rien modifier.', mvRT:'Relu puis réécrit selon les règles du firmware : identique à l’octet près.', mvRTko:'Réécriture différente du fichier d’origine : écriture impossible sans écart.',
  mvIssue:'{path} : {what}', mvIss_key:'clé inconnue de ce format', mvIss_int:'nombre entier attendu', mvIss_range:'valeur hors limites', mvIss_enum:'valeur inconnue', mvIss_quote:'texte entre guillemets attendu', mvIss_index:'numéro hors limites', mvIss_kids:'contenu inattendu', mvIss_other:'forme inattendue',
  mvW_lsMissing:'L{n} est utilisé ({where}) mais n’est pas défini.', mvW_lsLater:'L{n} utilise {to}, calculé(s) après lui : son effet arrive un cycle plus tard (quelques millisecondes). Normal pour une bascule.',
  mvRadioSum:'RADIO/radio.yml : somme de contrôle {ok}.', mvSumOk:'correcte', mvSumBad:'incorrecte (la radio ignorerait ce fichier)',
  mvNoWarn:'Aucune remarque.', mvRemarks:'Remarques', sTest:'Essai en direct',
  mvTestHelp:'Bougez les manches et les interrupteurs : les voies, les inters logiques, la phase de vol et les variables globales sont calculés comme sur la radio, toutes les 10 ms (calcul identique au firmware EdgeTX 2.12, vérifié en le comparant au firmware compilé depuis ses sources).',
  mvSticks:'Manches et potentiomètres', mvSwitches:'Interrupteurs', mvOutputs:'Voies', mvLsLive:'Inters logiques allumés', mvFmLive:'Phase de vol', mvGvLive:'Variables globales', mvCenter:'Tout au centre', mvReset:'Redémarrer', mvResetTip:'Repart comme à l’allumage du modèle : états enregistrés des inters logiques persistants, interrupteurs SW1–SW6 à leur position de départ.',
  mvModeRead:'Lecture', mvModeEdit:'Modification', mvEditRO:'Modification : rien n’est écrit tant que vous n’avez pas validé l’enregistrement (avec une copie de l’original).',
  mvPtOther:'autres réglages', mvSaveSet:'Sauvegarder', mvSeeChanges:'Voir les modifications', mvSaveHow:'Elles sont écrites avec tout l’ensemble par « Sauvegarder » (menu Sauvegarder · Exporter, en haut).', mvNoneSet:'Aucun modèle EdgeTX ne va avec ce fichier de boutons dans {place}.', mvNoneOpen:'Aucun modèle ouvert. Ouvrez d’abord un lieu de travail : la structure de Companion ou la radio branchée en USB.', mvOpenMenu:'Ouvrir · Importer…', mvPlace:'lieu de travail : {place}',
  mvPending:'{n} modification(s) en attente, pas encore sauvegardée(s)', mvSaveBtn:'Voir et enregistrer…', mvDropAll:'Tout annuler', mvDropAllQ:'Annuler toutes les modifications en attente ?', mvDropQ:'{n} modification(s) en attente ne sont pas enregistrées. Les abandonner pour ouvrir un autre modèle ?', mvDropGo:'Abandonner',
  mvEditBtn:'Modifier', mvDelBtn:'Supprimer', mvUndoBtn:'Rétablir', mvAddLs:'+ Ajouter un inter logique', mvNumber:'Numéro', mvOk:'Valider', mvCancel:'Annuler',
  mvStNew:'nouveau', mvStMod:'modifié', mvStDel:'supprimé', mvDeleted:'Supprimé (sera retiré à l’enregistrement).',
  mvType:'Type', mvTyOfs:'Valeur comparée à un seuil', mvTyComp:'Deux valeurs comparées', mvTyBool:'Deux conditions combinées', mvTySticky:'Bascule (Sticky)', mvTyEdge:'Impulsion au relâchement (Edge)', mvTyTimer:'Clignotant (Timer)', mvTyDiff:'Variation d’une valeur',
  mvOpGt:'est plus grand que', mvOpLt:'est plus petit que', mvOpEq:'est égal à', mvOpAe:'est à peu près égal à', mvOpAgt:'en valeur absolue est plus grand que', mvOpAlt:'en valeur absolue est plus petit que',
  mvOpDiff:'augmente d’au moins (ou diminue si négatif)', mvOpAdiff:'varie (dans un sens ou l’autre) d’au moins',
  mvAnd:'ET', mvOr:'OU', mvXor:'OU exclusif', mvOnWith:'s’allume avec', mvOffWith:'s’éteint avec', mvWhenSw:'quand', mvReleasedAfter:'est relâché après', mvAndBefore:'et avant',
  mvNoUpper:'sans limite', mvNoRelease:'sans attendre le relâchement', mvOnFor:'allumé', mvOffFor:'puis éteint', mvAlsoIf:'et seulement si', mvAlwaysOpt:'toujours (aucune condition)',
  mvDelayL:'s’allume après (s)', mvDurL:'reste allumé au plus (s, 0 = tant que vrai)', mvPersistL:'Persistant (garde son état à l’extinction)', mvInv:'inversé', mvNot:'pas',
  mvValueHint:'{min} à {max}', mvGvRaw:'valeur de la variable globale', mvPartBad:'À compléter : {list}.', mvPart_a:'premier élément', mvPart_b:'deuxième élément (valeur, durée)', mvPart_c:'durée maximale', mvPart_andsw:'condition « et seulement si »', mvPart_delay:'délai', mvPart_duration:'durée', mvPart_func:'type', mvSentence:'Résultat',
  mvLuaWarn:'Cet inter logique est piloté par EdgeTX Switcher (ou un script Lua). Le modifier peut changer le comportement de vos boutons.',
  mvTeleKeep:'Cet inter logique utilise la télémétrie : il se modifie pour l’instant dans Companion ou sur la radio.',
  mvDelQ:'Supprimer L{n} ?', mvDelUsed:'L{n} est utilisé par : {list}. Ces réglages ne le trouveront plus.', mvDelBtnQ:'Supprimer quand même',
  mvApplyFail:'Modification refusée : le fichier obtenu ne passe pas les contrôles ({why}). Rien n’a été changé.',
  mvSaveTitle:'Enregistrer les modifications du modèle', mvBefore:'Avant', mvAfter:'Après', mvNone2:'(aucun)', mvLines:'Lignes du fichier modifiées', mvEolAll:'toutes', mvEolNote:'Ce fichier avait été enregistré par un autre outil (fins de ligne LF) : il est réécrit en entier avec les fins de ligne de la radio (CRLF), contenu identique hormis les changements ci-dessus.',
  mvChecksOk:'Contrôles : format EdgeTX {ver} de la radio « {board} » respecté, fichier relu identique, aucun autre réglage modifié.',
  mvDestSD:'Avant d’écrire, l’original est copié dans un zip de {zip}.', mvDestDl:'Ce modèle n’a pas été ouvert depuis une carte : le fichier modifié sera téléchargé ({file}). Copiez-le ensuite dans /MODELS de la carte, à la place de l’original, ou utilisez Exporter une copie sous….',
  mvSaveSD:'Enregistrer sur la carte', mvSaveDl:'Télécharger le fichier modifié', mvChangedOnCard:'Le fichier {path} a changé sur la carte depuis son ouverture. Rien n’a été écrit : rouvrez le modèle, puis refaites vos modifications.',
  mvSavedSD:'{path} enregistré dans « {name} » et relu identique. Copie de l’original : {zip}.', mvSavedDl:'Fichier modifié téléchargé : {file}.', mvWriteTitle:'Écriture du modèle dans « {name} »', mvGround:'Avant de voler : contrôle au sol sur la radio, hélices retirées.',
  mvUsedBy2:'Utilisé par {list}', mvAddTitle:'Nouvel inter logique',
  mvSrcIs:'Modèles lus et enregistrés dans :', mvSaveMenu:'Sauvegarder · Exporter le modèle', mvNothing:'Aucune modification en attente', mvExpShort:'Vers la radio en stockage USB, la structure, une autre copie, ou un téléchargement', mvSrcStruct:'{name}', mvSrcStructTag:'Structure', mvSrcTreeTag:'Autre emplacement', mvSrcFileTag:'Fichier seul',
  mvSrcStructSub:'Votre copie de la carte SD sur cet appareil (dossier choisi dans les réglages de l’outil)', mvSrcTreeSub:'Radio en stockage USB ou autre copie de la carte',
  mvSrcPick:'Choisir un dossier…', mvSrcPickSub:'La racine de la carte : radio branchée en stockage USB, ou une autre copie', mvSrcFileSub:'Un fichier .yml ; il s’enregistre par téléchargement',
  mvSrcTitle:'Où sont les modèles ?', mvSrcChange:'Changer d’emplacement…', mvSrcNone:'Aucun emplacement choisi.', mvSrcNow:'Vous travaillez maintenant sur : {name}',
  mvSrcPerm:'Accès refusé à {name}.', mvSrcDiffer:'Attention : le fichier des boutons vient de « {a} », mais ce modèle vient de « {b} ».', mvSrcGo:'Passer sur « {a} »',
  mvSaveHere:'Enregistrer dans « {name} »', mvExport:'Exporter une copie sous…', mvHist:'Historique', mvWriteTo:'Écriture dans :', mvWriteGo:'Écrire dans « {name} »', mvCreate:'Créer le fichier',
  mvExpTitle:'Exporter une copie du modèle', mvExpSub:'Copie complète : ce modèle tel qu’il est ici ({file}) et son fichier des boutons remplacent ceux de l’emplacement choisi (une copie de ce qui est remplacé est gardée). Votre emplacement de travail, « {name} », ne change pas.', mvPtHeader:'nom et image du modèle', mvPtSF:'fonctions spéciales', mvPtFM:'phases de vol et valeurs des variables globales', mvPtGV:'réglages des variables globales', mvPtScreens:'écrans', mvPtTopbar:'barre du haut', mvPtSW:'boutons SW1–SW6', mvPtTimers:'minuteurs', mvPtSensors:'capteurs de télémétrie', mvPtModules:'modules radio', mvPtSwWarn:'alertes d’interrupteurs', mvPtTrainer:'écolage', mvExpCur:'C’est l’emplacement de travail : utilisez Enregistrer',
  mvExpDl:'Télécharger le fichier', mvExpDlSub:'À copier ensuite vous-même dans /MODELS de la carte', mvExpStay:'Votre emplacement de travail, « {name} », ne change pas et vos modifications y restent en attente.',
  mvDestNew:'{path} n’existe pas dans « {name} » : il sera créé.', mvGoneHere:'{path} n’existe plus à cet emplacement. Rien n’est écrit : utilisez Exporter une copie sous… ou rouvrez le modèle.',
  mvDestDiff:'Le fichier {path} de « {name} » n’est pas la version que vous avez ouverte ({n} ligne(s) différente(s), par exemple un réglage fait sur la radio). Pour ne rien écraser, seules vos {k} modification(s) y sont appliquées, sur sa propre version. Lignes qui changeront :',
  mvDestDiffBad:'Le fichier {path} de « {name} » est différent et vos modifications ne peuvent pas y être appliquées ({why}). Rien n’est écrit.', mvDestSame:'{path} contient déjà ces réglages : rien à écrire.', mvCarry:'Modifications reportées : {list}.',
  mvExported:'Copie écrite dans « {name} » : {path}, relue identique (original : {zip}). Votre emplacement de travail, « {src} », n’a pas changé.', mvReadBackBad:'{path} relu différent : l’original a été remis.',
  bzReadModel:'Lecture de « {name} »', mvHistTitle:'Versions de {file} gardées sur cet appareil', mvHistNone:'Aucune version gardée pour l’instant (une version est gardée avant et après chaque enregistrement).', mvHistSaved:'enregistré', mvHistBefore:'avant enregistrement', mvHistDl:'Télécharger',
  mvGMix:'Mixages de CH{n}', mvGInp:'Entrée I{n}', mvGOut:'Sortie CH{n}', mvGCur:'Courbe CV{n}', mvGLog:'Modifié (en attente) : {what}',
  mvConflict:'Le fichier {path} de « {name} » a aussi changé, à cet endroit, depuis votre ouverture : {list}. Pour ne rien écraser, rien n’est écrit. Rouvrez le modèle depuis « {name} », puis refaites ces modifications.',
  mvSecVer:'Mixages, entrées, sorties et courbes : modifiables avec un modèle EdgeTX 2.12 (format contrôlé avec le firmware). Ce modèle est en lecture seule pour ces parties.',
  mvValue:'Valeur', mvCvNone:'Aucune', mvCvDiff:'Différentiel', mvCvExpo:'Expo', mvCvFunc:'Fonction', mvCvCustom:'Courbe', mvCvEmpty:'vide', mvNameMax:'{n} caractères au plus',
  mvFCh:'Voie', mvFOp:'Opération', mvOpAdd:'Ajouter', mvOpMul:'Multiplier', mvOpRepl:'Remplacer', mvFIn:'Entrée', mvFInName:'Nom de l’entrée', mvFSrc:'Source', mvFWeight:'Poids', mvFOffset:'Décalage',
  mvFCurve:'Courbe', mvFSide:'Côté', mvSideBoth:'Les deux côtés', mvSidePos:'Côté positif seulement', mvSideNeg:'Côté négatif seulement', mvFTrim:'Trim',
  mvTrimNone2:'Aucun', mvTrimStick:'Trim du manche', mvTrimOf:'Trim {n}', mvFSw:'Interrupteur', mvFFm:'Phases actives', mvFTrimMix:'Trim', mvFTrimMixL:'Ajouter le trim de la source',
  mvFDelay:'Délai', mvFSlow:'Ralenti', mvFWarn:'Avertissement', mvWarnNone:'Aucun', mvWarnN:'{n} bip(s)', mvFName:'Nom', mvFEdit:'Modifier la ligne',
  mvAddMix:'+ Ajouter un mixage', mvAddIn:'+ Ajouter une ligne', mvAddInNew:'+ Nouvelle entrée', mvUp:'Monter', mvDown:'Descendre',
  mvP_src:'source', mvP_weight:'poids', mvP_offset:'décalage', mvP_curve:'courbe', mvP_delayUp:'délai ↑', mvP_delayDown:'délai ↓', mvP_speedUp:'ralenti ↑', mvP_speedDown:'ralenti ↓', mvP_name:'nom (lettres, chiffres, signes simples)',
  mvP_min:'minimum', mvP_max:'maximum', mvP_ppm:'centre PPM', mvP_count:'nombre de points', mvP_y:'valeurs des points (−100 à 100)', mvP_x:'positions des points (croissantes, entre −100 et 100)', mvP_pool:'trop de points pour l’ensemble des courbes (512 au plus)',
  mvFMin:'Minimum', mvFMax:'Maximum', mvFSub:'Sous-trim (neutre)', mvFPpm:'Centre PPM', mvFSym:'Sous-trim symétrique', mvFRev:'Inversée', mvOutOther:'Régler une autre voie…',
  mvFCvType:'Type', mvCvStd:'Points répartis', mvCvFree:'Points libres', mvFCvN:'Nombre de points', mvFCvSmooth:'Lissée', mvAddCv:'+ Nouvelle courbe',
  mvHold:'maintenir', mvNotSim:'Non simulé ici (valeur 0, inter éteint) : {list}.', mvNoneOn:'aucun', mvUs:'µs', mvCompare:'À comparer avec la radio : les numéros (L1, CH1, GV1, SF1, I1) sont ceux affichés par la radio et par Companion.'
},
en:{
  mvBtn:'Model', mvBtnTip:'Read all the settings of an EdgeTX model (.yml), in plain words', mvBack:'Buttons', mvBackTip:'Back to the button configuration (the open model and its waiting changes stay here)',
  mvTitle:'EdgeTX model', mvRO:'Read only: nothing is written to the card or the file. The Edit button lets you change the logical switches.',
  mvPick:'Model of the SD card', mvOpenFile:'Open a .yml file…', mvOpenTip:'Choose the model file (/MODELS/modelN.yml). You can add RADIO/radio.yml to the same selection for the switch types.',
  mvNone:'No model open.', mvNoneHelp:'Choose a model of the SD card (radio folder in USB storage mode) or open a .yml file. The RADIO/radio.yml file, when found, gives the switch types (2 or 3 positions, momentary) and the names of the pots.',
  mvSdBtn:'Choose the SD card folder…', mvLoading:'Reading the SD card…', mvNoModels:'No model found in /MODELS of the card.',
  mvWelcome:'Read an EdgeTX model', mvWelcomeSub:'All the settings of a model, in plain words',
  mvHead:'{name} · EdgeTX {ver}', mvFile:'File: {file}', mvRadioFile:'with RADIO/radio.yml', mvNoRadio:'without RADIO/radio.yml (switch positions shown as 3 positions)',
  mvOkFmt:'Format checked: {n} settings match the EdgeTX {ver} format of the “{board}” radio.', mvGuess:'(radio worked out from the file)',
  mvMild:'(written by another tool, such as Companion: {n} text(s) without quotes or setting(s) of another radio, which the radio reads without trouble)', mvBadFmt:'{n} difference(s) with the EdgeTX {ver} format of the “{board}” radio: see Check.', mvUnknownVer:'EdgeTX version not covered ({ver}): read without format check (checked versions: {list}).',
  mvReadErr:'This file is not a readable EdgeTX model (line {line}).',
  sChannels:'Channels', sLs:'Logical switches', sInputs:'Inputs', sGv:'Global variables', sFm:'Flight modes and trims', sSf:'Special functions', sSw:'Switches, pots, trims', sOut:'Outputs', sMore:'Timers, curves, telemetry', sAll:'Whole file', sCheck:'Check',
  mvChHelp:'Each channel with its mixer lines in the radio’s order, and under each line what drives it (logical switches, inputs, global variables), down to the physical switches.',
  mvNoMix:'No mixer line.', mvOps:'ADD:+= (adds)|MULT:*= (multiplies)|REPL::= (replaces)',
  mvWhen:'if {sw}', mvAlways:'always', mvFmOff:'off in {list}', mvTrimOff:'no trim', mvDelay:'delay ↑{u} ↓{d}', mvSlow:'slow ↑{u} ↓{d}', mvOffset:'offset {v}', mvCurve:'curve {v}',
  mvOut:'Output: {min} to {max} %, centre {ofs} %{rev}', mvRev:', reversed', mvUsedBy:'Used by: {list}',
  mvLsAnd:'AND', mvLsOr:'OR', mvLsXor:'XOR', mvLsSticky:'turned on by {a}, off by {b}', mvLsEdge:'{a} released after {b} to {c}', mvLsEdgeMin:'{a} released after more than {b}', mvLsEdgeHold:'{a} held for {b} (without waiting for the release)',
  mvLsTimer:'{a} on, {b} off', mvLsDiff:'change of {a} ≥ {b}', mvLsAdiff:'absolute change of {a} ≥ {b}',
  mvLsAndSw:'and only if {sw}', mvLsDur:'stays on {v}', mvLsDelay:'turns on after {v}', mvLsPersist:'Persistent (state kept at power off)', mvLsTele:'value in the sensor’s raw unit', mvLsLua:'no trigger: only a Lua script (such as EdgeTX Switcher) can switch it',
  mvLsNone:'No logical switch.', mvLoop:'(already shown above)', mvMissing:'(does not exist in this model)',
  mvInHelp:'Inputs (Inputs page of the radio): where each input I1, I2… comes from.', mvInNone:'No input.',
  mvGvHelp:'Value of each global variable in each flight mode. “= FM0”: takes the value of mode 0.', mvGvRange:'from {min} to {max}', mvGvUnused:'not used',
  mvFmHelp:'Flight modes defined, with the setting of each trim. FM0 is the default mode. A trim that is off no longer adjusts the centre of its stick: its buttons can then be used for something else, for example to turn the EdgeTX Switcher pages.', mvFmFade:'fade in {i} / out {o}', mvPotsH:'Pots and sliders', mvPotsHelp:'Their type and name are set in the radio (Hardware), for the whole radio. The sliders shown on the screen (S1 / S2) are set per screen of the model: Screens part.', mvTrimsH:'Trims', mvTrimCard:'Trim {s}', mvPotNone:'disabled in the radio (none)', mvPotPot:'pot', mvPotDet:'pot with centre detent', mvPotSl:'slider', mvPotMp:'multi-position switch', mvPotAxis:'axis', mvPotSw:'switch', mvPotUnknown:'unknown type (no RADIO/radio.yml)', mvPotInv:'inverted', mvPotUnused:'used by no setting of the model', mvSwPage:'Page {n} / {of}', mvSwPrev:'Previous page', mvSwNext:'Next page', mvSwFooter:'Footer menu', mvSwLocked:'Radio locked (armed): the buttons no longer respond, as on the radio.', mvNoSwitcher:'SW1–SW6 moved directly: open the buttons file of this model to try them through the EdgeTX Switcher pages.', sScr:'Screens', mvGScr:'Screen {n}', mvScrApp:'App mode', mvScrTop:'Top bar', mvScrFm:'Flight mode', mvScrSl:'Sliders ({pots})', mvScrTr:'Trims', mvScrMir:'Mirror', mvScrEmpty:'no widget', mvScrAppNote:'App mode: one widget on the whole screen, without the EdgeTX top bar, sliders or trims (EdgeTX Switcher touch mode).', mvScrHelp:'The main views of the model (screens): layout, widgets, and what EdgeTX shows around them (top bar, flight mode, sliders, trims). Each item shown takes room from the widgets.', mvScrFitOk:'The EdgeTX Switcher widget has the room it needs.', mvScrFitBad:'The EdgeTX Switcher widget does not have its room: it needs the 1 x 1 layout with the top bar only (no flight mode, {pots} sliders or trims), or App mode. The radio will show “1x1 layout required”. EdgeTX Switcher fixes it at each save or copy from the buttons page; here: “Give the widget its room”.', mvScrFix:'Give the widget its room', mvScrToApp:'Switch to App mode (touch mode)', mvScrTo1x1:'Switch to 1 x 1 with the top bar', mvAddFm:'Add a flight mode', mvFmUsed:'FM{n} is used by: {list}. These settings will no longer find it.', mvFm0:'default mode, active when no other one is', mvFmDelQ:'Delete flight mode FM{n}?', mvFmDelNote:'Its name, switch, fades, trims and global variable values are cleared.', mvFmNoSw:'Without a switch, this mode will never be active.', mvFFadeIn:'Fade in', mvFFadeOut:'Fade out', mvFmTrimHelp:'“trim of FMn”: the trim of this mode is shared with FMn; “+”: with an offset of this mode. A trim that is off no longer adjusts the centre of its stick.', mvTrimPlus:'+ offset', mvGvOther:'Set another variable…', mvGvPopup:'value shown when it changes', mvGvPopupL:'Show the value on the radio when it changes', mvGvUnit:'Unit', mvGvUnitNone:'none', mvGvPrec:'Precision', mvGvPrec0:'whole (1)', mvGvPrec1:'tenth (0.1)', mvGvVals:'Value in each flight mode', mvGvOwn:'Own value', mvGvValHelp:'“= FMn”: the mode takes the value of mode n. The value stays between the minimum and the maximum.', mvP_range:'minimum and maximum', mvP_gvval:'value out of range', mvP_trim:'trim', mvP_fadeIn:'fade in', mvP_fadeOut:'fade out', mvTrimNone:'off', mvTrimOwn:'own', mvTrimFrom:'trim of FM{n}', mvTrimAdd:' (+)', mvTrims:'Trims:', mvTrim3pos:'used as a 3-position switch',
  mvAddSf:'Add a special function', mvSfOwn:'Managed by EdgeTX Switcher (pages script or touch lock): it is set from the buttons page.', mvSfWhen:'Trigger', mvSfType:'Function', mvSfRepeat:'Repeat', mvSfActive:'Enabled (otherwise the function stays in the model without acting)', mvRepOn:'continuously', mvRep1x:'once', mvRepNo1x:'once, except at start-up', mvRepEvery:'every {n} s', mvSfCh:'Channel', mvSfValue:'Value', mvSfTrainer:'Controls taken', mvSfTrSticks:'all sticks', mvSfTrChans:'the trainer channels', mvSfReset:'Reset', mvSfAll:'everything (timers, telemetry)', mvSfTele:'telemetry', mvSfTimer:'Timer', mvSfSeconds:'Value (seconds)', mvSfGv:'Variable', mvSfGvMode:'Mode', mvSfGvM_Cst:'fixed value', mvSfGvM_Src:'value of a source (with its settings)', mvSfGvM_SrcRaw:'raw value of a source', mvSfGvM_GVar:'value of another variable', mvSfGvM_IncDec:'increase / decrease', mvSfStep:'Step (+ or -)', mvSfFromGv:'Variable copied', mvSfSrc:'Source', mvSfSound:'Sound', mvSfFile:'File (no extension)', mvSfScript:'Script (SCRIPTS/FUNCTIONS folder)', mvSfLed:'Light script (SCRIPTS/RGBLED)', mvSfFileHint:'1 to 8 characters: letters, digits, _ or -', mvSfModule:'Module', mvSfInt:'internal', mvSfExt:'external', mvSfFsw:'Function switch', mvSfDuration:'Duration (s)', mvSfDurHint:'0 = while the trigger is active; otherwise 0.1 to 25.5 s', mvSfScreen:'Screen', mvSfHaptic:'Strength', mvSfPeriod:'Interval', mvP_sfSw:'trigger (a function without a trigger is not saved by the radio)', mvP_sfFile:'file name', mvP_sfValue:'value', mvP_sfTime:'duration', mvP_sfRepeat:'repeat', mvSfT_OVERRIDE_CHANNEL:'Forces a value on a channel, instead of the mix, while the trigger is active.', mvSfT_TRAINER:'Trainer: the student takes the chosen controls.', mvSfT_INSTANT_TRIM:'Instant trim: the sticks become the trim centre.', mvSfT_RESET:'Resets a timer, telemetry, the trims or a sensor.', mvSfT_SET_TIMER:'Sets a timer to a value.', mvSfT_ADJUST_GVAR:'Changes the value of a global variable.', mvSfT_VOLUME:'Sets the radio volume from a source.', mvSfT_SET_FAILSAFE:'Saves the current positions as the module failsafe.', mvSfT_PLAY_SOUND:'Plays a radio sound.', mvSfT_PLAY_TRACK:'Plays a sound file from the SD card.', mvSfT_PLAY_VALUE:'Announces the value of a source.', mvSfT_PLAY_SCRIPT:'Runs a Lua function script.', mvSfT_BACKGND_MUSIC:'Plays background music.', mvSfT_BACKGND_MUSIC_PAUSE:'Pauses the background music.', mvSfT_VARIO:'Turns the variometer on.', mvSfT_HAPTIC:'Makes the radio vibrate.', mvSfT_LOGS:'Logs telemetry to the SD card.', mvSfT_BACKLIGHT:'Sets the backlight from a source.', mvSfT_SCREENSHOT:'Takes a screenshot.', mvSfT_RACING_MODE:'Racing mode (lower latency).', mvSfT_DISABLE_TOUCH:'Turns the touch screen off.', mvSfT_SET_SCREEN:'Shows a main screen of the model.', mvSfT_DISABLE_AUDIO_AMP:'Turns the audio amplifier off.', mvSfT_RGB_LED:'Runs an RGB light script.', mvSfT_PUSH_CUST_SWITCH:'Turns a function switch (SW1–SW6) on for a while.', mvSfHelp:'Special functions of the model (SF1, SF2…), with what triggers them. Each one acts while its trigger is active.', mvSfNone:'No special function.', mvSfOff:'disabled', mvRepeat:'repeat {v}',
  mvSwHelp:'Switches of the radio (types from RADIO/radio.yml) and position expected when the model starts.', mvSwNoRadio:'Open RADIO/radio.yml as well to see the switch types.',
  mvSwStart:'at start: {p}', mvSwPos:'up:up|mid:middle|down:down|none:not checked', mvSwTypes:'3POS:3 positions|2POS:2 positions|TOGGLE:momentary|NONE:none|GLOBAL:radio setting',
  mvOutHelp:'Outputs of the channels (Outputs page). Channels absent from the file have the default settings: -100 to 100 %, centre 0, not reversed.', mvDefault:'default',
  mvTimers:'Timers', mvCurves:'Curves', mvSensors:'Telemetry sensors', mvModules:'Modules', mvNoneShort:'none',
  mvAllHelp:'The whole content of the file, as written (file numbering: 0 = first element). Filter by word.', mvFilter:'Filter (e.g. logicalSw, SA, gv)…',
  mvCheckHelp:'Checks made by reading the file, without changing anything.', mvRT:'Read then written back with the firmware’s rules: identical to the byte.', mvRTko:'Writing back differs from the original file: no writing possible without a difference.',
  mvIssue:'{path}: {what}', mvIss_key:'key unknown to this format', mvIss_int:'whole number expected', mvIss_range:'value out of range', mvIss_enum:'unknown value', mvIss_quote:'text between quotes expected', mvIss_index:'number out of range', mvIss_kids:'unexpected content', mvIss_other:'unexpected form',
  mvW_lsMissing:'L{n} is used ({where}) but not defined.', mvW_lsLater:'L{n} uses {to}, computed after it: its effect comes one cycle later (a few milliseconds). Normal for a latch.',
  mvRadioSum:'RADIO/radio.yml: checksum {ok}.', mvSumOk:'correct', mvSumBad:'wrong (the radio would ignore this file)',
  mvNoWarn:'No remark.', mvRemarks:'Remarks', sTest:'Live test',
  mvTestHelp:'Move the sticks and switches: channels, logical switches, flight mode and global variables are computed as on the radio, every 10 ms (same computation as the EdgeTX 2.12 firmware, checked against the firmware compiled from its sources).',
  mvSticks:'Sticks and pots', mvSwitches:'Switches', mvOutputs:'Channels', mvLsLive:'Logical switches on', mvFmLive:'Flight mode', mvGvLive:'Global variables', mvCenter:'All centred', mvReset:'Restart', mvResetTip:'Starts again as when the model is switched on: saved states of persistent logical switches, switches SW1–SW6 at their start position.',
  mvModeRead:'Read', mvModeEdit:'Edit', mvEditRO:'Edit: nothing is written until you confirm the saving (with a copy of the original).',
  mvPtOther:'other settings', mvSaveSet:'Save', mvSeeChanges:'See the changes', mvSaveHow:'They are written with the whole set by “Save” (menu Save · Export, at the top).', mvNoneSet:'No EdgeTX model goes with this buttons file in {place}.', mvNoneOpen:'No model open. First open a working place: the structure of Companion or the radio plugged in by USB.', mvOpenMenu:'Open · Import…', mvPlace:'working place: {place}',
  mvPending:'{n} change(s) waiting, not saved yet', mvSaveBtn:'Review and save…', mvDropAll:'Cancel all', mvDropAllQ:'Cancel every change waiting?', mvDropQ:'{n} change(s) waiting are not saved. Drop them to open another model?', mvDropGo:'Drop',
  mvEditBtn:'Edit', mvDelBtn:'Delete', mvUndoBtn:'Restore', mvAddLs:'+ Add a logical switch', mvNumber:'Number', mvOk:'Confirm', mvCancel:'Cancel',
  mvStNew:'new', mvStMod:'changed', mvStDel:'deleted', mvDeleted:'Deleted (removed when saving).',
  mvType:'Type', mvTyOfs:'Value compared with a threshold', mvTyComp:'Two values compared', mvTyBool:'Two conditions combined', mvTySticky:'Latch (Sticky)', mvTyEdge:'Pulse on release (Edge)', mvTyTimer:'Blinker (Timer)', mvTyDiff:'Change of a value',
  mvOpGt:'is greater than', mvOpLt:'is less than', mvOpEq:'is equal to', mvOpAe:'is about equal to', mvOpAgt:'in absolute value is greater than', mvOpAlt:'in absolute value is less than',
  mvOpDiff:'rises by at least (or falls, if negative)', mvOpAdiff:'changes (either way) by at least',
  mvAnd:'AND', mvOr:'OR', mvXor:'XOR', mvOnWith:'turned on by', mvOffWith:'turned off by', mvWhenSw:'when', mvReleasedAfter:'is released after', mvAndBefore:'and before',
  mvNoUpper:'no limit', mvNoRelease:'without waiting for the release', mvOnFor:'on', mvOffFor:'then off', mvAlsoIf:'and only if', mvAlwaysOpt:'always (no condition)',
  mvDelayL:'turns on after (s)', mvDurL:'stays on at most (s, 0 = while true)', mvPersistL:'Persistent (keeps its state at power off)', mvInv:'inverted', mvNot:'not',
  mvValueHint:'{min} to {max}', mvGvRaw:'value of the global variable', mvPartBad:'To complete: {list}.', mvPart_a:'first part', mvPart_b:'second part (value, time)', mvPart_c:'longest time', mvPart_andsw:'"and only if" condition', mvPart_delay:'delay', mvPart_duration:'duration', mvPart_func:'type', mvSentence:'Result',
  mvLuaWarn:'This logical switch is driven by EdgeTX Switcher (or a Lua script). Changing it can change how your buttons work.',
  mvTeleKeep:'This logical switch uses telemetry: for now it is changed in Companion or on the radio.',
  mvDelQ:'Delete L{n}?', mvDelUsed:'L{n} is used by: {list}. These settings will no longer find it.', mvDelBtnQ:'Delete anyway',
  mvApplyFail:'Change refused: the resulting file does not pass the checks ({why}). Nothing was changed.',
  mvSaveTitle:'Save the changes of the model', mvBefore:'Before', mvAfter:'After', mvNone2:'(none)', mvLines:'Lines of the file changed', mvEolAll:'all', mvEolNote:'This file had been saved by another tool (LF line ends): it is written again in full with the radio\'s line ends (CRLF), same content apart from the changes above.',
  mvChecksOk:'Checks: EdgeTX {ver} format of the “{board}” radio respected, file read back identical, no other setting changed.',
  mvDestSD:'Before writing, the original is copied into a zip in {zip}.', mvDestDl:'This model was not opened from a card: the changed file will be downloaded ({file}). Then copy it into /MODELS of the card, in place of the original, or use Export a copy as….',
  mvSaveSD:'Save to the card', mvSaveDl:'Download the changed file', mvChangedOnCard:'The file {path} changed on the card since it was opened. Nothing was written: open the model again, then redo your changes.',
  mvSavedSD:'{path} saved to “{name}” and read back identical. Copy of the original: {zip}.', mvSavedDl:'Changed file downloaded: {file}.', mvWriteTitle:'Writing the model to “{name}”', mvGround:'Before flying: check on the ground on the radio, propellers off.',
  mvUsedBy2:'Used by {list}', mvAddTitle:'New logical switch',
  mvSrcIs:'Models read from and saved to:', mvSaveMenu:'Save · Export the model', mvNothing:'No change waiting', mvExpShort:'To the radio in USB storage mode, the structure, another copy, or a download', mvSrcStruct:'{name}', mvSrcStructTag:'Structure', mvSrcTreeTag:'Other place', mvSrcFileTag:'Lone file',
  mvSrcStructSub:'Your copy of the SD card on this device (folder chosen in the tool settings)', mvSrcTreeSub:'Radio in USB storage mode or another copy of the card',
  mvSrcPick:'Choose a folder…', mvSrcPickSub:'The root of the card: radio plugged in USB storage mode, or another copy', mvSrcFileSub:'A .yml file; it is saved by downloading',
  mvSrcTitle:'Where are the models?', mvSrcChange:'Change place…', mvSrcNone:'No place chosen.', mvSrcNow:'You are now working on: {name}',
  mvSrcPerm:'Access refused to {name}.', mvSrcDiffer:'Warning: the file of the buttons comes from “{a}”, but this model comes from “{b}”.', mvSrcGo:'Switch to “{a}”',
  mvSaveHere:'Save to “{name}”', mvExport:'Export a copy as…', mvHist:'History', mvWriteTo:'Writing to:', mvWriteGo:'Write to “{name}”', mvCreate:'Create the file',
  mvExpTitle:'Export a copy of the model', mvExpSub:'A whole copy: this model as it is here ({file}) and its buttons file replace those of the chosen place (a copy of what is replaced is kept). Your working place, “{name}”, does not change.', mvPtHeader:'model name and image', mvPtSF:'special functions', mvPtFM:'flight modes and global variable values', mvPtGV:'global variable settings', mvPtScreens:'screens', mvPtTopbar:'top bar', mvPtSW:'buttons SW1–SW6', mvPtTimers:'timers', mvPtSensors:'telemetry sensors', mvPtModules:'radio modules', mvPtSwWarn:'switch warnings', mvPtTrainer:'trainer', mvExpCur:'This is the working place: use Save',
  mvExpDl:'Download the file', mvExpDlSub:'Then copy it yourself into /MODELS of the card', mvExpStay:'Your working place, “{name}”, does not change and your changes stay waiting there.',
  mvDestNew:'{path} does not exist in “{name}”: it will be created.', mvGoneHere:'{path} is no longer at this place. Nothing is written: use Export a copy as… or open the model again.',
  mvDestDiff:'The file {path} of “{name}” is not the version you opened ({n} line(s) differ, for example a setting made on the radio). So that nothing is overwritten, only your {k} change(s) are applied to it, on its own version. Lines that will change:',
  mvDestDiffBad:'The file {path} of “{name}” is different and your changes cannot be applied to it ({why}). Nothing is written.', mvDestSame:'{path} already holds these settings: nothing to write.', mvCarry:'Changes carried over: {list}.',
  mvExported:'Copy written to “{name}”: {path}, read back identical (original: {zip}). Your working place, “{src}”, did not change.', mvReadBackBad:'{path} read back different: the original was put back.',
  bzReadModel:'Reading “{name}”', mvHistTitle:'Versions of {file} kept on this device', mvHistNone:'No version kept yet (one is kept before and after each saving).', mvHistSaved:'saved', mvHistBefore:'before saving', mvHistDl:'Download',
  mvGMix:'Mixes of CH{n}', mvGInp:'Input I{n}', mvGOut:'Output CH{n}', mvGCur:'Curve CV{n}', mvGLog:'Changed (waiting): {what}',
  mvConflict:'The file {path} of “{name}” also changed there since you opened it: {list}. So that nothing is overwritten, nothing is written. Open the model again from “{name}”, then redo these changes.',
  mvSecVer:'Mixes, inputs, outputs and curves: can be changed with an EdgeTX 2.12 model (format checked with the firmware). This model is read only for these parts.',
  mvValue:'Value', mvCvNone:'None', mvCvDiff:'Differential', mvCvExpo:'Expo', mvCvFunc:'Function', mvCvCustom:'Curve', mvCvEmpty:'empty', mvNameMax:'{n} characters at most',
  mvFCh:'Channel', mvFOp:'Operation', mvOpAdd:'Add', mvOpMul:'Multiply', mvOpRepl:'Replace', mvFIn:'Input', mvFInName:'Input name', mvFSrc:'Source', mvFWeight:'Weight', mvFOffset:'Offset',
  mvFCurve:'Curve', mvFSide:'Side', mvSideBoth:'Both sides', mvSidePos:'Positive side only', mvSideNeg:'Negative side only', mvFTrim:'Trim',
  mvTrimNone2:'None', mvTrimStick:'Trim of the stick', mvTrimOf:'Trim {n}', mvFSw:'Switch', mvFFm:'Active modes', mvFTrimMix:'Trim', mvFTrimMixL:'Add the trim of the source',
  mvFDelay:'Delay', mvFSlow:'Slow', mvFWarn:'Warning', mvWarnNone:'None', mvWarnN:'{n} beep(s)', mvFName:'Name', mvFEdit:'Edit the line',
  mvAddMix:'+ Add a mix', mvAddIn:'+ Add a line', mvAddInNew:'+ New input', mvUp:'Move up', mvDown:'Move down',
  mvP_src:'source', mvP_weight:'weight', mvP_offset:'offset', mvP_curve:'curve', mvP_delayUp:'delay ↑', mvP_delayDown:'delay ↓', mvP_speedUp:'slow ↑', mvP_speedDown:'slow ↓', mvP_name:'name (letters, digits, simple signs)',
  mvP_min:'minimum', mvP_max:'maximum', mvP_ppm:'PPM centre', mvP_count:'number of points', mvP_y:'values of the points (−100 to 100)', mvP_x:'positions of the points (increasing, between −100 and 100)', mvP_pool:'too many points for all the curves (512 at most)',
  mvFMin:'Minimum', mvFMax:'Maximum', mvFSub:'Subtrim (centre)', mvFPpm:'PPM centre', mvFSym:'Symmetrical subtrim', mvFRev:'Inverted', mvOutOther:'Set another channel…',
  mvFCvType:'Type', mvCvStd:'Evenly spaced points', mvCvFree:'Free points', mvFCvN:'Number of points', mvFCvSmooth:'Smooth', mvAddCv:'+ New curve',
  mvHold:'hold', mvNotSim:'Not simulated here (value 0, switch off): {list}.', mvNoneOn:'none', mvUs:'µs', mvCompare:'To compare with the radio: the numbers (L1, CH1, GV1, SF1, I1) are those shown by the radio and by Companion.'
}};
/* 0.11.0: timers, model settings, trainer, signal alerts, modules, telemetry sensors, radio settings */
Object.assign(MODELUI_TEXT.fr, {"mvMore": "Plus de parties ({n})", "mvLess": "Moins de parties", "mvMoreTip": "Inters logiques, entrées, mixages, sorties, phases de vol, variables, fonctions spéciales, tout le modèle", "mvLessTip": "Revenir aux parties courantes"});
Object.assign(MODELUI_TEXT.en, {"mvMore": "More parts ({n})", "mvLess": "Fewer parts", "mvMoreTip": "Logical switches, inputs, mixes, outputs, flight modes, variables, special functions, whole model", "mvLessTip": "Back to the common parts"});
Object.assign(MODELUI_TEXT.fr, {"sRadio": "Réglages de la radio", "sMore": "Minuteurs, réglages, modules, télémétrie", "mvRO": "Lecture seule : rien n’est écrit. Le bouton Modification permet de changer les réglages.", "mvEditRO": "Modification : vos changements attendent dans l’éditeur ; Sauvegarder les écrit avec tout l’ensemble (avec une copie de ce qui est remplacé).", "mvYes": "oui", "mvNo": "non", "mvTmrUp": "chronomètre (compte le temps écoulé)", "mvTimeFmt": "minutes:secondes (ou h:mm:ss) ; 0:00 = chronomètre", "mvMoreHelp": "Minuteurs, réglages généraux du modèle, écolage, alertes de signal, modules radio et capteurs de télémétrie. En mode Modification, chaque carte a un bouton Modifier.", "mvTmrHelp": "Les trois minuteurs du modèle. Un minuteur avance quand son mode et son interrupteur le permettent.", "mvTmrOff": "non utilisé", "mvTmrFormHelp": "Une durée donne un compte à rebours ; 0:00 donne un chronomètre. Le minuteur avance quand le mode le permet et que l’interrupteur est actif (aucun interrupteur : toujours).", "mvModHelp": "Le module radio du modèle (par exemple ELRS) : voies envoyées, failsafe et armement. Le type de module se choisit sur la radio.", "mvSenHelp": "Les capteurs trouvés par la radio. Vous pouvez les renommer, régler leurs décimales et leur enregistrement, ou supprimer un capteur qui n’existe plus (la radio le retrouve à la prochaine découverte s’il existe toujours).", "mvGTmr": "Minuteur {n}", "mvGSet0": "Réglages du modèle", "mvGSet1": "Écolage (modèle)", "mvGSet2": "Alertes de signal faible", "mvGModInt": "Module interne", "mvGModExt": "Module externe", "mvGSen": "Capteur T{n}", "mvGRad0": "Réglages généraux de la radio", "mvGRad1": "Écolage (radio)", "mvP_chRange": "voies (au-delà de CH32)", "mvP_rfOrder": "l’alerte critique doit être plus basse que l’alerte faible", "mvCrsfT": "Armement ELRS", "mvCrsfWarn": "L’armement autorise le moteur à tourner. Après un changement, faites un essai au sol, hélices retirées.", "mvFsT": "Positions du failsafe", "mvFsHelp": "Positions envoyées quand le signal est perdu, voie par voie : une valeur, garder la dernière position, ou plus de signal.", "mvFs_val": "valeur", "mvFs_hold": "garder", "mvFs_none": "plus de signal", "mvRadNone": "Ce lieu de travail n’a pas de fichier RADIO/radio.yml : les réglages de la radio ne sont pas disponibles.", "mvRadVer": "Ce fichier radio.yml n’est pas au format EdgeTX 2.12 vérifié : ses réglages sont en lecture seule.", "mvRadInfo": "Radio", "mvRadBoard": "radio « {b} »", "mvRadStick": "manches en mode {n}", "mvRadTheme": "thème « {v} »", "mvRadCur": "modèle sélectionné : {v}", "mvRadInfoHelp": "Le mode des manches, le thème et l’étalonnage se règlent sur la radio ; l’éditeur les garde tels quels.", "mvRadHelp": "Les réglages de la radio elle-même (RADIO/radio.yml), communs à tous les modèles. Ils sont écrits avec l’ensemble quand vous sauvegardez ou exportez ; la radio vérifie le fichier à son démarrage (somme de contrôle recalculée).", "mvRTrHelp": "Pour chaque manche du maître : la voie de l’élève qui le commande, comment elle agit, et son poids.", "mvRTrRow": "CH{ch} de l’élève · {mode} · {w} %", "mvRG_sound": "Son", "mvRG_haptic": "Vibreur", "mvRG_start": "Démarrage et langue", "mvRG_screen": "Écran", "mvRG_alarms": "Alertes et batterie", "mvRG_misc": "Divers", "mvK_tmr_mode": "Mode", "mvK_tmr_swtch": "Interrupteur", "mvK_tmr_start": "Durée", "mvK_tmr_showElapsed": "Afficher le temps écoulé au lieu du temps restant", "mvK_tmr_minuteBeep": "Bip à chaque minute", "mvK_tmr_countdownBeep": "Compte à rebours", "mvK_tmr_extraHaptic": "Avec vibration", "mvK_tmr_countdownStart": "Début du compte à rebours", "mvK_tmr_persistent": "Mémoriser", "mvK_tmr_name": "Nom", "mvV_tmr_mode_OFF": "arrêté", "mvV_tmr_mode_ON": "en marche", "mvV_tmr_mode_START": "démarre à la 1re activation, puis continue", "mvV_tmr_mode_THR": "quand les gaz sont au-dessus du ralenti", "mvV_tmr_mode_THR_REL": "proportionnel aux gaz", "mvV_tmr_mode_THR_START": "démarre au 1er coup de gaz, puis continue", "mvV_tmr_countdownBeep_0": "silencieux", "mvV_tmr_countdownBeep_1": "bips", "mvV_tmr_countdownBeep_2": "voix", "mvV_tmr_countdownStart_-2": "5 s", "mvV_tmr_countdownStart_-1": "10 s", "mvV_tmr_countdownStart_0": "20 s", "mvV_tmr_countdownStart_1": "30 s", "mvV_tmr_persistent_0": "non", "mvV_tmr_persistent_1": "jusqu’à la remise à zéro du vol", "mvV_tmr_persistent_2": "jusqu’à une remise à zéro manuelle", "mvK_set0_extendedLimits": "Limites étendues (jusqu’à 150 %)", "mvK_set0_extendedTrims": "Trims étendus", "mvK_set0_displayTrims": "Valeurs des trims à l’écran", "mvK_set0_trimInc": "Pas des trims", "mvK_set0_thrTrim": "Trim des gaz actif au ralenti seulement", "mvK_set0_throttleReversed": "Gaz inversés", "mvK_set0_disableThrottleWarning": "Pas d’alerte des gaz au démarrage", "mvK_set0_enableCustomThrottleWarning": "Alerte des gaz à une position choisie", "mvK_set0_customThrottleWarningPosition": "Position des gaz pour l’alerte", "mvK_set0_disableTelemetryWarning": "Pas d’alerte de télémétrie", "mvK_set0_potsWarnMode": "Alerte des potentiomètres au démarrage", "mvK_set0_jitterFilter": "Filtre anti-tremblement", "mvV_set0_displayTrims_0": "jamais", "mvV_set0_displayTrims_1": "pendant le réglage", "mvV_set0_displayTrims_2": "toujours", "mvV_set0_trimInc_-2": "exponentiel", "mvV_set0_trimInc_-1": "très fin", "mvV_set0_trimInc_0": "fin", "mvV_set0_trimInc_1": "moyen", "mvV_set0_trimInc_2": "grossier", "mvV_set0_potsWarnMode_WARN_OFF": "aucune", "mvV_set0_potsWarnMode_WARN_MANUAL": "positions enregistrées à la main", "mvV_set0_potsWarnMode_WARN_AUTO": "positions enregistrées automatiquement", "mvV_set0_jitterFilter_GLOBAL": "comme la radio", "mvV_set0_jitterFilter_OFF": "désactivé", "mvV_set0_jitterFilter_ON": "activé", "mvK_set1_mode": "Mode", "mvK_set1_channelsStart": "Première voie", "mvK_set1_channelsCount": "Nombre de voies", "mvV_set1_mode_OFF": "désactivé", "mvV_set1_mode_MASTER_TRAINER_JACK": "maître (prise écolage)", "mvV_set1_mode_SLAVE": "élève (prise écolage)", "mvV_set1_mode_MASTER_SBUS_EXT": "maître SBUS (module externe)", "mvV_set1_mode_MASTER_CPPM_EXT": "maître CPPM (module externe)", "mvV_set1_mode_MASTER_SERIAL": "maître (port série)", "mvV_set1_mode_MASTER_BT": "maître Bluetooth", "mvV_set1_mode_SLAVE_BT": "élève Bluetooth", "mvV_set1_mode_MASTER_MULTI": "maître (module multi)", "mvV_set1_mode_MASTER_CRSF": "maître CRSF", "mvK_set2_warning": "Alerte de signal faible", "mvK_set2_critical": "Alerte de signal critique", "mvK_mod_channelsStart": "Première voie", "mvK_mod_channelsCount": "Nombre de voies", "mvK_mod_failsafeMode": "Failsafe", "mvV_mod_failsafeMode_NOT_SET": "non réglé", "mvV_mod_failsafeMode_HOLD": "garder les dernières positions", "mvV_mod_failsafeMode_CUSTOM": "positions choisies", "mvV_mod_failsafeMode_NOPULSES": "plus de signal", "mvV_mod_failsafeMode_RECEIVER": "réglé dans le récepteur", "mvK_crsf_crsfArmingMode": "Armement", "mvK_crsf_crsfArmingTrigger": "Interrupteur d’armement", "mvV_crsf_crsfArmingMode_0": "par la voie 5 (CH5)", "mvV_crsf_crsfArmingMode_1": "par un interrupteur", "mvK_sen_label": "Nom", "mvK_sen_prec": "Décimales", "mvK_sen_logs": "Enregistré dans les journaux", "mvK_sen_persistent": "Valeur gardée à l’extinction", "mvK_sen_filter": "Filtré", "mvK_sen_autoOffset": "Décalage automatique", "mvK_sen_onlyPositive": "Valeurs positives seulement", "mvK_rad_beepMode": "Bips", "mvK_rad_speakerVolume": "Volume général", "mvK_rad_beepVolume": "Volume des bips", "mvK_rad_wavVolume": "Volume des annonces", "mvK_rad_varioVolume": "Volume du vario", "mvK_rad_backgroundVolume": "Volume de la musique", "mvK_rad_beepLength": "Durée des bips", "mvK_rad_hapticMode": "Vibreur", "mvK_rad_hapticStrength": "Force", "mvK_rad_hapticLength": "Durée", "mvK_rad_dontPlayHello": "Pas d’annonce au démarrage", "mvK_rad_disablePwrOnOffHaptic": "Pas de vibration à l’allumage et à l’extinction", "mvK_rad_ttsLanguage": "Langue des annonces", "mvK_rad_backlightMode": "Rétroéclairage", "mvK_rad_lightAutoOff": "Extinction de l’écran après", "mvK_rad_vBatWarn": "Alerte de batterie", "mvK_rad_inactivityTimer": "Alerte d’inactivité (0 = jamais)", "mvK_rad_disableAlarmWarning": "Pas d’alerte « son coupé »", "mvK_rad_disableRssiPoweroffAlarm": "Pas d’alerte de signal à l’extinction", "mvK_rad_disableTrainerPoweroffAlarm": "Pas d’alerte d’écolage à l’extinction", "mvK_rad_disableRtcWarning": "Pas d’alerte de pile de l’horloge", "mvK_rad_timezone": "Fuseau horaire", "mvK_rad_imperial": "Unités impériales", "mvK_rad_ownerRegistrationID": "Identifiant du propriétaire", "mvV_rad_beepMode_mode_quiet": "aucun", "mvV_rad_beepMode_mode_alarms": "alertes seulement", "mvV_rad_beepMode_mode_nokeys": "sans les touches", "mvV_rad_beepMode_mode_all": "tous", "mvV_rad_hapticMode_mode_quiet": "aucun", "mvV_rad_hapticMode_mode_alarms": "alertes seulement", "mvV_rad_hapticMode_mode_nokeys": "sans les touches", "mvV_rad_hapticMode_mode_all": "tous", "mvV_rad_backlightMode_backlight_mode_off": "éteint", "mvV_rad_backlightMode_backlight_mode_keys": "touches", "mvV_rad_backlightMode_backlight_mode_sticks": "manches", "mvV_rad_backlightMode_backlight_mode_all": "touches et manches", "mvV_rad_backlightMode_backlight_mode_on": "toujours allumé", "mvK_rtr_srcChn": "Voie", "mvK_rtr_mode": "Action", "mvK_rtr_studWeight": "Poids", "mvV_rtr_mode_OFF": "désactivé", "mvV_rtr_mode_ADD": "ajoute", "mvV_rtr_mode_REPL": "remplace", "mvV_rad_ttsLanguage_en": "anglais", "mvV_rad_ttsLanguage_fr": "français", "mvV_rad_ttsLanguage_de": "allemand", "mvV_rad_ttsLanguage_it": "italien", "mvV_rad_ttsLanguage_es": "espagnol", "mvV_rad_ttsLanguage_pt": "portugais", "mvV_rad_ttsLanguage_cz": "tchèque", "mvV_rad_ttsLanguage_sk": "slovaque", "mvV_rad_ttsLanguage_pl": "polonais", "mvV_rad_ttsLanguage_hu": "hongrois", "mvV_rad_ttsLanguage_nl": "néerlandais", "mvV_rad_ttsLanguage_se": "suédois", "mvV_rad_ttsLanguage_da": "danois", "mvV_rad_ttsLanguage_fi": "finnois", "mvV_rad_ttsLanguage_ru": "russe", "mvV_rad_ttsLanguage_ua": "ukrainien", "mvV_rad_ttsLanguage_jp": "japonais", "mvV_rad_ttsLanguage_cn": "chinois", "mvV_rad_ttsLanguage_tw": "chinois (Taïwan)", "mvV_rad_ttsLanguage_ko": "coréen", "mvV_rad_ttsLanguage_he": "hébreu", "mvV_rad_ttsLanguage_tr": "turc", "mvV_rad_ttsLanguage_gr": "grec"});
Object.assign(MODELUI_TEXT.en, {"sRadio": "Radio settings", "sMore": "Timers, settings, modules, telemetry", "mvRO": "Read only: nothing is written. The Edit button lets you change the settings.", "mvEditRO": "Edit: your changes wait in the editor; Save writes them with the whole set (with a copy of what is replaced).", "mvYes": "yes", "mvNo": "no", "mvTmrUp": "stopwatch (counts the time elapsed)", "mvTimeFmt": "minutes:seconds (or h:mm:ss); 0:00 = stopwatch", "mvMoreHelp": "Timers, general model settings, trainer, signal alerts, radio modules and telemetry sensors. In Edit mode, each card has an Edit button.", "mvTmrHelp": "The three timers of the model. A timer runs when its mode and its switch allow it.", "mvTmrOff": "not used", "mvTmrFormHelp": "A duration gives a countdown; 0:00 gives a stopwatch. The timer runs when the mode allows it and the switch is active (no switch: always).", "mvModHelp": "The radio module of the model (for example ELRS): channels sent, failsafe and arming. The type of module is chosen on the radio.", "mvSenHelp": "The sensors found by the radio. You can rename them, set their decimals and logging, or delete a sensor that no longer exists (the radio finds it again at the next discovery if it still exists).", "mvGTmr": "Timer {n}", "mvGSet0": "Model settings", "mvGSet1": "Trainer (model)", "mvGSet2": "Low signal alerts", "mvGModInt": "Internal module", "mvGModExt": "External module", "mvGSen": "Sensor T{n}", "mvGRad0": "General radio settings", "mvGRad1": "Trainer (radio)", "mvP_chRange": "channels (beyond CH32)", "mvP_rfOrder": "the critical alert must be lower than the low alert", "mvCrsfT": "ELRS arming", "mvCrsfWarn": "Arming lets the motor spin. After a change, do a ground check, props off.", "mvFsT": "Failsafe positions", "mvFsHelp": "Positions sent when the signal is lost, channel by channel: a value, hold the last position, or no signal.", "mvFs_val": "value", "mvFs_hold": "hold", "mvFs_none": "no signal", "mvRadNone": "This working place has no RADIO/radio.yml file: the radio settings are not available.", "mvRadVer": "This radio.yml file is not in the checked EdgeTX 2.12 format: its settings are read only.", "mvRadInfo": "Radio", "mvRadBoard": "radio “{b}”", "mvRadStick": "sticks in mode {n}", "mvRadTheme": "theme “{v}”", "mvRadCur": "selected model: {v}", "mvRadInfoHelp": "The stick mode, the theme and the calibration are set on the radio; the editor keeps them as they are.", "mvRadHelp": "The settings of the radio itself (RADIO/radio.yml), shared by every model. They are written with the set when you save or export; the radio checks the file when it starts (checksum recomputed).", "mvRTrHelp": "For each stick of the master: the student channel that drives it, how it acts, and its weight.", "mvRTrRow": "student CH{ch} · {mode} · {w} %", "mvRG_sound": "Sound", "mvRG_haptic": "Vibration", "mvRG_start": "Start-up and language", "mvRG_screen": "Screen", "mvRG_alarms": "Alerts and battery", "mvRG_misc": "Other", "mvK_tmr_mode": "Mode", "mvK_tmr_swtch": "Switch", "mvK_tmr_start": "Duration", "mvK_tmr_showElapsed": "Show the time elapsed instead of the time left", "mvK_tmr_minuteBeep": "Beep every minute", "mvK_tmr_countdownBeep": "Countdown", "mvK_tmr_extraHaptic": "With vibration", "mvK_tmr_countdownStart": "Countdown starts at", "mvK_tmr_persistent": "Keep", "mvK_tmr_name": "Name", "mvV_tmr_mode_OFF": "stopped", "mvV_tmr_mode_ON": "running", "mvV_tmr_mode_START": "starts at the 1st activation, then keeps running", "mvV_tmr_mode_THR": "when the throttle is above idle", "mvV_tmr_mode_THR_REL": "proportional to the throttle", "mvV_tmr_mode_THR_START": "starts at the 1st throttle, then keeps running", "mvV_tmr_countdownBeep_0": "silent", "mvV_tmr_countdownBeep_1": "beeps", "mvV_tmr_countdownBeep_2": "voice", "mvV_tmr_countdownStart_-2": "5 s", "mvV_tmr_countdownStart_-1": "10 s", "mvV_tmr_countdownStart_0": "20 s", "mvV_tmr_countdownStart_1": "30 s", "mvV_tmr_persistent_0": "no", "mvV_tmr_persistent_1": "until the flight reset", "mvV_tmr_persistent_2": "until a manual reset", "mvK_set0_extendedLimits": "Extended limits (up to 150 %)", "mvK_set0_extendedTrims": "Extended trims", "mvK_set0_displayTrims": "Trim values on screen", "mvK_set0_trimInc": "Trim step", "mvK_set0_thrTrim": "Throttle trim active at idle only", "mvK_set0_throttleReversed": "Throttle reversed", "mvK_set0_disableThrottleWarning": "No throttle warning at start-up", "mvK_set0_enableCustomThrottleWarning": "Throttle warning at a chosen position", "mvK_set0_customThrottleWarningPosition": "Throttle position for the warning", "mvK_set0_disableTelemetryWarning": "No telemetry warning", "mvK_set0_potsWarnMode": "Pots warning at start-up", "mvK_set0_jitterFilter": "Jitter filter", "mvV_set0_displayTrims_0": "never", "mvV_set0_displayTrims_1": "while changing", "mvV_set0_displayTrims_2": "always", "mvV_set0_trimInc_-2": "exponential", "mvV_set0_trimInc_-1": "extra fine", "mvV_set0_trimInc_0": "fine", "mvV_set0_trimInc_1": "medium", "mvV_set0_trimInc_2": "coarse", "mvV_set0_potsWarnMode_WARN_OFF": "none", "mvV_set0_potsWarnMode_WARN_MANUAL": "positions saved by hand", "mvV_set0_potsWarnMode_WARN_AUTO": "positions saved automatically", "mvV_set0_jitterFilter_GLOBAL": "as the radio", "mvV_set0_jitterFilter_OFF": "off", "mvV_set0_jitterFilter_ON": "on", "mvK_set1_mode": "Mode", "mvK_set1_channelsStart": "First channel", "mvK_set1_channelsCount": "Number of channels", "mvV_set1_mode_OFF": "off", "mvV_set1_mode_MASTER_TRAINER_JACK": "master (trainer jack)", "mvV_set1_mode_SLAVE": "student (trainer jack)", "mvV_set1_mode_MASTER_SBUS_EXT": "master SBUS (external module)", "mvV_set1_mode_MASTER_CPPM_EXT": "master CPPM (external module)", "mvV_set1_mode_MASTER_SERIAL": "master (serial port)", "mvV_set1_mode_MASTER_BT": "master Bluetooth", "mvV_set1_mode_SLAVE_BT": "student Bluetooth", "mvV_set1_mode_MASTER_MULTI": "master (multi module)", "mvV_set1_mode_MASTER_CRSF": "master CRSF", "mvK_set2_warning": "Low signal alert", "mvK_set2_critical": "Critical signal alert", "mvK_mod_channelsStart": "First channel", "mvK_mod_channelsCount": "Number of channels", "mvK_mod_failsafeMode": "Failsafe", "mvV_mod_failsafeMode_NOT_SET": "not set", "mvV_mod_failsafeMode_HOLD": "hold the last positions", "mvV_mod_failsafeMode_CUSTOM": "chosen positions", "mvV_mod_failsafeMode_NOPULSES": "no signal", "mvV_mod_failsafeMode_RECEIVER": "set in the receiver", "mvK_crsf_crsfArmingMode": "Arming", "mvK_crsf_crsfArmingTrigger": "Arming switch", "mvV_crsf_crsfArmingMode_0": "by channel 5 (CH5)", "mvV_crsf_crsfArmingMode_1": "by a switch", "mvK_sen_label": "Name", "mvK_sen_prec": "Decimals", "mvK_sen_logs": "Recorded in the logs", "mvK_sen_persistent": "Value kept at power off", "mvK_sen_filter": "Filtered", "mvK_sen_autoOffset": "Automatic offset", "mvK_sen_onlyPositive": "Positive values only", "mvK_rad_beepMode": "Beeps", "mvK_rad_speakerVolume": "Main volume", "mvK_rad_beepVolume": "Beep volume", "mvK_rad_wavVolume": "Announcement volume", "mvK_rad_varioVolume": "Vario volume", "mvK_rad_backgroundVolume": "Music volume", "mvK_rad_beepLength": "Beep length", "mvK_rad_hapticMode": "Vibration", "mvK_rad_hapticStrength": "Strength", "mvK_rad_hapticLength": "Length", "mvK_rad_dontPlayHello": "No announcement at start-up", "mvK_rad_disablePwrOnOffHaptic": "No vibration at power on and off", "mvK_rad_ttsLanguage": "Announcement language", "mvK_rad_backlightMode": "Backlight", "mvK_rad_lightAutoOff": "Screen off after", "mvK_rad_vBatWarn": "Battery alert", "mvK_rad_inactivityTimer": "Inactivity alert (0 = never)", "mvK_rad_disableAlarmWarning": "No “sound off” alert", "mvK_rad_disableRssiPoweroffAlarm": "No signal alert at power off", "mvK_rad_disableTrainerPoweroffAlarm": "No trainer alert at power off", "mvK_rad_disableRtcWarning": "No clock battery alert", "mvK_rad_timezone": "Time zone", "mvK_rad_imperial": "Imperial units", "mvK_rad_ownerRegistrationID": "Owner ID", "mvV_rad_beepMode_mode_quiet": "none", "mvV_rad_beepMode_mode_alarms": "alerts only", "mvV_rad_beepMode_mode_nokeys": "without the keys", "mvV_rad_beepMode_mode_all": "all", "mvV_rad_hapticMode_mode_quiet": "none", "mvV_rad_hapticMode_mode_alarms": "alerts only", "mvV_rad_hapticMode_mode_nokeys": "without the keys", "mvV_rad_hapticMode_mode_all": "all", "mvV_rad_backlightMode_backlight_mode_off": "off", "mvV_rad_backlightMode_backlight_mode_keys": "keys", "mvV_rad_backlightMode_backlight_mode_sticks": "sticks", "mvV_rad_backlightMode_backlight_mode_all": "keys and sticks", "mvV_rad_backlightMode_backlight_mode_on": "always on", "mvK_rtr_srcChn": "Channel", "mvK_rtr_mode": "Action", "mvK_rtr_studWeight": "Weight", "mvV_rtr_mode_OFF": "off", "mvV_rtr_mode_ADD": "adds", "mvV_rtr_mode_REPL": "replaces", "mvV_rad_ttsLanguage_en": "English", "mvV_rad_ttsLanguage_fr": "French", "mvV_rad_ttsLanguage_de": "German", "mvV_rad_ttsLanguage_it": "Italian", "mvV_rad_ttsLanguage_es": "Spanish", "mvV_rad_ttsLanguage_pt": "Portuguese", "mvV_rad_ttsLanguage_cz": "Czech", "mvV_rad_ttsLanguage_sk": "Slovak", "mvV_rad_ttsLanguage_pl": "Polish", "mvV_rad_ttsLanguage_hu": "Hungarian", "mvV_rad_ttsLanguage_nl": "Dutch", "mvV_rad_ttsLanguage_se": "Swedish", "mvV_rad_ttsLanguage_da": "Danish", "mvV_rad_ttsLanguage_fi": "Finnish", "mvV_rad_ttsLanguage_ru": "Russian", "mvV_rad_ttsLanguage_ua": "Ukrainian", "mvV_rad_ttsLanguage_jp": "Japanese", "mvV_rad_ttsLanguage_cn": "Chinese", "mvV_rad_ttsLanguage_tw": "Chinese (Taiwan)", "mvV_rad_ttsLanguage_ko": "Korean", "mvV_rad_ttsLanguage_he": "Hebrew", "mvV_rad_ttsLanguage_tr": "Turkish", "mvV_rad_ttsLanguage_gr": "Greek"});
/* special functions: names as on the radio (English, like the firmware's menus) */
const MODELUI_SF = {OVERRIDE_CHANNEL:'Override', TRAINER:'Trainer', INSTANT_TRIM:'Instant trim', RESET:'Reset', SET_TIMER:'Set timer', ADJUST_GVAR:'Adjust GV', VOLUME:'Volume', SET_FAILSAFE:'Set failsafe', RANGECHECK:'Range check', BIND:'Module bind',
  PLAY_SOUND:'Play sound', PLAY_TRACK:'Play track', PLAY_VALUE:'Play value', PLAY_SCRIPT:'Lua script', BACKGND_MUSIC:'BG music', BACKGND_MUSIC_PAUSE:'BG music pause', VARIO:'Vario', HAPTIC:'Haptic', LOGS:'SD logs', BACKLIGHT:'Backlight',
  SCREENSHOT:'Screenshot', RACING_MODE:'Racing mode', DISABLE_TOUCH:'No touch', SET_SCREEN:'Set main screen', DISABLE_AUDIO_AMP:'Audio amp off', RGB_LED:'RGB leds', PUSH_CUST_SWITCH:'Push CS', TEST:'Test'};
/* 0.12.0 */
Object.assign(MODELUI_TEXT.fr, {
  mvHold:'maintenir', mvHoldTip:'{s} : actif tant que vous appuyez', mvLockTip:'Garder {s} enfoncé', mvUnlockTip:'Relâcher {s}', mvUnlockAll:'Tout relâcher',
  mvTrimsLive:'Manches et trims', mvLockHelp:'Le cadenas garde enfoncé un interrupteur momentané ou un trim, pour l’essayer avec d’autres commandes.', mvTrOff:'désactivé', mvTr3:'3 positions',
  mvTrimPlace:'T{n} sur la radio'
});
Object.assign(MODELUI_TEXT.en, {
  mvHold:'hold', mvHoldTip:'{s}: active while you press', mvLockTip:'Keep {s} pressed', mvUnlockTip:'Release {s}', mvUnlockAll:'Release all',
  mvTrimsLive:'Sticks and trims', mvLockHelp:'The padlock keeps a momentary switch or a trim pressed, to try it together with other controls.', mvTrOff:'off', mvTr3:'3 positions',
  mvTrimPlace:'T{n} on the radio'
});
Object.assign(MODELUI_TEXT.fr, {"mvModeRead": "Lecture", "mvModeEdit": "Écriture", "mvModeReadTip": "Lecture : rien ne peut être changé. Cliquez pour passer en écriture.", "mvModeEditTip": "Écriture : les réglages peuvent être changés. Cliquez pour revenir en lecture.", "mvRO": "Lecture : rien ne peut être changé.", "mvEditRO": "Écriture : vos changements attendent dans l’éditeur ; Sauvegarder les écrit avec tout l’ensemble.", "mvMoreHelp": "Minuteurs, réglages généraux du modèle, écolage, alertes de signal, modules radio et capteurs de télémétrie. En écriture, chaque carte a un bouton Modifier.", "mvPending": "{n} modification(s) en attente, pas encore sauvegardée(s)", "mvPendN": "{n} modification(s) en attente", "mvPend2": ", pas encore sauvegardée(s)", "mvFlMode": "mode {n}", "mvSeeChanges": "Voir", "mvCheckTip": "Cliquez pour le détail", "mvPanelT": "Contrôle du modèle", "mvStOk": "Tout est en ordre", "mvStPoints": "{n} point(s) à vérifier", "mvStNoRadio": "Pas de RADIO/radio.yml : types des interrupteurs et réglages de la radio inconnus.", "mvStSaved": "Aucune modification en attente", "mvStDetail": "Vérification détaillée", "mvFlT": "Réglages dont dépend le vol", "mvFlSticks": "Manches", "mvFlThr": "Gaz", "mvFlNoThr": "aucune voie ne suit le manche des gaz", "mvFlArm": "Armement", "mvFlNone": "aucune ligne de mixage", "mvFlWarn": "Alerte gaz au démarrage", "mvFlWarnOn": "active", "mvFlWarnOff": "désactivée", "mvRoomT": "Place utilisée", "mvOpenForm": "Une modification est ouverte et n’a pas été validée avec OK. Passer en lecture l’abandonne.", "mvOpenFormGo": "Abandonner et passer en lecture", "mvHistLoad": "Reprendre", "mvHistAsk": "La version du {date} remplace le modèle dans l’éditeur. Rien n’est écrit avant « Sauvegarder », qui montre ce qui change.", "mvHistLoaded": "Version du {date} reprise dans l’éditeur : à sauvegarder.", "mvHistBad": "Cette version ne passe pas les contrôles : elle ne peut pas être reprise.", "mvFsRx": "réglé dans le récepteur", "mvFsRxHelp": "Failsafe : avec ce module (ELRS / Crossfire), la radio n’envoie aucun réglage de failsafe. Il se règle dans le récepteur et dans le contrôleur de vol (Betaflight).", "mvModHelp": "Le module radio du modèle (par exemple ELRS) : voies envoyées et armement ; failsafe pour les modules dont la radio le gère. Le type de module se choisit sur la radio.", "mvRadInfoHelp": "Le mode des manches et l’étalonnage se règlent sur la radio. L’étalonnage d’une radio n’est jamais remplacé ; un changement du mode des manches est signalé avant toute écriture.", "mvGRad2": "Thème de l’écran", "mvThNone": "thème par défaut", "mvThHelp": "Le thème donne les couleurs des menus et l’image de fond de la radio.", "mvThPick": "Choisissez un thème du lieu de travail, ou créez-en un à partir d’une photo.", "mvThLoad": "Lecture des thèmes…", "mvThFresh": "nouveau, à sauvegarder", "mvThGone": "introuvable dans THEMES", "mvThNew": "Créer un thème à partir d’une photo…", "mvThNewHelp": "La photo devient l’image de fond de la radio, au format de son écran ({w} × {h}).", "mvThPhotoL": "Photo", "mvThFromFile": "Choisir un fichier…", "mvThFromPlace": "ou une image du lieu de travail ({n})", "mvThZoom": "Agrandir", "mvThMove": "glissez la photo pour la placer", "mvThNameL": "Nom du thème", "mvThBaseL": "Couleurs reprises de", "mvThMake": "Créer", "mvThNoImg": "Choisissez une photo.", "mvThBadName": "Nom : 1 à 20 caractères, lettres sans accent, chiffres, espace, - ou _.", "mvThTaken": "Ce nom est déjà pris.", "mvThBadImg": "Cette image ne peut pas être lue."});
Object.assign(MODELUI_TEXT.en, {"mvModeRead": "Read", "mvModeEdit": "Write", "mvModeReadTip": "Read: nothing can be changed. Click to switch to writing.", "mvModeEditTip": "Write: the settings can be changed. Click to go back to reading.", "mvRO": "Read: nothing can be changed.", "mvEditRO": "Write: your changes wait in the editor; Save writes them with the whole set.", "mvMoreHelp": "Timers, general model settings, trainer, signal alerts, radio modules and telemetry sensors. In Write mode, each card has an Edit button.", "mvPending": "{n} change(s) waiting, not saved yet", "mvPendN": "{n} change(s) waiting", "mvPend2": ", not saved yet", "mvFlMode": "mode {n}", "mvSeeChanges": "View", "mvCheckTip": "Click for the details", "mvPanelT": "Model check", "mvStOk": "Everything is in order", "mvStPoints": "{n} point(s) to check", "mvStNoRadio": "No RADIO/radio.yml: switch types and radio settings unknown.", "mvStSaved": "No change waiting", "mvStDetail": "Detailed check", "mvFlT": "Settings the flight depends on", "mvFlSticks": "Sticks", "mvFlThr": "Throttle", "mvFlNoThr": "no channel follows the throttle stick", "mvFlArm": "Arming", "mvFlNone": "no mix line", "mvFlWarn": "Throttle warning at start-up", "mvFlWarnOn": "on", "mvFlWarnOff": "off", "mvRoomT": "Room used", "mvOpenForm": "A change is open and was not confirmed with OK. Switching to Read drops it.", "mvOpenFormGo": "Drop it and switch to Read", "mvHistLoad": "Take back", "mvHistAsk": "The version of {date} replaces the model in the editor. Nothing is written before “Save”, which shows what changes.", "mvHistLoaded": "Version of {date} taken back in the editor: to be saved.", "mvHistBad": "This version does not pass the checks: it cannot be taken back.", "mvFsRx": "set in the receiver", "mvFsRxHelp": "Failsafe: with this module (ELRS / Crossfire), the radio sends no failsafe setting. It is set in the receiver and in the flight controller (Betaflight).", "mvModHelp": "The radio module of the model (for example ELRS): channels sent and arming; failsafe for the modules whose failsafe the radio handles. The type of module is chosen on the radio.", "mvRadInfoHelp": "The stick mode and the calibration are set on the radio. The calibration of a radio is never replaced; a change of the stick mode is pointed out before anything is written.", "mvGRad2": "Screen theme", "mvThNone": "default theme", "mvThHelp": "The theme gives the colours of the menus and the background picture of the radio.", "mvThPick": "Choose a theme of the working place, or make one from a photo.", "mvThLoad": "Reading the themes…", "mvThFresh": "new, to be saved", "mvThGone": "not found in THEMES", "mvThNew": "Make a theme from a photo…", "mvThNewHelp": "The photo becomes the background picture of the radio, at the size of its screen ({w} × {h}).", "mvThPhotoL": "Photo", "mvThFromFile": "Choose a file…", "mvThFromPlace": "or a picture of the working place ({n})", "mvThZoom": "Enlarge", "mvThMove": "drag the photo to place it", "mvThNameL": "Name of the theme", "mvThBaseL": "Colours taken from", "mvThMake": "Make", "mvThNoImg": "Choose a photo.", "mvThBadName": "Name: 1 to 20 characters, plain letters, digits, space, - or _.", "mvThTaken": "This name is already taken.", "mvThBadImg": "This picture cannot be read."});
/* 0.13.0: buttons and channels, ground check */
Object.assign(MODELUI_TEXT.fr, {"sLink": "Boutons et voies", "sGround": "Contrôle au sol", "lkHelp": "Ce que fait chaque bouton d’EdgeTX Switcher dans le modèle : la voie qu’il commande et la valeur envoyée. Les valeurs sont calculées avec le mixage de la radio.", "lkNoFile": "Aucun fichier de boutons ne va avec ce modèle : ouvrez-le depuis la page des boutons.", "lkEmpty": "Aucun bouton ne commande de sortie pour l’instant.", "lkPage": "Page {n}", "lkAlso": "aussi : {list}", "lkBusy": "Calcul…", "lkOn": "allumé", "lkOff": "éteint", "lkStick": "manche en bas → en haut", "lkCond": "Agit aussi sur {list}, selon d’autres réglages.", "lkSf": "Utilisé par : {list}", "lkFm": "Change de phase de vol : {list}", "lkNone": "N’agit sur rien dans le modèle.", "lkMulti": "Plusieurs sorties par bouton : à relier dans la partie Voies.", "lkEdit": "Modifier la liaison…", "lkDo": "Relier à une voie…", "lkSee": "Voir la voie", "lkTodo": "{n} commande(s) n’agissent encore sur rien.", "lkAuto": "Relier automatiquement…", "lkAutoHelp": "Chaque commande reçoit une voie libre. Changez une voie, ou choisissez « ne pas relier ».", "lkAutoGo": "Relier", "lkNotNow": "Pas maintenant", "lkSkip": "ne pas relier", "lkFew": "Il ne reste que {n} voie(s) libre(s) dans ce modèle.", "lkAutoDone": "{n} commande(s) reliée(s). À sauvegarder.", "lkDlg": "{name} : choisissez la voie et la valeur envoyée pour chaque état.", "lkDlgGv": "{name} : choisissez la voie. Les valeurs sont celles réglées dans les boutons.", "lkCh": "Voie", "lkNoFree": "aucune voie libre", "lkNow": "voie actuelle", "lkTaken": "déjà utilisée ({name})", "lkFree": "libre", "lkArmCh": "voie de l’armement", "lkTwoOnly": "2 positions seulement en ELRS", "lkNoneOn": "Aucun allumé", "lkName": "Nom affiché", "lkNameHelp": "6 caractères au plus, pour la liste des mixages", "lkArmWarn": "CH5 (AUX1) est la voie de l’armement avec ELRS et la plupart des contrôleurs de vol. Choisissez une autre voie, sauf si ce bouton sert à armer.", "lkAfter": "La liaison attend dans l’éditeur ; Sauvegarder l’écrit avec tout l’ensemble. Réglez ensuite la plage correspondante dans le contrôleur de vol.", "lkUndo": "Délier", "lkUndone": "{ch} : liaison retirée. À sauvegarder.", "lkDone": "{name} → {ch}. À sauvegarder.", "lkRangeT": "Plages pour le contrôleur de vol", "lkRangeHelp": "À saisir dans l’onglet Modes de Betaflight ou d’INAV. Chaque état a sa plage, à mi-chemin des états voisins.", "lkCol1": "Voie", "lkCol2": "État", "lkCol4": "Plage", "lkClose": "{ch} : deux états ont des valeurs très proches ; le contrôleur de vol pourrait les confondre.", "lkElrs": "Avec ELRS, le réglage « Switch Mode » limite les positions transmises : CH5 en a 2 ; de CH6 à CH11, 6 en mode Hybrid et 64 ou plus en mode Wide.", "lkElrs5": "CH5 a plus de 2 états ici : ELRS n’en transmet que 2.", "lkElrs6": "Une voie de CH6 à CH11 a plus de 6 états : choisissez le mode Wide dans le script ELRS.", "lkRead": "Passez en Écriture pour les relier.", "grOpen": "Ouvrir la fiche", "lkArmTrig": "armement ELRS", "lkGf": "fonction globale {n} ({f})", "lkOwnOut": "{ch} a ses propres réglages dans la partie Sorties (limites, neutre ou inversion) : la valeur envoyée sera différente de celle affichée ici.", "lkArmed": "Armé", "lkDisarmed": "Désarmé", "grHelp": "Tout ce que fait ce modèle, à vérifier sur la radio avant de voler. Ouvrez le moniteur de voies de la radio, ou l’onglet Récepteur de Betaflight, puis cochez ce qui correspond. Une ligne se décoche d’elle-même quand son réglage change.", "grUnsaved": "Des modifications ne sont pas encore sauvegardées : la radio n’a pas encore tous ces réglages.", "grProg": "{a} / {n} vérifié(s)", "grOldN": "{n} à revérifier", "grOld": "modifié depuis : à revérifier", "grPrint": "Imprimer", "grReset": "Tout décocher", "grResetQ": "Décocher toute la fiche de ce modèle ?", "grOther": "Autres voies", "grOtherD": "Dépend de plusieurs réglages à la fois ({src}) : vérifiez avec vos propres commandes", "grPot": "{ch} : {a} · milieu {b} · {c} µs", "grBefore": "Avant de commencer", "grSticks": "Manches et trims", "grArm": "Armement", "grSwitches": "Interrupteurs", "grLost": "Perte de signal", "grProps": "Hélices retirées", "grSt_Thr": "Gaz", "grSt_Ail": "Ailerons (roulis)", "grSt_Ele": "Profondeur (tangage)", "grSt_Rud": "Direction (lacet)", "grUD": "{ch} : en bas {a} · en haut {b} µs", "grLR": "{ch} : à gauche {a} · à droite {b} µs", "colon": " : ", "lkIdle": "Boutons sans sortie, donc sans effet : {list}", "grStBy": "{ch} : suit le manche ; valeurs selon {by}, plus bas", "grTrims": "Trims : un trim actif décale sa voie, un trim désactivé ne change rien", "grTrimOn": "actif", "grTrimOff": "désactivé", "grArmSw": "Armer et désarmer avec {sw} (armement ELRS par interrupteur)", "grArmOn": "Armer : gaz en bas, puis {how}", "grHolds": "Reste armé quand {sw} est relâché", "grNoHold": "Armé seulement tant que {sw} est maintenu", "grArmOff": "Désarmer : {how}", "grThrUpNo": "Gaz en haut : la radio n’arme pas", "grThrUpYes": "Gaz en haut : la radio envoie quand même l’armement. Vérifiez que le contrôleur de vol le refuse", "grArmOwn": "Armer et désarmer ({ch}) : vérifiez avec vos propres commandes", "grAlways": "{ch} est au niveau « armé » dès l’allumage : à corriger avant de voler", "grLock": "Armé, cadenas fermé : SW1 à SW6 et l’écran ne répondent plus ; désarmé, ils répondent", "grLostT": "Radio éteinte, moteurs au ralenti : les moteurs s’arrêtent", "grLostD": "Le comportement se règle dans le récepteur et le contrôleur de vol."});
Object.assign(MODELUI_TEXT.en, {"sLink": "Buttons and channels", "sGround": "Ground check", "lkHelp": "What each EdgeTX Switcher button does in the model: the channel it drives and the value sent. The values are computed with the mixer of the radio.", "lkNoFile": "No buttons file goes with this model: open it from the buttons page.", "lkEmpty": "No button drives an output yet.", "lkPage": "Page {n}", "lkAlso": "also: {list}", "lkBusy": "Computing…", "lkOn": "on", "lkOff": "off", "lkStick": "stick down → up", "lkCond": "Also acts on {list}, depending on other settings.", "lkSf": "Used by: {list}", "lkFm": "Changes the flight mode: {list}", "lkNone": "Acts on nothing in the model.", "lkMulti": "Several outputs per button: to be linked in the Channels part.", "lkEdit": "Change the link…", "lkDo": "Link to a channel…", "lkSee": "See the channel", "lkTodo": "{n} control(s) act on nothing yet.", "lkAuto": "Link automatically…", "lkAutoHelp": "Each control gets a free channel. Change a channel, or choose “do not link”.", "lkAutoGo": "Link", "lkNotNow": "Not now", "lkSkip": "do not link", "lkFew": "Only {n} free channel(s) left in this model.", "lkAutoDone": "{n} control(s) linked. To be saved.", "lkDlg": "{name}: choose the channel and the value sent for each state.", "lkDlgGv": "{name}: choose the channel. The values are those set in the buttons.", "lkCh": "Channel", "lkNoFree": "no free channel", "lkNow": "present channel", "lkTaken": "already used ({name})", "lkFree": "free", "lkArmCh": "arming channel", "lkTwoOnly": "2 positions only with ELRS", "lkNoneOn": "None on", "lkName": "Name shown", "lkNameHelp": "6 characters at most, for the list of mixes", "lkArmWarn": "CH5 (AUX1) is the arming channel with ELRS and most flight controllers. Choose another channel, unless this button is meant to arm.", "lkAfter": "The link waits in the editor; Save writes it with the whole set. Then set the matching range in the flight controller.", "lkUndo": "Unlink", "lkUndone": "{ch}: link removed. To be saved.", "lkDone": "{name} → {ch}. To be saved.", "lkRangeT": "Ranges for the flight controller", "lkRangeHelp": "To enter in the Modes tab of Betaflight or INAV. Each state has its range, half way to the neighbouring states.", "lkCol1": "Channel", "lkCol2": "State", "lkCol4": "Range", "lkClose": "{ch}: two states have very close values; the flight controller could mix them up.", "lkElrs": "With ELRS, the “Switch Mode” setting limits the positions sent: CH5 has 2; CH6 to CH11 have 6 in Hybrid mode and 64 or more in Wide mode.", "lkElrs5": "CH5 has more than 2 states here: ELRS only sends 2.", "lkElrs6": "A channel from CH6 to CH11 has more than 6 states: choose the Wide mode in the ELRS script.", "lkRead": "Switch to Write to link them.", "grOpen": "Open the sheet", "lkArmTrig": "ELRS arming", "lkGf": "global function {n} ({f})", "lkOwnOut": "{ch} has settings of its own in the Outputs part (limits, centre or reversal): the value sent will differ from the one shown here.", "lkArmed": "Armed", "lkDisarmed": "Disarmed", "grHelp": "Everything this model does, to check on the radio before flying. Open the channel monitor of the radio, or the Receiver tab of Betaflight, then tick what matches. A line unticks itself when its setting changes.", "grUnsaved": "Some changes are not saved yet: the radio does not have all these settings.", "grProg": "{a} / {n} checked", "grOldN": "{n} to check again", "grOld": "changed since: check again", "grPrint": "Print", "grReset": "Untick all", "grResetQ": "Untick the whole sheet of this model?", "grOther": "Other channels", "grOtherD": "Depends on several settings at once ({src}): check with your own controls", "grPot": "{ch}: {a} · middle {b} · {c} µs", "grBefore": "Before you start", "grSticks": "Sticks and trims", "grArm": "Arming", "grSwitches": "Switches", "grLost": "Loss of signal", "grProps": "Propellers off", "grSt_Thr": "Throttle", "grSt_Ail": "Aileron (roll)", "grSt_Ele": "Elevator (pitch)", "grSt_Rud": "Rudder (yaw)", "grUD": "{ch}: down {a} · up {b} µs", "grLR": "{ch}: left {a} · right {b} µs", "colon": ": ", "lkIdle": "Buttons without output, so without effect: {list}", "grStBy": "{ch}: follows the stick; values depending on {by}, below", "grTrims": "Trims: an active trim shifts its channel, a trim that is off changes nothing", "grTrimOn": "active", "grTrimOff": "off", "grArmSw": "Arm and disarm with {sw} (ELRS arming by a switch)", "grArmOn": "Arm: throttle down, then {how}", "grHolds": "Stays armed when {sw} is released", "grNoHold": "Armed only while {sw} is held", "grArmOff": "Disarm: {how}", "grThrUpNo": "Throttle up: the radio does not arm", "grThrUpYes": "Throttle up: the radio still sends the arming. Check that the flight controller refuses it", "grArmOwn": "Arm and disarm ({ch}): check with your own controls", "grAlways": "{ch} is at the “armed” level from power on: put this right before flying", "grLock": "Armed, padlock closed: SW1 to SW6 and the screen no longer respond; disarmed, they respond", "grLostT": "Radio switched off, motors idling: the motors stop", "grLostD": "This behaviour is set in the receiver and the flight controller."});
Object.assign(MODELUI_TEXT.fr, {"mvGSww": "Positions des interrupteurs au démarrage", "mvGHdr": "Image du modèle", "mvGRad3": "Noms des interrupteurs et potentiomètres", "mvSwwL": "Au démarrage", "mvSwwNone": "pas de contrôle", "mvSwEdit": "« Au démarrage » : la radio avertit si l’interrupteur n’est pas dans cette position à l’allumage. Le nom (3 caractères) est celui que la radio affiche partout ; il est commun à tous les modèles.", "mvNameL": "Nom affiché", "mvNameH": "3 caractères au plus", "mvNameBad": "3 caractères au plus : lettres, chiffres, espace, _ - . + #", "mvPicNone": "aucune image", "mvPicHelp": "Affichée par la radio dans la liste des modèles et par le widget de l’image du modèle.", "mvPicPick": "Choisir une image…", "mvPicNew": "À partir d’une photo…", "mvPicGone": "image absente", "mvPicEmpty": "Le lieu de travail n’a aucune image utilisable dans /IMAGES (nom de 14 caractères au plus).", "mvPicNewHelp": "La photo est recadrée en {w} × {h} points, la taille conseillée par EdgeTX, et enregistrée dans /IMAGES avec le reste de l’ensemble.", "mvPicTaken": "Une image porte déjà ce nom."});
Object.assign(MODELUI_TEXT.en, {"mvGSww": "Switch positions at start-up", "mvGHdr": "Model picture", "mvGRad3": "Names of the switches and pots", "mvSwwL": "At start-up", "mvSwwNone": "no check", "mvSwEdit": "“At start-up”: the radio warns when the switch is not in this position at power on. The name (3 characters) is the one the radio shows everywhere; it is common to all the models.", "mvNameL": "Name shown", "mvNameH": "3 characters at most", "mvNameBad": "3 characters at most: letters, digits, space, _ - . + #", "mvPicNone": "no picture", "mvPicHelp": "Shown by the radio in the list of models and by the model picture widget.", "mvPicPick": "Choose a picture…", "mvPicNew": "From a photo…", "mvPicGone": "picture missing", "mvPicEmpty": "The working place has no usable picture in /IMAGES (name of 14 characters at most).", "mvPicNewHelp": "The photo is cut to {w} × {h} points, the size advised by EdgeTX, and stored in /IMAGES with the rest of the set.", "mvPicTaken": "A picture already has this name."});
/* 0.14.0: tabs by theme, one test for the two pages, one history */
Object.assign(MODELUI_TEXT.fr, {"sTest": "TEST", "sGround": "Contrôle au sol", "sLink": "Boutons et voies", "sSw": "Inters physiques", "sLs": "Inters logiques", "sInputs": "Entrées", "sChannels": "Voies", "sOut": "Sorties", "sFm": "Phases de vol", "sGv": "Variables (GV)", "sSf": "Fonctions (SF)", "sScr": "Écrans", "sMore": "Réglages modèle", "sRadio": "Réglages radio", "sAll": "Tout le fichier", "sCheck": "Vérification", "mvG_try": "Essayer", "mvG_ctl": "Commandes", "mvG_mix": "Mixage", "mvG_fly": "En vol", "mvG_set": "Réglages", "mvG_file": "Fichier", "mvT_test": "manches, interrupteurs et voies en direct", "mvT_ground": "la fiche à cocher avant de voler", "mvT_link": "ce que chaque bouton envoie, et les plages", "mvT_sw": "interrupteurs, potentiomètres, trims", "mvT_ls": "L1 à L64", "mvT_inputs": "ce qui vient des manches", "mvT_channels": "les lignes de mixage de chaque voie", "mvT_out": "limites, neutre et sens de chaque voie", "mvT_fm": "phases de vol et trims", "mvT_gv": "variables globales", "mvT_sf": "fonctions spéciales", "mvT_scr": "disposition des écrans principaux", "mvT_more": "image, minuteurs, modules, télémétrie, courbes", "mvT_radio": "thème, son, écolage : communs à tous les modèles", "mvT_all": "chaque valeur du fichier du modèle", "mvT_check": "le format du fichier et les remarques", "mvPicNotBg": "Ce n’est pas le fond d’écran : la photo de fond se choisit dans Réglages radio › Thème de l’écran.", "mvQuote": "« {v} »", "ptsButtons": "Page Boutons : {n} point(s) à vérifier.", "ptsModel": "Page Modèle : {n} point(s) à vérifier.", "mvScrTouchOn": "Activer le mode tactile (App mode)", "mvScrTouchOff": "Quitter le mode tactile (1 x 1)", "mvScrOwn": "EdgeTX Switcher règle lui-même cette disposition à chaque sauvegarde.", "mvNagT": "« {what} » est en cours de modification.", "mvNag": "Validez ou annulez ce changement avant de continuer.", "mvNagBad": "Un réglage est encore à corriger : corrigez-le puis validez, ou annulez ce changement avant de continuer.", "mvUndoBtn": "Revenir à l’original", "mvDropAll": "Tout abandonner", "mvDropped": "Modifications abandonnées. « Annuler », en haut, les remet.", "mvAuto": "Ajouté par EdgeTX Switcher pour vos boutons, écrit au prochain Sauvegarder :", "mvStAuto": "EdgeTX Switcher", "mvAutoLs": "Créé pour un bouton : il disparaît si aucun bouton ne l’utilise plus (page Boutons).", "mvGoWrite": "Passer en écriture, pour changer les réglages", "mvGoRead": "Passer en lecture : plus rien ne peut être changé", "mvModeReadTip": "Vous êtes en lecture : rien ne peut être changé.", "mvModeEditTip": "Vous êtes en écriture : les réglages peuvent être changés.", "mvScrLive": "L’écran de la radio pendant le test", "mvNoSim": "Ce modèle ne peut pas être testé ici : son fichier n’a pas pu être lu.", "mvTestHelp": "Une seule radio est testée, ici et sur la page Boutons : ce que vous faites sur une page se voit sur l’autre. Un manche se bouge par son curseur ou en le faisant glisser : l’un suit l’autre. Les voies, les inters logiques, la phase de vol et les variables sont calculés comme par EdgeTX 2.12, toutes les 10 ms.", "tForced": "{ch} : aucune commande de ce modèle ne donne cette valeur. Elle est imposée ({v} %), pour le test seulement.", "tForcedTag": "imposée", "tForcedTip": "Aucune commande du modèle ne donne cette valeur : elle est imposée pour le test. « Remettre à zéro » rend la voie au modèle.", "tBtn": "{ch} suit le bouton {txt} ({where}) : bouton appuyé.", "tHeld": "{sw} est encore actif dans le modèle : il suit d’autres commandes (page Modèle, TEST).", "tFollows": "Cette zone suit {sw} : actionnez ce qui le commande (page Modèle, TEST).", "undone": "Annulé : {what}.", "redone": "Rétabli : {what}.", "undoneB": "Annulé sur la page Boutons.", "redoneB": "Rétabli sur la page Boutons.", "histNo": "Impossible d’annuler plus loin : le modèle a changé depuis cette modification.", "simReset": "Test remis à zéro."});
Object.assign(MODELUI_TEXT.en, {"sTest": "TEST", "sGround": "Ground check", "sLink": "Buttons and channels", "sSw": "Physical switches", "sLs": "Logical switches", "sInputs": "Inputs", "sChannels": "Channels", "sOut": "Outputs", "sFm": "Flight modes", "sGv": "Variables (GV)", "sSf": "Functions (SF)", "sScr": "Screens", "sMore": "Model settings", "sRadio": "Radio settings", "sAll": "Whole file", "sCheck": "File check", "mvG_try": "Try", "mvG_ctl": "Controls", "mvG_mix": "Mixing", "mvG_fly": "In flight", "mvG_set": "Settings", "mvG_file": "File", "mvT_test": "sticks, switches and channels, live", "mvT_ground": "the sheet to tick before flying", "mvT_link": "what each button sends, and the ranges", "mvT_sw": "switches, pots, trims", "mvT_ls": "L1 to L64", "mvT_inputs": "what comes from the sticks", "mvT_channels": "the mix lines of each channel", "mvT_out": "limits, centre and direction of each channel", "mvT_fm": "flight modes and trims", "mvT_gv": "global variables", "mvT_sf": "special functions", "mvT_scr": "layout of the main screens", "mvT_more": "picture, timers, modules, telemetry, curves", "mvT_radio": "theme, sound, trainer: common to all the models", "mvT_all": "every value of the model file", "mvT_check": "the format of the file and the remarks", "mvPicNotBg": "This is not the background: the background photo is chosen in Radio settings › Theme of the screen.", "mvQuote": "“{v}”", "ptsButtons": "Buttons page: {n} point(s) to check.", "ptsModel": "Model page: {n} point(s) to check.", "mvScrTouchOn": "Turn on the touch mode (App mode)", "mvScrTouchOff": "Leave the touch mode (1 x 1)", "mvScrOwn": "EdgeTX Switcher sets this layout itself at each Save.", "mvNagT": "“{what}” is being changed.", "mvNag": "Confirm or cancel this change before going on.", "mvNagBad": "One setting still has to be corrected: correct it and confirm, or cancel this change before going on.", "mvUndoBtn": "Back to the original", "mvDropAll": "Drop them all", "mvDropped": "Changes dropped. “Undo”, at the top, brings them back.", "mvAuto": "Added by EdgeTX Switcher for your buttons, written at the next Save:", "mvStAuto": "EdgeTX Switcher", "mvAutoLs": "Created for a button: it goes away when no button uses it any more (Buttons page).", "mvGoWrite": "Go to Write, to change the settings", "mvGoRead": "Go to Read: nothing can be changed any more", "mvModeReadTip": "You are in Read: nothing can be changed.", "mvModeEditTip": "You are in Write: the settings can be changed.", "mvScrLive": "The screen of the radio during the test", "mvNoSim": "This model cannot be tested here: its file could not be read.", "mvTestHelp": "One radio is tested, here and on the Buttons page: what you do on one page shows on the other. A stick moves by its slider or by dragging it: one follows the other. Channels, logical switches, flight mode and variables are computed as by EdgeTX 2.12, every 10 ms.", "tForced": "{ch}: no control of this model gives this value. It is forced ({v} %), for the test only.", "tForcedTag": "forced", "tForcedTip": "No control of the model gives this value: it is forced for the test. “Reset” gives the channel back to the model.", "tBtn": "{ch} follows the button {txt} ({where}): button pressed.", "tHeld": "{sw} is still on in the model: it follows other controls (Model page, TEST).", "tFollows": "This zone follows {sw}: use what drives it (Model page, TEST).", "undone": "Undone: {what}.", "redone": "Redone: {what}.", "undoneB": "Undone on the Buttons page.", "redoneB": "Redone on the Buttons page.", "histNo": "Cannot undo further: the model has changed since this change.", "simReset": "Test reset."});
if (typeof UI_TEXT !== 'undefined'){ Object.assign(UI_TEXT.fr, MODELUI_TEXT.fr); Object.assign(UI_TEXT.en, MODELUI_TEXT.en); }

function MODELUI(env){
  'use strict';
  const {h, t, $, toast, Struct, logAdd, onEnter, onLeave} = env;
  const ED = MODELEDIT;
  const MR = MODELREAD, Y = ETXYAML;
  const V = {on:false, sec:'test', file:'', text:null, radioText:null, o:null, err:null, models:null, path:'', filter:'', focus:null, orig:null, gform:null, edits:new Map(), g:{mix:new Map(), inp:new Map(), out:new Map(), cur:new Map(), fm:new Map(), gv:new Map(), scr:new Map(), sf:new Map(), tmr:new Map(), set:new Map(), mod:new Map(), sen:new Map(), sww:new Map(), hdr:new Map()}, rg:new Map(), radioOrig:null, base:null, edit:false, editing:null, form:null};
  const pick = (spec, k) => { const m = String(spec).split('|').map(x => x.split(/:(.*)/s)).find(x => x[0] === k); return m ? m[1] : k; };
  const chip = (x) => h('span', {class:'mvref' + (x && x.ref ? ' link' : ''), text:x ? x.t : '—', on:x && x.ref ? {click:() => go(x.ref)} : null});
  const secTitle = (k) => t('s' + k[0].toUpperCase() + k.slice(1));
  /* the tabs, by theme; each has its pictogram (alone on a small screen, with the name of the one shown) */
  const GROUPS = [['mvG_try', ['test', 'ground']], ['mvG_ctl', ['wire', 'link', 'sw', 'ls']], ['mvG_mix', ['inputs', 'channels', 'out']], ['mvG_fly', ['fm', 'gv', 'sf']], ['mvG_set', ['scr', 'more', 'radio']], ['mvG_file', ['all', 'check']]];
  const P1 = (d, x) => '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="' + d + '"/>' + (x || '') + '</svg>';
  const dot = (x, y, q) => '<circle cx="' + x + '" cy="' + y + '" r="' + (q || 2) + '" fill="currentColor"/>';
  const ICON = {
    test:P1('M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', '<path fill="currentColor" d="M10 8l6 4-6 4z"/>'),
    ground:P1('M9 4H6v17h12V4h-3M9 3h6v3H9zM9 13l2 2 4-4.500'),
    wire:P1('M6 8.500v3c0 3 2 4 5 4h2c3 0 5 1 5 4', '<g fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="5.500" r="2.800"/></g>' + dot(18, 20, 2.6)),
    link:P1('M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1.500 1.500M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1.500-1.500'),
    sw:P1('M5 20h14M8 20v-4h8v4M12 16L16 5', dot(16.6, 4.6, 2.4)),
    ls:P1('M7 5h4a7 7 0 0 1 0 14H7zM3 9h4M3 15h4M18 12h3'),
    inputs:P1('M3 12h10M9 8l4 4-4 4M14 4h6v16h-6'),
    channels:P1('M4 6h5M13 6h7M4 12h9M17 12h3M4 18h2M10 18h10', '<g fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="8" cy="18" r="2"/></g>'),
    out:P1('M10 4H4v16h6M11 12h10M17 8l4 4-4 4'),
    fm:P1('M8.500 8.500l7 7M15.500 8.500l-7 7', '<g fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="18" r="3"/></g>'),
    gv:P1('M3 7l6 10M9 7L3 17M14 10h7M14 14h7'),
    sf:P1('M13 3L5 14h6l-1 7 8-11h-6z'),
    scr:P1('M3 5h18v12H3zM9 21h6M12 17v4M6.500 9h5M6.500 13h8'),
    more:P1('M12 6a7.500 7.500 0 1 0 0 15 7.500 7.500 0 0 0 0-15zM12 9.500v4l2.500 1.500M9.500 3h5'),
    radio:P1('M4 9h16v11H4zM17 9V3M10.500 17h3', dot(8, 13, 2) + dot(16, 13, 2)),
    all:P1('M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6'),
    check:P1('M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5M8 11l2 2 4-4')
  };
  const SECS = GROUPS.flatMap(g => g[1]);
  const BASIC = ['test', 'ground', 'wire', 'link', 'sw', 'scr', 'more', 'radio', 'check'];
  const TOUCH = {ls:() => V.edits.size, inputs:() => V.g.inp.size, channels:() => V.g.mix.size, out:() => V.g.out.size, fm:() => V.g.fm.size, gv:() => V.g.gv.size, sf:() => V.g.sf.size};
  const touched = (k) => !!(TOUCH[k] && TOUCH[k]());
  const SECKEY = {wire:'sWire', channels:'sChannels', link:'sLink', ground:'sGround', test:'sTest', ls:'sLs', inputs:'sInputs', gv:'sGv', fm:'sFm', sf:'sSf', sw:'sSw', out:'sOut', scr:'sScr', more:'sMore', radio:'sRadio', all:'sAll', check:'sCheck'};

  /* ---------- entering / leaving ---------- */
  async function open(){
    const first = !V.on;
    if (first){ V.on = true; onEnter && onEnter(); $('#modelview').hidden = false; document.body.classList.add('inmodel'); }
    if (!V.text && env.ensureModel) await env.ensureModel();
    render();
  }
  function close(){
    if (!V.on || guard()) return;
    V.on = false; $('#modelview').hidden = true; document.body.classList.remove('inmodel');
    onLeave && onLeave();
  }
  /* ---------- the model of the set: given by app.js (opened, imported, saved) ---------- */
  function loadSet(text, radioText, path){ env.forget && env.forget(); V.edit = V.edit && !!text; setFile(text, radioText, path, null); V.lastPend = 0; }
  function clearSet(){ WU.reset(); V.text = null; V.o = null; V.orig = null; V.file = ''; V.err = null; V.base = null; V.full = null; env.test.stale(true); clearEdits(); V.editing = null; V.form = null; V.gform = null; V.lastPend = 0; if (V.on) render(); }
  function setRadio(radioText){ V.radioText = radioText || null; V.radioOrig = V.radioText; V.rg = new Map(); env.forget && env.forget(); if (V.text){ try { buildO(); } catch (e) {} } if (V.on) render(); }
  function getSet(){ return V.text ? {text:V.text, path:V.file, name:V.o ? V.o.name : '', radio:V.radioText, radioBase:V.radioOrig, radioChanged:V.radioText !== V.radioOrig} : null; }
  /* after the set was written: what is in the working place is the new start */
  function afterSave(text){ themeList = null; V.orig = text; V.text = text; V.radioOrig = V.radioText; clearEdits(); V.lastApply = null; V.editing = null; V.form = null; V.gform = null; try { V.base = Y.obj(Y.parse(text).root) || {}; } catch (e) {} try { buildO(); } catch (e) {} V.lastPend = 0; V.saves = (V.saves || 0) + 1; if (V.on) render(); }
  async function dropOk(){
    if (!pend()) return true;
    return !!(await env.dialog(t('mvDropAll'), h('p', {text:t('mvDropQ', {n:pend()})}), [{l:t('mvCancel'), v:false}, {l:t('mvDropGo'), v:true, pri:true, danger:true}]));
  }
  function setFile(text, radioText, file, src){
    themeList = null; WU.reset();
    V.text = text; V.radioText = radioText || null; V.radioOrig = V.radioText; V.file = file; V.err = null; V.o = null; V.focus = null;
    V.orig = text; clearEdits(); V.editing = null; V.form = null; V.gform = null; V.base = null; env.test.stale(true); try { V.base = Y.obj(Y.parse(text).root) || {}; } catch (e) {}
    V.start = text; V.startBase = V.base;
    try { buildO(); }
    catch (e) { const m = /line (\d+)/.exec(String(e && e.message)); V.err = t('mvReadErr', {line:m ? m[1] : '?'}); }
    if (V.o) logAdd('info', t('mvHead', {name:V.o.name || file, ver:V.o.semver}) + ' · ' + t('mvFile', {file}) + ' · ' + statusLine(V.o));
    if (V.on) render();
  }
  function setText(text, radioText, file){ setFile(text, radioText, file || 'model.yml', {kind:'file', name:file || 'model.yml'}); }   /* for the tests */

  /* The model shown is the one Save writes: the file, the changes waiting, and what EdgeTX Switcher needs for the buttons
     file as it is now (MODEL.plan). A button changed on the Buttons page is seen here at once. */
  const mName = () => { const x = V.base && V.base.header && V.base.header.name; return x == null ? '' : String(x); };
  const bSet = () => env.buttons && V.text ? env.buttons(mName(), V.text) : null;
  function buildO(){ const B = bSet(); V.full = B ? B.model : V.text; V.fullBase = null; V.auto = B && B.model !== V.text ? B.changes : []; V.o = MR.build(V.full, V.radioText, env.chosenBoard && env.chosenBoard()); env.test.stale(); }
  const syncO = () => { if (V.text && V.o){ const B = bSet(); if ((B ? B.model : V.text) !== V.full){ try { buildO(); } catch (e) {} } } };
  const fullB = () => V.full === V.text && !pend() ? V.base : V.fullBase || (V.fullBase = Y.obj(Y.parse(V.full).root) || {});
  const autoOf = (id, n) => (V.auto || []).some(c => c.id === id && (n === undefined || (c.cf !== undefined ? c.cf === n : c.n === n)));
  const autoNote = (...ids) => { const l = (V.auto || []).filter(c => ids.includes(c.id)); return l.length ? h('div', {class:'mvauto', 'data-auto-note':ids[0]}, h('b', {text:t('mvAuto')}), h('ul', {}, l.map(c => h('li', {text:env.changeText(c)})))) : null; };

  /* ---------- a change being typed: it is confirmed or cancelled before anything else is done ---------- */
  const isBusy = () => !!V.gform || V.editing != null;
  const formName = () => V.editing != null ? 'L' + V.editing : V.gform ? groupName(V.gform.kind, V.gform.key) : '';
  function guard(){
    if (!isBusy()) return false;
    env.closePanel && env.closePanel();   /* it would hide the message */
    V.nag = true; let bar = document.getElementById('mvNag'); const body = document.getElementById('mvBody');
    if (!bar && body){ bar = nagBar(); body.prepend(bar); }
    if (bar){ bar.classList.remove('nudge'); void bar.offsetWidth; bar.classList.add('nudge'); }
    const ok = document.getElementById('mvFormOk'), f = ok && ok.closest('.mvcard'); if (f){ f.classList.add('wait'); f.scrollIntoView({block:'nearest'}); }
    return true;
  }
  const nagBar = () => { const ok = document.getElementById('mvFormOk'); return h('div', {class:'mvnag', id:'mvNag', role:'alert'}, h('p', {}, h('b', {text:t('mvNagT', {what:formName()})}), ' ', t(ok && ok.disabled ? 'mvNagBad' : 'mvNag')),
    h('div', {class:'mvbtns'}, h('button', {class:'btn pri', id:'mvNagOk', disabled:!!(ok && ok.disabled), on:{click:() => { const b = document.getElementById('mvFormOk'); if (b) b.click(); }}}, t('mvOk')), h('button', {class:'btn', id:'mvNagCancel', on:{click:() => { const b = document.getElementById('mvFormCancel'); if (b) b.click(); }}}, t('mvCancel')))); };

  /* ---------- Undo / Redo: one history for the two pages (app.js) ---------- */
  const copyG = (g) => Object.fromEntries(GKINDS.map(k => [k, new Map(g[k])]));
  const snap = () => ({text:V.text, orig:V.orig, base:V.base, file:V.file, radioText:V.radioText, radioOrig:V.radioOrig, edits:new Map(V.edits), g:copyG(V.g), rg:new Map(V.rg), sec:V.sec, saves:V.saves || 0, imp:env.imported ? env.imported() : false});
  let recOpen = null;
  /* called before a change: everything done in the same action is one step */
  function record(what){
    if (recOpen){ if (what && !recOpen.what.includes(what)) recOpen.what.push(what); return; }
    const q = recOpen = {s:snap(), what:what ? [what] : []};
    queueMicrotask(() => { recOpen = null; if (V.text !== q.s.text || V.radioText !== q.s.radioText) env.did && env.did(q.s, q.what.slice(0, 3).join(', ') + (q.what.length > 3 ? '…' : '')); });
  }
  function restore(s){
    if (s.file !== V.file) return false;
    const keep = snap();
    if (s.saves === (V.saves || 0)){ V.orig = s.orig; V.base = s.base; V.radioOrig = s.radioOrig; V.edits = new Map(s.edits); V.g = copyG(s.g); V.rg = new Map(s.rg); V.radioText = s.radioText; V.text = s.text; }
    else if (!rebase(s)){ V.edits = keep.edits; V.g = keep.g; V.rg = keep.rg; V.radioText = keep.radioText; V.text = keep.text; buildO(); return false; }
    V.editing = null; V.form = null; V.gform = null; V.nag = false; V.focus = null; lkCache = null; buildO(); if (s.sec) V.sec = s.sec; return true;
  }
  /* a step older than the last Save: the state wanted, said as changes to what is now in the working place; checked */
  function rebase(s){
    const B0 = env.buttons ? env.buttons(mName(), s.text) : null, want = B0 ? B0.model : s.text, A = V.base || {}, B = Y.obj(Y.parse(want).root) || {}, ro = radioObj(V.radioOrig), rw = radioObj(s.radioText);
    clearEdits();
    const fl = (o, n) => { const x = (o.logicalSw || {})[String(n - 1)]; return x ? ED.norm(ED.lsFromFile(x)) : null; };
    for (let n = 1; n <= 64; n++) if (lsKey(fl(A, n)) !== lsKey(fl(B, n))) V.edits.set(n, (B.logicalSw || {})[String(n - 1)] ? ED.lsFromFile(B.logicalSw[String(n - 1)]) : null);
    const keys = {mix:32, inp:32, out:32, cur:33, fm:N_FM, gv:15, scr:10, sf:64, tmr:3, set:3, mod:2, sen:60, sww:1, hdr:1};
    for (const k of GKINDS) for (let i = k === 'cur' ? 1 : 0; i < keys[k]; i++){ let a, b; try { a = grp[k](A, i); b = grp[k](B, i); } catch (e) { continue; } if (normG(k, a) !== normG(k, b)) V.g[k].set(i, b); }
    if (ro && rw) for (let k = 0; k < 4; k++){ const b = grpR(rw, k); if (!sameG(b, grpR(ro, k))) V.rg.set(k, b); }
    const r1 = rebuild(); if (!r1.ok) return false;
    if (V.rg.size){ const p = radioPatches(), q = p.length ? ED.applyRadio(V.radioOrig, p, {board:V.o && V.o.read.board}) : {ok:true, text:V.radioOrig}; if (!q.ok) return false; V.radioText = q.text; } else V.radioText = V.radioOrig;
    const tidy = (tx) => JSON.stringify(Y.obj(Y.parse(tx).root)), now = bSet(); return tidy(now ? now.model : V.text) === tidy(want);
  }

  /* ---------- status of the format check ---------- */
  function statusLine(o){
    const r = o.read;
    if (!r.known) return t('mvUnknownVer', {ver:o.semver || '?', list:Y.versions().join(', ')});
    if (Y.serious(r.issues).length) return t('mvBadFmt', {n:Y.serious(r.issues).length, ver:r.version, board:r.board});
    return t('mvOkFmt', {n:r.stats.fields, ver:r.version, board:r.board}) + (r.boardGuessed ? ' ' + t('mvGuess') : '') + (r.issues.length ? ' ' + t('mvMild', {n:r.issues.length}) : '');
  }

  /* ---------- navigation to an item ---------- */
  function go(ref){
    if (guard()) return;
    const sec = {ls:'ls', in:'inputs', gv:'gv', ch:'channels', fm:'fm', swpos:'sw', sw:'sw', tele:'more', tmr:'more'}[ref.k];
    if (!sec) return;
    V.sec = sec; V.focus = ref.k + ':' + (ref.n != null ? ref.n : ref.name); render();
    const el = document.querySelector('#modelview [data-key="' + V.focus + '"]');
    if (el){ el.scrollIntoView({block:'center'}); el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1600); }
  }

  /* ---------- texts of the items ---------- */
  const CMP = {FUNC_VEQUAL:'{a} = {b}', FUNC_VALMOSTEQUAL:'{a} ≈ {b}', FUNC_VPOS:'{a} > {b}', FUNC_VNEG:'{a} < {b}', FUNC_APOS:'|{a}| > {b}', FUNC_ANEG:'|{a}| < {b}', FUNC_EQUAL:'{a} = {b}', FUNC_GREATER:'{a} > {b}', FUNC_LESS:'{a} < {b}'};
  const lsText = (l) => {
    const d = l.def, a = d.a, b = d.b;
    let parts;
    switch (d.fam){
      case 'bool': parts = [chip(a), ' ' + t(l.func === 'FUNC_AND' ? 'mvLsAnd' : l.func === 'FUNC_OR' ? 'mvLsOr' : 'mvLsXor') + ' ', chip(b)]; break;
      case 'sticky': parts = fill(t('mvLsSticky'), {a:chip(a), b:chip(b)}); break;
      case 'edge': parts = fill(t(d.c.hold ? 'mvLsEdgeHold' : d.c.open ? 'mvLsEdgeMin' : 'mvLsEdge'), {a:chip(a), b:b.t, c:d.c.t}); break;
      case 'timer': parts = fill(t('mvLsTimer'), {a:a.t, b:b.t}); break;
      case 'diff': parts = fill(t(l.func === 'FUNC_ADIFFEGREATER' ? 'mvLsAdiff' : 'mvLsDiff'), {a:chip(a), b:b.t}); break;
      case 'ofs': case 'comp': parts = fill(CMP[l.func] || '{a} ? {b}', {a:chip(a), b:d.fam === 'comp' ? chip(b) : b.t}); break;
      default: parts = ['—'];
    }
    const extra = [];
    if (l.and && !l.and.none) extra.push(fill(t('mvLsAndSw'), {sw:chip(l.and)}));
    if (l.delay) extra.push(t('mvLsDelay', {v:(l.delay / 10) + ' s'}));
    if (l.duration) extra.push(t('mvLsDur', {v:(l.duration / 10) + ' s'}));
    if (l.persist) extra.push(t('mvLsPersist'));
    if (d.tele) extra.push(t('mvLsTele'));
    if (d.fam === 'sticky' && a && b && a.t === '—' && b.t === '—') extra.push(t('mvLsLua'));
    return {main:parts, extra};
  };
  /* "text {a} more {b}" with nodes for {a} {b} */
  function fill(s, map){
    const out = []; let rest = s;
    const re = /\{(\w+)\}/; let m;
    while ((m = re.exec(rest))){ out.push(rest.slice(0, m.index)); const v = map[m[1]]; out.push(v == null ? '' : v); rest = rest.slice(m.index + m[0].length); }
    out.push(rest); return out.flat();
  }
  const fmList = (arr) => arr.map(n => 'FM' + n).join(', ');
  const curveText = (c, o) => {
    if (!c) return null; const v = MR.numSrc(c.value, o.ctx, '');
    if ((+c.type === 0 || +c.type === 1) && v.t === '0') return null;
    const ty = +c.type;
    if (ty === 0) return 'Diff ' + v.t + (v.ref ? '' : '%');
    if (ty === 1) return 'Expo ' + v.t + (v.ref ? '' : '%');
    if (ty === 2) return ['x>0', 'x<0', '|x|', 'f>0', 'f<0', '|f|'][(+c.value || 1) - 1] || ('f' + c.value);
    if (ty === 3) { const n = +c.value; return (n < 0 ? '!' : '') + 'CV' + Math.abs(n); }
    return null;
  };
  const tsec = (v, prec) => (v / (prec ? 100 : 10)) + ' s';

  /* one mixer line or input line */
  function lineRow(x, o, kind){
    const op = kind === 'mix' ? pick(t('mvOps'), x.mltpx).split(' ')[0] : '';
    const bits = [];
    if (x.offset && x.offset.t !== '0%' && x.offset.t !== '0') bits.push(fill(t('mvOffset', {v:'{v}'}), {v:chip(x.offset)}));
    const cv = curveText(x.curve, o); if (cv) bits.push(t('mvCurve', {v:cv}));
    if (x.fmOff && x.fmOff.length) bits.push(t('mvFmOff', {list:fmList(x.fmOff)}));
    if (kind === 'mix'){
      if (!x.trim) bits.push(t('mvTrimOff'));
      if (x.delayUp || x.delayDown) bits.push(t('mvDelay', {u:tsec(x.delayUp, x.prec.delay), d:tsec(x.delayDown, x.prec.delay)}));
      if (x.speedUp || x.speedDown) bits.push(t('mvSlow', {u:tsec(x.speedUp, x.prec.speed), d:tsec(x.speedDown, x.prec.speed)}));
    }
    return h('div', {class:'mvline'},
      kind === 'mix' ? h('span', {class:'mvop', title:pick(t('mvOps'), x.mltpx), text:op}) : null,
      h('span', {class:'mvsrc'}, chip(x.src)), h('span', {class:'mvw'}, '× ', chip(x.weight)),
      h('span', {class:'mvsw'}, x.sw && !x.sw.none && x.sw.t !== '—' ? fill(t('mvWhen', {sw:'{sw}'}), {sw:chip(x.sw)}) : t('mvAlways')),
      x.name ? h('span', {class:'mvname', text:x.name}) : null,
      bits.length ? h('span', {class:'mvbits'}, bits.map((b, i) => [i ? ' · ' : '', b])) : null);
  }
  /* the chain under a line: what drives it */
  function chain(o, refs, seen){
    const items = refs.map(r => MR.expand(o, r, seen || new Set())).filter(Boolean).filter(x => x.ls || x.input || x.gv || x.loop || x.missing || x.fm);
    if (!items.length) return null;
    return h('ul', {class:'mvtree'}, items.map(x => h('li', {}, node(o, x))));
  }
  function node(o, x){
    if (x.missing) return h('span', {}, chip({t:'L' + x.ref.n}), ' ', h('em', {text:t('mvMissing')}));
    if (x.loop) return h('span', {}, chip({t:(x.ref.k === 'ls' ? 'L' : x.ref.k === 'in' ? 'I' : 'CH') + (x.ref.k === 'ls' ? x.ref.n : x.ref.n + 1), ref:x.ref}), ' ', h('em', {text:t('mvLoop')}));
    if (x.ls){
      const tx = lsText(x.ls);
      return h('span', {}, h('b', {}, chip({t:'L' + x.ls.n, ref:{k:'ls', n:x.ls.n}})), ' ', h('span', {class:'mvsym', text:x.ls.sym}), CL(), tx.main, tx.extra.length ? h('small', {}, ' — ', tx.extra.map((e, i) => [i ? ', ' : '', e])) : null,
        x.kids && x.kids.length ? h('ul', {class:'mvtree'}, x.kids.filter(k => k.ls || k.loop || k.missing || k.gv || k.input).map(k => h('li', {}, node(o, k)))) : null);
    }
    if (x.input) return h('span', {}, h('b', {}, chip({t:'I' + (x.ref.n + 1) + (o.ctx.inputs[x.ref.n] ? ' ' + o.ctx.inputs[x.ref.n] : ''), ref:x.ref})), CL(),
      x.input.length ? x.input.map((l, i) => [i ? ' ; ' : '', chip(l.src), ' × ', chip(l.weight), l.sw && l.sw.t !== '—' ? [' ', fill(t('mvWhen', {sw:'{sw}'}), {sw:chip(l.sw)})] : '']) : t('mvInNone'),
      x.kids && x.kids.length ? h('ul', {class:'mvtree'}, x.kids.filter(k => k.ls || k.gv || k.loop).map(k => h('li', {}, node(o, k)))) : null);
    if (x.gv){ const g = x.gv; return h('span', {}, h('b', {}, chip({t:'GV' + g.n + (g.name ? ' ' + g.name : ''), ref:x.ref})), ' : FM0 = ', gvVal(g, g.vals[0])); }
    if (x.fm) return h('span', {}, h('b', {}, chip({t:'FM' + x.fm.n + (x.fm.name ? ' ' + x.fm.name : ''), ref:x.ref})), CL(), chip(x.fm.sw));
    return null;
  }
  const gvVal = (g, v) => v.link != null ? '= FM' + v.link : (g.prec ? (v.v / 10).toFixed(1) : String(v.v)) + (g.unit === 1 ? ' %' : '');

  /* who uses an item (for the "used by" lines) */
  function usedBy(o, k, n){
    const out = [];
    const has = (refs) => refs.some(r => r && r.k === k && r.n === n);
    o.mixes.forEach(x => { if (has(x.refs)) out.push({t:'CH' + (x.ch + 1), ref:{k:'ch', n:x.ch}}); });
    o.inputs.forEach(x => { if (has(x.refs)) out.push({t:'I' + (x.input + 1), ref:{k:'in', n:x.input}}); });
    o.ls.forEach(l => { if (has(l.def.refs)) out.push({t:'L' + l.n, ref:{k:'ls', n:l.n}}); });
    o.sfs.forEach(s => { if (has(s.def.refs)) out.push({t:'SF' + s.n}); });
    o.fms.forEach(f => { if (has(f.refs)) out.push({t:'FM' + f.n, ref:{k:'fm', n:f.n}}); });
    const seen = new Set(); return out.filter(x => !seen.has(x.t) && seen.add(x.t));
  }
  const usedLine = (o, k, n) => { const u = usedBy(o, k, n); return u.length ? h('div', {class:'mvused'}, fill(t('mvUsedBy', {list:'{l}'}), {l:u.map((x, i) => [i ? ', ' : '', chip(x)])})) : null; };

  /* ---------- sections ---------- */
  const card = (key, title, ...kids) => h('div', {class:'mvcard' + (V.focus === key ? ' focus' : ''), 'data-key':key}, title ? h('div', {class:'mvct'}, title) : null, kids);
  const S = {
    wire:(o) => WU.section(o),
    channels(o){
      const E = V.edit && canSections(), F = V.gform && V.gform.kind === 'mix' ? V.gform : null, top = [];
      if (V.edit && !canSections()) top.push(h('p', {class:'mvwarn', text:t('mvSecVer')}));
      if (E){ top.push(h('div', {class:'mvbtns'}, h('button', {class:'btn', id:'mvAddMixTop', 'data-wait':isBusy(), on:{click:() => { const used = new Set(o.channels.map(c => c.ch)); let ch = 0; while (used.has(ch) && ch < 31) ch++; V.gform = {kind:'mix', key:ch, idx:-1, obj:MIX0(ch)}; render(); }}}, t('mvAddMix'))));
        if (F && F.idx < 0 && !o.channels.some(c => c.ch === F.key)) top.push(lineForm(o, 'mix', F.key, -1)); }
      if (!o.channels.length && !top.length) return [h('p', {class:'help', text:t('mvNoMix')})];
      return [h('p', {class:'help', text:t('mvChHelp')}), top, o.channels.map(c => card('ch:' + c.ch, [h('b', {text:'CH' + c.n}), c.name ? ' ' + c.name : '', gState('mix', c.ch) ? [' ', h('span', {class:'mvst mod', text:t('mvStMod')})] : null],
        c.lines.map((x, i) => F && F.key === c.ch && F.idx === i ? lineForm(o, 'mix', c.ch, i) : h('div', {class:'mvmix'}, lineRow(x, o, 'mix'), chain(o, x.refs.filter(r => r.k !== 'ch')), E ? lineActs('mix', c.ch, i, c.lines.length) : null)),
        F && F.key === c.ch && F.idx < 0 ? lineForm(o, 'mix', c.ch, -1) : null,
        h('div', {class:'mvout', text:t('mvOut', {min:c.out.min, max:c.out.max, ofs:c.out.offset, rev:c.out.revert ? t('mvRev') : ''})}), E ? groupActs('mix', c.ch) : null))];
    },
    ls(o){
      const out = [];
      if (V.edit){
        out.push(h('div', {class:'mvbtns'}, h('button', {class:'btn', id:'mvAdd', 'data-wait':isBusy(), on:{click:() => { const used = new Set(o.ls.map(l => l.n)); [...V.edits.keys()].forEach(k => used.add(k)); let n = 1; while (used.has(n) && n < 64) n++; startEdit(n, true); }}}, t('mvAddLs'))));
        if (V.editing != null && V.isNew) out.push(lsForm(o, V.editing, true));
        [...V.edits].filter(([n, x]) => x === null).forEach(([n]) => out.push(card('ls:' + n, [h('b', {text:'L' + n}), ' ', h('span', {class:'mvst del', text:t('mvStDel')})], h('p', {class:'help', text:t('mvDeleted')}),
          h('div', {class:'mvbtns'}, h('button', {class:'btn', 'data-undo':n, on:{click:() => { setEdit(n, origLs(n)); render(); }}}, t('mvUndoBtn'))))));
      }
      if (!o.ls.length && !out.length) return [h('p', {class:'help', text:t('mvLsNone')})];
      const own = V.edit ? ownLs() : new Set();
      out.push(autoNote('lsAdd', 'lsPersist'));
      return out.concat(o.ls.map(l => { if (V.edit && V.editing === l.n && !V.isNew) return lsForm(o, l.n, false); const tx = lsText(l), st = lsState(l.n);
        const tele = !!(l.def.tele);
        const acts = V.edit ? h('div', {class:'mvbtns'}, tele ? h('span', {class:'help', text:t('mvTeleKeep')}) : h('button', {class:'btn', 'data-edit':l.n, 'data-wait':isBusy(), on:{click:() => startEdit(l.n)}}, t('mvEditBtn')),
          !st && autoOf('lsAdd', l.n) ? h('span', {class:'help', text:t('mvAutoLs')}) : h('button', {class:'btn', 'data-del':l.n, 'data-wait':isBusy(), on:{click:() => delLs(l.n)}}, t('mvDelBtn')),
          st ? h('button', {class:'btn', 'data-undo':l.n, 'data-wait':isBusy(), on:{click:() => { setEdit(l.n, origLs(l.n)); render(); }}}, t('mvUndoBtn')) : null) : null;
        const au = !st && autoOf('lsAdd', l.n);
        return card('ls:' + l.n, [h('b', {text:'L' + l.n}), ' ', h('span', {class:'mvsym', text:l.sym}), au ? [' ', h('span', {class:'mvst new', text:t('mvStAuto')})] : st ? [' ', h('span', {class:'mvst ' + st, text:t(st === 'new' ? 'mvStNew' : 'mvStMod')})] : null, own.has(l.n) ? [' ', h('span', {class:'mvst lua', text:'Lua'})] : null],
        h('div', {class:'mvls'}, tx.main), tx.extra.length ? h('div', {class:'mvbits'}, tx.extra.map((e, i) => [i ? ' · ' : '', e])) : null,
        chain(o, l.def.refs.concat(l.and && l.and.ref ? [] : []).filter(r => r.k !== 'ls' || r.n !== l.n), new Set(['ls:' + l.n])), usedLine(o, 'ls', l.n), acts); }));
    },
    inputs(o){
      const E = V.edit && canSections(), F = V.gform && V.gform.kind === 'inp' ? V.gform : null, top = [];
      const byIn = {}; o.inputs.forEach(x => { (byIn[x.input] = byIn[x.input] || []).push(x); });
      if (V.edit && !canSections()) top.push(h('p', {class:'mvwarn', text:t('mvSecVer')}));
      if (E){ top.push(h('div', {class:'mvbtns'}, h('button', {class:'btn', id:'mvAddInTop', 'data-wait':isBusy(), on:{click:() => { let n = 0; while (byIn[n] && n < 31) n++; V.gform = {kind:'inp', key:n, idx:-1, obj:INP0(n), inName:''}; render(); }}}, t('mvAddInNew'))));
        if (F && F.idx < 0 && !byIn[F.key]) top.push(lineForm(o, 'inp', F.key, -1)); }
      if (!o.inputs.length && !top.length) return [h('p', {class:'help', text:t('mvInNone')})];
      return [h('p', {class:'help', text:t('mvInHelp')}), top, Object.keys(byIn).map(Number).sort((a, b) => a - b).map(n => card('in:' + n, [h('b', {text:'I' + (n + 1)}), o.ctx.inputs[n] ? ' ' + o.ctx.inputs[n] : '', gState('inp', n) ? [' ', h('span', {class:'mvst mod', text:t('mvStMod')})] : null],
        byIn[n].map((x, i) => F && F.key === n && F.idx === i ? lineForm(o, 'inp', n, i) : h('div', {class:'mvmix'}, lineRow(x, o, 'in'), chain(o, x.refs.filter(r => r.k !== 'in')), E ? lineActs('inp', n, i, byIn[n].length) : null)),
        F && F.key === n && F.idx < 0 ? lineForm(o, 'inp', n, -1) : null, usedLine(o, 'in', n), E ? groupActs('inp', n) : null))];
    },
    gv(o){
      const E = V.edit && canSections(), F = V.gform && V.gform.kind === 'gv' ? V.gform : null, busy = isBusy();
      const nG = gvCount();
      const rows = o.gvars.filter(g => g.n <= nG && (g.set || usedBy(o, 'gv', g.n - 1).length || g.vals.some(v => v.v || v.link != null) || V.g.gv.has(g.n - 1)));
      const edit = (g) => { const c = cp(curGv(g)); V.gform = {kind:'gv', key:g, obj:{set:c.set || GVSET0(), vals:c.vals}}; render(); };
      const fmShown = (f) => f === 0 || o.fms.some(x => x.n === f);
      return [h('p', {class:'help', text:t('mvGvHelp')}), V.edit && !canSections() ? h('p', {class:'mvwarn', text:t('mvSecVer')}) : null,
        F ? gvForm(o, F.key) : null,
        E ? h('div', {class:'mvbtns'}, h('select', {class:'mvsel', id:'mvGvPick', 'data-wait':busy, on:{change:(e) => { if (e.target.value !== '') edit(+e.target.value); }}}, h('option', {value:'', text:t('mvGvOther')}), [...Array(nG).keys()].map(g => h('option', {value:String(g), text:'GV' + (g + 1) + (o.ctx.gvNames[g] ? ' ' + o.ctx.gvNames[g] : '')})))) : null,
        rows.length ? rows.map(g => card('gv:' + (g.n - 1), [h('b', {text:'GV' + g.n}), g.name ? ' ' + g.name : '', gState('gv', g.n - 1) ? [' ', h('span', {class:'mvst mod', text:t('mvStMod')})] : null],
          h('div', {class:'mvgv'}, g.vals.map((v, f) => fmShown(f) ? h('span', {class:'mvfmv', 'data-gvv':(g.n - 1) + ':' + f}, 'FM' + f + ' ', h('b', {text:gvVal(g, v)})) : null)),
          h('div', {class:'mvbits', text:t('mvGvRange', {min:g.prec ? (g.min / 10).toFixed(1) : g.min, max:g.prec ? (g.max / 10).toFixed(1) : g.max}) + (g.unit === 1 ? ' %' : '') + (g.popup ? ' · ' + t('mvGvPopup') : '')}),
          usedLine(o, 'gv', g.n - 1),
          E ? h('div', {class:'mvbtns'}, h('button', {class:'btn', 'data-gvedit':g.n - 1, 'data-wait':busy, on:{click:() => edit(g.n - 1)}}, t('mvEditBtn')),
            V.g.gv.has(g.n - 1) ? h('button', {class:'btn', 'data-gvundo':g.n - 1, 'data-wait':busy, on:{click:() => { setGroup('gv', g.n - 1, undefined); render(); }}}, t('mvUndoBtn')) : null) : null)) : h('p', {class:'help', text:t('mvNoneShort')})];
    },
    fm(o){
      const E = V.edit && canSections(), F = V.gform && V.gform.kind === 'fm' ? V.gform : null, busy = isBusy();
      const edit = (i) => { V.gform = {kind:'fm', key:i, obj:cp(curFm(i))}; render(); };
      const shown = new Set(o.fms.map(f => f.n));
      const free = [...Array(N_FM).keys()].find(i => i > 0 && !shown.has(i));
      const removed = [...V.g.fm].filter(([i, v]) => v === null && i > 0).map(([i]) => i);
      return [h('p', {class:'help', text:t('mvFmHelp')}), autoNote('trim'), V.edit && !canSections() ? h('p', {class:'mvwarn', text:t('mvSecVer')}) : null,
        F && !shown.has(F.key) ? fmForm(o, F.key) : null,
        E ? h('div', {class:'mvbtns'}, h('button', {class:'btn', id:'mvAddFm', disabled:free === undefined, 'data-wait':busy, on:{click:() => edit(free)}}, t('mvAddFm'))) : null,
        removed.map(i => card('fm:' + i, [h('b', {text:'FM' + i}), ' ', h('span', {class:'mvst del', text:t('mvStDel')})], h('div', {class:'mvbtns'}, h('button', {class:'btn', 'data-fmundo':i, 'data-wait':busy, on:{click:() => { setGroup('fm', i, undefined); render(); }}}, t('mvUndoBtn'))))),
        o.fms.map(f => F && F.key === f.n ? fmForm(o, f.n) : card('fm:' + f.n, [h('b', {text:'FM' + f.n}), f.name ? ' ' + f.name : '', gState('fm', f.n) ? [' ', h('span', {class:'mvst mod', text:t('mvStMod')})] : null],
          h('div', {}, f.n ? chip(f.sw) : t('mvAlways')), (f.fadeIn || f.fadeOut) ? h('div', {class:'mvbits', text:t('mvFmFade', {i:(f.fadeIn / 10) + ' s', o:(f.fadeOut / 10) + ' s'})}) : null,
          h('div', {class:'mvtrims'}, h('span', {class:'mvbits', text:t('mvTrims')}), f.trims.slice(0, trimCount(o)).map(x => h('span', {class:'mvtrim', 'data-trim':x.name},
            h('b', {text:x.name}), ' ', x.kind === 'off' ? t('mvTrimNone') : x.kind === '3pos' ? t('mvTrim3pos') : [(x.kind === 'own' ? t('mvTrimOwn') : t('mvTrimFrom', {n:x.fm})) + (x.add ? t('mvTrimAdd') : ''), x.kind === 'own' || x.add ? ' = ' + x.value : '']))),
          usedLine(o, 'fm', f.n),
          E ? h('div', {class:'mvbtns'}, h('button', {class:'btn', 'data-fmedit':f.n, 'data-wait':busy, on:{click:() => edit(f.n)}}, t('mvEditBtn')),
            f.n ? h('button', {class:'btn', 'data-fmdel':f.n, 'data-wait':busy, on:{click:() => delFm(o, f.n)}}, t('mvDelBtn')) : null,
            V.g.fm.has(f.n) ? h('button', {class:'btn', 'data-fmundo':f.n, 'data-wait':busy, on:{click:() => { setGroup('fm', f.n, undefined); render(); }}}, t('mvUndoBtn')) : null) : null))];
    },
    sf(o){
      const E = V.edit && canSections(), F = V.gform && V.gform.kind === 'sf' ? V.gform : null, busy = isBusy();
      const edit = (i, isNew) => { const c = cp(curSf(i)) || sfNew(o); V.gform = {kind:'sf', key:i, obj:c, isNew}; render(); };
      const taken = new Set(o.sfs.map(x => x.n - 1)); for (const [i, v] of V.g.sf) if (v === null) taken.add(i);
      const free = [...Array(64).keys()].find(i => !taken.has(i));
      const removed = [...V.g.sf].filter(([i, v]) => v === null).map(([i]) => i);
      const show = (s2) => card('sf:' + s2.n, [h('b', {text:'SF' + s2.n}), ' ', MODELUI_SF[s2.func] || s2.func, autoOf('cfScript', s2.n - 1) || autoOf('cfTouch', s2.n - 1) ? [' ', h('span', {class:'mvst new', text:t('mvStAuto')})] : gState('sf', s2.n - 1) ? [' ', h('span', {class:'mvst mod', text:t(V.g.sf.has(s2.n - 1) && !grp.sf(V.base || {}, s2.n - 1) ? 'mvStNew' : 'mvStMod')})] : null],
        h('div', {}, fill(t('mvWhen', {sw:'{sw}'}), {sw:chip(s2.sw)}), s2.def.params.length ? [' → ', s2.def.params.map((p, i) => [i ? ', ' : '', chip(p.key === 'gvMode' ? {t:t('mvSfGvM_' + p.t)} : p)])] : null),
        h('div', {class:'mvbits'}, [!s2.def.active ? t('mvSfOff') : null, s2.def.repeat ? t('mvRepeat', {v:repeatText(s2.func, s2.def.repeat)}) : null].filter(Boolean).join(' · ')),
        chain(o, s2.def.refs.filter(r => r.k === 'ls' || r.k === 'gv')),
        sfOwned(s2) ? h('p', {class:'help', 'data-sfown':s2.n, text:t('mvSfOwn')}) : null,
        E && !sfOwned(s2) ? h('div', {class:'mvbtns'}, h('button', {class:'btn', 'data-sfedit':s2.n - 1, 'data-wait':busy, on:{click:() => edit(s2.n - 1, false)}}, t('mvEditBtn')),
          h('button', {class:'btn', 'data-sfdel':s2.n - 1, 'data-wait':busy, on:{click:() => { setGroup('sf', s2.n - 1, null); render(); }}}, t('mvDelBtn')),
          V.g.sf.has(s2.n - 1) ? h('button', {class:'btn', 'data-sfundo':s2.n - 1, 'data-wait':busy, on:{click:() => { setGroup('sf', s2.n - 1, undefined); render(); }}}, t('mvUndoBtn')) : null) : null);
      return [h('p', {class:'help', text:t('mvSfHelp')}), autoNote('cfScript', 'cfTouch'), V.edit && !canSections() ? h('p', {class:'mvwarn', text:t('mvSecVer')}) : null,
        E ? h('div', {class:'mvbtns'}, h('button', {class:'btn', id:'mvAddSf', disabled:free === undefined, 'data-wait':busy, on:{click:() => edit(free, true)}}, t('mvAddSf'))) : null,
        F && F.isNew ? sfForm(o, F.key) : null,
        removed.map(i => card('sf:' + (i + 1), [h('b', {text:'SF' + (i + 1)}), ' ', h('span', {class:'mvst del', text:t('mvStDel')})], h('div', {class:'mvbtns'}, h('button', {class:'btn', 'data-sfundo':i, 'data-wait':busy, on:{click:() => { setGroup('sf', i, undefined); render(); }}}, t('mvUndoBtn'))))),
        o.sfs.length || removed.length || (F && F.isNew) ? o.sfs.map(s2 => F && !F.isNew && F.key === s2.n - 1 ? sfForm(o, F.key) : show(s2)) : h('p', {class:'help', text:t('mvSfNone')})];
    },
    sw(o){
      if (!o.switches.length) return [h('p', {class:'help', text:t('mvSwNoRadio')}), potsAndTrims(o)];
      /* Edit: the start-up check of each switch (model) and its name (radio.yml, 3 letters), changed in place */
      const E = V.edit && canSections(), Er = E && radioEditable(), busy = isBusy(), ww = V.g.sww.has(0) ? V.g.sww.get(0) : grp.sww(V.base || {});
      const warnSel = (s) => h('div', {class:'mvfline'}, h('span', {class:'mvflab', text:t('mvSwwL')}), h('select', {class:'mvsel', 'data-sww':s.name, 'data-wait':busy, on:{change:(e) => { const v = Object.assign({}, ww); if (e.target.value === 'none') delete v[s.name]; else v[s.name] = e.target.value; const w = {}; for (const k of Object.keys(v).sort()) w[k] = v[k]; setGroup('sww', 0, w); render(); }}},
        ED.SWARN.filter(p => p !== 'mid' || s.type === '3POS').map(p => h('option', {value:p, text:swwTxt(p), selected:p === (ww[s.name] || 'none')}))));
      return [h('p', {class:'help', text:t('mvSwHelp')}), autoNote('sw'), o.radio ? null : h('p', {class:'help', text:t('mvSwNoRadio')}), E ? h('p', {class:'help', text:t('mvSwEdit')}) : null, o.switches.map(s => card('sw:' + s.name, [h('b', {text:s.name}), s.label ? ' ' + s.label : ''],
        h('div', {}, pick(t('mvSwTypes'), s.type)), E && /^S[A-Z]$/.test(s.name) && (s.type === '2POS' || s.type === '3POS') ? warnSel(s) : s.warn && s.warn !== 'none' ? h('div', {class:'mvbits', text:t('mvSwStart', {p:pick(t('mvSwPos'), s.warn)})}) : null,
        Er && /^S[A-Z]$/.test(s.name) ? nameLine(s.name) : null, usedSw(o, s.name))), potsAndTrims(o)];
    },
    scr(o){
      const E = V.edit && canSections(), sd = (o.model && o.model.screenData) || {}, busy = isBusy();
      const LN = SCR_LN();
      const OPTS = SCR_OPTS, pots = potPair();
      const keys = Object.keys(sd).map(Number).sort((a, b) => a - b);
      if (!keys.length) return [h('p', {class:'help', text:t('mvNoneShort')})];
      return [h('p', {class:'help', text:t('mvScrHelp')}), autoNote('screen'), V.edit && !canSections() ? h('p', {class:'mvwarn', text:t('mvSecVer')}) : null,
        keys.map(i => {
          const cur = grp.scr(fullB(), i), now = V.g.scr.has(i) ? V.g.scr.get(i) : cur, x = sd[i] || {};
          const zones = Object.values((x.layoutData && x.layoutData.zones) || {}).map(z => z && z.widgetName).filter(Boolean);
          const isSw = zones[0] === 'SwPage' && (((x.layoutData || {}).zones || {})[0] || {}).widgetName === 'SwPage';
          const am = now.layout === 'Layout1x1AM', BS = isSw ? bSet() : null, touch = !!BS && String(BS.U.gval(BS.cfg, 'TOUCH') || '').toUpperCase() === 'ON';   /* the screen of the widget is set by EdgeTX Switcher at each Save */
          const fit = am || (now.layout === 'Layout1x1' && now.opts[0] === '1' && now.opts[1] === '0' && now.opts[2] === '0' && now.opts[3] === '0');
          const set = (v) => { setGroup('scr', i, v); render(); };
          /* the touch mode belongs to the file of the buttons: set there, the screen follows; left, the screen goes back under the top bar */
          const toTouch = (on) => { if (V.g.scr.has(i)) setGroup('scr', i, undefined); env.touch(on); syncO(); if (!on && grp.scr(fullB(), i).layout === 'Layout1x1AM') setGroup('scr', i, {layout:'Layout1x1', opts:['1', '0', '0', '0', '0']}); render(); };
          const box = (k) => h('label', {class:'mvinv'}, h('input', {type:'checkbox', 'data-scro':i + ':' + k, checked:now.opts[k] === '1', disabled:!E || am || (!!BS && k < 4), 'data-wait':E && busy,
            on:{change:(e) => { const v = {layout:now.layout, opts:now.opts.slice()}; v.opts[k] = e.target.checked ? '1' : '0'; set(v); }}}), t(OPTS[k], {pots}));
          return card('scr:' + i, [h('b', {text:t('mvGScr', {n:i + 1})}), ' · ', LN[now.layout] || now.layout, gState('scr', i) ? [' ', h('span', {class:'mvst mod', text:t('mvStMod')})] : null],
            h('div', {}, zones.length ? zones.join(', ') : t('mvScrEmpty')),
            am ? h('div', {class:'mvbits', text:t('mvScrAppNote')}) : h('div', {class:'mvscro'}, [0, 1, 2, 3, 4].map(box)),
            isSw ? h('p', {class:fit ? 'mvok' : 'mvwarn', 'data-scrfit':i, text:fit ? t('mvScrFitOk') + (BS ? ' ' + t('mvScrOwn') : '') : t('mvScrFitBad', {pots})}) : null,
            isSw && E ? h('div', {class:'mvbtns'},
              !fit ? h('button', {class:'btn pri', 'data-scrfix':i, 'data-wait':busy, on:{click:() => set({layout:'Layout1x1', opts:['1', '0', '0', '0', now.opts[4]]})}}, t('mvScrFix')) : null,
              BS ? h('button', {class:'btn', 'data-scrtouch':i, 'data-wait':busy, on:{click:() => toTouch(!touch)}}, t(touch ? 'mvScrTouchOff' : 'mvScrTouchOn')) : null,
              BS && (touch || !am) ? null : h('button', {class:'btn', 'data-scrapp':i, 'data-wait':busy, on:{click:() => set(am ? {layout:'Layout1x1', opts:['1', '0', '0', '0', '0']} : {layout:'Layout1x1AM', opts:now.opts})}}, am ? t('mvScrTo1x1') : t('mvScrToApp'))) : null,
            E && V.g.scr.has(i) ? h('div', {class:'mvbtns'}, h('button', {class:'btn', 'data-scrundo':i, 'data-wait':busy, on:{click:() => set(undefined)}}, t('mvUndoBtn'))) : null);
        })];
    },
    out(o){
      const E = V.edit && canSections(), F = V.gform && V.gform.kind === 'out' ? V.gform : null;
      const used = new Set(o.channels.map(c => c.ch));
      const rows = o.outputs.filter(x => x.set || used.has(x.n - 1) || V.g.out.has(x.n - 1));
      const edit = (ch) => { V.gform = {kind:'out', key:ch, obj:cp(curOut(ch)) || OUT0()}; render(); };
      const busy = isBusy();
      return [h('p', {class:'help', text:t('mvOutHelp')}), V.edit && !canSections() ? h('p', {class:'mvwarn', text:t('mvSecVer')}) : null,
        F ? outForm(o, F.key) : null,
        E ? h('div', {class:'mvbtns'}, h('select', {class:'mvsel', id:'mvOutPick', 'data-wait':busy, on:{change:(e) => { if (e.target.value !== '') edit(+e.target.value); }}}, h('option', {value:'', text:t('mvOutOther')}), [...Array(32).keys()].map(c => h('option', {value:String(c), text:'CH' + (c + 1) + (o.ctx.chNames[c] ? ' ' + o.ctx.chNames[c] : '')})))) : null,
        h('div', {class:'mvtable'}, h('table', {}, h('thead', {}, h('tr', {}, ['', 'min', 'max', 'subtrim', 'PPM', 'inv.', ''].map(x => h('th', {text:x})))),
        h('tbody', {}, rows.map(x => h('tr', {'data-key':'out:' + x.n}, h('td', {}, h('b', {text:'CH' + x.n}), x.name ? ' ' + x.name : '', gState('out', x.n - 1) ? [' ', h('span', {class:'mvst mod', text:t('mvStMod')})] : null), h('td', {text:x.min}), h('td', {text:x.max}), h('td', {text:x.offset}), h('td', {text:String(x.ppmCenter)}), h('td', {text:x.revert ? '✓' : ''}),
          E ? h('td', {}, h('button', {class:'btn', 'data-oedit':x.n - 1, 'data-wait':busy, on:{click:() => edit(x.n - 1)}}, t('mvEditBtn')), V.g.out.has(x.n - 1) ? h('button', {class:'btn', 'data-oundo':x.n - 1, 'data-wait':busy, on:{click:() => { setGroup('out', x.n - 1, undefined); render(); }}}, t('mvUndoBtn')) : null) : h('td', {class:'mvbits', text:x.set ? '' : t('mvDefault')}))))))];
    },
    more(o){
      const curvesCard = (o) => {
        const E = V.edit && canSections(), F = V.gform && V.gform.kind === 'cur' ? V.gform : null, busy = isBusy();
        const list = ED.curvesFrom(V.base || {}).map((c, i) => V.g.cur.has(i + 1) ? V.g.cur.get(i + 1) : c), shown = list.filter(c => c.used || V.g.cur.has(c.n));
        const edit = (n) => { V.gform = {kind:'cur', key:n, obj:cp(curCur(n))}; render(); };
        return card('cv', h('b', {text:t('mvCurves')}), V.edit && !canSections() ? h('p', {class:'mvwarn', text:t('mvSecVer')}) : null, F ? curveForm(o, F.key) : null,
          shown.length ? shown.map(c => h('div', {class:'mvcvrow', 'data-key':'cv:' + c.n}, curveSvg(c, 64), h('span', {}, h('b', {text:'CV' + c.n}), (c.name ? ' ' + c.name : '') + ' · ' + t(c.type ? 'mvCvFree' : 'mvCvStd') + ' · ' + c.count + ' pts' + (c.smooth ? ' · ' + t('mvFCvSmooth') : '')),
            gState('cur', c.n) ? h('span', {class:'mvst mod', text:t('mvStMod')}) : null,
            E ? h('button', {class:'btn', 'data-cedit':c.n, 'data-wait':busy, on:{click:() => edit(c.n)}}, t('mvEditBtn')) : null,
            E && V.g.cur.has(c.n) ? h('button', {class:'btn', 'data-cundo':c.n, 'data-wait':busy, on:{click:() => { setGroup('cur', c.n, undefined); render(); }}}, t('mvUndoBtn')) : null)) : h('div', {class:'mvbits', text:t('mvNoneShort')}),
          E ? h('div', {class:'mvbtns'}, h('button', {class:'btn', id:'mvAddCv', disabled:list.every(c => c.used || V.g.cur.has(c.n)), 'data-wait':busy, on:{click:() => { const c = list.find(x => !x.used && !V.g.cur.has(x.n)); if (c){ edit(c.n); V.gform.obj.y = [-100, -50, 0, 50, 100]; render(); } }}}, t('mvAddCv'))) : null);
      };
      const E = V.edit && canSections(), busy = isBusy(), base = V.base || {};
      const st = (kind, key) => gState(kind, key) ? [' ', h('span', {class:'mvst ' + (V.g[kind].get(key) === null ? 'del' : 'mod'), text:t(V.g[kind].get(key) === null ? 'mvStDel' : 'mvStMod')})] : null;
      const undo = (kind, key, id) => E && V.g[kind].has(key) ? h('button', {class:'btn', 'data-undo2':id, 'data-wait':busy, on:{click:() => { setGroup(kind, key, undefined); render(); }}}, t('mvUndoBtn')) : null;
      const editBtn = (kind, key, id, obj) => E ? h('button', {class:'btn', 'data-sedit':id, 'data-wait':busy, on:{click:() => { V.gform = {kind, key, obj:cp(obj)}; render(); }}}, t('mvEditBtn')) : null;
      const cur = (kind, key) => V.g[kind].has(key) ? V.g[kind].get(key) : grp[kind](base, key);
      const isF = (kind, key) => V.gform && V.gform.kind === kind && V.gform.key === key;
      /* timers */
      const timers = card('tmr', h('b', {text:t('mvTimers')}), V.edit && !canSections() ? h('p', {class:'mvwarn', text:t('mvSecVer')}) : null, h('p', {class:'help', text:t('mvTmrHelp')}),
        [0, 1, 2].map(i => { const v = cur('tmr', i);
          if (isF('tmr', i)) return specForm(o, 'tmr', i, t('mvGTmr', {n:i + 1}), ED.SET_TIMER);
          return h('div', {class:'mvsrow', 'data-key':'tmr:' + i}, h('b', {text:t('mvGTmr', {n:i + 1})}), st('tmr', i), ' ', v && v.mode !== 'OFF' ? specLine('tmr', ED.SET_TIMER, v, ['name', 'mode', 'swtch', 'start']) : h('span', {class:'mvbits', text:t('mvTmrOff')}),
            h('span', {class:'mvbtns'}, editBtn('tmr', i, 'tmr' + i, v || Object.assign({}, ED.TIMER0, {mode:'ON'})), E && v ? h('button', {class:'btn', 'data-sdel':'tmr' + i, 'data-wait':busy, on:{click:() => { setGroup('tmr', i, null); render(); }}}, t('mvDelBtn')) : null, undo('tmr', i, 'tmr' + i)));
        }));
      /* model settings, trainer, RF alarms */
      const setCard = (i) => { const v = cur('set', i);
        if (isF('set', i)) return specForm(o, 'set', i, t('mvGSet' + i), SET_OF[i]);
        return card('set:' + i, [h('b', {text:t('mvGSet' + i)}), st('set', i)], h('div', {class:'mvbits'}, specLine('set' + i, SET_OF[i], v)), h('div', {class:'mvbtns'}, editBtn('set', i, 'set' + i, v), undo('set', i, 'set' + i)));
      };
      /* modules */
      const modKeys = Object.keys(base.moduleData || {}).map(Number).sort((x, y) => x - y);
      const mods = card('mod', h('b', {text:t('mvModules')}), h('p', {class:'help', text:t('mvModHelp')}), modKeys.length ? modKeys.map(i => { const v = cur('mod', i);
        if (isF('mod', i)) return specForm(o, 'mod', i, t(i ? 'mvGModExt' : 'mvGModInt'), modSpecs(v));
        return h('div', {class:'mvsrow', 'data-key':'mod:' + i}, h('b', {text:t(i ? 'mvGModExt' : 'mvGModInt')}), st('mod', i), ' ', h('span', {text:modName(v.type)}), ' · ', specLine('mod', modSpecs(v), v), ED.failsafeUsed(v) ? null : ' · ' + t('mvK_mod_failsafeMode') + CL() + t('mvFsRx'),
          v.crsf ? [' · ', specLine('crsf', ED.SET_CRSF, v.crsf, v.crsf.crsfArmingMode === '1' ? null : ['crsfArmingMode'])] : null,
          h('span', {class:'mvbtns'}, editBtn('mod', i, 'mod' + i, v), undo('mod', i, 'mod' + i)));
      }) : h('div', {class:'mvbits', text:t('mvNoneShort')}));
      /* telemetry sensors */
      const senKeys = Object.keys(base.telemetrySensors || {}).map(Number).sort((x, y) => x - y);
      const sens = card('sen', h('b', {text:t('mvSensors')}), h('p', {class:'help', text:t('mvSenHelp')}), autoNote('senFM'), senKeys.length ? senKeys.map(i => { const v = cur('sen', i);
        if (isF('sen', i)) return specForm(o, 'sen', i, t('mvGSen', {n:i + 1}), ED.SET_SENSOR);
        return h('div', {class:'mvsrow', 'data-key':'tele:' + i}, h('b', {text:'T' + (i + 1)}), ' ', v ? h('span', {}, v.label || '—', ' ', h('small', {class:'mvbits', text:specLine('sen', ED.SET_SENSOR.filter(x => x.k !== 'label'), v)})) : null, st('sen', i),
          h('span', {class:'mvbtns'}, v ? editBtn('sen', i, 'sen' + i, v) : null, E && v ? h('button', {class:'btn', 'data-sdel':'sen' + i, 'data-wait':busy, on:{click:() => { setGroup('sen', i, null); render(); }}}, t('mvDelBtn')) : null, undo('sen', i, 'sen' + i)));
      }) : h('div', {class:'mvbits', text:t('mvNoneShort')}));
      const hd = cur('hdr', 0), hdr = card('hdr', [h('b', {text:t('mvGHdr')}), st('hdr', 0)], h('div', {class:'mvth1'}, hd.bitmap ? pictureCanvas(hd.bitmap) : null, h('div', {}, h('b', {id:'mvPicNow', text:hd.bitmap || t('mvPicNone')}), h('p', {class:'help', text:t('mvPicHelp')}))),
        h('div', {class:'mvbtns'}, E ? h('button', {class:'btn', id:'mvPicPick', 'data-wait':busy, on:{click:() => pickPicture()}}, t('mvPicPick')) : null, E ? h('button', {class:'btn', id:'mvPicNew', 'data-wait':busy, on:{click:() => newPicture()}}, t('mvPicNew')) : null, undo('hdr', 0, 'hdr')));
      return [h('p', {class:'help', text:t('mvMoreHelp')}), hdr, timers, setCard(0), setCard(1), setCard(2), mods, sens, curvesCard(o)];
    },
    radio(o){
      if (!V.radioOrig) return [h('p', {class:'help', id:'mvRadNone', text:t('mvRadNone')})];
      let R0 = null; try { R0 = Y.read(V.radioOrig, {kind:'radio'}); } catch (e) {}
      const E = V.edit && R0 && R0.known && /^2\.12\./.test(R0.version || '') && !Y.serious(R0.issues).length, busy = isBusy();
      const ro = radioObj(V.radioText) || {};
      const isF = (key) => V.gform && V.gform.kind === 'rad' && V.gform.key === key;
      const st = (key) => V.rg.has(key) ? [' ', h('span', {class:'mvst mod', text:t('mvStMod')})] : null;
      const btns = (key) => h('div', {class:'mvbtns'}, E ? h('button', {class:'btn', 'data-redit':key, 'data-wait':busy, on:{click:() => { V.gform = {kind:'rad', key, obj:cp(grpR(radioObj(V.radioText), key))}; render(); }}}, t('mvEditBtn')) : null,
        E && V.rg.has(key) ? h('button', {class:'btn', 'data-rundo':key, 'data-wait':busy, on:{click:() => { setRadioGroup(key, undefined); render(); }}}, t('mvUndoBtn')) : null);
      const info = card('radinfo', h('b', {text:t('mvRadInfo')}), h('div', {class:'mvbits', id:'mvRadInfo'}, [t('mvRadBoard', {b:ro.board || '?'}), 'EdgeTX ' + (ro.semver || '?'), t('mvRadStick', {n:(+ro.stickMode || 0) + 1}), ro.selectedTheme ? t('mvRadTheme', {v:ro.selectedTheme}) : null, ro.currModelFilename ? t('mvRadCur', {v:ro.currModelFilename}) : null].filter(Boolean).join(' · ')),
        h('p', {class:'help', text:t('mvRadInfoHelp')}));
      const gen = isF(0) ? specForm(o, 'rad', 0, t('mvGRad0'), ED.SET_RADIO) : card('rad:0', [h('b', {text:t('mvGRad0')}), st(0)],
        RAD_GROUPS.map(([gk, keys]) => h('div', {class:'mvbits', 'data-rgrp':gk}, h('b', {text:t('mvRG_' + gk) + CL()}), specLine('rad', ED.SET_RADIO.filter(x => keys.includes(x.k)), grpR(ro, 0)))), btns(0));
      const tr = isF(1) ? trainerForm() : card('rad:1', [h('b', {text:t('mvGRad1')}), st(1)], h('p', {class:'help', text:t('mvRTrHelp')}),
        grpR(ro, 1).map((x, c) => h('div', {class:'mvbits', 'data-rtr':c}, h('b', {text:STICKS[c] + CL()}), t('mvRTrRow', {ch:+x.srcChn + 1, mode:t('mvV_rtr_mode_' + x.mode), w:x.studWeight}))), btns(1));
      const th = isF(2) ? themeForm(o) : card('rad:2', [h('b', {text:t('mvGRad2')}), st(2)], h('div', {class:'mvth1'}, themeCanvas(grpR(ro, 2).name), h('div', {}, h('b', {id:'mvThNow', text:grpR(ro, 2).name || t('mvThNone')}), h('p', {class:'help', text:t('mvThHelp')}))), btns(2));
      return [h('p', {class:'help', text:t('mvRadHelp')}), V.edit && !E ? h('p', {class:'mvwarn', text:t('mvRadVer')}) : null, info, th, gen, tr];
    },
    all(o){
      const box = h('div', {class:'mvraw'});
      const inp = h('input', {class:'mvfilter', type:'search', placeholder:t('mvFilter'), value:V.filter, on:{input:() => { V.filter = inp.value; paintRaw(o, box); }}});
      paintRaw(o, box);
      return [h('p', {class:'help', text:t('mvAllHelp')}), inp, box];
    },
    test(o){ return testSection(o); },
    link(o){ return linkSection(o); },
    ground(o){ return groundSection(o); },
    check(o){
      const r = o.read, lst = [];
      lst.push(h('p', {class:r.known && !Y.serious(r.issues).length ? 'mvok' : 'mvwarn', text:statusLine(o)}));
      if (r.roundTrip != null) lst.push(h('p', {class:r.roundTrip ? 'mvok' : 'mvwarn', text:t(r.roundTrip ? 'mvRT' : 'mvRTko')}));
      if (o.radioRead){ const ok = Y.declaredChecksum(V.radioText) === null || Y.declaredChecksum(V.radioText) === Y.checksum(V.radioText); lst.push(h('p', {class:ok ? 'mvok' : 'mvwarn', text:t('mvRadioSum', {ok:t(ok ? 'mvSumOk' : 'mvSumBad')})})); }
      r.issues.slice(0, 50).forEach(x => lst.push(h('p', {class:['quote', 'key'].includes(x.id) ? 'help' : 'mvwarn', text:t('mvIssue', {path:x.path, what:t('mvIss_' + (['key', 'int', 'range', 'enum', 'quote', 'index', 'kids'].includes(x.id) ? x.id : 'other')) + (x.v != null ? ' (' + x.v + ')' : '')})})));
      const w = o.warnings.map(x => x.id === 'lsMissing' ? t('mvW_lsMissing', {n:x.n, where:x.where.k === 'mix' ? 'CH' + x.where.ch : x.where.k === 'ls' ? 'L' + x.where.n : x.where.k === 'sf' ? 'SF' + x.where.n : 'I' + x.where.n})
        : t('mvW_lsLater', {n:x.n, to:x.to.map(n => 'L' + n).join(', ')}));
      lst.push(h('div', {class:'mvct'}, h('b', {text:t('mvRemarks')})));
      if (w.length) w.forEach(s => lst.push(h('p', {class:'mvnote', text:s}))); else lst.push(h('p', {class:'help', text:t('mvNoWarn')}));
      lst.push(h('p', {class:'help', text:t('mvCompare')}));
      return [h('p', {class:'help', text:t('mvCheckHelp')}), card(null, null, lst)];
    }
  };

  /* ---------- buttons and channels (links.js) ---------- */
  const LK = LINKS;
  /* the buttons file that goes with this model, and the model as it will be written (completed by EdgeTX Switcher) */
  const btnSet = () => V.o && env.buttons ? env.buttons(V.o.name, V.text) : null;
  let lkCache = null;
  function lkBase(){
    const b = btnSet(); if (!b) return null;
    if (lkCache && lkCache.text === V.text && lkCache.radio === V.radioText && lkCache.btn === b.text) return lkCache;
    let obj = {}; try { obj = Y.obj(Y.parse(b.model).root) || {}; } catch (e) {}
    const units = LK.withModel(LK.units(b.cfg, b.U, b.plain), obj), deps = LK.deps(obj, radioObj(V.radioText)), lines = {};
    for (const x of listOf(obj, 'mixData')) (lines[+x.destCh] = lines[+x.destCh] || []).push(x);
    lkCache = {text:V.text, radio:V.radioText, btn:b.text, model:b.model, cfg:b.cfg, U:b.U, plain:b.plain, obj, units, deps, lines, chans:LK.channels(obj), eff:null, busy:false, idle:LK.idle(b.cfg, b.U)};
    for (const u of units){ u.users = LK.usersOf(u, deps); u.link = null; for (const c of u.users.ch){ const v = LK.simple(u, lines[c] || []); if (v){ u.link = {ch:c, values:v.values, none:v.none}; break; } } }
    return lkCache;
  }
  /* the effects are computed in short slices, so that the page never freezes, even on a slow phone */
  function lkMeasure(then){
    const K = lkBase(); if (!K) return; if (K.eff){ then && then(K); return; }
    (K.wait = K.wait || []).push(then); if (K.busy) return; K.busy = true;
    const eff = {units:new Map(), sw:[], sticks:[], pots:[], arm:null}; let B, jobs;
    try { B = LK.bench(MODELSIM, K.model, V.radioText); } catch (e) { K.eff = eff; K.busy = false; K.wait.forEach(f => f && f(K)); return; }
    const arm = armChannel(K);
    jobs = K.units.map(u => function* (){ eff.units.set(u.id, yield* LK.effectG(B, u)); });
    LK.STICKS.forEach(n => jobs.push(function* (){ B.reset(); const r = [-1024, 1024].map(v => { B.sim.setStick(n, v); B.sim.step(Math.max(4, B.slow)); return B.outs(); }); B.sim.setStick(n, 0); eff.sticks.push({name:n, ch:[...Array(32).keys()].filter(c => r[0][c] !== r[1][c]).map(c => ({ch:c, at:[r[0][c], r[1][c]]}))}); }));
    B.sim.model.pots.forEach((n, i) => jobs.push(function* (){ B.reset(); const r = [-1024, 0, 1024].map(v => { B.sim.setAnalog(4 + i, v); B.sim.step(Math.max(4, B.slow)); return B.outs(); }); B.sim.setAnalog(4 + i, 0); const l = [...Array(32).keys()].filter(c => r.some(x => x[c] !== r[0][c])); if (l.length) eff.pots.push({name:n, ch:l.map(c => ({ch:c, at:r.map(x => x[c])}))}); }));
    B.sim.model.swNames.forEach((n, i) => { if (B.sim.model.swType[i] !== 'NONE' && !/^SW\d/.test(n)) jobs.push(function* (){ const e = yield* LK.switchEffectG(B, i); if (e.ch.length) eff.sw.push(e); }); });
    if (arm) jobs.push(function* (){ eff.arm = Object.assign({ch:arm.ch}, (yield* LK.armingG(B, K.deps, arm.ch, arm.on)) || {unknown:true}); });
    let cur = null;
    const run = () => { const t0 = performance.now(); while ((cur || jobs.length) && performance.now() - t0 < 12){ try { if (!cur) cur = jobs.shift()(); if (cur.next().done) cur = null; } catch (e) { cur = null; } }
      if (cur || jobs.length) return void setTimeout(run, 0); K.eff = eff; K.busy = false; const w = K.wait; K.wait = []; w.forEach(f => f && f(K)); };
    run();
  }
  /* the arming channel: LOCK_ARMED of the buttons file; else CH5 (AUX1) when the module is ELRS / Crossfire or when the
     model calls it so. A plane whose CH5 moves the flaps has none. */
  function armChannel(K){
    const m = /^CH(\d+)\s*([<>])\s*(-?\d+)/i.exec(String(K.U.gval(K.cfg, 'LOCK_ARMED') || '')), ch = m ? +m[1] - 1 : 4, gt = m ? m[2] === '>' : true, thr = m ? +m[3] : 50;
    if (!K.lines[ch]) return null;
    if (!m && !K.chans.elrs && !/arm/i.test([((K.obj.limitData || {})[4] || {}).name].concat(K.lines[4].map(x => x.name)).join(' '))) return null;
    return {ch, on:(v) => gt ? v / 10.24 > thr : v / 10.24 < thr};
  }
  const chName = (o, c) => o.ctx.chNames[c] || ((o.channels.find(x => x.ch === c) || {lines:[]}).lines.map(l => l.name).find(Boolean)) || '';
  /* the name of the output, else the one name all its mix lines bear */
  const chTag = (o, c) => { const l = o.ctx.chNames[c] ? [o.ctx.chNames[c]] : [...new Set((o.channels.find(x => x.ch === c) || {lines:[]}).lines.map(x => x.name || ''))]; return 'CH' + (c + 1) + (l.length === 1 && l[0] ? ' ' + l[0] : ''); }, CL = () => t('colon');
  const ppmOf = (o, c) => (o.outputs[c] && o.outputs[c].ppmCenter) || 1500;
  /* a level at the three positions of the sticks: one value, or from … to … */
  const lvl = (o, c, a) => { const u = a.map(v => LK.us(v, ppmOf(o, c))); return u.every(x => x === u[0]) ? String(u[0]) : u[0] + ' → ' + u[2]; };
  const unitName = (u) => u.states.map(s => s.label).join(' · ');
  const unitKeys = (u) => 'SW' + u.sws.join(', SW');
  const pageName = (K, p) => p < 0 ? 'Footer' : t('lkPage', {n:p + 1}) + (K.plain((K.cfg.pages[p].kv.NAME || {}).v) ? ' · ' + K.plain((K.cfg.pages[p].kv.NAME || {}).v) : '');
  const moreName = (x) => x.k === 'tmr' ? t('mvGTmr', {n:x.n}) : x.k === 'arm' ? t('lkArmTrig') : t('lkGf', {n:x.n, f:MODELUI_SF[x.func] || x.func});
  const sfName = (f) => 'SF' + f.n + ' ' + (MODELUI_SF[f.func] || f.func);
  /* the lines that tell what a unit does: per channel, each state with its level */
  function effLines(o, K, u){
    const e = K.eff ? K.eff.units.get(u.id) || [] : null, out = [];
    if (e) for (const x of e){
      const st = u.states.map((s, i) => ({l:u.states.length === 1 ? t('lkOn') : s.label, v:lvl(o, x.ch, x.at[i])})); if (x.none && (u.states.length === 1 || u.role === 'EXCLUSIVE')) st.unshift({l:t('lkOff'), v:lvl(o, x.ch, x.none)});
      const dep = x.at.concat(x.none ? [x.none] : []).some(a => a.some(v => v !== a[0]));
      out.push({ch:x.ch, st, dep});
    }
    return out;
  }
  const levelLine = (o, x) => h('div', {class:'lkl', 'data-lch':x.ch}, h('b', {text:chTag(o, x.ch)}), h('span', {class:'lkst'}, x.st.map(s => h('span', {class:'lks'}, h('small', {text:s.l}), ' ', h('b', {text:s.v}))), h('small', {class:'mvbits', text:'µs' + (x.dep ? ' · ' + t('lkStick') : '')})));
  function unitCard(o, K, u){
    const L = effLines(o, K, u), used = u.users, seen = new Set(L.map(x => x.ch)), rest = used.ch.filter(c => !seen.has(c)), kind = LK.kindOf(u), none = LK.unused(used);
    return h('div', {class:'mvcard lkcard' + (none ? ' lknone' : ''), 'data-unit':u.id}, h('div', {class:'mvct'}, h('b', {text:unitName(u)}), ' ', h('small', {class:'mvbits', text:unitKeys(u) + (u.also.length ? ' · ' + t('lkAlso', {list:u.also.map(a => pageName(K, a.page)).join(', ')}) : '')})),
      K.eff ? L.map(x => levelLine(o, x)) : used.ch.length ? h('div', {class:'mvbits', text:t('lkBusy')}) : null,
      K.eff && rest.length ? h('div', {class:'mvbits', text:t('lkCond', {list:rest.map(c => chTag(o, c)).join(', ')})}) : null,
      used.sf.length || used.more.length ? h('div', {class:'mvbits', text:t('lkSf', {list:used.sf.map(sfName).concat(used.more.map(moreName)).join(', ')})}) : null, used.fm.length ? h('div', {class:'mvbits', text:t('lkFm', {list:used.fm.map(f => 'FM' + f.n).join(', ')})}) : null,
      none ? h('p', {class:'mvwarn', text:t('lkNone')}) : null,
      h('div', {class:'mvbtns'}, !V.edit ? null : u.link ? h('button', {class:'btn small', 'data-lkedit':u.id, on:{click:() => linkDialog(u.id)}}, t('lkEdit')) : kind && !used.ch.length ? h('button', {class:'btn small' + (none ? ' pri' : ''), 'data-lkedit':u.id, on:{click:() => linkDialog(u.id)}}, t('lkDo')) : null,
        !u.link && used.ch.length ? h('button', {class:'btn small ghost', on:{click:() => go({k:'ch', n:used.ch[0]})}}, t('lkSee')) : null, !kind && none ? h('span', {class:'mvbits', text:t('lkMulti')}) : null));
  }
  function linkSection(o){
    const K = lkBase();
    if (!K) return [h('p', {class:'mvempty', id:'lkNoFile', text:t('lkNoFile')})];
    if (!K.eff) lkMeasure(() => { if (V.on && V.sec === 'link' && lkBase() === K) render(); });
    const todo = K.units.filter(u => LK.unused(u.users) && LK.kindOf(u)), out = [h('p', {class:'help', text:t('lkHelp')})];
    if (!K.units.length) return out.concat(h('p', {class:'mvempty', text:t('lkEmpty')}));
    if (todo.length) out.push(h('div', {class:'mvpc lkauto'}, h('b', {text:t('lkTodo', {n:todo.length})}), V.edit ? h('div', {class:'mvbtns'}, h('button', {class:'btn pri', id:'lkAuto', on:{click:() => autoLink()}}, t('lkAuto'))) : h('span', {class:'mvbits', text:t('lkRead')})));
    let last = null;
    for (const u of K.units){ if (u.page !== last){ last = u.page; out.push(h('h3', {class:'mvh3', text:pageName(K, u.page)})); } out.push(unitCard(o, K, u)); }
    if (K.idle.length) out.push(h('p', {class:'mvbits', id:'lkIdle', text:t('lkIdle', {list:K.idle.map(x => pageName(K, x.page) + (x.all ? '' : ' (SW' + x.sws.join(', SW') + ')')).join(', ')})}));
    if (K.eff) out.push(rangesCard(o, K));
    return out;
  }
  /* ranges to enter in Betaflight, INAV or ArduPilot: one line per level of each channel from CH5 up */
  function rangeRows(o, K){
    const by = new Map(), put = (c, l, v, dep) => { if (c < 4 || dep) return; if (!by.has(c)) by.set(c, []); by.get(c).push({l, us:LK.us(v, ppmOf(o, c))}); };
    for (const u of K.units) for (const x of K.eff.units.get(u.id) || []){ const dep = x.at.concat(x.none ? [x.none] : []).some(a => a.some(v => v !== a[0])); if (x.none && u.role !== 'RADIO') put(x.ch, u.offLabel && u.states.length === 1 ? u.offLabel : u.states.length === 1 ? u.states[0].label + ' ' + t('lkOff') : t('lkOff'), x.none[0], dep); u.states.forEach((s, i) => put(x.ch, s.label, x.at[i][0], dep)); }
    const POSN = ['↑', '−', '↓'];
    const armC = K.eff.arm && K.eff.arm.how ? K.eff.arm.ch : -1;
    for (const e of K.eff.sw) for (const x of e.ch) if (x.ch !== armC) e.pos.forEach((p, i) => put(x.ch, e.name + ' ' + POSN[p], x.at[i][0], x.at.some(a => a.some(v => v !== a[0]))));
    if (armC >= 0){ const off = K.eff.arm.off[0]; put(armC, t('lkArmed'), K.eff.arm.level, false); put(armC, t('lkDisarmed'), off ? off.level : 0, false); }
    return [...by].sort((a, b) => a[0] - b[0]).map(([c, l]) => ({ch:c, l, r:LK.ranges(l.map(x => x.us))}));
  }
  function rangesCard(o, K){
    const rows = rangeRows(o, K); if (!rows.length) return null;
    const e = K.chans.elrs;
    return h('div', {class:'mvcard', id:'lkRanges'}, h('div', {class:'mvct'}, h('b', {text:t('lkRangeT')})), h('p', {class:'help', text:t('lkRangeHelp')}),
      h('div', {class:'mvtable'}, h('table', {}, h('thead', {}, h('tr', {}, [t('lkCol1'), t('lkCol2'), 'µs', t('lkCol4')].map(x => h('th', {text:x})))),
        h('tbody', {}, rows.map(r => { const lv = new Map(); for (const x of r.l){ if (!lv.has(x.us)) lv.set(x.us, []); if (!lv.get(x.us).includes(x.l)) lv.get(x.us).push(x.l); }
          return [...lv].sort((a, b) => a[0] - b[0]).map(([v, ls], i) => h('tr', {'data-rg':r.ch + ':' + v}, i ? null : h('td', {rowspan:lv.size}, h('b', {text:'AUX' + (r.ch - 3)}), h('br'), h('small', {text:chTag(o, r.ch)})), h('td', {class:'wrap', text:ls.join(', ')}), h('td', {text:v}), h('td', {}, h('b', {text:r.r.of(v).join(' – ')})))); })))),
      rows.filter(r => r.r.close).map(r => h('p', {class:'mvwarn', text:t('lkClose', {ch:'CH' + (r.ch + 1)})})),
      e ? h('p', {class:'help', text:t('lkElrs')}) : null, e && rows.some(r => r.ch === 4 && r.r.n > 2) ? h('p', {class:'mvwarn', id:'lkElrs5', text:t('lkElrs5')}) : null, e && rows.some(r => r.ch > 4 && r.ch < 11 && r.r.n > 6) ? h('p', {class:'mvwarn', text:t('lkElrs6')}) : null);
  }
  const putIn = (el, ...k) => el.replaceChildren(...k.flat(3).filter(x => x != null && x !== false));
  /* one channel for one unit: which channel, which value for each state; written as mix lines, waiting like any change */
  async function linkDialog(id){
    const K = lkBase(), u = K && K.units.find(x => x.id === id); if (!u) return false; const o = V.o;
    if (!canSections()){ await env.dialog(t('lkDo'), h('p', {text:t('mvSecVer')})); return false; }
    const kind = LK.kindOf(u), cur = u.link, F = {ch:cur ? cur.ch : (LK.propose([u], K.obj).get(u.id)), v:cur ? {values:cur.values.slice(), none:cur.none} : LK.defaults(u), name:cur ? (K.lines[cur.ch].map(x => x.name).find(Boolean) || '') : (u.states.length === 1 ? u.states[0].label : '')};
    if (kind === 'gv' && !cur) F.v = LK.defaults(u);
    const box = h('div', {class:'lkform'}), two = u.states.length === 1;
    const paint = () => {
      const opt = K.chans.all.filter(c => c >= 4).map(c => { const mine = cur && cur.ch === c, busy = K.chans.used.has(c) && !mine, five = c === 4 && K.chans.elrs && !two; return h('option', {value:c, disabled:busy || five, selected:F.ch === c, text:'CH' + (c + 1) + ' (AUX' + (c - 3) + ')' + (mine ? ' · ' + t('lkNow') : busy ? ' · ' + t('lkTaken', {name:chName(o, c) || '—'}) : five ? ' · ' + t('lkTwoOnly') : c === 4 ? ' · ' + t('lkArmCh') : ' · ' + t('lkFree'))}); });
      const row = (label, get, set) => { const v = get(), us = h('b', {class:'lkus', text:LK.us(v * 10.24, F.ch === undefined ? 1500 : ppmOf(o, F.ch)) + ' µs'});
        return h('div', {class:'mvfline'}, h('span', {class:'mvflab', text:label}), kind === 'gv' ? h('span', {text:v + ' %'}) : [h('input', {type:'number', class:'mvnum', min:-100, max:100, step:1, value:v, 'data-lkv':label, on:{change:(e) => { set(Math.max(-100, Math.min(100, Math.round(+e.target.value || 0)))); paint(); }}}), h('span', {class:'mvbits', text:'%'})], us); };
      putIn(box, h('p', {class:'help', text:t(kind === 'gv' ? 'lkDlgGv' : 'lkDlg', {name:unitName(u)})}),
        h('div', {class:'mvfline'}, h('span', {class:'mvflab', text:t('lkCh')}), h('select', {class:'mvsel', id:'lkChan', on:{change:(e) => { F.ch = +e.target.value; paint(); }}}, F.ch === undefined ? h('option', {value:'', selected:true, text:t('lkNoFree')}) : null, opt)),
        F.v.none !== null ? row(two ? (u.offLabel || t('lkOff')) : t('lkNoneOn'), () => F.v.none, (v) => { F.v.none = v; }) : null, u.states.map((s, i) => row(two ? s.label + ' ' + t('lkOn') : s.label, () => F.v.values[i], (v) => { F.v.values[i] = v; })),
        h('div', {class:'mvfline'}, h('span', {class:'mvflab', text:t('lkName')}), h('input', {class:'mvtxt', id:'lkName', maxlength:6, value:F.name.slice(0, 6), on:{input:(e) => { F.name = e.target.value; }}}), h('span', {class:'mvbits', text:t('lkNameHelp')})),
        F.ch === 4 ? h('p', {class:'mvwarn', text:t('lkArmWarn')}) : null, F.ch !== undefined && LK.ownOut(K.obj, F.ch) ? h('p', {class:'mvwarn', id:'lkOwnOut', text:t('lkOwnOut', {ch:'CH' + (F.ch + 1)})}) : null, h('p', {class:'help', text:t('lkAfter')}));
      const b = document.querySelector('#modal footer .btn.pri'); if (b) b.disabled = F.ch === undefined || !Number.isInteger(F.ch);
    };
    paint(); setTimeout(paint, 0);
    const r = await env.dialog(t(cur ? 'lkEdit' : 'lkDo').replace('…', ''), box, [{l:t('mvCancel'), v:null}].concat(cur ? [{l:t('lkUndo'), v:'undo', danger:true}] : [], [{l:t('mvOk'), v:'ok', pri:true}]), {nolog:true});
    if (!r) return false;
    if (r === 'undo'){ if (!setGroup('mix', cur.ch, [])) return false; done(t('lkUndone', {ch:'CH' + (cur.ch + 1)})); return true; }
    const L = LK.lines(u, F.ch, F.v, F.name); if (!L) return false;
    if (cur && cur.ch !== F.ch && !setGroup('mix', cur.ch, [])) return false;
    if (!setGroup('mix', F.ch, L)) return false;
    done(t('lkDone', {name:unitName(u), ch:'CH' + (F.ch + 1)})); return true;
    function done(msg){ lkCache = null; if (V.on) render(); else dirtyMark(); env.linked && env.linked(); toast(msg); }
  }
  /* every unit not linked yet, each on its own free channel: proposed in one list, changed or left out before anything is done */
  async function autoLink(){
    const K = lkBase(); if (!K) return false; const o = V.o;
    if (!canSections()){ await env.dialog(t('lkAuto'), h('p', {text:t('mvSecVer')})); return false; }
    const list = K.units.filter(u => LK.unused(u.users) && LK.kindOf(u)); if (!list.length) return false;
    const pick = LK.propose(list, K.obj), free = K.chans.free.filter(c => c >= 5), box = h('div', {id:'lkAutoList'});
    const paint = () => { const taken = new Map(); for (const [k, c] of pick) taken.set(c, (taken.get(c) || 0) + 1);
      putIn(box, h('p', {class:'help', text:t('lkAutoHelp')}), list.map(u => { const v = LK.defaults(u), c = pick.get(u.id), rows = u.states.map((s, i) => (u.states.length === 1 ? t('lkOn') : s.label) + ' ' + LK.us(v.values[i] * 10.24)); if (v.none !== null) rows.unshift(t('lkOff') + ' ' + LK.us(v.none * 10.24));
        return h('div', {class:'mvpc', 'data-auto':u.id}, h('b', {text:unitName(u)}), h('small', {class:'mvbits', text:pageName(K, u.page) + ' · ' + unitKeys(u)}), h('div', {class:'mvfline'}, h('select', {class:'mvsel', on:{change:(e) => { if (e.target.value === '') pick.delete(u.id); else pick.set(u.id, +e.target.value); paint(); }}}, h('option', {value:'', text:t('lkSkip'), selected:c === undefined}), free.map(x => h('option', {value:x, selected:x === c, disabled:x !== c && taken.has(x), text:'CH' + (x + 1) + ' (AUX' + (x - 3) + ')'}))), h('span', {class:'mvbits', text:rows.join(' · ') + ' µs'}))); }),
        list.length > free.length ? h('p', {class:'mvwarn', text:t('lkFew', {n:free.length})}) : null, h('p', {class:'help', text:t('lkAfter')}));
      const b = document.querySelector('#modal footer .btn.pri'); if (b) b.disabled = !pick.size; };
    paint(); setTimeout(paint, 0);
    if (!(await env.dialog(t('lkAuto').replace('…', ''), box, [{l:t('lkNotNow'), v:false}, {l:t('lkAutoGo'), v:true, pri:true}], {nolog:true}))) return false;
    let n = 0; for (const u of list){ const c = pick.get(u.id); if (c === undefined) continue; if (setGroup('mix', c, LK.lines(u, c, LK.defaults(u), u.states.length === 1 ? u.states[0].label : ''))) n++; }
    lkCache = null; if (V.on) render(); else dirtyMark(); env.linked && env.linked(); toast(t('lkAutoDone', {n})); return n > 0;
  }
  /* for the buttons page: what one button drives, in a line, with the way to link it */
  function linkRow(at){
    const K = lkBase(); if (!K) return null;
    const u = K.units.find(x => (x.isF === at.isF && (at.isF || x.page === at.page) && x.sws.includes(at.n)) || x.also.some(a => a.isF === at.isF && (at.isF || a.page === at.page) && a.sws.includes(at.n))); if (!u) return null;
    const o = V.o, us = u.users, kind = LK.kindOf(u), i = u.states.findIndex(s => s.sw === at.n), none = LK.unused(us), bits = [];
    if (u.link && !LK.ownOut(K.obj, u.link.ch)){ const c = u.link.ch, f = (v) => LK.us(v * 10.24, ppmOf(o, c)); bits.push(chTag(o, c) + CL() + (u.states.length === 1 ? t('lkOff') + ' ' + f(u.link.none) + ' · ' + t('lkOn') + ' ' + f(u.link.values[0]) : f(u.link.values[Math.max(0, i)])) + ' µs'); }
    else if (us.ch.length) bits.push(us.ch.map(c => chTag(o, c)).join(', '));
    const sub = us.sf.map(sfName).concat(us.fm.map(f => 'FM' + f.n), us.more.map(moreName)).join(', ');
    return {none, text:none ? t('lkNone') : bits.join(' · ') || sub, sub:bits.length ? sub : '', id:u.id, can:u.link ? 'edit' : kind && !us.ch.length ? 'link' : '', ch:us.ch[0], multi:none && !kind};
  }
  /* ---------- groups of buttons: the setting belongs to the group, the value to the button ---------- */
  const GR = {map:new Map(), wait:new Set()};
  /* these logical switches (one per button) give values to one and the same setting */
  const shares = (ls) => { const K = V.o && canSections() ? lkBase() : null; return !!K && ls.length > 1 && LK.places(K.obj, ls).length > 0; };
  /* the buttons of a group have changed: their lines in the model. outs: [{n, L, mem}] taken out, mem: the buttons
     of its group; ins: [{n, L, like, bind}] put in, like: those already there; radio: one of them is always on. → {out:{n: what was taken away}, in:{n: 'back', true, or false when nothing sensible can be written}} or null */
  function regroup(what, outs, ins){
    const K = V.o && canSections() ? lkBase() : null; if (!K) return null;
    const o = K.obj, ed = {mix:new Map(), inp:new Map()}, sf = new Map(), rf = WIRES.refs(o), res = {out:{}, in:{}};
    const read = (k, i) => ed[k].get(i) || listOf(o, k === 'mix' ? 'mixData' : 'expoData').filter(x => +x[k === 'mix' ? 'destCh' : 'chn'] === i), put = (k, i) => { if (!ed[k].has(i)) ed[k].set(i, read(k, i).map(x => Object.assign({}, x))); return ed[k].get(i); };
    const isL = (x, L) => String(x.swtch) === 'L' + L, ord = (l, mem) => mem.map(m => l.findIndex(x => isL(x, m.L))).filter(i => i >= 0);
    /* with one button always on, the first line, without a switch, bears the value of the first button */
    const based = (l, radio, mem, f) => { const b = radio && l.find(x => String(x.swtch || 'NONE') === 'NONE' && String(x.srcRaw) === 'MAX'), one = () => l.find(x => mem().some(m => isL(x, m.L))), a = b && one(), same = a && String(a.weight) === String(b.weight); f(); const z = same && one(); if (z) b.weight = z.weight; };
    const insert = (l, line, n, mem) => { const before = mem.filter(m => m.n < n), i = Math.max(-1, ...ord(l, before)), j = i >= 0 ? i + 1 : Math.min(...ord(l, mem)); l.splice(Number.isFinite(j) ? j : l.length, 0, line); };
    let mem = (ins[0] || {like:[]}).like.slice(); const all = () => mem.slice().sort((a, b) => a.n - b.n);
    for (const x of outs){
      const bind = {l:[], sf:[]}, more = [...(rf.get(x.L) || [])].some(p => !/^(ch|in|sf)\d+$/.test(p) && p !== 'L' + x.L), keep = [];
      for (const [k, key, f] of [['mix', 'mixData', 'destCh'], ['inp', 'expoData', 'chn']]) for (const i of new Set(listOf(o, key).map(q => +q[f]))) if (read(k, i).some(q => isL(q, x.L))) keep.push([k, i]);
      for (const [i, q] of Object.entries(o.customFn || {})) if (q && isL(q, x.L)) bind.sf.push({n:+i, f:ED.sfFromFile(q)});
      if (!more && !keep.some(([k, i]) => read(k, i).filter(q => /^L\d+$/.test(String(q.swtch))).length < 2)){
        for (const [k, i] of keep){ const l = put(k, i); based(l, x.radio, () => x.mem, () => { for (let z = l.length - 1; z >= 0; z--) if (isL(l[z], x.L)) bind.l.unshift({k, i, line:l.splice(z, 1)[0]}); }); }
        bind.sf.forEach(q => sf.set(q.n, null)); if (bind.l.length || bind.sf.length) res.out[x.n] = bind;
      }
    }
    for (const x of ins){
      const line = (q) => Object.assign({}, q, {swtch:'L' + x.L}); let ok = false, back = false;
      if (x.bind) for (const b of x.bind.l) if (read(b.k, b.i).some(q => mem.some(m => isL(q, m.L)))){ const l = put(b.k, b.i); based(l, x.radio, () => all().concat([{n:x.n, L:x.L}]).sort((a, z) => a.n - z.n), () => insert(l, line(b.line), x.n, all())); ok = back = true; }
      if (ok) for (const b of x.bind.sf){ const free = (n) => sf.has(n) ? !sf.get(n) : !(o.customFn || {})[n], n = free(b.n) ? b.n : [...Array(64).keys()].find(free); if (n !== undefined) sf.set(n, Object.assign({}, b.f, {swtch:'L' + x.L})); }
      if (!ok){ const P = LK.places(o, all().map(m => m.L), read), v = P.map(q => LK.grow(q.vecs)); if (P.length && v.every(Boolean)){ P.forEach((q, z) => { const l = put(q.k, q.i); const src = l.find(y => isL(y, all()[all().length - 1].L)); based(l, x.radio, () => all().concat([{n:x.n, L:x.L}]).sort((a, b) => a.n - b.n), () => insert(l, Object.assign(line(src), {weight:String(v[z][0]), offset:String(v[z][1]), name:''}), x.n, all())); }); ok = true; } }
      if (ok) mem.push({n:x.n, L:x.L}); res.in[x.n] = back ? 'back' : ok;
    }
    if (ed.mix.size || ed.inp.size || sf.size){ if (!setMany(what, {ls:new Map(), mix:ed.mix, inp:ed.inp, sf})) return false; if (V.on) render(); else dirtyMark(); }
    return res;
  }
  /* what the values of the variables make on the channel: measured once, whatever the values become */
  function gvMeasure(u, ch, then){
    const K = lkBase(), txt = V.text, key = V.text + '|' + ch + '|' + u.states[0].outs.map(q => 'GV' + q.n).join(); if (GR.key !== V.text){ GR.map.clear(); GR.key = V.text; } if (GR.map.has(key)) return GR.map.get(key);
    if (!GR.wait.has(key)){ GR.wait.add(key); setTimeout(() => { let g, r = null; try { const B = LK.bench(MODELSIM, K.model, V.radioText); g = LK.effectG(B, u); } catch (e) { g = null; }
      const vec = u.states.map(s => s.outs.map(q => q.on)), end = () => { const x = r && r.find(q => q.ch === ch); GR.wait.delete(key); if (GR.key === txt) GR.map.set(key, x ? {vec, at:x.at} : {none:true}); then(); };
      const go = () => { try { const t0 = performance.now(); while (g && performance.now() - t0 < 10){ const q = g.next(); if (q.done){ r = q.value; g = null; } } } catch (e) { g = null; } if (g) setTimeout(go, 0); else end(); }; go(); }, 0); }
    return null;
  }
  /* a group as a pilot sees it: {t: what it commands, vals: {n: {v, s}}, lo, hi, unit, set(n, v)}. set: null when the values were made by hand in
     a way that no slider can follow. then(): called when a value that had to be measured is known */
  function group(at, then){
    const K = V.o && lkBase(); if (!K) return null; const u = K.units.find(x => x.isF === at.isF && (at.isF || x.page === at.page) && x.sws.length > 1 && x.sws.includes(at.n)); if (!u) return null;
    const C = WU.load(V.o), xs = C && C.items ? C.items.filter(x => x.ends.some(e => e.main && e.c === 'u:' + u.id)) : [], out = {t:xs.map(x => WU.title(x)).join(' · '), sws:u.sws, vals:{}, set:null}, S1 = u.states, minus = (v) => String(v).replace('-', '−');
    const twin = (n, v) => S1.find(s => s.sw !== n && out.vals[s.sw] && out.vals[s.sw].v === v);
    if (S1.every(s => s.outs.length && s.outs.every(q => q.k === 'GV')) && new Set(S1.map(s => s.outs.map(q => q.n).join())).size === 1){
      const R = LK.relation(S1.map(s => s.outs.map(q => q.on))), x = xs[0], gas = x ? WU.gasCh(x) : -1, ch = gas >= 0 ? gas : u.users.ch[0]; let a = 1, b = 0, unit = '%', lo, hi;
      const gv = S1[0].outs.map(q => V.o.gvars[q.n - 1] || {min:-100, max:100});
      const conv = ch === undefined ? null : gvMeasure(u, ch, then || (() => {})); if (ch !== undefined && !conv){ out.wait = true; S1.forEach(s => { out.vals[s.sw] = {v:null, s:'…'}; }); return out; }
      if (conv && conv.at){ const flat = conv.at.every(l => l.every(q => q === l[0])), val = (l) => gas >= 0 ? WU.gasOf(ch, l[2]) : LK.us(l[0], ppmOf(V.o, ch)), y = conv.at.map(val); unit = gas >= 0 ? '%' : flat ? 'µs' : '';
        const R0 = LK.relation(conv.vec); if (unit && R0){ const x0 = conv.vec.map(q => q[R0.lead]), i = x0.indexOf(Math.min(...x0)), j = x0.indexOf(Math.max(...x0)); a = (y[j] - y[i]) / (x0[j] - x0[i]); b = y[i] - a * x0[i]; if (!a || !x0.every((q, z) => Math.abs(a * q + b - y[z]) <= 1.5) || (R && R.lead !== R0.lead)) unit = ''; } else unit = '';
        if (!unit){ const same = JSON.stringify(conv.vec) === JSON.stringify(S1.map(s => s.outs.map(q => q.on))); S1.forEach((s, i) => { out.vals[s.sw] = {v:null, s:same && (gas >= 0 || flat) ? minus(y[i]) + (gas >= 0 ? ' %' : ' µs') : ''}; }); return out; } }
      const L0 = R ? R.lead : 0, k = conv && conv.at ? 1 : LK_sc(u), f = (v) => Math.round(a * v / k + b), inv = (y) => Math.round((y - b) / a * k); S1.forEach(s => { const v = f(s.outs[L0].on); out.vals[s.sw] = {v, s:minus(v) + ' ' + unit}; }); if (!R) return out;
      /* as far as every variable stays within its limits */
      const good = (y) => R.of(inv(y)).every((v, i) => v >= Math.max(-1024, gv[i].min) && v <= Math.min(1024, gv[i].max)), all = out.vals[S1[0].sw].v; [lo, hi] = gas >= 0 ? [0, 100] : unit === 'µs' ? [900, 2100] : [-100, 100]; const mid = Object.values(out.vals).map(q => q.v); while (lo < Math.min(...mid) && !good(lo)) lo++; while (hi > Math.max(...mid) && !good(hi)) hi--; void all;
      Object.assign(out, {lo, hi, unit, say:(v) => minus(v) + ' ' + unit, twin, set:(n, v) => { const st = S1.find(s => s.sw === n); if (!st || twin(n, v)) return false; const w = R.of(inv(v)); return env.btnOuts(u, n, st.outs.map((q, i) => 'GV' + q.n + '=' + w[i] + (q.off === null ? '' : '/' + q.off)), out.t); }}); return out;
    }
    if (!S1.every(s => s.outs.length === 1 && s.outs[0].k === 'L')) return out.t ? out : null;
    const P = LK.places(K.obj, S1.map(s => s.outs[0].n)); if (!P.length) return out.t ? out : null;
    const p = P[0], us = p.k === 'mix', say = (w) => us ? WU.usLine(p.i, w) + ' µs' : minus(w) + ' %', w0 = p.vecs.map(v => v[0]), tied = p.k === 'inp' && p.vecs.every(v => v[1] === v[0] - 100) && p.vecs.some(v => v[1]), even = P.every(q => q.k === p.k && JSON.stringify(q.vecs) === JSON.stringify(p.vecs)) && (tied || p.vecs.every(v => v[1] === p.vecs[0][1]));
    /* the name given to the line, as in Connect (PIDMIN, PIDMID…), else the pulse. A setting that is a choice (a tuning profile, a gear…) is not a measure:
       the receiver end only looks at the range where the pulse falls. Its three usual ranges are known (900–1300–1700–2100 µs) when a flight controller chooses a profile with it */
    const nmOf = (l) => String(l.name || '').replace(/"/g, '').trim(), need = xs[0] && xs[0].n, choice = us && !p.vecs.some(v => v[1]) && (need ? need.k === 'choice' : p.at.every(nmOf)), fc = C && C.fc;
    const slots = choice && need && need.opts && need.opts.length === 3 && ((need.adj && need.adj[fc]) || (need.id === 'pid' && fc === 'bf')) ? need.opts.map(o => I18N.pair(o.n)) : null, slotOf = (w) => Math.floor((Math.max(900, Math.min(2099, WU.usLine(p.i, w))) - 900) / 400);
    S1.forEach((s, i) => { const q = say(w0[i] + (us ? p.vecs[i][1] : 0)), nm = us ? nmOf(p.at[i]) : '', z = slots && !w0.some((w, k) => k !== i && slotOf(w) === slotOf(w0[i])) ? slots[slotOf(w0[i])] : ''; out.vals[s.sw] = {v:w0[i], nm, s:nm || z || q, full:nm || z ? (nm || z) + ' · ' + q : q}; });
    if (!even || !canSections() || (us && p.vecs.some(v => v[1]))) return out;
    /* f(lines of the buttons, base line): changes them in every place that this group drives, as one step */
    const edit = (f) => { const e = {ls:new Map(), mix:new Map(), inp:new Map()};
      for (const q of P){ const l = listOf(K.obj, q.k === 'mix' ? 'mixData' : 'expoData').filter(x => +x[q.k === 'mix' ? 'destCh' : 'chn'] === q.i).map(x => Object.assign({}, x)), me = S1.map(s => l.find(x => String(x.swtch) === 'L' + s.outs[0].n)), b = q.k === 'mix' && u.role === 'RADIO' ? l.find(x => String(x.swtch || 'NONE') === 'NONE' && String(x.srcRaw) === 'MAX') : null, tie = b && String(b.weight) === String(me[0].weight); f(me); if (tie) b.weight = me[0].weight; e[q.k].set(q.i, l); }
      if (!setMany(out.t || t('lkDo'), e)) return false; if (V.on) render(); else dirtyMark(); env.linked && env.linked(); return true; };
    const idx = (n) => S1.findIndex(s => s.sw === n), put = (l, v) => { l.weight = String(v); if (tied) l.offset = String(v - 100); };
    if (choice) Object.assign(out, {choice:true, same:(n, v) => slots ? S1.find(s => s.sw !== n && slotOf(out.vals[s.sw].v) === slotOf(v)) || null : null,
      free:slots ? slots.map((x, i) => ({t:x, i, v:[-100, 0, 100][i]})).filter(x => !w0.some(w => slotOf(w) === x.i)) : [],
      /* to: {sw} the choice of another button (they exchange name and value), {free} a choice that no button has, {v} an exact value; nm: another name, or null */
      give:(n, to, nm) => { const i = idx(n), j = to.sw ? idx(to.sw) : -1; if (i < 0 || (to.sw && j < 0) || (to.v !== undefined && twin(n, to.v))) return false;
        return edit((me) => { const a = me[i]; if (j >= 0){ const b = me[j]; for (const k of ['weight', 'name']){ const z = a[k]; a[k] = b[k]; b[k] = z; } } else if (to.free !== undefined){ put(a, to.free); a.name = ''; } else if (to.v !== undefined) put(a, to.v); if (nm !== null && nm !== undefined) a.name = nm; }); }});
    return Object.assign(out, {lo:us ? -100 : 10, hi:100, unit:us ? 'µs' : '%', say, twin, set:(n, v) => { const i = idx(n); return i >= 0 && !twin(n, v) && edit((me) => put(me[i], v)); }});
  }
  const LK_sc = (u) => u.gvs || 1;
  const unlinked = () => { const K = lkBase(); return K ? K.units.filter(u => LK.unused(u.users)) : []; };

  /* ---------- ground check: everything this model does, to tick on the radio, propellers off ----------
     A tick is kept with what was expected: when the model or a button changes, only what changed is to be checked again. */
  const POSW = ['↑', '−', '↓'];
  function groundItems(o, K){
    const G = [], add = (g, id, title, lines) => { const x = {id, title, lines:lines.filter(Boolean)}; x.sig = [title].concat(x.lines).join('|'); let e = G.find(q => q.g === g); if (!e){ e = {g, items:[]}; G.push(e); } e.items.push(x); };
    const E = K.eff, armC = E.arm ? E.arm.ch : -1, swp = (x) => x.name + ' ' + POSW[x.pos], us = (c, v) => LK.us(v, ppmOf(o, c));
    add('grBefore', 'props', t('grProps'), []);
    for (const n of ['Thr', 'Ail', 'Ele', 'Rud']){ const s = E.sticks.find(x => x.name === n), l = s && s.ch.filter(x => x.ch !== armC); if (l && l.length) add('grSticks', 'st:' + n, t('grSt_' + n), l.map(x => { const by = K.units.filter(u => (E.units.get(u.id) || []).some(e => e.ch === x.ch)); return by.length ? t('grStBy', {ch:chTag(o, x.ch), by:by.map(unitName).join(', ')}) : t(n === 'Thr' || n === 'Ele' ? 'grUD' : 'grLR', {ch:chTag(o, x.ch), a:us(x.ch, x.at[0]), b:us(x.ch, x.at[1])}); })); }
    const tr = (o.fms.find(f => f.n === 0) || {trims:[]}).trims.slice(0, trimCount(o)).map((x, i) => [x, i]).sort((a, b) => trimPlace(a[1]) - trimPlace(b[1]));
    if (tr.length) add('grSticks', 'trims', t('grTrims'), tr.map(([x, i]) => trimTag(i) + CL() + (x.kind === 'off' ? t('grTrimOff') : x.kind === '3pos' ? t('mvTrim3pos') : t('grTrimOn'))));
    const cr = K.obj.moduleData && K.obj.moduleData[0] && K.obj.moduleData[0].mod && K.obj.moduleData[0].mod.crsf;
    const bySw = !!cr && String(cr.crsfArmingMode) === '1';   /* the switch then arms by itself: CH5 is not read */
    if (bySw) add('grArm', 'armsw', t('grArmSw', {sw:MR.sw(cr.crsfArmingTrigger || 'NONE', o.ctx).t}), []);
    if (E.arm && !bySw){ const a = E.arm, c = chTag(o, a.ch);
      if (a.how){ const tog = a.how.filter(x => x.type === 'TOGGLE');
        add('grArm', 'arm', t('grArmOn', {how:a.how.map(swp).join(' + ')}), [c + CL() + us(a.ch, a.level) + ' µs', tog.length && a.holds ? t('grHolds', {sw:tog.map(x => x.name).join(', ')}) : tog.length ? t('grNoHold', {sw:tog.map(x => x.name).join(', ')}) : null]);
        for (const f of a.off) add('grArm', 'off:' + f.name + f.pos, t('grArmOff', {how:swp(f)}), [c + CL() + us(a.ch, f.level) + ' µs']);
        add('grArm', 'thrup', t(a.thrUp ? 'grThrUpYes' : 'grThrUpNo'), []);
      } else add('grArm', 'armown', t(a.always ? 'grAlways' : 'grArmOwn', {ch:c}), []);
    }
    if (K.U.gval(K.cfg, 'LOCK_ARMED')) add('grArm', 'lock', t('grLock'), []);
    for (const e of E.sw){ const l = e.ch.filter(x => x.ch !== armC); if (l.length) add('grSwitches', 'sw:' + e.name, e.name, l.map(x => chTag(o, x.ch) + CL() + e.pos.map((p, i) => POSW[p] + ' ' + lvl(o, x.ch, x.at[i])).join(' · ') + ' µs')); }
    for (const u of K.units){ const l = effLines(o, K, u), seen = new Set(l.map(x => x.ch)), rest = u.users.ch.filter(c => !seen.has(c));
      add(u.page, 'u:' + u.id, unitName(u) + ' (' + unitKeys(u) + ')', l.map(x => chTag(o, x.ch) + CL() + x.st.map(s => s.l + ' ' + s.v).join(' · ') + ' µs').concat(rest.length ? [t('lkCond', {list:rest.map(c => chTag(o, c)).join(', ')})] : [], u.users.sf.map(sfName), u.users.fm.map(f => 'FM' + f.n), u.users.more.map(moreName), LK.unused(u.users) ? [t('lkNone')] : [])); }
    for (const e of E.pots){ const l = e.ch.filter(x => x.ch !== armC); if (l.length) add('grSwitches', 'pot:' + e.name, o.ctx.potLabel ? o.ctx.potLabel(e.name) : e.name, l.map(x => t('grPot', {ch:chTag(o, x.ch), a:us(x.ch, x.at[0]), b:us(x.ch, x.at[1]), c:us(x.ch, x.at[2])}))); }
    /* a channel no single control moves (several switches at once, telemetry…): named, never forgotten */
    const shown = new Set([armC].concat(E.sticks.concat(E.sw, E.pots).flatMap(e => e.ch.map(x => x.ch)), K.units.flatMap(u => u.users.ch), [...E.units.values()].flatMap(l => l.map(x => x.ch))));
    if (bySw) shown.add(4);
    for (const c of o.channels.filter(c => c.lines.length && !shown.has(c.ch))) add('grOther', 'ch:' + c.ch, chTag(o, c.ch), [t('grOtherD', {src:[...new Set(c.lines.flatMap(l => [l.src && l.src.t, l.sw && !l.sw.none ? l.sw.t : '']).filter(x => x && x !== '—'))].join(', ')})]);
    add('grLost', 'lost', t('grLostT'), [t('grLostD')]);
    return G;
  }
  const hash = (s) => { let x = 0x811c9dc5; for (let i = 0; i < s.length; i++){ x ^= s.charCodeAt(i); x = Math.imul(x, 0x01000193) >>> 0; } return x.toString(36); };
  function groundState(G){ const st = env.ground ? env.ground.get(V.o.name) : {}; let n = 0, ok = 0, old = 0; for (const g of G) for (const x of g.items){ n++; const c = st[x.id]; x.ok = !!c && c.s === hash(x.sig); x.old = !!c && !x.ok; if (x.ok) ok++; if (x.old) old++; } return {st, n, ok, old}; }
  function groundSection(o){
    const K = lkBase() || (() => null)();
    if (!K) return [h('p', {class:'mvempty', id:'grNoFile', text:t('lkNoFile')})];
    if (!K.eff){ lkMeasure(() => { if (V.on && V.sec === 'ground' && lkBase() === K) render(); }); return [h('p', {class:'mvbits', text:t('lkBusy')})]; }
    const G = groundItems(o, K), S2 = groundState(G), bar = h('i'), prog = h('b', {id:'grProg'});
    const show = () => { const q = groundState(G); prog.textContent = t('grProg', {a:q.ok, n:q.n}); bar.style.width = (q.n ? 100 * q.ok / q.n : 0) + '%'; };
    const tick = (x, on) => { const st = env.ground.get(o.name); if (on) st[x.id] = {s:hash(x.sig), t:Date.now()}; else delete st[x.id]; env.ground.set(o.name, st); };
    const item = (x) => { const c = h('input', {type:'checkbox', class:'grc', checked:x.ok, 'data-gr':x.id, on:{change:(e) => { tick(x, e.target.checked); l.classList.toggle('ok', e.target.checked); l.classList.remove('old'); show(); }}});
      const l = h('label', {class:'gri' + (x.ok ? ' ok' : x.old ? ' old' : '')}, c, h('span', {class:'grt'}, h('b', {text:x.title}), x.old ? h('small', {class:'grold', text:t('grOld')}) : null, x.lines.map(s => h('span', {class:'grl', text:s})))); return l; };
    const title = (g) => typeof g === 'number' ? pageName(K, g) : t(g);
    show();
    return [h('p', {class:'grpr', text:(o.name || V.file) + ' · ' + env.fmtDate(Date.now())}), h('p', {class:'help', text:t('grHelp')}), pend() || (env.isDirtyTxt && env.isDirtyTxt()) ? h('p', {class:'mvwarn', id:'grUnsaved', text:t('grUnsaved')}) : null,
      h('div', {class:'mvpc grhead'}, h('div', {}, prog, S2.old ? h('small', {class:'grold', id:'grOldN', text:' · ' + t('grOldN', {n:S2.old})}) : null), h('div', {class:'grbar'}, bar),
        h('div', {class:'mvbtns'}, h('button', {class:'btn small', id:'grPrint', on:{click:() => { document.body.classList.add('groundp'); window.addEventListener('afterprint', () => document.body.classList.remove('groundp'), {once:true}); window.print(); }}}, t('grPrint')), h('button', {class:'btn small', id:'grReset', on:{click:async () => { if (await env.dialog(t('grReset'), h('p', {text:t('grResetQ')}), [{l:t('mvCancel'), v:false}, {l:t('grReset'), v:true, pri:true}])){ env.ground.set(o.name, {}); render(); } }}}, t('grReset')))),
      G.map(g => [h('h3', {class:'mvh3', text:title(g.g)}), h('div', {class:'grlist'}, g.items.map(item))])];
  }

  /* ---------- TEST: the radio under test is shared with the Buttons page (tester.js, app.js); this page shows its
     controls and its channels. Whatever is done here is seen there, and the other way round ---------- */
  const T = env.test.T;
  const swApi = () => V.o && env.switcher ? env.switcher(V.o.name) : null;
  function swPress(n, isF){ const api = swApi(); if (!api || !T.sim) return; api.press(n, isF); env.test.now(); paintSwitcher(); }
  function paintSwitcher(){
    const box = document.getElementById('mvSwitcher'), api = swApi(); if (!box || !api) return;
    const sig = JSON.stringify([api.page, api.name, api.locked, api.buttons, api.footer, env.test.usbMute ? api.buttons.concat(api.footer).map(b => env.test.usbMute(b.n, b.isF)) : 0]); if (box._sig === sig) return; box._sig = sig;
    box.replaceChildren(...switcherKids(api).flat(Infinity).filter(Boolean));
  }
  function switcherKids(api){
    const key = (b) => h('button', {class:'btn mvswk' + (b.on ? ' on' : '') + (env.test.usbMute && env.test.usbMute(b.n, b.isF) ? ' nousb' : ''), 'data-swk':(b.isF ? 'f' : '') + b.n, title:b.role, on:{click:() => swPress(b.n, b.isF)}}, h('small', {text:'SW' + b.n}), h('span', {}, String(b.txt).split(/(?<=_)/).flatMap((p, i) => i ? [h('wbr'), p] : [p])));
    /* each key at its place, as on the radio: a key without a button leaves an empty cell */
    const all = (l) => Array.from({length:api.nb}, (_, i) => { const b = l.find(x => x.n === i + 1); return b ? key(b) : h('div', {class:'mvswk none'}, h('small', {text:'SW' + (i + 1)})); });
    return [h('div', {class:'mvct'}, h('b', {text:'EdgeTX Switcher'}), ' ', h('small', {text:api.file})),
      h('div', {class:'mvswnav'}, h('button', {class:'btn', id:'mvSwPrev', disabled:api.pages < 2, 'aria-label':t('mvSwPrev'), on:{click:() => { api.turn(-1); paintSwitcher(); }}}, '◀'),
        h('span', {id:'mvSwPage', text:t('mvSwPage', {n:api.page + 1, of:api.pages}) + (api.name ? ' · ' + api.name : '')}),
        h('button', {class:'btn', id:'mvSwNext', disabled:api.pages < 2, 'aria-label':t('mvSwNext'), on:{click:() => { api.turn(1); paintSwitcher(); }}}, '▶')),
      api.locked ? h('p', {class:'mvwarn', id:'mvSwLock', text:t('mvSwLocked')}) : null,
      h('div', {class:'mvswkeys'}, all(api.buttons)),
      api.footer.length ? [h('div', {class:'mvbits', text:t('mvSwFooter')}), h('div', {class:'mvswkeys', 'data-sws':'footer'}, all(api.footer))] : null];
  }
  /* Armed, Audio, Footer: the switches of the Buttons page (TEST), in the same state */
  function testBar(){
    const usb = env.test.usb ? env.test.usb() : [null, null], s2 = swApi() ? env.test.state() : {}, tog = (k, label, set, tip) => h('label', {class:'togrow up'}, h('input', {type:'checkbox', class:'tog', 'data-tt':k, title:tip || null, on:{change:(e) => set(e.target.checked)}}), h('span', {text:label}));
    return h('div', {class:'stagebar mvtestbar', id:'mvTestBar'}, s2.footer ? tog('foot', t('footerShort'), (on) => env.test.foot(on)) : null, s2.mute ? tog('audio', t('audio'), (on) => env.test.audio(on), t('simMute', {sw:s2.mute})) : null, s2.arm ? tog('arm', t('armedShort'), (on) => env.test.arm(on)) : null, env.test.bip ? env.test.bip() : null, usb[0],
      h('span', {class:'sp'}), h('button', {class:'btn', id:'mvRestart', title:t('mvResetTip'), on:{click:() => { env.test.reset(); render(); }}}, t('reset')), usb[1]);
  }
  const pct = (v) => (v / 10.24).toFixed(1);
  function paintLive(){
    if (V.sec === 'wire'){ WU.paint(); return; }
    const sim = T.sim, o = V.o, root = document.getElementById('mvLive'); if (!sim || !root || V.sec !== 'test') return;
    const st = sim.state(), out = T.outs(), U2 = T.ui;
    root.querySelectorAll('[data-ch]').forEach(row => {
      const c = +row.dataset.ch, v = out[c], w = Math.min(50, Math.abs(v) / 1024 * 50), fc = T.imposed(c);
      const bar = row.querySelector('.mvbar i'); bar.style.left = (v < 0 ? 50 - w : 50) + '%'; bar.style.width = w + '%';
      const ppm = Math.round(((o.outputs[c] && o.outputs[c].ppmCenter) || 1500) + v / 2), tx = pct(v) + ' % · ' + ppm + ' ' + t('mvUs'), el = row.querySelector('.mvval'); if (el.textContent !== tx) el.textContent = tx;
      if (row.classList.contains('forced') !== fc){ row.classList.toggle('forced', fc); row.title = fc ? t('tForcedTip') : ''; }
    });
    root.querySelectorAll('[data-lsl]').forEach(ch => { ch.classList.toggle('on', !!st.ls[+ch.dataset.lsl - 1]); });
    const fm = o.fms.find(f => f.n === st.fm);
    const fmEl = root.querySelector('#mvFmNow'); if (fmEl) fmEl.textContent = 'FM' + st.fm + (fm && fm.name ? ' ' + fm.name : '');
    root.querySelectorAll('[data-gvl]').forEach(el => { const g = +el.dataset.gvl, d = o.gvars[g]; el.textContent = (d.prec ? (st.gv[g] / 10).toFixed(1) : st.gv[g]) + (d.unit === 1 ? ' %' : ''); });
    root.querySelectorAll('[data-trv]').forEach(el => { const x = sim.trimState(+el.dataset.trv); const s2 = x.mode === 'off' ? t('mvTrOff') : x.mode === '3pos' ? t('mvTr3') : x.mode === 'gv' ? 'GV' + (x.gv + 1) + ' = ' + x.v : String(x.v); if (el.textContent !== s2) el.textContent = s2; });
    /* moved from the Buttons page, or by the Armed switch: sticks, pots and padlocks follow */
    root.querySelectorAll('input[data-stick]').forEach(r => { const k = r.dataset.key, v = Math.round((r.dataset.pot ? U2.pots[k] : U2.sticks[k]) || 0); if (V.stick !== r && +r.value !== v){ r.value = v; r.nextElementSibling.textContent = v; } });
    const lk = JSON.stringify(U2.lock); if (lk !== V.lkSig){ V.lkSig = lk; for (const f of Object.values(U2.show || {})) f(); }
    const ul = root.querySelector('#mvUnlockAll'); if (ul) ul.disabled = !Object.values(U2.lock).some(Boolean);
    root.querySelectorAll('[data-swb]:not(.hold)').forEach(b => { const [i, p] = b.dataset.swb.split(':').map(Number); b.classList.toggle('on', sim.model.isFs[i] ? (p === 2) === st.cfs[i] : st.hw[i] === p); });
    if (env.test.usbSay) root.querySelectorAll('[data-say]').forEach(e => { const [k, i] = e.dataset.say.split(':'), s2 = env.test.usbSay(k, +i); if (e.textContent !== s2){ e.textContent = s2; e.hidden = !s2; e.parentElement.classList.toggle('saysusb', !!s2); } });
    paintSwitcher(); env.test.sync();
    const cv = document.getElementById('mvScr'); if (cv){ const ph = env.test.state().blink ? Math.floor(performance.now() / 250) : 0, sg = (document.getElementById('mvSwitcher') || {})._sig + '|' + env.test.marks() + '|' + out.join() + '|' + T.trims().join() + '|' + ph + '|' + Math.floor(Date.now() / 60000) + !!(document.querySelector('#mvTestBar [data-tt=foot]') || {}).checked; if (cv._sig !== sg){ cv._sig = sg; env.test.screen(cv); } }
  }
  function testSection(o){
    const sim = env.test.load(); if (!sim) return [h('p', {class:'mvwarn', text:t('mvNoSim')})];
    const M = sim.model, now = () => env.test.now();
    T.ui.show = {}; T.ui.free = {}; V.lkSig = null;
    const sticks = h('div', {class:'mvctl'}, ['Rud', 'Ele', 'Thr', 'Ail'].map(n => slider(n, n, (v) => T.sim.setStick(n, v), T.ui.sticks[n] || 0, (v) => { T.ui.sticks[n] = v; })),
      M.pots.map((n, i) => slider(o.ctx.potLabel ? o.ctx.potLabel(n) : n, n, (v) => T.sim.setPot(i, v), T.ui.pots[n] || 0, (v) => { T.ui.pots[n] = v; }, true)));
    const api = swApi();
    const sws = h('div', {class:'mvsws'}, M.swNames.map((n, i) => {
      const ty = M.swType[i]; if (ty === 'NONE') return null;
      if (api && /^SW[1-6]$/.test(n)) return null;   /* driven by the EdgeTX Switcher pages below */
      let btns;
      if (ty === 'TOGGLE') btns = momentary('sw:' + i, n, t('mvHold'), {'data-swb':i + ':2'}, (on) => { if (M.isFs[i]) T.sim.pressFs(i, on); else T.sim.setSwitch(i, on ? 2 : 0); });
      else if (M.isFs[i]) btns = [h('button', {class:'btn mvswb', 'data-swb':i + ':2', on:{click:() => { T.sim.pressFs(i, !T.sim.state().cfs[i]); now(); }}}, 'ON / OFF')];
      else {
        const poss = ty === '2POS' ? [0, 2] : [0, 1, 2];
        btns = poss.map(p => h('button', {class:'btn mvswb', 'data-swb':i + ':' + p, on:{click:() => { T.sim.setSwitch(i, p); now(); }}}, ['↑', '−', '↓'][p]));
      }
      return h('div', {class:'mvsw'}, h('b', {text:n}), btns, saySlot('sw:' + i));
    }));
    /* the trims: two momentary buttons each, named by their place on the radio (T1 to T4) and their stick */
    const nT = trimCount(o), order = [...Array(nT).keys()].sort((a, b) => trimPlace(a) - trimPlace(b));
    const trim = (ti, cls) => h('div', {class:'mvtr ' + cls, 'data-tr':ti}, h('b', {}, trimTag(ti)),
      momentary('tr:' + ti + ':0', trimTag(ti) + ' −', '−', {'data-trk':ti + ':0'}, (on) => T.sim.setTrimKey(ti, false, on)),
      h('span', {class:'mvtrv', 'data-trv':ti}),
      momentary('tr:' + ti + ':1', trimTag(ti) + ' +', '+', {'data-trk':ti + ':1'}, (on) => T.sim.setTrimKey(ti, true, on)));
    /* as on the radio: T3 and T2 between the sticks, T4 and T1 under them; the others (T5…) below */
    const at = (n) => order.find(ti => ti < 4 && trimPlace(ti) === n), put = (n, cls) => at(n) === undefined ? null : trim(at(n), cls);
    const trims = h('div', {id:'mvTrimsLive', class:'mvgims'}, h('div', {class:'mvgim'}, env.test.stick('l', 'big'), put(3, 'v t3'), put(2, 'v t2'), env.test.stick('r', 'big'), put(4, 'u t4'), put(1, 'u t1')),
      nT > 4 ? h('div', {class:'mvtrs'}, order.filter(ti => ti > 3).map(ti => trim(ti, ''))) : null);
    const used = new Set(o.channels.map(c => c.ch)); o.outputs.forEach((x, c) => { if (x.set) used.add(c); });
    const outs = h('div', {class:'mvouts'}, [...used].sort((a, b) => a - b).map(c => h('div', {class:'mvoutrow', 'data-ch':c},
      h('span', {class:'mvchn'}, h('b', {text:'CH' + (c + 1)}), ' ', (o.channels.find(x => x.ch === c) || {}).lines ? (o.channels.find(x => x.ch === c).lines[0].name || o.ctx.chNames[c] || '') : ''),
      h('span', {class:'mvbar'}, h('i')), h('span', {class:'mvval'}))));
    const lsl = h('div', {class:'mvlsl'}, o.ls.length ? o.ls.map(l => h('span', {class:'mvref mvlsc', 'data-lsl':l.n, title:l.sym}, 'L' + l.n)) : t('mvNoneOn'));
    const swGv = (() => { try { const api = swApi(); return api ? Object.keys(api.outputs().gv).map(Number) : []; } catch (e) { return []; } })();
    const gvs = o.gvars.filter(g => g.set || usedBy(o, 'gv', g.n - 1).length || swGv.includes(g.n));   /* set, used by a setting (a special function, a mix…), or written by EdgeTX Switcher */
    const notSim = M.unsupported.filter(x => !(api && /lua/i.test(x))).concat(M.ls.some(l => l.tele) ? ['telemetry'] : []);
    const box = h('div', {id:'mvLive', class:'mvlive'},
      h('div', {class:'mvlcol'}, h('div', {class:'mvlb'}, h('div', {class:'mvct'}, h('b', {text:t('mvSticks')})), sticks, h('div', {class:'mvct'}, h('b', {text:t('mvSwitches')})), sws),
        h('div', {class:'mvlb'}, h('div', {class:'mvct'}, h('b', {text:t('mvTrimsLive')})), saySlot('trims'), trims, env.test.stickNote(), env.test.luaNote ? env.test.luaNote() : null, h('p', {class:'help', text:t('mvLockHelp')}),
        h('div', {class:'mvbtns'}, h('button', {class:'btn small', id:'mvUnlockAll', on:{click:() => { for (const f of Object.values(T.ui.free)) f(); now(); }}}, t('mvUnlockAll')))),
        h('div', {class:'mvlb'}, api ? h('div', {class:'mvswp', id:'mvSwitcher'}) : (M.swNames.some(n => /^SW[1-6]$/.test(n)) ? h('p', {class:'help', id:'mvNoSwitcher', text:t('mvNoSwitcher')}) : null),
        h('div', {class:'mvbtns'}, h('button', {class:'btn', id:'mvCenter', on:{click:() => { ['Rud', 'Ele', 'Thr', 'Ail'].forEach(n => { T.sim.setStick(n, 0); T.ui.sticks[n] = 0; }); M.pots.forEach((n, i) => { T.sim.setPot(i, 0); T.ui.pots[n] = 0; }); now(); }}}, t('mvCenter'))))),
      h('div', {class:'mvlcol'}, h('div', {class:'mvlb'}, h('div', {class:'mvct'}, h('b', {text:t('mvOutputs')})), outs), h('div', {class:'mvlb'}, api ? h('canvas', {id:'mvScr', class:'mvscr', width:480, height:320, 'aria-label':t('mvScrLive')}) : null, api ? env.test.telebar() : null,
        h('div', {class:'mvct'}, h('b', {text:t('mvFmLive')}), ' ', h('span', {id:'mvFmNow', class:'mvref'})),
        h('div', {class:'mvct'}, h('b', {text:t('mvLsLive')})), lsl,
        gvs.length ? [h('div', {class:'mvct'}, h('b', {text:t('mvGvLive')})), h('div', {class:'mvgv'}, gvs.map(g => h('span', {class:'mvfmv'}, 'GV' + g.n + (g.name ? ' ' + g.name : '') + ' ', h('b', {'data-gvl':g.n - 1}))))] : null)));
    setTimeout(() => { if (V.on && V.sec === 'test'){ paintLive(); env.test.run(); } }, 0);
    return [testBar(), h('p', {class:'help', text:t('mvTestHelp')}), notSim.length ? h('p', {class:'mvnote', text:t('mvNotSim', {list:notSim.join(', ')})}) : null, box];
  }
  /* a momentary control (SF, a trim button): held while pressed; its padlock keeps it pressed, to try it together with
     others. The lock belongs to the test running (Restart releases everything) */
  const LOCK_SVG = (on) => '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" d="M5 11h14v10H5z' + (on ? 'M8 11V7a4 4 0 0 1 8 0v4' : 'M8 11V7a4 4 0 0 1 7.6-1.7') + '"/></svg>';
  function momentary(id, name, label, data, apply){
    const U2 = T.ui;
    let down = false;
    const now = () => { apply(down || !!U2.lock[id]); show(); env.test.now(); };
    const b = h('button', Object.assign({class:'btn mvswb hold', title:t('mvHoldTip', {s:name}), 'aria-label':name}, data), label);
    const k = h('button', {class:'btn mvlk', 'data-lk':id, on:{click:() => { U2.lock[id] = !U2.lock[id]; now(); }}});
    const show = () => { const on = !!U2.lock[id]; k.innerHTML = LOCK_SVG(on); k.classList.toggle('on', on); k.setAttribute('aria-pressed', String(on)); k.title = t(on ? 'mvUnlockTip' : 'mvLockTip', {s:name}); k.setAttribute('aria-label', k.title); b.classList.toggle('on', down || on); };
    b.addEventListener('pointerdown', (e) => { e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (x) {} down = true; now(); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => b.addEventListener(ev, () => { if (down){ down = false; now(); } }));
    b.addEventListener('keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat){ e.preventDefault(); down = true; now(); } });
    ['keyup', 'blur'].forEach(ev => b.addEventListener(ev, () => { if (down){ down = false; now(); } }));
    b.addEventListener('contextmenu', (e) => e.preventDefault());
    U2.free[id] = () => { down = false; U2.lock[id] = false; apply(false); show(); };
    U2.show[id] = show; apply(!!U2.lock[id]); show();
    return [b, k];
  }
  /* place of a trim on the radio (T1 right horizontal, T2 right vertical, T3 left vertical, T4 left horizontal), by stick mode:
     the numbers printed on the radio and used by the buttons file; T5 and more keep their number */
  const TRIMPOS = TESTER.TRIMPOS, TR_NAMES = ['Rud', 'Ele', 'Thr', 'Ail'];
  const stickMode = () => { const r = radioObj(V.radioText); return Math.max(0, Math.min(3, r ? +r.stickMode || 0 : 1)); };
  const trimPlace = (ti) => ti > 3 ? ti + 1 : TRIMPOS.findIndex(r => r[stickMode()] === ti) + 1;
  const trimTag = (ti) => ti > 3 ? 'T' + (ti + 1) : 'T' + trimPlace(ti) + ' (' + TR_NAMES[ti] + ')';
  /* the real radio drives: what it does not tell of a control is written under it */
  const saySlot = (k) => h('small', {class:'usbsay', 'data-say':k, hidden:true});
  function slider(name, key, set, val, keep, pot, fmt){   /* fmt: how the value is written (default: −100 to 100) */
    const say = fmt || String, out = h('output', {text:say(val)});
    const r = h('input', {type:'range', min:-100, max:100, step:1, value:val, 'aria-label':name, 'data-stick':name, 'data-key':key, 'data-pot':pot ? '1' : null, on:{pointerdown:() => { V.stick = r; }, change:() => { V.stick = null; }, input:() => { const v = +r.value; out.textContent = say(v); set(v * 10.24); keep(v); env.test.now(); }, dblclick:() => { r.value = 0; r.dispatchEvent(new Event('input')); }}});
    r._say = say; return h('label', {class:'mvsl'}, h('span', {text:name}), r, out, saySlot(pot ? 'pot:' + T.sim.model.pots.indexOf(key) : 'stick:' + T.sim.stickIndex(key)));
  }
  function usedSw(o, name){
    const out = [], seen = new Set();
    const has = (refs) => refs.some(r => r && (r.k === 'swpos' || r.k === 'sw') && r.name === name);
    o.mixes.forEach(x => { if (has(x.refs)) out.push({t:'CH' + (x.ch + 1), ref:{k:'ch', n:x.ch}}); });
    o.ls.forEach(l => { if (has(l.def.refs) || (l.and && l.and.ref && has([l.and.ref]))) out.push({t:'L' + l.n, ref:{k:'ls', n:l.n}}); });
    o.sfs.forEach(s => { if (has([s.sw.ref])) out.push({t:'SF' + s.n}); });
    o.fms.forEach(f => { if (has(f.refs)) out.push({t:'FM' + f.n, ref:{k:'fm', n:f.n}}); });
    const u = out.filter(x => !seen.has(x.t) && seen.add(x.t));
    return u.length ? h('div', {class:'mvused'}, fill(t('mvUsedBy', {list:'{l}'}), {l:u.map((x, i) => [i ? ', ' : '', chip(x)])})) : null;
  }
  function paintRaw(o, box){
    const f = V.filter.trim().toLowerCase();
    const walk = (n, path) => n.kids.map((c, i) => {
      const key = c.seq ? String(n.kids.filter(k => k.seq).indexOf(c)) : c.key, p = path ? path + '/' + key : key;
      if (c.kids.length){
        const sub = walk(c, p).filter(Boolean);
        if (f && !p.toLowerCase().includes(f) && !sub.length) return null;
        return h('details', {open:!!f || !path}, h('summary', {text:key}), sub);
      }
      const line = key + ' : ' + (c.value || '');
      if (f && !(p.toLowerCase().includes(f) || String(c.value).toLowerCase().includes(f))) return null;
      return h('div', {class:'mvkv'}, h('span', {class:'k', text:key}), ' ', h('span', {class:'v', text:c.value || ''}));
    });
    box.replaceChildren(...o.read.doc.root.kids.map((c, i) => walk({kids:[c]}, '')).flat().filter(Boolean));
  }


  /* ---------- editing (logical switches): changes kept aside, applied to the original file, checked, then saved ---------- */
  /* ---------- changes waiting: logical switches one by one; mixes and inputs channel by channel / input by input; outputs and
     curves one by one. Applied to a version of the file (the one opened, or another one when saving elsewhere). ---------- */
  const GKINDS = ['mix', 'inp', 'out', 'cur', 'fm', 'gv', 'scr', 'sf', 'tmr', 'set', 'mod', 'sen', 'sww', 'hdr'];
  function clearEdits(){ V.edits = new Map(); V.g = {}; for (const k of GKINDS) V.g[k] = new Map(); V.rg = new Map(); V.radioText = V.radioOrig; }
  const pend = () => (V.edits ? V.edits.size : 0) + (V.g ? GKINDS.reduce((n, k) => n + V.g[k].size, 0) : 0) + (V.rg ? V.rg.size : 0);
  const listOf = (o, key) => Array.isArray(o && o[key]) ? o[key] : [];
  const grp = {
    mix:(o, ch) => listOf(o, 'mixData').filter(x => +x.destCh === ch),
    inp:(o, n) => ({lines:listOf(o, 'expoData').filter(x => +x.chn === n), name:((o && o.inputNames || {})[n] || {}).val || ''}),
    out:(o, ch) => ((o && o.limitData) || {})[ch] || null,
    cur:(o, n) => ED.curvesFrom(o || {})[n - 1],
    /* a flight mode without its global variables: trims, name, switch, fades (absent = all defaults) */
    fm:(o, i) => fmOf(((o && o.flightModeData) || {})[i]),
    /* a global variable: its settings, and its value in each flight mode (strings, as in the file; 1025 + r = another mode) */
    gv:(o, g) => ({set:gvSet(((o && o.gvars) || {})[g]), vals:[...Array(N_FM).keys()].map(f => String(ED.fmGv(f, ((o && o.flightModeData) || {})[f], g)))}),
    /* a screen (main view): layout and the 5 common options (top bar, flight mode, sliders, trims, mirrored) */
    scr:(o, i) => { const x = ((o && o.screenData) || {})[i]; if (!x) return null; const op = (x.layoutData && x.layoutData.options) || {};
      return {layout:x.LayoutId || '', opts:[0, 1, 2, 3, 4].map(k => op[k] && op[k].value && +op[k].value.boolValue ? '1' : '0')}; },
    /* a special function: switch, type, parameters, enabled, repeat (null = none) */
    sf:(o, i) => { const x = ((o && o.customFn) || {})[i]; return x ? ED.sfFromFile(x) : null; },
    /* a timer: its settings (absent = not used) */
    tmr:(o, i) => { const x = ((o && o.timers) || {})[i]; if (!x) return null; const v = {}; for (const k of Object.keys(ED.TIMER0)) v[k] = x[k] != null ? String(x[k]) : ED.TIMER0[k]; return v; },
    /* model settings (0), trainer (1), RF alarms (2): the values of the file, a missing one at its default */
    set:(o, i) => { const src = i === 0 ? (o || {}) : i === 1 ? ((o && o.trainerData) || {}) : ((o && o.rfAlarms) || {warning:'45', critical:'42'}); const v = {};
      for (const sp of SET_OF[i]) v[sp.k] = src[sp.k] != null ? String(src[sp.k]) : specDefault(sp); return v; },
    /* a radio module: channels, failsafe, ELRS arming, and (internal module) the failsafe positions */
    mod:(o, i) => { const x = ((o && o.moduleData) || {})[i]; if (!x) return null; const v = {type:String(x.type || ''), subType:String(x.subType || '0')};
      for (const sp of ED.SET_MODULE) v[sp.k] = x[sp.k] != null ? String(x[sp.k]) : specDefault(sp);
      const c = x.mod && x.mod.crsf; v.crsf = c ? {crsfArmingMode:String(c.crsfArmingMode || '0'), crsfArmingTrigger:String(c.crsfArmingTrigger || 'NONE')} : null;
      if (i === 0){ const f = (o && o.failsafeChannels) || {}; v.fs = [...Array(32).keys()].map(c2 => String((f[c2] && f[c2].val) || '0')); }
      return v; },
    /* the position each switch must be in at start-up (only those checked): {SA:'up', …} */
    sww:(o) => { const x = (o && o.switchWarning) || {}, v = {}; for (const k of Object.keys(x).sort()) if (x[k] && x[k].pos && x[k].pos !== 'none') v[k] = String(x[k].pos); return v; },
    /* the picture of the model */
    hdr:(o) => ({bitmap:String((o && o.header && o.header.bitmap) || '').trim()}),
    /* a telemetry sensor (null = deleted) */
    sen:(o, i) => { const x = ((o && o.telemetrySensors) || {})[i]; if (!x) return null; const v = {}; for (const sp of ED.SET_SENSOR) v[sp.k] = x[sp.k] != null ? String(x[sp.k]) : specDefault(sp); return v; }
  };
  const SET_OF = [ED.SET_MODEL, ED.SET_TRAINER, ED.SET_RF];
  const specDefault = (sp) => sp.t === 'bool' ? '0' : sp.t === 'enum' ? sp.v[0] : sp.t === 'int' ? String(Math.max(sp.r[0], Math.min(0, sp.r[1]))) : sp.t === 'sw' ? 'NONE' : '';
  const N_FM = 9;
  const trimOf = (x) => x && (+x.value || +x.mode) ? {value:String(+x.value || 0), mode:String(+x.mode || 0)} : null;
  function fmOf(x){
    const trim = {}; for (const [k, v] of Object.entries((x && x.trim) || {})){ const t2 = trimOf(v); if (t2) trim[k] = t2; }
    return {trim, name:(x && x.name) || '', swtch:(x && x.swtch) || 'NONE', fadeIn:String(+(x && x.fadeIn) || 0), fadeOut:String(+(x && x.fadeOut) || 0)};
  }
  function gvSet(x){
    if (!x) return null;
    const v = {name:x.name || '', min:String(+x.min || 0), max:String(+x.max || 0), popup:String(+x.popup || 0), prec:String(+x.prec || 0), unit:String(+x.unit || 0)};
    return v.name || +v.min || +v.max || +v.popup || +v.prec || +v.unit ? v : null;
  }
  const sameG = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  /* the sections of a version of the file, with the changes waiting */
  function sectionsFor(o, cs){
    const secs = {}, g = (cs || V).g;
    const merge = (list, key, changed, chosen) => {
      const keep = list.map((x, i) => ({x, i})).filter(e => !changed.has(+e.x[key]));
      let extra = list.length;
      for (const [k, lines] of changed) for (const x of chosen(k, lines)) keep.push({x, i:extra++});
      return keep.sort((a, b) => (+a.x[key] - +b.x[key]) || (a.i - b.i)).map(e => e.x);
    };
    if (g.mix.size) secs.mixData = merge(listOf(o, 'mixData'), 'destCh', g.mix, (ch, lines) => lines);
    if (g.inp.size){
      secs.expoData = merge(listOf(o, 'expoData'), 'chn', g.inp, (n, v) => v.lines);
      const names = Object.assign({}, (o && o.inputNames) || {});
      for (const [n, v] of g.inp){ if (v.name) names[n] = {val:v.name}; else delete names[n]; }
      secs.inputNames = names;
    }
    if (g.out.size){ const lim = Object.assign({}, (o && o.limitData) || {}); for (const [ch, v] of g.out){ if (v) lim[ch] = v; else delete lim[ch]; } secs.limitData = lim; }
    if (g.cur.size){ const list = ED.curvesFrom(o || {}); for (const [n, c] of g.cur) list[n - 1] = c; Object.assign(secs, ED.curvesTo(list)); }
    if ((g.fm && g.fm.size) || (g.gv && g.gv.size)){
      const fmd = JSON.parse(JSON.stringify((o && o.flightModeData) || {}));
      for (const [i, v] of g.fm || []){
        if (!v){ delete fmd[i]; continue; }   /* a flight mode removed: its fields and its own values of the global variables */
        const gv = fmd[i] && fmd[i].gvars;
        fmd[i] = Object.assign(JSON.parse(JSON.stringify(v)), gv ? {gvars:gv} : {});
      }
      for (const [gi, v] of g.gv || []) for (let f = 0; f < N_FM; f++){
        const e = fmd[f] || (fmd[f] = {}); e.gvars = e.gvars || {}; e.gvars[gi] = {val:String(v.vals[f])};
      }
      secs.flightModeData = fmd;
      if (g.gv && g.gv.size){ const gvs = JSON.parse(JSON.stringify((o && o.gvars) || {})); for (const [gi, v] of g.gv){ if (v.set) gvs[gi] = v.set; else delete gvs[gi]; } secs.gvars = gvs; }
    }
    if (g.sf && g.sf.size){ const cf = Object.assign({}, (o && o.customFn) || {}); for (const [i, v] of g.sf){ if (v) cf[i] = v; else delete cf[i]; } secs.customFn = cf; }
    if (g.tmr && g.tmr.size){ const tm = JSON.parse(JSON.stringify((o && o.timers) || {})); for (const [i, v] of g.tmr){ if (v) tm[i] = Object.assign({}, ED.TIMER0, tm[i] || {}, v); else delete tm[i]; } secs.timers = tm; }
    const m0 = g.mod && g.mod.get(0);
    if (m0 && m0.fs){ const now = grp.mod(o, 0); if (!now || JSON.stringify(now.fs) !== JSON.stringify(m0.fs)){ const fc = {}; m0.fs.forEach((v, c) => { if (+v) fc[c] = {val:String(v)}; }); secs.failsafeChannels = fc; } }
    return secs;
  }
  /* the settings changed one by one: only the values that differ from the file are written */
  function patchesFor(o, cs){
    const g = (cs || V).g, out = [];
    const diff = (path, specs, now, want) => { for (const sp of specs){ const a = now ? now[sp.k] : undefined, b = want[sp.k]; if (b != null && String(a) !== String(b)) out.push({path:path.concat(sp.k), value:String(b)}); } };
    for (const [i, v] of g.set || []) diff(i === 0 ? [] : i === 1 ? ['trainerData'] : ['rfAlarms'], SET_OF[i], i === 0 ? (o || {}) : i === 1 ? ((o && o.trainerData) || null) : ((o && o.rfAlarms) || null), v);
    for (const [i, v] of g.mod || []){
      const x = ((o && o.moduleData) || {})[i]; if (!x || !v) continue;
      diff(['moduleData', i], ED.SET_MODULE, x, v);
      if (v.crsf && x.mod && x.mod.crsf) diff(['moduleData', i, 'mod', 'crsf'], ED.SET_CRSF, x.mod.crsf, v.crsf);
    }
    for (const [, v] of g.sww || []){ const a = grp.sww(o); for (const k of new Set([...Object.keys(a), ...Object.keys(v)])) if ((a[k] || 'none') !== (v[k] || 'none')) out.push({path:['switchWarning', k, 'pos'], value:v[k] || 'none'}); }
    for (const [, v] of g.hdr || []) if (grp.hdr(o).bitmap !== v.bitmap) out.push({path:['header', 'bitmap'], value:v.bitmap});
    for (const [i, v] of g.sen || []){
      const x = ((o && o.telemetrySensors) || {})[i]; if (!x) continue;
      if (!v){ out.push({path:['telemetrySensors', i], del:true}); continue; }
      diff(['telemetrySensors', i], ED.SET_SENSOR, x, v);
    }
    return out;
  }
  /* changes that cannot be put on another version, because that version changed the same thing */
  /* a group as the file writes it, to compare a change with what a file holds */
  function normG(kind, v){
    try {
      const top = topOvr || Y.fields(V.o.read.rootIdx);
      if (kind === 'mix') return JSON.stringify(Y.obj(ED.sectionNode(top, 'mixData', v || [])) || null);
      if (kind === 'inp') return JSON.stringify([Y.obj(ED.sectionNode(top, 'expoData', (v && v.lines) || [])) || null, (v && v.name) || '']);
      if (kind === 'out'){ const n = ED.sectionNode(top, 'limitData', v ? {0:v} : {}); return JSON.stringify(n ? Y.obj(n) : null); }
      if (kind === 'fm' || kind === 'gv' || kind === 'scr') return JSON.stringify(v || null);
      if (kind === 'sf') return JSON.stringify(v && v.swtch !== 'NONE' ? [v.swtch, v.func, ED.sfDefOf(v)] : null);
      if (kind === 'cur'){ const c = v || {}; return JSON.stringify([+c.type || 0, +c.smooth || 0, c.count, c.name || '', (c.y || []).slice(0, c.count).map(Number), +c.type ? (c.x || []).slice(0, c.count - 2).map(Number) : []]); }
    } catch (e) {}
    return JSON.stringify(v);
  }
  const lsKey = (x) => x ? [x.func, ED.defOf(x), x.andsw || 'NONE', +x.delay || 0, +x.duration || 0, ED.FAMILY[x.func] === 'sticky' ? !!x.persist : false].join('|') : 'none';
  /* changes that cannot be put on another version: that version changed the same thing, to something else */
  function conflicts(o, cs, base){
    cs = cs || V; const out = [], b = (base === undefined ? V.base : base) || {}, G = cs.g;
    const fileLs = (obj, n) => { const x = (obj.logicalSw || {})[String(n - 1)]; return x ? ED.norm(ED.lsFromFile(x)) : null; };
    for (const [n, ls] of cs.edits){ const there = lsKey(fileLs(o, n)); if (there !== lsKey(fileLs(b, n)) && there !== lsKey(ls && ED.norm(ls))) out.push('L' + n); }
    for (const kind of GKINDS) for (const [k, v] of G[kind] || []){
      const there = normG(kind, grp[kind](o, k));
      if (there !== normG(kind, grp[kind](b, k)) && there !== normG(kind, v)) out.push(groupName(kind, k));
    }
    return out;
  }
  function applyTo(text, o, cs){
    const r = ED.apply(text, [...(cs || V).edits].map(([n, ls]) => ({n, ls})), {board:V.o && V.o.read.board, sections:sectionsFor(o, cs), patches:patchesFor(o, cs)});
    const sc = ((cs || V).g || {}).scr;
    if (!r.ok || !sc || !sc.size) return r;
    /* screens: written line by line as the firmware writes them (model.js), then checked again */
    let tx = r.text; const all = [];
    for (const [i, v] of [...sc].sort((a, b) => a[0] - b[0])){ if (!v) continue; const q = MODEL.setScreen(tx, i, v); tx = q.text; all.push({set:q.set}); }
    let R = null; try { R = Y.read(tx, {kind:'model', board:V.o && V.o.read.board}); } catch (e) {}
    if (!R || !R.known || Y.serious(R.issues).length || !MODEL.verify(r.text, tx, all)) return {ok:false, issues:[{id:'screens'}]};
    return Object.assign({}, r, {text:tx});
  }
  const csSize = (cs) => cs.edits.size + GKINDS.reduce((n, k) => n + (cs.g[k] ? cs.g[k].size : 0), 0);
  const csNames = (cs) => [...cs.edits.keys()].sort((a, b) => a - b).map(n => 'L' + n)
    .concat(...GKINDS.map(kind => [...(cs.g[kind] || new Map()).keys()].sort((a, b) => a - b).map(k => groupName(kind, k))));
  /* What differs between two versions of a model, in words: the editable groups one by one (logical switch, a channel's
     mixes, an input, an output, a curve), then the other parts of the file by name. Shown before a whole copy. */
  let topOvr = null;
  const PART = {header:'mvPtHeader', customFn:'mvPtSF', flightModeData:'mvPtFM', gvars:'mvPtGV', screenData:'mvPtScreens', topbarData:'mvPtTopbar', topbarWidgetWidth:'mvPtTopbar',
    customSwitches:'mvPtSW', timers:'mvPtTimers', telemetrySensors:'mvPtSensors', moduleData:'mvPtModules', switchWarning:'mvPtSwWarn', trainerData:'mvPtTrainer', cfsGroupOn:'mvPtSW', view:'mvPtScreens'};
  const EDIT_KEYS = ['logicalSw', 'mixData', 'expoData', 'inputNames', 'limitData', 'curves', 'points', 'customFn'];
  function groupDiffs(here, there){
    const names = [];
    const fileLs = (obj, n) => { const x = (obj.logicalSw || {})[String(n - 1)]; return x ? ED.norm(ED.lsFromFile(x)) : null; };
    const lsNs = new Set([...Object.keys(here.logicalSw || {}), ...Object.keys(there.logicalSw || {})].map(k => +k + 1));
    for (const n of [...lsNs].sort((a, b) => a - b)) if (lsKey(fileLs(here, n)) !== lsKey(fileLs(there, n))) names.push('L' + n);
    const keys = {
      mix:(o) => listOf(o, 'mixData').map(x => +x.destCh),
      inp:(o) => listOf(o, 'expoData').map(x => +x.chn).concat(Object.keys(o.inputNames || {}).map(Number)),
      out:(o) => Object.keys(o.limitData || {}).map(Number),
      cur:(o) => ED.curvesFrom(o).map((c, i) => c && c.used ? i + 1 : 0).filter(Boolean),
      sf:(o) => Object.keys(o.customFn || {}).map(Number)
    };
    for (const kind of ['mix', 'inp', 'out', 'cur', 'sf']){
      const ks = new Set([...keys[kind](here), ...keys[kind](there)]);
      for (const k of [...ks].sort((a, b) => a - b)) if (normG(kind, grp[kind](here, k)) !== normG(kind, grp[kind](there, k))) names.push(groupName(kind, k));
    }
    return names;
  }
  /* {groups, parts} or null when a text cannot be read */
  function diffNames(hereText, thereText){
    let here, there, idx;
    try { const r = MR.build(hereText, null); idx = r.read.rootIdx; here = Y.obj(Y.parse(hereText).root) || {}; there = Y.obj(Y.parse(thereText).root) || {}; } catch (e) { return null; }
    topOvr = Y.fields(idx);
    try {
      const groups = groupDiffs(here, there);
      const parts = [...new Set([...new Set([...Object.keys(here), ...Object.keys(there)])].filter(k => !EDIT_KEYS.includes(k) && JSON.stringify(here[k]) !== JSON.stringify(there[k]))
        .map(k => PART[k] ? t(PART[k]) : t('mvPtOther')))];
      return {groups, parts};
    } finally { topOvr = null; }
  }
  function rebuild(){
    if (!pend()){ V.text = V.orig; V.lastApply = null; }
    else {
      const r = applyTo(V.orig, V.base || {});
      if (!r.ok) return r;
      V.text = r.text; V.lastApply = r;
    }
    buildO();
    return {ok:true};
  }
  /* set (or restore) one group; refused with a message when the resulting file does not pass the checks */
  function setGroup(kind, key, val){
    record(groupName(kind, key));
    const m = V.g[kind], had = m.has(key), prev = m.get(key);
    if (val === undefined || sameG(val, grp[kind](V.base || {}, key)) || (!had && val && sameG(val, grp[kind](fullB(), key)))) m.delete(key); else m.set(key, val);
    const r = rebuild();
    if (!r.ok){
      if (had) m.set(key, prev); else m.delete(key);
      rebuild();
      env.dialog(t('mvTitle'), h('p', {text:t('mvApplyFail', {why:(r.issues || []).map(x => x.id + (x.key ? ' ' + x.key : '') + (x.n ? ' L' + x.n : '')).join(', ')})}));
      return false;
    }
    logAdd('info', t('mvGLog', {what:groupName(kind, key)}));
    return true;
  }
  const groupName = (kind, key) => kind === 'tmr' ? t('mvGTmr', {n:key + 1}) : kind === 'set' ? t('mvGSet' + key) : kind === 'mod' ? t(key ? 'mvGModExt' : 'mvGModInt') : kind === 'sen' ? t('mvGSen', {n:key + 1}) : kind === 'rad' ? t('mvGRad' + key) : kind === 'sww' ? t('mvGSww') : kind === 'hdr' ? t('mvGHdr') : kind === 'sf' ? 'SF' + (key + 1) : kind === 'fm' ? 'FM' + key : kind === 'gv' ? 'GV' + (key + 1) : kind === 'scr' ? t('mvGScr', {n:key + 1}) : t(kind === 'mix' ? 'mvGMix' : kind === 'inp' ? 'mvGInp' : kind === 'out' ? 'mvGOut' : 'mvGCur', {n:kind === 'cur' ? key : key + 1});
  const origLs = (n) => { const o = Y.obj(Y.parse(V.orig).root) || {}; const x = o.logicalSw && o.logicalSw[String(n - 1)]; return x ? ED.lsFromFile(x) : null; };
  const lsState = (n) => !V.edits.has(n) ? '' : V.edits.get(n) === null ? 'del' : origLs(n) ? 'mod' : 'new';
  function ownLs(){
    const set = new Set(env.ownLs ? env.ownLs(V.file || null) : []);
    (V.o ? V.o.ls : []).forEach(l => { if (l.func === 'FUNC_STICKY' && l.def.a && l.def.b && l.def.a.t === '—' && l.def.b.t === '—') set.add(l.n); });
    return set;
  }
  function setEdit(n, ls){
    record('L' + n);
    const prev = V.edits.has(n) ? V.edits.get(n) : undefined, o0 = origLs(n);
    const same = ls && o0 && ED.defOf(ls) === ED.defOf(o0) && ls.func === o0.func && (ls.andsw || 'NONE') === o0.andsw && (ls.delay || 0) === o0.delay && (ls.duration || 0) === o0.duration && !!ls.persist === o0.persist;
    if (same || (ls === null && !o0)) V.edits.delete(n); else V.edits.set(n, ls);
    const r = rebuild();
    if (!r.ok){
      if (prev === undefined) V.edits.delete(n); else V.edits.set(n, prev);
      rebuild();
      env.dialog(t('mvTitle'), h('p', {text:t('mvApplyFail', {why:(r.issues || []).map(x => x.id + (x.n ? ' L' + x.n : '')).join(', ')})}));
      return false;
    }
    logAdd('info', 'L' + n + ' : ' + (ls ? ED.defOf(ls) + ' (' + ls.func + ')' : t('mvStDel')));
    return true;
  }
  /* several groups and logical switches at once, as one change (one step of Undo); all or nothing.
     e: {ls:Map n → def|null, mix:Map ch → lines, inp:Map i → lines, sf:Map i → function|null, tmr:Map i → {mode, swtch, start}|null} */
  function setMany(what, e){
    record(what); const keep = {edits:new Map(V.edits), g:copyG(V.g)}, base = V.base || {}, full = fullB();
    for (const [n, ls] of e.ls){ const o0 = origLs(n); if ((ls === null && !o0) || (ls && o0 && lsKey(ED.norm(ls)) === lsKey(ED.norm(o0)))) V.edits.delete(n); else V.edits.set(n, ls); }
    const put = (kind, key, val) => { const m = V.g[kind], had = m.has(key); if (sameG(val, grp[kind](base, key)) || (!had && val && sameG(val, grp[kind](full, key)))) m.delete(key); else m.set(key, val); };
    for (const [ch, l] of e.mix || []) put('mix', ch, l); for (const [i, l] of e.inp || []) put('inp', i, {lines:l, name:grp.inp(full, i).name}); for (const [i, f] of e.sf || []) put('sf', i, f); for (const [i, f] of e.fm || []) put('fm', i, f);
    for (const [i, x] of e.tmr || []) put('tmr', i, Object.assign({}, grp.tmr(full, i) || ED.TIMER0, x || {mode:'OFF', swtch:'NONE', start:'0'}));
    const r = rebuild(); if (r.ok){ logAdd('info', what); lkCache = null; return true; }
    V.edits = keep.edits; V.g = keep.g; rebuild(); env.dialog(t('mvTitle'), h('p', {text:t('mvApplyFail', {why:(r.issues || []).map(x => x.id + (x.key ? ' ' + x.key : '') + (x.n ? ' L' + x.n : '')).join(', ')})})); return false;
  }
  /* a trim that no longer moves the neutral: off in the flight modes that have their own (one that takes the trim of another one
     follows it), as « Connect to the model » does. → [flight modes that still trim], and the change */
  function trimUse(o, ti){ const own = o.fms.filter(f => { const x = f.trims[ti]; return x && x.kind !== 'off' && x.kind !== '3pos' && (f.n === 0 || x.kind === 'own' || x.add); }).map(f => f.n), fm = new Map(); if (!o.fms.some(f => f.n === 0)) own.unshift(0); for (const i of own){ const x = JSON.parse(JSON.stringify(curFm(i) || fmOf(null))), v = x.trim[ti] || {value:'0'}; x.trim[ti] = {value:v.value, mode:'31'}; fm.set(i, x); } return {own, fm}; }
  /* choices offered in the form, in the radio's words */
  const srcOptions = (o) => ED.srcTokens(o).map(x => Object.assign(x, {label:MR.src(x.tok, o.ctx).t}));
  const swOptions = (o, withNone) => ED.swTokens(o, withNone).map(x => Object.assign(x, {label:x.tok === 'NONE' ? t('mvAlwaysOpt') : x.tok === 'ONE' ? 'One' : MR.sw(x.tok, o.ctx).t}));
  const numIn = (v) => String(v).trim() === '' || !isFinite(+v) ? '' : String(Math.round(+v));
  const fmtTime = (x) => (x / 10).toFixed(1).replace(/\.0$/, '') + ' s';
  function pickSrc(o, val, set, id){
    const inv = /^!/.test(val || ''), base = (val || '').replace(/^!/, '');
    const opts = srcOptions(o);
    if (base && !opts.some(x => x.tok === base)) opts.unshift({tok:base, label:MR.src(base, o.ctx).t});
    const sel = h('select', {class:'mvsel', id, on:{change:() => set((cb.checked ? '!' : '') + sel.value)}}, opts.map(x => h('option', {value:x.tok, text:x.label, selected:x.tok === base})));
    const cb = h('input', {type:'checkbox', checked:inv, on:{change:() => set((cb.checked ? '!' : '') + sel.value)}});
    return h('span', {class:'mvpick'}, sel, h('label', {class:'mvinv'}, cb, t('mvInv')));
  }
  function pickSw(o, val, set, id, withNone){
    const inv = /^!/.test(val || ''), base = (val || 'NONE').replace(/^!/, '');
    const opts = swOptions(o, withNone);
    if (base && !opts.some(x => x.tok === base)) opts.unshift({tok:base, label:MR.sw(base, o.ctx).t});
    const sel = h('select', {class:'mvsel', id, on:{change:() => set((cb.checked && sel.value !== 'NONE' ? '!' : '') + sel.value)}}, opts.map(x => h('option', {value:x.tok, text:x.label, selected:x.tok === base})));
    const cb = h('input', {type:'checkbox', checked:inv, on:{change:() => set((cb.checked && sel.value !== 'NONE' ? '!' : '') + sel.value)}});
    return h('span', {class:'mvpick'}, sel, h('label', {class:'mvinv'}, cb, t('mvNot')));
  }
  function pickTime(val, set, id, extra){
    const sel = h('select', {class:'mvsel', id, on:{change:() => set(sel.value)}}, (extra || []).map(x => h('option', {value:x.v, text:x.l, selected:String(val) === x.v})),
      ED.TIMES.filter(x => x > 0).map(x => h('option', {value:String(x), text:fmtTime(x), selected:String(val) === String(x)})));
    return sel;
  }
  const FAM_TYPES = [['ofs', 'mvTyOfs'], ['comp', 'mvTyComp'], ['bool', 'mvTyBool'], ['sticky', 'mvTySticky'], ['edge', 'mvTyEdge'], ['timer', 'mvTyTimer'], ['diff', 'mvTyDiff']];
  const FAM_DEFAULT = {ofs:{func:'FUNC_VPOS', a:'Thr', b:'0'}, comp:{func:'FUNC_GREATER', a:'Thr', b:'Ail'}, bool:{func:'FUNC_AND', a:'SA0', b:'SB0'}, sticky:{func:'FUNC_STICKY', a:'SA2', b:'SA0'},
    edge:{func:'FUNC_EDGE', a:'SA2', b:'0', c:'-'}, timer:{func:'FUNC_TIMER', a:'10', b:'10'}, diff:{func:'FUNC_DIFFEGREATER', a:'Thr', b:'10'}};
  const valueRange = (a) => { const r = ED.valueRange(a); return [r[0], r[1], r[2] === 'gv' ? t('mvGvRaw') : r[2]]; };
  function draftLine(o, n, d){
    const fam = ED.FAMILY[d.func], def = MR.lsDef(d.func, ED.defOf(d), o.ctx), and = MR.sw(d.andsw || 'NONE', o.ctx);
    return {n, func:d.func, sym:MR.LS_FUNCS[d.func], def, and, delay:d.delay || 0, duration:d.duration || 0, persist:fam === 'sticky' && !!d.persist};
  }
  function lsForm(o, n, isNew){
    const d = V.form; const fam = ED.FAMILY[d.func];
    const upd = (k, v) => { d[k] = v; render(); };
    const setFam = (f) => { Object.assign(d, {c:null}, FAM_DEFAULT[f]); render(); };
    const rows = [];
    if (isNew){
      const used = new Set(o.ls.map(l => l.n)); [...V.edits.keys()].forEach(k => used.add(k));
      rows.push(h('label', {class:'mvfrow'}, h('span', {text:t('mvNumber')}), h('select', {class:'mvsel', id:'mvNum', on:{change:(e) => { V.editing = +e.target.value; render(); }}},
        Array.from({length:64}, (_, i) => i + 1).filter(k => !used.has(k) || k === n).map(k => h('option', {value:k, text:'L' + k, selected:k === n})))));
    }
    rows.push(h('label', {class:'mvfrow'}, h('span', {text:t('mvType')}), h('select', {class:'mvsel', id:'mvFam', on:{change:(e) => setFam(e.target.value)}}, FAM_TYPES.map(([f, k]) => h('option', {value:f, text:t(k), selected:f === fam})))));
    const line = [];
    if (fam === 'ofs'){
      const [lo, hi, unit] = valueRange(d.a);
      line.push(pickSrc(o, d.a, (v) => upd('a', v), 'mvA'),
        h('select', {class:'mvsel', id:'mvOp', on:{change:(e) => upd('func', e.target.value)}}, [['FUNC_VPOS', 'mvOpGt'], ['FUNC_VNEG', 'mvOpLt'], ['FUNC_VEQUAL', 'mvOpEq'], ['FUNC_VALMOSTEQUAL', 'mvOpAe'], ['FUNC_APOS', 'mvOpAgt'], ['FUNC_ANEG', 'mvOpAlt']].map(([f, k]) => h('option', {value:f, text:t(k), selected:f === d.func}))),
        h('input', {type:'number', class:'mvnum', id:'mvB', min:lo, max:hi, step:1, value:d.b, on:{change:(e) => upd('b', numIn(e.target.value))}}), h('span', {class:'mvbits', text:unit + ' (' + t('mvValueHint', {min:lo, max:hi}) + ')'}));
    } else if (fam === 'comp'){
      line.push(pickSrc(o, d.a, (v) => upd('a', v), 'mvA'), h('select', {class:'mvsel', id:'mvOp', on:{change:(e) => upd('func', e.target.value)}}, [['FUNC_GREATER', 'mvOpGt'], ['FUNC_LESS', 'mvOpLt'], ['FUNC_EQUAL', 'mvOpEq']].map(([f, k]) => h('option', {value:f, text:t(k), selected:f === d.func}))), pickSrc(o, d.b, (v) => upd('b', v), 'mvB'));
    } else if (fam === 'bool'){
      line.push(pickSw(o, d.a, (v) => upd('a', v), 'mvA'), h('select', {class:'mvsel', id:'mvOp', on:{change:(e) => upd('func', e.target.value)}}, [['FUNC_AND', 'mvAnd'], ['FUNC_OR', 'mvOr'], ['FUNC_XOR', 'mvXor']].map(([f, k]) => h('option', {value:f, text:t(k), selected:f === d.func}))), pickSw(o, d.b, (v) => upd('b', v), 'mvB'));
    } else if (fam === 'sticky'){
      line.push(h('span', {text:t('mvOnWith')}), pickSw(o, d.a, (v) => upd('a', v), 'mvA', true), h('span', {text:t('mvOffWith')}), pickSw(o, d.b, (v) => upd('b', v), 'mvB', true));
    } else if (fam === 'edge'){
      line.push(h('span', {text:t('mvWhenSw')}), pickSw(o, d.a, (v) => upd('a', v), 'mvA'), h('span', {text:t('mvReleasedAfter')}), pickTime(d.b, (v) => upd('b', v), 'mvB', [{v:'0', l:'0 s'}]),
        h('span', {text:t('mvAndBefore')}), pickTime(d.c, (v) => upd('c', v), 'mvC', [{v:'-', l:t('mvNoUpper')}, {v:'<', l:t('mvNoRelease')}]));
    } else if (fam === 'timer'){
      line.push(h('span', {text:t('mvOnFor')}), pickTime(d.a, (v) => upd('a', v), 'mvA'), h('span', {text:t('mvOffFor')}), pickTime(d.b, (v) => upd('b', v), 'mvB'));
    } else if (fam === 'diff'){
      line.push(pickSrc(o, d.a, (v) => upd('a', v), 'mvA'), h('select', {class:'mvsel', id:'mvOp', on:{change:(e) => upd('func', e.target.value)}}, [['FUNC_DIFFEGREATER', 'mvOpDiff'], ['FUNC_ADIFFEGREATER', 'mvOpAdiff']].map(([f, k]) => h('option', {value:f, text:t(k), selected:f === d.func}))),
        h('input', {type:'number', class:'mvnum', id:'mvB', min:-100, max:100, step:1, value:d.b, on:{change:(e) => upd('b', numIn(e.target.value))}}), h('span', {class:'mvbits', text:'%'}));
    }
    rows.push(h('div', {class:'mvfline'}, line));
    const secs = (v) => Math.max(0, Math.min(255, Math.round(+v * 10)));
    rows.push(h('div', {class:'mvfline'}, h('span', {text:t('mvAlsoIf')}), pickSw(o, d.andsw || 'NONE', (v) => upd('andsw', v), 'mvAnd', true)));
    rows.push(h('div', {class:'mvfline'}, h('label', {class:'mvfrow'}, h('span', {text:t('mvDelayL')}), h('input', {type:'number', class:'mvnum', id:'mvDelay', min:0, max:25.5, step:0.1, value:(d.delay || 0) / 10, on:{change:(e) => upd('delay', secs(e.target.value))}})),
      h('label', {class:'mvfrow'}, h('span', {text:t('mvDurL')}), h('input', {type:'number', class:'mvnum', id:'mvDur', min:0, max:25.5, step:0.1, value:(d.duration || 0) / 10, on:{change:(e) => upd('duration', secs(e.target.value))}})),
      fam === 'sticky' ? h('label', {class:'mvinv'}, h('input', {type:'checkbox', id:'mvPersist', checked:!!d.persist, on:{change:(e) => upd('persist', e.target.checked)}}), t('mvPersistL')) : null));
    const probs = ED.problems(Object.assign({andsw:'NONE', delay:0, duration:0}, d));
    let preview = null;
    try { const tx = lsText(draftLine(o, n, d)); preview = h('div', {class:'mvpreview'}, h('b', {text:t('mvSentence') + CL()}), 'L' + n + ' = ', tx.main, tx.extra.length ? h('small', {}, ' — ', tx.extra.map((e, i) => [i ? ', ' : '', e])) : null); } catch (e) {}
    const lua = ownLs().has(n) ? h('p', {class:'mvwarn', text:t('mvLuaWarn')}) : null;
    return card('ls:' + n, [h('b', {text:isNew ? t('mvAddTitle') : 'L' + n})], lua, rows, preview,
      probs.length ? h('p', {class:'mvwarn', id:'mvProbs', text:t('mvPartBad', {list:probs.map(x => t('mvPart_' + x)).join(', ')})}) : null,
      h('div', {class:'mvbtns'}, h('button', {class:'btn pri', id:'mvFormOk', disabled:!!probs.length, on:{click:() => { if (setEdit(n, Object.assign({andsw:'NONE', delay:0, duration:0}, d))){ V.editing = null; V.form = null; V.focus = 'ls:' + n; render(); } }}}, t('mvOk')),
        h('button', {class:'btn', id:'mvFormCancel', on:{click:() => { V.editing = null; V.form = null; render(); }}}, t('mvCancel'))));
  }
  function startEdit(n, isNew){
    const o = V.o, l = o.ls.find(x => x.n === n);
    V.form = l ? ED.lsFromFile(l.raw) : Object.assign({andsw:'NONE', delay:0, duration:0}, FAM_DEFAULT.ofs);
    V.editing = n; V.isNew = !!isNew; render();
  }
  async function delLs(n){
    const u = usedBy(V.o, 'ls', n);
    const body = h('div', {}, h('p', {text:t('mvDelQ', {n})}), u.length ? h('p', {class:'mvwarn', text:t('mvDelUsed', {n, list:u.map(x => x.t).join(', ')})}) : null);
    const ok = await env.dialog(t('mvDelQ', {n}), body, [{l:t('mvCancel'), v:false}, {l:u.length ? t('mvDelBtnQ') : t('mvDelBtn'), v:true, pri:true, danger:true}]);
    if (ok){ setEdit(n, null); render(); }
  }
  /* the review of every change, then the saving */
  function sentenceOf(o, ls, n){ if (!ls) return t('mvNone2'); const tx = lsText(draftLine(o, n, ls)); return h('span', {}, tx.main, tx.extra.length ? h('small', {}, ' — ', tx.extra.map((e, i) => [i ? ', ' : '', e])) : null); }
  /* ---------- mixes, inputs, outputs, curves: forms in plain words (step 5) ---------- */
  const cp = (x) => JSON.parse(JSON.stringify(x == null ? null : x));
  const canSections = () => !!(V.o && V.o.read.known && /^2\.12\./.test(V.o.read.version || ''));
  /* a value that is a number or a global variable; file forms: "25", "gv(0)", "!gv(0)" (w_sourceNumVal) or "GV1", "-GV1" (in_write_weight) */
  function parseNum(v){
    const s = String(v == null ? '0' : v), m = /^([-!]?)(?:gv\((\d+)\)|GV(\d+))$/.exec(s);
    if (m) return {gv:(m[2] != null ? +m[2] : +m[3] - 1), neg:!!m[1]};
    return {num:+s || 0};
  }
  const fmtNum = (p, style) => p.gv == null ? String(p.num) : style === 'GV' ? (p.neg ? '-' : '') + 'GV' + (p.gv + 1) : (p.neg ? '!' : '') + 'gv(' + p.gv + ')';
  function pickNum(o, val, set, id, lo, hi, opt){
    opt = opt || {}; const scale = opt.scale || 1, base = opt.base || 0, step = opt.step || 1;
    const p = parseNum(val), nGv = o.gvars.length || 9;
    const mode = h('select', {class:'mvsel', id:id + 'm', on:{change:() => { const v = mode.value; if (v === 'n') set(String(Math.round(lo * scale + base > 0 ? lo * scale + base : base))); else { const [neg, g] = v.split(':'); set(fmtNum({gv:+g, neg:neg === '-'}, opt.style)); } }}},
      h('option', {value:'n', text:t('mvValue'), selected:p.gv == null}),
      opt.noGv ? null : [...Array(nGv).keys()].map(g => [h('option', {value:'+:' + g, text:'GV' + (g + 1) + (o.ctx.gvNames[g] ? ' ' + o.ctx.gvNames[g] : ''), selected:p.gv === g && !p.neg}), h('option', {value:'-:' + g, text:'−GV' + (g + 1), selected:p.gv === g && p.neg})]));
    const num = p.gv == null ? h('input', {type:'number', class:'mvnum', id, min:lo, max:hi, step, value:((p.num - base) / scale), on:{change:(e) => { const x = String(e.target.value).trim(); set(x === '' || !isFinite(+x) ? '' : String(Math.round(+x * scale + base))); }}}) : null;
    return h('span', {class:'mvpick'}, opt.noGv ? null : mode, num, num ? h('span', {class:'mvbits', text:(opt.unit || '') + ' (' + t('mvValueHint', {min:lo, max:hi}) + ')'}) : null);
  }
  function pickFm(o, bits, set, id){
    const s = String(bits || '000000000').padEnd(9, '0').split('');
    const fms = o.fms.map(f => f.n);
    return h('span', {class:'mvpick', id}, fms.map(n => h('label', {class:'mvinv'}, h('input', {type:'checkbox', 'data-fm':n, checked:s[n] !== '1', on:{change:(e) => { s[n] = e.target.checked ? '0' : '1'; set(s.join('')); }}}), 'FM' + n + (o.fms.find(f => f.n === n).name ? ' ' + o.fms.find(f => f.n === n).name : ''))));
  }
  const FUNCS = ['x>0', 'x<0', '|x|', 'f>0', 'f<0', '|f|'];
  function pickCurve(o, c, set, id){
    c = c ? cp(c) : {type:'0', value:'0'};
    const ty = +c.type, p = parseNum(c.value), curves = ED.curvesFrom(V.base || {});
    const none = (ty === 0 || ty === 1) && p.gv == null && !p.num;
    const typeSel = h('select', {class:'mvsel', id, on:{change:() => { const v = typeSel.value; set(v === 'none' ? {type:'0', value:'0'} : v === '2' ? {type:'2', value:'1'} : v === '3' ? {type:'3', value:'1'} : {type:v, value:'0'}); }}},
      [['none', 'mvCvNone'], ['0', 'mvCvDiff'], ['1', 'mvCvExpo'], ['2', 'mvCvFunc'], ['3', 'mvCvCustom']].map(([v, k]) => h('option', {value:v, text:t(k), selected:none ? v === 'none' : String(ty) === v})));
    let val = null;
    if (!none && (ty === 0 || ty === 1)) val = pickNum(o, c.value, (v) => set({type:String(ty), value:v}), id + 'v', -100, 100, {unit:'%'});
    else if (ty === 2) val = h('select', {class:'mvsel', id:id + 'v', on:{change:(e) => set({type:'2', value:e.target.value})}}, FUNCS.map((f, i) => h('option', {value:String(i + 1), text:f, selected:+c.value === i + 1})));
    else if (ty === 3){
      const n = Math.abs(+c.value || 1), inv = +c.value < 0;
      const sel = h('select', {class:'mvsel', id:id + 'v', on:{change:() => set({type:'3', value:String((cb.checked ? -1 : 1) * +sel.value)})}}, curves.map(x => h('option', {value:String(x.n), text:'CV' + x.n + (x.name ? ' ' + x.name : '') + (x.used ? '' : ' · ' + t('mvCvEmpty')), selected:x.n === n})));
      const cb = h('input', {type:'checkbox', checked:inv, on:{change:() => set({type:'3', value:String((cb.checked ? -1 : 1) * +sel.value)})}});
      val = h('span', {class:'mvpick'}, sel, h('label', {class:'mvinv'}, cb, t('mvInv')));
    }
    return h('span', {class:'mvpick'}, typeSel, val);
  }
  const nameOk = (v, max) => typeof v === 'string' && v.length <= max && /^[A-Za-z0-9 _\-.,+*#!?:/()&<>=]*$/.test(v);
  function pickName(val, set, id, max){
    return h('span', {class:'mvpick'}, h('input', {type:'text', class:'mvtxt', id, maxlength:max, value:val || '', on:{input:(e) => set(e.target.value)}}), h('span', {class:'mvbits', text:t('mvNameMax', {n:max})}));
  }
  const fieldMax = (sec, name) => { try { const top = Y.fields(V.o.read.rootIdx).find(f => f[1] === sec), ef = Y.fields(top[3]), f = ef.find(x => x[1] === name); return f ? +f[2] : 6; } catch (e) { return 6; } };
  const inRange = (v, lo, hi) => { const p = parseNum(v); return p.gv != null ? true : /^-?\d+$/.test(String(v)) && p.num >= lo && p.num <= hi; };
  const isSrc = (v) => !!v && String(v).replace(/^!/, '') !== 'NONE';
  /* problems of a line, by field (empty = can be confirmed) */
  function lineProblems(kind, x){
    const out = [];
    if (!isSrc(x.srcRaw)) out.push('src');
    const W = kind === 'mix' ? 500 : 100;
    if (!inRange(x.weight, -W, W)) out.push('weight');
    if (!inRange(x.offset, -W, W)) out.push('offset');
    if (x.curve && (+x.curve.type === 0 || +x.curve.type === 1) && !inRange(x.curve.value, -100, 100)) out.push('curve');
    if (kind === 'mix') for (const k of ['delayUp', 'delayDown', 'speedUp', 'speedDown']) if (!/^\d+$/.test(String(x[k])) || +x[k] > 250) out.push(k);
    if (!nameOk(x.name || '', fieldMax(kind === 'mix' ? 'mixData' : 'expoData', 'name'))) out.push('name');
    return out;
  }
  const MIX0 = (ch) => ({destCh:String(ch), srcRaw:'NONE', carryTrim:'0', mixWarn:'0', mltpx:'ADD', delayPrec:'0', speedPrec:'0', flightModes:'000000000', weight:'100', offset:'0', swtch:'NONE', delayUp:'0', delayDown:'0', speedUp:'0', speedDown:'0', name:''});
  const INP0 = (n) => ({mode:'3', scale:'0', trimSource:'0', srcRaw:'NONE', weight:'100', offset:'0', swtch:'NONE', curve:{type:'1', value:'0'}, chn:String(n), flightModes:'000000000', name:''});
  const curMix = (ch) => V.g.mix.has(ch) ? V.g.mix.get(ch) : grp.mix(V.base || {}, ch);
  const curInp = (n) => V.g.inp.has(n) ? V.g.inp.get(n) : grp.inp(V.base || {}, n);
  const curOut = (ch) => V.g.out.has(ch) ? V.g.out.get(ch) : grp.out(V.base || {}, ch);
  const curCur = (n) => V.g.cur.has(n) ? V.g.cur.get(n) : grp.cur(V.base || {}, n);
  const gState = (kind, key) => V.g[kind].has(key) ? 'mod' : '';
  /* the form of a mixer line or an input line */
  function lineForm(o, kind, key, idx){
    const F = V.gform, x = F.obj, upd = (k, v) => { x[k] = v; render(); };
    const probs = lineProblems(kind, x);
    const row = (label, ...kids) => h('div', {class:'mvfline'}, h('span', {class:'mvflab', text:label}), kids);
    const rows = [];
    if (kind === 'mix'){
      rows.push(row(t('mvFCh'), h('select', {class:'mvsel', id:'mfCh', on:{change:(e) => upd('destCh', e.target.value)}}, [...Array(32).keys()].map(c => h('option', {value:String(c), text:'CH' + (c + 1) + (o.ctx.chNames[c] ? ' ' + o.ctx.chNames[c] : ''), selected:+x.destCh === c})))));
      rows.push(row(t('mvFOp'), h('select', {class:'mvsel', id:'mfOp', on:{change:(e) => upd('mltpx', e.target.value)}}, [['ADD', 'mvOpAdd'], ['MUL', 'mvOpMul'], ['REPL', 'mvOpRepl']].map(([v, k]) => h('option', {value:v, text:t(k), selected:x.mltpx === v})))));
    } else {
      rows.push(row(t('mvFIn'), h('select', {class:'mvsel', id:'mfIn', on:{change:(e) => { upd('chn', e.target.value); }}}, [...Array(32).keys()].map(n => h('option', {value:String(n), text:'I' + (n + 1) + (o.ctx.inputs[n] ? ' ' + o.ctx.inputs[n] : ''), selected:+x.chn === n})))));
      rows.push(row(t('mvFInName'), pickName(F.inName, (v) => { F.inName = v; }, 'mfInName', fieldMax('inputNames', 'val'))));
    }
    rows.push(row(t('mvFSrc'), pickSrc(o, x.srcRaw === 'NONE' ? '' : x.srcRaw, (v) => upd('srcRaw', v), 'mfSrc')));
    const W = kind === 'mix' ? 500 : 100;
    rows.push(row(t('mvFWeight'), pickNum(o, x.weight, (v) => upd('weight', v), 'mfW', -W, W, {unit:'%'})));
    rows.push(row(t('mvFOffset'), pickNum(o, x.offset, (v) => upd('offset', v), 'mfO', -W, W, {unit:'%'})));
    rows.push(row(t('mvFCurve'), pickCurve(o, x.curve, (v) => upd('curve', v), 'mfCv')));
    if (kind === 'inp'){
      rows.push(row(t('mvFSide'), h('select', {class:'mvsel', id:'mfSide', on:{change:(e) => upd('mode', e.target.value)}}, [['3', 'mvSideBoth'], ['2', 'mvSidePos'], ['1', 'mvSideNeg']].map(([v, k]) => h('option', {value:v, text:t(k), selected:String(x.mode) === v})))));
      const trims = [['1', t('mvTrimNone2')], ['0', t('mvTrimStick')]].concat(['Rud', 'Ele', 'Thr', 'Ail'].map((n, i) => [String(-(i + 1)), t('mvTrimOf', {n})]));
      rows.push(row(t('mvFTrim'), h('select', {class:'mvsel', id:'mfTrim', on:{change:(e) => upd('trimSource', e.target.value)}}, trims.map(([v, l]) => h('option', {value:v, text:l, selected:String(x.trimSource) === v})))));
    }
    rows.push(row(t('mvFSw'), pickSw(o, x.swtch || 'NONE', (v) => upd('swtch', v), 'mfSw', true)));
    if (o.fms.length > 1) rows.push(row(t('mvFFm'), pickFm(o, x.flightModes, (v) => upd('flightModes', v), 'mfFm')));
    if (kind === 'mix'){
      rows.push(row(t('mvFTrimMix'), h('label', {class:'mvinv'}, h('input', {type:'checkbox', id:'mfCarry', checked:String(x.carryTrim) === '0', on:{change:(e) => upd('carryTrim', e.target.checked ? '0' : '1')}}), t('mvFTrimMixL'))));
      const sec = (k, prec) => h('input', {type:'number', class:'mvnum', id:'mf' + k, min:0, max:prec ? 2.5 : 25, step:prec ? 0.01 : 0.1, value:(+x[k] || 0) / (prec ? 100 : 10), on:{change:(e) => upd(k, String(Math.max(0, Math.round(+e.target.value * (prec ? 100 : 10)))))}});
      rows.push(row(t('mvFDelay'), '↑', sec('delayUp', +x.delayPrec), '↓', sec('delayDown', +x.delayPrec), h('span', {class:'mvbits', text:'s'})));
      rows.push(row(t('mvFSlow'), '↑', sec('speedUp', +x.speedPrec), '↓', sec('speedDown', +x.speedPrec), h('span', {class:'mvbits', text:'s'})));
      rows.push(row(t('mvFWarn'), h('select', {class:'mvsel', id:'mfWarn', on:{change:(e) => upd('mixWarn', e.target.value)}}, ['0', '1', '2', '3'].map(v => h('option', {value:v, text:v === '0' ? t('mvWarnNone') : t('mvWarnN', {n:v}), selected:String(x.mixWarn) === v})))));
    }
    rows.push(row(t('mvFName'), pickName(x.name, (v) => { x.name = v; }, 'mfName', fieldMax(kind === 'mix' ? 'mixData' : 'expoData', 'name'))));
    const done = () => {
      const p2 = lineProblems(kind, x); if (p2.length) return render();
      if (kind === 'mix'){
        const from = key, to = +x.destCh, a = cp(curMix(from));
        if (idx >= 0 && from !== to){ a.splice(idx, 1); if (!setGroup('mix', from, a)) return; const b = cp(curMix(to)); b.push(cp(x)); if (!setGroup('mix', to, b)) return; }
        else if (idx >= 0){ a[idx] = cp(x); if (!setGroup('mix', from, a)) return; }
        else { const b = cp(curMix(to)); b.push(cp(x)); if (!setGroup('mix', to, b)) return; }   /* a new line goes to the channel chosen in the form */
        V.focus = 'ch:' + to;
      } else {
        const from = key, to = +x.chn, a = cp(curInp(from));
        if (!nameOk(F.inName || '', fieldMax('inputNames', 'val'))) return render();
        if (idx >= 0 && from !== to){ a.lines.splice(idx, 1); if (!setGroup('inp', from, a)) return; const b = cp(curInp(to)); b.lines.push(cp(x)); b.name = b.name || F.inName || ''; if (!setGroup('inp', to, b)) return; }
        else if (idx >= 0){ a.lines[idx] = cp(x); a.name = F.inName || ''; if (!setGroup('inp', from, a)) return; }
        else { const b = cp(curInp(to)); b.lines.push(cp(x)); b.name = F.inName || ''; if (!setGroup('inp', to, b)) return; }
        V.focus = 'in:' + to;
      }
      V.gform = null; render();
    };
    return h('div', {class:'mvcard mvform', id:'mvGForm'}, h('div', {class:'mvct'}, h('b', {text:idx >= 0 ? t('mvFEdit') : kind === 'mix' ? t('mvAddMix') : t('mvAddIn')})), rows,
      probs.length ? h('p', {class:'mvwarn', id:'mvProbs', text:t('mvPartBad', {list:probs.map(p => t('mvP_' + p)).join(', ')})}) : null,
      h('div', {class:'mvbtns'}, h('button', {class:'btn pri', id:'mvFormOk', disabled:!!probs.length, on:{click:done}}, t('mvOk')), h('button', {class:'btn', id:'mvFormCancel', on:{click:() => { V.gform = null; render(); }}}, t('mvCancel'))));
  }
  /* buttons under a line, in Edit mode */
  function lineActs(kind, key, i, n){
    if (!V.edit || !canSections()) return null;
    const busy = isBusy();
    const lines = () => cp(kind === 'mix' ? curMix(key) : curInp(key));
    const put = (v) => { setGroup(kind, key, v); render(); };
    return h('div', {class:'mvbtns'},
      h('button', {class:'btn', 'data-gedit':kind + ':' + key + ':' + i, 'data-wait':busy, on:{click:() => { const a = lines(); V.gform = {kind, key, idx:i, obj:cp(kind === 'mix' ? a[i] : a.lines[i]), inName:kind === 'inp' ? a.name : ''}; render(); }}}, t('mvEditBtn')),
      h('button', {class:'btn', 'data-gdel':kind + ':' + key + ':' + i, 'data-wait':busy, on:{click:() => { const a = lines(); if (kind === 'mix') a.splice(i, 1); else a.lines.splice(i, 1); put(a); }}}, t('mvDelBtn')),
      h('button', {class:'btn', 'data-gup':kind + ':' + key + ':' + i, disabled:i === 0, 'data-wait':busy, title:t('mvUp'), on:{click:() => { const a = lines(), L = kind === 'mix' ? a : a.lines; [L[i - 1], L[i]] = [L[i], L[i - 1]]; put(a); }}}, '↑'),
      h('button', {class:'btn', 'data-gdown':kind + ':' + key + ':' + i, disabled:i === n - 1, 'data-wait':busy, title:t('mvDown'), on:{click:() => { const a = lines(), L = kind === 'mix' ? a : a.lines; [L[i + 1], L[i]] = [L[i], L[i + 1]]; put(a); }}}, '↓'));
  }
  function groupActs(kind, key){
    if (!V.edit || !canSections()) return null;
    const busy = isBusy();
    return h('div', {class:'mvbtns'},
      h('button', {class:'btn', 'data-gadd':kind + ':' + key, 'data-wait':busy, on:{click:() => { V.gform = {kind, key, idx:-1, obj:kind === 'mix' ? MIX0(key) : INP0(key), inName:kind === 'inp' ? curInp(key).name : ''}; render(); }}}, kind === 'mix' ? t('mvAddMix') : t('mvAddIn')),
      V.g[kind].has(key) ? h('button', {class:'btn', 'data-gundo':kind + ':' + key, 'data-wait':busy, on:{click:() => { setGroup(kind, key, undefined); render(); }}}, t('mvUndoBtn')) : null);
  }
  /* outputs */
  const OUT0 = () => ({min:'0', max:'0', ppmCenter:'0', offset:'0', symetrical:'0', revert:'0', curve:'0', name:''});
  function outProblems(x){
    const L = +((V.o.model || {}).extendedLimits) ? 1500 : 1000, out = [];
    const num = (v) => parseNum(v);
    const mn = num(x.min), mx = num(x.max), of = num(x.offset);
    if (mn.gv == null && !(/^-?\d+$/.test(x.min) && mn.num - 1000 >= -L && mn.num - 1000 <= 0)) out.push('min');
    if (mx.gv == null && !(/^-?\d+$/.test(x.max) && mx.num + 1000 >= 0 && mx.num + 1000 <= L)) out.push('max');
    if (of.gv == null && !(/^-?\d+$/.test(x.offset) && Math.abs(of.num) <= 1000)) out.push('offset');
    if (!/^-?\d+$/.test(x.ppmCenter) || Math.abs(+x.ppmCenter) > 500) out.push('ppm');
    if (!nameOk(x.name || '', fieldMax('limitData', 'name'))) out.push('name');
    return out;
  }
  function outForm(o, ch){
    const F = V.gform, x = F.obj, upd = (k, v) => { x[k] = v; render(); };
    const ext = +((V.o.model || {}).extendedLimits) ? 150 : 100, probs = outProblems(x);
    const row = (label, ...kids) => h('div', {class:'mvfline'}, h('span', {class:'mvflab', text:label}), kids);
    const done = () => { if (outProblems(x).length) return render(); const v = ED.structZero(outFields(), x) ? null : cp(x); if (!setGroup('out', ch, v)) return; V.gform = null; V.focus = 'out:' + (ch + 1); render(); };
    return h('div', {class:'mvcard mvform', id:'mvGForm'}, h('div', {class:'mvct'}, h('b', {text:'CH' + (ch + 1)})),
      row(t('mvFName'), pickName(x.name, (v) => { x.name = v; }, 'ofName', fieldMax('limitData', 'name'))),
      row(t('mvFMin'), pickNum(o, x.min, (v) => upd('min', v), 'ofMin', -ext, 0, {scale:10, base:1000, step:0.1, unit:'%', style:'GV'})),
      row(t('mvFMax'), pickNum(o, x.max, (v) => upd('max', v), 'ofMax', 0, ext, {scale:10, base:-1000, step:0.1, unit:'%', style:'GV'})),
      row(t('mvFSub'), pickNum(o, x.offset, (v) => upd('offset', v), 'ofSub', -100, 100, {scale:10, step:0.1, unit:'%', style:'GV'})),
      row(t('mvFPpm'), h('input', {type:'number', class:'mvnum', id:'ofPpm', min:1000, max:2000, step:1, value:1500 + (+x.ppmCenter || 0), on:{change:(e) => upd('ppmCenter', String(Math.round(+e.target.value) - 1500))}}), h('span', {class:'mvbits', text:'µs (1000 – 2000)'})),
      row('', h('label', {class:'mvinv'}, h('input', {type:'checkbox', id:'ofSym', checked:x.symetrical === '1', on:{change:(e) => upd('symetrical', e.target.checked ? '1' : '0')}}), t('mvFSym'))),
      row('', h('label', {class:'mvinv'}, h('input', {type:'checkbox', id:'ofRev', checked:x.revert === '1', on:{change:(e) => upd('revert', e.target.checked ? '1' : '0')}}), t('mvFRev'))),
      probs.length ? h('p', {class:'mvwarn', id:'mvProbs', text:t('mvPartBad', {list:probs.map(p => t('mvP_' + p)).join(', ')})}) : null,
      h('div', {class:'mvbtns'}, h('button', {class:'btn pri', id:'mvFormOk', disabled:!!probs.length, on:{click:done}}, t('mvOk')), h('button', {class:'btn', id:'mvFormCancel', on:{click:() => { V.gform = null; render(); }}}, t('mvCancel'))));
  }
  const outFields = () => { const top = Y.fields(V.o.read.rootIdx).find(f => f[1] === 'limitData'); return Y.fields(top[3]); };
  /* pots / sliders (radio.yml potsConfig, labels of the radio) and trims, with what uses them */
  const POT_T = {none:'mvPotNone', without_detent:'mvPotPot', with_detent:'mvPotDet', slider:'mvPotSl', multipos_switch:'mvPotMp', axis_x:'mvPotAxis', axis_y:'mvPotAxis', switch:'mvPotSw'};
  function rawUses(o, tok){
    const out = [], re = new RegExp('(^|[^A-Za-z0-9])!?' + tok + '([^A-Za-z0-9]|$)');
    for (const m of o.mixes) if (re.test(String(m.raw && m.raw.srcRaw || ''))) out.push('CH' + (m.ch + 1));
    for (const x of o.inputs) if (re.test(String(x.raw && x.raw.srcRaw || ''))) out.push('I' + (x.input + 1));
    for (const l of o.ls) if (re.test(String(l.raw && l.raw.def || ''))) out.push('L' + l.n);
    for (const f of o.sfs) if (re.test(String(f.raw && f.raw.def || ''))) out.push('SF' + f.n);
    return [...new Set(out)];
  }
  const swwTxt = (p) => !p || p === 'none' ? t('mvSwwNone') : pick(t('mvSwPos'), p);
  let rdMem = null;   /* asked for every switch and pot: read once per radio.yml */
  const radioEditable = () => { if (!V.radioOrig) return false; if (!rdMem || rdMem.t !== V.radioOrig) rdMem = {t:V.radioOrig, v:radioRead()}; return rdMem.v; };
  const radioRead = () => { try { const R = Y.read(V.radioOrig, {kind:'radio'}); return !!(R.known && /^2\.12\./.test(R.version || '') && !Y.serious(R.issues).length); } catch (e) { return false; } };
  /* the name of a switch or a pot, as the radio shows it (radio.yml) */
  function nameLine(k){
    if (!nameLine.m || nameLine.t !== V.radioText){ nameLine.t = V.radioText; nameLine.m = grpR(radioObj(V.radioText), 3); }
    const v = nameLine.m;
    return h('div', {class:'mvfline'}, h('span', {class:'mvflab', text:t('mvNameL')}), h('input', {class:'mvtxt', style:'width:5rem', maxlength:3, value:v[k] || '', 'data-hwname':k, disabled:isBusy(), on:{change:(e) => { const n = e.target.value.trim(); if (!ED.validSetting(ED.NAME3, n)){ toast(t('mvNameBad')); e.target.value = v[k] || ''; return; } setRadioGroup(3, Object.assign({}, v, {[k]:n})); render(); }}}), h('span', {class:'mvbits', text:t('mvNameH')}));
  }
  function potsAndTrims(o){
    const pc = (o.radio && o.radio.potsConfig) || {};
    const pots = Object.keys(pc).length ? Object.keys(pc) : (T.sim ? T.sim.model.pots : ['P1', 'P2']);
    const lab = (k) => o.ctx.potLabel ? o.ctx.potLabel(k) : k;
    const potCards = pots.map(k => { const c = pc[k] || {}, u = rawUses(o, k);
      return card('pot:' + k, [h('b', {text:lab(k)}), c.name ? ' ' + c.name : '', lab(k) !== k ? h('small', {text:' (' + k + ')'}) : null],
        h('div', {}, c.type ? t(POT_T[c.type] || 'mvPotPot') : t('mvPotUnknown')), V.edit && canSections() && radioEditable() && pc[k] ? nameLine(k) : null, c.inv && +c.inv ? h('div', {class:'mvbits', text:t('mvPotInv')}) : null,
        h('div', {class:'mvbits', text:u.length ? t('mvUsedBy2', {list:u.join(', ')}) : t('mvPotUnused')})); });
    const TR = TR_NAMES;
    const trimCards = TR.map((nm, ti) => {
      const st = o.fms.map(f => { const x = f.trims[ti]; if (!x) return null; return 'FM' + f.n + ' ' + (x.kind === 'off' ? t('mvTrimNone') : x.kind === '3pos' ? t('mvTrim3pos') : (x.kind === 'own' ? t('mvTrimOwn') : t('mvTrimFrom', {n:x.fm})) + (x.add ? t('mvTrimAdd') : '') + (x.kind === 'own' || x.add ? ' = ' + x.value : '')); }).filter(Boolean);
      const u = [...new Set([...rawUses(o, 'T' + (ti + 1)), ...rawUses(o, MR.TRIM_SW[ti * 2]), ...rawUses(o, MR.TRIM_SW[ti * 2 + 1])])];
      return card('trim:' + ti, [h('b', {text:t('mvTrimCard', {s:nm})}), h('small', {text:' · ' + t('mvTrimPlace', {n:trimPlace(ti)})})], h('div', {class:'mvbits', text:st.join(' · ')}), u.length ? h('div', {class:'mvbits', text:t('mvUsedBy2', {list:u.join(', ')})}) : null);
    });
    return [h('h3', {class:'mvh3', text:t('mvPotsH')}), h('p', {class:'help', text:t('mvPotsHelp')}), potCards, h('h3', {class:'mvh3', text:t('mvTrimsH')}), trimCards];
  }
  /* ---------- flight modes (step 6) ---------- */
  const curFm = (i) => V.g.fm.has(i) ? (V.g.fm.get(i) || fmOf(null)) : grp.fm(fullB(), i);
  const curGv = (g) => V.g.gv.has(g) ? V.g.gv.get(g) : grp.gv(V.base || {}, g);
  const gvCount = () => { try { const f = Y.fields(V.o.read.rootIdx).find(x => x[1] === 'gvars'); return f ? +f[2] : 9; } catch (e) { return 9; } };
  const trimCount = (o) => Math.max(4, ...o.fms.map(f => f.trims.filter(x => x.i < 8 && (x.mode || x.value)).map(x => x.i + 1)).flat(), 0);
  const trimMax = () => +((V.o.model || {}).extendedTrims) ? 512 : 128;
  const TRIM_LABEL = ['Rud', 'Ele', 'Thr', 'Ail', 'T5', 'T6', 'T7', 'T8'];
  /* the modes a trim can take in flight mode i (model_flightmodes.cpp): off, 3 positions, own trim, the trim of another
     mode, the trim of another mode with an offset of its own */
  function trimModes(i){
    const out = [['31', t('mvTrimNone')], ['18', t('mvTrim3pos')], [String(2 * i), t('mvTrimOwn')]];
    if (i > 0) for (let k = 0; k < N_FM; k++) if (k !== i){ out.push([String(2 * k), t('mvTrimFrom', {n:k})]); out.push([String(2 * k + 1), t('mvTrimFrom', {n:k}) + ' ' + t('mvTrimPlus')]); }
    return out;
  }
  function fmProblems(i, x){
    const out = [];
    if (!nameOk(x.name || '', fieldMax('flightModeData', 'name'))) out.push('name');
    for (const k of ['fadeIn', 'fadeOut']) if (!/^\d+$/.test(String(x[k])) || +x[k] > 250) out.push(k);
    const M = trimMax();
    for (const v of Object.values(x.trim || {})) if (!/^-?\d+$/.test(String(v.value)) || Math.abs(+v.value) > M) out.push('trim');
    return [...new Set(out)];
  }
  async function delFm(o, i){
    const u = usedBy(o, 'fm', i);
    if (!(await env.dialog(t('mvTitle'), [h('p', {text:t('mvFmDelQ', {n:i})}), h('p', {class:'help', text:t('mvFmDelNote')}), u.length ? h('p', {class:'mvwarn', text:t('mvFmUsed', {n:i, list:u.map(x => x.t).join(', ')})}) : null],
      [{l:t('mvCancel'), v:false}, {l:t('mvDelBtnQ'), v:true, pri:true}]))) return;
    setGroup('fm', i, null); render();
  }
  function fmForm(o, i){
    const F = V.gform, x = F.obj, upd = (k, v) => { x[k] = v; render(); };
    const probs = fmProblems(i, x), M = trimMax();
    const row = (label, ...kids) => h('div', {class:'mvfline'}, h('span', {class:'mvflab', text:label}), kids);
    const sec = (k) => h('input', {type:'number', class:'mvnum', id:'ff' + k, min:0, max:25, step:0.1, value:(+x[k] || 0) / 10, on:{change:(e) => upd(k, String(Math.max(0, Math.round(+e.target.value * 10))))}});
    const trimRow = (ti) => {
      const v = (x.trim || {})[ti] || {value:'0', mode:'0'}, mode = String(+v.mode || 0);
      const setT = (m, val) => { x.trim = x.trim || {}; x.trim[ti] = {value:String(val), mode:String(m)}; render(); };
      const showVal = (i === 0 && mode !== '18' && mode !== '31') || (+mode !== 31 && +mode !== 18 && ((+mode & 1) || (+mode >> 1) === i));
      return row(TRIM_LABEL[ti] || 'T' + (ti + 1),
        h('select', {class:'mvsel', id:'ffT' + ti, on:{change:(e) => setT(e.target.value, v.value || 0)}}, trimModes(i).map(([m, l]) => h('option', {value:m, text:l, selected:m === mode}))),
        showVal ? h('input', {type:'number', class:'mvnum', id:'ffV' + ti, min:-M, max:M, step:1, value:+v.value || 0, on:{change:(e) => setT(mode, String(Math.round(+e.target.value) || 0))}}) : null,
        showVal ? h('span', {class:'mvbits', text:t('mvValueHint', {min:-M, max:M})}) : null);
    };
    const done = () => {
      if (fmProblems(i, x).length) return render();
      const v = fmOf(x); if (i === 0) v.swtch = 'NONE';
      if (!setGroup('fm', i, v)) return;
      V.gform = null; V.focus = 'fm:' + i; render();
    };
    return h('div', {class:'mvcard mvform', id:'mvGForm'}, h('div', {class:'mvct'}, h('b', {text:'FM' + i}), i === 0 ? ' · ' + t('mvFm0') : ''),
      row(t('mvFName'), pickName(x.name, (v) => { x.name = v; }, 'ffName', fieldMax('flightModeData', 'name'))),
      i > 0 ? row(t('mvFSw'), pickSw(o, x.swtch || 'NONE', (v) => upd('swtch', v), 'ffSw', true)) : null,
      i > 0 && (x.swtch || 'NONE') === 'NONE' ? h('p', {class:'mvwarn', id:'ffNoSw', text:t('mvFmNoSw')}) : null,
      row(t('mvFFadeIn'), sec('fadeIn'), h('span', {class:'mvbits', text:'s (0 – 25)'})),
      row(t('mvFFadeOut'), sec('fadeOut'), h('span', {class:'mvbits', text:'s (0 – 25)'})),
      h('div', {class:'mvct'}, h('b', {text:t('mvTrims')})),
      [...Array(trimCount(o)).keys()].map(trimRow),
      h('p', {class:'help', text:t('mvFmTrimHelp')}),
      probs.length ? h('p', {class:'mvwarn', id:'mvProbs', text:t('mvPartBad', {list:probs.map(p => t('mvP_' + p)).join(', ')})}) : null,
      h('div', {class:'mvbtns'}, h('button', {class:'btn pri', id:'mvFormOk', disabled:!!probs.length, on:{click:done}}, t('mvOk')), h('button', {class:'btn', id:'mvFormCancel', on:{click:() => { V.gform = null; render(); }}}, t('mvCancel'))));
  }
  /* ---------- global variables (step 6) ---------- */
  const GVSET0 = () => ({name:'', min:'0', max:'0', popup:'0', prec:'0', unit:'0'});
  /* min and max are kept in the file as distances to -1024 and 1024 (gvars.h) */
  const gvMin = (s2) => -1024 + (+s2.min || 0), gvMax = (s2) => 1024 - (+s2.max || 0);
  function gvProblems(x){
    const out = [], st = x.set, lo = gvMin(st), hi = gvMax(st);
    if (!nameOk(st.name || '', fieldMax('gvars', 'name'))) out.push('name');
    if (!(lo >= -1024 && hi <= 1024 && lo <= hi)) out.push('range');
    x.vals.forEach((v, f) => { const n = +v; if (f > 0 && n > 1024) return; if (!/^-?\d+$/.test(String(v)) || n < lo || n > hi) out.push('gvval'); });
    return [...new Set(out)];
  }
  function gvForm(o, g){
    const F = V.gform, x = F.obj, st = x.set, prec = st.prec === '1', sc = prec ? 10 : 1;
    const probs = gvProblems(x);
    const row = (label, ...kids) => h('div', {class:'mvfline'}, h('span', {class:'mvflab', text:label}), kids);
    const shownFm = [...new Set([0, ...o.fms.map(f => f.n)])].sort((a, b) => a - b);
    const numIn = (id, val, set2) => h('input', {type:'number', class:'mvnum', id, min:-1024 / sc, max:1024 / sc, step:prec ? 0.1 : 1, value:val / sc, on:{change:(e) => { const n = Math.round(+e.target.value * sc); set2(isFinite(n) ? n : 0); render(); }}});
    const valRow = (f) => {
      const v = +x.vals[f], link = f > 0 && v > 1024;
      const target = link ? (() => { let r = v - 1025; if (r >= f) r++; return r; })() : -1;
      const sel = f > 0 ? h('select', {class:'mvsel', id:'gfL' + f, on:{change:(e) => { const val = e.target.value; if (val === 'own'){ x.vals[f] = String(Math.max(gvMin(st), Math.min(gvMax(st), 0))); } else { const k = +val; x.vals[f] = String(1025 + (k < f ? k : k - 1)); } render(); }}},
        h('option', {value:'own', text:t('mvGvOwn'), selected:!link}), [...Array(N_FM).keys()].filter(k => k !== f).map(k => h('option', {value:String(k), text:'= FM' + k, selected:target === k}))) : null;
      return row('FM' + f + ((o.fms.find(z => z.n === f) || {}).name ? ' ' + o.fms.find(z => z.n === f).name : ''), sel, link ? null : numIn('gfV' + f, v, (n) => { x.vals[f] = String(n); }), link ? null : h('span', {class:'mvbits', text:st.unit === '1' ? '%' : ''}));
    };
    const done = () => {
      if (gvProblems(x).length) return render();
      const v = {set:gvSet(x.set), vals:x.vals.map(String)};
      if (!setGroup('gv', g, v)) return;
      V.gform = null; V.focus = 'gv:' + g; render();
    };
    return h('div', {class:'mvcard mvform', id:'mvGForm'}, h('div', {class:'mvct'}, h('b', {text:'GV' + (g + 1)})),
      row(t('mvFName'), pickName(st.name, (v) => { st.name = v; }, 'gfName', fieldMax('gvars', 'name'))),
      row(t('mvGvUnit'), h('select', {class:'mvsel', id:'gfUnit', on:{change:(e) => { st.unit = e.target.value; render(); }}}, [['0', t('mvGvUnitNone')], ['1', '%']].map(([v2, l]) => h('option', {value:v2, text:l, selected:st.unit === v2})))),
      row(t('mvGvPrec'), h('select', {class:'mvsel', id:'gfPrec', on:{change:(e) => { st.prec = e.target.value; render(); }}}, [['0', t('mvGvPrec0')], ['1', t('mvGvPrec1')]].map(([v2, l]) => h('option', {value:v2, text:l, selected:st.prec === v2})))),
      row(t('mvFMin'), numIn('gfMin', gvMin(st), (n) => { st.min = String(n + 1024); })),
      row(t('mvFMax'), numIn('gfMax', gvMax(st), (n) => { st.max = String(1024 - n); })),
      row('', h('label', {class:'mvinv'}, h('input', {type:'checkbox', id:'gfPopup', checked:st.popup === '1', on:{change:(e) => { st.popup = e.target.checked ? '1' : '0'; }}}), t('mvGvPopupL'))),
      h('div', {class:'mvct'}, h('b', {text:t('mvGvVals')})),
      shownFm.map(valRow),
      h('p', {class:'help', text:t('mvGvValHelp')}),
      probs.length ? h('p', {class:'mvwarn', id:'mvProbs', text:t('mvPartBad', {list:probs.map(p => t('mvP_' + p)).join(', ')})}) : null,
      h('div', {class:'mvbtns'}, h('button', {class:'btn pri', id:'mvFormOk', disabled:!!probs.length, on:{click:done}}, t('mvOk')), h('button', {class:'btn', id:'mvFormCancel', on:{click:() => { V.gform = null; render(); }}}, t('mvCancel'))));
  }
  /* screens: names of the layouts, the 5 common options, the labels of the two pots of the board */
  const SCR_LN = () => ({Layout1x1:'1 x 1', Layout1x1AM:t('mvScrApp'), Layout1x2:'1 x 2', Layout1x3:'1 x 3', Layout1x4:'1 x 4', Layout2x1:'2 x 1', Layout2P1:'2 + 1', Layout1P2:'1 + 2', Layout1P3:'1 + 3', Layout2x2:'2 x 2', Layout2x3:'2 x 3', Layout4P2:'4 + 2', Layout1x6:'1 x 6'});
  const scrLayoutName = (l) => SCR_LN()[l] || l;
  const SCR_OPTS = ['mvScrTop', 'mvScrFm', 'mvScrSl', 'mvScrTr', 'mvScrMir'];
  const potPair = () => V.o && V.o.ctx.potLabel ? ['P1', 'P2'].map(V.o.ctx.potLabel).join(' / ') : 'S1 / S2';
  /* ---------- special functions (step 7) ---------- */
  const curSf = (i) => V.g.sf.has(i) ? V.g.sf.get(i) : grp.sf(V.base || {}, i);
  /* the functions EdgeTX Switcher keeps itself (model.js): its script, and the touch lock */
  const sfOwned = (s2) => (s2.func === 'PLAY_SCRIPT' && /^swpage$/i.test(String((s2.def.params[0] || {}).t || ''))) || s2.func === 'DISABLE_TOUCH';
  const SF_NAME_RE = /^[A-Za-z0-9_-]{1,8}$/;
  const sfLim = () => +((V.o.model || {}).extendedLimits) ? 150 : 100;
  function sfDefaults(o, func){
    const p = {OVERRIDE_CHANNEL:['0', '0'], TRAINER:['sticks'], RESET:['Tmr1'], SET_TIMER:['Tmr1', '0'], ADJUST_GVAR:['0', 'Cst', '0'], VOLUME:['P1'], BACKLIGHT:['P1'], PLAY_VALUE:['ch(0)'],
      PLAY_SOUND:['Bp1'], PLAY_TRACK:['track'], BACKGND_MUSIC:['music'], PLAY_SCRIPT:['script'], RGB_LED:['led'], SET_FAILSAFE:['Int'], PUSH_CUST_SWITCH:['0', '0'], SET_SCREEN:['1'], HAPTIC:['0'], LOGS:['10']}[func] || [];
    const pot = Object.keys(o.ctx.potNames || {})[0]; if ((func === 'VOLUME' || func === 'BACKLIGHT') && pot) p[0] = pot;
    return {p, repeat:ED.SF_REPEAT.includes(func) ? (func === 'PLAY_SCRIPT' || func === 'RGB_LED' ? 'On' : '1x') : null};
  }
  const sfNew = (o) => Object.assign({swtch:'ON', func:'PLAY_SOUND', active:true}, sfDefaults(o, 'PLAY_SOUND'));
  const repeatText = (func, r) => r === 'On' ? t('mvRepOn') : r === '1x' ? t('mvRep1x') : r === '!1x' ? t('mvRepNo1x') : /^\d+$/.test(String(r)) ? t('mvRepEvery', {n:r}) : String(r);
  function sfRanges(o, x){
    const g = +x.p[0] || 0, st = (curGv(g) || {}).set || GVSET0(), lo = gvMin(st), hi = gvMax(st);
    return {value:[-sfLim(), sfLim()], seconds:[0, 32399], cst:[Math.max(-1024, lo), Math.min(1024, hi)], incdec:[-Math.abs(hi - lo), Math.abs(hi - lo)], tenths:[0, 255], screen:[1, 10], haptic:[0, 3], period:[1, 255]};
  }
  function sfProblems(o, x){
    const out = [], R = sfRanges(o, x), kinds = ED.SF_PARAMS[x.func] || [];
    const int = (v, r) => /^-?\d+$/.test(String(v)) && +v >= r[0] && +v <= r[1];
    if (!x.swtch || x.swtch === 'NONE') out.push('sfSw');
    kinds.forEach((k, j) => {
      const v = x.p[j];
      if (k === 'file' && !SF_NAME_RE.test(String(v || ''))) out.push('sfFile');
      if (k === 'value' && !int(v, R.value)) out.push('sfValue');
      if (k === 'seconds' && !int(v, R.seconds)) out.push('sfTime');
      if (k === 'tenths' && !int(v, R.tenths)) out.push('sfTime');
      if (k === 'period' && !int(v, R.period)) out.push('sfTime');
      if (k === 'screen' && !int(v, R.screen)) out.push('sfValue');
      if (k === 'haptic' && !int(v, R.haptic)) out.push('sfValue');
      if (k === 'gvParam' && x.p[1] === 'Cst' && !int(v, R.cst)) out.push('sfValue');
      if (k === 'gvParam' && x.p[1] === 'IncDec' && !int(v, R.incdec)) out.push('sfValue');
    });
    if (x.repeat != null && !(['On', '1x', '!1x'].includes(String(x.repeat)) || (/^\d+$/.test(String(x.repeat)) && +x.repeat >= 1 && +x.repeat <= 60))) out.push('sfRepeat');
    return [...new Set(out)];
  }
  function sfForm(o, i){
    const F = V.gform, x = F.obj, R = sfRanges(o, x), probs = sfProblems(o, x);
    const row = (label, ...kids) => h('div', {class:'mvfline'}, h('span', {class:'mvflab', text:label}), kids);
    const sel = (id, val, opts, set2) => h('select', {class:'mvsel', id, on:{change:(e) => { set2(e.target.value); render(); }}}, opts.map(([v2, l]) => h('option', {value:v2, text:l, selected:String(val) === String(v2)})));
    const num = (id, val, r, set2, scale) => h('input', {type:'number', class:'mvnum', id, min:r[0] / (scale || 1), max:r[1] / (scale || 1), step:scale ? 1 / scale : 1, value:(+val || 0) / (scale || 1),
      on:{change:(e) => { const n = Math.round(+e.target.value * (scale || 1)); set2(String(isFinite(n) ? n : 0)); render(); }}});
    const hint = (r, unit, scale) => h('span', {class:'mvbits', text:(r[0] / (scale || 1)) + ' – ' + (r[1] / (scale || 1)) + (unit ? ' ' + unit : '')});
    const setP = (j) => (v) => { x.p[j] = v; };
    const srcOpts = () => { const l = srcOptions(o).filter(z => !/^!/.test(z.tok)).map(z => [z.tok, z.label]); return l; };
    const nG = gvCount(), gvOpts = [...Array(nG).keys()].map(g => [String(g), 'GV' + (g + 1) + (o.ctx.gvNames[g] ? ' ' + o.ctx.gvNames[g] : '')]);
    const param = (k, j) => {
      const v = x.p[j], id = 'sfP' + j;
      switch (k){
        case 'ch': return row(t('mvSfCh'), sel(id, v, [...Array(32).keys()].map(c => [String(c), 'CH' + (c + 1) + (o.ctx.chNames[c] ? ' ' + o.ctx.chNames[c] : '')]), setP(j)));
        case 'value': return row(t('mvSfValue'), num(id, v, R.value, setP(j)), hint(R.value, '%'));
        case 'trainer': return row(t('mvSfTrainer'), sel(id, v, ED.SF_TRAINER.map(z => [z, z === 'sticks' ? t('mvSfTrSticks') : z === 'chans' ? t('mvSfTrChans') : z]), setP(j)));
        case 'reset': return row(t('mvSfReset'), sel(id, v, ED.SF_RESET.map(z => [z, z === 'All' ? t('mvSfAll') : z === 'Tele' ? t('mvSfTele') : z === 'Trims' ? 'Trims' : 'Timer' + z.slice(3)])
          .concat(Object.keys(o.ctx.sensors || {}).map(n => [String(n), (o.ctx.sensors[n] || 'T' + (+n + 1))])), setP(j)));
        case 'timer': return row(t('mvSfTimer'), sel(id, v, ['Tmr1', 'Tmr2', 'Tmr3'].map(z => [z, 'Timer' + z.slice(3)]), setP(j)));
        case 'seconds': return row(t('mvSfSeconds'), num(id, v, R.seconds, setP(j)), h('span', {class:'mvbits', text:hms(+v || 0) + ' (0 – 8:59:59)'}));
        case 'gv': return row(t('mvSfGv'), sel(id, v, gvOpts, (n) => { x.p[0] = n; if (x.p[1] === 'GVar' && x.p[2] === 'gv(' + n + ')') x.p[2] = 'gv(' + (+n ? 0 : 1) + ')'; }));
        case 'gvMode': return row(t('mvSfGvMode'), sel(id, v, ED.SF_GVMODES.map(z => [z, t('mvSfGvM_' + z)]), (m) => { x.p[1] = m; x.p[2] = m === 'Cst' || m === 'IncDec' ? '0' : m === 'GVar' ? 'gv(' + (+x.p[0] ? 0 : 1) + ')' : srcOpts()[0][0]; }));
        case 'gvParam': {
          const m = x.p[1];
          if (m === 'Cst') return row(t('mvSfValue'), num(id, v, R.cst, setP(j)), hint(R.cst));
          if (m === 'IncDec') return row(t('mvSfStep'), num(id, v, R.incdec, setP(j)), hint(R.incdec));
          if (m === 'GVar') return row(t('mvSfFromGv'), sel(id, v, gvOpts.filter(([g]) => g !== String(x.p[0])).map(([g, l]) => ['gv(' + g + ')', l]), setP(j)));
          return row(t('mvSfSrc'), sel(id, v, srcOpts(), setP(j)));
        }
        case 'src': return row(t('mvSfSrc'), sel(id, v, srcOpts(), setP(j)));
        case 'sound': return row(t('mvSfSound'), sel(id, v, ED.SF_SOUNDS.map(z => [z, z]), setP(j)));
        case 'file': return row(t(x.func === 'PLAY_SCRIPT' ? 'mvSfScript' : x.func === 'RGB_LED' ? 'mvSfLed' : 'mvSfFile'),
          h('input', {type:'text', class:'mvtxt', id, maxlength:8, value:v || '', on:{input:(e) => { x.p[j] = e.target.value; }, change:() => render()}}), h('span', {class:'mvbits', text:t('mvSfFileHint')}));
        case 'module': return row(t('mvSfModule'), sel(id, v, [['Int', t('mvSfInt')], ['Ext', t('mvSfExt')]], setP(j)));
        case 'fsw': return row(t('mvSfFsw'), sel(id, v, [...Array(6).keys()].map(n => [String(n), 'SW' + (n + 1)]), setP(j)));
        case 'tenths': return row(t('mvSfDuration'), num(id, v, R.tenths, setP(j), 10), h('span', {class:'mvbits', text:t('mvSfDurHint')}));
        case 'screen': return row(t('mvSfScreen'), num(id, v, R.screen, setP(j)), hint(R.screen));
        case 'haptic': return row(t('mvSfHaptic'), num(id, v, R.haptic, setP(j)), hint(R.haptic));
        case 'period': return row(t('mvSfPeriod'), num(id, v, R.period, setP(j), 10), hint(R.period, 's', 10));
        default: return null;
      }
    };
    const repOpts = x.func === 'PLAY_SCRIPT' || x.func === 'RGB_LED' ? [['On', t('mvRepOn')], ['1x', t('mvRep1x')]]
      : [['1x', t('mvRep1x')], ['!1x', t('mvRepNo1x')]].concat([1, 2, 3, 4, 5, 10, 15, 20, 30, 45, 60].concat(/^\d+$/.test(String(x.repeat)) ? [+x.repeat] : []).filter((n, k, a) => a.indexOf(n) === k).sort((a, b) => a - b).map(n => [String(n), t('mvRepEvery', {n})]));
    const done = () => {
      if (sfProblems(o, x).length) return render();
      const v = {swtch:x.swtch, func:x.func, p:x.p.slice(0, (ED.SF_PARAMS[x.func] || []).length).map(String), active:x.active !== false, repeat:ED.SF_REPEAT.includes(x.func) ? String(x.repeat) : null};
      if (!setGroup('sf', i, v)) return;
      V.gform = null; V.focus = 'sf:' + (i + 1); render();
    };
    return h('div', {class:'mvcard mvform', id:'mvGForm'}, h('div', {class:'mvct'}, h('b', {text:'SF' + (i + 1)})),
      row(t('mvSfWhen'), pickSw(o, x.swtch, (v) => { x.swtch = v; render(); }, 'sfSw', false)),
      row(t('mvSfType'), sel('sfFunc', x.func, ED.SF_FUNCS.map(f => [f, MODELUI_SF[f] || f]), (f) => { const d = sfDefaults(o, f); x.func = f; x.p = d.p; x.repeat = d.repeat; })),
      h('p', {class:'help', id:'sfTypeHelp', text:t('mvSfT_' + x.func)}),
      (ED.SF_PARAMS[x.func] || []).map(param),
      ED.SF_REPEAT.includes(x.func) ? row(t('mvSfRepeat'), sel('sfRep', x.repeat, repOpts, (v) => { x.repeat = v; })) : null,
      row('', h('label', {class:'mvinv'}, h('input', {type:'checkbox', id:'sfActive', checked:x.active !== false, on:{change:(e) => { x.active = e.target.checked; }}}), t('mvSfActive'))),
      probs.length ? h('p', {class:'mvwarn', id:'mvProbs', text:t('mvPartBad', {list:probs.map(p => t('mvP_' + p)).join(', ')})}) : null,
      h('div', {class:'mvbtns'}, h('button', {class:'btn pri', id:'mvFormOk', disabled:!!probs.length, on:{click:done}}, t('mvOk')), h('button', {class:'btn', id:'mvFormCancel', on:{click:() => { V.gform = null; render(); }}}, t('mvCancel'))));
  }
  const hms = (n) => Math.floor(n / 3600) + ':' + String(Math.floor(n / 60) % 60).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0');
  /* curves */
  function curveProblems(c){
    const out = [];
    if (!(c.count >= (c.type ? 3 : 2) && c.count <= 17)) out.push('count');
    if (c.y.slice(0, c.count).some(v => !(Number.isInteger(+v) && +v >= -100 && +v <= 100))) out.push('y');
    if (c.type){ const xs = [-100].concat(c.x.slice(0, c.count - 2).map(Number), [100]); for (let i = 1; i < xs.length; i++) if (!(Number.isInteger(xs[i]) && xs[i] > xs[i - 1])) { out.push('x'); break; } }
    if (!nameOk(c.name || '', fieldMax('curves', 'name'))) out.push('name');
    try { const list = ED.curvesFrom(V.base || {}); for (const [n, v] of V.g.cur) list[n - 1] = v; list[c.n - 1] = c; ED.curvesTo(list); } catch (e) { out.push('pool'); }
    return out;
  }
  function curveSvg(c, w){
    w = w || 220; const pad = 8, sz = w - 2 * pad, X = (v) => pad + (v + 100) / 200 * sz, Yp = (v) => pad + (100 - v) / 200 * sz;
    const n = c.count, xs = c.type ? [-100].concat(c.x.slice(0, n - 2).map(Number), [100]) : [...Array(n).keys()].map(i => -100 + 200 * i / (n - 1));
    const pts = xs.map((x, i) => [X(x), Yp(+c.y[i] || 0)]);
    const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'); svg.setAttribute('viewBox', '0 0 ' + w + ' ' + w); svg.setAttribute('class', 'mvcvsvg'); svg.setAttribute('width', w); svg.setAttribute('height', w);
    const el = (tag, at) => { const e = document.createElementNS(ns, tag); for (const k in at) e.setAttribute(k, at[k]); svg.appendChild(e); return e; };
    el('rect', {x:pad, y:pad, width:sz, height:sz, class:'mvcvbox'}); el('line', {x1:pad, y1:w / 2, x2:w - pad, y2:w / 2, class:'mvcvaxis'}); el('line', {x1:w / 2, y1:pad, x2:w / 2, y2:w - pad, class:'mvcvaxis'});
    el('polyline', {points:pts.map(p => p.join(',')).join(' '), class:'mvcvline'});
    pts.forEach(p => el('circle', {cx:p[0], cy:p[1], r:3, class:'mvcvpt'}));
    return svg;
  }
  function curveForm(o, n){
    const F = V.gform, c = F.obj, probs = curveProblems(c);
    const upd = () => render();
    const setCount = (k) => { k = Math.max(c.type ? 3 : 2, Math.min(17, k | 0)); const oldN = c.count, oy = c.y.slice(0, oldN);
      c.y = [...Array(k).keys()].map(i => Math.round(interp(oy, i / (k - 1))));
      c.x = [...Array(Math.max(0, k - 2)).keys()].map(i => Math.round(-100 + 200 * (i + 1) / (k - 1))); c.count = k; upd(); };
    const interp = (arr, f) => { const m = arr.length - 1; if (m <= 0) return +arr[0] || 0; const p = f * m, i = Math.min(m - 1, Math.floor(p)); return (+arr[i] || 0) + ((+arr[i + 1] || 0) - (+arr[i] || 0)) * (p - i); };
    const row = (label, ...kids) => h('div', {class:'mvfline'}, h('span', {class:'mvflab', text:label}), kids);
    const cells = [...Array(c.count).keys()].map(i => h('label', {class:'mvcvcell'}, h('span', {class:'mvbits', text:'P' + (i + 1)}),
      c.type && i > 0 && i < c.count - 1 ? h('input', {type:'number', class:'mvnum sm', 'data-cx':i, min:-100, max:100, step:1, value:c.x[i - 1], title:'x', on:{change:(e) => { c.x[i - 1] = Math.round(+e.target.value); upd(); }}}) : h('span', {class:'mvbits', text:'x ' + Math.round(c.type ? (i === 0 ? -100 : 100) : -100 + 200 * i / (c.count - 1))}),
      h('input', {type:'number', class:'mvnum sm', 'data-cy':i, min:-100, max:100, step:1, value:c.y[i], title:'y', on:{change:(e) => { c.y[i] = Math.round(+e.target.value); upd(); }}})));
    const done = () => { if (curveProblems(c).length) return render(); if (!setGroup('cur', n, cp(c))) return; V.gform = null; V.focus = 'cv:' + n; render(); };
    return h('div', {class:'mvcard mvform', id:'mvGForm'}, h('div', {class:'mvct'}, h('b', {text:'CV' + n})),
      row(t('mvFName'), pickName(c.name, (v) => { c.name = v; }, 'cfName', fieldMax('curves', 'name'))),
      row(t('mvFCvType'), h('select', {class:'mvsel', id:'cfType', on:{change:(e) => { c.type = +e.target.value; if (c.type && c.count < 3) c.count = 3; setCount(c.count); }}}, [['0', 'mvCvStd'], ['1', 'mvCvFree']].map(([v, k]) => h('option', {value:v, text:t(k), selected:String(c.type) === v})))),
      row(t('mvFCvN'), h('select', {class:'mvsel', id:'cfN', on:{change:(e) => setCount(+e.target.value)}}, [...Array(16).keys()].map(i => i + 2).filter(k => !c.type || k >= 3).map(k => h('option', {value:String(k), text:String(k), selected:k === c.count})))),
      row('', h('label', {class:'mvinv'}, h('input', {type:'checkbox', id:'cfSmooth', checked:!!c.smooth, on:{change:(e) => { c.smooth = e.target.checked ? 1 : 0; upd(); }}}), t('mvFCvSmooth'))),
      h('div', {class:'mvcvedit'}, curveSvg(c), h('div', {class:'mvcvcells'}, cells)),
      probs.length ? h('p', {class:'mvwarn', id:'mvProbs', text:t('mvPartBad', {list:probs.map(p => t('mvP_' + p)).join(', ')})}) : null,
      h('div', {class:'mvbtns'}, h('button', {class:'btn pri', id:'mvFormOk', disabled:!!probs.length, on:{click:done}}, t('mvOk')), h('button', {class:'btn', id:'mvFormCancel', on:{click:() => { V.gform = null; render(); }}}, t('mvCancel'))));
  }
  /* review: the groups changed, before / after */
  /* ---------- settings one by one (0.11.0): timers, model settings, trainer, RF alarms, modules, sensors, radio ----------
     A setting is shown with the words of the radio; its value is kept as the file holds it (modeledit.js SET_*).
     VIEW: how a stored value is shown and typed (shown = stored × mul + add). */
  const VIEW = {'set1.channelsStart':{add:1}, 'set1.channelsCount':{add:8}, 'mod.channelsStart':{add:1}, 'rad.vBatWarn':{mul:0.1, unit:'V', step:0.1},
    'rad.lightAutoOff':{mul:5, unit:'s', step:5}, 'tmr.start':{time:true}, 'set0.customThrottleWarningPosition':{unit:'%'}, 'rad.inactivityTimer':{unit:'min'}, 'rad.timezone':{unit:'h'}, 'rtr.studWeight':{unit:'%'}};
  const STICKS = ['Rud', 'Ele', 'Thr', 'Ail'];
  const RAD_GROUPS = [['sound', ['beepMode', 'speakerVolume', 'beepVolume', 'wavVolume', 'varioVolume', 'backgroundVolume', 'beepLength']], ['haptic', ['hapticMode', 'hapticStrength', 'hapticLength']],
    ['start', ['dontPlayHello', 'disablePwrOnOffHaptic', 'ttsLanguage']], ['screen', ['backlightMode', 'lightAutoOff']],
    ['alarms', ['vBatWarn', 'inactivityTimer', 'disableAlarmWarning', 'disableRssiPoweroffAlarm', 'disableTrainerPoweroffAlarm', 'disableRtcWarning']], ['misc', ['timezone', 'imperial', 'ownerRegistrationID']]];
  const vk = (kind, key) => kind === 'set' ? 'set' + key : kind;
  const fmtSec = (n) => { n = +n || 0; const hh = Math.floor(n / 3600), mm = Math.floor(n / 60) % 60, ss = n % 60, z = (x) => String(x).padStart(2, '0'); return (hh ? hh + ':' + z(mm) : mm) + ':' + z(ss); };
  const parseSec = (v) => { const m = /^\s*(?:(\d+):)?(\d+)(?::(\d+))?\s*$/.exec(String(v)); if (!m) return null; return m[3] !== undefined ? (+m[1] || 0) * 3600 + +m[2] * 60 + +m[3] : m[1] !== undefined ? +m[1] * 60 + +m[2] : +m[2]; };
  const labOf = (k2, k) => t('mvK_' + k2 + '_' + k);
  /* the words of a value */
  function valText(k2, sp, v){
    const view = VIEW[k2 + '.' + sp.k] || {};
    if (sp.t === 'bool') return t(v === '1' ? 'mvYes' : 'mvNo');
    if (sp.t === 'sw') return V.o ? MR.sw(v || 'NONE', V.o.ctx).t : v;
    if (sp.t === 'text') return v ? t('mvQuote', {v}) : '—';
    if (view.time) return +v ? fmtSec(v) : t('mvTmrUp');
    if (sp.t === 'enum'){ const w = t('mvV_' + k2 + '_' + sp.k + '_' + v); if (w !== 'mvV_' + k2 + '_' + sp.k + '_' + v) return w; const g = t('mvV_' + sp.k + '_' + v); if (g !== 'mvV_' + sp.k + '_' + v) return g; if (/^[0-4]$/.test(v) && sp.v.length === 5 && sp.v[0] === '0') return ['−2', '−1', '0', '+1', '+2'][+v]; return v; }
    const n = (+v) * (view.mul || 1) + (view.add || 0);
    return (view.step && view.step < 1 ? n.toFixed(1) : String(Math.round(n))) + (view.unit ? ' ' + view.unit : '');
  }
  /* one line of words: "Mode : En marche · Interrupteur : SF↓ …" (only: the keys to show) */
  function specLine(k2, specs, v, only){
    if (!v) return '—';
    return specs.filter(sp => !only || only.includes(sp.k)).map(sp => labOf(k2, sp.k) + CL() + valText(k2, sp, v[sp.k])).join(' · ');
  }
  /* the input of one setting */
  function specInput(o, k2, sp, obj, id, onSet){
    const v = obj[sp.k], view = VIEW[k2 + '.' + sp.k] || {}, set = (x) => { obj[sp.k] = x; onSet(); };
    if (sp.t === 'bool') return h('label', {class:'mvinv'}, h('input', {type:'checkbox', id, checked:v === '1', on:{change:(e) => set(e.target.checked ? '1' : '0')}}), labOf(k2, sp.k));
    if (sp.t === 'enum') return h('select', {class:'mvsel', id, on:{change:(e) => set(e.target.value)}}, sp.v.map(x => h('option', {value:x, text:valText(k2, sp, x), selected:x === v})));
    if (sp.t === 'sw') return pickSw(o, v, set, id, true);
    if (sp.t === 'text') return h('input', {type:'text', class:'mvname', id, maxlength:sp.n, value:v || '', on:{change:(e) => set(e.target.value.trim())}});
    if (view.time) return h('span', {}, h('input', {type:'text', class:'mvnum', id, value:fmtSec(v), inputmode:'numeric', on:{change:(e) => { const n = parseSec(e.target.value); set(n === null ? 'x' : String(n)); }}}), h('span', {class:'mvbits', text:t('mvTimeFmt')}));
    const mul = view.mul || 1, add = view.add || 0, lo = sp.r[0] * mul + add, hi = sp.r[1] * mul + add;
    return h('span', {}, h('input', {type:'number', class:'mvnum', id, min:lo, max:hi, step:view.step || mul, value:(+v) * mul + add, on:{change:(e) => { const x = (+e.target.value - add) / mul; set(Number.isFinite(x) && e.target.value !== '' ? String(Math.round(x)) : 'x'); }}}),
      h('span', {class:'mvbits', text:(view.unit ? view.unit + ' ' : '') + '(' + (view.step && view.step < 1 ? lo.toFixed(1) : lo) + ' – ' + (view.step && view.step < 1 ? hi.toFixed(1) : hi) + ')'}));
  }
  /* what cannot be stored, by name */
  function specProblems(kind, key, x){
    const out = [], specs = kind === 'set' ? SET_OF[key] : kind === 'tmr' ? ED.SET_TIMER : kind === 'mod' ? ED.SET_MODULE : kind === 'sen' ? ED.SET_SENSOR : ED.SET_RADIO;
    for (const sp of specs) if (!ED.validSetting(sp, x[sp.k])) out.push(labOf(vk(kind, key), sp.k));
    if (kind === 'mod'){
      if (+x.channelsStart + +x.channelsCount > 32) out.push(t('mvP_chRange'));
      if (x.crsf) for (const sp of ED.SET_CRSF) if (!ED.validSetting(sp, x.crsf[sp.k])) out.push(labOf('crsf', sp.k));
      if (x.fs) x.fs.forEach((v, c) => { if (!/^-?\d+$/.test(v) || !((+v >= -1024 && +v <= 1024) || +v === ED.FS_HOLD || +v === ED.FS_NOPULSE)) out.push('CH' + (c + 1)); });
    }
    if (kind === 'set' && key === 2 && +x.critical >= +x.warning) out.push(t('mvP_rfOrder'));
    if (kind === 'sen' && !x.label) out.push(labOf('sen', 'label'));
    return out;
  }
  /* the form of a group of settings (kind tmr / set / mod / sen / rad) */
  /* the failsafe is offered only for the modules whose failsafe the radio sends */
  const modSpecs = (v) => ED.SET_MODULE.filter(sp => sp.k !== 'failsafeMode' || ED.failsafeUsed(v));
  function specForm(o, kind, key, title, specs){
    const F = V.gform, x = F.obj, k2 = vk(kind, key), again = () => render();
    const probs = specProblems(kind, key, x);
    const row = (label, ...kids) => h('div', {class:'mvfline'}, h('span', {class:'mvflab', text:label}), kids);
    const one = (sp) => row(sp.t === 'bool' ? '' : labOf(k2, sp.k), specInput(o, k2, sp, x, 'sf_' + sp.k, again));
    const groups = kind === 'rad' ? RAD_GROUPS.map(([gk, keys]) => [h('div', {class:'mvct'}, h('b', {text:t('mvRG_' + gk)})), specs.filter(sp => keys.includes(sp.k)).map(one)]) : specs.map(one);
    const extra = [];
    if (kind === 'mod' && x.crsf){ extra.push(h('div', {class:'mvct'}, h('b', {text:t('mvCrsfT')})), h('p', {class:'mvwarn', text:t('mvCrsfWarn')}), row(labOf('crsf', 'crsfArmingMode'), specInput(o, 'crsf', ED.SET_CRSF[0], x.crsf, 'sf_crsfArmingMode', again)));
      if (x.crsf.crsfArmingMode === '1') extra.push(row(labOf('crsf', 'crsfArmingTrigger'), specInput(o, 'crsf', ED.SET_CRSF[1], x.crsf, 'sf_crsfArmingTrigger', again))); }
    if (kind === 'mod' && !ED.failsafeUsed(x)) extra.unshift(h('p', {class:'help', id:'mvFsRx', text:t('mvFsRxHelp')}));
    if (kind === 'mod' && x.fs && x.failsafeMode === 'CUSTOM' && ED.failsafeUsed(x)){
      const n0 = +x.channelsStart, n = Math.min(+x.channelsCount, 32 - n0);
      extra.push(h('div', {class:'mvct'}, h('b', {text:t('mvFsT')})), h('p', {class:'help', text:t('mvFsHelp')}));
      for (let c = n0; c < n0 + n; c++){
        const v = x.fs[c], kindV = +v === ED.FS_HOLD ? 'hold' : +v === ED.FS_NOPULSE ? 'none' : 'val';
        const sel = h('select', {class:'mvsel', 'data-fsk':c, on:{change:(e) => { x.fs[c] = e.target.value === 'hold' ? String(ED.FS_HOLD) : e.target.value === 'none' ? String(ED.FS_NOPULSE) : '0'; again(); }}}, ['val', 'hold', 'none'].map(k => h('option', {value:k, text:t('mvFs_' + k), selected:k === kindV})));
        extra.push(row('CH' + (c + 1) + (o.ctx.chNames[c] ? ' ' + o.ctx.chNames[c] : ''), sel, kindV === 'val' ? h('span', {}, h('input', {type:'number', class:'mvnum', 'data-fsv':c, min:-100, max:100, step:0.1, value:(+v / 10.24).toFixed(1), on:{change:(e) => { const p2 = +e.target.value; x.fs[c] = Number.isFinite(p2) && e.target.value !== '' ? String(Math.round(Math.max(-100, Math.min(100, p2)) * 10.24)) : 'x'; again(); }}}), h('span', {class:'mvbits', text:'%'})) : null));
      }
    }
    if (kind === 'tmr') extra.push(h('p', {class:'help', text:t('mvTmrFormHelp')}));
    const done = () => {
      if (specProblems(kind, key, x).length) return render();
      const ok = kind === 'rad' ? setRadioGroup(key, cp(x)) : setGroup(kind, key, cp(x));
      if (!ok) return; V.gform = null; render();
    };
    return h('div', {class:'mvcard mvform', id:'mvGForm', 'data-form':kind + ':' + key}, h('div', {class:'mvct'}, h('b', {text:title})), groups, extra,
      probs.length ? h('p', {class:'mvwarn', id:'mvProbs', text:t('mvPartBad', {list:probs.join(', ')})}) : null,
      h('div', {class:'mvbtns'}, h('button', {class:'btn pri', id:'mvFormOk', disabled:!!probs.length, on:{click:done}}, t('mvOk')), h('button', {class:'btn', id:'mvFormCancel', on:{click:() => { V.gform = null; render(); }}}, t('mvCancel'))));
  }
  /* ---------- the radio settings (radio.yml): changed in the editor, written with the whole set ---------- */
  const radioObj = (txt) => { try { return txt ? Y.obj(Y.parse(txt).root) || {} : null; } catch (e) { return null; } };
  function grpR(ro, key){
    ro = ro || {};
    if (key === 0){ const v = {}; for (const sp of ED.SET_RADIO) v[sp.k] = ro[sp.k] != null ? String(ro[sp.k]) : specDefault(sp); return v; }
    if (key === 2) return {name:String(ro.selectedTheme || '')};
    if (key === 3){ const v = {}; for (const [tb, re] of [['switchConfig', /^S[A-Z]$/], ['potsConfig', /./]]) for (const [k, x] of Object.entries(ro[tb] || {})) if (re.test(k)) v[k] = String((x && x.name) || ''); return v; }
    const mix = (ro.trainer && ro.trainer.mix) || {};
    return [0, 1, 2, 3].map(c => { const x = mix[c] || {}; return {srcChn:String(x.srcChn != null ? x.srcChn : c), mode:String(x.mode || 'OFF'), studWeight:String(x.studWeight != null ? x.studWeight : 0)}; });
  }
  function radioPatches(){
    const ro = radioObj(V.radioOrig) || {}, out = [];
    for (const [key, v] of V.rg){
      if (key === 0){ for (const sp of ED.SET_RADIO){ const a = ro[sp.k]; if (v[sp.k] != null && String(a) !== String(v[sp.k])) out.push({path:[sp.k], value:String(v[sp.k])}); } continue; }
      if (key === 2){ if (String(ro.selectedTheme || '') !== v.name) out.push({path:['selectedTheme'], value:v.name}); continue; }
      if (key === 3){ const now = grpR(ro, 3); for (const k of Object.keys(v)) if (now[k] !== undefined && now[k] !== v[k]) out.push({path:[/^S[A-Z]$/.test(k) ? 'switchConfig' : 'potsConfig', k, 'name'], value:v[k]}); continue; }
      const now = grpR(ro, 1);
      v.forEach((x, c) => { for (const sp of ED.SET_RTRAINER) if (String(now[c][sp.k]) !== String(x[sp.k])) out.push({path:['trainer', 'mix', c, sp.k], value:String(x[sp.k])}); });
    }
    return out;
  }
  function setRadioGroup(key, val){
    record(groupName('rad', key));
    const had = V.rg.has(key), prev = V.rg.get(key);
    if (val === undefined || sameG(val, grpR(radioObj(V.radioOrig), key))) V.rg.delete(key); else V.rg.set(key, val);
    const p = radioPatches();
    let r = {ok:true, text:V.radioOrig};
    if (p.length) r = ED.applyRadio(V.radioOrig, p, {board:V.o && V.o.read.board});
    if (!r.ok){
      if (had) V.rg.set(key, prev); else V.rg.delete(key);
      env.dialog(t('mvTitle'), h('p', {text:t('mvApplyFail', {why:(r.issues || []).map(x => x.id + (x.path ? ' ' + x.path : '')).join(', ')})}));
      return false;
    }
    V.radioText = p.length ? r.text : V.radioOrig;
    try { buildO(); } catch (e) {}
    logAdd('info', t('mvGLog', {what:groupName('rad', key)}));
    return true;
  }
  /* ---------- the theme of the radio: chosen among those of the working place, or made from a photo ---------- */
  const DEF_THEME = 'EdgeTX Default', THEME_W = 480, THEME_H = 320;
  const board = () => (V.radioText && (/^board:[ \t]*"?([\w-]+)/m.exec(V.radioText) || [])[1]) || (V.o && V.o.read.board) || '';
  const lcdSize = () => { const b = board(); return (env.lcd && env.lcd(b)) || (/^(x10|x12s)/.test(b) ? [480, 272] : [THEME_W, THEME_H]); };
  let themeList = null;
  const themesLoad = async (again) => { if (!themeList || again){ try { themeList = env.themes ? await env.themes.list() : []; } catch (e) { themeList = []; } } return themeList; };
  /* a small picture of the theme: its background, and the bar with its colours; drawn once, then copied (nothing blinks) */
  const themeDrawn = new Map();
  function themeCanvas(name, wide){
    const c = h('canvas', {class:'mvthc', width:240, height:160, 'data-thc':name, role:'img', 'aria-label':name}), g = c.getContext('2d'), had = themeDrawn.get(name);
    if (had){ g.drawImage(had, 0, 0); return c; }
    (async () => {
      const x = (await themesLoad()).find(q => q.name === name), col = (k, d) => '#' + ((x && x.colors[k]) || d);
      g.fillStyle = name === DEF_THEME || !x ? '#E4EEFF' : col('SECONDARY3', 'E4EEFF'); g.fillRect(0, 0, 240, 160);
      if (x){ const [w, hh] = lcdSize(); let b = null; for (const f of ['background_' + w + 'x' + hh + '.png', 'background.png']){ b = await env.themes.file('/THEMES/' + x.folder + '/' + f); if (b) break; }
        if (b){ try { const im = await createImageBitmap(new Blob([b])); const r = Math.max(240 / im.width, 160 / im.height); g.drawImage(im, (240 - im.width * r) / 2, (160 - im.height * r) / 2, im.width * r, im.height * r); } catch (e) {} } }
      g.fillStyle = col('SECONDARY1', '125E99'); g.fillRect(0, 0, 240, 22);
      ['FOCUS', 'EDIT', 'ACTIVE', 'WARNING'].forEach((k, i) => { g.fillStyle = col(k, ['14A1E5', '009909', 'FFDE00', 'E00000'][i]); g.fillRect(150 + i * 21, 5, 17, 12); });
      themeDrawn.set(name, c);
    })();
    return c;
  }
  function themeForm(o){
    const F = V.gform, x = F.obj, box = h('div', {class:'mvths', id:'mvThs', role:'radiogroup'}, t('mvThLoad'));
    /* a choice only moves the mark: neither the pictures nor the page are made again */
    const mark = () => box.querySelectorAll('[data-th]').forEach(b => { const on = b.dataset.th === x.name; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); });
    const fill = (list) => {
      const all = [{name:DEF_THEME, builtin:true}, ...list.filter(q => q.name !== DEF_THEME)];
      if (x.name && !all.some(q => q.name === x.name)) all.push({name:x.name, gone:true});
      box.replaceChildren(...all.map(q => h('button', {class:'mvth', role:'radio', 'data-th':q.name, disabled:q.gone || q.name.length > 26, on:{click:() => { x.name = q.name; mark(); }}}, themeCanvas(q.name), h('b', {text:q.name}), q.fresh ? h('small', {text:t('mvThFresh')}) : q.gone ? h('small', {text:t('mvThGone')}) : null))); mark();
    };
    if (themeList) fill(themeList); else themesLoad().then(fill);
    return h('div', {class:'mvcard mvform', id:'mvGForm', 'data-form':'rad:2'}, h('div', {class:'mvct'}, h('b', {text:t('mvGRad2')})), h('p', {class:'help', text:t('mvThPick')}), box,
      h('div', {class:'mvbtns'}, h('button', {class:'btn', id:'mvThNew', on:{click:() => newTheme()}}, t('mvThNew'))),
      h('div', {class:'mvbtns'}, h('button', {class:'btn pri', id:'mvFormOk', on:{click:() => { if (setRadioGroup(2, cp(x))){ V.gform = null; render(); } }}}, t('mvOk')), h('button', {class:'btn', id:'mvFormCancel', on:{click:() => { V.gform = null; render(); }}}, t('mvCancel'))));
  }
  /* a photo cut to a size: chosen in a file or in the working place, moved with the finger, enlarged */
  async function cropTool(W2, H2, onTake){
    const cv = h('canvas', {width:W2, height:H2, class:'mvthbig', id:'mvThBig'}), g = cv.getContext('2d');
    let im = null, dx = .5, dy = .5, zoom = 1;
    const draw = () => { g.fillStyle = '#111'; g.fillRect(0, 0, W2, H2); if (!im) return; const r = Math.max(W2 / im.width, H2 / im.height) * zoom, w = im.width * r, hh = im.height * r; g.drawImage(im, (W2 - w) * dx, (H2 - hh) * dy, w, hh); };
    const take = async (blob, nm) => { try { im = await createImageBitmap(blob, {imageOrientation:'from-image'}); dx = dy = .5; draw(); onTake(String(nm || '').split('/').pop().replace(/\.[^.]*$/, '').normalize('NFD').replace(/[^A-Za-z0-9 _-]/g, '')); } catch (e) { toast(t('mvThBadImg')); } };
    const fileIn = h('input', {type:'file', accept:'image/*', hidden:true, id:'mvThFile', on:{change:() => { const f = fileIn.files[0]; if (f) take(f, f.name); }}});
    let last = null;
    cv.addEventListener('pointerdown', (e) => { last = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', (e) => { if (!last || !im) return; const r = Math.max(W2 / im.width, H2 / im.height) * zoom, k = W2 / cv.clientWidth, ox = W2 - im.width * r, oy = H2 - im.height * r; if (ox) dx = Math.max(0, Math.min(1, dx + (e.clientX - last[0]) * k / ox)); if (oy) dy = Math.max(0, Math.min(1, dy + (e.clientY - last[1]) * k / oy)); last = [e.clientX, e.clientY]; draw(); });
    ['pointerup', 'pointercancel'].forEach(ev => cv.addEventListener(ev, () => { last = null; }));
    let photos = []; try { photos = await env.themes.photos(); } catch (e) {}
    photos = photos.filter(p => !/\/(screenshot\d*|logo)\.png$/i.test(p.path)).sort((a, b) => a.name.localeCompare(b.name));
    const phSel = photos.length ? h('select', {class:'mvsel', id:'mvThPhoto', on:{change:async (e) => { const p = photos[+e.target.value]; if (!p) return; const f = await env.themes.photo(p.path); if (f) take(f, /\/background[^/]*$/i.test(p.path) ? p.path.split('/').slice(-2)[0] : p.name); }}}, h('option', {value:'', text:t('mvThFromPlace', {n:photos.length})}), photos.map((p, i) => h('option', {value:i, text:p.name}))) : null;
    draw();
    return {cv, has:() => !!im, png:async () => new Uint8Array(await (await new Promise(r => cv.toBlob(r, 'image/png'))).arrayBuffer()),
      ui:[fLine(t('mvThPhotoL'), h('button', {class:'btn', id:'mvThPickFile', on:{click:() => fileIn.click()}}, t('mvThFromFile')), phSel, fileIn), cv,
        fLine(t('mvThZoom'), h('input', {type:'range', min:100, max:300, value:100, id:'mvThZoom', 'aria-label':t('mvThZoom'), on:{input:(e) => { zoom = +e.target.value / 100; draw(); }}}), h('span', {class:'mvbits', text:t('mvThMove')}))]};
  }
  const fLine = (label, ...k) => h('div', {class:'mvfline'}, h('span', {class:'mvflab', text:label}), k);
  const okBtn = (bad, why) => { const w = bad(); why.textContent = w; const b = document.querySelector('#modal footer .btn.pri'); if (b) b.disabled = !!w; };
  /* a theme made from a photo: the photo cut to the screen, the colours of an existing theme */
  async function newTheme(){
    const list = await themesLoad(), [W2, H2] = lcdSize();
    const nameIn = h('input', {class:'mvtxt', id:'mvThName', maxlength:20, style:'width:14rem', on:{input:() => ready()}});
    const base = h('select', {class:'mvsel', id:'mvThBase'}, [DEF_THEME, ...list.map(q => q.name).filter(n => n !== DEF_THEME)].map(n => h('option', {value:n, text:n, selected:n === V.gform.obj.name})));
    const why = h('p', {class:'mvwarn', id:'mvThWhy'});
    const folder = (n) => n.trim().replace(/\s+/g, '_');
    const bad = () => { const n = nameIn.value.trim(); return !CT.has() ? t('mvThNoImg') : !/^[A-Za-z0-9][A-Za-z0-9 _-]{0,19}$/.test(n) ? t('mvThBadName') : n === DEF_THEME || /^edgetx$/i.test(folder(n)) || list.some(q => !q.fresh && (q.name.toLowerCase() === n.toLowerCase() || q.folder.toLowerCase() === folder(n).toLowerCase())) ? t('mvThTaken') : ''; };
    const ready = () => okBtn(bad, why);
    const CT = await cropTool(W2, H2, (nm) => { if (!nameIn.value) nameIn.value = nm.slice(0, 20); ready(); }), cv = CT.cv, line = fLine;
    setTimeout(ready, 0);
    const ok = await env.dialog(t('mvThNew'), [h('p', {class:'help', text:t('mvThNewHelp', {w:W2, h:H2})}), CT.ui,
      line(t('mvThNameL'), nameIn), line(t('mvThBaseL'), base), why], [{l:t('mvCancel'), v:null}, {l:t('mvThMake'), v:() => bad() ? null : {name:nameIn.value.trim(), base:base.value}, pri:true}], {nolog:true});
    if (!ok) return;
    const png = await CT.png();
    const sm = h('canvas', {width:240, height:Math.round(240 * H2 / W2)}); sm.getContext('2d').drawImage(cv, 0, 0, sm.width, sm.height);
    const logo = new Uint8Array(await (await new Promise(r => sm.toBlob(r, 'image/png'))).arrayBuffer());
    const from = list.find(q => q.name === ok.base), dir = '/THEMES/' + folder(ok.name) + '/', C = ['PRIMARY1', 'PRIMARY2', 'PRIMARY3', 'SECONDARY1', 'SECONDARY2', 'SECONDARY3', 'FOCUS', 'EDIT', 'ACTIVE', 'WARNING', 'DISABLED', 'QM_BG', 'QM_FG'];
    const yml = ['---', 'summary: ', '   name: "' + ok.name + '"', '   author: "EdgeTX Switcher Config"', '   info: "' + ok.base + '"'].concat(from ? ['colors: '].concat(C.filter(k => from.colors[k]).map(k => '   ' + k + ': 0x' + from.colors[k])) : []).join('\r\n') + '\r\n';
    env.themes.drop(folder(ok.name));
    env.themes.add([{path:dir + 'theme.yml', data:new TextEncoder().encode(yml)}, {path:dir + 'background.png', data:png}, {path:dir + 'logo.png', data:logo}]);
    await themesLoad(true);
    if (V.gform && V.gform.key === 2) V.gform.obj.name = ok.name;
    render();
  }
  /* ---------- the picture of the model (/IMAGES, shown by the model picture widget and the model list) ---------- */
  const PIC_W = 192, PIC_H = 114;
  function pictureCanvas(name){
    const c = h('canvas', {class:'mvthc mvpic', width:PIC_W, height:PIC_H, role:'img', 'aria-label':name});
    (async () => { let b = null; try { b = env.themes && await env.themes.file('/IMAGES/' + name); } catch (e) {} const g = c.getContext('2d');
      if (!b){ g.fillStyle = '#8886'; g.font = '16px sans-serif'; g.textAlign = 'center'; g.fillText(t('mvPicGone'), PIC_W / 2, PIC_H / 2); return; }
      try { const im = await createImageBitmap(new Blob([b])), r = Math.min(PIC_W / im.width, PIC_H / im.height); g.drawImage(im, (PIC_W - im.width * r) / 2, (PIC_H - im.height * r) / 2, im.width * r, im.height * r); } catch (e) {} })();
    return c;
  }
  const setPic = (name) => { if (setGroup('hdr', 0, {bitmap:name})) render(); };
  async function pickPicture(){
    let l = []; try { l = (await env.themes.photos()).filter(p => /^\/images\/[^/]+$/i.test(p.path)).map(p => p.path.split('/').pop()).filter(n => n.length <= 14 && /^[\w .+-]+$/.test(n)); } catch (e) {}
    const now = (V.g.hdr.get(0) || grp.hdr(V.base || {})).bitmap; if (now && !l.some(n => n.toLowerCase() === now.toLowerCase())) l.push(now);
    const r = await env.dialog(t('mvPicPick'), (close) => [l.length ? null : h('p', {class:'help', text:t('mvPicEmpty')}), h('div', {class:'mvths', id:'mvPics'}, h('button', {class:'mvth' + (now ? '' : ' on'), 'data-pic':'', on:{click:() => close({n:''})}}, h('b', {text:t('mvPicNone')})),
      l.sort((a, b) => a.localeCompare(b)).map(n => h('button', {class:'mvth' + (n === now ? ' on' : ''), 'data-pic':n, on:{click:() => close({n})}}, pictureCanvas(n), h('b', {text:n}))))], [{l:t('mvCancel'), v:null}], {nolog:true});
    if (r) setPic(r.n);
  }
  async function newPicture(){
    let there = []; try { there = (await env.themes.photos()).filter(p => /^\/images\//i.test(p.path)).map(p => p.path.split('/').pop().toLowerCase()); } catch (e) {}
    const nameIn = h('input', {class:'mvtxt', id:'mvPicName', maxlength:10, style:'width:10rem', on:{input:() => ready()}}), why = h('p', {class:'mvwarn', id:'mvThWhy'});
    const bad = () => { const n = nameIn.value.trim(); return !CT.has() ? t('mvThNoImg') : !/^[A-Za-z0-9][A-Za-z0-9 _-]{0,9}$/.test(n) ? t('mvThBadName') : there.includes(n.toLowerCase() + '.png') ? t('mvPicTaken') : ''; };
    const ready = () => okBtn(bad, why), CT = await cropTool(PIC_W, PIC_H, (nm) => { if (!nameIn.value) nameIn.value = nm.slice(0, 10).trim(); ready(); });
    setTimeout(ready, 0);
    const ok = await env.dialog(t('mvPicNew'), [h('p', {class:'help', text:t('mvPicNewHelp', {w:PIC_W, h:PIC_H})}), h('p', {class:'help', text:t('mvPicNotBg')}), CT.ui, fLine(t('mvThNameL'), nameIn), why], [{l:t('mvCancel'), v:null}, {l:t('mvOk'), v:() => bad() ? null : nameIn.value.trim() + '.png', pri:true}], {nolog:true});
    if (!ok) return;
    env.themes.add([{path:'/IMAGES/' + ok, data:await CT.png()}]); setPic(ok);
  }
  function trainerForm(){
    const F = V.gform, x = F.obj, again = () => render();
    const probs = []; x.forEach((r, c) => { for (const sp of ED.SET_RTRAINER) if (!ED.validSetting(sp, r[sp.k])) probs.push(STICKS[c] + ' ' + labOf('rtr', sp.k)); });
    return h('div', {class:'mvcard mvform', id:'mvGForm', 'data-form':'rad:1'}, h('div', {class:'mvct'}, h('b', {text:t('mvGRad1')})), h('p', {class:'help', text:t('mvRTrHelp')}),
      x.map((r, c) => h('div', {class:'mvfline'}, h('span', {class:'mvflab', text:STICKS[c]}), ED.SET_RTRAINER.map(sp => h('span', {class:'mvrtr'}, h('small', {text:labOf('rtr', sp.k) + ' '}),
        sp.k === 'srcChn' ? h('select', {class:'mvsel', 'data-rtrf':c + ':' + sp.k, on:{change:(e) => { r.srcChn = e.target.value; again(); }}}, sp.v.map(v => h('option', {value:v, text:'CH' + (+v + 1), selected:v === r.srcChn})))
          : specInput(null, 'rtr', sp, r, 'rtr_' + c + '_' + sp.k, again))))),
      probs.length ? h('p', {class:'mvwarn', id:'mvProbs', text:t('mvPartBad', {list:probs.join(', ')})}) : null,
      h('div', {class:'mvbtns'}, h('button', {class:'btn pri', id:'mvFormOk', disabled:!!probs.length, on:{click:() => { if (setRadioGroup(1, cp(x))){ V.gform = null; render(); } }}}, t('mvOk')), h('button', {class:'btn', id:'mvFormCancel', on:{click:() => { V.gform = null; render(); }}}, t('mvCancel'))));
  }
  /* before / after of the settings changed one by one (only the values that change) */
  function specRows(box){
    const rows = [], base = V.base || {};
    const pair = (k2, specs, b, a) => { const ch = specs.filter(sp => !b || !a || String(b[sp.k]) !== String(a[sp.k]));
      return [b ? ch.map(sp => labOf(k2, sp.k) + CL() + valText(k2, sp, b[sp.k])).join(' · ') || '—' : null, a ? ch.map(sp => labOf(k2, sp.k) + CL() + valText(k2, sp, a[sp.k])).join(' · ') || '—' : null]; };
    const put = (title, pr, del) => rows.push(box(title, pr[0] === null ? null : [pr[0]], del ? [t('mvStDel')] : pr[1] === null ? null : [pr[1]]));
    for (const [i, v] of [...V.g.tmr].sort((a, b) => a[0] - b[0])) put(t('mvGTmr', {n:i + 1}), pair('tmr', ED.SET_TIMER, grp.tmr(base, i), v), v === null);
    for (const [i, v] of [...V.g.set].sort((a, b) => a[0] - b[0])) put(t('mvGSet' + i), pair('set' + i, SET_OF[i], grp.set(base, i), v));
    for (const [i, v] of [...V.g.mod].sort((a, b) => a[0] - b[0])){ const b0 = grp.mod(base, i), pr = pair('mod', ED.SET_MODULE, b0, v);
      if (v.crsf && b0.crsf){ const q = pair('crsf', ED.SET_CRSF, b0.crsf, v.crsf); if (q[1] !== '—'){ pr[0] = [pr[0], q[0]].filter(x => x && x !== '—').join(' · ') || '—'; pr[1] = [pr[1], q[1]].filter(x => x && x !== '—').join(' · ') || '—'; } }
      if (v.fs && b0.fs){ const cs = v.fs.map((x, c) => x !== b0.fs[c] ? c : -1).filter(c => c >= 0); if (cs.length){ const fsv = (x) => +x === ED.FS_HOLD ? t('mvFs_hold') : +x === ED.FS_NOPULSE ? t('mvFs_none') : (+x / 10.24).toFixed(1) + ' %';
        pr[0] = [pr[0] !== '—' ? pr[0] : null, cs.map(c => 'CH' + (c + 1) + ' ' + fsv(b0.fs[c])).join(', ')].filter(Boolean).join(' · '); pr[1] = [pr[1] !== '—' ? pr[1] : null, cs.map(c => 'CH' + (c + 1) + ' ' + fsv(v.fs[c])).join(', ')].filter(Boolean).join(' · '); } }
      put(t(i ? 'mvGModExt' : 'mvGModInt'), pr); }
    for (const [i, v] of [...V.g.sen].sort((a, b) => a[0] - b[0])) put(t('mvGSen', {n:i + 1}) + ' ' + ((grp.sen(base, i) || {}).label || ''), pair('sen', ED.SET_SENSOR, grp.sen(base, i), v), v === null);
    for (const [, v] of V.g.sww){ const b = grp.sww(base), c = [...new Set([...Object.keys(b), ...Object.keys(v)])].sort().filter(k => b[k] !== v[k]), w = (x) => c.map(k => k + ' ' + swwTxt(x[k])).join(' · '); put(t('mvGSww'), [w(b), w(v)]); }
    for (const [, v] of V.g.hdr) put(t('mvGHdr'), [grp.hdr(base).bitmap || t('mvThNone'), v.bitmap || t('mvThNone')]);
    const ro = radioObj(V.radioOrig);
    for (const [key, v] of [...V.rg].sort((a, b) => a[0] - b[0])){
      if (key === 0) put(t('mvGRad0'), pair('rad', ED.SET_RADIO, grpR(ro, 0), v));
      else if (key === 2) put(t('mvGRad2'), [grpR(ro, 2).name || t('mvThNone'), v.name || t('mvThNone')]);
      else if (key === 3){ const b = grpR(ro, 3), c = Object.keys(v).filter(k => b[k] !== v[k]), w = (x) => c.map(k => k + ' ' + t('mvQuote', {v:x[k]})).join(' · '); put(t('mvGRad3'), [w(b), w(v)]); }
      else { const b = grpR(ro, 1), c2 = v.map((x, c) => JSON.stringify(x) !== JSON.stringify(b[c]) ? c : -1).filter(c => c >= 0), tx = (x, c) => STICKS[c] + ' ' + t('mvRTrRow', {ch:+x.srcChn + 1, mode:t('mvV_rtr_mode_' + x.mode), w:x.studWeight});
        put(t('mvGRad1'), [c2.map(c => tx(b[c], c)).join(' · '), c2.map(c => tx(v[c], c)).join(' · ')]); }
    }
    return rows;
  }
  function groupRows(){
    const o0 = MR.build(V.orig, V.radioText, env.chosenBoard && env.chosenBoard()), o1 = V.o, rows = [];
    const linesOf = (o, kind, key) => kind === 'mix' ? o.mixes.filter(x => x.ch === key).map(x => lineRow(x, o, 'mix')) : o.inputs.filter(x => x.input === key).map(x => lineRow(x, o, 'in'));
    const box = (title, b, a) => h('div', {class:'mvcard', 'data-rev':title}, h('div', {class:'mvct'}, h('b', {text:title}), ' ', h('span', {class:'mvst', text:t(b == null ? 'mvStNew' : a && a.length === 1 && a[0] === t('mvStDel') ? 'mvStDel' : 'mvStMod')})),
      h('div', {}, h('b', {text:t('mvBefore') + CL()}), b && b.length ? b : t('mvNone2')), h('div', {}, h('b', {text:t('mvAfter') + CL()}), a && a.length ? a : t('mvNone2')));
    for (const ch of [...V.g.mix.keys()].sort((a, b) => a - b)) rows.push(box(t('mvGMix', {n:ch + 1}), linesOf(o0, 'mix', ch), linesOf(o1, 'mix', ch)));
    for (const n of [...V.g.inp.keys()].sort((a, b) => a - b)) rows.push(box(t('mvGInp', {n:n + 1}) + (o1.ctx.inputs[n] ? ' ' + o1.ctx.inputs[n] : ''), linesOf(o0, 'inp', n), linesOf(o1, 'inp', n)));
    const outTxt = (o, ch) => { const x = o.outputs[ch]; return [t('mvOut', {min:x.min, max:x.max, ofs:x.offset, rev:x.revert ? t('mvRev') : ''}) + ' · PPM ' + x.ppmCenter + (x.sym ? ' · ' + t('mvFSym') : '') + (x.name ? ' · ' + x.name : '')]; };
    for (const ch of [...V.g.out.keys()].sort((a, b) => a - b)) rows.push(box(t('mvGOut', {n:ch + 1}), outTxt(o0, ch), outTxt(o1, ch)));
    const cvTxt = (c) => [h('span', {}, (c.name ? c.name + ' · ' : '') + t(c.type ? 'mvCvFree' : 'mvCvStd') + ' · ' + c.count + ' pts' + (c.smooth ? ' · ' + t('mvFCvSmooth') : '') + CL() + c.y.slice(0, c.count).join(' '))];
    for (const n of [...V.g.cur.keys()].sort((a, b) => a - b)) rows.push(box(t('mvGCur', {n}), cvTxt(grp.cur(V.base || {}, n)), cvTxt(V.g.cur.get(n))));
    const fmTxt = (o, i) => { const f = o.fms.find(x => x.n === i); if (!f) return null;
      return [[f.name || '', i ? (f.sw && f.sw.t) || '' : t('mvAlways'), (f.fadeIn || f.fadeOut) ? t('mvFmFade', {i:(f.fadeIn / 10) + ' s', o:(f.fadeOut / 10) + ' s'}) : ''].filter(Boolean).join(' · '),
        h('div', {class:'mvbits'}, f.trims.slice(0, trimCount(o)).map(x => x.name + ' ' + (x.kind === 'off' ? t('mvTrimNone') : x.kind === '3pos' ? t('mvTrim3pos') : (x.kind === 'own' ? t('mvTrimOwn') : t('mvTrimFrom', {n:x.fm})) + (x.add ? t('mvTrimAdd') : '') + (x.kind === 'own' || x.add ? ' = ' + x.value : ''))).join(' · '))]; };
    for (const i of [...V.g.fm.keys()].sort((a, b) => a - b)) rows.push(box('FM' + i, fmTxt(o0, i), V.g.fm.get(i) === null ? [t('mvStDel')] : fmTxt(o1, i)));
    const gvTxt = (o, g) => { const d = o.gvars[g]; if (!d) return null; const shown = [0, ...o.fms.map(f => f.n)];
      return [(d.name ? d.name + ' · ' : '') + t('mvGvRange', {min:d.prec ? (d.min / 10).toFixed(1) : d.min, max:d.prec ? (d.max / 10).toFixed(1) : d.max}) + (d.unit === 1 ? ' %' : ''),
        h('div', {class:'mvbits'}, d.vals.map((v, f) => shown.includes(f) ? 'FM' + f + ' ' + gvVal(d, v) : null).filter(Boolean).join(' · '))]; };
    for (const g of [...V.g.gv.keys()].sort((a, b) => a - b)) rows.push(box('GV' + (g + 1), gvTxt(o0, g), gvTxt(o1, g)));
    const sfTxt = (o, i) => { const f = o.sfs.find(x => x.n === i + 1); if (!f) return null;
      return [(MODELUI_SF[f.func] || f.func) + ' · ' + t('mvWhen', {sw:f.sw.t}) + (f.def.params.length ? ' → ' + f.def.params.map(p => p.key === 'gvMode' ? t('mvSfGvM_' + p.t) : p.t).join(', ') : ''),
        h('div', {class:'mvbits'}, [!f.def.active ? t('mvSfOff') : null, f.def.repeat ? t('mvRepeat', {v:repeatText(f.func, f.def.repeat)}) : null].filter(Boolean).join(' · '))]; };
    for (const i of [...V.g.sf.keys()].sort((a, b) => a - b)) rows.push(box('SF' + (i + 1), sfTxt(o0, i), V.g.sf.get(i) === null ? [t('mvStDel')] : sfTxt(o1, i)));
    const scrTxt = (v) => v ? [scrLayoutName(v.layout) + ' · ' + (/AM$/.test(v.layout) ? t('mvScrApp') : SCR_OPTS.filter((k, j) => v.opts[j] === '1').map(k => t(k, {pots:potPair()})).join(', ') || t('mvNone2'))] : null;
    for (const i of [...V.g.scr.keys()].sort((a, b) => a - b)) rows.push(box(t('mvGScr', {n:i + 1}), scrTxt(grp.scr(V.base || {}, i)), scrTxt(V.g.scr.get(i))));
    rows.push(...specRows(box));
    return rows;
  }
  /* the changes, in sentences (review and the confirmations of writing) */
  function changeRows(){
    const o0 = MR.build(V.orig, V.radioText, env.chosenBoard && env.chosenBoard()), o1 = V.o;
    return [...V.edits.keys()].sort((a, b) => a - b).map(n => {
      const b = origLs(n), a = V.edits.get(n);
      const u = usedBy(a ? o1 : o0, 'ls', n);
      return h('div', {class:'mvcard', 'data-rev':n}, h('div', {class:'mvct'}, h('b', {text:'L' + n}), ' ', h('span', {class:'mvst', text:t(lsState(n) === 'del' ? 'mvStDel' : lsState(n) === 'new' ? 'mvStNew' : 'mvStMod')})),
        h('div', {}, h('b', {text:t('mvBefore') + CL()}), sentenceOf(o0, b, n)), h('div', {}, h('b', {text:t('mvAfter') + CL()}), sentenceOf(o1, a, n)),
        u.length ? h('div', {class:'mvused', text:t('mvUsedBy2', {list:u.map(x => x.t).join(', ')})}) : null);
    }).concat(groupRows());
  }
  const fileBase = () => String(V.file).split('/').pop() || 'model.yml';
  /* the changes waiting, each before / after */
  async function seeChanges(){ await env.dialog(t('mvSeeChanges'), h('div', {id:'mvChanges'}, changeRows(), h('p', {class:'help', text:t('mvSaveHow')})), [{l:'OK', v:true, pri:true}], {nolog:true}); }
  function dirtyMark(){
    const p = pend();
    if (p !== (V.lastPend || 0)){ V.lastPend = p; env.modelChanged && env.modelChanged(); }
    document.body.classList.toggle('isdirty', !!(V.on && (p || (env.isDirtyTxt && env.isDirtyTxt()))));
  }
  /* versions of the model kept on this device (before and after each writing) */
  async function history(){
    const list = env.modelVersions ? await env.modelVersions(fileBase()) : [];
    let close;
    await env.dialog(t('mvHistTitle', {file:fileBase()}), (c) => { close = c; return list.length ? h('div', {class:'xmenu', id:'mvHistList'}, list.map((v, i) => h('div', {class:'xdrow'},
      h('span', {class:'xtx'}, h('b', {text:env.fmtDate(v.ts)}), h('small', {text:t(v.kind === 'saved' ? 'mvHistSaved' : 'mvHistBefore') + (v.where ? ' · ' + v.where : '')})),
      h('button', {class:'btn', 'data-hld':i, on:{click:async () => { if (!(await loadVersion(v))) return; }}}, t('mvHistLoad')),
      h('button', {class:'btn', 'data-hdl':i, on:{click:() => { const a = h('a', {href:URL.createObjectURL(new Blob([v.text], {type:'text/yaml'})), download:fileBase().replace(/\.ya?ml$/i, '') + '_' + new Date(v.ts).toISOString().slice(0, 16).replace(/[-:T]/g, '') + '.yml'}); document.body.append(a); a.click(); setTimeout(() => a.remove(), 2000); }}}, t('mvHistDl'))))) : h('p', {class:'help', text:t('mvHistNone')}); }, [{l:'OK', v:true, pri:true}], {nolog:true});
  }
  /* an older version of the model taken back: nothing is written before the next Save, which shows what changes */
  async function loadVersion(v){
    let R = null; try { R = Y.read(v.text, {kind:'model'}); } catch (e) {}
    if (!R || !R.known || Y.serious(R.issues).length){ toast(t('mvHistBad')); return false; }
    if (!(await env.dialog(t('mvHistLoad'), [h('p', {id:'mvHistAsk', text:t('mvHistAsk', {date:env.fmtDate(v.ts)})}), V.text ? env.crit(ED.criticalDiff({model:V.text}, {model:v.text})) : null], [{l:t('mvCancel'), v:false}, {l:t('mvHistLoad'), v:true, pri:true}]))) return false;
    record(t('mvHistLoad'));
    const ed = V.edit, rt = V.radioOrig, rn = V.radioText; setFile(v.text, rt, V.file, null); V.edit = ed; if (rn !== rt){ V.radioText = rn; V.radioOrig = rt; }
    env.taken && env.taken(); render(); toast(t('mvHistLoaded', {date:env.fmtDate(v.ts)}));
    return true;
  }
  /* Read / Write (button of the top bar). Leaving Write keeps the changes validated; a form still open is asked about */
  function setMode(on){
    if (!V.o || V.edit === !!on || guard()) return;
    V.edit = !!on; V.nag = false;
    if (V.edit && (V.sec === 'all' || V.sec === 'check')) V.sec = 'ls';
    render();
  }
  /* ---------- the check button of the top bar: what is wrong, in the order of gravity ---------- */
  function status(){
    const o = V.o, list = [];
    if (V.err) list.push({sev:'err', text:V.err});
    if (o){
      const r = o.read, bad = Y.serious(r.issues).length;
      if (!r.known) list.push({sev:'warn', text:t('mvUnknownVer', {ver:o.semver || '?', list:Y.versions().join(', ')}), sec:'check'});
      else if (bad) list.push({sev:'err', text:statusLine(o), sec:'check'});
      const un = r.known ? unlinked().length : 0; if (un) list.push({sev:'info', text:t('lkTodo', {n:un}), sec:'link'});
      if (r.known && r.roundTrip === false) list.push({sev:'err', text:t('mvRTko'), sec:'check'});
      if (V.radioText){ const d = Y.declaredChecksum(V.radioText); if (d !== null && d !== Y.checksum(V.radioText)) list.push({sev:'warn', text:t('mvRadioSum', {ok:t('mvSumBad')}), sec:'check'}); }
      else list.push({sev:'info', text:t('mvStNoRadio'), sec:'radio'});
      for (const x of o.warnings) if (x.id === 'lsMissing') list.push({sev:'warn', text:t('mvW_lsMissing', {n:x.n, where:x.where.k === 'mix' ? 'CH' + x.where.ch : x.where.k === 'ls' ? 'L' + x.where.n : x.where.k === 'sf' ? 'SF' + x.where.n : 'I' + x.where.n}), sec:x.where.k === 'mix' ? 'channels' : x.where.k === 'sf' ? 'sf' : x.where.k === 'ls' ? 'ls' : 'inputs'});
    }
    const bp = env.btnPoints ? env.btnPoints() : null; if (bp && bp.e + bp.w) list.unshift({sev:bp.e ? 'err' : 'warn', text:t('ptsButtons', {n:bp.e + bp.w}), n:bp.e + bp.w, buttons:true});
    const n = list.reduce((a, x) => a + (x.sev === 'info' ? 0 : x.n || 1), 0), level = list.some(x => x.sev === 'err') ? 'err' : n ? 'warn' : 'ok';
    const head = !o && !V.err ? '' : n ? t('mvStPoints', {n}) : t('mvStOk');
    const pl = env.placeName ? env.placeName() : '';
    const where = o ? t('mvHead', {name:o.name || V.file, ver:o.semver}) + ' · ' + t('mvFile', {file:V.file}) + (pl ? ' · ' + t('mvPlace', {place:pl}) : '') : '';
    return {has:!!(o || V.err), level, list, head, where, tip:[head, where, pend() ? t('mvPending', {n:pend()}) : ''].filter(Boolean).join('\n')};
  }
  /* the points of the model and of the radio alone, for the count shown on both pages */
  const points = () => { const l = status().list.filter(x => !x.buttons); return {e:l.filter(x => x.sev === 'err').length, w:l.filter(x => x.sev === 'warn').length}; };
  /* what the flight depends on, in one glance */
  function flightLines(o){
    const base = Y.obj(o.read.doc.root) || {}, ro = radioObj(V.radioText) || {}, c = ED.critical(base, ro), out = [];
    const chan = (ch) => { const x = o.channels.find(q => q.ch === ch); return x && x.lines && x.lines.length ? x.lines : null; };
    const m = (base.moduleData || {})[0] || (base.moduleData || {})[1], cr = m && m.mod && m.mod.crsf;
    if (V.radioText) out.push([t('mvFlSticks'), t('mvFlMode', {n:(+ro.stickMode || 0) + 1}), 'radio']);
    out.push([t('mvFlThr'), c.thrCh.length ? c.thrCh.map(x => 'CH' + (x + 1)).join(', ') + (base.throttleReversed === '1' ? ' · ' + t('mvK_set0_throttleReversed') : '') : t('mvFlNoThr'), 'channels']);
    const l5 = chan(4);
    out.push([t('mvFlArm'), cr && String(cr.crsfArmingMode) === '1' ? t('mvV_crsf_crsfArmingMode_1') + CL() + MR.sw(cr.crsfArmingTrigger || 'NONE', o.ctx).t
      : 'CH5' + (l5 ? ' · ' + l5.map(q => (q.name ? q.name + CL() : '') + q.src.t + (q.sw && !q.sw.none && q.sw.t !== '—' ? ' ' + t('mvWhen', {sw:q.sw.t}) : '')).join(' ; ') : ' · ' + t('mvFlNone')), 'channels']);
    if (m) out.push([t('mvModules'), modName(m.type) + ' · CH' + (+m.channelsStart + 1) + '–CH' + (+m.channelsStart + (+m.channelsCount || 16)), 'more']);
    if (m) out.push([t('mvK_mod_failsafeMode'), ED.failsafeUsed(m) ? t('mvV_mod_failsafeMode_' + (m.failsafeMode || 'NOT_SET')) : t('mvFsRx'), 'more']);
    out.push([t('mvFlWarn'), base.disableThrottleWarning === '1' ? t('mvFlWarnOff') : t('mvFlWarnOn'), 'more']);
    return out;
  }
  const modName = (ty) => String(ty || '').replace(/^TYPE_/, '').replace('CROSSFIRE', 'CRSF / ELRS').replace(/_/g, ' ');
  /* the panel opened by the check button */
  function panel(close){
    const s2 = status(), o = V.o, goSec = (sec) => { if (guard()){ if (window.innerWidth < 900) close(); return; } V.sec = sec; V.focus = null; if (window.innerWidth < 900) close(); render(); };
    const out = [h('p', {class:'mvpst ' + s2.level, id:'mvStatus'}, h('b', {text:s2.head}))];
    for (const x of s2.list) out.push(h(x.sec || x.buttons ? 'button' : 'p', {class:'iss ' + (x.sev === 'err' ? 'error' : x.sev), id:x.buttons ? 'ptsButtons' : null, 'data-iss':x.sec || '', on:x.buttons ? {click:() => env.toButtons()} : x.sec ? {click:() => goSec(x.sec)} : null}, h('span', {text:x.text})));
    if (!o) return out;
    out.push(h('div', {class:'mvpc mvsum'}, h('b', {text:t('mvHead', {name:o.name || V.file, ver:o.semver})}), h('div', {class:'mvbits', id:'mvWhere', text:[t('mvFile', {file:V.file}), env.placeName && env.placeName() ? t('mvPlace', {place:env.placeName()}) : '', o.radio ? t('mvRadioFile') : t('mvNoRadio')].filter(Boolean).join(' · ')}),
      h('div', {class:'mvbits', text:pend() ? t('mvPending', {n:pend()}) : t('mvStSaved')}), h('div', {class:'mvbits', id:'mvModeText', text:t(V.edit ? 'mvEditRO' : 'mvRO')})));
    out.push(h('div', {class:'mvpc', id:'mvFlight'}, h('b', {text:t('mvFlT')}), h('dl', {class:'mvdl'}, flightLines(o).map(([a, b, sec]) => [h('dt', {text:a}), h('dd', {}, h('button', {class:'linkbtn', 'data-fl':sec, on:{click:() => goSec(sec)}}, b))]))));
    if (lkBase()){ const gp = h('div', {class:'mvbits', id:'mvGround', text:t('lkBusy')}); out.push(h('div', {class:'mvpc'}, h('b', {text:t('sGround')}), gp, h('button', {class:'btn small', id:'mvPanelGround', on:{click:() => goSec('ground')}}, t('grOpen'))));
      lkMeasure((K) => { if (V.o){ const q = groundState(groundItems(V.o, K)); gp.textContent = t('grProg', {a:q.ok, n:q.n}) + (q.old ? ' · ' + t('grOldN', {n:q.old}) : ''); } }); }
    const used = [[t('sLs'), o.ls.length, 64], [t('sSf'), o.sfs.length, 64], [t('sGv'), o.gvars.filter(g => g.set || usedBy(o, 'gv', g.n - 1).length).length, 15]];
    out.push(h('div', {class:'mvpc'}, h('b', {text:t('mvRoomT')}), h('div', {class:'mvbits', text:used.map(([a, n, m]) => a + CL() + n + ' / ' + m).join(' · ')})));
    out.push(h('div', {class:'mvpc'}, h('b', {text:t('sCheck')}), h('p', {class:'mvbits', text:statusLine(o)}), h('button', {class:'btn small', id:'mvPanelCheck', on:{click:() => goSec('check')}}, t('mvStDetail'))));
    return out;
  }
  /* ---------- the page ---------- */
  function render(){
    const root = $('#modelview'); if (!root) return;
    /* the tab « Connect » is drawn again after each change: the control in use keeps the keyboard */
    const ae = V.sec === 'wire' && document.activeElement && root.contains(document.activeElement) ? document.activeElement : null, keepFocus = !ae ? '' : ae.id ? '#' + CSS.escape(ae.id) : ['c', 'n', 'p', 'act', 'arm', 'st'].filter(k => ae.dataset && ae.dataset[k] !== undefined).map(k => '#wr [data-' + k + '="' + CSS.escape(ae.dataset[k]) + '"]')[0] || '';
    syncO(); if (!isBusy()) V.nag = false;
    dirtyMark();
    env.onRender && env.onRender();
    const kids = [];
    /* the changes wait in the editor: saved with the whole set (menu Save · Export of the top bar) */
    if (pend()) kids.push(h('div', {class:'mvpending', id:'mvPending'}, h('b', {}, t('mvPendN', {n:pend()}), h('span', {class:'mvpend2', text:t('mvPend2')})),
      env.demo && env.demo() ? null : h('button', {class:'btn pri', id:'mvSaveSet', on:{click:() => { if (!guard() && env.save) env.save(); }}}, t('mvSaveSet')),
      h('button', {class:'btn', id:'mvSeeAll', on:{click:() => { if (!guard()) seeChanges(); }}}, t('mvSeeChanges')),
      h('button', {class:'btn', id:'mvDropAll', on:{click:() => { if (guard()) return; record(t('mvDropAll')); clearEdits(); rebuild(); render(); toast(t('mvDropped')); }}}, t('mvDropAll'))));
    if (V.err) kids.push(h('p', {class:'mvwarn', id:'mvErr', text:V.err}));
    const o = V.o;
    if (!o){ kids.push(h('div', {class:'mvempty', id:'mvEmpty'}, h('p', {text:env.hasSet && env.hasSet() && env.placeName && env.placeName() ? t('mvNoneSet', {place:env.placeName()}) : t('mvNoneOpen')}),
      h('button', {class:'btn pri', id:'mvOpenMenu', on:{click:() => env.openMenu && env.openMenu()}}, t('mvOpenMenu')))); root.replaceChildren(h('div', {class:'mvwrap'}, kids)); return; }
    const tab = (k) => h('button', {class:'mvtab' + (V.sec === k ? ' on' : ''), role:'tab', 'aria-selected':String(V.sec === k), 'data-sec':k, title:t(SECKEY[k]) + (t('mvT_' + k) !== 'mvT_' + k ? CL() + t('mvT_' + k) : ''), 'aria-label':t(SECKEY[k]), 'aria-disabled':isBusy() && V.sec !== k ? 'true' : null,
      on:{click:() => { if (V.sec === k || guard()) return; V.sec = k; V.focus = null; render(); }}}, h('span', {class:'mvti', svg:ICON[k]}), h('span', {class:'mvtl', text:t(SECKEY[k])}));
    /* simplified display: the parts a pilot uses; the others behind one button. The part shown and the parts changed always stay */
    const simple = !!(env.simple && env.simple()), shown = (k) => !simple || V.moreTabs || BASIC.includes(k) || V.sec === k || touched(k), hidden = simple ? SECS.filter(k => !BASIC.includes(k)).length : 0;
    const was = root.querySelector('.mvnav'), left = was ? was.scrollLeft : 0, down = was ? was.scrollTop : 0;
    const nav = h('nav', {class:'mvnav' + (isBusy() ? ' wait' : ''), role:'tablist'}, GROUPS.map(([g, all]) => { const ks = all.filter(shown); return ks.length ? h('div', {class:'mvgrp', role:'presentation'}, h('span', {class:'mvgt', text:t(g)}), ks.map(tab)) : null; }).filter(Boolean),
      simple ? h('div', {class:'mvgrp', role:'presentation'}, h('button', {class:'mvtab mvmore', id:'mvMore', type:'button', 'aria-expanded':String(!!V.moreTabs), title:t(V.moreTabs ? 'mvLessTip' : 'mvMoreTip'), 'aria-label':t(V.moreTabs ? 'mvLess' : 'mvMore', {n:hidden}), on:{click:() => { V.moreTabs = !V.moreTabs; render(); }}}, h('span', {class:'mvti', svg:P1(V.moreTabs ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6')}), h('span', {class:'mvtl', text:t(V.moreTabs ? 'mvLess' : 'mvMore', {n:hidden})}))) : null);
    const body = h('section', {class:'mvbody', id:'mvBody'}, h('h2', {}, h('span', {class:'mvti', svg:ICON[V.sec]}), t(SECKEY[V.sec])), S[V.sec](o));
    kids.push(h('div', {class:'mvmain'}, nav, body));
    root.replaceChildren(h('div', {class:'mvwrap'}, kids));
    body.querySelectorAll('[data-wait]').forEach(e => e.setAttribute('aria-disabled', 'true'));
    if (V.nag) body.prepend(nagBar());
    { const pb = document.getElementById('mvPending'); root.style.setProperty('--pendh', pb ? pb.offsetHeight + 'px' : '0px'); root.style.setProperty('--pendm', pb ? '2rem' : '0px'); }   /* the tabs and the message stay below the bar of the waiting changes */
    if (V.sec === 'test' || V.sec === 'wire'){ env.test.sync(); env.test.run(); }
    if (keepFocus){ const el = document.querySelector(keepFocus); if (el && document.activeElement === document.body) el.focus({preventScroll:true}); }
    /* small screens: the tabs are one line of pictograms; the one shown stays in sight */
    const on = nav.querySelector('.mvtab.on'); if (on && nav.scrollWidth > nav.clientWidth + 2){ nav.scrollLeft = left; const a = on.getBoundingClientRect(), b = nav.getBoundingClientRect(); if (V.navSec !== V.sec || a.left < b.left + 40 || a.right > b.right - 40) nav.scrollLeft += (a.left + a.width / 2) - (b.left + b.width / 2); }
    if (on && nav.scrollHeight > nav.clientHeight + 2 && nav.scrollWidth <= nav.clientWidth + 2){ nav.scrollTop = down; const a = on.getBoundingClientRect(), b = nav.getBoundingClientRect(); if (a.top < b.top + 6) nav.scrollTop -= b.top + 6 - a.top; else if (a.bottom > b.bottom - 6) nav.scrollTop += a.bottom - b.bottom + 6; }
    if (V.navSec !== V.sec && !V.focus) root.scrollTop = 0;
    V.navSec = V.sec;
  }
  /* a button that waits for the change being typed says why, instead of being grey without a word */
  { const root = $('#modelview'), stop = (e) => { const w = e.target.closest && e.target.closest('[data-wait]'); if (!w || (e.type === 'keydown' && !['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(e.key))) return; e.preventDefault(); e.stopPropagation(); if (e.type === 'click' || e.type === 'keydown' || (e.type === 'pointerdown' && w.tagName === 'SELECT')) guard(); };
    if (root) for (const ev of ['pointerdown', 'mousedown', 'click', 'keydown']) root.addEventListener(ev, stop, true); }

  const WU = WIREUI({h, t, T, V, env, LK, ED, MR, Y, toast, render, go, guard, setMode, canSections, setMany, lkBase, lkMeasure, radioObj, ppmOf, lsText, lineRow, slider, momentary, swApi, CL, stickMode, trimPlace, trimCount, trimUse, crit:env.crit, group:(at, then) => group(at, then)});

  return {open, close, render, reread:() => { if (V.text) try { buildO(); } catch (e) {} }, setMany, wire:WU, shares, regroup, group, linkRow, linkDialog, autoLink, unlinked, section:(k) => { V.sec = k; V.focus = null; }, setEdit:setMode, guard, restore, snap, paintLive, status, points, sync:syncO, panel, themesChanged:() => { themeList = null; themeDrawn.clear(); }, board, setText, loadSet, clearSet, setRadio, getSet, afterSave, history, dirtyMark, get on(){ return V.on; }, get dirty(){ return pend() > 0; }, state:V, diffNames, changeRows, current:() => V.o ? {text:V.text, name:V.o.name, file:fileBase(), pending:pend()} : null};
}
if (typeof module !== 'undefined') module.exports = {MODELUI_TEXT, MODELUI_SF};
