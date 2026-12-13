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
  mvBtn:'Modèle', mvBtnTip:'Lire tout le paramétrage d’un modèle EdgeTX (.yml), en clair', mvBack:'Boutons', mvBackTip:'Revenir à la configuration des boutons',
  mvTitle:'Modèle EdgeTX', mvRO:'Lecture seule : rien n’est écrit sur la carte ni dans le fichier. Le bouton Modification permet de changer les inters logiques.',
  mvPick:'Modèle de la carte SD', mvOpenFile:'Ouvrir un fichier .yml…', mvOpenTip:'Choisissez le fichier du modèle (/MODELS/modelN.yml). Vous pouvez ajouter RADIO/radio.yml dans la même sélection pour les types d’interrupteurs.',
  mvNone:'Aucun modèle ouvert.', mvNoneHelp:'Choisissez un modèle de la carte SD (dossier de la radio en stockage USB) ou ouvrez un fichier .yml. Le fichier RADIO/radio.yml, s’il est trouvé, donne les types d’interrupteurs (2 ou 3 positions, momentané) et le nom des potentiomètres.',
  mvSdBtn:'Choisir le dossier de la carte SD…', mvLoading:'Lecture de la carte SD…', mvNoModels:'Aucun modèle trouvé dans /MODELS de la carte.',
  mvWelcome:'Lire un modèle EdgeTX', mvWelcomeSub:'Tout le paramétrage d’un modèle, en clair',
  mvHead:'{name} · EdgeTX {ver}', mvFile:'Fichier : {file}', mvRadioFile:'avec RADIO/radio.yml', mvNoRadio:'sans RADIO/radio.yml (positions des interrupteurs affichées en 3 positions)',
  mvOkFmt:'Format vérifié : {n} réglages conformes au format EdgeTX {ver} de la radio « {board} ».', mvGuess:'(radio déduite du fichier)',
  mvBadFmt:'{n} écart(s) avec le format EdgeTX {ver} de la radio « {board} » : voir Vérification.', mvUnknownVer:'Version d’EdgeTX non couverte ({ver}) : lecture sans vérification du format (versions vérifiées : {list}).',
  mvReadErr:'Ce fichier n’est pas un modèle EdgeTX lisible (ligne {line}).',
  sChannels:'Voies', sLs:'Inters logiques', sInputs:'Entrées', sGv:'Variables globales', sFm:'Phases de vol et trims', sSf:'Fonctions spéciales', sSw:'Interrupteurs', sOut:'Sorties', sMore:'Minuteurs, courbes, télémétrie', sAll:'Tout le fichier', sCheck:'Vérification',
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
  mvFmHelp:'Phases de vol définies, avec le réglage de chaque trim. FM0 est la phase par défaut. Un trim désactivé ne règle plus le neutre de son manche : ses boutons peuvent alors servir à autre chose, par exemple à tourner les pages d’EdgeTX Switcher.', mvFmFade:'fondu entrée {i} / sortie {o}', mvTrimNone:'désactivé', mvTrimOwn:'propre', mvTrimFrom:'celui de FM{n}', mvTrimAdd:' (+)', mvTrims:'Trims :', mvTrim3pos:'utilisé comme inter 3 positions',
  mvSfHelp:'Fonctions spéciales du modèle (SF1, SF2…), avec ce qui les déclenche.', mvSfNone:'Aucune fonction spéciale.', mvSfOff:'désactivée', mvRepeat:'répétition {v}',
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
  mvDestSD:'Le fichier {path} de la carte sera remplacé ; l’original est d’abord copié dans {zip}.', mvDestDl:'Ce modèle n’a pas été ouvert depuis le dossier de la carte : le fichier modifié sera téléchargé ({file}). Copiez-le ensuite dans /MODELS de la carte, à la place de l’original.',
  mvSaveSD:'Enregistrer sur la carte', mvSaveDl:'Télécharger le fichier modifié', mvChangedOnCard:'Le fichier {path} a changé sur la carte depuis son ouverture. Rien n’a été écrit : rouvrez le modèle, puis refaites vos modifications.',
  mvSavedSD:'{path} enregistré et relu identique. Copie de l’original : {zip}.', mvSavedDl:'Fichier modifié téléchargé : {file}.', mvWriteTitle:'Écriture du modèle sur la carte', mvGround:'Avant de voler : contrôle au sol sur la radio, hélices retirées.',
  mvUsedBy2:'Utilisé par {list}', mvAddTitle:'Nouvel inter logique',
  mvHold:'maintenir', mvNotSim:'Non simulé ici (valeur 0, inter éteint) : {list}.', mvNoneOn:'aucun', mvUs:'µs', mvCompare:'À comparer avec la radio : les numéros (L1, CH1, GV1, SF1, I1) sont ceux affichés par la radio et par Companion.'
},
en:{
  mvBtn:'Model', mvBtnTip:'Read all the settings of an EdgeTX model (.yml), in plain words', mvBack:'Buttons', mvBackTip:'Back to the button configuration',
  mvTitle:'EdgeTX model', mvRO:'Read only: nothing is written to the card or the file. The Edit button lets you change the logical switches.',
  mvPick:'Model of the SD card', mvOpenFile:'Open a .yml file…', mvOpenTip:'Choose the model file (/MODELS/modelN.yml). You can add RADIO/radio.yml to the same selection for the switch types.',
  mvNone:'No model open.', mvNoneHelp:'Choose a model of the SD card (radio folder in USB storage mode) or open a .yml file. The RADIO/radio.yml file, when found, gives the switch types (2 or 3 positions, momentary) and the names of the pots.',
  mvSdBtn:'Choose the SD card folder…', mvLoading:'Reading the SD card…', mvNoModels:'No model found in /MODELS of the card.',
  mvWelcome:'Read an EdgeTX model', mvWelcomeSub:'All the settings of a model, in plain words',
  mvHead:'{name} · EdgeTX {ver}', mvFile:'File: {file}', mvRadioFile:'with RADIO/radio.yml', mvNoRadio:'without RADIO/radio.yml (switch positions shown as 3 positions)',
  mvOkFmt:'Format checked: {n} settings match the EdgeTX {ver} format of the “{board}” radio.', mvGuess:'(radio worked out from the file)',
  mvBadFmt:'{n} difference(s) with the EdgeTX {ver} format of the “{board}” radio: see Check.', mvUnknownVer:'EdgeTX version not covered ({ver}): read without format check (checked versions: {list}).',
  mvReadErr:'This file is not a readable EdgeTX model (line {line}).',
  sChannels:'Channels', sLs:'Logical switches', sInputs:'Inputs', sGv:'Global variables', sFm:'Flight modes and trims', sSf:'Special functions', sSw:'Switches', sOut:'Outputs', sMore:'Timers, curves, telemetry', sAll:'Whole file', sCheck:'Check',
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
  mvFmHelp:'Flight modes defined, with the setting of each trim. FM0 is the default mode. A trim that is off no longer adjusts the centre of its stick: its buttons can then be used for something else, for example to turn the EdgeTX Switcher pages.', mvFmFade:'fade in {i} / out {o}', mvTrimNone:'off', mvTrimOwn:'own', mvTrimFrom:'trim of FM{n}', mvTrimAdd:' (+)', mvTrims:'Trims:', mvTrim3pos:'used as a 3-position switch',
  mvSfHelp:'Special functions of the model (SF1, SF2…), with what triggers them.', mvSfNone:'No special function.', mvSfOff:'disabled', mvRepeat:'repeat {v}',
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
  mvDestSD:'The file {path} of the card will be replaced; the original is first copied into {zip}.', mvDestDl:'This model was not opened from the card folder: the changed file will be downloaded ({file}). Then copy it into /MODELS of the card, in place of the original.',
  mvSaveSD:'Save to the card', mvSaveDl:'Download the changed file', mvChangedOnCard:'The file {path} changed on the card since it was opened. Nothing was written: open the model again, then redo your changes.',
  mvSavedSD:'{path} saved and read back identical. Copy of the original: {zip}.', mvSavedDl:'Changed file downloaded: {file}.', mvWriteTitle:'Writing the model to the card', mvGround:'Before flying: check on the ground on the radio, propellers off.',
  mvUsedBy2:'Used by {list}', mvAddTitle:'New logical switch',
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
  const V = {on:false, sec:'channels', file:'', text:null, radioText:null, o:null, err:null, models:null, path:'', filter:'', focus:null, orig:null, edits:new Map(), edit:false, editing:null, form:null, fromSD:false};
  const pick = (spec, k) => { const m = String(spec).split('|').map(x => x.split(/:(.*)/s)).find(x => x[0] === k); return m ? m[1] : k; };
  const chip = (x) => h('span', {class:'mvref' + (x && x.ref ? ' link' : ''), text:x ? x.t : '—', on:x && x.ref ? {click:() => go(x.ref)} : null});
  const secTitle = (k) => t('s' + k[0].toUpperCase() + k.slice(1));
  const SECS = ['channels', 'test', 'ls', 'inputs', 'gv', 'fm', 'sf', 'sw', 'out', 'more', 'all', 'check'];
  const SECKEY = {channels:'sChannels', test:'sTest', ls:'sLs', inputs:'sInputs', gv:'sGv', fm:'sFm', sf:'sSf', sw:'sSw', out:'sOut', more:'sMore', all:'sAll', check:'sCheck'};

  /* ---------- entering / leaving ---------- */
  async function open(){
    if (V.on) return render();
    V.on = true; onEnter && onEnter();
    $('#modelview').hidden = false; document.body.classList.add('inmodel');
    render();
    if (!V.text && Struct.ok()) await listModels();
  }
  function close(){
    if (!V.on) return;
    V.on = false; $('#modelview').hidden = true; document.body.classList.remove('inmodel');
    onLeave && onLeave();
  }
  async function listModels(){
    V.models = 'loading'; render();
    try { V.models = await structModels(); } catch (e) { V.models = []; }
    if (!V.text && V.models.length === 1) await loadFromSD(V.models[0].path); else render();
  }
  async function readRadioFromSD(){ try { const f = await Struct.file('/RADIO/radio.yml'); return f ? await f.text() : null; } catch (e) { return null; } }
  /* changes waiting: asked before another model replaces them */
  async function dropOk(){
    if (!V.edits.size) return true;
    return !!(await env.dialog(t('mvDropAll'), h('p', {text:t('mvDropQ', {n:V.edits.size})}), [{l:t('mvCancel'), v:false}, {l:t('mvDropGo'), v:true, pri:true, danger:true}]));
  }
  async function loadFromSD(path){
    if (!(await dropOk())){ render(); return; }
    try { const f = await Struct.file(path); if (!f) return toast(t('mvNoModels'));
      const txt = await f.text(), rad = await readRadioFromSD(); setFile(txt, rad, path, true); } catch (e) { toast(String(e && e.message || e)); }
  }
  async function openFiles(){
    if (!(await dropOk())) return;
    const use = async (files) => {
      let model = null, radio = null;
      for (const f of files){ const txt = await f.text(); if (/^checksum: |^board: /m.test(txt) && !/^header:/m.test(txt)) radio = txt; else if (!model) model = {txt, name:f.name}; }
      if (!model) return toast(t('mvNone'));
      if (!radio && Struct.ok()) radio = await readRadioFromSD();
      setFile(model.txt, radio, model.name);
    };
    if (window.showOpenFilePicker && window.self === window.top){
      try { const hs = await window.showOpenFilePicker({multiple:true, types:[{description:'EdgeTX', accept:{'text/yaml':['.yml', '.yaml']}}]}); await use(await Promise.all(hs.map(x => x.getFile()))); return; }
      catch (e) { if (e && e.name === 'AbortError') return; }
    }
    const inp = h('input', {type:'file', accept:'.yml,.yaml', multiple:true, hidden:true, on:{change:async () => { await use([...inp.files]); inp.remove(); }}});
    document.body.append(inp); inp.click();
  }
  function setFile(text, radioText, file, fromSD){
    V.text = text; V.radioText = radioText || null; V.file = file; V.err = null; V.o = null; V.focus = null;
    V.orig = text; V.edits = new Map(); V.editing = null; V.form = null; V.fromSD = !!fromSD; V.sim = null;
    try { V.o = MR.build(text, radioText); }
    catch (e) { const m = /line (\d+)/.exec(String(e && e.message)); V.err = t('mvReadErr', {line:m ? m[1] : '?'}); }
    if (V.o) logAdd('info', t('mvHead', {name:V.o.name || file, ver:V.o.semver}) + ' · ' + t('mvFile', {file}) + ' · ' + statusLine(V.o));
    render();
  }
  function setText(text, radioText, file){ setFile(text, radioText, file || 'model.yml'); }   /* for the tests */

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
      if (!o.channels.length) return [h('p', {class:'help', text:t('mvNoMix')})];
      return [h('p', {class:'help', text:t('mvChHelp')}), o.channels.map(c => card('ch:' + c.ch, [h('b', {text:'CH' + c.n}), c.name ? ' ' + c.name : ''],
        c.lines.map(x => h('div', {class:'mvmix'}, lineRow(x, o, 'mix'), chain(o, x.refs.filter(r => r.k !== 'ch')))),
        h('div', {class:'mvout', text:t('mvOut', {min:c.out.min, max:c.out.max, ofs:c.out.offset, rev:c.out.revert ? t('mvRev') : ''})})))];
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
      if (!o.inputs.length) return [h('p', {class:'help', text:t('mvInNone')})];
      const byIn = {}; o.inputs.forEach(x => { (byIn[x.input] = byIn[x.input] || []).push(x); });
      return [h('p', {class:'help', text:t('mvInHelp')}), Object.keys(byIn).map(Number).sort((a, b) => a - b).map(n => card('in:' + n, [h('b', {text:'I' + (n + 1)}), o.ctx.inputs[n] ? ' ' + o.ctx.inputs[n] : ''],
        byIn[n].map(x => h('div', {class:'mvmix'}, lineRow(x, o, 'in'), chain(o, x.refs.filter(r => r.k !== 'in')))), usedLine(o, 'in', n)))];
    },
    gv(o){
      const rows = o.gvars.filter(g => g.set || usedBy(o, 'gv', g.n - 1).length || g.vals.some(v => v.v));
      return [h('p', {class:'help', text:t('mvGvHelp')}), rows.length ? rows.map(g => card('gv:' + (g.n - 1), [h('b', {text:'GV' + g.n}), g.name ? ' ' + g.name : ''],
        h('div', {class:'mvgv'}, g.vals.map((v, f) => (f === 0 || o.fms.some(x => x.n === f)) ? h('span', {class:'mvfmv'}, 'FM' + f + ' ', h('b', {text:gvVal(g, v)})) : null)),
        h('div', {class:'mvbits', text:t('mvGvRange', {min:g.prec ? (g.min / 10).toFixed(1) : g.min, max:g.prec ? (g.max / 10).toFixed(1) : g.max}) + (g.unit === 1 ? ' %' : '')}),
        usedLine(o, 'gv', g.n - 1))) : h('p', {class:'help', text:t('mvNoneShort')})];
    },
    fm(o){
      return [h('p', {class:'help', text:t('mvFmHelp')}), o.fms.map(f => card('fm:' + f.n, [h('b', {text:'FM' + f.n}), f.name ? ' ' + f.name : ''],
        h('div', {}, f.n ? chip(f.sw) : t('mvAlways')), (f.fadeIn || f.fadeOut) ? h('div', {class:'mvbits', text:t('mvFmFade', {i:(f.fadeIn / 10) + ' s', o:(f.fadeOut / 10) + ' s'})}) : null,
        h('div', {class:'mvtrims'}, h('span', {class:'mvbits', text:t('mvTrims')}), f.trims.map(x => h('span', {class:'mvtrim', 'data-trim':x.name},
          h('b', {text:x.name}), ' ', x.kind === 'off' ? t('mvTrimNone') : x.kind === '3pos' ? t('mvTrim3pos') : [(x.kind === 'own' ? t('mvTrimOwn') : t('mvTrimFrom', {n:x.fm})) + (x.add ? t('mvTrimAdd') : ''), x.kind === 'own' || x.add ? ' = ' + x.value : '']))),
        usedLine(o, 'fm', f.n)))];
    },
    sf(o){
      if (!o.sfs.length) return [h('p', {class:'help', text:t('mvSfNone')})];
      return [h('p', {class:'help', text:t('mvSfHelp')}), o.sfs.map(s => card('sf:' + s.n, [h('b', {text:'SF' + s.n}), ' ', MODELUI_SF[s.func] || s.func],
        h('div', {}, fill(t('mvWhen', {sw:'{sw}'}), {sw:chip(s.sw)}), s.def.params.length ? [' → ', s.def.params.map((p, i) => [i ? ', ' : '', chip(p)])] : null),
        h('div', {class:'mvbits'}, [!s.def.active ? t('mvSfOff') : null, s.def.repeat ? t('mvRepeat', {v:s.def.repeat}) : null].filter(Boolean).join(' · ')),
        chain(o, s.def.refs.filter(r => r.k === 'ls' || r.k === 'gv'))))];
    },
    sw(o){
      if (!o.switches.length) return [h('p', {class:'help', text:t('mvSwNoRadio')})];
      return [h('p', {class:'help', text:t('mvSwHelp')}), o.radio ? null : h('p', {class:'help', text:t('mvSwNoRadio')}), o.switches.map(s => card('sw:' + s.name, [h('b', {text:s.name}), s.label ? ' ' + s.label : ''],
        h('div', {}, pick(t('mvSwTypes'), s.type)), s.warn ? h('div', {class:'mvbits', text:t('mvSwStart', {p:pick(t('mvSwPos'), s.warn)})}) : null,
        usedSw(o, s.name)))];
    },
    out(o){
      const used = new Set(o.channels.map(c => c.ch));
      const rows = o.outputs.filter(x => x.set || used.has(x.n - 1));
      return [h('p', {class:'help', text:t('mvOutHelp')}), h('div', {class:'mvtable'}, h('table', {}, h('thead', {}, h('tr', {}, ['', 'min', 'max', 'subtrim', 'PPM', 'inv.', ''].map(x => h('th', {text:x})))),
        h('tbody', {}, rows.map(x => h('tr', {'data-key':'out:' + x.n}, h('td', {}, h('b', {text:'CH' + x.n}), x.name ? ' ' + x.name : ''), h('td', {text:x.min}), h('td', {text:x.max}), h('td', {text:x.offset}), h('td', {text:String(x.ppmCenter)}), h('td', {text:x.revert ? '✓' : ''}), h('td', {class:'mvbits', text:x.set ? '' : t('mvDefault')}))))))];
    },
    more(o){
      const kv = (title, list) => card(null, h('b', {text:title}), list.length ? list.map(x => h('div', {}, x)) : h('div', {class:'mvbits', text:t('mvNoneShort')}));
      const mods = Object.keys(o.model.moduleData || {}).map(k => { const m = o.model.moduleData[k]; return [h('b', {text:k === '0' ? 'Int.' : 'Ext.'}), ' ', String(m.type || '').replace(/^TYPE_/, ''), ' · CH' + (+m.channelsStart + 1) + '–' + (+m.channelsStart + (+m.channelsCount || 0)), m.failsafeMode ? ' · failsafe ' + m.failsafeMode : '']; });
      return [kv(t('mvTimers'), o.timers.map(x => ['Tmr' + x.n + ' ', x.name ? x.name + ' ' : '', String(x.mode || ''), ' · ', chip(x.sw)])),
        kv(t('mvCurves'), o.curves.map(x => 'CV' + x.n + (x.name ? ' ' + x.name : '') + ' · ' + x.points + ' pts' + (x.smooth ? ' · smooth' : ''))),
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
      paintLive();
    }, 50);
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
      M.pots.map((n, i) => slider(n, (v) => sim.setPot(i, v), V.simUi.pots[n] || 0, (v) => { V.simUi.pots[n] = v; })));
    const sws = h('div', {class:'mvsws'}, M.swNames.map((n, i) => {
      const ty = M.swType[i]; if (ty === 'NONE') return null;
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
    const gvs = o.gvars.filter(g => g.set);
    const notSim = M.unsupported.concat(M.ls.some(l => l.tele) ? ['telemetry'] : []);
    const box = h('div', {id:'mvLive', class:'mvlive'},
      h('div', {class:'mvlcol'}, h('div', {class:'mvct'}, h('b', {text:t('mvSticks')})), sticks, h('div', {class:'mvct'}, h('b', {text:t('mvSwitches')})), sws,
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
  function rebuild(){
    if (!V.edits.size){ V.text = V.orig; V.lastApply = null; }
    else {
      const r = ED.apply(V.orig, [...V.edits].map(([n, ls]) => ({n, ls})), {board:V.o && V.o.read.board});
      if (!r.ok) return r;
      V.text = r.text; V.lastApply = r;
    }
    V.o = MR.build(V.text, V.radioText); V.sim = null;
    return {ok:true};
  }
  const origLs = (n) => { const o = Y.obj(Y.parse(V.orig).root) || {}; const x = o.logicalSw && o.logicalSw[String(n - 1)]; return x ? ED.lsFromFile(x) : null; };
  const lsState = (n) => !V.edits.has(n) ? '' : V.edits.get(n) === null ? 'del' : origLs(n) ? 'mod' : 'new';
  function ownLs(){
    const set = new Set(env.ownLs ? env.ownLs(V.fromSD ? V.file : null) : []);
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
  async function review(){
    if (!V.edits.size) return;
    const o0 = MR.build(V.orig, V.radioText), o1 = V.o, r = V.lastApply;
    const rows = [...V.edits.keys()].sort((a, b) => a - b).map(n => {
      const b = origLs(n), a = V.edits.get(n);
      const u = usedBy(a ? o1 : o0, 'ls', n);
      return h('div', {class:'mvcard', 'data-rev':n}, h('div', {class:'mvct'}, h('b', {text:'L' + n}), ' ', h('span', {class:'mvst', text:t(lsState(n) === 'del' ? 'mvStDel' : lsState(n) === 'new' ? 'mvStNew' : 'mvStMod')})),
        h('div', {}, h('b', {text:t('mvBefore') + ' : '}), sentenceOf(o0, b, n)), h('div', {}, h('b', {text:t('mvAfter') + ' : '}), sentenceOf(o1, a, n)),
        u.length ? h('div', {class:'mvused', text:t('mvUsedBy2', {list:u.map(x => x.t).join(', ')})}) : null,
        null);
    });
    const sd = V.fromSD && Struct.kind === 'handle' && Struct.root;
    const base = String(V.file).split('/').pop(), zipDir = env.BACKUP_DIR + '/';
    const diff = ED.lineDiff(V.orig, V.text);
    const lines = h('details', {id:'mvRevLines'}, h('summary', {text:t('mvLines') + ' (' + (r && r.eolChanged ? t('mvEolAll') : diff.length) + ')'}),
      r && r.eolChanged ? h('p', {class:'help', text:t('mvEolNote')}) : h('pre', {class:'mvpre'}, diff.slice(0, 400).map(x => h('span', {class:x.op === '+' ? 'add' : 'del', text:x.op + ' ' + String(x.n).padStart(4) + '  ' + x.text + '\n'}))));
    const body = h('div', {}, rows, lines, r ? h('p', {class:'mvok', id:'mvRevOk', text:t('mvChecksOk', {ver:r.version, board:r.board})}) : null,
      h('p', {class:'help', text:sd ? t('mvDestSD', {path:V.file, zip:zipDir}) : t('mvDestDl', {file:base})}), h('p', {class:'help', text:t('mvGround')}));
    const what = await env.dialog(t('mvSaveTitle'), body, [{l:t('mvCancel'), v:null}].concat(sd ? [{l:t('mvSaveDl'), v:'dl'}, {l:t('mvSaveSD'), v:'sd', pri:true}] : [{l:t('mvSaveDl'), v:'dl', pri:true}]));
    if (what === 'sd') await saveSD(); else if (what === 'dl') saveDl();
  }
  function saveDl(){
    const name = String(V.file).split('/').pop() || 'model.yml';
    const a = h('a', {href:URL.createObjectURL(new Blob([V.text], {type:'text/yaml'})), download:name}); document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
    toast(t('mvSavedDl', {file:name})); logAdd('info', t('mvSavedDl', {file:name}));
  }
  async function saveSD(){
    const {Busy, Fsx, enc8, dec8} = env, path = V.file, base = path.split('/').pop().replace(/\.ya?ml$/i, '');
    Busy.open(t('mvWriteTitle'), 'write');
    try {
      if (!(await env.grant(Struct.root))) throw new Error('permission');
      const now = await Fsx.read(Struct.root, path);
      if (!now || dec8(now) !== V.orig){ await Busy.fail([t('mvChangedOnCard', {path})]); return; }
      const res = await env.applyPlan(Struct.root, [{path, data:enc8(V.text), old:now, st:'changed', text:true, model:{}}], base, env.BACKUP_DIR);
      const back = await Fsx.read(Struct.root, path);
      if (!back || dec8(back) !== V.text) throw new Error('read back');
      V.orig = V.text; V.edits = new Map(); V.lastApply = null; rebuild();
      await Busy.done([t('mvSavedSD', {path, zip:res.zip || '—'}), t('mvGround')]);
    } catch (e) { await Busy.fail([String(e && e.message || e)]); }
    render();
  }
  /* ---------- the page ---------- */
  function render(){
    const root = $('#modelview'); if (!root) return;
    const head = [h('button', {class:'btn', id:'mvBack', title:t('mvBackTip'), on:{click:close}}, '← ' + t('mvBack')), h('h1', {text:t('mvTitle')})];
    const src = [];
    if (Struct.ok()){
      if (V.models === 'loading') src.push(h('span', {class:'help', text:t('mvLoading')}));
      else if (Array.isArray(V.models)){
        if (V.models.length){ const sel = h('select', {id:'mvModels', 'aria-label':t('mvPick'), on:{change:() => { if (sel.value) loadFromSD(sel.value); }}}, h('option', {value:'', text:t('mvPick') + '…'}), V.models.map(m => h('option', {value:m.path, text:(m.name || m.file) + ' — ' + m.file, selected:V.file === m.path})));
          src.push(sel); }
        else src.push(h('span', {class:'help', text:t('mvNoModels')}));
      }
    } else if (Struct.pending || Struct.canPick()) src.push(h('button', {class:'btn', id:'mvSd', on:{click:async () => { if (await needSD() || Struct.ok()) await listModels(); else if (env.pickSD){ await env.pickSD(); if (Struct.ok()) await listModels(); } }}}, t('mvSdBtn')));
    src.push(h('button', {class:'btn', id:'mvOpen', title:t('mvOpenTip'), on:{click:openFiles}}, t('mvOpenFile')));
    const modeSeg = V.o ? h('div', {class:'mvseg', role:'group'}, [['read', 'mvModeRead'], ['edit', 'mvModeEdit']].map(([m, k]) => h('button', {class:'btn' + ((V.edit ? 'edit' : 'read') === m ? ' on' : ''), 'data-mode':m, 'aria-pressed':String((V.edit ? 'edit' : 'read') === m),
      on:{click:() => { V.edit = m === 'edit'; if (!V.edit){ V.editing = null; V.form = null; } if (V.edit && V.sec !== 'ls' && V.sec !== 'test') V.sec = 'ls'; render(); }}}, t(k)))) : null;
    const kids = [h('div', {class:'mvhead'}, head, modeSeg, h('div', {class:'mvsrcrow'}, src)), h('p', {class:'mvro' + (V.edit ? ' edit' : ''), text:V.edit ? t('mvEditRO') : t('mvRO')})];
    if (V.edits && V.edits.size) kids.push(h('div', {class:'mvpending', id:'mvPending'}, h('b', {text:t('mvPending', {n:V.edits.size})}),
      h('button', {class:'btn pri', id:'mvReview', on:{click:review}}, t('mvSaveBtn')),
      h('button', {class:'btn', id:'mvDropAll', on:{click:async () => { if (await env.dialog(t('mvDropAll'), h('p', {text:t('mvDropAllQ')}), [{l:t('mvCancel'), v:false}, {l:t('mvDropAll'), v:true, pri:true}])){ V.edits = new Map(); V.editing = null; V.form = null; rebuild(); render(); } }}}, t('mvDropAll'))));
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

  return {open, close, render, setText, get on(){ return V.on; }, get dirty(){ return V.edits.size > 0; }, state:V};
}
if (typeof module !== 'undefined') module.exports = {MODELUI_TEXT, MODELUI_SF};
