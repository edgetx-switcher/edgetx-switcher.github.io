/* What a browser makes of the USB report of the radio ("USB Joystick" mode, usb_joystick.cpp). Used by test/follow.js and, in
   the page itself, by test/ui39.py. */
const USBPAD = (() => {
'use strict';
/* the report as the firmware makes it: 3 bytes of buttons (CH9 to CH32), 8 values of 11 bits (CH1 to CH8) */
const encode = (out) => { const b = [0, 0, 0]; for (let i = 0; i < 24; i++) if (out[8 + i] > 0) b[i >> 3] |= 1 << (i & 7); for (let i = 0; i < 8; i++){ const v = Math.max(0, Math.min(2047, out[i] + 1024)); b.push(v & 255, v >> 8); } return b.map(x => x.toString(16).padStart(2, '0')).join(''); };
const split = (hex) => { const b = hex.match(/../g).map(x => parseInt(x, 16)), on = [], ax = []; for (let i = 0; i < 24; i++) on.push(!!(b[i >> 3] & (1 << (i & 7)))); for (let i = 0; i < 8; i++) ax.push(b[3 + 2 * i] | (b[4 + 2 * i] << 8)); return {on, ax}; };
const f32 = Math.fround, ID = 'RadioMaster TX15 Joystick (Vendor: 1209 Product: 4f54)', btn = (b) => ({pressed:b, value:b ? 1 : 0});
/* Chrome on Windows: every report read; NormalizeAxis() of raw_input_gamepad_device_win.cc, in single precision */
function windows(){ let st = null; return {send(hex){ st = split(hex); }, pad(){ return {index:0, connected:true, id:ID, mapping:'', axes:st ? st.ax.map(v => f32(f32(f32(2 * v) / 2047) - 1)) : new Array(8).fill(0), buttons:(st ? st.on : new Array(24).fill(false)).map(btn)}; }}; }
/* Chrome on Android (156 and later): Linux only tells of what changes (hid-input.c: starts at 0, changes under 7/2 of 2047 left out), Android
   keeps 0 for an axis never heard of and centres all axes but the throttle (JoystickInputMapper.cpp), Chrome puts them in its own order
   (GamepadMappings.java). late: plugged in before the page was opened, the first report is lost; extra: Chrome 162 */
function android(late, extra){
  const raw = new Array(8).fill(0), val = new Array(8).fill(0), keys = new Array(24).fill(false), heard = new Array(24).fill(false), at = {9:0, 10:1, 12:2, 13:3, 15:4, 16:5, 17:6, 18:7, 19:8, 20:9, 22:10, 23:11, 21:16, 11:17, 14:18}; let first = true, any = false;
  return {send(hex){ const s = split(hex); s.ax.forEach((v, i) => { if (Math.abs(v - raw[i]) < 4) return; raw[i] = v; if (first && late) return; any = true; val[i] = i === 6 ? f32(v / 2047) : f32(f32(v * 2 / 2047) - 1); }); s.on.forEach((v, i) => { if (keys[i] !== v){ keys[i] = v; if (!(first && late)) heard[i] = v; } }); first = false; },
    pad(){ const c = (n) => val[n - 1], b = new Array(extra ? 19 : 17).fill(false); for (const [n, i] of Object.entries(at)) if (i < b.length) b[i] = heard[n - 9];
      return {index:0, connected:true, id:ID, mapping:'', axes:any ? [c(1), c(2), c(4), c(5), c(3), c(6), c(7), c(8)] : new Array(8).fill(0), buttons:b.map(btn)}; }}; }
return {encode, split, windows, android, ID};
})();
if (typeof module !== 'undefined') module.exports = USBPAD;
