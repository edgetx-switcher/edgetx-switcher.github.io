/* links between the buttons and the channels (src/links.js): the lines written give exactly the values asked, computed
   by the mixer engine (checked against the firmware by tools/oracle/links.js); what a hand-made model does is described
   and never taken for a simple link; ranges and arming. */
'use strict';
const fs = require('fs');
const {make, BARE, BASE, RADIO, objOf, arr, U, LK, MODEL, ED} = require('./linkcases.js'), SIM = require('../src/modelsim.js'), {REF} = require('./paths.js');
let bad = 0, n = 0; const ok = (c, m) => { n++; if (!c){ bad++; if (bad < 25) console.log('FAIL', m); } };
const pc = (v) => Math.round(v * 1024 / 100);
/* 1. random files: every link gives the values asked, whatever the sticks; read back as the same link */
let links = 0;
for (let k = 1; k <= 120; k++){
  const c = make(k), o = objOf(c.model), d = LK.deps(o), B = LK.bench(SIM, c.model, RADIO);
  for (const x of c.links){
    links++; const e = LK.effect(B, x.u), at = e.find(q => q.ch === x.ch), w = x.v.values.map(pc), none = x.v.none === null ? null : pc(x.v.none);
    const flat = new Set(w.concat(none === null ? [] : [none])).size === 1;
    ok(flat ? !at : at && at.at.every((a, i) => a.every(v => Math.abs(v - w[i]) <= 1)) && (none === null ? at.none === null : at.none.every(v => Math.abs(v - none) <= 1)), 'seed ' + k + ' ' + x.u.id + ' CH' + (x.ch + 1) + ' wanted ' + w + ' / ' + none + ' got ' + JSON.stringify(at));
    ok(e.every(q => q.ch === x.ch), 'seed ' + k + ' ' + x.u.id + ' moves another channel');
    const u = LK.usersOf(x.u, d); ok(u.ch.length === 1 && u.ch[0] === x.ch, 'seed ' + k + ' users ' + u.ch);
    const s = LK.simple(x.u, arr(o.mixData).filter(l => +l.destCh === x.ch)); ok(s && JSON.stringify(s.values) === JSON.stringify(x.v.values) && s.none === x.v.none, 'seed ' + k + ' read back ' + JSON.stringify(s) + ' for ' + JSON.stringify(x.v));
    ok(x.add.every(l => l.carryTrim === '1' && l.name.length <= 6), 'no trim on a linked channel');
  }
  /* the other channels stay as they were */
  const a = SIM.create(BARE, RADIO), b = SIM.create(c.model, RADIO); for (const s of [a, b]){ s.setStick('Thr', -700); s.setStick('Ail', 333); s.step(20); }
  ok([0, 1, 2, 3, 4].every(q => a.state().out[q] === b.state().out[q]), 'seed ' + k + ' sticks or arming changed');
}
ok(links > 300, 'enough links ' + links);
/* 2. the reference model: a simple link recognised, the throttle limiter described and not taken for one */
const cfg = U.parse(fs.readFileSync(REF + 'SCRIPTS/SWPAGE/TinyWhoop.txt', 'utf8')), un = LK.units(cfg, U), o = objOf(BASE), d = LK.deps(o), B = LK.bench(SIM, BASE, RADIO), li = (c) => arr(o.mixData).filter(l => +l.destCh === c);
const pwr = un.find(u => u.states[0].label === 'PWR1'), pid = un.find(u => u.states[0].label === 'PID1');
ok(pwr && pid, 'PWR and PID found'); ok(JSON.stringify(LK.usersOf(pid, d).ch) === '[8]' && LK.usersOf(pid, d).sf.map(f => f.n).join() === '3,4,5', 'PID: CH9, SF3 to SF5');
ok(JSON.stringify(LK.simple(pid, li(8))) === '{"values":[-100,0,100],"none":0}', 'PID simple link ' + JSON.stringify(LK.simple(pid, li(8))));
ok(JSON.stringify(LK.usersOf(pwr, d).ch) === '[2]' && LK.simple(pwr, li(2)) === null && LK.kindOf(pwr) === '', 'PWR: CH3, made by hand');
const ep = LK.effect(B, pwr); ok(ep.length === 1 && ep[0].at.map(a => LK.us(a[2])).join() === '1602,1807,2012' && ep[0].at.every(a => LK.us(a[0]) === 988), 'PWR limits ' + JSON.stringify(ep));
ok(!LK.usersOf(pid, d).ch.includes(4), 'PID does not touch the arming');
/* 3. arming: found, throttle low only, stays armed, disarmed by SE */
const am = LK.arming(B, d, 4, v => v > 512); ok(am && am.how.map(x => x.name + x.pos).join() === 'SE2,SF2' && am.holds && !am.thrUp && am.off.length === 1 && am.off[0].name === 'SE' && am.level === 1024, 'arming ' + JSON.stringify(am));
/* 4. proposals: never CH1 to CH5, never a channel already used, not beyond the channels of the module */
const pr = [...LK.propose(un.concat(un.map((u, i) => Object.assign({}, pid, {id:'x' + i}))), o).values()]; ok(pr.every(c => c >= 12 && c <= 15) && new Set(pr).size === pr.length, 'proposals ' + pr);
const o8 = JSON.parse(JSON.stringify(objOf(BARE))); o8.moduleData[0].channelsCount = '8'; ok(LK.channels(o8).free.join() === '5,6,7', 'a module with 8 channels ' + LK.channels(o8).free);
ok(LK.channels(o).elrs === true, 'ELRS seen');
{ const o9 = JSON.parse(JSON.stringify(objOf(BARE))); o9.mixData = arr(o9.mixData).filter(x => +x.destCh !== 4); ok(LK.channels(o9).free.includes(4) && LK.propose(un, o9).get(pid.id) === 5, 'CH5 free: still not proposed (arming)'); }
/* 5. ranges: half way, on steps of 25, never overlapping, too close said */
const rg = LK.ranges([988, 1500, 2012]); ok(rg.of(988).join() === '900,1250' && rg.of(1500).join() === '1250,1750' && rg.of(2012).join() === '1750,2100' && !rg.close, 'ranges of 3');
ok(LK.ranges([1500, 1530]).close, 'too close'); { const r = LK.ranges([988, 1193, 1398, 1602, 1807, 2012]), s = [988, 1193, 1398, 1602, 1807, 2012]; ok(s.every((x, i) => r.of(x)[0] < x && r.of(x)[1] > x && (!i || r.of(s[i - 1])[1] === r.of(x)[0]) && r.of(x).every(q => q % 25 === 0)), 'ranges of 6'); }
/* 6. one state per press: linked buttons are one unit; the padlock and the arrows are none */
const c2 = U.parse('[PAGE]\r\nNAME = A\r\nSW1 = a, HORN, L20, RED\r\nSW2 = b, X, -, RED\r\n\r\n[PAGE]\r\nNAME = B\r\nSW3 = a, HORN, L20, RED\r\n\r\n[FOOTER_MENU]\r\nGROUP = SW1 : MOMENTARY\r\nGROUP = SW6 : MOMENTARY\r\nSW1 = p, <, PAGE_PREV, RED\r\nSW5 = l, LOCK, -, RED, BLUE, LOCK\r\nSW6 = n, >, PAGE_NEXT, RED\r\n'), u2 = LK.units(c2, U);
ok(u2.length === 1 && u2[0].also.length === 1 && u2[0].also[0].page === 1, 'linked buttons ' + JSON.stringify(u2.map(u => u.id)));
ok(JSON.stringify(LK.idle(c2, U)) === '[{"page":0,"sws":[2]}]', 'idle ' + JSON.stringify(LK.idle(c2, U)));
/* 7. a link through an intermediate: a logical switch that copies the button, an input weight, an override */
const y3 = ED.apply(BARE, [{n:40, ls:{func:'FUNC_AND', a:'L20', b:'ON', c:null, andsw:'NONE', delay:0, duration:0, persist:false}}, {n:20, ls:{func:'FUNC_STICKY', a:'NONE', b:'NONE', c:null, andsw:'NONE', delay:0, duration:0, persist:true}}], {sections:{mixData:arr(objOf(BARE).mixData).concat([Object.assign({}, LK.lines(u2[0], 9, LK.defaults(u2[0]), '')[0], {destCh:'9', srcRaw:'MAX', weight:'-50', offset:'0', swtch:'L40', name:''})])}});
ok(y3.ok, 'intermediate written ' + JSON.stringify(y3.issues)); { const o3 = objOf(y3.text), us = LK.usersOf(u2[0], LK.deps(o3)); ok(us.ch.join() === '9', 'through a logical switch ' + us.ch); ok(LK.simple(u2[0], arr(o3.mixData).filter(l => +l.destCh === 9)) === null, 'not a simple link'); const e3 = LK.effect(LK.bench(SIM, y3.text, RADIO), u2[0]); ok(e3.length === 1 && e3[0].at[0][0] === -512 && e3[0].none[0] === 0, 'its effect ' + JSON.stringify(e3)); }
/* 8. used elsewhere than on a channel: a timer, the ELRS arming, a function of the radio; an output with its own settings */
{ const o4 = JSON.parse(JSON.stringify(objOf(BARE))), dU = (f, ro) => { const q = JSON.parse(JSON.stringify(o4)); f(q); return LK.usersOf(u2[0], LK.deps(q, ro)); };
  ok(LK.unused(dU(() => {})), 'nothing uses L20'); ok(dU(q => { q.timers = {1:{swtch:'!L20', mode:'ON'}}; }).more.map(x => x.k + x.n).join() === 'tmr2', 'a timer');
  ok(dU(q => { q.moduleData[0].mod.crsf.crsfArmingMode = '1'; q.moduleData[0].mod.crsf.crsfArmingTrigger = 'L20'; }).more.map(x => x.k).join() === 'arm', 'the ELRS arming'); ok(dU(() => {}, {customFn:{3:{swtch:'L20', func:'PLAY_SOUND', def:'Bp1'}}}).more.map(x => x.k + x.n).join() === 'gf4', 'a function of the radio');
  const o5 = JSON.parse(JSON.stringify(o4)); o5.limitData = Object.assign({}, o5.limitData, {5:{min:'0', max:'0', revert:'1', offset:'0', curve:'0'}, 6:{min:'0', max:'0', revert:'0', offset:'0', curve:'0', name:'X'}});
  ok(LK.ownOut(o5, 5) && !LK.ownOut(o5, 6) && !LK.ownOut(o5, 9), 'an output reversed is seen, a name is not'); ok(LK.propose(u2, o5).get(u2[0].id) === 6, 'a channel with an output of its own comes last'); }
console.log(bad ? bad + ' PROBLEM(S) / ' + n : 'channels OK (' + n + ' checks, ' + links + ' links)');
process.exit(bad ? 1 : 0);
