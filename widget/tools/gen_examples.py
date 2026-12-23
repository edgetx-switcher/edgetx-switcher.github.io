#!/usr/bin/env python3
"""Generates sd/SCRIPTS/SWPAGE/LANG/<CODE>/MODEL_EXAMPLE.txt: the same model setup,
commented in each language (keywords and values stay in English)."""
import os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from examples_text import C

OUT = os.path.join(os.path.dirname(__file__), '..', 'sd', 'SCRIPTS', 'SWPAGE', 'LANG')
SOUND = {'EN': 'en', 'FR': 'fr', 'ES': 'es', 'DE': 'de', 'IT': 'it', 'PT': 'pt', 'NL': 'nl', 'PL': 'pl',
         'RU': 'ru', 'JA': 'jp', 'KO': 'ko', 'ZH': 'cn', 'AR': 'en', 'ID': 'en'}

TEMPLATE = r'''# ==============================================================================
#  EdgeTX Switcher - {TITLE}
#  {NAME}
#  {COPY}
#  {COMMENT}
# ==============================================================================

[GENERAL]
LANGUAGE     = {CODE}
# {LANGUAGE}
# {LANG_NOTE}

# {NAV}
{NAVNOTE}
# PAGE_PREV    = Ail-
# PAGE_NEXT    = Ail+

# {BUTTONS}
#   BUTTONS = SW1 SW2 SW3 SW4 - -

SOUND_DIR     = /SOUNDS/{SND}/
MUTE          = SC-             # {MUTE}
ANNOUNCE_PAGE = YES             # {ANN_PAGE}
ANNOUNCE_DELAY = 0.6            # {ANN_DELAY}
ANNOUNCE_PAGE_DELAY = 0.3       # {ANN_PDELAY}

# {STARTUP}
STARTUP      = MEMORY
LED_OFF      = BLACK            # {LED_OFF}

# {LOCK1}
LOCK_ARMED   = CH5 > 50         # {LOCK_ARMED}
# {LOCK_TOUCH}
LOCK_TOUCH   = L60
#LOCK_TEXT   = LOCKED           # {LOCK_TEXT}

HIGHLIGHT = FRAME               # {HIGHLIGHT}
INDICATOR_STYLE = FILL          # {IND_STYLE}
GROUP_INDICATOR_MAIN = ON       # {IND_MAIN}
SHADOW       = YES              # {SHADOW}
#EMPTY_TEXT  = EMPTY            # {EMPTY}{TOUCHBLOCK}


# ==============================================================================
#  {PAGE1}
#  {PAGE2}
#
#  SWn = {SWFMT}
#    {OUTS}
#    {COLORS}
#    {OPTS}
#  {GROUPS}
#  {PICTO}
#    ARROW_L ARROW_R ARROW_U ARROW_D PREV NEXT PLAY PAUSE SQUARE CIRCLE TRIANGLE STAR
#    PLUS MINUS CROSS CHECK PARAM BOLT BATTERY POWER SOUND MUTE WARNING HOME LOCK UNLOCK FLAG MENU
# ==============================================================================

[PAGE]
MAX_COLUMNS = 6
NAME   = GAZ+PID
GROUP  = SW1 SW2 SW3 : RADIO
GROUP  = SW4 SW5 SW6 : RADIO
SW1 = pcent_1,  PWR1,  GV1=60  GV2=-40, RED,    -
SW2 = pcent_2,  PWR2,  GV1=80  GV2=-20, ORANGE, -
SW3 = pcent_3,  PWR3,  GV1=100 GV2=0,   GREEN,  -
SW4 = fm-1,     PID1,  L10,  RED,    -
SW5 = fm-2,     PID2,  L11,  AMBER,  -
SW6 = fm-3,     PID3,  L12,  GREEN,  -

[PAGE]
NAME   = LEDS
GROUP  = SW1 SW2 SW3 SW4 : RADIO
# {NOOUT}
SW1 = l2_on,    L2_ON,    -,  GREEN,  -
SW2 = bl2_on,   BL2_ON,   -,  AMBER,  -
SW3 = l2_off,   L2_OFF,   -,  RED,    -
SW4 = Roll_L2,  ROLL_L2,  -,  YELLOW, -
SW5 = bip_of,   BIP_OF,   -,  RED,    -,  TEXT_OFF=bip_on , BLINK=ACTIVE
SW6 = audio_of, AUDIO_OF, -,  RED,    -,  TEXT_OFF=audio_on , BLINK=ACTIVE


# ==============================================================================
#  {STATUS1}
#  Sn = CHn
#  Sn = {STATUS_FMT}
# ==============================================================================

[STATUS]
S1 = CH5                                        # {S1}
S1 = 0,    disarm,   DISARMED, NONE
S1 = 100,  armed,    ARMED,    FRAME,  RED , BLINK=YES

S2 = CH7                                        # {S2}
S2 = 0,    tortue_d, TORT_OFF, NONE
S2 = 100,  tortue_a, TORTUE,   FILL,  RED , BLINK=YES

S3 = CH8                                        # {S3}
S3 = 0,    -,        BUZZ_OFF, NONE
S3 = 100,  buzact,   BUZZER,   FILL,  YELLOW , BLINK=YES

S4 = CH6                                        # {S4}
S4 = -100, mdv_angl, ANGLE,    FRAME, GREEN
S4 = 0,    mdv_horz, HORIZON,  FRAME, AMBER
S4 = 100,  mdv_acro, ACRO,     FRAME, RED

S5 = CH11                                       # {S5}
S5 = 100,  airmon,   AIRM_ON,  FILL,  RED
S5 = -100, airmoff,  AIRM_OFF, FRAME, GREEN

S6 = CH12                                       # {S6}
S6 = 0,    pitmodof, 25mW,     NONE
S6 = 100,  pitmodon, PIT_ON,   FRAME, BLUE , BLINK=YES


{TELEBLOCK}


# ==============================================================================
#  {FOOTER1}
#  {FOOTER2}
#  {FOOTER3}
# ==============================================================================

[FOOTER_MENU]
SWITCH         = SF_
MAX_COLUMNS    = 6
MOMENTARY_TIME = 0.3
GROUP = SW1 : MOMENTARY
GROUP = SW4 : MOMENTARY
GROUP = SW6 : MOMENTARY
SW1 = prev,   £P£ARROW_L_ON£P£, PAGE_PREV, YELLOW, GREEN, TEXT_OFF=£P£ARROW_L_OFF£P£, MUTE
# {PARAM}
SW4 = param,  £P£PARAM_ON£P£,   -,         YELLOW, WHITE, TEXT_OFF=£P£PARAM_OFF£P£, MUTE{POPUPOPT}
# {PADLOCK}
SW5 = unlock, £P£UNLOCK£P£,     -,         ORANGE, BLUE,  TEXT_OFF=£P£LOCK£P£, MUTE, LOCK
SW6 = next,   £P£ARROW_R_ON£P£, PAGE_NEXT, YELLOW, GREEN, TEXT_OFF=£P£ARROW_R_OFF£P£, MUTE
'''

KEYS = sorted(set(re.findall(r'\{([A-Z0-9_]+)\}', TEMPLATE)) - {'CODE', 'SND', 'TOUCHBLOCK', 'TELEBLOCK', 'POPUPOPT', 'NAVNOTE'})


def render(code):
    t = C[code]
    missing = [k for k in KEYS if k not in t]
    assert not missing, (code, missing)
    extra = [k for k in t if k not in KEYS and k not in ('TOUCHBLOCK', 'TELEBLOCK', 'POPUP_EX', 'NAV_NOTE')]
    assert not extra, (code, extra)

    def rep(m):
        k = m.group(1)
        if k == 'CODE':
            return code
        if k == 'SND':
            return SOUND[code]
        if k == 'NAVNOTE':
            return '\n'.join('# ' + x for x in t.get('NAV_NOTE', C['EN']['NAV_NOTE']).split('\n'))
        if k == 'POPUPOPT':
            return ', POPUP=' + t.get('POPUP_EX', C['EN']['POPUP_EX'])   # information window: English text where none
        if k == 'TELEBLOCK':
            return t.get(k, C['EN'][k])       # telemetry: English text where none
        if k == 'TOUCHBLOCK':
            return t.get(k, '')               # touch mode and 6-position selector: FR and EN only
        # a text on several lines continues as comment lines at the same indent
        line_start = TEMPLATE.rfind('\n', 0, m.start()) + 1
        prefix = TEMPLATE[line_start:m.start()]
        cont = '\n' + ('#' + ' ' * (len(prefix) - 1) if prefix.startswith('#') else
                       ' ' * prefix.index('#') + '#' + ' ' * (len(prefix) - prefix.index('#') - 1))
        return t[k].replace('\n', cont)
    return re.sub(r'\{([A-Z0-9_]+)\}', rep, TEMPLATE)


def main():
    for code in C:
        txt = render(code)
        d = os.path.join(OUT, code)
        os.makedirs(d, exist_ok=True)
        data = txt.encode('utf-8')
        assert len(data) < 32 * 1024
        for n, line in enumerate(data.split(b'\n'), 1):
            assert len(line) <= 240, (code, n, len(line))   # le moteur refuse > 250 octets
        with open(os.path.join(d, 'MODEL_EXAMPLE.txt'), 'wb') as f:
            f.write(data)
        print(code, len(data), 'octets')


if __name__ == '__main__':
    main()
