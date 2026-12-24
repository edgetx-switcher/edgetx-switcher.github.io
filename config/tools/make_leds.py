# src/leddata.js: the LED scripts shipped on the EdgeTX SD card (third_party/edgetx-leds, unchanged) and the Lua engine
# that runs them in the page (third_party/fengari). Run again after changing one of these folders.
import json, pathlib, re
ROOT = pathlib.Path(__file__).resolve().parent.parent
# the lines of comments are left out (the editor holds no Internet address, tools/check_repo.py checks it); the code is unchanged
def code(t): return re.sub(r'(?m)^[ \t]*--(?!\[).*\n', '', t.replace('\r\n', '\n')).lstrip('\n')
scripts = {p.stem: code(p.read_text(encoding='utf-8')) for p in sorted((ROOT/'third_party'/'edgetx-leds').glob('*.lua'))}
fen = (ROOT/'third_party'/'fengari'/'fengari-web.js').read_text(encoding='utf-8').strip()
fen = '\n'.join(l for l in fen.split('\n') if not l.startswith('//# sourceMappingURL'))
# decimals kept on 32 bits, as in EdgeTX (LUA_32BITS): each result is rounded where the engine stores it
for a in ('{key:"setfltvalue",value:function(t){this.type=M,this.value=t}}', '{key:"chgfltvalue",value:function(t){pt(this.type==M),this.value=t}}'):
    assert fen.count(a) == 1, a
    fen = fen.replace(a, a.replace('this.value=t', 'this.value=Math.fround(t)'))
# plain ASCII: the special characters of its strings written as escapes (some hosts refuse them as they are)
fen = re.sub(r'[^\t\n\x20-\x7e]', lambda m: '\\u%04x' % ord(m.group(0)), fen)
out = """/* written by tools/make_leds.py, do not edit.
   LEDDATA.scripts: the scripts of /SCRIPTS/RGBLED on the EdgeTX SD card (EdgeTX/edgetx-sdcard on GitHub): the code
   unchanged, without its lines of comments. GNU GPL version 2, Copyright (C) EdgeTX.
   LEDDATA.lua(): the Lua engine Fengari (fengari-web 0.1.4, MIT licence, Copyright (c) Benoit Giannangeli, Daurnimator),
   read only when a script has to run. It is given neither the page nor the network. Changed in two places: decimals are
   kept on 32 bits, as in EdgeTX. */
const LEDDATA = (() => {
'use strict';
let F = null;
const lua = () => { if (!F) F = (function(document, window, XMLHttpRequest, fetch, MutationObserver, console){ const module = {exports:{}}, exports = module.exports;
%s
return module.exports; })(undefined, {}, undefined, undefined, undefined, {}); return F; };
return {lua, scripts:%s};
})();
if (typeof module !== 'undefined') module.exports = LEDDATA;
""" % (fen, json.dumps(scripts, ensure_ascii=False, indent=0))
(ROOT/'src'/'leddata.js').write_text(out, encoding='utf-8', newline='\n')
print('src/leddata.js', len(scripts), 'scripts,', len(out), 'characters')
