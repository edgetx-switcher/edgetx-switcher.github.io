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
# and written with 7 digits, as in EdgeTX (LUAI_NUMFFORMAT for LUA_32BITS)
# a decimal given where a whole number is wanted is rounded down, as in EdgeTX (LUA_FLOORN2I 1)
old = 'Yt=function(t){return t.ttisinteger()?t.value:zt(t,0)}'; assert fen.count(old) == 1; fen = fen.replace(old, old.replace('zt(t,0)', 'zt(t,1)'))
old = 't.exports.lua_number2str=function(t){return String(Number(t.toPrecision(14)))}'; assert fen.count(old) == 1
fen = fen.replace(old, r"""t.exports.lua_number2str=function(t){if(t!==t)return"nan";if(!isFinite(t))return t>0?"inf":"-inf";if(0===t)return 1/t<0?"-0":"0";var a=t.toExponential(6).split("e"),x=+a[1];if(x< -4||x>=7)return a[0].replace(/\.?0+$/,"")+"e"+(x<0?"-":"+")+(Math.abs(x)<10?"0":"")+Math.abs(x);var r=t.toFixed(Math.max(0,6-x));return r.indexOf(".")<0?r:r.replace(/\.?0+$/,"")}""")
# plain ASCII: the special characters of its strings written as escapes (some hosts refuse them as they are)
fen = re.sub(r'[^\t\n\x20-\x7e]', lambda m: '\\u%04x' % ord(m.group(0)), fen)
out = """/* written by tools/make_leds.py, do not edit.
   LEDDATA.scripts: the scripts of /SCRIPTS/RGBLED on the EdgeTX SD card (EdgeTX/edgetx-sdcard on GitHub): the code
   unchanged, without its lines of comments. GNU GPL version 2, Copyright (C) EdgeTX.
   LEDDATA.lua(): the Lua engine Fengari (fengari-web 0.1.4, MIT licence, Copyright (c) Benoit Giannangeli, Daurnimator),
   read only when a script has to run. It is given neither the page nor the network. Changed in four places, as in EdgeTX:
   decimals are kept on 32 bits, written with 7 digits, and rounded down where a whole number is wanted. */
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
