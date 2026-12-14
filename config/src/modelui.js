/* ===== MODELUI: the "EdgeTX model" view: every setting of a model in plain words, and the logical switches edited =====
   Opened from the top bar or the welcome screen; uses the shell of the editor (top bar, SD card folder, journal,
   language). Read mode: nothing is written. Edit mode (logical switches): the changes wait aside, the views and the live
   test use them; MODELEDIT applies them to the original file and checks them; the review shows each change before / after,
   then the model is saved on the card (after a zip copy of the original, read back identical) or downloaded.
   Data from MODELREAD (decoding), ETXYAML (format check), MODELEDIT (changes), MODELSIM (live test).
   Created by app.js with its helpers: MODELUI({h, t, $, toast, Struct, structModels, needSD, logAdd, dialog, Busy, Fsx, enc8, dec8,
   applyPlan, grant, BACKUP_DIR, ownLs, pickSD, onEnter, onLeave}). ===== */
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
  mvBadFmt:'{n} écart(s) avec le format EdgeTX {ver} de la radio « {board} » : voir Vérification.', mvUnknownVer:'Version d’EdgeTX non couverte ({ver}) : lecture sans vérification du format (versions vérifiées : {list}).',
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
  mvFmHelp:'Phases de vol définies, avec le réglage de chaque trim. FM0 est la phase par défaut. Un trim désactivé ne règle plus le neutre de son manche : ses boutons peuvent alors servir à autre chose, par exemple à tourner les pages d’EdgeTX Switcher.', mvFmFade:'fondu entrée {i} / sortie {o}', mvPotsH:'Potentiomètres et curseurs', mvPotsHelp:'Leur type et leur nom se règlent dans la radio (Matériel), pour toute la radio. Les curseurs affichés à l’écran (S1 / S2) se règlent, eux, par écran du modèle : partie Écrans.', mvTrimsH:'Trims', mvTrimCard:'Trim {s}', mvPotNone:'désactivé dans la radio (aucun)', mvPotPot:'potentiomètre', mvPotDet:'potentiomètre avec cran central', mvPotSl:'curseur', mvPotMp:'sélecteur multipositions', mvPotAxis:'axe', mvPotSw:'interrupteur', mvPotUnknown:'type inconnu (pas de RADIO/radio.yml)', mvPotInv:'inversé', mvPotUnused:'utilisé par aucun réglage du modèle', mvSwPage:'Page {n} / {of}', mvSwPrev:'Page précédente', mvSwNext:'Page suivante', mvSwFooter:'Menu Footer', mvSwLocked:'Radio verrouillée (armée) : les boutons ne répondent plus, comme sur la radio.', mvNoSwitcher:'SW1–SW6 manipulés directement : ouvrez le fichier des boutons de ce modèle pour les essayer par les pages d’EdgeTX Switcher.', mvLuaOther:'scripts Lua {list}', sScr:'Écrans', mvGScr:'Écran {n}', mvScrApp:'App mode', mvScrTop:'Barre du haut', mvScrFm:'Mode de vol', mvScrSl:'Curseurs ({pots})', mvScrTr:'Trims', mvScrMir:'Miroir', mvScrEmpty:'aucun widget', mvScrAppNote:'App mode : un seul widget sur tout l’écran, sans barre du haut, curseurs ni trims d’EdgeTX (mode tactile d’EdgeTX Switcher).', mvScrHelp:'Les vues principales du modèle (écrans) : disposition, widgets, et ce qu’EdgeTX affiche autour (barre du haut, mode de vol, curseurs, trims). Chaque élément affiché réduit la place des widgets.', mvScrFitOk:'Le widget EdgeTX Switcher a la place qu’il exige.', mvScrFitBad:'Le widget EdgeTX Switcher n’a pas sa place : il exige la disposition 1 x 1 avec la barre du haut seule (sans mode de vol, curseurs {pots} ni trims), ou App mode. La radio affichera « écran en disposition 1x1 exigé ». EdgeTX Switcher le corrige à chaque sauvegarde ou copie depuis la page des boutons ; ici : « Donner sa place au widget ».', mvScrFix:'Donner sa place au widget', mvScrToApp:'Passer en App mode (mode tactile)', mvScrTo1x1:'Passer en 1 x 1 avec la barre du haut', mvAddFm:'Ajouter une phase de vol', mvFmUsed:'FM{n} est utilisée par : {list}. Ces réglages ne la trouveront plus.', mvFm0:'phase par défaut, active quand aucune autre ne l’est', mvFmDelQ:'Supprimer la phase FM{n} ?', mvFmDelNote:'Son nom, son inter, ses fondus, ses trims et ses valeurs des variables globales sont effacés.', mvFmNoSw:'Sans inter, cette phase ne sera jamais active.', mvFFadeIn:'Fondu d’entrée', mvFFadeOut:'Fondu de sortie', mvFmTrimHelp:'« celui de FMn » : le trim de cette phase est partagé avec FMn ; « + » : avec un décalage propre à cette phase. Un trim désactivé ne règle plus le neutre de son manche.', mvTrimPlus:'+ décalage', mvGvOther:'Régler une autre variable…', mvGvPopup:'valeur affichée quand elle change', mvGvPopupL:'Afficher la valeur sur la radio quand elle change', mvGvUnit:'Unité', mvGvUnitNone:'aucune', mvGvPrec:'Précision', mvGvPrec0:'unité (1)', mvGvPrec1:'dixième (0,1)', mvGvVals:'Valeur dans chaque phase de vol', mvGvOwn:'Valeur propre', mvGvValHelp:'« = FMn » : la phase reprend la valeur de la phase n. La valeur reste comprise entre le minimum et le maximum.', mvP_range:'minimum et maximum', mvP_gvval:'valeur hors de la plage', mvP_trim:'trim', mvP_fadeIn:'fondu d’entrée', mvP_fadeOut:'fondu de sortie', mvTrimNone:'désactivé', mvTrimOwn:'propre', mvTrimFrom:'celui de FM{n}', mvTrimAdd:' (+)', mvTrims:'Trims :', mvTrim3pos:'utilisé comme inter 3 positions',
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
  mvPending:'{n} modification(s) en attente', mvSaveBtn:'Voir et enregistrer…', mvDropAll:'Tout annuler', mvDropAllQ:'Annuler toutes les modifications en attente ?', mvDropQ:'{n} modification(s) en attente ne sont pas enregistrées. Les abandonner pour ouvrir un autre modèle ?', mvDropGo:'Abandonner',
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
  mvBadFmt:'{n} difference(s) with the EdgeTX {ver} format of the “{board}” radio: see Check.', mvUnknownVer:'EdgeTX version not covered ({ver}): read without format check (checked versions: {list}).',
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
  mvFmHelp:'Flight modes defined, with the setting of each trim. FM0 is the default mode. A trim that is off no longer adjusts the centre of its stick: its buttons can then be used for something else, for example to turn the EdgeTX Switcher pages.', mvFmFade:'fade in {i} / out {o}', mvPotsH:'Pots and sliders', mvPotsHelp:'Their type and name are set in the radio (Hardware), for the whole radio. The sliders shown on the screen (S1 / S2) are set per screen of the model: Screens part.', mvTrimsH:'Trims', mvTrimCard:'Trim {s}', mvPotNone:'disabled in the radio (none)', mvPotPot:'pot', mvPotDet:'pot with centre detent', mvPotSl:'slider', mvPotMp:'multi-position switch', mvPotAxis:'axis', mvPotSw:'switch', mvPotUnknown:'unknown type (no RADIO/radio.yml)', mvPotInv:'inverted', mvPotUnused:'used by no setting of the model', mvSwPage:'Page {n} / {of}', mvSwPrev:'Previous page', mvSwNext:'Next page', mvSwFooter:'Footer menu', mvSwLocked:'Radio locked (armed): the buttons no longer respond, as on the radio.', mvNoSwitcher:'SW1–SW6 moved directly: open the buttons file of this model to try them through the EdgeTX Switcher pages.', mvLuaOther:'Lua scripts {list}', sScr:'Screens', mvGScr:'Screen {n}', mvScrApp:'App mode', mvScrTop:'Top bar', mvScrFm:'Flight mode', mvScrSl:'Sliders ({pots})', mvScrTr:'Trims', mvScrMir:'Mirror', mvScrEmpty:'no widget', mvScrAppNote:'App mode: one widget on the whole screen, without the EdgeTX top bar, sliders or trims (EdgeTX Switcher touch mode).', mvScrHelp:'The main views of the model (screens): layout, widgets, and what EdgeTX shows around them (top bar, flight mode, sliders, trims). Each item shown takes room from the widgets.', mvScrFitOk:'The EdgeTX Switcher widget has the room it needs.', mvScrFitBad:'The EdgeTX Switcher widget does not have its room: it needs the 1 x 1 layout with the top bar only (no flight mode, {pots} sliders or trims), or App mode. The radio will show “1x1 layout required”. EdgeTX Switcher fixes it at each save or copy from the buttons page; here: “Give the widget its room”.', mvScrFix:'Give the widget its room', mvScrToApp:'Switch to App mode (touch mode)', mvScrTo1x1:'Switch to 1 x 1 with the top bar', mvAddFm:'Add a flight mode', mvFmUsed:'FM{n} is used by: {list}. These settings will no longer find it.', mvFm0:'default mode, active when no other one is', mvFmDelQ:'Delete flight mode FM{n}?', mvFmDelNote:'Its name, switch, fades, trims and global variable values are cleared.', mvFmNoSw:'Without a switch, this mode will never be active.', mvFFadeIn:'Fade in', mvFFadeOut:'Fade out', mvFmTrimHelp:'“trim of FMn”: the trim of this mode is shared with FMn; “+”: with an offset of this mode. A trim that is off no longer adjusts the centre of its stick.', mvTrimPlus:'+ offset', mvGvOther:'Set another variable…', mvGvPopup:'value shown when it changes', mvGvPopupL:'Show the value on the radio when it changes', mvGvUnit:'Unit', mvGvUnitNone:'none', mvGvPrec:'Precision', mvGvPrec0:'whole (1)', mvGvPrec1:'tenth (0.1)', mvGvVals:'Value in each flight mode', mvGvOwn:'Own value', mvGvValHelp:'“= FMn”: the mode takes the value of mode n. The value stays between the minimum and the maximum.', mvP_range:'minimum and maximum', mvP_gvval:'value out of range', mvP_trim:'trim', mvP_fadeIn:'fade in', mvP_fadeOut:'fade out', mvTrimNone:'off', mvTrimOwn:'own', mvTrimFrom:'trim of FM{n}', mvTrimAdd:' (+)', mvTrims:'Trims:', mvTrim3pos:'used as a 3-position switch',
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
  mvPending:'{n} change(s) waiting', mvSaveBtn:'Review and save…', mvDropAll:'Cancel all', mvDropAllQ:'Cancel every change waiting?', mvDropQ:'{n} change(s) waiting are not saved. Drop them to open another model?', mvDropGo:'Drop',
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
/* special functions: names as on the radio (English, like the firmware's menus) */
const MODELUI_SF = {OVERRIDE_CHANNEL:'Override', TRAINER:'Trainer', INSTANT_TRIM:'Instant trim', RESET:'Reset', SET_TIMER:'Set timer', ADJUST_GVAR:'Adjust GV', VOLUME:'Volume', SET_FAILSAFE:'Set failsafe', RANGECHECK:'Range check', BIND:'Module bind',
  PLAY_SOUND:'Play sound', PLAY_TRACK:'Play track', PLAY_VALUE:'Play value', PLAY_SCRIPT:'Lua script', BACKGND_MUSIC:'BG music', BACKGND_MUSIC_PAUSE:'BG music pause', VARIO:'Vario', HAPTIC:'Haptic', LOGS:'SD logs', BACKLIGHT:'Backlight',
  SCREENSHOT:'Screenshot', RACING_MODE:'Racing mode', DISABLE_TOUCH:'No touch', SET_SCREEN:'Set main screen', DISABLE_AUDIO_AMP:'Audio amp off', RGB_LED:'RGB leds', PUSH_CUST_SWITCH:'Push CS', TEST:'Test'};
if (typeof UI_TEXT !== 'undefined'){ Object.assign(UI_TEXT.fr, MODELUI_TEXT.fr); Object.assign(UI_TEXT.en, MODELUI_TEXT.en); }

function MODELUI(env){
  'use strict';
  const {h, t, $, toast, Struct, structModels, needSD, logAdd, onEnter, onLeave} = env;
  const ED = MODELEDIT;
  const MR = MODELREAD, Y = ETXYAML;
  const V = {on:false, sec:'channels', file:'', text:null, radioText:null, o:null, err:null, models:null, path:'', filter:'', focus:null, orig:null, gform:null, edits:new Map(), g:{mix:new Map(), inp:new Map(), out:new Map(), cur:new Map(), fm:new Map(), gv:new Map(), scr:new Map(), sf:new Map()}, base:null, edit:false, editing:null, form:null, src:null, srcNote:null};
  const pick = (spec, k) => { const m = String(spec).split('|').map(x => x.split(/:(.*)/s)).find(x => x[0] === k); return m ? m[1] : k; };
  const chip = (x) => h('span', {class:'mvref' + (x && x.ref ? ' link' : ''), text:x ? x.t : '—', on:x && x.ref ? {click:() => go(x.ref)} : null});
  const secTitle = (k) => t('s' + k[0].toUpperCase() + k.slice(1));
  const SECS = ['channels', 'test', 'ls', 'inputs', 'gv', 'fm', 'sf', 'sw', 'out', 'scr', 'more', 'all', 'check'];
  const SECKEY = {channels:'sChannels', test:'sTest', ls:'sLs', inputs:'sInputs', gv:'sGv', fm:'sFm', sf:'sSf', sw:'sSw', out:'sOut', scr:'sScr', more:'sMore', all:'sAll', check:'sCheck'};

  /* ---------- entering / leaving ---------- */
  async function open(){
    const first = !V.on;
    if (first){ V.on = true; onEnter && onEnter(); $('#modelview').hidden = false; document.body.classList.add('inmodel'); }
    /* the place of the models follows the file of the buttons (structure, radio, other copy) */
    const fs = env.fileSource ? await env.fileSource() : null;
    V.srcNote = null;
    if (fs && !sameSrc(fs, V.src)){
      if (!V.text || !V.src) await useSrc(fs, true);
      else V.srcNote = {to:fs};   /* a model is open from elsewhere: said, never switched by itself */
    }
    else if (!V.src && Struct.ok()) await useSrc({kind:'struct'}, false);
    render();
  }
  function close(){
    if (!V.on) return;
    V.on = false; $('#modelview').hidden = true; document.body.classList.remove('inmodel');
    onLeave && onLeave();
  }
  /* ---------- where the models are: one place at a time, always shown ---------- */
  const sameSrc = (a, b) => !!a && !!b && a.kind === b.kind && (a.kind !== 'tree' || a.dest.id === b.dest.id) && (a.kind !== 'file' || a.name === b.name);
  const srcName = (x) => !x ? '' : x.kind === 'struct' ? t('mvSrcStruct', {name:Struct.name}) : x.kind === 'tree' ? env.destName(x.dest) : x.name;
  const srcTag = (x) => !x ? '' : t(x.kind === 'struct' ? 'mvSrcStructTag' : x.kind === 'tree' ? 'mvSrcTreeTag' : 'mvSrcFileTag');
  const srcRoot = (x) => !x ? null : x.kind === 'struct' ? (Struct.kind === 'handle' ? Struct.root : null) : x.kind === 'tree' ? x.dest.hd : null;
  async function srcText(x, path){
    if (x.kind === 'struct' && Struct.kind !== 'handle'){ const f = await Struct.file(path); return f ? await f.text() : null; }
    const r = srcRoot(x); if (!r) return null;
    const b = await env.Fsx.read(r, path); return b ? env.dec8(b) : null;
  }
  async function srcModels(x){
    if (x.kind === 'struct') return await structModels();
    const out = [], dir = await env.Fsx.get(x.dest.hd, '/MODELS'); if (!dir) return out;
    for (const [n, hd] of await env.Fsx.kids(dir)){
      if (hd.kind !== 'file' || !/\.ya?ml$/i.test(n) || /^labels\.ya?ml$/i.test(n)) continue;
      try { const head = await (await hd.getFile()).slice(0, 800).text(); if (!/^semver:|^header:/m.test(head)) continue;
        const m = /^header:[ \t]*\r?\n(?:[ \t]+.*\r?\n)*?[ \t]+name:[ \t]*"?([^"\r\n]*)"?/m.exec(head);
        out.push({name:m ? m[1] : '', file:hd.name, path:'/MODELS/' + hd.name}); } catch (e) {}
    }
    return out.sort((a, b) => a.file.localeCompare(b.file, undefined, {numeric:true}));
  }
  /* change the place: said in the page, a message and the journal */
  async function useSrc(x, announce){
    if (x.kind === 'tree' && !(await env.grant(x.dest.hd))){ toast(t('mvSrcPerm', {name:env.destName(x.dest)})); return false; }
    const was = V.src;
    V.src = x; V.models = 'loading'; V.text = null; V.o = null; V.orig = null; V.file = ''; clearEdits(); V.err = null; V.srcNote = null;
    if (announce || (was && !sameSrc(was, x))){ const msg = t('mvSrcNow', {name:srcTag(x) + ' · ' + srcName(x)}); toast(msg); logAdd('info', msg); V.flash = Date.now(); }
    render();
    try { V.models = await srcModels(x); } catch (e) { V.models = []; }
    if (V.models.length === 1) await loadModel(V.models[0].path, true); else render();
    return true;
  }
  async function listModels(){ return useSrc(V.src || {kind:'struct'}, false); }
  /* changes waiting: asked before another model or place replaces them */
  async function dropOk(){
    if (!pend()) return true;
    return !!(await env.dialog(t('mvDropAll'), h('p', {text:t('mvDropQ', {n:pend()})}), [{l:t('mvCancel'), v:false}, {l:t('mvDropGo'), v:true, pri:true, danger:true}]));
  }
  async function loadModel(path, noAsk){
    if (!noAsk && !(await dropOk())){ render(); return; }
    try { const txt = await srcText(V.src, path); if (txt == null) return toast(t('mvNoModels'));
      const rad = await srcText(V.src, '/RADIO/radio.yml').catch(() => null); setFile(txt, rad, path, V.src); } catch (e) { toast(String(e && e.message || e)); }
  }
  const loadFromSD = (path) => loadModel(path);
  /* the menu of places: the structure, the remembered places (radio, other copies), another folder, a lone file */
  async function srcMenu(){
    if (!(await dropOk())) return;
    const dests = env.destList ? await env.destList() : [];
    const opt = (id, tag, name, sub, v, cur) => h('button', {class:'xopt mvsrcopt' + (cur ? ' cur' : ''), id, on:{click:() => close(v)}}, h('span', {class:'xtx'}, h('b', {}, h('span', {class:'mvsrctag ' + (v.kind || 'pick'), text:tag}), ' ', name), h('small', {text:sub})));
    let close;
    const r = await env.dialog(t('mvSrcTitle'), (c) => { close = c; return h('div', {class:'xmenu'},
      Struct.ok() ? opt('mvSrcS', t('mvSrcStructTag'), Struct.name, t('mvSrcStructSub'), {kind:'struct'}, V.src && V.src.kind === 'struct') : null,
      dests.map((d, i) => opt('mvSrcD' + i, t('mvSrcTreeTag'), env.destName(d), (d.ver ? 'EdgeTX ' + d.ver + ' · ' : '') + t('mvSrcTreeSub'), {kind:'tree', dest:d}, V.src && V.src.kind === 'tree' && V.src.dest.id === d.id)),
      Struct.canPick() ? opt('mvSrcPick', '+', t('mvSrcPick'), t('mvSrcPickSub'), 'pick') : null,
      opt('mvSrcFile', t('mvSrcFileTag'), t('mvOpenFile'), t('mvSrcFileSub'), 'file')); }, [{l:t('mvCancel'), v:null}], {nolog:true});
    if (!r) return;
    clearEdits();
    if (r === 'file') return openFiles(true);
    if (r === 'pick'){ const tr = await env.pickTree(false); if (!tr) return; const d = await env.destRemember(tr.hd, tr.chk.ver, tr.chk); await env.Busy.close(); return useSrc({kind:'tree', dest:d}, true); }
    return useSrc(r, true);
  }
  async function openFiles(asked){
    if (!asked && !(await dropOk())) return;
    const use = async (files) => {
      let model = null, radio = null;
      for (const f of files){ const txt = await f.text(); if (/^checksum: |^board: /m.test(txt) && !/^header:/m.test(txt)) radio = txt; else if (!model) model = {txt, name:f.name}; }
      if (!model) return toast(t('mvNone'));
      if (!radio && Struct.ok()) radio = await srcText({kind:'struct'}, '/RADIO/radio.yml').catch(() => null);
      const x = {kind:'file', name:model.name}, was = V.src;
      setFile(model.txt, radio, model.name, x);
      if (!sameSrc(was, x)){ const msg = t('mvSrcNow', {name:srcTag(x) + ' · ' + model.name}); toast(msg); logAdd('info', msg); V.flash = Date.now(); render(); }
    };
    if (window.showOpenFilePicker && window.self === window.top){
      try { const hs = await window.showOpenFilePicker({multiple:true, types:[{description:'EdgeTX', accept:{'text/yaml':['.yml', '.yaml']}}]}); await use(await Promise.all(hs.map(x => x.getFile()))); return; }
      catch (e) { if (e && e.name === 'AbortError') return; }
    }
    const inp = h('input', {type:'file', accept:'.yml,.yaml', multiple:true, hidden:true, on:{change:async () => { await use([...inp.files]); inp.remove(); }}});
    document.body.append(inp); inp.click();
  }
  function setFile(text, radioText, file, src){
    V.text = text; V.radioText = radioText || null; V.file = file; V.err = null; V.o = null; V.focus = null;
    V.orig = text; clearEdits(); V.editing = null; V.form = null; V.gform = null; V.sim = null; V.base = null; try { V.base = Y.obj(Y.parse(text).root) || {}; } catch (e) {}
    V.start = text; V.startBase = V.base;
    if (src) V.src = src; else if (!V.src) V.src = {kind:'file', name:file};
    try { V.o = MR.build(text, radioText); }
    catch (e) { const m = /line (\d+)/.exec(String(e && e.message)); V.err = t('mvReadErr', {line:m ? m[1] : '?'}); }
    if (V.o) logAdd('info', t('mvHead', {name:V.o.name || file, ver:V.o.semver}) + ' · ' + t('mvFile', {file}) + ' · ' + statusLine(V.o));
    render();
  }
  function setText(text, radioText, file){ setFile(text, radioText, file || 'model.yml', {kind:'file', name:file || 'model.yml'}); }   /* for the tests */

  /* ---------- status of the format check ---------- */
  function statusLine(o){
    const r = o.read;
    if (!r.known) return t('mvUnknownVer', {ver:o.semver || '?', list:Y.versions().join(', ')});
    if (r.issues.length) return t('mvBadFmt', {n:r.issues.length, ver:r.version, board:r.board});
    return t('mvOkFmt', {n:r.stats.fields, ver:r.version, board:r.board}) + (r.boardGuessed ? ' ' + t('mvGuess') : '');
  }

  /* ---------- navigation to an item ---------- */
  function go(ref){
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
      return h('span', {}, h('b', {}, chip({t:'L' + x.ls.n, ref:{k:'ls', n:x.ls.n}})), ' ', h('span', {class:'mvsym', text:x.ls.sym}), ' : ', tx.main, tx.extra.length ? h('small', {}, ' — ', tx.extra.map((e, i) => [i ? ', ' : '', e])) : null,
        x.kids && x.kids.length ? h('ul', {class:'mvtree'}, x.kids.filter(k => k.ls || k.loop || k.missing || k.gv || k.input).map(k => h('li', {}, node(o, k)))) : null);
    }
    if (x.input) return h('span', {}, h('b', {}, chip({t:'I' + (x.ref.n + 1) + (o.ctx.inputs[x.ref.n] ? ' ' + o.ctx.inputs[x.ref.n] : ''), ref:x.ref})), ' : ',
      x.input.length ? x.input.map((l, i) => [i ? ' ; ' : '', chip(l.src), ' × ', chip(l.weight), l.sw && l.sw.t !== '—' ? [' ', fill(t('mvWhen', {sw:'{sw}'}), {sw:chip(l.sw)})] : '']) : t('mvInNone'),
      x.kids && x.kids.length ? h('ul', {class:'mvtree'}, x.kids.filter(k => k.ls || k.gv || k.loop).map(k => h('li', {}, node(o, k)))) : null);
    if (x.gv){ const g = x.gv; return h('span', {}, h('b', {}, chip({t:'GV' + g.n + (g.name ? ' ' + g.name : ''), ref:x.ref})), ' : FM0 = ', gvVal(g, g.vals[0])); }
    if (x.fm) return h('span', {}, h('b', {}, chip({t:'FM' + x.fm.n + (x.fm.name ? ' ' + x.fm.name : ''), ref:x.ref})), ' : ', chip(x.fm.sw));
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
    channels(o){
      const E = V.edit && canSections(), F = V.gform && V.gform.kind === 'mix' ? V.gform : null, top = [];
      if (V.edit && !canSections()) top.push(h('p', {class:'mvwarn', text:t('mvSecVer')}));
      if (E){ top.push(h('div', {class:'mvbtns'}, h('button', {class:'btn', id:'mvAddMixTop', disabled:!!V.gform || V.editing != null, on:{click:() => { const used = new Set(o.channels.map(c => c.ch)); let ch = 0; while (used.has(ch) && ch < 31) ch++; V.gform = {kind:'mix', key:ch, idx:-1, obj:MIX0(ch)}; render(); }}}, t('mvAddMix'))));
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
        out.push(h('div', {class:'mvbtns'}, h('button', {class:'btn', id:'mvAdd', disabled:V.editing != null, on:{click:() => { const used = new Set(o.ls.map(l => l.n)); [...V.edits.keys()].forEach(k => used.add(k)); let n = 1; while (used.has(n) && n < 64) n++; startEdit(n, true); }}}, t('mvAddLs'))));
        if (V.editing != null && V.isNew) out.push(lsForm(o, V.editing, true));
        [...V.edits].filter(([n, x]) => x === null).forEach(([n]) => out.push(card('ls:' + n, [h('b', {text:'L' + n}), ' ', h('span', {class:'mvst del', text:t('mvStDel')})], h('p', {class:'help', text:t('mvDeleted')}),
          h('div', {class:'mvbtns'}, h('button', {class:'btn', 'data-undo':n, on:{click:() => { setEdit(n, origLs(n)); render(); }}}, t('mvUndoBtn'))))));
      }
      if (!o.ls.length && !out.length) return [h('p', {class:'help', text:t('mvLsNone')})];
      const own = V.edit ? ownLs() : new Set();
      return out.concat(o.ls.map(l => { if (V.edit && V.editing === l.n && !V.isNew) return lsForm(o, l.n, false); const tx = lsText(l), st = lsState(l.n);
        const tele = !!(l.def.tele);
        const acts = V.edit ? h('div', {class:'mvbtns'}, tele ? h('span', {class:'help', text:t('mvTeleKeep')}) : h('button', {class:'btn', 'data-edit':l.n, disabled:V.editing != null, on:{click:() => startEdit(l.n)}}, t('mvEditBtn')),
          h('button', {class:'btn', 'data-del':l.n, disabled:V.editing != null, on:{click:() => delLs(l.n)}}, t('mvDelBtn')),
          st ? h('button', {class:'btn', 'data-undo':l.n, disabled:V.editing != null, on:{click:() => { setEdit(l.n, origLs(l.n)); render(); }}}, t('mvUndoBtn')) : null) : null;
        return card('ls:' + l.n, [h('b', {text:'L' + l.n}), ' ', h('span', {class:'mvsym', text:l.sym}), st ? [' ', h('span', {class:'mvst ' + st, text:t(st === 'new' ? 'mvStNew' : 'mvStMod')})] : null, own.has(l.n) ? [' ', h('span', {class:'mvst lua', text:'Lua'})] : null],
        h('div', {class:'mvls'}, tx.main), tx.extra.length ? h('div', {class:'mvbits'}, tx.extra.map((e, i) => [i ? ' · ' : '', e])) : null,
        chain(o, l.def.refs.concat(l.and && l.and.ref ? [] : []).filter(r => r.k !== 'ls' || r.n !== l.n), new Set(['ls:' + l.n])), usedLine(o, 'ls', l.n), acts); }));
    },
    inputs(o){
      const E = V.edit && canSections(), F = V.gform && V.gform.kind === 'inp' ? V.gform : null, top = [];
      const byIn = {}; o.inputs.forEach(x => { (byIn[x.input] = byIn[x.input] || []).push(x); });
      if (V.edit && !canSections()) top.push(h('p', {class:'mvwarn', text:t('mvSecVer')}));
      if (E){ top.push(h('div', {class:'mvbtns'}, h('button', {class:'btn', id:'mvAddInTop', disabled:!!V.gform || V.editing != null, on:{click:() => { let n = 0; while (byIn[n] && n < 31) n++; V.gform = {kind:'inp', key:n, idx:-1, obj:INP0(n), inName:''}; render(); }}}, t('mvAddInNew'))));
        if (F && F.idx < 0 && !byIn[F.key]) top.push(lineForm(o, 'inp', F.key, -1)); }
      if (!o.inputs.length && !top.length) return [h('p', {class:'help', text:t('mvInNone')})];
      return [h('p', {class:'help', text:t('mvInHelp')}), top, Object.keys(byIn).map(Number).sort((a, b) => a - b).map(n => card('in:' + n, [h('b', {text:'I' + (n + 1)}), o.ctx.inputs[n] ? ' ' + o.ctx.inputs[n] : '', gState('inp', n) ? [' ', h('span', {class:'mvst mod', text:t('mvStMod')})] : null],
        byIn[n].map((x, i) => F && F.key === n && F.idx === i ? lineForm(o, 'inp', n, i) : h('div', {class:'mvmix'}, lineRow(x, o, 'in'), chain(o, x.refs.filter(r => r.k !== 'in')), E ? lineActs('inp', n, i, byIn[n].length) : null)),
        F && F.key === n && F.idx < 0 ? lineForm(o, 'inp', n, -1) : null, usedLine(o, 'in', n), E ? groupActs('inp', n) : null))];
    },
    gv(o){
      const E = V.edit && canSections(), F = V.gform && V.gform.kind === 'gv' ? V.gform : null, busy = !!V.gform || V.editing != null;
      const nG = gvCount();
      const rows = o.gvars.filter(g => g.n <= nG && (g.set || usedBy(o, 'gv', g.n - 1).length || g.vals.some(v => v.v || v.link != null) || V.g.gv.has(g.n - 1)));
      const edit = (g) => { const c = cp(curGv(g)); V.gform = {kind:'gv', key:g, obj:{set:c.set || GVSET0(), vals:c.vals}}; render(); };
      const fmShown = (f) => f === 0 || o.fms.some(x => x.n === f);
      return [h('p', {class:'help', text:t('mvGvHelp')}), V.edit && !canSections() ? h('p', {class:'mvwarn', text:t('mvSecVer')}) : null,
        F ? gvForm(o, F.key) : null,
        E ? h('div', {class:'mvbtns'}, h('select', {class:'mvsel', id:'mvGvPick', disabled:busy, on:{change:(e) => { if (e.target.value !== '') edit(+e.target.value); }}}, h('option', {value:'', text:t('mvGvOther')}), [...Array(nG).keys()].map(g => h('option', {value:String(g), text:'GV' + (g + 1) + (o.ctx.gvNames[g] ? ' ' + o.ctx.gvNames[g] : '')})))) : null,
        rows.length ? rows.map(g => card('gv:' + (g.n - 1), [h('b', {text:'GV' + g.n}), g.name ? ' ' + g.name : '', gState('gv', g.n - 1) ? [' ', h('span', {class:'mvst mod', text:t('mvStMod')})] : null],
          h('div', {class:'mvgv'}, g.vals.map((v, f) => fmShown(f) ? h('span', {class:'mvfmv', 'data-gvv':(g.n - 1) + ':' + f}, 'FM' + f + ' ', h('b', {text:gvVal(g, v)})) : null)),
          h('div', {class:'mvbits', text:t('mvGvRange', {min:g.prec ? (g.min / 10).toFixed(1) : g.min, max:g.prec ? (g.max / 10).toFixed(1) : g.max}) + (g.unit === 1 ? ' %' : '') + (g.popup ? ' · ' + t('mvGvPopup') : '')}),
          usedLine(o, 'gv', g.n - 1),
          E ? h('div', {class:'mvbtns'}, h('button', {class:'btn', 'data-gvedit':g.n - 1, disabled:busy, on:{click:() => edit(g.n - 1)}}, t('mvEditBtn')),
            V.g.gv.has(g.n - 1) ? h('button', {class:'btn', 'data-gvundo':g.n - 1, disabled:busy, on:{click:() => { setGroup('gv', g.n - 1, undefined); render(); }}}, t('mvUndoBtn')) : null) : null)) : h('p', {class:'help', text:t('mvNoneShort')})];
    },
    fm(o){
      const E = V.edit && canSections(), F = V.gform && V.gform.kind === 'fm' ? V.gform : null, busy = !!V.gform || V.editing != null;
      const edit = (i) => { V.gform = {kind:'fm', key:i, obj:cp(curFm(i))}; render(); };
      const shown = new Set(o.fms.map(f => f.n));
      const free = [...Array(N_FM).keys()].find(i => i > 0 && !shown.has(i));
      const removed = [...V.g.fm].filter(([i, v]) => v === null && i > 0).map(([i]) => i);
      return [h('p', {class:'help', text:t('mvFmHelp')}), V.edit && !canSections() ? h('p', {class:'mvwarn', text:t('mvSecVer')}) : null,
        F && !shown.has(F.key) ? fmForm(o, F.key) : null,
        E ? h('div', {class:'mvbtns'}, h('button', {class:'btn', id:'mvAddFm', disabled:busy || free === undefined, on:{click:() => edit(free)}}, t('mvAddFm'))) : null,
        removed.map(i => card('fm:' + i, [h('b', {text:'FM' + i}), ' ', h('span', {class:'mvst del', text:t('mvStDel')})], h('div', {class:'mvbtns'}, h('button', {class:'btn', 'data-fmundo':i, disabled:busy, on:{click:() => { setGroup('fm', i, undefined); render(); }}}, t('mvUndoBtn'))))),
        o.fms.map(f => F && F.key === f.n ? fmForm(o, f.n) : card('fm:' + f.n, [h('b', {text:'FM' + f.n}), f.name ? ' ' + f.name : '', gState('fm', f.n) ? [' ', h('span', {class:'mvst mod', text:t('mvStMod')})] : null],
          h('div', {}, f.n ? chip(f.sw) : t('mvAlways')), (f.fadeIn || f.fadeOut) ? h('div', {class:'mvbits', text:t('mvFmFade', {i:(f.fadeIn / 10) + ' s', o:(f.fadeOut / 10) + ' s'})}) : null,
          h('div', {class:'mvtrims'}, h('span', {class:'mvbits', text:t('mvTrims')}), f.trims.slice(0, trimCount(o)).map(x => h('span', {class:'mvtrim', 'data-trim':x.name},
            h('b', {text:x.name}), ' ', x.kind === 'off' ? t('mvTrimNone') : x.kind === '3pos' ? t('mvTrim3pos') : [(x.kind === 'own' ? t('mvTrimOwn') : t('mvTrimFrom', {n:x.fm})) + (x.add ? t('mvTrimAdd') : ''), x.kind === 'own' || x.add ? ' = ' + x.value : '']))),
          usedLine(o, 'fm', f.n),
          E ? h('div', {class:'mvbtns'}, h('button', {class:'btn', 'data-fmedit':f.n, disabled:busy, on:{click:() => edit(f.n)}}, t('mvEditBtn')),
            f.n ? h('button', {class:'btn', 'data-fmdel':f.n, disabled:busy, on:{click:() => delFm(o, f.n)}}, t('mvDelBtn')) : null,
            V.g.fm.has(f.n) ? h('button', {class:'btn', 'data-fmundo':f.n, disabled:busy, on:{click:() => { setGroup('fm', f.n, undefined); render(); }}}, t('mvUndoBtn')) : null) : null))];
    },
    sf(o){
      const E = V.edit && canSections(), F = V.gform && V.gform.kind === 'sf' ? V.gform : null, busy = !!V.gform || V.editing != null;
      const edit = (i, isNew) => { const c = cp(curSf(i)) || sfNew(o); V.gform = {kind:'sf', key:i, obj:c, isNew}; render(); };
      const taken = new Set(o.sfs.map(x => x.n - 1)); for (const [i, v] of V.g.sf) if (v === null) taken.add(i);
      const free = [...Array(64).keys()].find(i => !taken.has(i));
      const removed = [...V.g.sf].filter(([i, v]) => v === null).map(([i]) => i);
      const show = (s2) => card('sf:' + s2.n, [h('b', {text:'SF' + s2.n}), ' ', MODELUI_SF[s2.func] || s2.func, gState('sf', s2.n - 1) ? [' ', h('span', {class:'mvst mod', text:t(V.g.sf.has(s2.n - 1) && !grp.sf(V.base || {}, s2.n - 1) ? 'mvStNew' : 'mvStMod')})] : null],
        h('div', {}, fill(t('mvWhen', {sw:'{sw}'}), {sw:chip(s2.sw)}), s2.def.params.length ? [' → ', s2.def.params.map((p, i) => [i ? ', ' : '', chip(p.key === 'gvMode' ? {t:t('mvSfGvM_' + p.t)} : p)])] : null),
        h('div', {class:'mvbits'}, [!s2.def.active ? t('mvSfOff') : null, s2.def.repeat ? t('mvRepeat', {v:repeatText(s2.func, s2.def.repeat)}) : null].filter(Boolean).join(' · ')),
        chain(o, s2.def.refs.filter(r => r.k === 'ls' || r.k === 'gv')),
        sfOwned(s2) ? h('p', {class:'help', 'data-sfown':s2.n, text:t('mvSfOwn')}) : null,
        E && !sfOwned(s2) ? h('div', {class:'mvbtns'}, h('button', {class:'btn', 'data-sfedit':s2.n - 1, disabled:busy, on:{click:() => edit(s2.n - 1, false)}}, t('mvEditBtn')),
          h('button', {class:'btn', 'data-sfdel':s2.n - 1, disabled:busy, on:{click:() => { setGroup('sf', s2.n - 1, null); render(); }}}, t('mvDelBtn')),
          V.g.sf.has(s2.n - 1) ? h('button', {class:'btn', 'data-sfundo':s2.n - 1, disabled:busy, on:{click:() => { setGroup('sf', s2.n - 1, undefined); render(); }}}, t('mvUndoBtn')) : null) : null);
      return [h('p', {class:'help', text:t('mvSfHelp')}), V.edit && !canSections() ? h('p', {class:'mvwarn', text:t('mvSecVer')}) : null,
        E ? h('div', {class:'mvbtns'}, h('button', {class:'btn', id:'mvAddSf', disabled:busy || free === undefined, on:{click:() => edit(free, true)}}, t('mvAddSf'))) : null,
        F && F.isNew ? sfForm(o, F.key) : null,
        removed.map(i => card('sf:' + (i + 1), [h('b', {text:'SF' + (i + 1)}), ' ', h('span', {class:'mvst del', text:t('mvStDel')})], h('div', {class:'mvbtns'}, h('button', {class:'btn', 'data-sfundo':i, disabled:busy, on:{click:() => { setGroup('sf', i, undefined); render(); }}}, t('mvUndoBtn'))))),
        o.sfs.length || removed.length || (F && F.isNew) ? o.sfs.map(s2 => F && !F.isNew && F.key === s2.n - 1 ? sfForm(o, F.key) : show(s2)) : h('p', {class:'help', text:t('mvSfNone')})];
    },
    sw(o){
      if (!o.switches.length) return [h('p', {class:'help', text:t('mvSwNoRadio')}), potsAndTrims(o)];
      return [h('p', {class:'help', text:t('mvSwHelp')}), o.radio ? null : h('p', {class:'help', text:t('mvSwNoRadio')}), o.switches.map(s => card('sw:' + s.name, [h('b', {text:s.name}), s.label ? ' ' + s.label : ''],
        h('div', {}, pick(t('mvSwTypes'), s.type)), s.warn ? h('div', {class:'mvbits', text:t('mvSwStart', {p:pick(t('mvSwPos'), s.warn)})}) : null,
        usedSw(o, s.name))), potsAndTrims(o)];
    },
    scr(o){
      const E = V.edit && canSections(), sd = (o.model && o.model.screenData) || {}, busy = !!V.gform || V.editing != null;
      const LN = SCR_LN();
      const OPTS = SCR_OPTS, pots = potPair();
      const keys = Object.keys(sd).map(Number).sort((a, b) => a - b);
      if (!keys.length) return [h('p', {class:'help', text:t('mvNoneShort')})];
      return [h('p', {class:'help', text:t('mvScrHelp')}), V.edit && !canSections() ? h('p', {class:'mvwarn', text:t('mvSecVer')}) : null,
        keys.map(i => {
          const cur = grp.scr(V.base || {}, i), now = V.g.scr.has(i) ? V.g.scr.get(i) : cur, x = sd[i] || {};
          const zones = Object.values((x.layoutData && x.layoutData.zones) || {}).map(z => z && z.widgetName).filter(Boolean);
          const isSw = zones[0] === 'SwPage' && (((x.layoutData || {}).zones || {})[0] || {}).widgetName === 'SwPage';
          const am = now.layout === 'Layout1x1AM';
          const fit = am || (now.layout === 'Layout1x1' && now.opts[0] === '1' && now.opts[1] === '0' && now.opts[2] === '0' && now.opts[3] === '0');
          const set = (v) => { setGroup('scr', i, v); render(); };
          const box = (k) => h('label', {class:'mvinv'}, h('input', {type:'checkbox', 'data-scro':i + ':' + k, checked:now.opts[k] === '1', disabled:!E || busy || am,
            on:{change:(e) => { const v = {layout:now.layout, opts:now.opts.slice()}; v.opts[k] = e.target.checked ? '1' : '0'; set(v); }}}), t(OPTS[k], {pots}));
          return card('scr:' + i, [h('b', {text:t('mvGScr', {n:i + 1})}), ' · ', LN[now.layout] || now.layout, gState('scr', i) ? [' ', h('span', {class:'mvst mod', text:t('mvStMod')})] : null],
            h('div', {}, zones.length ? zones.join(', ') : t('mvScrEmpty')),
            am ? h('div', {class:'mvbits', text:t('mvScrAppNote')}) : h('div', {class:'mvscro'}, [0, 1, 2, 3, 4].map(box)),
            isSw ? h('p', {class:fit ? 'mvok' : 'mvwarn', 'data-scrfit':i, text:fit ? t('mvScrFitOk') : t('mvScrFitBad', {pots})}) : null,
            isSw && E ? h('div', {class:'mvbtns'},
              !fit ? h('button', {class:'btn pri', 'data-scrfix':i, disabled:busy, on:{click:() => set({layout:'Layout1x1', opts:['1', '0', '0', '0', now.opts[4]]})}}, t('mvScrFix')) : null,
              h('button', {class:'btn', 'data-scrapp':i, disabled:busy, on:{click:() => set(am ? {layout:'Layout1x1', opts:['1', '0', '0', '0', '0']} : {layout:'Layout1x1AM', opts:now.opts})}}, am ? t('mvScrTo1x1') : t('mvScrToApp'))) : null,
            E && V.g.scr.has(i) ? h('div', {class:'mvbtns'}, h('button', {class:'btn', 'data-scrundo':i, disabled:busy, on:{click:() => set(undefined)}}, t('mvUndoBtn'))) : null);
        })];
    },
    out(o){
      const E = V.edit && canSections(), F = V.gform && V.gform.kind === 'out' ? V.gform : null;
      const used = new Set(o.channels.map(c => c.ch));
      const rows = o.outputs.filter(x => x.set || used.has(x.n - 1) || V.g.out.has(x.n - 1));
      const edit = (ch) => { V.gform = {kind:'out', key:ch, obj:cp(curOut(ch)) || OUT0()}; render(); };
      const busy = !!V.gform || V.editing != null;
      return [h('p', {class:'help', text:t('mvOutHelp')}), V.edit && !canSections() ? h('p', {class:'mvwarn', text:t('mvSecVer')}) : null,
        F ? outForm(o, F.key) : null,
        E ? h('div', {class:'mvbtns'}, h('select', {class:'mvsel', id:'mvOutPick', disabled:busy, on:{change:(e) => { if (e.target.value !== '') edit(+e.target.value); }}}, h('option', {value:'', text:t('mvOutOther')}), [...Array(32).keys()].map(c => h('option', {value:String(c), text:'CH' + (c + 1) + (o.ctx.chNames[c] ? ' ' + o.ctx.chNames[c] : '')})))) : null,
        h('div', {class:'mvtable'}, h('table', {}, h('thead', {}, h('tr', {}, ['', 'min', 'max', 'subtrim', 'PPM', 'inv.', ''].map(x => h('th', {text:x})))),
        h('tbody', {}, rows.map(x => h('tr', {'data-key':'out:' + x.n}, h('td', {}, h('b', {text:'CH' + x.n}), x.name ? ' ' + x.name : '', gState('out', x.n - 1) ? [' ', h('span', {class:'mvst mod', text:t('mvStMod')})] : null), h('td', {text:x.min}), h('td', {text:x.max}), h('td', {text:x.offset}), h('td', {text:String(x.ppmCenter)}), h('td', {text:x.revert ? '✓' : ''}),
          E ? h('td', {}, h('button', {class:'btn', 'data-oedit':x.n - 1, disabled:busy, on:{click:() => edit(x.n - 1)}}, t('mvEditBtn')), V.g.out.has(x.n - 1) ? h('button', {class:'btn', 'data-oundo':x.n - 1, disabled:busy, on:{click:() => { setGroup('out', x.n - 1, undefined); render(); }}}, t('mvUndoBtn')) : null) : h('td', {class:'mvbits', text:x.set ? '' : t('mvDefault')}))))))];
    },
    more(o){
      const curvesCard = (o) => {
        const E = V.edit && canSections(), F = V.gform && V.gform.kind === 'cur' ? V.gform : null, busy = !!V.gform || V.editing != null;
        const list = ED.curvesFrom(V.base || {}).map((c, i) => V.g.cur.has(i + 1) ? V.g.cur.get(i + 1) : c), shown = list.filter(c => c.used || V.g.cur.has(c.n));
        const edit = (n) => { V.gform = {kind:'cur', key:n, obj:cp(curCur(n))}; render(); };
        return card('cv', h('b', {text:t('mvCurves')}), V.edit && !canSections() ? h('p', {class:'mvwarn', text:t('mvSecVer')}) : null, F ? curveForm(o, F.key) : null,
          shown.length ? shown.map(c => h('div', {class:'mvcvrow', 'data-key':'cv:' + c.n}, curveSvg(c, 64), h('span', {}, h('b', {text:'CV' + c.n}), (c.name ? ' ' + c.name : '') + ' · ' + t(c.type ? 'mvCvFree' : 'mvCvStd') + ' · ' + c.count + ' pts' + (c.smooth ? ' · ' + t('mvFCvSmooth') : '')),
            gState('cur', c.n) ? h('span', {class:'mvst mod', text:t('mvStMod')}) : null,
            E ? h('button', {class:'btn', 'data-cedit':c.n, disabled:busy, on:{click:() => edit(c.n)}}, t('mvEditBtn')) : null,
            E && V.g.cur.has(c.n) ? h('button', {class:'btn', 'data-cundo':c.n, disabled:busy, on:{click:() => { setGroup('cur', c.n, undefined); render(); }}}, t('mvUndoBtn')) : null)) : h('div', {class:'mvbits', text:t('mvNoneShort')}),
          E ? h('div', {class:'mvbtns'}, h('button', {class:'btn', id:'mvAddCv', disabled:busy || list.every(c => c.used || V.g.cur.has(c.n)), on:{click:() => { const c = list.find(x => !x.used && !V.g.cur.has(x.n)); if (c){ edit(c.n); V.gform.obj.y = [-100, -50, 0, 50, 100]; render(); } }}}, t('mvAddCv'))) : null);
      };
      const kv = (title, list) => card(null, h('b', {text:title}), list.length ? list.map(x => h('div', {}, x)) : h('div', {class:'mvbits', text:t('mvNoneShort')}));
      const mods = Object.keys(o.model.moduleData || {}).map(k => { const m = o.model.moduleData[k]; return [h('b', {text:k === '0' ? 'Int.' : 'Ext.'}), ' ', String(m.type || '').replace(/^TYPE_/, ''), ' · CH' + (+m.channelsStart + 1) + '–' + (+m.channelsStart + (+m.channelsCount || 0)), m.failsafeMode ? ' · failsafe ' + m.failsafeMode : '']; });
      return [kv(t('mvTimers'), o.timers.map(x => ['Tmr' + x.n + ' ', x.name ? x.name + ' ' : '', String(x.mode || ''), ' · ', chip(x.sw)])),
        curvesCard(o),
        kv(t('mvSensors'), o.sensors.map(x => h('span', {'data-key':'tele:' + (x.n - 1)}, 'T' + x.n + ' ' + x.label))),
        kv(t('mvModules'), mods)];
    },
    all(o){
      const box = h('div', {class:'mvraw'});
      const inp = h('input', {class:'mvfilter', type:'search', placeholder:t('mvFilter'), value:V.filter, on:{input:() => { V.filter = inp.value; paintRaw(o, box); }}});
      paintRaw(o, box);
      return [h('p', {class:'help', text:t('mvAllHelp')}), inp, box];
    },
    test(o){ return testSection(o); },
    check(o){
      const r = o.read, lst = [];
      lst.push(h('p', {class:r.known && !r.issues.length ? 'mvok' : 'mvwarn', text:statusLine(o)}));
      if (r.roundTrip != null) lst.push(h('p', {class:r.roundTrip ? 'mvok' : 'mvwarn', text:t(r.roundTrip ? 'mvRT' : 'mvRTko')}));
      if (o.radioRead){ const ok = Y.declaredChecksum(V.radioText) === null || Y.declaredChecksum(V.radioText) === Y.checksum(V.radioText); lst.push(h('p', {class:ok ? 'mvok' : 'mvwarn', text:t('mvRadioSum', {ok:t(ok ? 'mvSumOk' : 'mvSumBad')})})); }
      r.issues.slice(0, 50).forEach(x => lst.push(h('p', {class:'mvwarn', text:t('mvIssue', {path:x.path, what:t('mvIss_' + (['key', 'int', 'range', 'enum', 'quote', 'index', 'kids'].includes(x.id) ? x.id : 'other')) + (x.v != null ? ' (' + x.v + ')' : '')})})));
      const w = o.warnings.map(x => x.id === 'lsMissing' ? t('mvW_lsMissing', {n:x.n, where:x.where.k === 'mix' ? 'CH' + x.where.ch : x.where.k === 'ls' ? 'L' + x.where.n : x.where.k === 'sf' ? 'SF' + x.where.n : 'I' + x.where.n})
        : t('mvW_lsLater', {n:x.n, to:x.to.map(n => 'L' + n).join(', ')}));
      lst.push(h('div', {class:'mvct'}, h('b', {text:t('mvRemarks')})));
      if (w.length) w.forEach(s => lst.push(h('p', {class:'mvnote', text:s}))); else lst.push(h('p', {class:'help', text:t('mvNoWarn')}));
      lst.push(h('p', {class:'help', text:t('mvCompare')}));
      return [h('p', {class:'help', text:t('mvCheckHelp')}), card(null, null, lst)];
    }
  };

  /* ---------- live test: the mixer of the radio, computed here (modelsim.js) ---------- */
  function simGet(){
    if (!V.sim || V.simText !== V.text || V.simRadio !== V.radioText){ V.sim = MODELSIM.create(V.text, V.radioText); V.simText = V.text; V.simRadio = V.radioText; V.simUi = {sticks:{}, pots:{}}; }
    return V.sim;
  }
  function simLoop(){
    if (V.timer) return;
    let last = performance.now(), acc = 0;
    V.timer = setInterval(() => {
      if (!V.on || V.sec !== 'test' || !V.sim){ clearInterval(V.timer); V.timer = null; return; }
      const now = performance.now(); acc += Math.min(500, now - last); last = now;
      const n = Math.floor(acc / 10); if (n > 0){ V.sim.step(n); acc -= n * 10; }
      luaTick();
      paintLive();
    }, 50);
  }
  /* EdgeTX Switcher on the radio (swpage.lua), as the engine does it: its outputs written again whenever the model
     holds something else (logical switch: setStickySwitch; global variable: FM0 value), the page counter followed,
     the lock following the arming channel */
  const swApi = () => V.o && env.switcher ? env.switcher(V.o.name) : null;
  function luaTick(){
    const api = swApi(), sim = V.sim; if (!api || !sim) return;
    const st = sim.state(), want = api.outputs();
    for (const [n, on] of Object.entries(want.ls)){ const i = +n - 1; if (i >= 0 && i < 64 && !!st.ls[i] !== on && sim.model.ls[i] && sim.model.ls[i].func === 'FUNC_STICKY') sim.setStickySwitch(i, on); }
    for (const [g, v] of Object.entries(want.gv)){ const i = +g - 1; if (i >= 0 && i < 15 && sim.getGlobalVariable(i, 0) !== v) sim.setGlobalVariable(i, 0, v); }
    if (api.counter){
      const v = sim.getGlobalVariable(api.counter - 1, 0);
      if (V.gvLast === undefined) V.gvLast = v;
      if (v !== V.gvLast){ api.turn(v - V.gvLast); V.gvLast = v; if (v > 900 || v < -900){ sim.setGlobalVariable(api.counter - 1, 0, 0); V.gvLast = 0; } paintSwitcher(); }
    }
    if (api.arm){ const x = st.out[api.arm.ch - 1] / 10.24; api.setArmed(api.arm.gt ? x > api.arm.thr : x < api.arm.thr); }
  }
  function swPress(n, isF){
    const api = swApi(), sim = V.sim; if (!api || !sim) return;
    if (api.locked){ toast(t('mvSwLocked')); return; }
    /* the button is a customizable switch: each press changes its position, which the engine reads */
    const i = sim.model.swNames.indexOf('SW' + n);
    if (i >= 0 && sim.model.isFs[i]) sim.setFs(i, !sim.state().cfs[i]);
    api.press(n, isF); luaTick(); paintSwitcher(); paintLive();
  }
  function paintSwitcher(){
    const box = document.getElementById('mvSwitcher'), api = swApi(); if (!box || !api) return;
    box.replaceChildren(...switcherKids(api));
  }
  function switcherKids(api){
    const key = (b) => h('button', {class:'btn mvswk' + (b.on ? ' on' : ''), 'data-swk':(b.isF ? 'f' : '') + b.n, title:b.role, on:{click:() => swPress(b.n, b.isF)}}, h('small', {text:'SW' + b.n}), h('span', {text:b.txt}));
    return [h('div', {class:'mvct'}, h('b', {text:'EdgeTX Switcher'}), ' ', h('small', {text:api.file})),
      h('div', {class:'mvswnav'}, h('button', {class:'btn', id:'mvSwPrev', disabled:api.pages < 2, 'aria-label':t('mvSwPrev'), on:{click:() => { api.turn(-1); paintSwitcher(); }}}, '◀'),
        h('span', {id:'mvSwPage', text:t('mvSwPage', {n:api.page + 1, of:api.pages}) + (api.name ? ' · ' + api.name : '')}),
        h('button', {class:'btn', id:'mvSwNext', disabled:api.pages < 2, 'aria-label':t('mvSwNext'), on:{click:() => { api.turn(1); paintSwitcher(); }}}, '▶')),
      api.locked ? h('p', {class:'mvwarn', id:'mvSwLock', text:t('mvSwLocked')}) : null,
      h('div', {class:'mvswkeys'}, api.buttons.map(key)),
      api.footer.length ? [h('div', {class:'mvbits', text:t('mvSwFooter')}), h('div', {class:'mvswkeys'}, api.footer.map(key))] : null];
  }
  const pct = (v) => (v / 10.24).toFixed(1);
  function paintLive(){
    const sim = V.sim, o = V.o, root = document.getElementById('mvLive'); if (!sim || !root) return;
    const st = sim.state();
    root.querySelectorAll('[data-ch]').forEach(row => {
      const c = +row.dataset.ch, v = st.out[c], w = Math.min(50, Math.abs(v) / 1024 * 50);
      const bar = row.querySelector('.mvbar i'); bar.style.left = (v < 0 ? 50 - w : 50) + '%'; bar.style.width = w + '%';
      const ppm = Math.round(((o.outputs[c] && o.outputs[c].ppmCenter) || 1500) + v / 2);
      row.querySelector('.mvval').textContent = pct(v) + ' % · ' + ppm + ' ' + t('mvUs');
    });
    root.querySelectorAll('[data-lsl]').forEach(ch => { ch.classList.toggle('on', !!st.ls[+ch.dataset.lsl - 1]); });
    const fm = o.fms.find(f => f.n === st.fm);
    const fmEl = root.querySelector('#mvFmNow'); if (fmEl) fmEl.textContent = 'FM' + st.fm + (fm && fm.name ? ' ' + fm.name : '');
    root.querySelectorAll('[data-gvl]').forEach(el => { const g = +el.dataset.gvl, d = o.gvars[g]; el.textContent = (d.prec ? (st.gv[g] / 10).toFixed(1) : st.gv[g]) + (d.unit === 1 ? ' %' : ''); });
    root.querySelectorAll('[data-swb]').forEach(b => { const [i, p] = b.dataset.swb.split(':').map(Number); b.classList.toggle('on', sim.model.isFs[i] ? (p === 2) === st.cfs[i] : st.hw[i] === p); });
  }
  function testSection(o){
    const sim = simGet(), M = sim.model;
    const sticks = h('div', {class:'mvctl'}, ['Rud', 'Ele', 'Thr', 'Ail'].map(n => slider(n, (v) => sim.setStick(n, v), V.simUi.sticks[n] || 0, (v) => { V.simUi.sticks[n] = v; })),
      M.pots.map((n, i) => slider(o.ctx.potLabel ? o.ctx.potLabel(n) : n, (v) => sim.setPot(i, v), V.simUi.pots[n] || 0, (v) => { V.simUi.pots[n] = v; })));
    const api = swApi();
    const sws = h('div', {class:'mvsws'}, M.swNames.map((n, i) => {
      const ty = M.swType[i]; if (ty === 'NONE') return null;
      if (api && /^SW[1-6]$/.test(n)) return null;   /* driven by the EdgeTX Switcher pages below */
      let btns;
      if (M.isFs[i] || ty === 'TOGGLE'){
        const hold = ty === 'TOGGLE';
        const b = h('button', {class:'btn mvswb' + (hold ? ' hold' : ''), 'data-swb':i + ':2', title:hold ? t('mvHold') : ''}, hold ? '● ' + t('mvHold') : 'ON / OFF');
        if (hold){
          const set = (on) => { if (M.isFs[i]) sim.setFs(i, on); else sim.setSwitch(i, on ? 2 : 0); paintLive(); };
          b.addEventListener('pointerdown', (e) => { e.preventDefault(); b.setPointerCapture && b.setPointerCapture(e.pointerId); set(true); });
          ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => b.addEventListener(ev, () => set(false)));
        } else b.addEventListener('click', () => { sim.setFs(i, !sim.state().cfs[i]); paintLive(); });
        btns = [b];
      } else {
        const poss = ty === '2POS' ? [0, 2] : [0, 1, 2];
        btns = poss.map(p => h('button', {class:'btn mvswb', 'data-swb':i + ':' + p, on:{click:() => { sim.setSwitch(i, p); paintLive(); }}}, ['↑', '−', '↓'][p]));
      }
      return h('div', {class:'mvsw'}, h('b', {text:n}), btns);
    }));
    const used = new Set(o.channels.map(c => c.ch)); o.outputs.forEach((x, c) => { if (x.set) used.add(c); });
    const outs = h('div', {class:'mvouts'}, [...used].sort((a, b) => a - b).map(c => h('div', {class:'mvoutrow', 'data-ch':c},
      h('span', {class:'mvchn'}, h('b', {text:'CH' + (c + 1)}), ' ', (o.channels.find(x => x.ch === c) || {}).lines ? (o.channels.find(x => x.ch === c).lines[0].name || o.ctx.chNames[c] || '') : ''),
      h('span', {class:'mvbar'}, h('i')), h('span', {class:'mvval'}))));
    const lsl = h('div', {class:'mvlsl'}, o.ls.length ? o.ls.map(l => h('span', {class:'mvref mvlsc', 'data-lsl':l.n, title:l.sym}, 'L' + l.n)) : t('mvNoneOn'));
    const swGv = (() => { try { const api = swApi(); return api ? Object.keys(api.outputs().gv).map(Number) : []; } catch (e) { return []; } })();
    const gvs = o.gvars.filter(g => g.set || usedBy(o, 'gv', g.n - 1).length || swGv.includes(g.n));   /* set, used by a setting (a special function, a mix…), or written by EdgeTX Switcher */
    const scripts = o.sfs.filter(f => f.func === 'PLAY_SCRIPT').map(f => (/^"?([^,"]+)/.exec((f.raw && f.raw.def) || '') || [])[1]).filter(x => x && !(api && /^swpage$/i.test(x)));
    const notSim = M.unsupported.filter(x => !(api && /lua/i.test(x))).concat(M.ls.some(l => l.tele) ? ['telemetry'] : [], scripts.length ? [t('mvLuaOther', {list:[...new Set(scripts)].join(', ')})] : []);
    const box = h('div', {id:'mvLive', class:'mvlive'},
      h('div', {class:'mvlcol'}, h('div', {class:'mvct'}, h('b', {text:t('mvSticks')})), sticks, h('div', {class:'mvct'}, h('b', {text:t('mvSwitches')})), sws,
        api ? h('div', {class:'mvswp', id:'mvSwitcher'}, switcherKids(api)) : (M.swNames.some(n => /^SW[1-6]$/.test(n)) ? h('p', {class:'help', id:'mvNoSwitcher', text:t('mvNoSwitcher')}) : null),
        h('div', {class:'mvbtns'}, h('button', {class:'btn', id:'mvCenter', on:{click:() => { ['Rud', 'Ele', 'Thr', 'Ail'].forEach(n => { sim.setStick(n, 0); V.simUi.sticks[n] = 0; }); M.pots.forEach((n, i) => { sim.setPot(i, 0); V.simUi.pots[n] = 0; }); render(); }}}, t('mvCenter')),
          h('button', {class:'btn', id:'mvRestart', title:t('mvResetTip'), on:{click:() => { V.sim = null; render(); }}}, t('mvReset')))),
      h('div', {class:'mvlcol'}, h('div', {class:'mvct'}, h('b', {text:t('mvOutputs')})), outs,
        h('div', {class:'mvct'}, h('b', {text:t('mvFmLive')}), ' ', h('span', {id:'mvFmNow', class:'mvref'})),
        h('div', {class:'mvct'}, h('b', {text:t('mvLsLive')})), lsl,
        gvs.length ? [h('div', {class:'mvct'}, h('b', {text:t('mvGvLive')})), h('div', {class:'mvgv'}, gvs.map(g => h('span', {class:'mvfmv'}, 'GV' + g.n + (g.name ? ' ' + g.name : '') + ' ', h('b', {'data-gvl':g.n - 1}))))] : null));
    setTimeout(() => { paintLive(); simLoop(); }, 0);
    return [h('p', {class:'help', text:t('mvTestHelp')}), notSim.length ? h('p', {class:'mvnote', text:t('mvNotSim', {list:notSim.join(', ')})}) : null, box];
  }
  function slider(name, set, val, keep){
    const out = h('output', {text:String(val)});
    const r = h('input', {type:'range', min:-100, max:100, step:1, value:val, 'aria-label':name, 'data-stick':name, on:{input:() => { const v = +r.value; out.textContent = v; set(v * 10.24); keep(v); paintLive(); }, dblclick:() => { r.value = 0; r.dispatchEvent(new Event('input')); }}});
    set(val * 10.24);
    return h('label', {class:'mvsl'}, h('span', {text:name}), r, out);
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
  const GKINDS = ['mix', 'inp', 'out', 'cur', 'fm', 'gv', 'scr', 'sf'];
  function clearEdits(){ V.edits = new Map(); V.g = {}; for (const k of GKINDS) V.g[k] = new Map(); }
  const pend = () => (V.edits ? V.edits.size : 0) + (V.g ? GKINDS.reduce((n, k) => n + V.g[k].size, 0) : 0);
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
    sf:(o, i) => { const x = ((o && o.customFn) || {})[i]; return x ? ED.sfFromFile(x) : null; }
  };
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
    return secs;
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
    const r = ED.apply(text, [...(cs || V).edits].map(([n, ls]) => ({n, ls})), {board:V.o && V.o.read.board, sections:sectionsFor(o, cs)});
    const sc = ((cs || V).g || {}).scr;
    if (!r.ok || !sc || !sc.size) return r;
    /* screens: written line by line as the firmware writes them (model.js), then checked again */
    let tx = r.text; const all = [];
    for (const [i, v] of [...sc].sort((a, b) => a[0] - b[0])){ if (!v) continue; const q = MODEL.setScreen(tx, i, v); tx = q.text; all.push({set:q.set}); }
    let R = null; try { R = Y.read(tx, {kind:'model', board:V.o && V.o.read.board}); } catch (e) {}
    if (!R || !R.known || R.issues.length || !MODEL.verify(r.text, tx, all)) return {ok:false, issues:[{id:'screens'}]};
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
        .map(k => PART[k] ? t(PART[k]) : k))];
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
    V.o = MR.build(V.text, V.radioText); V.sim = null;
    return {ok:true};
  }
  /* set (or restore) one group; refused with a message when the resulting file does not pass the checks */
  function setGroup(kind, key, val){
    const m = V.g[kind], had = m.has(key), prev = m.get(key);
    if (val === undefined || sameG(val, grp[kind](V.base || {}, key))) m.delete(key); else m.set(key, val);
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
  const groupName = (kind, key) => kind === 'sf' ? 'SF' + (key + 1) : kind === 'fm' ? 'FM' + key : kind === 'gv' ? 'GV' + (key + 1) : kind === 'scr' ? t('mvGScr', {n:key + 1}) : t(kind === 'mix' ? 'mvGMix' : kind === 'inp' ? 'mvGInp' : kind === 'out' ? 'mvGOut' : 'mvGCur', {n:kind === 'cur' ? key : key + 1});
  const origLs = (n) => { const o = Y.obj(Y.parse(V.orig).root) || {}; const x = o.logicalSw && o.logicalSw[String(n - 1)]; return x ? ED.lsFromFile(x) : null; };
  const lsState = (n) => !V.edits.has(n) ? '' : V.edits.get(n) === null ? 'del' : origLs(n) ? 'mod' : 'new';
  function ownLs(){
    const set = new Set(env.ownLs ? env.ownLs(V.src && V.src.kind === 'struct' ? V.file : null) : []);
    (V.o ? V.o.ls : []).forEach(l => { if (l.func === 'FUNC_STICKY' && l.def.a && l.def.b && l.def.a.t === '—' && l.def.b.t === '—') set.add(l.n); });
    return set;
  }
  function setEdit(n, ls){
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
    try { const tx = lsText(draftLine(o, n, d)); preview = h('div', {class:'mvpreview'}, h('b', {text:t('mvSentence') + ' : '}), 'L' + n + ' = ', tx.main, tx.extra.length ? h('small', {}, ' — ', tx.extra.map((e, i) => [i ? ', ' : '', e])) : null); } catch (e) {}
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
    const busy = !!V.gform || V.editing != null;
    const lines = () => cp(kind === 'mix' ? curMix(key) : curInp(key));
    const put = (v) => { setGroup(kind, key, v); render(); };
    return h('div', {class:'mvbtns'},
      h('button', {class:'btn', 'data-gedit':kind + ':' + key + ':' + i, disabled:busy, on:{click:() => { const a = lines(); V.gform = {kind, key, idx:i, obj:cp(kind === 'mix' ? a[i] : a.lines[i]), inName:kind === 'inp' ? a.name : ''}; render(); }}}, t('mvEditBtn')),
      h('button', {class:'btn', 'data-gdel':kind + ':' + key + ':' + i, disabled:busy, on:{click:() => { const a = lines(); if (kind === 'mix') a.splice(i, 1); else a.lines.splice(i, 1); put(a); }}}, t('mvDelBtn')),
      h('button', {class:'btn', 'data-gup':kind + ':' + key + ':' + i, disabled:busy || i === 0, title:t('mvUp'), on:{click:() => { const a = lines(), L = kind === 'mix' ? a : a.lines; [L[i - 1], L[i]] = [L[i], L[i - 1]]; put(a); }}}, '↑'),
      h('button', {class:'btn', 'data-gdown':kind + ':' + key + ':' + i, disabled:busy || i === n - 1, title:t('mvDown'), on:{click:() => { const a = lines(), L = kind === 'mix' ? a : a.lines; [L[i + 1], L[i]] = [L[i], L[i + 1]]; put(a); }}}, '↓'));
  }
  function groupActs(kind, key){
    if (!V.edit || !canSections()) return null;
    const busy = !!V.gform || V.editing != null;
    return h('div', {class:'mvbtns'},
      h('button', {class:'btn', 'data-gadd':kind + ':' + key, disabled:busy, on:{click:() => { V.gform = {kind, key, idx:-1, obj:kind === 'mix' ? MIX0(key) : INP0(key), inName:kind === 'inp' ? curInp(key).name : ''}; render(); }}}, kind === 'mix' ? t('mvAddMix') : t('mvAddIn')),
      V.g[kind].has(key) ? h('button', {class:'btn', 'data-gundo':kind + ':' + key, disabled:busy, on:{click:() => { setGroup(kind, key, undefined); render(); }}}, t('mvUndoBtn')) : null);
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
  function potsAndTrims(o){
    const pc = (o.radio && o.radio.potsConfig) || {};
    const pots = Object.keys(pc).length ? Object.keys(pc) : (V.sim ? V.sim.model.pots : ['P1', 'P2']);
    const lab = (k) => o.ctx.potLabel ? o.ctx.potLabel(k) : k;
    const potCards = pots.map(k => { const c = pc[k] || {}, u = rawUses(o, k);
      return card('pot:' + k, [h('b', {text:lab(k)}), c.name ? ' ' + c.name : '', lab(k) !== k ? h('small', {text:' (' + k + ')'}) : null],
        h('div', {}, c.type ? t(POT_T[c.type] || 'mvPotPot') : t('mvPotUnknown')), c.inv && +c.inv ? h('div', {class:'mvbits', text:t('mvPotInv')}) : null,
        h('div', {class:'mvbits', text:u.length ? t('mvUsedBy2', {list:u.join(', ')}) : t('mvPotUnused')})); });
    const TR = ['Rud', 'Ele', 'Thr', 'Ail'];
    const trimCards = TR.map((nm, ti) => {
      const st = o.fms.map(f => { const x = f.trims[ti]; if (!x) return null; return 'FM' + f.n + ' ' + (x.kind === 'off' ? t('mvTrimNone') : x.kind === '3pos' ? t('mvTrim3pos') : (x.kind === 'own' ? t('mvTrimOwn') : t('mvTrimFrom', {n:x.fm})) + (x.add ? t('mvTrimAdd') : '') + (x.kind === 'own' || x.add ? ' = ' + x.value : '')); }).filter(Boolean);
      const u = rawUses(o, 'T' + (ti + 1));
      return card('trim:' + ti, [h('b', {text:t('mvTrimCard', {s:nm})}), h('small', {text:' (T' + (ti + 1) + ')'})], h('div', {class:'mvbits', text:st.join(' · ')}), u.length ? h('div', {class:'mvbits', text:t('mvUsedBy2', {list:u.join(', ')})}) : null);
    });
    return [h('h3', {class:'mvh3', text:t('mvPotsH')}), h('p', {class:'help', text:t('mvPotsHelp')}), potCards, h('h3', {class:'mvh3', text:t('mvTrimsH')}), trimCards];
  }
  /* ---------- flight modes (step 6) ---------- */
  const curFm = (i) => V.g.fm.has(i) ? (V.g.fm.get(i) || fmOf(null)) : grp.fm(V.base || {}, i);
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
  function groupRows(){
    const o0 = MR.build(V.orig, V.radioText), o1 = V.o, rows = [];
    const linesOf = (o, kind, key) => kind === 'mix' ? o.mixes.filter(x => x.ch === key).map(x => lineRow(x, o, 'mix')) : o.inputs.filter(x => x.input === key).map(x => lineRow(x, o, 'in'));
    const box = (title, b, a) => h('div', {class:'mvcard', 'data-rev':title}, h('div', {class:'mvct'}, h('b', {text:title}), ' ', h('span', {class:'mvst', text:t(b == null ? 'mvStNew' : a && a.length === 1 && a[0] === t('mvStDel') ? 'mvStDel' : 'mvStMod')})),
      h('div', {}, h('b', {text:t('mvBefore') + ' : '}), b && b.length ? b : t('mvNone2')), h('div', {}, h('b', {text:t('mvAfter') + ' : '}), a && a.length ? a : t('mvNone2')));
    for (const ch of [...V.g.mix.keys()].sort((a, b) => a - b)) rows.push(box(t('mvGMix', {n:ch + 1}), linesOf(o0, 'mix', ch), linesOf(o1, 'mix', ch)));
    for (const n of [...V.g.inp.keys()].sort((a, b) => a - b)) rows.push(box(t('mvGInp', {n:n + 1}) + (o1.ctx.inputs[n] ? ' ' + o1.ctx.inputs[n] : ''), linesOf(o0, 'inp', n), linesOf(o1, 'inp', n)));
    const outTxt = (o, ch) => { const x = o.outputs[ch]; return [t('mvOut', {min:x.min, max:x.max, ofs:x.offset, rev:x.revert ? t('mvRev') : ''}) + ' · PPM ' + x.ppmCenter + (x.sym ? ' · ' + t('mvFSym') : '') + (x.name ? ' · ' + x.name : '')]; };
    for (const ch of [...V.g.out.keys()].sort((a, b) => a - b)) rows.push(box(t('mvGOut', {n:ch + 1}), outTxt(o0, ch), outTxt(o1, ch)));
    const cvTxt = (c) => [h('span', {}, (c.name ? c.name + ' · ' : '') + t(c.type ? 'mvCvFree' : 'mvCvStd') + ' · ' + c.count + ' pts' + (c.smooth ? ' · ' + t('mvFCvSmooth') : '') + ' : ' + c.y.slice(0, c.count).join(' '))];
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
    return rows;
  }
  /* the changes, in sentences (review and the confirmations of writing) */
  function changeRows(){
    const o0 = MR.build(V.orig, V.radioText), o1 = V.o;
    return [...V.edits.keys()].sort((a, b) => a - b).map(n => {
      const b = origLs(n), a = V.edits.get(n);
      const u = usedBy(a ? o1 : o0, 'ls', n);
      return h('div', {class:'mvcard', 'data-rev':n}, h('div', {class:'mvct'}, h('b', {text:'L' + n}), ' ', h('span', {class:'mvst', text:t(lsState(n) === 'del' ? 'mvStDel' : lsState(n) === 'new' ? 'mvStNew' : 'mvStMod')})),
        h('div', {}, h('b', {text:t('mvBefore') + ' : '}), sentenceOf(o0, b, n)), h('div', {}, h('b', {text:t('mvAfter') + ' : '}), sentenceOf(o1, a, n)),
        u.length ? h('div', {class:'mvused', text:t('mvUsedBy2', {list:u.map(x => x.t).join(', ')})}) : null);
    }).concat(groupRows());
  }
  const whereBox = (x, path, cls) => h('p', {class:'mvwhere ' + (cls || ''), id:'mvWhere'}, h('span', {class:'mvsrctag ' + x.kind, text:srcTag(x)}), ' ', h('b', {text:srcName(x)}), h('span', {class:'mvpath', text:' · ' + path}));
  /* Save: into the place the model was read from */
  async function review(){
    if (!pend()) return;
    const r = V.lastApply, diff = ED.lineDiff(V.orig, V.text), x = V.src, can = !!srcRoot(x);
    const lines = h('details', {id:'mvRevLines'}, h('summary', {text:t('mvLines') + ' (' + (r && r.eolChanged ? t('mvEolAll') : diff.length) + ')'}),
      r && r.eolChanged ? h('p', {class:'help', text:t('mvEolNote')}) : h('pre', {class:'mvpre'}, diff.slice(0, 400).map(d => h('span', {class:d.op === '+' ? 'add' : 'del', text:d.op + ' ' + String(d.n).padStart(4) + '  ' + d.text + '\n'}))));
    const body = h('div', {}, can ? [h('p', {class:'mvwhereh', text:t('mvWriteTo')}), whereBox(x, V.file)] : h('p', {class:'help', text:t('mvDestDl', {file:fileBase()})}),
      changeRows(), lines, r ? h('p', {class:'mvok', id:'mvRevOk', text:t('mvChecksOk', {ver:r.version, board:r.board})}) : null,
      can ? h('p', {class:'help', text:t('mvDestSD', {zip:env.BACKUP_DIR + '/'})}) : null, h('p', {class:'help', text:t('mvGround')}));
    const what = await env.dialog(t('mvSaveTitle'), body, [{l:t('mvCancel'), v:null}, {l:t('mvExport'), v:'exp'}].concat(can ? [{l:t('mvSaveHere', {name:srcName(x)}), v:'here', pri:true}] : [{l:t('mvSaveDl'), v:'dl', pri:true}]));
    if (what === 'here') await writeTo(x, V.file, true); else if (what === 'dl') saveDl(); else if (what === 'exp') await exportMenu();
  }
  const fileBase = () => String(V.file).split('/').pop() || 'model.yml';
  function saveDl(text){
    const name = fileBase();
    const a = h('a', {href:URL.createObjectURL(new Blob([text || V.text], {type:'text/yaml'})), download:name}); document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
    toast(t('mvSavedDl', {file:name})); logAdd('info', t('mvSavedDl', {file:name}));
  }
  /* Export a copy as: another place (radio in USB storage mode, the structure, another copy) or a download; the place
     being worked on does not change */
  async function exportMenu(){
    if (!V.o) return;
    const dests = env.destList ? await env.destList() : [];
    const isCur = (y) => sameSrc(y, V.src);
    let close;
    const opt = (id, y, tag, name, sub) => h('button', {class:'xopt mvsrcopt', id, disabled:!!(y.kind && isCur(y)), on:{click:() => close(y)}}, h('span', {class:'xtx'}, h('b', {}, h('span', {class:'mvsrctag ' + (y.kind || 'pick'), text:tag}), ' ', name), h('small', {text:y.kind && isCur(y) ? t('mvExpCur') : sub})));
    const r = await env.dialog(t('mvExpTitle'), (c) => { close = c; return h('div', {class:'xmenu'}, h('p', {class:'help', text:t('mvExpSub', {file:fileBase(), name:srcName(V.src)})}),
      Struct.ok() && Struct.kind === 'handle' ? opt('mvExpS', {kind:'struct'}, t('mvSrcStructTag'), Struct.name, t('mvSrcStructSub')) : null,
      dests.map((d, i) => opt('mvExpD' + i, {kind:'tree', dest:d}, t('mvSrcTreeTag'), env.destName(d), (d.ver ? 'EdgeTX ' + d.ver + ' · ' : '') + t('mvSrcTreeSub'))),
      Struct.canPick() ? opt('mvExpPick', {pick:true}, '+', t('mvSrcPick'), t('mvSrcPickSub')) : null,
      opt('mvExpDl', {dl:true}, '⇩', t('mvExpDl'), t('mvExpDlSub'))); }, [{l:t('mvCancel'), v:null}], {nolog:true});
    if (!r) return;
    if (r.dl) return saveDl();
    let y = r;
    if (r.pick){ const tr = await env.pickTree(false); if (!tr) return; const d = await env.destRemember(tr.hd, tr.chk.ver, tr.chk); await env.Busy.close(); y = {kind:'tree', dest:d}; }
    /* a whole copy: this model as shown here, and its buttons file, replace those of the destination */
    await env.copyPair({to:y.kind === 'struct' ? {struct:true} : {dest:y.dest}, model:{text:V.text, file:fileBase(), srcRoot:srcRoot(V.src), srcName:srcName(V.src), pending:pend(), name:V.o.name}});
  }
  /* writing: never over a version that is not the one opened. The file there is read first:
     - the version opened: the changed model is written;
     - already the changed model: nothing to write;
     - another version (changed on the radio, older copy…): only the changes are applied to it, checked again, and shown;
     - absent: created, after a question.
     Then a zip copy of what is replaced (BACKUP), writing, reading back identical. */
  async function writeTo(y, path, here){
    const {Busy, Fsx, enc8, dec8} = env, root = srcRoot(y), name = srcName(y), base = path.split('/').pop().replace(/\.ya?ml$/i, '');
    if (!root) return saveDl();
    if (!(await env.grant(root))){ toast(t('mvSrcPerm', {name})); return; }
    Busy.open(t('bzReadModel', {name}), 'read'); Busy.step(path);
    let nowB = null; try { nowB = await Fsx.read(root, path); } catch (e) {}
    await Busy.close();
    const now = nowB ? dec8(nowB) : null;
    let text = V.text, note = null;
    if (now === V.text){ await env.dialog(t('mvExpTitle'), [whereBox(y, path), h('p', {text:t('mvDestSame', {path})})]); if (here){ V.orig = V.text; V.base = Y.obj(Y.parse(V.text).root) || {}; clearEdits(); V.lastApply = null; rebuild(); render(); } return; }
    if (now === null){
      await env.dialog(t('mvSaveTitle'), [whereBox(y, path), h('p', {class:'mvwarn', text:t('mvGoneHere', {path})})]); return;
    } else if (now !== V.orig){
      /* saving in place: the changes waiting, on the version there. Exporting: every change since the model was opened. */
      const cs = V, from = V.orig;
      if (!csSize(cs)){ toast(t('mvNothing')); return; }
      let nowObj = {}; try { nowObj = Y.obj(Y.parse(now).root) || {}; } catch (e) {}
      const cf = conflicts(nowObj, cs, V.base);
      if (cf.length){ await env.dialog(here ? t('mvSaveTitle') : t('mvExpTitle'), [whereBox(y, path, 'warn'), h('p', {class:'mvwarn', id:'mvConflict', text:t('mvConflict', {path, name, list:cf.join(', ')})})]); return; }
      const a = applyTo(now, nowObj, cs);
      if (!a.ok){ await env.dialog(t('mvExpTitle'), [whereBox(y, path, 'warn'), h('p', {class:'mvwarn', text:t('mvDestDiffBad', {path, name, why:(a.issues || []).map(z => z.id).join(', ')})})]); return; }
      text = a.text;
      if (text === now){ await env.dialog(t('mvExpTitle'), [whereBox(y, path), h('p', {text:t('mvDestSame', {path})})]); return; }   /* never a writing that changes nothing, said as done */
      const dd = ED.lineDiff(now, text), other = ED.lineDiff(from, now).length;
      note = [now === from ? null : h('p', {class:'mvwarn', id:'mvDestDiff', text:t('mvDestDiff', {path, name, n:other, k:csSize(cs)})}),
        h('p', {id:'mvCarry', text:t('mvCarry', {list:csNames(cs).join(', ')})}),
        h('details', {}, h('summary', {text:t('mvLines') + ' (' + dd.length + ')'}), h('pre', {class:'mvpre'}, dd.slice(0, 400).map(d => h('span', {class:d.op === '+' ? 'add' : 'del', text:d.op + ' ' + String(d.n).padStart(4) + '  ' + d.text + '\n'}))))];
    }
    if (note){
      const ok = await env.dialog(here ? t('mvSaveTitle') : t('mvExpTitle'), h('div', {}, h('p', {class:'mvwhereh', text:t('mvWriteTo')}), whereBox(y, path, here ? '' : 'other'), note, here ? changeRows() : null,
        h('p', {class:'help', text:t('mvDestSD', {zip:env.BACKUP_DIR + '/'})}), here ? null : h('p', {class:'help', text:t('mvExpStay', {name:srcName(V.src)})}), h('p', {class:'help', text:t('mvGround')})),
        [{l:t('mvCancel'), v:false}, {l:t('mvWriteGo', {name}), v:true, pri:true}]);
      if (!ok) return;
    }
    Busy.open(t('mvWriteTitle', {name}), 'write');
    try {
      const again = await Fsx.read(root, path);
      if ((again ? dec8(again) : null) !== now){ await Busy.fail([t('mvChangedOnCard', {path})]); return; }
      const res = await env.applyPlan(root, [{path, data:enc8(text), old:nowB, st:nowB ? 'changed' : 'new', text:true, model:{}}], base, env.BACKUP_DIR);
      const back = await Fsx.read(root, path);
      if (!back || dec8(back) !== text) throw new Error(t('mvReadBackBad', {path}));
      if (env.addModelVersion){ if (now !== null) await env.addModelVersion(fileBase(), 'beforeSave', now, name); await env.addModelVersion(fileBase(), 'saved', text, name); }
      if (here){ V.orig = text; clearEdits(); V.lastApply = null; V.text = text; V.base = Y.obj(Y.parse(text).root) || {}; V.o = MR.build(text, V.radioText); V.sim = null; }
      const msg = here ? t('mvSavedSD', {path, name, zip:res.zip || '—'}) : t('mvExported', {path, name, zip:res.zip || '—', src:srcName(V.src)});
      logAdd('info', msg);
      await Busy.done([msg, t('mvGround')]);
    } catch (e) { await Busy.fail([String(e && e.message || e)]); }
    render();
  }
  /* Save · Export of the top bar, in the model view: the same two ways as for the buttons file */
  async function saveMenu(){
    if (!V.o) return srcMenu();
    let close;
    const x = V.src, can = !!srcRoot(x);
    const r = await env.dialog(t('mvSaveMenu'), (c) => { close = c; return h('div', {class:'xmenu'}, h('p', {class:'mvwhereh', text:t('mvSrcIs')}), whereBox(x, V.file || fileBase()),
      h('button', {class:'xopt', id:'mvSmSave', disabled:!pend(), on:{click:() => close('save')}}, h('span', {class:'xtx'}, h('b', {text:can ? t('mvSaveHere', {name:srcName(x)}) : t('mvSaveDl')}), h('small', {text:pend() ? t('mvPending', {n:pend()}) : t('mvNothing')}))),
      h('button', {class:'xopt', id:'mvSmExp', on:{click:() => close('exp')}}, h('span', {class:'xtx'}, h('b', {text:t('mvExport')}), h('small', {text:t('mvExpShort')})))); }, [{l:t('mvCancel'), v:null}], {nolog:true});
    if (r === 'save') return review(); if (r === 'exp') return exportMenu();
  }
  function dirtyMark(){ document.body.classList.toggle('isdirty', !!(V.on && pend())); }
  /* versions of the model kept on this device (before and after each writing) */
  async function history(){
    const list = env.modelVersions ? await env.modelVersions(fileBase()) : [];
    let close;
    await env.dialog(t('mvHistTitle', {file:fileBase()}), (c) => { close = c; return list.length ? h('div', {class:'xmenu', id:'mvHistList'}, list.map((v, i) => h('div', {class:'xdrow'},
      h('span', {class:'xtx'}, h('b', {text:env.fmtDate(v.ts)}), h('small', {text:t(v.kind === 'saved' ? 'mvHistSaved' : 'mvHistBefore') + (v.where ? ' · ' + v.where : '')})),
      h('button', {class:'btn', 'data-hdl':i, on:{click:() => { const a = h('a', {href:URL.createObjectURL(new Blob([v.text], {type:'text/yaml'})), download:fileBase().replace(/\.ya?ml$/i, '') + '_' + new Date(v.ts).toISOString().slice(0, 16).replace(/[-:T]/g, '') + '.yml'}); document.body.append(a); a.click(); setTimeout(() => a.remove(), 2000); }}}, t('mvHistDl'))))) : h('p', {class:'help', text:t('mvHistNone')}); }, [{l:'OK', v:true, pri:true}], {nolog:true});
  }
  /* ---------- the page ---------- */
  function render(){
    const root = $('#modelview'); if (!root) return;
    dirtyMark();
    const head = [h('h1', {text:t('mvTitle')})];
    /* where the models are: always shown, in its colour */
    const x = V.src, srcbar = [];
    if (x){
      srcbar.push(h('span', {class:'mvsrctag ' + x.kind, text:srcTag(x)}), h('b', {class:'mvsrcname', id:'mvSrcName', text:srcName(x)}));
      if (x.kind !== 'file'){
        if (V.models === 'loading') srcbar.push(h('span', {class:'help', text:t('mvLoading')}));
        else if (Array.isArray(V.models)){
          if (V.models.length){ const sel = h('select', {id:'mvModels', 'aria-label':t('mvPick'), on:{change:() => { if (sel.value) loadModel(sel.value); }}}, h('option', {value:'', text:t('mvPick') + '…'}), V.models.map(m => h('option', {value:m.path, text:(m.name || m.file) + ' — ' + m.file, selected:V.file === m.path})));
            srcbar.push(sel); }
          else srcbar.push(h('span', {class:'help', text:t('mvNoModels')}));
        }
      }
    } else srcbar.push(h('span', {class:'help', text:t('mvSrcNone')}));
    srcbar.push(h('button', {class:'btn', id:'mvSrc', on:{click:srcMenu}}, t('mvSrcChange')));
    if (!Struct.ok() && !x && (Struct.pending || Struct.canPick())) srcbar.push(h('button', {class:'btn', id:'mvSd', on:{click:async () => { if (await needSD() || Struct.ok()) await useSrc({kind:'struct'}, true); else if (env.pickSD){ await env.pickSD(); if (Struct.ok()) await useSrc({kind:'struct'}, true); } }}}, t('mvSdBtn')));
    srcbar.push(h('button', {class:'btn', id:'mvOpen', title:t('mvOpenTip'), on:{click:() => openFiles(false)}}, t('mvOpenFile')));
    const acts = V.o ? h('div', {class:'mvacts'},
      srcRoot(x) ? h('button', {class:'btn' + (pend() ? ' pri' : ''), id:'mvSave', disabled:!pend(), on:{click:review}}, t('mvSaveHere', {name:srcName(x)})) : h('button', {class:'btn' + (pend() ? ' pri' : ''), id:'mvSave', disabled:!pend(), on:{click:review}}, t('mvSaveDl')),
      h('button', {class:'btn', id:'mvExport', on:{click:exportMenu}}, t('mvExport')),
      env.modelVersions ? h('button', {class:'btn', id:'mvHist', on:{click:history}}, t('mvHist')) : null) : null;
    const flash = V.flash && Date.now() - V.flash < 2500;
    const srcBox = h('div', {class:'mvsrc ' + (x ? x.kind : 'none') + (flash ? ' flash' : ''), id:'mvSrcBox'}, h('div', {class:'mvsrcl', text:t('mvSrcIs')}), h('div', {class:'mvsrcrow'}, srcbar), acts,
      V.srcNote ? h('p', {class:'mvwarn', id:'mvSrcNote'}, t('mvSrcDiffer', {a:srcName(V.srcNote.to), b:srcName(x)}), ' ', h('button', {class:'btn', id:'mvSrcGo', on:{click:async () => { if (await dropOk()) await useSrc(V.srcNote.to, true); }}}, t('mvSrcGo', {a:srcName(V.srcNote.to)}))) : null);
    const modeSeg = V.o ? h('div', {class:'mvseg', role:'group'}, [['read', 'mvModeRead'], ['edit', 'mvModeEdit']].map(([m, k]) => h('button', {class:'btn' + ((V.edit ? 'edit' : 'read') === m ? ' on' : ''), 'data-mode':m, 'aria-pressed':String((V.edit ? 'edit' : 'read') === m),
      on:{click:() => { V.edit = m === 'edit'; if (!V.edit){ V.editing = null; V.form = null; } if (V.edit && V.sec !== 'ls' && V.sec !== 'test') V.sec = 'ls'; render(); }}}, t(k)))) : null;
    const kids = [h('div', {class:'mvhead'}, head, modeSeg), srcBox, h('p', {class:'mvro' + (V.edit ? ' edit' : ''), text:V.edit ? t('mvEditRO') : t('mvRO')})];
    if (pend()) kids.push(h('div', {class:'mvpending', id:'mvPending'}, h('b', {text:t('mvPending', {n:pend()})}), x ? h('span', {class:'mvpendwhere'}, h('span', {class:'mvsrctag ' + x.kind, text:srcTag(x)}), ' ', srcName(x)) : null,
      h('button', {class:'btn pri', id:'mvReview', on:{click:review}}, t('mvSaveBtn')),
      h('button', {class:'btn', id:'mvDropAll', on:{click:async () => { if (await env.dialog(t('mvDropAll'), h('p', {text:t('mvDropAllQ')}), [{l:t('mvCancel'), v:false}, {l:t('mvDropAll'), v:true, pri:true}])){ clearEdits(); V.editing = null; V.form = null; rebuild(); render(); } }}}, t('mvDropAll'))));
    if (V.err) kids.push(h('p', {class:'mvwarn', text:V.err}));
    const o = V.o;
    if (!o){ kids.push(h('div', {class:'mvempty'}, h('p', {text:t('mvNone')}), h('p', {class:'help', text:t('mvNoneHelp')}))); root.replaceChildren(h('div', {class:'mvwrap'}, kids)); return; }
    kids.push(h('div', {class:'mvsum'}, h('b', {text:t('mvHead', {name:o.name || V.file, ver:o.semver})}), h('span', {class:'help', text:' · ' + t('mvFile', {file:V.file}) + ' · ' + (o.radio ? t('mvRadioFile') : t('mvNoRadio'))}),
      h('div', {class:o.read.known && !o.read.issues.length ? 'mvok' : 'mvwarn', id:'mvStatus', text:statusLine(o)})));
    const nav = h('nav', {class:'mvnav', role:'tablist'}, SECS.map(k => h('button', {class:'mvtab' + (V.sec === k ? ' on' : ''), role:'tab', 'aria-selected':String(V.sec === k), 'data-sec':k, on:{click:() => { V.sec = k; V.focus = null; render(); }}}, t(SECKEY[k]))));
    const body = h('section', {class:'mvbody', id:'mvBody'}, h('h2', {text:t(SECKEY[V.sec])}), S[V.sec](o));
    kids.push(h('div', {class:'mvmain'}, nav, body));
    root.replaceChildren(h('div', {class:'mvwrap'}, kids));
  }

  return {open, close, render, setText, openMenu:srcMenu, saveMenu, history, dirtyMark, get on(){ return V.on; }, get dirty(){ return pend() > 0; }, state:V, diffNames, current:() => V.o ? {text:V.text, name:V.o.name, file:fileBase(), pending:pend()} : null};
}
if (typeof module !== 'undefined') module.exports = {MODELUI_TEXT, MODELUI_SF};
