/* models flown by the "radio" in the tests of follow.js */
'use strict';
const fs = require('fs'), {FIXT} = require('./paths.js'), {BASE, RADIO, objOf, ED} = require('./linkcases.js');
const rd = (f) => fs.readFileSync(FIXT + f, 'latin1');
const mx = (ch, src, w, o) => Object.assign({destCh:String(ch - 1), srcRaw:src, carryTrim:'0', mixWarn:'0', mltpx:'ADD', delayPrec:'0', speedPrec:'0', flightModes:'000000000', weight:String(w), offset:'0', swtch:'NONE', delayUp:'0', delayDown:'0', speedUp:'0', speedDown:'0', name:''}, o || {});
const mk = (l) => { const r = ED.apply(BASE, [], {sections:{mixData:l}}); if (!r.ok) throw new Error(JSON.stringify(r).slice(0, 300)); return r.text; };
const FLAP = {swtch:'SA2'}, MODELS = {
  whoop:rd('user_20261215/radio_model1.yml'), quad:BASE,
  /* a flying wing: two sticks on two channels, throttle cut on a momentary switch, slow flaps, two pots */
  wing:mk([mx(1, 'I3', 50), mx(1, 'I1', 50), mx(2, 'I3', -50), mx(2, 'I1', 50), mx(3, 'I2', 100), mx(3, 'MAX', -100, {mltpx:'REPL', swtch:'SF2'}), mx(4, 'I0', 100), mx(5, 'SB', 100), mx(6, 'SA', 60, {speedUp:'20', speedDown:'20'}), mx(7, 'P1', 100), mx(8, 'P2', 100), mx(9, 'SC', 100), mx(10, 'SD', 100)]),
  /* a glider: butterfly brakes of the throttle stick on SA, rudder mixed with the ailerons on SB, camber on a pot */
  glider:mk([mx(1, 'I3', 80), mx(1, 'I2', 30, FLAP), mx(2, 'I1', 100), mx(2, 'I2', -20, FLAP), mx(3, 'SD', 100), mx(4, 'I0', 100), mx(4, 'I3', 30, {swtch:'SB0'}), mx(5, 'I3', -80), mx(5, 'I2', 30, FLAP), mx(6, 'I2', 90, FLAP), mx(6, 'P1', 40), mx(7, 'I2', 90, FLAP), mx(7, 'P1', 40), mx(8, 'SC', 100)]),
  /* strong expos, both ways, in the mixes */
  expo:mk([[1, 'I3', 90], [2, 'I1', -90], [3, 'I2', 70], [4, 'I0', 95]].map(([c, x, v]) => mx(c, x, 100, {curve:{type:'1', value:String(v)}}))),
  /* outputs that reach their limit before the stick does: no slope at both ends */
  flat:mk([mx(1, 'I3', 100), mx(2, 'I1', 200), mx(3, 'I2', 160), mx(4, 'I0', 100), mx(5, 'SB', 100), mx(6, 'SA', 100)]),
  /* a helicopter: pitch and throttle of the same stick, idle up on SB, throttle hold on SE */
  heli:mk([mx(1, 'I3', 100), mx(2, 'I1', 100), mx(3, 'I2', 100, {swtch:'SB0'}), mx(3, 'MAX', 60, {swtch:'SB1'}), mx(3, 'MAX', 85, {swtch:'SB2'}), mx(3, 'MAX', -100, {mltpx:'REPL', swtch:'SE0'}), mx(4, 'I0', 100), mx(5, 'SC', 100), mx(6, 'I2', 100), mx(7, 'P1', 30, {offset:'40'}), mx(8, 'SD', 100)])};
module.exports = Object.assign({MODELS, RADIO, rd}, require('./usbpad.js'));
