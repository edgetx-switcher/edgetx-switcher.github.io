# Comment texts of MODEL_EXAMPLE.txt, one dict per language ("\n" = new comment line).
C = {}

C['EN'] = {

 'TOUCHBLOCK': """

# Touch mode (radio with a touch screen, view in App mode layout): long press on the screen = touch the cells.
#TOUCH       = ON
#TRIMS       = ON              # trims drawn by the widget
# Radio with a 6-position selector (TX16S MK II, T16, T18): the 6 positions are the buttons.
#SIXPOS       = 6POS
#SIXPOS_APPLY = SH_
# Top bar of touch mode, from left to right (6 units wide on 480 px):
#[TOPBAR]
#ZONE = RADIO, 1
#ZONE = VALUE, 1, tx-voltage, BAT
#ZONE = SWITCH, 2, !SC-, AUDIO ON, 64D264, AUDIO OFF, FF6464
#ZONE = PAGE, 1
#ZONE = TIME, 1""",
 'TELEBLOCK': """# ==============================================================================
#  [TELEMETRY]: does the drone confirm the state asked by a channel? Green tick in the cell of the channel when
#  it does; red cross and one announcement when it does not after FAIL_DELAY seconds. Remove the “#” to use it.
#  CHn = sensor, own announcement, own delay (the last two are optional), then one line per value of the channel:
#  CHn = value, check. Checks: ARMED, DISARMED, IS words, NOT words, > number, < number, - (none).
#  FM: flight mode sensor, sent by Betaflight and INAV (telemetry on). FAIL_SOUND = announcement for every channel.
# ==============================================================================

#[TELEMETRY]
#FAIL_DELAY = 3
#CH5 = FM
#CH5 = 0,    DISARMED
#CH5 = 100,  ARMED
#CH6 = FM
#CH6 = -100, IS ANGL STAB
#CH6 = 0,    IS HOR
#CH6 = 100,  IS ACRO AIR""",
 'TITLE': 'settings of buttons SW1..SW6 by pages (example)',
 'NAME': 'The file name must be the exact model name:  /SCRIPTS/SWPAGE/<model name>.txt',
 'COPY': 'Copy this file there, rename it, adapt it. After a change: restart the radio.',
 'COMMENT': 'Everything after a "#" is a comment. Keywords and values stay in English.',
 'LANGUAGE': 'Language of messages: EN (default) FR ES DE IT PT NL PL RU JA KO ZH AR ID',
 'LANG_NOTE': 'RU, JA, KO, ZH: shown with an EdgeTX firmware in the same language.\nAR: no EdgeTX firmware has an Arabic font, messages stay in English on the radio.',
 'NAV': 'Page change: switch names as the radio shows them; trims: <stick>- and <stick>+ (Ail- = T1 to the left).\nUp to 4 switches per direction, separated by commas (e.g. PAGE_PREV = Ail-, L25).\nAUTO: horizontal trim of the right stick, whatever the radio language and stick mode.',
 'BUTTONS': 'Only the function buttons SW1 to SW6 (type 2POS). Optional line, e.g. radio with 4 buttons:',
 'MUTE': 'no announcement while SC is in the middle (empty: always announce)',
 'ANN_PAGE': 'say the page number when turning pages (YES / NO)',
 'ANN_DELAY': 'seconds before a button announcement (only the last button of a group is announced)',
 'ANN_PDELAY': 'same for the page number (0 = at once)',
 'STARTUP': 'Power on: MEMORY = each button resumes the state stored by its outputs; DEFAULT = each group restarts on its DEFAULT button',
 'LED_OFF': 'LED colour of an inactive button',
 'LOCK1': 'In-flight lock: armed AND padlock (LOCK button) closed -> SW1..SW6 ignored, touch screen off,\nLOCK_TEXT in the middle of the screen. Disarming always unlocks.',
 'LOCK_ARMED': 'armed when channel 5 is above 50 %',
 'LOCK_TOUCH': 'In the model: Logical switches: L60 "Sticky", V1 and V2 "---", "Persistent" unchecked;\nSpecial functions: L60 > "No Touch" > checked',
 'LOCK_TEXT': 'text shown, 16 characters max, no accents (very large font). Default: text of the language',
 'HIGHLIGHT': 'active button: FILL, FRAME or NONE',
 'IND_STYLE': 'group indicator: FILL or FRAME',
 'IND_MAIN': 'group indicators of pages set GROUP_INDICATOR = MAIN: ON or OFF',
 'SHADOW': 'black shadow under white texts',
 'EMPTY': 'text of unused buttons (empty value: blank cell). Default: text of the language',
 'PAGE1': 'One [PAGE] section per page (15 max), in display order.',
 'PAGE2': 'NAME = name   TITLE = YES/NO   MAX_COLUMNS = buttons per row (2 rows max)   GROUP_INDICATOR = ON/OFF/MAIN',
 'SWFMT': 'announcement, text, outputs, ON colour, OFF colour, options',
 'OUTS': 'outputs: L22 (logical switch "Sticky")  GV3=100  GV3=100/0 (ON/OFF)  - (none)',
 'COLORS': 'colours: RED GREEN BLUE ORANGE AMBER YELLOW CYAN PURPLE MAGENTA PINK WHITE BLACK RM_BLUE or RRGGBB',
 'OPTS': 'options: DEFAULT  SOUND_OFF=xxx  MUTE  BLINK=ACTIVE / INACTIVE / NO [0.7/0.3]  TEXT_OFF=xxx  LOCK  POPUP=text',
 'POPUP_EX': 'Settings: EdgeTX Switcher Config editor on a PC',
 'NAV_NOTE': 'Without these lines, the arrows of the Footer menu (below) turn the pages. A trim used here no longer\ntrims its stick: on a plane or a glider, keep the Footer arrows. To use the trim, remove the # :',
 'GROUPS': 'GROUP = SW1 SW2 SW3 : RADIO (always one active) or EXCLUSIVE (one at most); buttons in a row.',
 'PICTO': 'Pictograms: £P£NAME£P£ instead of the text; NAME_ON = filled, NAME_OFF = outline:',
 'NOOUT': 'No output yet ("-"): replace "-" by a free logical switch (e.g. L22) to drive something.',
 'STATUS1': '[STATUS]: status table at the bottom, on every page. CELLS = 1..12, MAX_COLUMNS = cells per row.',
 'STATUS_FMT': 'value in %, announcement, text, display (FILL / FRAME / NONE), colour, BLINK=YES / NO / 0.7/0.3',
 'S1': 'arming', 'S2': 'turtle mode', 'S3': 'buzzer', 'S4': 'flight mode', 'S5': 'air mode', 'S6': 'pit mode',
 'FOOTER1': '[FOOTER_MENU]: shown at the bottom instead of the status table WHILE SWITCH is held (SF_ = SF down,\nToggle type). SW1..SW6 then drive the menu. Blinking status alarms still show over it.',
 'FOOTER2': 'No groups. Single button: each press toggles it. GROUP = SWn : MOMENTARY = a pulse of MOMENTARY_TIME;',
 'FOOTER3': 'special outputs PAGE_PREV / PAGE_NEXT. LOCK option: the padlock of the in-flight lock.',
 'PARAM': 'Settings: pulse on each press (no output yet: replace "-" by L.. or GV..)',
 'PADLOCK': 'Padlock (LOCK option): closed (inactive, blue) at every start, open (active, orange) when pressed.',
}

C['FR'] = {

 'TOUCHBLOCK': """

# Mode tactile (radio à écran tactile, vue en disposition App mode) : appui long sur l'écran = toucher les cases.
#TOUCH       = ON
#TRIMS       = ON              # trims dessinés par le widget
# Radio à sélecteur 6 positions (TX16S MK II, T16, T18) : les 6 positions sont les boutons.
#SIXPOS       = 6POS
#SIXPOS_APPLY = SH_
# Barre du haut du mode tactile, de gauche à droite (6 unités de large sur 480 px) :
#[TOPBAR]
#ZONE = RADIO, 1
#ZONE = VALUE, 1, tx-voltage, BAT
#ZONE = SWITCH, 2, !SC-, AUDIO ON, 64D264, AUDIO OFF, FF6464
#ZONE = PAGE, 1
#ZONE = TIME, 1""",
 'TELEBLOCK': """# ==============================================================================
#  [TELEMETRY] : le drone confirme-t-il l'état demandé par une voie ? Coche verte dans la case de la voie s'il le
#  confirme ; croix rouge et une seule annonce s'il ne le confirme pas après FAIL_DELAY secondes.
#  Retirer les « # » pour l'utiliser.
#  CHn = capteur, annonce propre, délai propre (les deux derniers facultatifs), puis une ligne par valeur de la voie :
#  CHn = valeur, contrôle. Contrôles : ARMED, DISARMED, IS mots, NOT mots, > nombre, < nombre, - (aucun).
#  FM : capteur du mode de vol, envoyé par Betaflight et INAV (télémétrie activée).
#  FAIL_SOUND = annonce commune à toutes les voies (sans cette ligne : « Échec télémétrie », fournie).
# ==============================================================================

#[TELEMETRY]
#FAIL_DELAY = 3
#CH5 = FM
#CH5 = 0,    DISARMED
#CH5 = 100,  ARMED
#CH6 = FM
#CH6 = -100, IS ANGL STAB
#CH6 = 0,    IS HOR
#CH6 = 100,  IS ACRO AIR""",
 'TITLE': 'paramétrage des boutons SW1..SW6 par pages (exemple)',
 'NAME': 'Le fichier doit porter le nom exact du modèle :  /SCRIPTS/SWPAGE/<nom du modèle>.txt',
 'COPY': "Copier ce fichier à cet endroit, le renommer, l'adapter. Après modification : redémarrer la radio.",
 'COMMENT': 'Tout ce qui suit un "#" est un commentaire. Les mots-clés et les valeurs restent en anglais.',
 'LANGUAGE': 'Langue des messages : EN (par défaut) FR ES DE IT PT NL PL RU JA KO ZH AR ID',
 'LANG_NOTE': "RU, JA, KO, ZH : affichés avec un firmware EdgeTX dans la même langue.\nAR : aucun firmware EdgeTX n'a de police arabe, les messages restent en anglais sur la radio.",
 'NAV': "Changement de page : nom des inters tel que la radio les affiche ; trims : <manche>- et <manche>+ (Ail- = T1 à gauche).\nJusqu'à 4 inters par sens, séparés par une virgule (ex. PAGE_PREV = Ail-, L25).\nAUTO : trim horizontal du manche droit, quels que soient la langue de la radio et le mode.",
 'BUTTONS': 'Seulement les boutons de fonction SW1 à SW6 (type 2POS). Ligne facultative, ex. radio à 4 boutons :',
 'MUTE': 'pas d\'annonce quand SC est au milieu (vide : toujours annoncer)',
 'ANN_PAGE': 'dit le numéro de la page quand on la tourne (YES / NO)',
 'ANN_DELAY': "secondes avant l'annonce d'un bouton (seul le dernier bouton d'un groupe est annoncé)",
 'ANN_PDELAY': 'idem pour le numéro de page (0 = immédiat)',
 'STARTUP': 'Mise sous tension : MEMORY = chaque bouton reprend l\'état mémorisé par ses sorties ; DEFAULT = chaque groupe repart sur son bouton DEFAULT',
 'LED_OFF': "couleur de LED d'un bouton inactif",
 'LOCK1': "Verrouillage en vol : armé ET cadenas (bouton LOCK) fermé -> SW1..SW6 sans effet, écran tactile coupé,\nLOCK_TEXT au milieu de l'écran. Désarmer déverrouille toujours.",
 'LOCK_ARMED': 'armé quand la voie 5 dépasse 50 %',
 'LOCK_TOUCH': 'Dans le modèle : Inters logiques : L60 "Bistable", V1 et V2 à "---", "Persistant" décoché ;\nFonctions spéciales : L60 > "Non tactile" > coché',
 'LOCK_TEXT': 'texte affiché, 16 caractères au plus, sans accent (très grande police). Par défaut : texte de la langue',
 'HIGHLIGHT': 'bouton actif : FILL, FRAME ou NONE',
 'IND_STYLE': 'témoin de groupe : FILL ou FRAME',
 'IND_MAIN': 'témoins des pages réglées GROUP_INDICATOR = MAIN : ON ou OFF',
 'SHADOW': 'ombre noire sous les textes blancs',
 'EMPTY': 'texte des boutons inutilisés (valeur vide : case vide). Par défaut : texte de la langue',
 'PAGE1': "Une section [PAGE] par page (15 au plus), dans l'ordre d'affichage.",
 'PAGE2': 'NAME = nom   TITLE = YES/NO   MAX_COLUMNS = boutons par ligne (2 lignes au plus)   GROUP_INDICATOR = ON/OFF/MAIN',
 'SWFMT': 'annonce, texte, sorties, couleur ON, couleur OFF, options',
 'OUTS': 'sorties : L22 (inter logique "Bistable")  GV3=100  GV3=100/0 (ON/OFF)  - (aucune)',
 'COLORS': 'couleurs : RED GREEN BLUE ORANGE AMBER YELLOW CYAN PURPLE MAGENTA PINK WHITE BLACK RM_BLUE ou RRGGBB',
 'OPTS': 'options : DEFAULT  SOUND_OFF=xxx  MUTE  BLINK=ACTIVE / INACTIVE / NO [0.7/0.3]  TEXT_OFF=xxx  LOCK  POPUP=texte',
 'POPUP_EX': 'Réglages : éditeur EdgeTX Switcher Config sur PC',
 'NAV_NOTE': "Sans ces lignes, les flèches du menu Footer (plus bas) tournent les pages. Un trim utilisé ici ne trime\nplus son manche : sur un avion ou un planeur, gardez les flèches du Footer. Pour utiliser le trim, retirez le # :",
 'GROUPS': 'GROUP = SW1 SW2 SW3 : RADIO (toujours un actif) ou EXCLUSIVE (un au plus) ; boutons qui se suivent.',
 'PICTO': 'Pictogrammes : £P£NOM£P£ à la place du texte ; NOM_ON = plein, NOM_OFF = contour :',
 'NOOUT': 'Pas encore de sortie ("-") : remplacer "-" par un inter logique libre (ex. L22) pour commander quelque chose.',
 'STATUS1': "[STATUS] : tableau d'état en bas, sur toutes les pages. CELLS = 1..12, MAX_COLUMNS = cases par ligne.",
 'STATUS_FMT': 'valeur en %, annonce, texte, affichage (FILL / FRAME / NONE), couleur, BLINK=YES / NO / 0.7/0.3',
 'S1': 'armement', 'S2': 'mode tortue', 'S3': 'buzzer', 'S4': 'mode de vol', 'S5': 'air mode', 'S6': 'mode pit',
 'FOOTER1': "[FOOTER_MENU] : affiché en bas à la place du tableau d'état TANT QUE SWITCH est actif (SF_ = SF en bas,\ntype Toggle). SW1..SW6 commandent alors le menu. Les alarmes clignotantes s'affichent par-dessus.",
 'FOOTER2': "Pas de groupe. Bouton seul : chaque appui l'active ou le désactive. GROUP = SWn : MOMENTARY = impulsion de MOMENTARY_TIME ;",
 'FOOTER3': 'sorties spéciales PAGE_PREV / PAGE_NEXT. Option LOCK : le cadenas du verrouillage en vol.',
 'PARAM': 'Réglages : impulsion à chaque appui (pas encore de sortie : remplacer "-" par L.. ou GV..)',
 'PADLOCK': 'Cadenas (option LOCK) : fermé (inactif, bleu) à chaque démarrage, ouvert (actif, orange) quand on appuie.',
}

from examples_text2 import C2
C.update(C2)

# 0.9.0 : 6 inters par sens, noms T1..T4 des trims, plusieurs inters pour le menu Footer
from examples_extra import NAV_T, FTR_SW
import re as _re
for _c, _t in C.items():
    _t['NAV'] = _re.sub(r'\b4\b', '6', _t['NAV'], count=1) + '\n' + NAV_T[_c]
    _t['FOOTER3'] = _t['FOOTER3'] + '\n' + FTR_SW[_c]
