/* ===== EdgeTX Switcher editor — core: format v0.13.0 (parse, write, check, layout) ===== */
const SWP = (() => {
'use strict';
const FORMAT = '0.7.3';
const LANGS = ['EN','FR','ES','DE','IT','PT','NL','PL','RU','JA','KO','ZH','AR','ID'];
const LANG_DIR = {EN:'en',FR:'fr',ES:'es',DE:'de',IT:'it',PT:'pt',NL:'nl',PL:'pl',RU:'ru',JA:'jp',KO:'ko',ZH:'cn',AR:'en',ID:'en'};
const LANG_TEXT = {FR:{empty:'VIDE',lock:'VERROUILLE'},EN:{empty:'EMPTY',lock:'LOCKED'},DE:{empty:'LEER',lock:'GESPERRT'},ES:{empty:'VACIO',lock:'BLOQUEADO'},IT:{empty:'VUOTO',lock:'BLOCCATO'},PT:{empty:'VAZIO',lock:'BLOQUEADO'},NL:{empty:'LEEG',lock:'VERGRENDELD'},PL:{empty:'PUSTE',lock:'ZABLOKOWANE'},ID:{empty:'KOSONG',lock:'TERKUNCI'}};
const COLORS = {RED:'FF0000',GREEN:'00FF00',BLUE:'0000FF',ORANGE:'FF8800',AMBER:'FFAA00',YELLOW:'FFFF00',CYAN:'00FFFF',PURPLE:'8000FF',MAGENTA:'FF00FF',PINK:'FF4080',WHITE:'FFFFFF',BLACK:'000000',OFF:'000000',RM_BLUE:'105C98'};
const PICTOS = ['ARROW_L','ARROW_R','ARROW_U','ARROW_D','PREV','NEXT','PLAY','PAUSE','SQUARE','CIRCLE','TRIANGLE','STAR','PLUS','MINUS','CROSS','CHECK','PARAM','BOLT','BATTERY','POWER','SOUND','MUTE','WARNING','HOME','LOCK','UNLOCK','FLAG','MENU'];
const LIM = {fileBytes:32768, lineLen:250, pages:15, name:50, text:8, outs:16, fields:12, lsMax:64, gvMax:15, gvVal:1024, soundPath:42, cells:12, vals:12, chMax:32, chVal:150, lockText:16};

/* [GENERAL] keys, in file order. t: enum | num | list | sw | color | text | dir | gv | buttons | armed | ls */
const GKEYS = [
 ['LANGUAGE','enum',{vals:LANGS,def:'EN'}],
 ['PAGE_PREV','list',{def:''}],
 ['PAGE_NEXT','list',{def:''}],
 ['BUTTONS','buttons',{def:'SW1 SW2 SW3 SW4 SW5 SW6'}],
 ['PAGE_COUNTER_GV','gv',{def:''}],
 ['SOUND_DIR','dir',{def:''}],
 ['MUTE','sw',{def:''}],
 ['ANNOUNCE_PAGE','enum',{vals:['YES','NO'],def:'YES'}],
 ['ANNOUNCE_DELAY','num',{min:0,max:5,def:'0.6'}],
 ['ANNOUNCE_PAGE_DELAY','num',{min:0,max:5,def:'0.3'}],
 ['POPUP_TIME','num',{min:0.5,max:10,def:'3'}],
 ['STARTUP','enum',{vals:['MEMORY','DEFAULT'],def:'MEMORY'}],
 ['LED_OFF','color',{def:'RM_BLUE'}],
 ['HIGHLIGHT','enum',{vals:['FILL','FRAME','NONE'],def:'FILL'}],
 ['INDICATOR_STYLE','enum',{vals:['FILL','FRAME'],def:'FILL'}],
 ['GROUP_INDICATOR_MAIN','enum',{vals:['ON','OFF'],def:'ON'}],
 ['SHADOW','enum',{vals:['YES','NO'],def:'YES'}],
 ['EMPTY_TEXT','text',{max:8,def:null}],
 ['LOCK_ARMED','armed',{def:''}],
 ['LOCK_TOUCH','ls',{def:''}],
 ['LOCK_TEXT','text',{max:16,def:null}],
 ['SIXPOS','text',{max:20,def:''}],
 ['SIXPOS_APPLY','sw',{def:''}],
 ['TOUCH','enum',{vals:['ON','OFF'],def:'OFF'}],
 ['TRIMS','enum',{vals:['ON','OFF'],def:'OFF'}]
];
const GSPEC = Object.fromEntries(GKEYS.map(([k,t,o])=>[k,Object.assign({t},o)]));
const PKEYS = ['NAME','TITLE','MAX_COLUMNS','GROUP_INDICATOR','SOUND'];
const FKEYS = ['SWITCH','MAX_COLUMNS','MOMENTARY_TIME'];
const SKEYS = ['CELLS','MAX_COLUMNS'];
const SECTIONS = ['GENERAL','PAGE','FOOTER_MENU','STATUS','TELEMETRY','TOPBAR'];
const TKEYS = ['FAIL_SOUND','FAIL_DELAY'];
const TELE_DELAY = '5';   /* delay written in a new section (without the line, the script waits 3 s) */
/* sensors of the radio link: they are filled by the radio and its receiver, and say nothing about the drone */
const LINK_SENSORS = ['1RSS', '2RSS', 'RQly', 'RSNR', 'ANT', 'RFMD', 'TPWR', 'TRSS', 'TQly', 'TSNR', 'RRSP', 'RPWR', 'TRSP', 'TFPS', 'RSSI'];
/* [TOPBAR] zones (touch mode): fields expected per type (min, max), as the widget reads them */
const ZTYPES = ['PAGE','TIME','RADIO','VALUE','TIMER','TEXT','SWITCH'];
const ZFIELDS = {PAGE:[2,2], TIME:[2,2], RADIO:[2,2], VALUE:[3,4], TIMER:[2,3], TEXT:[3,4], SWITCH:[7,7]};
const ZTEXT = 12;

/* ---------- messages (fr / en) ---------- */
const MSG = {
 fr:{
  fileSize:'Fichier de {n} octets : 32 Ko au plus. Retirez des commentaires.',
  lineLen:'Ligne {line} : {n} caractères, 250 au plus.',
  orphan:'Ligne hors de toute section : « {raw} ».',
  unknownSection:'Section inconnue [{name}] : le widget la refusera.',
  txtIsOut:'Le 2e champ est le texte affiché, pas une sortie : « {v} ».',
  gvSameOff:'GV{n} : tous les boutons qui l’écrivent doivent avoir la même valeur « inactif ».',
  lockTouchNeeds:'LOCK_TOUCH demande LOCK_ARMED (verrouillage activé).',
  stRange:'S{n} : cases S1 à S12.',
  stChTwice:'S{n} : la voie est donnée deux fois.',
  stFields:'S{n} : 6 champs au plus.',
  lockTextEmpty:'LOCK_TEXT ne peut pas être vide.',
  buttonsFirst:'BUTTONS : le premier élément doit être un bouton.',
  dupSection:'La section [{name}] apparaît deux fois : une seule est permise.',
  unknownLine:'Ligne non comprise : « {raw} ».',
  unknownKey:'Paramètre inconnu « {key} » : le widget le refusera.',
  dupKey:'{key} est écrit deux fois : la dernière valeur est gardée.',
  noPage:'Il faut au moins une page.',
  tooManyPages:'15 pages au plus (il y en a {n}).',
  badEnum:'{key} : « {v} » n’est pas une valeur permise ({allowed}).',
  badNum:'{key} : nombre de {min} à {max} attendu, avec un point décimal.',
  badInt:'{key} : nombre entier de {min} à {max} attendu.',
  listCount:'{key} : de 1 à 6 inters, séparés par une virgule.',
  listDup:'{key} : {sw} est cité deux fois.',
  listBoth:'{sw} est à la fois dans PAGE_PREV et PAGE_NEXT.',
  swSyntax:'{key} : « {sw} » ne ressemble pas à un nom d’inter EdgeTX (ex. Ail-, T3+, SA^, SC-, !SA_, L25).',
  autoMix:'{key} : AUTO ne se combine pas avec d’autres inters.',
  buttons6:'BUTTONS : 6 éléments attendus (SW1 à SW6 ou -), séparés par un espace.',
  buttonsBad:'BUTTONS : « {v} » refusé, seuls SW1 à SW6 et - sont permis.',
  buttonsDup:'BUTTONS : {v} figure deux fois.',
  buttonsDash:'BUTTONS : les - doivent être en fin de ligne.',
  textLen:'{key} : {max} caractères au plus.',
  lockAccent:'LOCK_TEXT : pas d’accent (la très grande police n’en a pas).',
  armedBad:'LOCK_ARMED : écrire une voie, > ou <, puis un seuil en %, par ex. CH5 > 50.',
  lsBad:'{key} : inter logique L1 à L64 attendu.',
  lockNeedsArmed:'Le cadenas (option LOCK) demande LOCK_ARMED dans les réglages généraux.',
  sixSyntax:'SIXPOS : nom de la source sans espace (ex. 6POS).', sixFooter:'Sélecteur 6 positions : pas de menu Footer (les 6 positions sont les boutons).', sixButtons:'Sélecteur 6 positions : BUTTONS inutile.', sixLock:'Sélecteur 6 positions : pas de verrouillage (il demande un cadenas, impossible en 6 positions).',
  sixRadio:'Sélecteur 6 positions : chaque bouton fait partie du groupe RADIO de la page.', sixOneGroup:'Sélecteur 6 positions : un seul groupe RADIO par page.', sixApplyNeeds:'SIXPOS_APPLY demande SIXPOS.',
  armedNeedsLock:'LOCK_ARMED est réglé mais aucun bouton n’a l’option LOCK (cadenas).',
  lockTwo:'Un seul bouton peut porter l’option LOCK.',
  lockNotSingle:'LOCK est réservé à un bouton seul (ni groupe, ni temporaire).',
  lockOut:'Le cadenas (LOCK) n’a pas de sortie : mettre « - ».',
  lockDefault:'Le cadenas (LOCK) ne peut pas être DEFAULT : il est fermé à chaque démarrage.',
  lockTouchUsed:'L{n} sert à LOCK_TOUCH : il ne peut pas être la sortie d’un bouton.',
  counterUsed:'GV{n} sert de compteur de pages (PAGE_COUNTER_GV) : aucun bouton ne doit l’utiliser.',
  nameLen:'Nom de page : 50 caractères au plus.',
  titleNoName:'Le titre est affiché mais la page n’a pas de nom.',
  colsRows:'{cols} bouton(s) par ligne donnent {rows} lignes : 2 au plus. Choisir au moins {min}.',
  soundBad:'Nom de son « {v} » : ni espace, ni =, ni /.',
  soundPath:'Chemin du son trop long pour la radio : {path} ({n} caractères, 42 au plus).',
  grpConsec:'Les boutons d’un groupe doivent se suivre ({v}).',
  grpType:'Type de groupe « {v} » : RADIO ou EXCLUSIVE.',
  grpTypeF:'Menu Footer : type « {v} », RADIO ou MOMENTARY.',
  grpMultiF:'Menu Footer : pas de groupe de plusieurs boutons.',
  grpUndef:'Le groupe cite SW{n}, qui n’est pas décrit dans cette section.',
  grpTwice:'SW{n} est dans deux groupes.',
  grpBad:'Ligne GROUP non comprise : « {v} ».',
  btnAbsent:'SW{n} est marqué absent (-) dans BUTTONS : il ne peut pas être décrit.',
  annMissing:'Le nom de l’annonce (fichier son) est obligatoire.',
  annBad:'Nom d’annonce « {v} » : ni espace, ni =, ni /.',
  txtLen:'Texte « {v} » : 8 caractères au plus.',
  pictoUnknown:'Pictogramme inconnu « {v} ».',
  pictoAlone:'Un pictogramme s’écrit seul dans le champ, sans autre texte.',
  outBad:'Sortie « {v} » non comprise (Lnn, GVn=valeur, -).',
  outTooMany:'16 sorties au plus par bouton.',
  outDup:'La sortie {v} est écrite deux fois.',
  gvTwo:'{v} : un bouton seul ou un groupe EXCLUSIVE demande deux valeurs (ex. GV3=100/0).',
  gvOne:'{v} : dans un groupe RADIO, une seule valeur (ex. GV3=100).',
  gvRange:'{v} : valeur de -1024 à 1024.',
  gvMax:'GV{n} n’existe pas sur cette radio ({max} variables globales).',
  pageOut:'{v} en sortie : seulement pour un bouton temporaire (MOMENTARY) du menu Footer.',
  colorBad:'Couleur « {v} » inconnue : un nom de la liste ou 6 chiffres hexadécimaux.',
  optBad:'Option « {v} » inconnue.',
  blinkInactiveOff:'Clignoter inactif fait clignoter la couleur OFF : choisir une couleur OFF.',
  blinkBad:'Clignotement « {v} » : ACTIVE, INACTIVE ou NO, puis durées de 0.1 à 10 s.',
  textOffSingle:'Le texte inactif (TEXT_OFF) est réservé aux boutons seuls.',
  tooManyFields:'12 champs au plus sur une ligne de bouton.',
  momDefault:'DEFAULT est sans objet pour un bouton temporaire.',
  momBlink:'Clignotement non permis pour un bouton temporaire.',
  lsUsed:'L{n} est déjà commandé par {other}.',
  linkRule:'{v} est déjà commandé par {other} : pour le partager, les deux boutons doivent avoir exactement les mêmes sorties.',
  linkMom:'Boutons liés (mêmes sorties) : tous MOMENTARY, ou aucun.',
  popupLong:'Fenêtre d’information : {max} caractères au plus.',
  globalName:'GLOBAL ne peut pas être un nom d’annonce : définissez le bouton dans sa page.',
  noNav:'Plusieurs pages, mais rien pour les tourner : ajoutez les flèches du menu Footer (sorties « page précédente » et « page suivante »), ou des commandes dans Réglages généraux > Pages.',
  gvShared:'GV{n} est déjà commandée par {other}.',
  sameOuts:'{a} et {b} ont exactement les mêmes sorties : le moteur ne pourrait pas les distinguer.',
  multiDefault:'Plusieurs boutons DEFAULT dans le même groupe : un seul suffit.',
  fSwitchBtn:'{sw} est un bouton de fonction : il ne peut pas afficher le menu Footer.',
  fSwitchPage:'{sw} sert déjà à tourner les pages.',
  fSwitchMom:'Vérifier que {sw} est un inter momentané (Toggle), un trim ou un inter logique.',
  fOverlap:'Le menu Footer recouvrirait les boutons des pages : passez-le sur une ligne (boutons par ligne).',
  stCells:'CELLS : de 1 à 12 cases.',
  stCols:'MAX_COLUMNS du tableau d’état : de 1 à 12.',
  stBeyond:'S{n} dépasse le nombre de cases ({cells}).',
  stNoCh:'S{n} : indiquer d’abord la voie (S{n} = CHx).',
  stCh:'S{n} : voie CH1 à CH32 attendue.',
  stVal:'S{n} : valeur « {v} », de -150 à 150 %.',
  stValDup:'S{n} : la valeur {v} est écrite deux fois.',
  stVals:'S{n} : 12 valeurs au plus.',
  stNoVals:'S{n} : la voie n’a aucune valeur à afficher.',
  stDisp:'S{n} : affichage « {v} », FILL, FRAME ou NONE.',
  stColor:'S{n} : couleur manquante après {v}.',
  stBlinkNone:'S{n} : clignotement sans effet avec l’affichage NONE.',
  stBlink:'S{n} : clignotement « {v} », YES, NO ou durées (0.7/0.3).',
  stTxt:'S{n} : texte « {v} », 8 caractères au plus.',
  nonAscii:'« {v} » contient un caractère que certaines radios n’affichent pas.',
  lNarrow:'Cases d’environ {w} px : trop étroites (40 px au moins). Réduire le nombre de boutons par ligne.',
  lNoFit:'« {v} » risque de ne pas tenir dans sa case, même en petite police.',
  lRows:'Lignes d’environ {h} px : trop basses (20 px au moins). Alléger le tableau d’état.',
  lStNoFit:'Tableau d’état : « {v} » risque de ne pas tenir, même en petite police.',
  lStNarrow:'Tableau d’état : cases trop étroites (40 px au moins).',
  zType:'Zone {n} : type « {v} » inconnu (PAGE, TIME, RADIO, VALUE, TIMER, TEXT ou SWITCH).',
  zFields:'Zone {n} ({t}) : champs incomplets ou en trop.',
  zWidth:'Zone {n} : largeur de 1 à {max} unités.',
  zFull:'Barre du haut : {n} unités pour {max} sur cet écran. Réduire des largeurs ou retirer une zone.',
  zText:'Zone {n} : texte de 12 caractères au plus.',
  zSrc:'Zone {n} : source à écrire sans espace (ex. tx-voltage, RQly, CH5).',
  zTimer:'Zone {n} : minuteur 1, 2 ou 3.',
  zColor:'Zone {n} : couleur « {v} » inconnue.',
  zSw:'Zone {n} : « {v} » ne ressemble pas à un nom d’inter EdgeTX (ex. SC-, !SC-, SA^, L12).',
  zTooMany:'Barre du haut : 8 zones au plus.',
  teDelay:'Télémétrie : délai de 0,5 à 20 secondes.',
  teCh:'Télémétrie : la voie va de CH1 à CH32.',
  teSensor:'Télémétrie, CH{n} : nom du capteur de 1 à 6 caractères (FM, RQly…).',
  teTwice:'Télémétrie : CH{n} est décrite deux fois.',
  teMax:'Télémétrie : 12 voies suivies au plus.',
  teVals:'Télémétrie, CH{n} : 12 valeurs au plus.',
  teVal:'Télémétrie, CH{n} : valeur « {v} » hors de −150 à 150.',
  teTest:'Télémétrie, CH{n} : contrôle « {v} » non compris (ARMED, DISARMED, IS mots, NOT mots, > nombre, < nombre).',
  teNone:'Télémétrie, CH{n} : aucune valeur n’est vérifiée, il n’y aura jamais de coche ni d’annonce.',
  teMissing:'Télémétrie, CH{n} : la valeur {v} du tableau d’état n’y figure pas ; elle serait contrôlée comme la valeur la plus proche.',
  teSame:'Télémétrie, CH{n} : les valeurs {a} et {b} attendent la même réponse ; un refus ne pourra pas être reconnu.',
  topbarNoTouch:'La barre du haut ne sert qu’en mode tactile (TOUCH = ON).',
  touchUnknown:'Écran tactile de cette radio non vérifié : le mode tactile ne fonctionnera que si elle en a un.',
  touchNone:'Cette radio n’a pas d’écran tactile : TOUCH = ON restera sans effet.'
 },
 en:{
  fileSize:'File is {n} bytes: 32 KB at most. Remove comments.',
  lineLen:'Line {line}: {n} characters, 250 at most.',
  orphan:'Line outside any section: “{raw}”.',
  unknownSection:'Unknown section [{name}]: the widget will refuse it.',
  txtIsOut:'The 2nd field is the displayed text, not an output: “{v}”.',
  gvSameOff:'GV{n}: all buttons writing it must have the same “off” value.',
  lockTouchNeeds:'LOCK_TOUCH needs LOCK_ARMED (lock enabled).',
  stRange:'S{n}: cells S1 to S12.',
  stChTwice:'S{n}: the channel is given twice.',
  stFields:'S{n}: 6 fields at most.',
  lockTextEmpty:'LOCK_TEXT cannot be empty.',
  buttonsFirst:'BUTTONS: the first item must be a button.',
  dupSection:'Section [{name}] appears twice: only one is allowed.',
  unknownLine:'Line not understood: “{raw}”.',
  unknownKey:'Unknown parameter “{key}”: the widget will refuse it.',
  dupKey:'{key} is written twice: the last value is kept.',
  noPage:'At least one page is needed.',
  tooManyPages:'15 pages at most ({n} here).',
  badEnum:'{key}: “{v}” is not allowed ({allowed}).',
  badNum:'{key}: number from {min} to {max} expected, with a decimal point.',
  badInt:'{key}: whole number from {min} to {max} expected.',
  listCount:'{key}: 1 to 6 switches, separated by commas.',
  listDup:'{key}: {sw} is listed twice.',
  listBoth:'{sw} is in both PAGE_PREV and PAGE_NEXT.',
  swSyntax:'{key}: “{sw}” does not look like an EdgeTX switch name (e.g. Ail-, T3+, SA^, SC-, !SA_, L25).',
  autoMix:'{key}: AUTO cannot be combined with other switches.',
  buttons6:'BUTTONS: 6 items expected (SW1 to SW6 or -), separated by spaces.',
  buttonsBad:'BUTTONS: “{v}” refused, only SW1 to SW6 and - are allowed.',
  buttonsDup:'BUTTONS: {v} appears twice.',
  buttonsDash:'BUTTONS: the - must come last.',
  textLen:'{key}: {max} characters at most.',
  lockAccent:'LOCK_TEXT: no accents (the very large font has none).',
  armedBad:'LOCK_ARMED: write a channel, > or <, then a threshold in %, e.g. CH5 > 50.',
  lsBad:'{key}: logical switch L1 to L64 expected.',
  lockNeedsArmed:'The padlock (LOCK option) needs LOCK_ARMED in the general settings.',
  sixSyntax:'SIXPOS: source name without space (e.g. 6POS).', sixFooter:'6-position selector: no Footer menu (the 6 positions are the buttons).', sixButtons:'6-position selector: BUTTONS not needed.', sixLock:'6-position selector: no lock (it needs a padlock, impossible with 6 positions).',
  sixRadio:'6-position selector: every button belongs to the RADIO group of the page.', sixOneGroup:'6-position selector: only one RADIO group per page.', sixApplyNeeds:'SIXPOS_APPLY needs SIXPOS.',
  armedNeedsLock:'LOCK_ARMED is set but no button has the LOCK option (padlock).',
  lockTwo:'Only one button can have the LOCK option.',
  lockNotSingle:'LOCK is for a single button only (no group, not momentary).',
  lockOut:'The padlock (LOCK) has no output: use “-”.',
  lockDefault:'The padlock (LOCK) cannot be DEFAULT: it is closed at every start.',
  lockTouchUsed:'L{n} is used by LOCK_TOUCH: it cannot be a button output.',
  counterUsed:'GV{n} is the page counter (PAGE_COUNTER_GV): no button may use it.',
  nameLen:'Page name: 50 characters at most.',
  titleNoName:'The title is shown but the page has no name.',
  colsRows:'{cols} button(s) per row give {rows} rows: 2 at most. Choose at least {min}.',
  soundBad:'Sound name “{v}”: no space, = or /.',
  soundPath:'Sound path too long for the radio: {path} ({n} characters, 42 at most).',
  grpConsec:'The buttons of a group must follow each other ({v}).',
  grpType:'Group type “{v}”: RADIO or EXCLUSIVE.',
  grpTypeF:'Footer menu: type “{v}”, RADIO or MOMENTARY.',
  grpMultiF:'Footer menu: no group of several buttons.',
  grpUndef:'The group names SW{n}, which is not described in this section.',
  grpTwice:'SW{n} is in two groups.',
  grpBad:'GROUP line not understood: “{v}”.',
  btnAbsent:'SW{n} is marked absent (-) in BUTTONS: it cannot be described.',
  annMissing:'The announcement (sound file) name is required.',
  annBad:'Announcement name “{v}”: no space, = or /.',
  txtLen:'Text “{v}”: 8 characters at most.',
  pictoUnknown:'Unknown pictogram “{v}”.',
  pictoAlone:'A pictogram is written alone in the field, with no other text.',
  outBad:'Output “{v}” not understood (Lnn, GVn=value, -).',
  outTooMany:'16 outputs at most per button.',
  outDup:'Output {v} is written twice.',
  gvTwo:'{v}: a single button or an EXCLUSIVE group needs two values (e.g. GV3=100/0).',
  gvOne:'{v}: in a RADIO group, one value only (e.g. GV3=100).',
  gvRange:'{v}: value from -1024 to 1024.',
  gvMax:'GV{n} does not exist on this radio ({max} global variables).',
  pageOut:'{v} as output: only for a MOMENTARY button of the Footer menu.',
  colorBad:'Unknown colour “{v}”: a name from the list or 6 hex digits.',
  optBad:'Unknown option “{v}”.',
  blinkInactiveOff:'Blink when inactive blinks the OFF colour: choose an OFF colour.',
  blinkBad:'Blink “{v}”: ACTIVE, INACTIVE or NO, then durations from 0.1 to 10 s.',
  textOffSingle:'Inactive text (TEXT_OFF) is for single buttons only.',
  tooManyFields:'12 fields at most on a button line.',
  momDefault:'DEFAULT has no meaning for a momentary button.',
  momBlink:'Blinking is not allowed for a momentary button.',
  lsUsed:'L{n} is already driven by {other}.',
  linkRule:'{v} is already driven by {other}: to share it, both buttons must have exactly the same outputs.',
  linkMom:'Linked buttons (same outputs): all MOMENTARY, or none.',
  popupLong:'Information window: {max} characters at most.',
  globalName:'GLOBAL cannot be an announcement name: define the button in its page.',
  noNav:'Several pages, but nothing to turn them: add the arrows of the Footer menu (outputs “previous page” and “next page”), or controls in General settings > Pages.',
  gvShared:'GV{n} is already driven by {other}.',
  sameOuts:'{a} and {b} have exactly the same outputs: the engine could not tell them apart.',
  multiDefault:'Several DEFAULT buttons in the same group: one is enough.',
  fSwitchBtn:'{sw} is a function button: it cannot show the Footer menu.',
  fSwitchPage:'{sw} already turns the pages.',
  fSwitchMom:'Check that {sw} is a momentary switch (Toggle), a trim or a logical switch.',
  fOverlap:'The Footer menu would cover the page buttons: put it on one row (buttons per row).',
  stCells:'CELLS: 1 to 12 cells.',
  stCols:'Status table MAX_COLUMNS: 1 to 12.',
  stBeyond:'S{n} is beyond the number of cells ({cells}).',
  stNoCh:'S{n}: give the channel first (S{n} = CHx).',
  stCh:'S{n}: channel CH1 to CH32 expected.',
  stVal:'S{n}: value “{v}”, from -150 to 150 %.',
  stValDup:'S{n}: value {v} is written twice.',
  stVals:'S{n}: 12 values at most.',
  stNoVals:'S{n}: the channel has no value to show.',
  stDisp:'S{n}: display “{v}”, FILL, FRAME or NONE.',
  stColor:'S{n}: colour missing after {v}.',
  stBlinkNone:'S{n}: blinking has no effect with display NONE.',
  stBlink:'S{n}: blink “{v}”, YES, NO or durations (0.7/0.3).',
  stTxt:'S{n}: text “{v}”, 8 characters at most.',
  nonAscii:'“{v}” contains a character some radios cannot show.',
  lNarrow:'Cells about {w} px wide: too narrow (40 px minimum). Use fewer buttons per row.',
  lNoFit:'“{v}” may not fit in its cell, even in the small font.',
  lRows:'Rows about {h} px high: too low (20 px minimum). Lighten the status table.',
  lStNoFit:'Status table: “{v}” may not fit, even in the small font.',
  lStNarrow:'Status table: cells too narrow (40 px minimum).',
  zType:'Zone {n}: unknown type “{v}” (PAGE, TIME, RADIO, VALUE, TIMER, TEXT or SWITCH).',
  zFields:'Zone {n} ({t}): missing or extra fields.',
  zWidth:'Zone {n}: width from 1 to {max} units.',
  zFull:'Top bar: {n} units for {max} on this screen. Reduce widths or remove a zone.',
  zText:'Zone {n}: text of 12 characters at most.',
  zSrc:'Zone {n}: source written without spaces (e.g. tx-voltage, RQly, CH5).',
  zTimer:'Zone {n}: timer 1, 2 or 3.',
  zColor:'Zone {n}: unknown colour “{v}”.',
  zSw:'Zone {n}: “{v}” does not look like an EdgeTX switch name (e.g. SC-, !SC-, SA^, L12).',
  zTooMany:'Top bar: 8 zones at most.',
  teDelay:'Telemetry: delay from 0.5 to 20 seconds.',
  teCh:'Telemetry: the channel goes from CH1 to CH32.',
  teSensor:'Telemetry, CH{n}: sensor name of 1 to 6 characters (FM, RQly…).',
  teTwice:'Telemetry: CH{n} is described twice.',
  teMax:'Telemetry: 12 watched channels at most.',
  teVals:'Telemetry, CH{n}: 12 values at most.',
  teVal:'Telemetry, CH{n}: value “{v}” outside −150 to 150.',
  teTest:'Telemetry, CH{n}: check “{v}” not understood (ARMED, DISARMED, IS words, NOT words, > number, < number).',
  teNone:'Telemetry, CH{n}: no value is checked, there will never be a tick nor an announcement.',
  teMissing:'Telemetry, CH{n}: value {v} of the status table is not listed; it would be checked as the nearest value.',
  teSame:'Telemetry, CH{n}: values {a} and {b} expect the same answer; a refusal cannot be recognised.',
  topbarNoTouch:'The top bar is only used in touch mode (TOUCH = ON).',
  touchUnknown:'This radio’s touch screen is not verified: touch mode only works if it has one.',
  touchNone:'This radio has no touch screen: TOUCH = ON will have no effect.'
 }
};
let mlang = 'fr';
function setLang(l){ mlang = MSG[l] ? l : 'en'; }
function msg(code, v){ let s = (MSG[mlang][code] || MSG.en[code] || code); if (v) for (const k in v) s = s.split('{'+k+'}').join(String(v[k])); return s; }

/* ---------- helpers ---------- */
const up = s => String(s == null ? '' : s).toUpperCase();
const dash = s => (s === undefined || s === null || s.trim() === '-') ? '' : s.trim();
const isNum = s => /^-?\d+(\.\d+)?$/.test(String(s).trim());
const isInt = s => /^-?\d+$/.test(String(s).trim());
const clone = o => JSON.parse(JSON.stringify(o));
function isColor(c){ c = up(c); return !!COLORS[c] || /^[0-9A-F]{6}$/.test(c); }
function colorHex(c, fb){ c = up(c); if (COLORS[c]) return '#'+COLORS[c]; if (/^[0-9A-F]{6}$/.test(c)) return '#'+c; return fb || null; }
function picto(t){
  const m = /^£P£(.+)£P£$/.exec(String(t||'').trim()); if (!m) return null;
  let n = up(m[1]), v = 'ON';
  if (PICTOS.includes(n)) return {name:n, variant:'ON', ok:true};
  const mm = /^(.+)_(ON|OFF)$/.exec(n);
  if (mm && PICTOS.includes(mm[1])) return {name:mm[1], variant:mm[2], ok:true};
  return {name:n, variant:v, ok:false};
}
const hasPictoSign = t => String(t||'').includes('£P£');
function soundNameOk(s){ return !!s && !/[\s=\/]/.test(s); }
const SW_RE = /^!?(?:AUTO|T[1-4][+-]|(?:AIL|ELE|THR|RUD|GAZ|PRF|DIR)[+-]|S[A-Z][\^\-_]|SW[1-6][\^\-_]?|L0?[1-9]|L[1-5]\d|L6[0-4])$/i;

/* ---------- empty structures ---------- */
function modelFile(name){ name = String(name || '').trim(); if (!name) name = 'defaut'; return name.replace(/[^A-Za-z0-9_\-]/g, '_') + '.txt'; }
function newBtn(n){ return {kind:'def', ann:'sw'+n, txt:'SW'+n, outs:[], on:'GREEN', off:'', opts:[], pre:[], cm:''}; }
function newPage(name, nbtn){
  const p = {pre:[''], cm:'', kv:{}, groups:[], btn:{}, unknown:[]};
  if (name) p.kv.NAME = {v:name, pre:[], cm:''};
  for (let i = 1; i <= (nbtn||6); i++) p.btn[i] = newBtn(i);
  return p;
}
function emptyCfg(){
  return {eol:'\r\n', order:['GENERAL','PAGES'], general:{pre:[], cm:'', kv:{}, unknown:[]}, pages:[], footer:null, status:null, topbar:null, tele:null,
          tail:[], orphans:[], unknownSections:[], dup:[]};
}
function newCfg(){
  const c = emptyCfg();
  c.general.pre = ['# EdgeTX Switcher '+FORMAT];
  /* no PAGE_PREV / PAGE_NEXT: a trim is never taken without being chosen; the Footer menu turns the pages (addNav) */
  c.pages.push(newPage('PAGE 1'));
  return c;
}
function newTopbar(){ return {pre:[''], cm:'', kv:{}, zones:[], unknown:[]}; }
function zoneFields(raw){ return String(raw + ',').match(/[^,]*,/g).map(x => x.slice(0, -1).trim()); }
function newZone(t){
  const f = {PAGE:['PAGE','1'], TIME:['TIME','1'], RADIO:['RADIO','1'], VALUE:['VALUE','1','tx-voltage','BAT'], TIMER:['TIMER','1','1'],
             TEXT:['TEXT','1','TEXT'], SWITCH:['SWITCH','2','!SC-','AUDIO ON','64D264','AUDIO OFF','FF6464']}[t] || ['PAGE','1'];
  return {f:f.slice(), pre:[], cm:''};
}
function newStatus(){ return {pre:[''], cm:'', kv:{}, cells:{}, unknown:[]}; }
/* several pages and nothing to turn them: the two arrows of the Footer menu, on free buttons (first and last ones
   when there is no menu yet). sw: the momentary switch that shows the menu. Returns what was added, or null. */
function hasNav(c){
  const v = k => { const it = c.general.kv[k]; return it ? it.v.trim() : ''; };
  return !!(v('PAGE_PREV') || v('PAGE_NEXT') || (c.footer && Object.values(c.footer.btn || {}).some(b => b && b.kind === 'def' && (b.outs || []).some(o => o === 'PAGE_PREV' || o === 'PAGE_NEXT'))));
}
function addNav(c, sw, nb){
  if (hasNav(c)) return null;
  const own = !c.footer, f = c.footer || newFooter(), N = nb || 6; if (own && sw) f.kv.SWITCH.v = sw;
  const free = []; for (let n = 1; n <= N; n++) if (!f.btn[n] || f.btn[n].kind !== 'def') free.push(n);
  if (free.length < 2) return null;
  const a = free[0], z = free[free.length - 1]; c.footer = f;
  for (const [n, name, pic, out] of [[a, 'prev', 'ARROW_L', 'PAGE_PREV'], [z, 'next', 'ARROW_R', 'PAGE_NEXT']]){
    f.btn[n] = Object.assign(newBtn(n), {ann:name, txt:'£P£' + pic + '_ON£P£', outs:[out], on:'YELLOW', off:'GREEN', opts:[{k:'TEXT_OFF', v:'£P£' + pic + '_OFF£P£'}, {k:'MUTE'}]});
    f.groups = f.groups.filter(g => !g.sws.includes(n)); f.groups.push({sws:[n], type:'MOMENTARY', pre:[], cm:''});
  }
  return {a, z};
}
function newFooter(){ return {pre:[''], cm:'', kv:{SWITCH:{v:'SF_',pre:[],cm:''}, MAX_COLUMNS:{v:'6',pre:[],cm:''}}, groups:[], btn:{}, unknown:[]}; }

/* ---------- parse ---------- */
function parseOpts(list){
  const out = [];
  for (let o of list){ o = o.trim(); if (!o) continue;
    const i = o.indexOf('=');
    if (i < 0) out.push({k:up(o)});
    else { const k = up(o.slice(0,i).trim()); let v = o.slice(i+1).trim(); if (k === 'BLINK') v = up(v).replace(/\s+/g,' '); out.push({k, v}); }
  }
  return out;
}
function parseButton(val){
  const f = val.split(',').map(s => s.trim());
  const n0 = up(f[0] || '');
  if (n0 === '' || n0 === 'NONE' || n0 === '-') return {kind:'none', nf:f.length};
  /* 5th field: OFF colour, or already an option (as the radio reads it) */
  let off = '', optFrom = 5;
  if (f.length > 4){ const x = f[4]; if (x === '' || x === '-' || isColor(x)) off = up(dash(x)); else optFrom = 4; }
  return {kind:'def', ann:f[0], txt:dash(f[1]||''),
    outs: dash(f[2]||'') ? dash(f[2]).split(/\s+/).filter(Boolean).map(up) : [],
    on: up(dash(f[3]||'')), off, opts: parseOpts(f.slice(optFrom)), nf: f.length};
}
function parseGroup(val){
  const i = val.indexOf(':');
  const left = i < 0 ? val : val.slice(0,i), type = i < 0 ? '' : up(val.slice(i+1).trim());
  const toks = left.trim().split(/\s+/).filter(Boolean), sws = [];
  let bad = !toks.length;
  for (const t of toks){ const m = /^S?W?(\d)$/i.exec(t); if (m && +m[1] >= 1 && +m[1] <= 6) sws.push(+m[1]); else bad = true; }
  return {sws, type, raw:val, bad};
}
function parseStatusVal(val){
  const f = val.split(',').map(s => s.trim());
  const v = {v:f[0]||'', ann:dash(f[1]||''), txt:dash(f[2]||''), disp:up(dash(f[3]||'')), color:up(f[4]||''), blink:'', x:[], nf:f.length};
  if (v.color === '-') v.color = '-';
  for (const o of f.slice(5)){ if (!o) continue; const m = /^BLINK\s*=\s*(.*)$/i.exec(o); if (m) v.blink = up(m[1].trim()); else v.x.push(o); }
  return v;
}
/* [TELEMETRY]: a channel followed by a sensor, and what the sensor must say for each of its values.
   A test is '' (none), 'ARMED', 'DISARMED', 'IS a b', 'NOT a b', '> n' or '< n' (as the script reads them) */
const telFields = (w) => { const f = [w.src || '', w.snd || '-', w.delay || '-']; while (f.length > 1 && f[f.length - 1] === '-') f.pop(); return f; };
/* does this check suit the sensor? FM gives a text, the other sensors a number (known: their names, null: no model) */
const teleFits = (src, test, known) => { const x = telTest(test); if (!x || !x.op) return true; const num = x.op === '>' || x.op === '<'; return src === 'FM' ? !num : num || !known || !known.includes(src); };
const telTest = (x) => {
  x = String(x || '').trim(); if (!x || x === '-') return {op:'', words:[], n:''};
  let m = /^([<>])\s*(-?[\d.]+)$/.exec(x); if (m && isFinite(+m[2])) return {op:m[1], words:[], n:m[2]};
  m = /^([A-Z]+)\s*(.*)$/.exec(up(x)); const words = m ? m[2].split(/\s+/).filter(Boolean) : [];
  if (m && (m[1] === 'ARMED' || m[1] === 'DISARMED') && !words.length) return {op:m[1], words, n:''};
  if (m && (m[1] === 'IS' || m[1] === 'NOT') && words.length && words.length <= 8) return {op:m[1], words, n:''};
  return null;
};
const newTele = () => ({pre:[''], cm:'', kv:{}, rows:[], unknown:[]});
/* what a channel commands, from the lock and the texts of its status cells: 'arm', 'mode', 'air' or '' (not known).
   Only these three can be confirmed by the flight mode sensor of Betaflight and INAV */
const plainUp = s => up(String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, ''));
const teleCells = (c, ch) => c.status ? Object.keys(c.status.cells).map(Number).sort((a, b) => a - b).map(k => c.status.cells[k]).filter(x => x.ch === ch && x.vals.length) : [];
const armOf = (c) => { const m = /^CH\s*(\d+)\s*([<>])\s*(-?\d+(?:\.\d+)?)$/i.exec(gval(c, 'LOCK_ARMED') || ''); return m ? {ch:+m[1], on:(x) => m[2] === '>' ? x > +m[3] : x < +m[3], gt:m[2] === '>', thr:+m[3]} : null; };
const MODES = [[/ANGL|STAB/, 'IS ANGL STAB'], [/HORI|HORZ/, 'IS HOR'], [/ACRO|RATE/, 'IS ACRO AIR'], [/RTH|RESCUE/, 'IS RTH'], [/POSH|POS ?HOLD/, 'IS POSH'], [/ALTH|ALT ?HOLD/, 'IS ALTH'], [/MANU/, 'IS MANU']];
const teleMode = (s) => { const m = MODES.find(([re]) => re.test(s)); return m ? m[1] : ''; };
function teleKind(c, ch){
  const a = armOf(c); if (a && a.ch === ch) return 'arm';
  const tx = teleCells(c, ch).flatMap(x => x.vals.map(v => plainUp(v.txt + ' ' + v.ann)));
  if (tx.filter(teleMode).length >= 2) return 'mode';
  if (tx.some(s => /AIR ?_?M|AIRM/.test(s))) return 'air';
  return tx.some(s => /(^|[^LH])ARM(E|\b|_)/.test(s) || /DE?S?ARM|DISARM/.test(s)) ? 'arm' : '';
}
/* the check proposed for one value of a channel */
function teleGuess(c, ch, v, text){
  const k = teleKind(c, ch), s = plainUp(text), a = armOf(c);
  if (k === 'arm') return a && a.ch === ch ? (a.on(+v) ? 'ARMED' : 'DISARMED') : /DE?S?ARM|DISARM|OFF|SAFE/.test(s) ? 'DISARMED' : /ARM/.test(s) ? 'ARMED' : '';
  if (k === 'mode') return teleMode(s);
  if (k === 'air') return /OFF|_OF\b|NON|SANS|\bNO\b/.test(s) ? 'IS ACRO' : /ON\b|AIR/.test(s) ? 'IS AIR' : '';
  return '';
}
const teleVal = (c, ch, v, text) => ({v:String(v), test:teleGuess(c, ch, v, text), pre:[], cm:''});
/* a watched channel, with every value of its status cells (a value left out would be read as the nearest one) */
function teleRow(c, ch){
  const vals = [], a = armOf(c);
  for (const x of teleCells(c, ch)) for (const v of x.vals) if (isNum(v.v) && !vals.some(q => +q.v === +v.v)) vals.push(teleVal(c, ch, v.v, v.txt + ' ' + v.ann));
  if (!vals.length) for (const v of a && a.ch === ch ? (a.gt ? [a.thr >= 0 ? 0 : -100, 100] : [a.thr <= 0 ? 0 : 100, -100]) : [-100, 100]) vals.push(teleVal(c, ch, v, ''));
  return {ch, src:'FM', snd:'', delay:'', vals, pre:[''], cm:''};
}
/* telemetry switched on: arming and flight mode, which Betaflight and INAV confirm, are watched at once */
function teleStart(c){
  const t = newTele(), chs = new Set(), a = armOf(c); if (a) chs.add(a.ch);
  if (c.status) for (const x of Object.values(c.status.cells)) if (x.ch !== undefined && x.vals.length) chs.add(x.ch);
  t.kv.FAIL_DELAY = {key:'FAIL_DELAY', v:TELE_DELAY, pre:[], cm:''};
  for (const ch of [...chs].sort((x, y) => x - y)) if (['arm', 'mode'].includes(teleKind(c, ch))) t.rows.push(teleRow(c, ch));
  return t;
}
/* a status cell has changed (n: its number; was: {ch, vals:[[object, value before]]}): its watched channel follows, so
   that each value of the cell keeps its own check */
const teleWas = (c, n) => { const x = c.status && c.status.cells[n]; return x ? {ch:x.ch, vals:x.vals.map(v => [v, String(v.v).trim()])} : null; };
function teleSync(c, n, was){
  if (!c.tele || !was || was.ch === undefined) return; const x = c.status && c.status.cells[n], row = (ch) => c.tele.rows.find(r => r.ch === ch);
  if (!x || x.ch === undefined) return;
  if (x.ch !== was.ch){ const r = row(was.ch); if (r && !teleCells(c, was.ch).length && !row(x.ch)) r.ch = x.ch; }
  const r = row(x.ch); if (!r) return;
  const held = (v) => teleCells(c, x.ch).some(q => q.vals.some(z => +z.v === +v));
  for (const [o, v] of was.vals){
    const i = r.vals.findIndex(z => +z.v === +v); if (i < 0) continue; const now = x.vals.includes(o) ? String(o.v).trim() : null;
    if (now !== null && +now === +v) continue; if (held(v)) continue;
    if (now !== null && isNum(now) && !r.vals.some(z => +z.v === +now)) r.vals[i].v = now; else r.vals.splice(i, 1);
  }
  for (const v of x.vals) if (isNum(v.v) && !r.vals.some(z => +z.v === +v.v)) r.vals.push(teleVal(c, x.ch, v.v, v.txt + ' ' + v.ann));
}
/* signatures: an item whose signature has not changed is written back exactly as it was read */
const optStr = (o) => o.v === undefined ? o.k : o.k + '=' + o.v;
function btnFields(b){
  if (b.kind === 'none') return ['NONE'];
  const f = [b.ann || '', b.txt || '-', b.outs && b.outs.length ? b.outs.join(' ') : '-', b.on || '-', b.off || '-'];
  for (const o of (b.opts || [])) f.push(optStr(o));
  return f;
}
function stValFields(v){
  const f = [String(v.v).trim(), v.ann || '-', v.txt || '', v.disp || 'NONE'];
  if (v.color || v.blink || (v.x && v.x.length)) f.push(v.color || '');
  if (v.blink) f.push('BLINK=' + v.blink);
  for (const x of (v.x || [])) f.push(x);
  return f;
}
const SIG = {
  kv: it => String(it.v).trim(),
  btn: b => btnFields(b).join(','),
  grp: g => (g.bad && !g.sws.length) ? 'RAW:' + g.raw : g.sws.join(' ') + ':' + (g.type || ''),
  ch: c => 'CH' + c.ch,
  val: v => stValFields(v).join(','),
  raw: u => u.raw,
  zone: z => z.f.join(','),
  tch: w => 'CH' + w.ch + '=' + telFields(w).join(','),
  tval: v => String(v.v).trim() + ',' + (v.test || '')
};
function stamp(it, kind, raw, ord){ it.raw = raw; it.ord = ord; it.cm0 = it.cm || ''; it.sk = kind; it.sig0 = SIG[kind](it); return it; }

function parse(text){
  text = String(text).replace(/^﻿/, '');
  const c = emptyCfg(); c.order = [];
  c.eol = /\r\n/.test(text) ? '\r\n' : '\n';
  const lines = text.split(/\r\n|\n|\r/);
  c.finalEol = lines.length > 1 && lines[lines.length-1] === '';
  if (c.finalEol) lines.pop();
  let pre = [], sec = null, kind = null;
  const take = () => { const p = pre; pre = []; return p; };
  const seen = {};
  lines.forEach((raw, idx) => {
    const line = idx + 1, h = raw.indexOf('#');
    const body = (h >= 0 ? raw.slice(0, h) : raw).trim(), cm = h >= 0 ? raw.slice(h).trim() : '';
    if (!body){ pre.push(raw); return; }
    const sm = /^\[([^\]]*)\]$/.exec(body);
    if (sm){
      const name = up(sm[1].trim());
      kind = name; const p = take();
      if (name === 'PAGE'){ sec = {pre:p, cm, kv:{}, groups:[], btn:{}, unknown:[], line, raw, ord:line}; c.pages.push(sec); if (!c.order.includes('PAGES')) c.order.push('PAGES'); return; }
      const key = {GENERAL:'general', FOOTER_MENU:'footer', STATUS:'status', TOPBAR:'topbar', TELEMETRY:'tele'}[name];
      if (!key){ sec = {name:sm[1].trim(), pre:p, cm, lines:[], line, raw}; c.order.push('U' + c.unknownSections.length); c.unknownSections.push(sec); kind = 'UNKNOWN'; return; }
      if (seen[name]){
        if (name === 'FOOTER_MENU' || name === 'TOPBAR' || name === 'TELEMETRY') c.dup.push({name, line});
        sec = c[key]; sec.unknown.push(stamp({raw:body, pre:p, cm, line, dupHeader:true}, 'raw', raw, line)); return;
      }
      seen[name] = true; if (!c.order.includes(name)) c.order.push(name);
      sec = name === 'GENERAL' ? {pre:p, cm, kv:{}, unknown:[]} : name === 'STATUS' ? {pre:p, cm, kv:{}, cells:{}, unknown:[]} : name === 'TOPBAR' ? {pre:p, cm, kv:{}, zones:[], unknown:[]} : name === 'TELEMETRY' ? {pre:p, cm, kv:{}, rows:[], unknown:[]} : {pre:p, cm, kv:{}, groups:[], btn:{}, unknown:[]};
      sec.line = line; sec.raw = raw; sec.ord = line; c[key] = sec; return;
    }
    if (!sec){ c.orphans.push(stamp({raw:body, pre:take(), cm, line}, 'raw', raw, line)); return; }
    if (kind === 'UNKNOWN'){ sec.lines.push({raw:body, pre:take(), cm, line, rawLine:raw}); return; }
    const eq = body.indexOf('=');
    if (eq < 0){ sec.unknown.push(stamp({raw:body, pre:take(), cm, line}, 'raw', raw, line)); return; }
    const key = up(body.slice(0, eq).trim()), val = body.slice(eq+1).trim();
    const item = {pre:take(), cm, line};
    const kvSet = (allowed) => {
      if (!allowed.includes(key)) return false;
      if (sec.kv[key]){ (sec.dupKeys = sec.dupKeys || []).push(key); sec.unknown.push(stamp({raw:body, pre:sec.kv[key].pre, cm:sec.kv[key].cm, line:sec.kv[key].line, shadowed:true}, 'raw', sec.kv[key].raw, sec.kv[key].ord)); }
      sec.kv[key] = stamp(Object.assign(item, {v:val, key}), 'kv', raw, line); return true;
    };
    if (kind === 'GENERAL'){ if (!kvSet(GKEYS.map(k=>k[0]))) sec.unknown.push(stamp(Object.assign(item, {raw:body}), 'raw', raw, line)); return; }
    if (kind === 'TOPBAR'){
      if (key === 'ZONE') sec.zones.push(stamp(Object.assign(item, {f:zoneFields(val)}), 'zone', raw, line));
      else sec.unknown.push(stamp(Object.assign(item, {raw:body}), 'raw', raw, line));
      return;
    }
    if (kind === 'TELEMETRY'){
      if (kvSet(TKEYS)) return;
      const m = /^CH(\d+)$/.exec(key), f = val.split(',').map(x => x.trim()), row = m && sec.rows.find(r => r.ch === +m[1]);
      if (m && row && f[0] !== '' && isFinite(+f[0]) && f.length <= 2) row.vals.push(stamp(Object.assign(item, {v:f[0], test:dash(f[1] || '')}), 'tval', raw, line));
      else if (m && !row && f[0] !== '' && !isFinite(+f[0]) && f.length <= 3) sec.rows.push(stamp(Object.assign(item, {ch:+m[1], src:f[0], snd:dash(f[1] || ''), delay:dash(f[2] || ''), vals:[]}), 'tch', raw, line));
      else sec.unknown.push(stamp(Object.assign(item, {raw:body}), 'raw', raw, line));
      return;
    }
    if (kind === 'STATUS'){
      if (kvSet(SKEYS)) return;
      const m = /^S(\d+)$/.exec(key);
      if (!m){ sec.unknown.push(stamp(Object.assign(item, {raw:body}), 'raw', raw, line)); return; }
      const n = +m[1], chm = /^CH(\d+)$/i.exec(val);
      if (chm){
        if (sec.cells[n] && sec.cells[n].ch !== undefined){ sec.unknown.push(stamp(Object.assign(item, {raw:body, dupCh:n}), 'raw', raw, line)); return; }
        const cell = sec.cells[n] || (sec.cells[n] = {vals:[]});
        cell.ch = +chm[1]; cell.pre = item.pre; cell.cm = item.cm; cell.line = line; stamp(cell, 'ch', raw, line); return;
      }
      const cell = sec.cells[n] || (sec.cells[n] = {vals:[], pre:[], cm:''});
      const v = Object.assign(parseStatusVal(val), item);
      if (cell.ch === undefined) v.beforeCh = true;
      cell.vals.push(stamp(v, 'val', raw, line)); return;
    }
    if (kind === 'PAGE' && kvSet(PKEYS)) return;
    if (kind === 'FOOTER_MENU' && kvSet(FKEYS)) return;
    if (key === 'GROUP'){ sec.groups.push(stamp(Object.assign(parseGroup(val), item), 'grp', raw, line)); return; }
    const bm = /^SW(\d)$/.exec(key);
    if (bm && +bm[1] >= 1 && +bm[1] <= 6){ const n = +bm[1];
      if (sec.btn[n]){ (sec.dupBtn = sec.dupBtn || []).push(n); sec.unknown.push(stamp(Object.assign(item, {raw:body, dupSw:n}), 'raw', raw, line)); return; }
      sec.btn[n] = stamp(Object.assign(parseButton(val), item), 'btn', raw, line); return; }
    sec.unknown.push(stamp(Object.assign(item, {raw:body}), 'raw', raw, line));
  });
  c.tail = pre;
  if (!c.order.includes('GENERAL')) c.order.unshift('GENERAL');
  if (!c.order.includes('PAGES')) c.order.splice(1, 0, 'PAGES');
  return c;
}

/* ---------- write ---------- */
function canonOrder(c){
  const want = ['GENERAL','PAGES','FOOTER_MENU','STATUS','TELEMETRY','TOPBAR'];
  const has = k => k === 'GENERAL' || k === 'PAGES' || (k[0] === 'U' && (c.unknownSections || [])[+k.slice(1)]) || (k === 'FOOTER_MENU' && c.footer) || (k === 'STATUS' && c.status) || (k === 'TOPBAR' && c.topbar) || (k === 'TELEMETRY' && c.tele);
  const order = (c.order || []).filter(has);
  for (const k of want) if (has(k) && !order.includes(k)){
    let at = order.length;
    for (let j = want.indexOf(k) + 1; j < want.length; j++){ const p = order.indexOf(want[j]); if (p >= 0){ at = p; break; } }
    order.splice(at, 0, k);
  }
  return order;
}
/* column where each field starts on a reference line written by hand (to align rewritten lines) */
function fieldCols(raw){
  const h = raw.indexOf('#'); const body = h >= 0 ? raw.slice(0, h) : raw;
  const eq = body.indexOf('='); if (eq < 0) return null;
  const cols = []; let i = eq + 1;
  while (i <= body.length){ while (i < body.length && body[i] === ' ') i++; cols.push(i); const j = body.indexOf(',', i); if (j < 0) break; i = j + 1; }
  return cols;
}
function serialize(c, map){
  const L = [], M = [];
  const push = (s, w) => { L.push(s); M.push(w || null); };
  const pushPre = (pre, w) => { for (const p of (pre || [])) push(p, w); };
  const withCm = (base, cm, raw) => {
    if (!cm) return base;
    const col = raw ? raw.indexOf('#') : -1;
    return col > base.length ? base.padEnd(col) + cm : base + '  ' + cm;
  };
  const changed = it => !(it.raw !== undefined && it.sig0 === SIG[it.sk](it) && (it.cm || '') === (it.cm0 || ''));
  const emit = (it, fmt, w) => { pushPre(it.pre, w); push(changed(it) ? withCm(fmt(), it.cm, it.raw) : it.raw, w); };
  const header = (sec, name, w) => { const pre = sec.pre || []; if (L.length && !pre.length && !sec.raw) push('', w); pushPre(pre, w); push(sec.raw || withCm('[' + name + ']', sec.cm), w); };
  /* '=' column used by the hand-written key lines of a section */
  const eqCol = (items) => { const cnt = {}; for (const it of items) if (it.raw){ const e = it.raw.indexOf('='); if (e > 0) cnt[e] = (cnt[e] || 0) + 1; } let best = -1, n = 0; for (const k in cnt) if (cnt[k] > n){ n = cnt[k]; best = +k; } return best; };
  const kvFmt = (it, key, col) => () => {
    if (it.raw){ const m = /^(\s*[^=]*?=\s*)/.exec(it.raw); if (m) return m[1] + String(it.v).trim(); }
    return (col > key.length ? key.padEnd(col) : key + ' ') + '= ' + String(it.v).trim();
  };
  const rowFmt = (prefix, fields, ref) => () => {
    if (ref && ref.length >= 1){
      let s = prefix.trimEnd(); s += ' ';
      if (ref[0] > s.length) s = s.padEnd(ref[0]);
      fields.forEach((f, i) => { s += f; if (i < fields.length - 1){ s += ','; const nx = ref[i + 1]; s = (nx && nx > s.length) ? s.padEnd(nx) : s + ' '; } });
      return s.trimEnd();
    }
    return prefix + fields.join(', ');
  };
  /* one section: entries sorted by their original line; new entries placed sensibly */
  const section = (sec, keys, kindName, W0) => {
    const ent = [];
    const kvItems = Object.keys(sec.kv).map(k => sec.kv[k]);
    const col = eqCol(kvItems.concat(sec.unknown || []));
    const maxOrd = (arr) => arr.reduce((m, x) => x.ord !== undefined ? Math.max(m, x.ord) : m, -1);
    let base = Math.max(sec.ord || 0, maxOrd(kvItems), maxOrd(sec.unknown || []));
    let k = 0;
    for (const key of keys){ const it = sec.kv[key]; if (!it) continue; ent.push({o:it.ord !== undefined ? it.ord : base + (++k) * 1e-3, it, fmt:kvFmt(it, key, col), w:Object.assign({key}, W0)}); }
    for (const it of (sec.unknown || [])) ent.push({o:it.ord !== undefined ? it.ord : base + (++k) * 1e-3, it, fmt:() => it.raw, w:W0});
    if (sec.groups){
      const btnOrds = Object.values(sec.btn).filter(b => b.ord !== undefined).map(b => b.ord);
      const gBase = sec.groups.some(g => g.ord !== undefined) ? maxOrd(sec.groups) : (btnOrds.length ? Math.min(...btnOrds) - 0.5 : base + 0.5);
      let gk = 0;
      sec.groups.forEach((g, gi) => ent.push({o:g.ord !== undefined ? g.ord : gBase + (++gk) * 1e-4, it:g,
        fmt:() => (g.bad && !g.sws.length) ? 'GROUP = ' + g.raw : (g.raw && /^\s*GROUP\s*=\s*/i.test(g.raw) ? /^\s*GROUP\s*=\s*/i.exec(g.raw)[0] : 'GROUP = ') + (g.sws.map(n => 'SW' + n).join(' ') + (g.type ? ' : ' + g.type : '')),
        w:Object.assign({group:gi, sw:g.sws[0]}, W0)}));
      const refB = Object.values(sec.btn).find(b => b.raw && b.kind === 'def' && b.sig0 === SIG.btn(b));
      const ref = refB ? fieldCols(refB.raw) : null;
      const fallbackLast = Math.max(base, maxOrd(sec.groups)) + 0.6;
      for (let n = 1; n <= 6; n++){
        const b = sec.btn[n]; if (!b) continue;
        let o = b.ord;
        if (o === undefined){
          let prev = null, next = null;
          for (let j = n - 1; j >= 1 && !prev; j--) if (sec.btn[j] && sec.btn[j].ord !== undefined) prev = sec.btn[j].ord;
          for (let j = n + 1; j <= 6 && !next && prev === null; j++) if (sec.btn[j] && sec.btn[j].ord !== undefined) next = sec.btn[j].ord;
          o = prev !== null ? prev + n * 1e-5 : next !== null ? next - 0.5 + n * 1e-5 : fallbackLast + n * 1e-5;
        }
        const fields = btnFields(b);
        const autoW = () => {           /* aligned against the other button lines of this section */
          const rows = Object.keys(sec.btn).map(x => btnFields(sec.btn[x]));
          const nmax = Math.max(...rows.map(r => r.length));
          const w = []; for (let i = 0; i < nmax - 1; i++) w[i] = Math.max(0, ...rows.filter(r => r.length > i + 1).map(r => r[i].length + 1));
          let s = 'SW' + n + ' = '; fields.forEach((f, i) => { s += (i < fields.length - 1) ? (f + ',').padEnd(w[i] + 1) : f; }); return s.trimEnd();
        };
        ent.push({o, it:b, fmt: ref && fields.length > 1 ? rowFmt('SW' + n + ' =', fields, ref) : autoW, w:Object.assign({sw:n}, W0)});
      }
    }
    if (sec.cells){
      const all = []; for (const kk of Object.keys(sec.cells)){ const cell = sec.cells[kk]; if (cell.ord !== undefined) all.push(cell); for (const v of cell.vals) if (v.ord !== undefined) all.push(v); }
      const refV = all.find(v => v.sk === 'val' && v.sig0 === SIG.val(v));
      const ref = refV ? fieldCols(refV.raw) : null;
      let sBase = Math.max(base, maxOrd(all)), sk = 0;
      for (const n of Object.keys(sec.cells).map(Number).sort((a, b) => a - b)){
        const cell = sec.cells[n], wc = {view:'status', cell:n};
        let last;
        if (cell.ch !== undefined){ if (cell.ord === undefined){ cell.ord = undefined; } const o = cell.ord !== undefined ? cell.ord : sBase + (++sk) * 1e-3; last = o;
          ent.push({o, it:cell, fmt:() => (cell.raw ? /^\s*S\d+\s*=\s*/i.exec(cell.raw)[0] : 'S' + n + ' = ') + 'CH' + cell.ch, w:wc, isCh:true}); }
        for (const v of cell.vals){
          const o = v.ord !== undefined ? v.ord : (last !== undefined ? last + (++sk) * 1e-5 : sBase + (++sk) * 1e-3);
          if (v.ord !== undefined) last = v.ord; else last = o;
          const f = stValFields(v);
          ent.push({o, it:v, fmt: ref ? rowFmt('S' + n + ' =', f, ref) : () => 'S' + n + ' = ' + f.join(', '), w:wc});
        }
      }
    }
    ent.sort((a, b) => a.o - b.o);
    for (const e of ent){
      if (e.it.raw === undefined && e.it.sk === undefined){ e.it.sk = e.isCh ? 'ch' : (e.it.sws ? 'grp' : e.it.kind ? 'btn' : e.it.vals ? 'ch' : 'v' in e.it && e.it.disp !== undefined ? 'val' : 'kv'); }
      if (!e.it.sk) e.it.sk = 'kv';
      emit(e.it, e.fmt, e.w);
    }
  };
  for (const o of c.orphans || []) emit(o, () => o.raw, {view:'text'});
  for (const k of canonOrder(c)){
    if (k === 'GENERAL'){ header(c.general, 'GENERAL', {view:'general'}); section(c.general, GKEYS.map(x => x[0]), 'GENERAL', {view:'general'}); }
    else if (k === 'PAGES'){ c.pages.forEach((p, i) => { const w = {view:'page', page:i}; header(p, 'PAGE', w); section(p, PKEYS, 'PAGE', w); }); }
    else if (k[0] === 'U'){ const u = c.unknownSections[+k.slice(1)]; u.done = true; if (!(u.pre||[]).length && !u.raw) push(''); pushPre(u.pre); push(u.raw || ('[' + u.name + ']'), {view:'text'}); for (const l of u.lines){ pushPre(l.pre); push(l.rawLine || l.raw, {view:'text'}); } }
    else if (k === 'FOOTER_MENU'){ header(c.footer, 'FOOTER_MENU', {view:'footer'}); section(c.footer, FKEYS, 'FOOTER_MENU', {view:'footer'}); }
    else if (k === 'STATUS'){ header(c.status, 'STATUS', {view:'status'}); section(c.status, SKEYS, 'STATUS', {view:'status'}); }
    else if (k === 'TELEMETRY'){
      const te = c.tele, w0 = {view:'status', tele:true}; header(te, 'TELEMETRY', w0);
      const ent = []; let last = te.ord || 0, k2 = 0; const at = (it) => { const o = it.ord !== undefined ? Math.max(it.ord, last + 1e-7) : last + (++k2) * 1e-5; last = o; return o; };
      for (const kk of TKEYS) if (te.kv[kk]) ent.push({o:at(te.kv[kk]), it:te.kv[kk], sk:'kv', fmt:() => kk + ' = ' + te.kv[kk].v, w:w0});
      for (const r of te.rows){ const w = {view:'status', tele:r.ch}; ent.push({o:at(r), it:r, sk:'tch', fmt:() => 'CH' + r.ch + ' = ' + telFields(r).join(', '), w});
        for (const v of r.vals) ent.push({o:at(v), it:v, sk:'tval', fmt:() => 'CH' + r.ch + ' = ' + String(v.v).trim() + ', ' + (v.test || '-'), w}); }
      for (const u of te.unknown || []) ent.push({o:u.ord !== undefined ? u.ord : last + 0.5, it:u, sk:'raw', fmt:() => u.raw, w:w0});
      ent.sort((a, b) => a.o - b.o);
      for (const e of ent){ if (!e.it.sk) e.it.sk = e.sk; emit(e.it, e.fmt, e.w); }
    }
    else if (k === 'TOPBAR'){
      const tbs = c.topbar, w0 = {view:'topbar'};
      header(tbs, 'TOPBAR', w0);
      /* zones in their order (the order is the place in the bar); unknown lines after their original line */
      const ent = []; let last = tbs.ord || 0, k2 = 0;
      tbs.zones.forEach((z, i) => { const o = z.ord !== undefined ? Math.max(z.ord, last + 1e-6) : last + (++k2) * 1e-4; last = o;
        ent.push({o, it:z, fmt:() => (z.raw && /^\s*ZONE\s*=\s*/i.test(z.raw) ? /^\s*ZONE\s*=\s*/i.exec(z.raw)[0] : 'ZONE = ') + z.f.join(', '), w:{view:'topbar', zone:i}}); });
      for (const u of tbs.unknown || []) ent.push({o:u.ord !== undefined ? u.ord : last + 0.5, it:u, fmt:() => u.raw, w:w0});
      ent.sort((a, b) => a.o - b.o);
      for (const e of ent){ if (!e.it.sk) e.it.sk = e.it.f ? 'zone' : 'raw'; emit(e.it, e.fmt, e.w); }
    }
  }
  for (const u of c.unknownSections || []){ if (u.done){ delete u.done; continue; } if (!(u.pre||[]).length && !u.raw) push(''); pushPre(u.pre); push(u.raw || ('[' + u.name + ']'), {view:'text'}); for (const l of u.lines){ pushPre(l.pre); push(l.rawLine || l.raw, {view:'text'}); } }
  pushPre(c.tail);
  if (map) map.lines = M;
  const eol = c.eol || '\r\n';
  return L.join(eol) + (c.finalEol === false ? '' : eol);
}

/* semantic fingerprint (comments and layout ignored) to prove a save is faithful */
function semantic(c){
  const btn = b => b.kind !== 'def' ? b.kind : [b.ann, b.txt, (b.outs||[]).join(' '), b.on, b.off, (b.opts||[]).map(optStr).join(',')].join('|');
  const sec = s => s && {kv:Object.fromEntries(Object.entries(s.kv||{}).map(([k,v]) => [k, String(v.v).trim()])),
    g:(s.groups||[]).map(g => g.sws.join(' ') + ':' + (g.type || 'RADIO')).sort(), b:Object.fromEntries(Object.entries(s.btn||{}).map(([k,v]) => [k, btn(v)])), u:(s.unknown||[]).filter(u=>!u.dupHeader && !u.shadowed).map(u => u.raw)};
  return JSON.stringify({g:sec(c.general), p:c.pages.map(sec), f:sec(c.footer),
    s:c.status && {kv:sec(c.status).kv, u:sec(c.status).u, c:Object.fromEntries(Object.entries(c.status.cells).map(([k,v]) => [k, [v.ch, v.vals.map(x => stValFields(x).join(','))]]))},
    us:(c.unknownSections||[]).map(u => [u.name, u.lines.map(l => l.raw)]), o:(c.orphans||[]).map(o=>o.raw),
    te:c.tele && {kv:sec(c.tele).kv, r:c.tele.rows.map(r => [SIG.tch(r), r.vals.map(SIG.tval)]), u:sec(c.tele).u},
    tb:c.topbar && {z:c.topbar.zones.map(z => z.f.join(',')), u:(c.topbar.unknown||[]).filter(u=>!u.dupHeader).map(u => u.raw)}});
}

/* ---------- resolved values ---------- */
function gval(c, key){ const it = c.general.kv[key]; const sp = GSPEC[key]; return it && String(it.v).trim() !== '' ? String(it.v).trim() : (sp ? sp.def : ''); }
function lang(c){ const l = up(gval(c, 'LANGUAGE')); return LANGS.includes(l) ? l : 'EN'; }
function soundDir(c){ const d = c.general.kv.SOUND_DIR && c.general.kv.SOUND_DIR.v.trim(); return d ? (d.endsWith('/') ? d : d + '/') : '/SOUNDS/' + (LANG_DIR[lang(c)] || 'en') + '/'; }
function emptyText(c){ const it = c.general.kv.EMPTY_TEXT; if (it) return String(it.v).trim(); return (LANG_TEXT[lang(c)] || LANG_TEXT.EN).empty; }
function lockText(c){ const it = c.general.kv.LOCK_TEXT; if (it && it.v.trim()) return it.v.trim(); return (LANG_TEXT[lang(c)] || LANG_TEXT.EN).lock; }
function buttonsMap(c){
  const t = gval(c, 'BUTTONS').trim().split(/\s+/);
  if (t.length !== 6 || t.some(x => !/^(SW[1-6]|-)$/i.test(x))) return ['SW1','SW2','SW3','SW4','SW5','SW6'];
  return t.map(up);
}
function nButtons(c){ return buttonsMap(c).filter(x => x !== '-').length; }
function intIn(v, lo, hi, d){ return isInt(v) && +v >= lo && +v <= hi ? +v : d; }
function cols(sec, d){ return intIn(sec && sec.kv.MAX_COLUMNS ? sec.kv.MAX_COLUMNS.v : '', 1, 6, d || 3); }
function splitList(v){ return String(v || '').split(',').map(s => s.trim()).filter(Boolean); }

/* membership: slot -> group index for a section (groups of len>=1 that parsed) */
function groupOf(sec, n){ for (let i = 0; i < sec.groups.length; i++) if (sec.groups[i].sws.includes(n)) return i; return -1; }
function btnRole(sec, n, isFooter){
  const gi = groupOf(sec, n); const g = gi >= 0 ? sec.groups[gi] : null;
  if (isFooter) return (g && g.type === 'MOMENTARY') ? 'MOMENTARY' : 'SINGLE';
  if (!g || g.sws.length < 2) return 'SINGLE';
  return g.type === 'EXCLUSIVE' ? 'EXCLUSIVE' : 'RADIO';
}
/* effective button of a section */
function effBtn(c, sec, n, isFooter){
  const b = sec.btn[n];
  if (b && b.kind === 'def') return {b, from:'own', sec};
  return null;
}

/* ---------- validation ---------- */
function validate(c, env){
  env = env || {};
  const out = [];
  const E = (where, code, v) => out.push({sev:'error', where, code, v, msg:msg(code, v)});
  const W = (where, code, v) => out.push({sev:'warn', where, code, v, msg:msg(code, v)});
  const gvMax = env.gvMax || 15;
  const G = {view:'general'};
  for (const o of c.orphans || []) E(G, 'orphan', {raw:o.raw});
  for (const u of c.unknownSections || []) E({view:'text'}, 'unknownSection', {name:u.name});
  for (const d of c.dup || []) E({view:'text'}, 'dupSection', {name:d.name});
  const unknownLines = (sec, where) => { for (const u of sec.unknown || []){ if (u.dupHeader || u.shadowed || u.dupSw) continue; if (u.dupCh){ E({view:'status', cell:u.dupCh}, 'stChTwice', {n:u.dupCh}); continue; } const body = u.raw.split('#')[0].trim(); if (body.includes('=')) E(where, 'unknownKey', {key:up(body.split('=')[0].trim())}); else E(where, 'unknownLine', {raw:body}); } for (const k of sec.dupKeys || []) W(where, 'dupKey', {key:k}); };
  unknownLines(c.general, G);

  /* general */
  const kvv = k => c.general.kv[k] ? String(c.general.kv[k].v).trim() : null;
  /* several pages and nothing to turn them: no trim is taken by default (it may trim a stick) */
  if (c.pages.length > 1 && !kvv('PAGE_PREV') && !kvv('PAGE_NEXT') && up(kvv('TOUCH') || '') !== 'ON'){
    const ftrNav = c.footer && Object.values(c.footer.btn || {}).some(b => b.kind === 'def' && (b.outs || []).some(o => o === 'PAGE_PREV' || o === 'PAGE_NEXT'));
    if (!ftrNav) W({view:'general', key:'PAGE_PREV'}, 'noNav', {});
  }
  for (const [k, t, o] of GKEYS){
    const v = kvv(k); if (v === null) continue;
    const w = {view:'general', key:k};
    if (t === 'enum' && !o.vals.includes(up(v))) E(w, 'badEnum', {key:k, v, allowed:o.vals.join(' ')});
    if (t === 'num' && (!isNum(v) || +v < o.min || +v > o.max)) E(w, 'badNum', {key:k, min:o.min, max:o.max});
    if (t === 'color' && !isColor(v)) E(w, 'colorBad', {v});
    if (t === 'text' && v.length > o.max) E(w, 'textLen', {key:k, max:o.max});
    if (t === 'gv' && v !== '' && !(isInt(v) && +v >= 1 && +v <= gvMax)) E(w, 'badInt', {key:k, min:1, max:gvMax});
    if (t === 'ls' && v !== '' && !/^L(0?[1-9]|[1-5]\d|6[0-4])$/i.test(v)) E(w, 'lsBad', {key:k});
    if (t === 'sw' && v !== '' && !SW_RE.test(v)) W(w, 'swSyntax', {key:k, sw:v});
    if (t === 'armed' && !(/^CH(\d+)\s*[<>]\s*(-?\d+)$/i.test(v) && +/^CH(\d+)/i.exec(v)[1] >= 1 && +/^CH(\d+)/i.exec(v)[1] <= 32 && Math.abs(+/(-?\d+)$/.exec(v)[1]) <= 100)) E(w, 'armedBad', {});
    if (k === 'LOCK_TEXT' && v === '') E(w, 'lockTextEmpty', {});
    if (t === 'dir' && /\s/.test(v)) W(w, 'soundBad', {v});
  }
  const lists = {};
  for (const k of ['PAGE_PREV', 'PAGE_NEXT']){
    const v = kvv(k); if (v === null) continue;
    const items = String(v).split(/[,\s]+/).filter(Boolean); lists[k] = items.map(up);
    const w = {view:'general', key:k};
    if (items.length < 1 || items.length > 6) E(w, 'listCount', {key:k});
    const seen = {};
    for (const s of items){ if (seen[up(s)]) E(w, 'listDup', {key:k, sw:s}); seen[up(s)] = 1; if (up(s) !== 'AUTO' && !SW_RE.test(s)) W(w, 'swSyntax', {key:k, sw:s}); }
  }
  if (kvv('PAGE_COUNTER_GV') === null || kvv('PAGE_COUNTER_GV') === ''){ const P = (lists.PAGE_PREV || ['AUTO']).map(x => x === 'AUTO' ? 'T1-' : x), N = (lists.PAGE_NEXT || ['AUTO']).map(x => x === 'AUTO' ? 'T1+' : x); for (const s of P) if (N.includes(s)) E({view:'general', key:'PAGE_NEXT'}, 'listBoth', {sw:s}); for (const [L0, k] of [[P, 'PAGE_PREV'], [N, 'PAGE_NEXT']]) if (new Set(L0).size !== L0.length && c.pages.length > 1) E({view:'general', key:k}, 'listDup', {key:k, sw:'AUTO / T1'}); }
  const bv = kvv('BUTTONS');
  if (bv !== null){
    const t = bv.split(/\s+/).filter(Boolean), w = {view:'general', key:'BUTTONS'};
    if (t.length !== 6) E(w, 'buttons6', {});
    const seen = {}; let dashSeen = false;
    for (const x of t){ const u = up(x);
      if (!/^(SW[1-6]|-|NONE)$/.test(u)) E(w, 'buttonsBad', {v:x});
      if (u === '-' || u === 'NONE') dashSeen = true; else { if (dashSeen) E(w, 'buttonsDash', {}); if (seen[u]) E(w, 'buttonsDup', {v:x}); seen[u] = 1; }
    }
  }
  if (bv !== null && /^(-|NONE)$/i.test(bv.trim().split(/\s+/)[0] || '')) E({view:'general', key:'BUTTONS'}, 'buttonsFirst', {});
  const lt = kvv('LOCK_TEXT');
  if (lt && /[^\x20-\x7E]/.test(lt)) W({view:'general', key:'LOCK_TEXT'}, 'lockAccent', {});
  if (kvv('LOCK_TOUCH') && !kvv('LOCK_ARMED')) E({view:'general', key:'LOCK_TOUCH'}, 'lockTouchNeeds', {});
  const et = kvv('EMPTY_TEXT'); if (et && /[^\x20-\x7E]/.test(et)) W({view:'general', key:'EMPTY_TEXT'}, 'nonAscii', {v:et});

  /* pages */
  const nb = nButtons(c), bmap = buttonsMap(c);
  const minCols = Math.ceil(nb / 2);
  if (!c.pages.length) E({view:'page', page:0}, 'noPage', {});
  if (c.pages.length > LIM.pages) E({view:'page', page:LIM.pages}, 'tooManyPages', {n:c.pages.length});
  const sdir = soundDir(c);
  const soundCheck = (where, name) => { if (!name) return; if (!soundNameOk(name)) { E(where, 'soundBad', {v:name}); return; } const p = sdir + name + '.wav'; if (p.length > LIM.soundPath) E(where, 'soundPath', {path:p, n:p.length}); };
  const owners = {L:{}, GV:{}, GVoff:{}};
  const lockBtns = [];
  const lockTouch = (kvv('LOCK_TOUCH') || '').replace(/^L0?/i, '');
  const counterGv = kvv('PAGE_COUNTER_GV');
  const label = (where) => where.view === 'footer' ? 'Footer › SW' + where.sw : 'Page ' + (where.page + 1) + ' › SW' + where.sw;

  const checkSection = (sec, kind, pi) => {
    const isF = kind === 'footer';
    const W0 = kind === 'page' ? {view:'page', page:pi} : {view:kind};
    unknownLines(sec, W0);
    for (const n of sec.dupBtn || []) E(Object.assign({sw:n}, W0), 'dupKey', {key:'SW' + n});
    if (kind === 'page'){
      const nm = sec.kv.NAME ? sec.kv.NAME.v.trim() : '';
      if (nm.length > LIM.name) E(Object.assign({key:'NAME'}, W0), 'nameLen', {});
      const tt = sec.kv.TITLE ? up(sec.kv.TITLE.v.trim()) : null;
      if (tt !== null && !['YES','NO'].includes(tt)) E(Object.assign({key:'TITLE'}, W0), 'badEnum', {key:'TITLE', v:tt, allowed:'YES NO'});
      if (tt === 'YES' && !nm) E(Object.assign({key:'TITLE'}, W0), 'titleNoName', {});
      const gi = sec.kv.GROUP_INDICATOR ? up(sec.kv.GROUP_INDICATOR.v.trim()) : null;
      if (gi !== null && !['ON','OFF','MAIN'].includes(gi)) E(Object.assign({key:'GROUP_INDICATOR'}, W0), 'badEnum', {key:'GROUP_INDICATOR', v:gi, allowed:'ON OFF MAIN'});
      if (sec.kv.SOUND) soundCheck(Object.assign({key:'SOUND'}, W0), sec.kv.SOUND.v.trim());
    }
    if (kind === 'footer'){
      const mt = sec.kv.MOMENTARY_TIME ? sec.kv.MOMENTARY_TIME.v.trim() : null;
      if (mt !== null && (!isNum(mt) || +mt < 0.1 || +mt > 5)) E({view:'footer', key:'MOMENTARY_TIME'}, 'badNum', {key:'MOMENTARY_TIME', min:0.1, max:5});
      const sw = sec.kv.SWITCH ? splitList(sec.kv.SWITCH.v) : ['SF_'];
      const w = {view:'footer', key:'SWITCH'};
      if (sw.length < 1 || sw.length > 6) E(w, 'listCount', {key:'SWITCH'});
      const seen = {}, pl = [...(lists.PAGE_PREV || ['AUTO']), ...(lists.PAGE_NEXT || ['AUTO'])];
      for (const s of sw){ const u = up(s);
        if (seen[u]) E(w, 'listDup', {key:'SWITCH', sw:s}); seen[u] = 1;
        if (/^!?SW[1-6]/.test(u)) E(w, 'fSwitchBtn', {sw:s});
        else if (pl.includes(u)) E(w, 'fSwitchPage', {sw:s});
        else if (!SW_RE.test(s) || u === 'AUTO') W(w, 'swSyntax', {key:'SWITCH', sw:s});
      }
    }
    if (sec.kv.MAX_COLUMNS){
      const v = sec.kv.MAX_COLUMNS.v.trim();
      if (!isInt(v) || +v < 1 || +v > 6) E(Object.assign({key:'MAX_COLUMNS'}, W0), 'badInt', {key:'MAX_COLUMNS', min:1, max:6});
    }
    {
      const cl = Math.min(cols(sec, 3), nb), rows = Math.ceil(nb / cl);
      if (rows > 2) E(Object.assign({key:'MAX_COLUMNS'}, W0), 'colsRows', {cols:cl, rows, min:minCols});
    }
    /* groups */
    const inGroup = {};
    sec.groups.forEach((g, gi) => {
      const w = Object.assign({sw:g.sws[0] || null, group:gi}, W0);
      if (g.bad){ E(w, 'grpBad', {v:g.raw}); return; }
      if (isF){ if (g.sws.length > 1) E(w, 'grpMultiF', {}); if (!['RADIO','MOMENTARY',''].includes(g.type)) E(w, 'grpTypeF', {v:g.type}); }
      else if (!['RADIO','EXCLUSIVE',''].includes(g.type)) E(w, 'grpType', {v:g.type});
      const s = g.sws;
      for (let i = 1; i < s.length; i++) if (s[i] !== s[i-1] + 1){ E(w, 'grpConsec', {v:g.sws.map(n => 'SW' + n).join(' ')}); break; }
      for (const n of g.sws){
        if (inGroup[n] !== undefined && inGroup[n] !== gi) E(Object.assign({}, w, {sw:n}), 'grpTwice', {n}); inGroup[n] = gi;
        const b = sec.btn[n]; if (!b || b.kind !== 'def') E(Object.assign({}, w, {sw:n}), 'grpUndef', {n});
      }
    });
    /* buttons */
    const defaults = {};
    for (let n = 1; n <= 6; n++){
      const b = sec.btn[n]; if (!b) continue;
      const w = Object.assign({sw:n}, W0);
      if (n > nb){ if (b.kind !== 'none') E(w, 'btnAbsent', {n}); continue; }
      if (b.kind !== 'def') continue;
      const role = btnRole(sec, n, isF);
      if (b.nf > LIM.fields) E(w, 'tooManyFields', {});
      if (!b.ann) E(w, 'annMissing', {}); else if (up(b.ann) === 'GLOBAL') E(w, 'globalName', {}); else if (!(b.opts || []).some(o => o.k === 'MUTE' && o.v === undefined)) soundCheck(w, b.ann); else if (!soundNameOk(b.ann)) E(w, 'soundBad', {v:b.ann});
      if (b.txt && (b.txt.includes('=') || /^L\d+$/i.test(b.txt))) E(w, 'txtIsOut', {v:b.txt});
      const tcheck = (t) => {
        if (!t) return;
        if (hasPictoSign(t)){ const p = picto(t); if (!p) E(w, 'pictoAlone', {}); else if (!p.ok) E(w, 'pictoUnknown', {v:p.name}); return; }
        if (t.length > LIM.text) E(w, 'txtLen', {v:t});
        else if (/[^\x20-\x7E]/.test(t)) W(w, 'nonAscii', {v:t});
      };
      tcheck(b.txt);
      if (!b.txt && b.ann && b.ann.length > LIM.text) E(w, 'txtLen', {v:b.ann});
      if (b.on && !isColor(b.on)) E(w, 'colorBad', {v:b.on});
      if (b.off && !isColor(b.off)) E(w, 'colorBad', {v:b.off});
      /* outputs */
      if (b.outs.length > LIM.outs) E(w, 'outTooMany', {});
      const seenO = {};
      /* linked buttons: buttons outside any group with exactly the same outputs share one state */
      const lone = role === 'SINGLE' || role === 'MOMENTARY';
      const lsig = b.outs.filter(o => /^(L\d{1,2}|GV\d{1,2}=)/.test(o)).map(o => o.replace(/^L0*(\d+)$/, 'L$1').replace(/^GV0*(\d+)=/, 'GV$1=')).sort().join(';');
      const share = (own) => own.lone && lone && own.sig === lsig && own.mom === (role === 'MOMENTARY');
      const refuse = (own, k, gv) => { if (own.lone && lone && own.sig === lsig) E(w, 'linkMom', {}); else if (own.lone && lone) E(w, 'linkRule', {v:(gv ? 'GV' : 'L') + k, other:own.who || own.id}); else E(w, gv ? 'gvShared' : 'lsUsed', {n:k, other:own.who || own.id}); };
      for (const o of b.outs){
        if (seenO[o]) E(w, 'outDup', {v:o}); seenO[o] = 1;
        let m;
        if ((m = /^L(\d{1,2})$/.exec(o)) && +m[1] >= 1 && +m[1] <= 64){
          const k = +m[1];
          if (lockTouch && +lockTouch === k) E(w, 'lockTouchUsed', {n:k});
          const own = owners.L[k];
          if (own && own.id !== label(w)){ if (!share(own)) refuse(own, k, false); }
          else owners.L[k] = {id:label(w), lone, sig:lsig, mom:role === 'MOMENTARY'};
        } else if ((m = /^GV(\d{1,2})=(-?\d+)(?:\/(-?\d+))?$/.exec(o))){
          const k = +m[1], two = m[3] !== undefined;
          if (k < 1 || k > gvMax) E(w, 'gvMax', {n:k, max:gvMax});
          if (Math.abs(+m[2]) > LIM.gvVal || (two && Math.abs(+m[3]) > LIM.gvVal)) E(w, 'gvRange', {v:o});
          if (role !== 'RADIO' && !two) E(w, 'gvTwo', {v:o});
          if (counterGv && +counterGv === k) E(w, 'counterUsed', {n:k});
          const gidx = groupOf(sec, n);
          const owner = (role === 'RADIO' || role === 'EXCLUSIVE') && gidx >= 0 ? label(w).replace(/SW\d$/, 'G' + gidx) : label(w);
          const ownG = owners.GV[k];
          if (ownG && ownG.id !== owner){ if (!share(ownG)) refuse(ownG, k, true); }
          else owners.GV[k] = {id:owner, who:label(w), lone, sig:lsig, mom:role === 'MOMENTARY'};
          if (two){ if (owners.GVoff[k] !== undefined && owners.GVoff[k] !== +m[3]) E(w, 'gvSameOff', {n:k}); else owners.GVoff[k] = +m[3]; }
        } else if (o === 'PAGE_PREV' || o === 'PAGE_NEXT'){
          if (!(isF && role === 'MOMENTARY')) E(w, 'pageOut', {v:o});
        } else E(w, 'outBad', {v:o});
      }
      /* options */
      let hasLock = false;
      for (const o of b.opts){
        if (o.k === 'DEFAULT' && o.v === undefined){ if (role === 'MOMENTARY') E(w, 'momDefault', {}); const gi = groupOf(sec, n); if (gi >= 0 && role !== 'SINGLE'){ if (defaults[gi]) W(w, 'multiDefault', {}); defaults[gi] = 1; } }
        else if (o.k === 'MUTE' && o.v === undefined){}
        else if (o.k === 'LOCK' && o.v === undefined){ hasLock = true; }
        else if (o.k === 'SOUND_OFF' && o.v !== undefined) soundCheck(w, o.v);
        else if (o.k === 'POPUP' && o.v !== undefined){ if ([...o.v].length > 60) E(w, 'popupLong', {max:60}); }
        else if (o.k === 'TEXT_OFF' && o.v !== undefined){ if (role !== 'SINGLE' && role !== 'MOMENTARY') E(w, 'textOffSingle', {}); tcheck(o.v); }
        else if (o.k === 'BLINK' && o.v !== undefined){
          if (role === 'MOMENTARY') E(w, 'momBlink', {});
          const m = /^(ACTIVE|INACTIVE|NO)(?:\s+(\d+(?:\.\d+)?)(?:\/(\d+(?:\.\d+)?))?)?$/.exec(o.v);
          if (!m || [m[2], m[3]].some(x => x !== undefined && (+x < 0.1 || +x > 10))) E(w, 'blinkBad', {v:o.v});
          else if (m[1] === 'INACTIVE' && !b.off) E(w, 'blinkInactiveOff', {});
        } else E(w, 'optBad', {v:optStr(o)});
      }
      if (hasLock){
        lockBtns.push(w);
        if (role !== 'SINGLE') E(w, 'lockNotSingle', {});
        if (b.outs.length) E(w, 'lockOut', {});
        if (b.opts.some(o => o.k === 'DEFAULT')) E(w, 'lockDefault', {});
      }
    }
    /* identical outputs inside a group */
    if (!isF) sec.groups.forEach((g, gi) => {
      if (g.sws.length < 2) return;
      const seen = {};
      for (const n of g.sws){ const b = sec.btn[n]; if (!b || b.kind !== 'def' || !b.outs.length) continue;
        const key = b.outs.map(o => o.replace(/\/-?\d+$/, '')).join(' ');
        if (seen[key]) E(Object.assign({sw:n, group:gi}, W0), 'sameOuts', {a:'SW' + seen[key], b:'SW' + n}); else seen[key] = n; }
    });
  };
  c.pages.forEach((p, i) => checkSection(p, 'page', i));
  if (c.footer) checkSection(c.footer, 'footer', -1);
  const armed = kvv('LOCK_ARMED');
  if (lockBtns.length > 1) for (const w of lockBtns.slice(1)) E(w, 'lockTwo', {});
  if (lockBtns.length && !armed) E(lockBtns[0], 'lockNeedsArmed', {});
  if (armed && !lockBtns.length && !kvv('SIXPOS')) E({view:'general', key:'LOCK_ARMED'}, 'armedNeedsLock', {});
  /* 6-position selector: the 6 positions are the buttons, one RADIO group per page, no Footer menu, no lock */
  const six = kvv('SIXPOS');
  if (six !== null && six !== '' && up(six) !== 'OFF' && up(six) !== 'NONE'){
    const w6 = {view:'general', key:'SIXPOS'};
    if (/\s/.test(six)) E(w6, 'sixSyntax', {});
    if (c.footer) E({view:'footer'}, 'sixFooter', {});
    if (kvv('BUTTONS') !== null) E({view:'general', key:'BUTTONS'}, 'sixButtons', {});
    if (armed) E({view:'general', key:'LOCK_ARMED'}, 'sixLock', {});
    c.pages.forEach((p, i) => {
      const multi = p.groups.filter(g => !g.bad && g.sws.length > 1);
      if (multi.length > 1) E({view:'page', page:i, group:p.groups.indexOf(multi[1])}, 'sixOneGroup', {});
      const g0 = multi[0];
      for (let n = 1; n <= 6; n++){ const b = p.btn[n]; if (!b || b.kind !== 'def') continue;
        if (!g0 || !g0.sws.includes(n) || up(g0.type || 'RADIO') !== 'RADIO'){ E({view:'page', page:i, sw:n}, 'sixRadio', {}); break; } }
    });
  } else if (kvv('SIXPOS_APPLY')) E({view:'general', key:'SIXPOS_APPLY'}, 'sixApplyNeeds', {});

  /* status */
  const s = c.status;
  if (s){
    unknownLines(s, {view:'status'});
    const cellsV = s.kv.CELLS ? s.kv.CELLS.v.trim() : '6', colsV = s.kv.MAX_COLUMNS ? s.kv.MAX_COLUMNS.v.trim() : '3';
    if (!isInt(cellsV) || +cellsV < 1 || +cellsV > 12) E({view:'status', key:'CELLS'}, 'stCells', {});
    if (!isInt(colsV) || +colsV < 1 || +colsV > 12) E({view:'status', key:'MAX_COLUMNS'}, 'stCols', {});
    const cells = intIn(cellsV, 1, 12, 6);
    for (const k of Object.keys(s.cells)){
      const n = +k, cell = s.cells[k], w = {view:'status', cell:n};
      if (n < 1 || n > 12) E(w, 'stRange', {n}); else if (n > cells){ E(w, 'stBeyond', {n, cells}); }
      if (cell.ch === undefined){ E(w, 'stNoCh', {n}); }
      else if (cell.ch < 1 || cell.ch > LIM.chMax) E(w, 'stCh', {n});
      if (cell.ch !== undefined && !cell.vals.length) W(w, 'stNoVals', {n});
      if (cell.vals.length > LIM.vals) E(w, 'stVals', {n});
      const seenV = {};
      for (const v of cell.vals){
        if (v.beforeCh) E(w, 'stNoCh', {n});
        if (v.nf > 6) E(w, 'stFields', {n});
        if (!isNum(v.v) || Math.abs(+v.v) > LIM.chVal) E(w, 'stVal', {n, v:v.v});
        else { if (seenV[+v.v]) W(w, 'stValDup', {n, v:v.v}); seenV[+v.v] = 1; }
        const d = v.disp || 'NONE';
        if (!['FILL','FRAME','NONE'].includes(d)) E(w, 'stDisp', {n, v:d});
        if ((d === 'FILL' || d === 'FRAME') && !v.color) E(w, 'stColor', {n, v:d});
        if (v.color && !isColor(v.color)) E(w, 'colorBad', {v:v.color});
        if (v.blink){
          if (!/^(YES|NO|\d+(\.\d+)?\/\d+(\.\d+)?)$/.test(v.blink)) E(w, 'stBlink', {n, v:v.blink});
          else if (v.blink !== 'NO' && d === 'NONE') E(w, 'stBlinkNone', {n});
          const m = /^(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/.exec(v.blink); if (m && [m[1], m[2]].some(x => +x < 0.1 || +x > 10)) E(w, 'stBlink', {n, v:v.blink});
        }
        const t = v.txt || v.ann;
        if (t && t.length > LIM.text) E(w, 'stTxt', {n, v:t});
        if (v.x && v.x.length) E(w, 'optBad', {v:v.x.join(', ')});
      }
    }
  }

  /* telemetry */
  const te = c.tele;
  if (te){
    const w0 = {view:'status', tele:true};
    unknownLines(te, w0);
    const dl = te.kv.FAIL_DELAY ? te.kv.FAIL_DELAY.v.trim() : '3';
    const badDelay = (x) => !isNum(x) || +x < 0.5 || +x > 20;
    if (badDelay(dl)) E(Object.assign({key:'FAIL_DELAY'}, w0), 'teDelay', {});
    const snd = (w, name) => { if (!name || name === '-') return; const p = sdir + name + '.wav'; if (p.length > LIM.soundPath) E(w, 'soundPath', {path:p, n:p.length}); else if (!soundNameOk(name)) W(w, 'soundBad', {v:name}); };
    snd(Object.assign({key:'FAIL_SOUND'}, w0), te.kv.FAIL_SOUND ? te.kv.FAIL_SOUND.v.trim() : '');
    if (te.rows.length > 12) E(w0, 'teMax', {});
    te.rows.forEach((r) => {
      const n = r.ch, w = {view:'status', tele:n};
      if (n < 1 || n > LIM.chMax) E(w, 'teCh', {});
      if (!r.src || utf8len(r.src) > 6 || r.src.includes(',')) E(w, 'teSensor', {n});
      if (r.delay && badDelay(r.delay)) E(w, 'teDelay', {});
      snd(w, r.snd);
      if (r.vals.length > LIM.vals) E(w, 'teVals', {n});
      const by = {};
      for (const v of r.vals){
        if (!isNum(v.v) || Math.abs(+v.v) > LIM.chVal) E(w, 'teVal', {n, v:v.v});
        const x = telTest(v.test); if (!x) E(w, 'teTest', {n, v:v.test});
        else if (x.op && x.op !== 'NOT'){ const k = x.op + (x.n ? +x.n : '') + [...x.words].sort().join(' '); if (by[k] !== undefined && +by[k] !== +v.v) W(w, 'teSame', {n, a:by[k], b:v.v}); by[k] = v.v; }
      }
      if (!r.vals.some(v => { const x = telTest(v.test); return !x || x.op; })) W(w, 'teNone', {n});
      else if (c.status) for (const cell of Object.values(c.status.cells)) if (cell.ch === n) for (const v of cell.vals) if (isNum(v.v) && !r.vals.some(z => +z.v === +v.v)){ W(w, 'teMissing', {n, v:v.v}); break; }
    });
  }

  /* touch mode and top bar */
  const touchOn = up(kvv('TOUCH') || 'OFF') === 'ON';
  if (touchOn && env.touch === false) W({view:'general', key:'TOUCH'}, 'touchNone', {});
  else if (touchOn && env.touch === undefined) W({view:'general', key:'TOUCH'}, 'touchUnknown', {});
  const tb = c.topbar;
  if (tb){
    const T0 = {view:'topbar'};
    unknownLines(tb, T0);
    if (tb.zones.length > 8) E(T0, 'zTooMany', {});
    let units = 0;
    tb.zones.forEach((z, i) => {
      const n = i + 1, w = {view:'topbar', zone:i}, f = z.f, t = up(f[0] || '');
      if (!ZTYPES.includes(t)){ E(w, 'zType', {n, v:f[0] || ''}); return; }
      const [mn, mx] = ZFIELDS[t];
      if (f.length < mn || f.length > mx){ E(w, 'zFields', {n, t}); return; }
      if (!isInt(f[1]) || +f[1] < 1 || +f[1] > 7) E(w, 'zWidth', {n, max:env.units || 6}); else units += +f[1];
      const txtOk = v => [...String(v)].length <= ZTEXT;
      const colOk = v => v === '' || v === '-' || isColor(v);
      if (t === 'VALUE'){ if (!f[2] || /\s/.test(f[2]) || f[2].length > 20) E(w, 'zSrc', {n}); if (f[3] !== undefined && !txtOk(f[3])) E(w, 'zText', {n}); }
      if (t === 'TIMER' && f[2] !== undefined && !/^[123]$/.test(f[2])) E(w, 'zTimer', {n});
      if (t === 'TEXT'){ if (!txtOk(f[2])) E(w, 'zText', {n}); if (f[3] !== undefined && !colOk(f[3])) E(w, 'zColor', {n, v:f[3]}); }
      if (t === 'SWITCH'){
        if (!f[2] || !SW_RE.test(f[2]) || /^!?AUTO$/i.test(f[2])) W(w, 'zSw', {n, v:f[2] || ''});
        if (!txtOk(f[3]) || !txtOk(f[5])) E(w, 'zText', {n});
        for (const cv of [f[4], f[6]]) if (!colOk(cv)) E(w, 'zColor', {n, v:cv});
      }
    });
    if (touchOn && env.units && units > env.units) E(T0, 'zFull', {n:units, max:env.units});
  }

  /* size & line length (on the text that will be written) */
  const txt = serialize(c);
  const bytes = utf8len(txt);
  if (bytes > LIM.fileBytes) E({view:'text'}, 'fileSize', {n:bytes});
  txt.split(/\r?\n/).forEach((l, i) => { const n = utf8len(l); if (n > LIM.lineLen) E({view:'text', line:i+1}, 'lineLen', {line:i+1, n}); });

  /* layout (estimated, never blocking) */
  return out;
}
function utf8len(s){ let n = 0; for (const ch of s){ const c = ch.codePointAt(0); n += c < 0x80 ? 1 : c < 0x800 ? 2 : c < 0x10000 ? 3 : 4; } return n; }

/* ---------- screen layout (mirrors the documented rules; estimate to a few pixels) ---------- */
const SCREENS = {
  '480x320':{W:480, H:320, top:45, base:480},
  '480x272':{W:480, H:272, top:45, base:480},
  '800x480':{W:800, H:480, top:72, base:800},
  '320x240':{W:320, H:240, top:34, base:320}
};
const TIERS = {480:[[48,1],[32,1],[24,0],[16,1],[13,0]], 800:[[66,1],[44,1],[33,0],[22,1],[18,0]], 320:[[38,1],[25,1],[19,0],[13,1],[10,0]]};
const ROWMAX = {480:54, 800:90, 320:36};
const TITLEF = {480:16, 800:22, 320:13};
/* one line for each radio, also when two of them have the same screen. board: its name in EdgeTX (radio.yml); touch, gv: as in
   the hardware files of EdgeTX; six: 6-position selector instead of buttons; keys: shape of the buttons and space between
   the two halves of the row, seen on the pictures of the radio (absent: not known, the shape chosen stays) */
const RADIOS = [
  {id:'TX15', brand:'RadioMaster', model:'TX15', board:'tx15', scr:'480x320', gv:15, touch:true, keys:{shape:'round', gap:true}},
  {id:'TX15M', brand:'RadioMaster', model:'TX15 MAX', board:'tx15', scr:'480x320', gv:15, touch:true, keys:{shape:'round', gap:true}},
  {id:'GX15', brand:'RadioMaster', model:'GX15', board:'gx15', scr:'480x320', gv:15, touch:true, keys:{shape:'round', gap:true}},
  {id:'TX16S3', brand:'RadioMaster', model:'TX16S MK3', board:'tx16smk3', scr:'800x480', gv:15, touch:true, keys:{shape:'round', gap:true}},
  {id:'TX16S3M', brand:'RadioMaster', model:'TX16S MK3 MAX', board:'tx16smk3', scr:'800x480', gv:15, touch:true, keys:{shape:'round', gap:true}},
  {id:'TX16S2', brand:'RadioMaster', model:'TX16S MK II', board:'tx16s', scr:'480x272', gv:9, touch:true, six:true, keys:{shape:'arrow', gap:true}},
  {id:'TX16S1', brand:'RadioMaster', model:'TX16S MK I', board:'tx16s', scr:'480x272', gv:9, touch:true, six:true, keys:{shape:'arrow', gap:true}},
  {id:'GX10', brand:'RadioMaster', model:'GX10', board:'gx10', scr:'320x240', gv:15, touch:true, keys:{shape:'round', gap:false}},
  {id:'GX10M', brand:'RadioMaster', model:'GX10 MAX', board:'gx10', scr:'320x240', gv:15, touch:true, keys:{shape:'round', gap:false}},
  {id:'T15', brand:'Jumper', model:'T15', board:'t15', scr:'480x320', gv:9, touch:true, noLed:true, keys:{shape:'rect', gap:true}},
  {id:'T15P', brand:'Jumper', model:'T15 Pro', board:'t15pro', scr:'480x320', gv:15, touch:true, keys:{shape:'rect', gap:true}},
  {id:'T15H7', brand:'Jumper', model:'T15-H7', board:'t15h7', scr:'480x320', gv:15, touch:true, keys:{shape:'rect', gap:true}},
  {id:'T16', brand:'Jumper', model:'T16', board:'t16', scr:'480x272', gv:9, touch:true, six:true, keys:{shape:'rect', gap:false}},
  {id:'T18', brand:'Jumper', model:'T18', board:'t18', scr:'480x272', gv:9, touch:true, six:true, keys:{shape:'rect', gap:false}},
  {id:'T18H7', brand:'Jumper', model:'T18-H7', board:'t18h7', scr:'480x272', gv:15, touch:true, keys:{shape:'fork', gap:false}},
  {id:'T22', brand:'Jumper', model:'T22', board:'t22', scr:'480x320', gv:15, touch:true, keys:{shape:'rect', gap:true}},
  {id:'V12', brand:'HelloRadioSky', model:'V12', board:'v12', scr:'320x240', gv:15, touch:false, keys:{shape:'vrect', gap:true}},
  {id:'V15', brand:'HelloRadioSky', model:'V15', board:'v15', scr:'480x272', gv:15, touch:true, keys:{shape:'vrect'}},
  {id:'PA01', brand:'FlySky', model:'PA01', board:'pa01', scr:'320x240', gv:15, touch:true, four:true, keys:{shape:'rect', gap:true}},
  {id:'ST16', brand:'FlySky', model:'ST16', board:'st16', scr:'480x320', gv:15, touch:true, keys:{shape:'rect', gap:false}}
].map(r => Object.assign(r, {name:r.brand + ' ' + r.model}));

function statusShape(c){
  const s = c.status;
  if (!s || !Object.values(s.cells).some(x => x.ch !== undefined)) return {exists:false, cells:0, cols:0, rows:0};
  const cells = intIn(s.kv.CELLS ? s.kv.CELLS.v : '', 1, 12, 6), cl = intIn(s.kv.MAX_COLUMNS ? s.kv.MAX_COLUMNS.v : '', 1, 12, 3);
  return {exists:true, cells, cols:cl, rows:Math.ceil(cells / cl)};
}
function indicatorOn(c, sec){
  const v = sec.kv.GROUP_INDICATOR ? up(sec.kv.GROUP_INDICATOR.v.trim()) : 'MAIN';
  if (v === 'ON') return true; if (v === 'OFF') return false;
  return up(gval(c, 'GROUP_INDICATOR_MAIN')) !== 'OFF';
}
/* geometry of the whole screen */
function frame(c, scrKey){
  const sc = SCREENS[scrKey] || SCREENS['480x320'];
  const s = sc.W / 480, base = sc.base;
  const g = Math.max(2, Math.round(4 * s)), m = g;
  const Hz = sc.H - sc.top, st = statusShape(c);
  const total = 2 + st.rows;
  const rowH = Math.min(ROWMAX[base], Math.floor((Hz - 2 * m - g * (total - 1)) / total));
  const rowY = r => m + r * (rowH + g);
  const stTop = st.rows ? Hz - m - st.rows * rowH - (st.rows - 1) * g : Hz - m;
  return {sc, s, base, g, m, Hz, W:sc.W, rowH, rowY, st, stTop, r:Math.min(Math.floor(rowH / 2), Math.round(10 * s)), pad:Math.max(2, Math.round(3 * s)), tiers:TIERS[base]};
}
/* cells for a button section (page / footer) */
function cellsFor(c, F, sec, isFooter){
  const n = nButtons(c), cl = cols(sec, 3), rows = Math.ceil(n / cl);
  const multi = isFooter ? [] : sec.groups.map((g, i) => ({g, i})).filter(x => !x.g.bad && x.g.sws.length >= 2);
  const ind = !isFooter && indicatorOn(c, sec) && rows > 1 && multi.length > 0;
  const x0 = F.m + (ind ? F.rowH + F.g : 0);
  const cw = (F.W - F.m - x0 - F.g * (cl - 1)) / cl;
  const fRows = rows;
  const yOf = r => isFooter ? F.Hz - F.m - (fRows - r) * F.rowH - (fRows - 1 - r) * F.g : F.rowY(r);
  const cells = [];
  for (let k = 0; k < n; k++){
    const n1 = k + 1, r = Math.floor(k / cl), col = k % cl;
    const gi = groupOf(sec, n1); const grp = gi >= 0 && sec.groups[gi].sws.length >= 2 && !isFooter ? sec.groups[gi] : null;
    const first = grp ? Math.min(...grp.sws) : n1, last = grp ? Math.max(...grp.sws) : n1;
    const roundL = n1 === first, roundR = n1 === last;
    const joinL = grp && n1 !== first && col !== 0, joinR = grp && n1 !== last && col !== cl - 1;
    const contL = grp && n1 !== first && col === 0, contR = grp && n1 !== last && col === cl - 1;
    cells.push({n:n1, r, col, x:x0 + col * (cw + F.g), y:yOf(r), w:cw, h:F.rowH, gi:grp ? gi : -1, roundL, roundR, joinL, joinR, contL, contR});
  }
  /* indicators: one per row where a multi group starts */
  const inds = [];
  if (ind) for (let r = 0; r < rows; r++){
    const starts = multi.filter(x => Math.floor((Math.min(...x.g.sws) - 1) / cl) === r);
    if (starts.length) inds.push({r, x:F.m, y:yOf(r), w:F.rowH, h:F.rowH, gi:starts[0].i, err:starts.length > 1});
  }
  return {cells, inds, cols:cl, rows, ind, cw};
}
function textInner(F, cell){
  const e = (on) => on ? Math.round(F.r * 0.55) : 0;
  return cell.w - 2 * F.pad - e(cell.roundL) - e(cell.roundR);
}
/* texts a section shows (for the font tier) */
function sectionTexts(c, sec, isFooter){
  const out = [], n = nButtons(c);
  for (let i = 1; i <= n; i++){
    const e = effBtn(c, sec, i, isFooter);
    if (!e){ if (!isFooter) { const t = emptyText(c); if (t) out.push({n:i, t}); } continue; }
    const b = e.b; const t = b.txt || b.ann;
    if (t && !hasPictoSign(t)) out.push({n:i, t:up(t)});
    const to = (b.opts || []).find(o => o.k === 'TEXT_OFF');
    if (to && to.v && !hasPictoSign(to.v)) out.push({n:i, t:up(to.v)});
  }
  return out;
}
const FONT = (px, bold) => (bold ? '700 ' : '400 ') + px + 'px Roboto, "Helvetica Neue", Arial, sans-serif';
const FIT = 0.94;  /* firmware fonts run a little narrower than Roboto */
function pickTier(F, measure, texts, cellsOf, maxH){
  for (let i = 0; i < F.tiers.length; i++){
    const [px, bold] = F.tiers[i];
    if (px * 0.74 > maxH) continue;
    let ok = true;
    for (const x of texts){ const cell = cellsOf(x.n); if (!cell) continue; if (measure(x.t, px, bold) * FIT > textInner(F, cell)){ ok = false; break; } }
    if (ok) return i;
  }
  return -1;
}
function pageTier(c, F, sec, isFooter, measure, geo){
  geo = geo || cellsFor(c, F, sec, isFooter);
  const texts = sectionTexts(c, sec, isFooter);
  return {tier:pickTier(F, measure, texts, n => geo.cells[n - 1], F.rowH - 2 * F.pad), geo, texts};
}
function statusGeo(c, F){
  const st = F.st; if (!st.exists) return null;
  const cw = F.W / st.cols, cells = [];
  for (let k = 0; k < st.cells; k++){ const r = Math.floor(k / st.cols), col = k % st.cols;
    cells.push({n:k + 1, x:col * cw, y:F.stTop + r * (F.rowH + F.g), w:cw, h:F.rowH}); }
  const texts = [];
  for (const [k, cell] of Object.entries(c.status.cells)){ if (cell.ch === undefined) continue; for (const v of cell.vals){ const t = up(v.txt || v.ann || 'DEFAUT'); texts.push({n:+k, t}); } }
  const inner = (cell) => cell.w - 2 * F.pad - 2;
  let tier = -1;
  for (let i = 0; i < F.tiers.length && tier < 0; i++){
    const [px, bold] = F.tiers[i]; if (px * 0.74 > F.rowH - 2 * F.pad) continue;
    if (texts.every(x => !cells[x.n - 1] || F.measure(x.t, px, bold) * FIT <= inner(cells[x.n - 1]))) tier = i;
  }
  return {cells, tier, texts, cw};
}
function layoutIssues(c, env){
  const F = frame(c, env.screen); F.measure = env.measure;
  const res = [];
  const W = (where, code, v) => res.push({where, code, v});
  if (F.rowH < Math.round(20 * F.s)) W({view:'status'}, 'lRows', {h:F.rowH});
  const one = (sec, where, isF) => {
    const t = pageTier(c, F, sec, isF, env.measure);
    if (t.geo.cw < 40 * F.s) { W(where, 'lNarrow', {w:Math.round(t.geo.cw)}); return; }
    if (t.tier < 0){
      const [px, b] = F.tiers[F.tiers.length - 1];
      for (const x of t.texts){ const cell = t.geo.cells[x.n - 1]; if (cell && env.measure(x.t, px, b) * FIT > textInner(F, cell)) { W(Object.assign({sw:x.n}, where), 'lNoFit', {v:x.t}); break; } }
    }
  };
  c.pages.forEach((p, i) => one(p, {view:'page', page:i}, false));
  if (c.footer){
    one(c.footer, {view:'footer'}, true);
    const fGeo = cellsFor(c, F, c.footer, true);
    const fTop = Math.min(...fGeo.cells.map(x => x.y));
    const pageBottom = Math.max(...c.pages.map(p => { const g = cellsFor(c, F, p, false); return Math.max(...g.cells.map(x => x.y + x.h)); }));
    if (fTop < pageBottom) res.push({where:{view:'footer', key:'MAX_COLUMNS'}, code:'fOverlap', v:{}, err:true});
  }
  const sg = statusGeo(c, F);
  if (sg){
    if (sg.cw < 40 * F.s) W({view:'status'}, 'lStNarrow', {});
    else if (sg.tier < 0){ const [px, b] = F.tiers[F.tiers.length - 1]; const bad = sg.texts.find(x => sg.cells[x.n - 1] && F.measure(x.t, px, b) * FIT > sg.cells[x.n - 1].w - 2 * F.pad - 2); if (bad) W({view:'status', cell:bad.n}, 'lStNoFit', {v:bad.t}); }
  }
  return res;
}
/* status value shown for a channel value (nearest declared value) */
function nearestVal(cell, x){
  let best = null, bd = Infinity;
  for (const v of cell.vals){ if (!isNum(v.v)) continue; const d = Math.abs(+v.v - x); if (d < bd){ bd = d; best = v; } }
  return best;
}

return {FORMAT, LANGS, LANG_DIR, LANG_TEXT, COLORS, PICTOS, LIM, GKEYS, GSPEC, PKEYS, SCREENS, TIERS, RADIOS, SW_RE, MSG,
  setLang, msg, up, isNum, isInt, isColor, colorHex, picto, hasPictoSign, soundNameOk, clone,
  telTest, teleFits, LINK_SENSORS, TELE_DELAY, telFields, newTele, TKEYS, teleKind, teleGuess, teleRow, teleStart, teleWas, teleSync, teleCells, plainUp, modelFile, newBtn, newPage, newCfg, hasNav, addNav, newStatus, newFooter, newTopbar, newZone, zoneFields, ZTYPES, ZFIELDS, parse, parseButton, parseGroup, parseOpts, serialize, semantic, optStr, btnFields,
  gval, lang, soundDir, emptyText, lockText, buttonsMap, nButtons, cols, splitList, groupOf, btnRole, effBtn, intIn,
  validate, utf8len, frame, cellsFor, pageTier, statusGeo, statusShape, indicatorOn, textInner, nearestVal, FONT, FIT, layoutIssues};
})();
if (typeof module !== 'undefined') module.exports = SWP;
