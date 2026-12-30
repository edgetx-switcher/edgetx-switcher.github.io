// The languages of the interface: src/lang/keys.json follows the sources; each pack says every text, with the same marks {x}, the same spaces at its ends, the same
// keys of its lists (KEY:words|KEY:words), in its own alphabet; the packs put in the page are read back whole; what a reader of Arabic sees of a run of Latin letters.
const fs = require('fs'), path = require('path'), assert = require('assert'), {execFileSync} = require('child_process'), ROOT = path.join(__dirname, '..'), DIR = path.join(ROOT, 'src', 'lang');
const flat = require('../tools/lang_keys.js'), keys = JSON.parse(fs.readFileSync(path.join(DIR, 'keys.json'), 'utf8')), G = ['ui', 'ph', 'msg', 'col'];
for (const g of G){ const now = Object.fromEntries(Object.entries(flat[g]).map(([k, v]) => [k, v[1]])); assert.deepStrictEqual(keys[g], now, 'src/lang/keys.json is late: node tools/lang_keys.js'); }
const marks = (s) => (s.match(/\{\w+\}/g) || []).sort().join(), ends = (s) => [/^ /.test(s), / $/.test(s)].join(), list = (s) => /^[A-Za-z_0-9]+:[^|]+\|[A-Za-z_0-9]+:/.test(s) ? s.split('|').map(x => x.split(':')[0]).join() : '';
/* the only texts that stay as they are in a language with other letters: names, flight modes, words that pilots read in English */
const KEEP = new Set(['USB Storage (SD)', "Acro", "Airmode", "Android (Chrome)", "App mode", "Armed", "Autotune", "Cinewhoop (Betaflight)", "Circle", "Disarm: {how}", "Disarmed", "Drift", "EdgeTX Switcher", "EdgeTX Switcher Config", "Expo", "Failsafe", "Footer", "Headfree", "Horizon", "Pre-arm", "QHover (VTOL)", "QLand (VTOL)", "QLoiter (VTOL)", "QStabilize (VTOL)", "Rate", "Shift", "Simple", "Sport", "Stabilize", "Tinywhoop (Betaflight)", "links", "{name} · EdgeTX {ver}", "“Telemetry failure”"]);
const ABC = {ru:/[а-яё]/i, ja:/[ぁ-んァ-ヶ一-龥]/, ko:/[가-힣]/, zh:/[一-龥]/, ar:/[ء-ي]/}, codes = 'es de it pt nl pl id ru ja ko zh ar'.split(' '); let n = 0;
assert.deepStrictEqual(fs.readdirSync(DIR).filter(f => /^..\.json$/.test(f)).sort(), codes.map(l => l + '.json').sort(), 'the packs');
for (const l of codes){
  const p = JSON.parse(fs.readFileSync(path.join(DIR, l + '.json'), 'utf8')); let same = 0, all = 0;
  for (const g of G){
    assert.deepStrictEqual(Object.keys(p[g]).sort(), Object.keys(keys[g]).sort(), l + ' ' + g + ': the same texts');
    for (const [k, e] of Object.entries(keys[g])){
      const v = p[g][k], at = l + ' ' + g + ' ' + k + ': ' + v; n++; assert.ok(typeof v === 'string' && (v.trim() || !e.trim()), at + ' (empty)'); assert.strictEqual(marks(v), marks(e), at + ' (marks)'); assert.strictEqual(list(v), list(e), at + ' (keys of the list)');
      if (!['ja', 'zh'].includes(l)) assert.strictEqual(ends(v), ends(e), at + ' (space at an end)'); assert.ok(!/^[a-z]+[A-Z]\w*$/.test(v) || v === e, at + ' (a name, not a text)'); assert.ok(!/<\/?[a-z]/.test(v.replace(/<name>|<nom>/g, '')) || /<\/?[a-z]/.test(e), at + ' (tag)');
      if (ABC[l] && v === e && /[a-z]{3}/.test(e.replace(/\{\w+\}/g, ''))) assert.ok(KEEP.has(e), at + ' (still in English)');
      if (/[a-z]{4}/.test(e) && e.length > 24){ all++; if (v === e || (ABC[l] && !ABC[l].test(v))) same++; }
    }
  }
  assert.ok(same / all < .02, l + ': ' + same + ' long texts of ' + all + ' are still in English');
}
/* read back from the page, as the browser does */
const html = fs.readFileSync(path.join(ROOT, 'dist', 'index.html'), 'utf8'), at = html.indexOf('const LANG_KEYS = '), end = html.indexOf('\n', html.indexOf('ar:', html.indexOf('const LANG_PACKS = ', at)) - 1), vm = require('vm'), ctx = {navigator:{languages:['pt-BR', 'en']}, console}; vm.createContext(ctx);
const js = html.slice(at, html.indexOf('};\n', html.indexOf('const LANG_PACKS = ', at)) + 3); vm.runInContext(js + fs.readFileSync(path.join(ROOT, 'src', 'i18n.js'), 'utf8') + ';globalThis.O = {I18N, UI_TEXT, LANG_KEYS};', ctx); const {I18N, UI_TEXT, LANG_KEYS} = ctx.O;
for (const l of codes){ I18N.set(l); const p = JSON.parse(fs.readFileSync(path.join(DIR, l + '.json'), 'utf8')); let k = 0; for (const [q, v] of Object.entries(p.ui)){ if (v && v !== keys.ui[q]){ assert.strictEqual(UI_TEXT[l][q], v, l + ' ' + q + ' in the page'); k++; } } assert.ok(k > 1500, l + ': ' + k); for (const q of LANG_KEYS.ph){ const [f, e] = q.split('\u0001'); assert.strictEqual(I18N.pair([f, e]), p.ph[e + ' | ' + f], l + ' ' + e); } }
assert.strictEqual(I18N.device(), 'pt', 'the language of the device'); I18N.set('xx'); assert.strictEqual(I18N.L, 'en', 'an unknown language: English'); I18N.set('fr'); assert.strictEqual(I18N.pair(['Mode tortue', 'Turtle mode']), 'Mode tortue');
console.log('lang OK: %d texts in %d languages', n, codes.length + 2);
