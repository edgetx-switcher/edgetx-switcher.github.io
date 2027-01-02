/* What the page « Announcements » does with the text and with the sound, without the screen and without the engine:
   how a text is read aloud (numbers, names of our radios), its pauses, the choice of the examples of a voice, the setting of a take. */
const VOXTEXT = (() => {
  /* the languages that have an engine. word: said before every text then cut off, so that the first sound of a short word is whole */
  const HF = 'https://huggingface.co/', HAEX = {base:HF + 'haex-space/pocket-tts-sherpa-onnx/resolve/main/'}, SIX = ['encoder.onnx', 'text_conditioner.onnx', 'lm_main.int8.onnx', 'lm_flow.int8.onnx', 'decoder.int8.onnx', 'vocab.json', 'token_scores.json'];
  const six = (l, word, sums, size) => ({lang:l, word, id:l + '-1', base:HAEX.base + l + '/', files:SIX.map((f, i) => [f, sums[i]]), size});
  const ENGINES = {
    fr:{lang:'fr', word:'Attention.', id:'fr-1', base:HF + 'Duf-1/pocket-tts-sherpa-onnx/resolve/main/', files:[['pocket-french-int8.tar.bz2', 'e8ade9d1043dfec6e5d0e85770171cf5363d2def53196e9c19dbb1624095f9ef']], size:85977560},
    en:six('en', 'Attention.', ['e8f2f6d301ffb96e398b138a7dc6d3038622d236044636b73d920bab85890260', '0b84e837d7bfaf2c896627b03e3f080320309f37f4fc7df7698c644f7ba5e6b1', 'bfc0c7e7e3d72864fa3bb2ee499f62f21ddc1474b885f5f3ca570f8be73e787e', '8d627d235c44a597da908e1085ebe241cbbe358964c502c5a5063d18851a5529', '12b0857402d31aead94df19d6783b4350d1f740e811f3a3202c70ad89ae11eea', '6fb646346cf931016f70c4921aab0900ce7a304b893cb02135c74e294abfea01', '5be2f278caf9b9800741f0fd82bff677f4943ec764c356f907213434b622d958'], 198291829),
    de:six('de', 'Achtung.', ['c5a02b66a1720396da7edeb252aa3080603e4b079b87c5e2ffcb74c95aba2912', 'de27b06fcd3901d50fdd95d669ba7a59e8311e4dba4120635eca3f3a898871b7', '3d5e9cd303ecd26fc75b91e2766bce6de3d274d397d3ee9a392f6299366681ef', '2b0eb8381c49672ac1050c50221db02033b5dc6c346ab45c67bd05344257f06c', '3fe868810d66fa0c26bb3ae0d5ee65cae83028c0fe83398bcf3d96478f68083b', 'c78ab36f541fdf5971472ca589a4619a3173522680b2fd58d34c5dd443f214fc', 'cd446b01d12e68f951757bdc703fc96c31ecefa0b186b4adf569a74c571161a6'], 165000000),
    es:six('es', 'Atención.', ['59297cc3c56f6ba86f3fa8a5559787ebe3b3908610f6c57233e76cb9f1487acf', 'd6b0f7600ded387b6289d2034d937765fb2a9ca63745d83ec98144efc4eea3bd', '9b020318976e0437bcc78ad0f4a49bf1de6e6e2193c6b0380398038601f9a270', '4cc630a8fc1d28e3b432349e492f5f81696aab88b1067b5282b15427fde19efe', '309efd11b65c58cd176e554d09241f3e2c9aaabd8cbf74b8f01bdd3ec8f7d8e5', '34cce5b2a942b69c43f5c8787fe2f9b01e5389c4dbbf69700ee3a10397313e48', '562bc5a4c45aca4322361f9c5c6126ba8eb715e09121d397d8381b51518fda6f'], 165000000),
    it:six('it', 'Attenzione.', ['e31b6d1b10d6d459e85c0b5b3f029550a49eac098d22c544c439e7930c01f38a', '5cbccc5923b4b0ee4feba09fafe6cef2730ec2c4ee5e60e2ff7fe796021dd575', 'f43ce4d823471095a7bd6d9dcfcceb46145ea96b0f2b85b7d668f15816965055', '21b2bec2f9ae4323fc545a0c7ffb274bdfa925a699fd304ed03aba53e4ca9129', 'f120bc5cddca9514c511f128786f5d9e6e6893b067faae5e30f5b2bd5643aa03', 'ff2a1d04028a17555fd22dbe11f9436abb9b8ef459d8e06c88d3592907390f7f', '541fc0c8c90d0939af483037c6879f8c1acdb41e828a0f5a7343b0e246199112'], 165000000),
    pt:six('pt', 'Atenção.', ['c19b6902d9bd2d75882a73c795a8bfc46163c3643290823e9467c95a613ab4b9', '0e046165bd63f24f9f1a0256bc2ba5f5ace1c9e26a51546ec218edea73834a3f', '119e5ce926cadc273508565143c86a7a9cd86450fa99cad6a37a79ba50f9db02', '53c50fc75f892687920c316513715bfbefbdb3b7642786e287c7971df53edb26', '691f89f074585c828914cecd5396e30e0e2a14dbfa4890bd1b5806d303daeb4e', '5e120081545989d27ec490445adca4547508b5db9e88cefcdc4779fddbce54bc', '3f899883e9e9eed09baf8de39c545837f3c7be80d396b148743fbf38580c8192'], 165000000)
  };
  /* ---------- numbers in words ---------- */
  const W = {
    fr:{u:'zéro un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize'.split(' '), t:'x x vingt trente quarante cinquante soixante'.split(' '), dec:'virgule', neg:'moins'},
    en:{u:'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), t:'x x twenty thirty forty fifty sixty seventy eighty ninety'.split(' '), dec:'point', neg:'minus'},
    de:{u:'null eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn'.split(' '), t:'x x zwanzig dreißig vierzig fünfzig sechzig siebzig achtzig neunzig'.split(' '), dec:'Komma', neg:'minus'},
    es:{u:'cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve'.split(' '), t:'x x x treinta cuarenta cincuenta sesenta setenta ochenta noventa'.split(' '), h:'x ciento doscientos trescientos cuatrocientos quinientos seiscientos setecientos ochocientos novecientos'.split(' '), dec:'coma', neg:'menos'},
    it:{u:'zero uno due tre quattro cinque sei sette otto nove dieci undici dodici tredici quattordici quindici sedici diciassette diciotto diciannove'.split(' '), t:'x x venti trenta quaranta cinquanta sessanta settanta ottanta novanta'.split(' '), dec:'virgola', neg:'meno'},
    pt:{u:'zero um dois três quatro cinco seis sete oito nove dez onze doze treze catorze quinze dezasseis dezassete dezoito dezanove'.split(' '), t:'x x vinte trinta quarenta cinquenta sessenta setenta oitenta noventa'.split(' '), h:'x cento duzentos trezentos quatrocentos quinhentos seiscentos setecentos oitocentos novecentos'.split(' '), dec:'vírgula', neg:'menos'}
  };
  function num(n, l){
    const w = W[l], u = w.u, a = Math.floor(n / 10), b = n % 10, h = Math.floor(n / 100), r = n % 100, k = Math.floor(n / 1000), q = n % 1000;
    if (n >= 1000000) return String(n).split('').map(x => u[+x]).join(' ');
    if (n >= 1000) return l === 'fr' ? (k > 1 ? num(k, l).replace(/(cent|vingt)s$/, '$1') + ' ' : '') + 'mille' + (q ? ' ' + num(q, l) : '') : l === 'en' ? num(k, l) + ' thousand' + (q ? (q < 100 ? ' and ' : ' ') + num(q, l) : '') : l === 'de' ? (k === 1 ? 'ein' : num(k, l)) + 'tausend' + (q ? num(q, l) : '')
      : l === 'es' ? (k > 1 ? num(k, l).replace(/uno$/, 'ún') + ' ' : '') + 'mil' + (q ? ' ' + num(q, l) : '') : l === 'it' ? (k === 1 ? 'mille' : num(k, l) + 'mila') + (q ? num(q, l) : '') : (k > 1 ? num(k, l) + ' ' : '') + 'mil' + (q ? (q < 100 || !(q % 100) ? ' e ' : ' ') + num(q, l) : '');
    if (n >= 100) return l === 'fr' ? (h > 1 ? u[h] + ' ' : '') + 'cent' + (r ? ' ' + num(r, l) : h > 1 ? 's' : '') : l === 'en' ? u[h] + ' hundred' + (r ? ' and ' + num(r, l) : '') : l === 'de' ? (h === 1 ? 'ein' : u[h]) + 'hundert' + (r ? num(r, l) : '')
      : l === 'it' ? (h > 1 ? u[h] : '') + 'cento' + (r ? num(r, l) : '') : n === 100 ? (l === 'es' ? 'cien' : 'cem') : w.h[h] + (r ? (l === 'pt' ? ' e ' : ' ') + num(r, l) : '');
    if (n < u.length) return u[n];
    if (l === 'fr'){ if (n < 20) return 'dix-' + u[b]; if (a === 7 || a === 9) return (a === 7 ? 'soixante' : 'quatre-vingt') + (n === 71 ? ' et ' : '-') + num(10 + b, l); if (a === 8) return 'quatre-vingt' + (b ? '-' + u[b] : 's'); return w.t[a] + (b === 1 ? ' et un' : b ? '-' + u[b] : ''); }
    if (l === 'de') return (b ? (b === 1 ? 'ein' : u[b]) + 'und' : '') + w.t[a]; if (l === 'it') return (b === 1 || b === 8 ? w.t[a].slice(0, -1) : w.t[a]) + (b === 3 ? 'tré' : b ? u[b] : '');
    return w.t[a] + (b ? (l === 'en' ? '-' : l === 'es' ? ' y ' : ' e ') + u[b] : '');
  }
  const UNIT = {fr:{'%':'pour cent', V:'volts', mAh:'milliampères-heure', mW:'milliwatts', m:'mètres', km:'kilomètres', s:'secondes', min:'minutes', '°':'degrés', dB:'décibels', A:'ampères'}, en:{'%':'percent', V:'volts', mAh:'milliamp hours', mW:'milliwatts', m:'meters', km:'kilometers', s:'seconds', min:'minutes', '°':'degrees', dB:'decibels', A:'amps'}, de:{'%':'Prozent', V:'Volt', mAh:'Milliamperestunden', mW:'Milliwatt', m:'Meter', km:'Kilometer', s:'Sekunden', min:'Minuten', '°':'Grad', dB:'Dezibel', A:'Ampere'},
    es:{'%':'por ciento', V:'voltios', mAh:'miliamperios hora', mW:'milivatios', m:'metros', km:'kilómetros', s:'segundos', min:'minutos', '°':'grados', dB:'decibelios', A:'amperios'}, it:{'%':'per cento', V:'volt', mAh:'milliampere ora', mW:'milliwatt', m:'metri', km:'chilometri', s:'secondi', min:'minuti', '°':'gradi', dB:'decibel', A:'ampere'}, pt:{'%':'por cento', V:'volts', mAh:'miliamperes hora', mW:'miliwatts', m:'metros', km:'quilómetros', s:'segundos', min:'minutos', '°':'graus', dB:'decibéis', A:'amperes'}};
  /* ---------- names of our radios and aircraft, written as they are said ---------- */
  const SAID = {fr:{}, en:{}, de:{}, es:{}, it:{}, pt:{}};
  const LETTERS = {fr:{A:'a', B:'bé', C:'cé', D:'dé', E:'e', F:'effe', G:'gé', H:'ache', I:'i', J:'ji', K:'ka', L:'elle', M:'emme', N:'enne', O:'o', P:'pé', Q:'cu', R:'erre', S:'esse', T:'té', U:'u', V:'vé', W:'double vé', X:'ixe', Y:'i grec', Z:'zède'}};
  const SPELL = new Set('OSD GPS RTH VTX VRX LED FPV PID ESC BEC SD USB RC TX RX HD CH SW DVR IMU PPM'.split(' '));
  Object.assign(SAID.fr, {airmode:'ermode', 'on':'onne', failsafe:'féil séife', 'fail-safe':'féil séife', leds:'lèdes', led:'lède', elrs:'i elle erre esse', rates:'réïtes', acro:'akro', throttle:'srotole', launch:'lonche', control:'controle', race:'réïsse'});
  /* the text as it will be read: numbers, units, names; a pause is « / », a comma or two spaces; a word in capitals is stressed and stays so */
  function reading(s, l){
    let t = ' ' + String(s || '').replace(/[\r\n\t]+/g, ' / ').replace(/(\D),|,(?!\d)/g, '$1 / ').replace(/\s*(?:\/|\s{2,})[\s\/]*/g, ' / ').replace(/["«»“”()[\]<>{}*_|\\]/g, ' ') + ' ';
    const unit = Object.keys(UNIT[l]).sort((a, b) => b.length - a.length).join('|');
    t = t.replace(new RegExp('(\\d)\\s?(' + unit + ')(?![\\p{L}\\d])', 'gu'), (_, a, b) => a + ' ' + UNIT[l][b]).replace(/(\p{L})(\d)/gu, '$1 $2').replace(/(\d)(\p{L})/gu, '$1 $2');
    t = t.replace(/(^|\s)[-−](\d)/g, (_, a, b) => a + W[l].neg + ' ' + b).replace(/(\d+)[.,](\d+)/g, (_, a, b) => num(+a, l) + ' ' + W[l].dec + ' ' + (b.length > 2 || b[0] === '0' ? [...b].map(x => num(+x, l)).join(' ') : num(+b, l))).replace(/\d+/g, (x) => x.length > 1 && x[0] === '0' ? [...x].map(y => num(+y, l)).join(' ') : num(+x, l)).replace(/%/g, ' ' + UNIT[l]['%'] + ' ');
    t = t.replace(/[\p{L}][\p{L}'’-]*/gu, (w) => { const q = SAID[l][w.toLowerCase()]; if (q) return q; if (SPELL.has(w) && LETTERS[l]) return [...w].map(x => LETTERS[l][x]).join(' '); return w; });
    return t.replace(/\s*\/\s*/g, ' / ').replace(/\s+/g, ' ').replace(/^[\s\/]+|[\s\/]+$/g, '').replace(/ ([.,!?;:])/g, '$1');
  }
  /* a name of announcement, as it is said: written in small letters, its initials are still initials (osd_1) */
  const named = (s, l) => reading(String(s || '').replace(/_+/g, ' ').replace(/\p{L}+/gu, w => SPELL.has(w.toUpperCase()) ? w.toUpperCase() : w), l);
  /* what the engine is given: the word cut off afterwards, then the pieces between the pauses, each ended by a comma (the engine is silent there) */
  function script(read, l){
    const parts = read.split('/').map(x => x.replace(/[;:,.]+/g, ' ').replace(/\s+/g, ' ').trim()).filter(x => /[\p{L}]/u.test(x)); if (!parts.length) return null;
    const end = /[!?]\s*$/.exec(read), b = parts.join(', '); return {text:ENGINES[l].word + ' ' + b[0].toUpperCase() + b.slice(1).replace(/\s*[!?]+$/, '') + (end ? ' '.repeat(l === 'fr' ? 1 : 0) + end[0].trim() : '.'), n:parts.length};
  }
  /* ---------- sound: always one channel of numbers between -1 and 1 ---------- */
  const SR = 24000, rms = (x, a, b) => { let s = 0; for (let i = a; i < b; i++) s += x[i] * x[i]; return Math.sqrt(s / Math.max(1, b - a)); };
  function env(x, sr){ const n = Math.round(sr / 100), o = new Float32Array(Math.floor(x.length / n)); for (let i = 0; i < o.length; i++) o[i] = rms(x, i * n, i * n + n); return {n, o, top:o.reduce((a, b) => Math.max(a, b), 0)}; }
  function trim(x, sr, m){ const e = env(x, sr), lim = e.top * .01; let a = 0, b = e.o.length - 1; while (a < b && e.o[a] < lim) a++; while (b > a && e.o[b] < lim) b--; const k = m === undefined ? 3 : m; return x.slice(Math.max(0, (a - k) * e.n), Math.min(x.length, (b + 1 + k) * e.n)); }
  /* the pieces of speech between silences of 120 ms or more */
  function pieces(x, sr){ const e = env(x, sr), v = [...e.o].map(y => y > e.top * .02), out = []; let i = 0; while (i < v.length){ if (!v[i]){ i++; continue; } let j = i; while (j < v.length && v.slice(j, j + 12).includes(true)) j++; if (j - i > 8) out.push(x.slice(Math.max(0, (i - 3) * e.n), Math.min(x.length, (j + 3) * e.n))); i = j; } return out; }
  /* a take of the engine: the first word cut off, the n pieces between the pauses; null when they cannot be told apart */
  function cut(x, n){ if (!x.length) return null; const p = pieces(x, SR); if (p.length !== n + 1) return null; const q = p.slice(1); return q.every(y => y.length > SR * .12) ? q : null; }
  function resample(x, a, b){   /* windowed sinc, cut at the lower of the two rates */
    if (a === b) return Float32Array.from(x); const r = a / b, n = Math.max(1, Math.round(x.length / r)), o = new Float32Array(n), c = Math.min(1, b / a) * .97, h = Math.ceil(16 / c);
    for (let i = 0; i < n; i++){ const p = i * r, k = Math.floor(p); let s = 0, g = 0; for (let j = k - h + 1; j <= k + h; j++){ const d = p - j, y = Math.PI * d * c, w = Math.abs(d) >= h ? 0 : (d ? Math.sin(y) / y : 1) * (.5 + .5 * Math.cos(Math.PI * d / h)); g += w; if (j >= 0 && j < x.length) s += x[j] * w; } o[i] = s / g; }
    return o;
  }
  /* longer or shorter without changing the pitch: pieces of 40 ms put back where they fit best (WSOLA) */
  function stretch(x, k, sr){
    if (Math.abs(k - 1) < .005) return Float32Array.from(x); const N = Math.round(sr * .04) & ~1, H = N / 2, S = Math.round(sr * .012), n = Math.round(x.length * k), o = new Float32Array(n + N), w = new Float32Array(N); for (let i = 0; i < N; i++) w[i] = .5 - .5 * Math.cos(2 * Math.PI * i / N);
    const at = (i) => i >= 0 && i < x.length ? x[i] : 0; let prev = 0;
    for (let q = 0; q < n; q += H){ const t = Math.round(q / k); let p = t; if (q){ let best = -1e9; for (let d = -S; d <= S; d++){ let s = 0, e = 1e-9; for (let i = 0; i < H; i += 3){ const a = at(t + d + i); s += a * at(prev + H + i); e += a * a; } s /= Math.sqrt(e); if (s > best){ best = s; p = t + d; } } } for (let i = 0; i < N; i++) o[q + i] += at(p + i) * (q || i >= H ? w[i] : 1); prev = p; }
    return o.slice(0, n);
  }
  /* pitch of a voice, in Hz (0: none found) */
  function pitch(x, sr){ const n = Math.round(sr * .04), out = []; for (let i = 0; i + 2 * n < x.length; i += n){ if (rms(x, i, i + n) < .02) continue; let best = 0, z = 1e-9; const lo = Math.round(sr / 350), v = []; for (let j = 0; j < n; j += 2) z += x[i + j] * x[i + j]; for (let d = lo; d < sr / 65; d++){ let s = 0, e = 1e-9; for (let j = 0; j < n; j += 2){ const q = x[i + j + d] || 0; s += x[i + j] * q; e += q * q; } s /= Math.sqrt(e * z); v.push(s); if (s > best) best = s; } if (best < .5) continue;
    /* the first peak nearly as high as the highest: the later ones are its multiples */
    for (let k = 1; k + 1 < v.length; k++) if (v[k] > best * .88 && v[k] >= v[k - 1] && v[k] >= v[k + 1]){ out.push(sr / (lo + k)); break; } } out.sort((a, b) => a - b); return out.length ? out[out.length >> 1] : 0; }
  /* a take, set: pause (ms), pitch and speed (%), loudness (dB) → what the radio plays, 32 kHz */
  const PLAIN = {pause:150, pitch:0, speed:0, gain:0}, LEVEL = .12;
  function set(parts, o, level){
    const gap = Math.round(SR * o.pause / 1000), q = parts.map((x, i) => trim(x, SR, 1)), n = q.reduce((a, b) => a + b.length, 0) + gap * (q.length - 1), x = new Float32Array(n); let p = 0; for (const y of q){ const f = Math.min(y.length >> 1, 120); for (let i = 0; i < f; i++){ y[i] *= i / f; y[y.length - 1 - i] *= i / f; } x.set(y, p); p += y.length + gap; }
    const up = 1 + o.pitch / 100, y = resample(stretch(x, up / (1 + o.speed / 100), SR), Math.round(SR * up), 32000), pad = 640, out = new Float32Array(y.length + 2 * pad), e = env(y, 32000), on = [...e.o].filter(v => v > e.top * .1), r = Math.sqrt(on.reduce((a, b) => a + b * b, 0) / Math.max(1, on.length)) || 1, g = (level || LEVEL) * 10 ** (o.gain / 20) / r;
    for (let i = 0; i < y.length; i++){ const v = y[i] * g, a = Math.abs(v); out[pad + i] = a < .8 ? v : Math.sign(v) * (.8 + .19 * Math.tanh((a - .8) / .19)); } return out;   /* too loud: rounded, never cut flat */
  }
  const loud = (x, sr) => { const e = env(x, sr), on = [...e.o].filter(v => v > e.top * .1); return Math.sqrt(on.reduce((a, b) => a + b * b, 0) / Math.max(1, on.length)); };
  /* ---------- a part of another announcement kept as it is ---------- */
  /* the words of a reading, with their places in it; the signs of a pause are no words */
  const words = (r) => [...String(r).matchAll(/[^\s\/]+/g)].filter(m => /[\p{L}\d]/u.test(m[0])).map(m => ({w:m[0], i:m.index, j:m.index + m[0].length, k:m[0].toLowerCase().replace(/[^\p{L}\d'’-]/gu, '')}));
  /* the longest run of words the two texts share: {a, b, s} (words a to b of the first, from word s of the second), or null */
  function common(r1, r2){ const p = words(r1), q = words(r2); let best = null; for (let a = 0; a < p.length; a++) for (let s = 0; s < q.length; s++){ let n = 0; while (a + n < p.length && s + n < q.length && p[a + n].k === q[s + n].k) n++; if (n && (!best || n > best.b - best.a + 1)) best = {a, b:a + n - 1, s}; } return best; }
  /* where the words a to b of r1 are in r2 (number of the first word), or -1 */
  function within(r1, a, b, r2){ const p = words(r1).slice(a, b + 1), q = words(r2); if (!p.length) return -1; for (let s = 0; s + p.length <= q.length; s++) if (p.every((x, i) => x.k === q[s + i].k)) return s; return -1; }
  /* a reading cut around its words a to b: before, kept, after; what the engine says (a silence at each cut) and the number of its pieces in each; pause: a pause is written at that cut */
  function around(r, a, b, l){
    const q = words(r), i = q[a].i, j = q[b].j, p = [r.slice(0, i), r.slice(i, j), r.slice(j)], n = p.map(x => { const o = script(x, l); return o ? o.n : 0; }), all = script([p[0], p[1], p[2].replace(/^[\s!?.]+$/, '')].filter((x, k) => n[k]).join(' / ') + (/[!?]\s*$/.exec(r) || [''])[0], l);
    return {n, text:all.text, total:n[0] + n[1] + n[2], pause:[/\/\s*$/.test(p[0]), /^[^\p{L}\d]*\//u.test(p[2])]};
  }
  /* what the ear tells two sounds apart by, every 10 ms: 13 numbers, without the colour of the whole recording */
  const HOP = 240, WIN = 600, NF = 1024; let MEL = null, COS = null;
  function fft(re, im){ const n = re.length; for (let i = 1, j = 0; i < n; i++){ let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j){ let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
    for (let L = 2; L <= n; L <<= 1){ const g = -2 * Math.PI / L; for (let k = 0; k < L / 2; k++){ const c = Math.cos(g * k), d = Math.sin(g * k); for (let i = k; i < n; i += L){ const j = i + L / 2, x = re[j] * c - im[j] * d, y = re[j] * d + im[j] * c; re[j] = re[i] - x; im[j] = im[i] - y; re[i] += x; im[i] += y; } } } }
  function traits(x){
    if (!MEL){ const m = (f) => 2595 * Math.log10(1 + f / 700), lo = m(80), st = (m(8000) - lo) / 29; MEL = Array.from({length:28}, (_, i) => Array.from({length:NF / 2 + 1}, (_, k) => { const f = m(k * SR / NF); return Math.max(0, 1 - Math.abs(f - lo - st * (i + 1)) / st); })); COS = Array.from({length:13}, (_, c) => Array.from({length:28}, (_, i) => Math.sqrt((c ? 2 : 1) / 28) * Math.cos(Math.PI * c * (i + .5) / 28) * (c ? 1 : .6))); }
    const n = Math.floor(x.length / HOP) + 1, out = [];
    for (let i = 0; i < n; i++){ const re = new Float64Array(NF), im = new Float64Array(NF); for (let k = 0; k < WIN; k++) re[k] = (x[i * HOP + k - WIN / 2] || 0) * (.5 - .5 * Math.cos(2 * Math.PI * k / (WIN - 1))); fft(re, im); out.push(MEL.map(w => { let s = 0; for (let k = 0; k < w.length; k++) if (w[k]) s += w[k] * (re[k] * re[k] + im[k] * im[k]); return s; })); }
    const top = Math.max(...out.map(v => v.reduce((a, b) => a + b, 0))) / 28 * 1e-4 + 1e-12, f = out.map(v => { const g = v.map(y => Math.log(y + top)); return COS.map(c => c.reduce((a, y, i) => a + y * g[i], 0)); }), mid = COS.map((_, c) => f.reduce((a, v) => a + v[c], 0) / f.length);
    return f.map(v => v.map((y, c) => y - mid[c]));
  }
  /* two sounds laid along each other: for every 10 ms of a, the first and the last 10 ms of x it goes with */
  function along(a, x){
    const A = traits(a), S = traits(x), n = A.length, m = S.length, C = [new Float64Array(m + 1).fill(1e9)], K = [new Uint8Array(m + 1)]; C[0][0] = 0;
    for (let i = 1; i <= n; i++){ const c = C[i] = new Float64Array(m + 1).fill(1e9), p = C[i - 1], k = K[i] = new Uint8Array(m + 1); for (let j = 1; j <= m; j++){ let d = 0; for (let q = 0; q < 13; q++){ const e = A[i - 1][q] - S[j - 1][q]; d += e * e; } d = Math.sqrt(d); const u = p[j - 1] + d, v = p[j] + d * .9, w = c[j - 1] + d * .9; if (u <= v && u <= w) c[j] = u; else if (v <= w){ c[j] = v; k[j] = 1; } else { c[j] = w; k[j] = 2; } } }
    const at = new Array(n).fill(null); for (let i = n, j = m; i && j;){ const k = K[i][j]; at[i - 1] = at[i - 1] ? [j - 1, at[i - 1][1]] : [j - 1, j - 1]; if (k !== 2) i--; if (k !== 1) j--; } return at;
  }
  /* the two cuts (seconds) in the sound x, from the same text said by the engine with a silence at each cut */
  function align(groups, x){
    const at = along(joined(groups.flat()), x), n = at.length, len = (g) => g.reduce((a, y) => a + y.length, 0) / HOP, edge = (u) => { const k = Math.min(n - 1, Math.max(1, Math.round(u))); return ((at[k - 1] || [0, 0])[1] + (at[k] || at[k - 1] || [0, 0])[0] + 1) / 2 * HOP / SR; };
    return [groups[0].length ? edge(len(groups[0])) : null, groups[2].length ? edge(len(groups[0]) + len(groups[1])) : null];
  }
  /* how much of the start of x is missing in a (seconds): the first moment of a goes with a long part of x */
  function lacks(a, x){ const at = along(trim(a, SR, 0), trim(x, SR, 0)); return Math.max((at[0] || [0, 0])[1], (at[1] || [0, 0])[1] - 1, 0) * HOP / SR; }
  /* of several takes of the same piece, those that lost the start of their first word: all the others begin earlier */
  const LOST = .025; function lost(l){ return l.length < 3 ? [] : l.map((a, i) => l.every((x, k) => k === i || lacks(a, x) > LOST) ? i : -1).filter(i => i >= 0); }
  const joined = (l) => { const o = new Float32Array(l.reduce((a, y) => a + y.length, 0)); let p = 0; for (const y of l){ o.set(y, p); p += y.length; } return o; };
  /* the cut moved to the quietest moment close to it, when there is a real one */
  function quiet(x, sr, t){ const n = Math.round(sr / 200), at = (s) => rms(x, Math.max(0, Math.round(s * sr) - n), Math.min(x.length, Math.round(s * sr) + n)), here = at(t); let best = t, low = here; for (let d = -.03; d <= .0301; d += .005){ const v = at(t + d); if (t + d > 0 && t + d < x.length / sr && v < low){ low = v; best = t + d; } } return low < here * .4 ? best : t; }
  const median = (l) => { const v = [...l].sort((a, b) => a - b); return v.length % 2 ? v[v.length >> 1] : (v[v.length / 2 - 1] + v[v.length / 2]) / 2; };
  /* the silence beside a cut (seconds): the announcement had its own pause there */
  function still(x, sr, t, way){ const e = env(x, sr), lim = e.top * .02; let n = 0, i = Math.round(t * 100) - (way < 0 ? 1 : 0); while (i >= 0 && i < e.o.length && e.o[i] < lim){ n++; i += way; } return i < 0 || i >= e.o.length ? 0 : n / 100; }
  /* refs: several times the text of x said by the engine, each [before, kept, after] → {a, b} in seconds, silences left out */
  function seek(refs, x, sr){
    const e = env(x, sr), lim = e.top * .01; let i = 0, j = e.o.length; while (i < j && e.o[i] < lim) i++; while (j > i && e.o[j - 1] < lim) j--; const t0 = i * e.n / sr, t1 = Math.min(x.length, j * e.n) / sr, y = resample(x.slice(Math.round(t0 * sr), Math.round(t1 * sr)), sr, SR), cut = refs.map(g => align(g.map(k => k.map(z => trim(z, SR, 0))), y));
    let a = t0, b = t1; if (cut.length && cut[0][0] !== null) a = quiet(x, sr, t0 + median(cut.map(c => c[0]))); if (cut.length && cut[0][1] !== null) b = quiet(x, sr, t0 + median(cut.map(c => c[1]))); if (b - a < .04) b = Math.min(t1, a + .04);
    const u = Math.round(a * sr), z = x.slice(u, Math.round(b * sr)), f = env(z, sr), m = f.top * .02; let p = 0, q = f.o.length; if (a > t0) while (p < q - 3 && f.o[p] < m) p++; if (b < t1) while (q > p + 3 && f.o[q - 1] < m) q--; const a1 = a + p * f.n / sr, b1 = q === f.o.length ? b : a + q * f.n / sr; return {a:a1, b:b1, t0, t1, still:[still(x, sr, a1, -1), still(x, sr, b1, 1)]};
  }
  /* the announcement: new pieces before, the part kept, new pieces after. The part kept is never changed, only the new ones are set; at is moved by o.from and o.to (ms) */
  function mix(pre, k, post, o, pause){
    const R = 32000, w = k.x.length / R, a = Math.min(Math.max(0, k.a + (o.from || 0) / 1000), w - .03), b = Math.max(a + .03, Math.min(w, k.b + (o.to || 0) / 1000)), seg = k.x.slice(Math.round(a * R), Math.round(b * R)), lv = loud(seg, R), side = (l) => l.length ? set(l, o, lv).slice(640, -640) : new Float32Array(0), L = side(pre), Z = side(post), f = Math.round(R * .006);
    if (a > .0005) for (let i = 0; i < f; i++) seg[i] *= i / f; if (b < w - .0005) for (let i = 0; i < f; i++) seg[seg.length - 1 - i] *= i / f;
    const gap = (i) => new Float32Array(Math.round(R * (pause[i] ? o.pause / 1000 : Math.min(.4, Math.max(.025, (k.still || [0, 0])[i]))))), pad = new Float32Array(640); return joined([pad, L, L.length ? gap(0) : pad.slice(0, 0), seg, Z.length ? gap(1) : pad.slice(0, 0), Z, pad]);
  }
  /* the name of a file: 8 characters, as many as a radio reads in its list of announcements */
  const NAME = 8;
  /* ---------- the voice: the announcements that are most like one another, about ten seconds, one after the other ---------- */
  const MIN = 4, GOOD = 7, MOST = 9.5;
  function voice(list){   /* [{name, x, sr}] → {audio, secs, used, level} or null */
    const q = list.map(a => { const y = trim(resample(a.x, a.sr, SR), SR, 1); return {name:a.name, y, s:y.length / SR, f:pitch(y, SR), l:loud(y, SR)}; }).filter(a => a.s >= .5 && a.s <= 4 && a.l > .005 && a.f); if (!q.length) return null;
    const mid = (k) => { const v = q.map(a => a[k]).sort((a, b) => a - b); return v[v.length >> 1]; }, F0 = mid('f'), L0 = mid('l'); for (const a of q) a.d = Math.abs(Math.log2(a.f / F0)) * 3 + Math.abs(Math.log2(a.l / L0)) * .5 + Math.abs(a.s - 1.4) * .25;
    q.sort((a, b) => a.d - b.d || (a.name < b.name ? -1 : 1)); const use = []; let s = 0; for (const a of q){ if (s + a.s + .2 > MOST) continue; use.push(a); s += a.s + .2; } if (s < MIN) return {secs:s, used:use.map(a => a.name)};
    const gap = SR / 5, n = use.reduce((a, b) => a + b.y.length, 0) + gap * (use.length - 1) + 1920, x = new Float32Array(n); let p = 0; for (const a of use){ const g = L0 / a.l; for (let i = 0; i < a.y.length; i++) x[p + i] = a.y[i] * g; p += a.y.length + gap; }
    return {audio:x, secs:s, used:use.map(a => a.name), level:L0};
  }
  return {ENGINES, SAID, num, reading, script, cut, pieces, trim, resample, stretch, pitch, set, loud, voice, words, common, within, around, seek, mix, lost, lacks, named, NAME, PLAIN, SR, MIN, GOOD};
})();
if (typeof module !== 'undefined') module.exports = VOXTEXT;
