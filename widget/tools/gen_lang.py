"""Produit /SCRIPTS/SWPAGE/LANG/<code>/messages.txt pour chaque langue, depuis catalog*.py.

Un texte n'est retenu que si la radio peut l'afficher :
  - langues en alphabet latin : caracteres ASCII et Latin-1 / Latin etendu A (polices de tous les firmwares) ;
  - RU, JA, KO, ZH : seulement les caracteres que le firmware EdgeTX de cette langue contient (ses polices
    sont generees a partir de ses propres traductions : ru.h, jp.h, ko.h, cn.h) ;
  - AR : aucun firmware EdgeTX n'a de police arabe : les textes affiches restent en anglais.
Un texte qui ne peut pas etre affiche est remplace par le texte anglais (et signale).
Les textes affiches en tres grande police (DEF_*) restent en ASCII pour les ecritures non latines.
"""
import os as _os
_W = _os.path.dirname(_os.path.dirname(_os.path.abspath(__file__)))
_ETX = _os.environ.get('EDGETX_SRC', _os.path.join(_W, 'third_party', 'edgetx'))
import importlib, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from catalog import FR, EN

I18N = _os.path.join(_ETX, 'radio/src/translations/i18n/')+'/'
OUT = _os.path.join(_W, 'sd/SCRIPTS/SWPAGE/LANG/')+'/'
LANGS = ['EN', 'FR', 'ES', 'DE', 'IT', 'PT', 'NL', 'PL', 'ID', 'RU', 'JA', 'KO', 'ZH', 'AR']
FIRMWARE = {'RU': 'ru.h', 'JA': 'jp.h', 'KO': 'ko.h', 'ZH': 'cn.h'}
NAMES = {'EN': 'English', 'FR': 'Français', 'ES': 'Español', 'DE': 'Deutsch', 'IT': 'Italiano', 'PT': 'Português',
         'NL': 'Nederlands', 'PL': 'Polski', 'ID': 'Bahasa Indonesia / Bahasa Melayu', 'RU': 'Русский', 'JA': '日本語',
         'KO': '한국어', 'ZH': '中文 (简体)', 'AR': 'العربية'}


def catalog(code):
    if code == 'EN':
        return EN
    if code == 'FR':
        return FR
    return importlib.import_module('catalog_' + code.lower()).T


def allowed(code):
    if code in FIRMWARE:
        txt = open(I18N + FIRMWARE[code], encoding='utf-8').read()
        return set(txt) | {chr(c) for c in range(0x20, 0x7F)}
    if code == 'AR':
        return {chr(c) for c in range(0x20, 0x7F)}
    return {chr(c) for c in range(0x20, 0x7F)} | {chr(c) for c in range(0xA0, 0x180)} | set('’…«»')


def main(only=None):
    report = {}
    for code in LANGS:
        if only and code not in only:
            continue
        cat = catalog(code)
        ok = allowed(code)
        lines = ['# EdgeTX Switcher - %s (%s)' % (NAMES[code], code),
                 '# KEY = text. %1..%9: values inserted by the tool. \\n: new line. Keep the keys unchanged.',
                 '']
        fallback = []
        for key in EN:
            txt = cat.get(key)
            if code not in ('EN', 'FR') and key.startswith('DEF_') and code in FIRMWARE.keys() | {'AR'}:
                txt = None                      # tres grande police : ASCII seulement
            if txt is not None and not set(txt) <= ok:
                txt = None
            if txt is None:
                txt = EN[key]
                if code != 'EN':
                    fallback.append(key)
            # memes valeurs inserees que la reference anglaise
            assert sorted(set(re.findall(r'%\d', txt))) == sorted(set(re.findall(r'%\d', EN[key]))), (code, key)
            lines.append('%s = %s' % (key, txt))
        missing = [k for k in cat if k not in EN]
        assert not missing, (code, missing)
        d = os.path.join(OUT, code)
        os.makedirs(d, exist_ok=True)
        data = ('\n'.join(lines) + '\n').encode('utf-8')
        assert len(data) < 32 * 1024, (code, len(data))
        open(os.path.join(d, 'messages.txt'), 'wb').write(data)
        report[code] = fallback
    return report


if __name__ == '__main__':
    r = main(sys.argv[1:])
    for code, fb in r.items():
        print('%s : %d textes en anglais %s' % (code, len(fb), fb[:8] if fb and len(fb) < 140 else ''))
