/* seeded cases for the links between buttons and channels (src/links.js): a random buttons file, a model, and every
   control linked to a channel of its own. Used by test/channels.js (engine) and tools/oracle/links.js (firmware). */
'use strict';
const fs = require('fs'), {FIXT} = require('./paths.js');
const U = require('../src/core.js'), LK = require('../src/links.js'), MODEL = require('../src/model.js'), ED = require('../src/modeledit.js'), Y = require('../src/etxyaml.js');
const rd = (f) => fs.readFileSync(FIXT + f, 'latin1');
const BASE = rd('tinywhoop_20261213.yml'), RADIO = rd('radio_20261213.yml');
const objOf = (t) => Y.obj(Y.parse(t).root) || {};
const arr = (x) => Array.isArray(x) ? x : Object.values(x || {});
/* the model with only the sticks and the arming channel, so that channels are free */
const BARE = (() => { const o = objOf(BASE), r = ED.apply(BASE, [], {sections:{mixData:arr(o.mixData).filter(x => +x.destCh < 5)}}); if (!r.ok) throw new Error(JSON.stringify(r.issues)); return r.text; })();
function make(seed0, o){
  o = o || {}; let seed = seed0 >>> 0; const rnd = (n) => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return (seed >>> 8) % n; }, val = () => rnd(3) ? rnd(201) - 100 : [-100, -99, -1, 0, 1, 50, 99, 100][rnd(8)];
  let g = 3; const FREE = [...Array(64).keys()].map(i => i + 1).filter(i => !(objOf(BASE).logicalSw || {})[i - 1]), L = () => 'L' + String(FREE.shift()).padStart(2, '0');
  const T = [];
  for (let p = 0; p < 1 + rnd(2); p++){
    T.push('', '[PAGE]', 'NAME = P' + (p + 1));
    const cut = [[[1, 2, 3], [4, 5, 6]], [[1, 2, 3, 4, 5, 6]], [[1, 2], [3], [4], [5, 6]], [[1], [2], [3], [4, 5, 6]]][rnd(4)];
    for (const sws of cut){
      const single = sws.length === 1, type = single ? '' : ['RADIO', 'EXCLUSIVE'][rnd(2)], gv = g <= 12 && !rnd(3), G = gv ? g++ : 0, off = val();
      if (type) T.push('GROUP = ' + sws.map(n => 'SW' + n).join(' ') + ' : ' + type);
      for (const n of sws) T.push('SW' + n + ' = a' + n + ', B' + p + n + ', ' + (gv ? 'GV' + G + '=' + val() + (type === 'RADIO' ? '' : '/' + off) : L()) + ', GREEN');
    }
  }
  const text = T.join('\r\n') + '\r\n', cfg = U.parse(text), un = LK.units(cfg, U);
  let y = BARE; const pl = MODEL.plan(cfg, U, y, {radioYml:RADIO}); y = MODEL.apply(y, pl.changes);
  const free = LK.propose(un, objOf(y)), links = [];
  const mix = arr(objOf(y).mixData);
  for (const u of un){ const c = free.get(u.id); if (c === undefined) continue; const v = LK.kindOf(u) === 'gv' ? LK.defaults(u) : {values:u.states.map(val), none:LK.hasNone(u) ? val() : null};
    const add = LK.lines(u, c, v, u.states[0].label); mix.push(...add); links.push({u, ch:c, v, add}); }
  mix.sort((a, b) => a.destCh - b.destCh);
  const r = ED.apply(y, [], {sections:{mixData:mix}}); if (!r.ok) throw new Error('seed ' + seed0 + ' ' + JSON.stringify(r.issues));
  return {text, cfg, un, model:r.text, links};
}
module.exports = {make, BARE, BASE, RADIO, objOf, arr, U, LK, MODEL, ED, Y};
