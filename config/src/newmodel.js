/* A new EdgeTX model, as the radio makes it with « Create model » (model_init.cpp, recorded in test/fixtures/newmodel_fw.yml): four
   sticks on four channels (Ail, Ele, Thr, Rud), nothing else. Left out: what belongs to one radio (its switches, its function
   switches) and what the radio puts back by itself when it is not there.
   from: a model of the same radio, which gives what a second model needs to be used at once: its RF module, the screen of the buttons
   and the top bar. Never what belongs to one craft: receiver number, failsafe, arming by a switch */
const NEWMODEL = (() => {
  const S = ['Ail', 'Ele', 'Thr', 'Rud'], nl = '\r\n';
  const mix = (i) => [' -', '   destCh: ' + i, '   srcRaw: "I' + i + '"', '   carryTrim: 0', '   mixWarn: 0', '   mltpx: ADD', '   delayPrec: 0', '   speedPrec: 0', '   flightModes: 000000000', '   weight: 100', '   offset: 0', '   swtch: "NONE"', '   delayUp: 0', '   delayDown: 0', '   speedUp: 0', '   speedDown: 0', '   name: ""'];
  const inp = (i) => [' -', '   mode: 3', '   scale: 0', '   trimSource: 0', '   srcRaw: "' + S[i] + '"', '   weight: 100', '   offset: 0', '   swtch: "NONE"', '   curve: ', '      type: 1', '      value: 0', '   chn: ' + i, '   flightModes: 000000000', '   name: ""'];
  const okName = (n) => /^[A-Za-z0-9 _.+#-]{1,15}$/.test(n);
  /* the lines of a part of the file (« key: » at the margin, up to the next one), or []; three spaces per level, as the radio writes (Companion: two) */
  const part = (l, key) => { const i = l.findIndex(x => x.startsWith(key + ':')); if (i < 0) return []; let j = i + 1; while (j < l.length && !/^\w/.test(l[j])) j++;
    const p = l.slice(i, j).filter(x => x.trim()), dep = (x) => /^ */.exec(x)[0].length, u = p.length > 1 ? dep(p[1]) : 3; return u === 3 || !u ? p : p.map(x => ' '.repeat(Math.round(dep(x) / u) * 3) + x.trimStart()); };
  function lend(text){
    const l = String(text || '').split(/\r?\n/), mod = part(l, 'moduleData').map(x => x.replace(/^(\s+failsafeMode:).*$/, '$1 NOT_SET').replace(/^(\s+crsfArmingMode:).*$/, '$1 0').replace(/^(\s+crsfArmingTrigger:).*$/, '$1 "NONE"'));
    const sc = part(l, 'screenData'), at = []; sc.forEach((x, i) => { if (/^ {3}\d+:/.test(x)) at.push(i); });
    const one = at.map((a, k) => sc.slice(a, at[k + 1] || sc.length)).find(b => b.some(x => /widgetName: "?SwPage"?\s*$/.test(x)));
    return {proto:part(l, 'telemetryProtocol')[0] || '', module:mod.length > 1 ? mod : [], screen:one ? ['screenData: ', '   0:', ...one.slice(1), ...part(l, 'topbarData'), ...part(l, 'topbarWidgetWidth'), 'view: 0'] : []};
  }
  const text = (name, semver, from) => { const g = from ? lend(from) : {proto:'', module:[], screen:[]};
    return ['semver: ' + (semver || '2.12.5'), 'header: ', '   name: "' + name + '"', '   bitmap: ""', '   labels: ""', g.proto || 'telemetryProtocol: 0', 'thrTrim: 0', 'noGlobalFunctions: 0', 'displayTrims: 0', 'ignoreSensorIds: 0', 'trimInc: 0',
      'disableThrottleWarning: 0', 'displayChecklist: 0', 'extendedLimits: 0', 'extendedTrims: 0', 'throttleReversed: 0', 'mixData: ', ...[0, 1, 2, 3].flatMap(mix), 'expoData: ', ...[0, 1, 2, 3].flatMap(inp), 'thrTraceSrc: Thr', 'rfAlarms: ', '   warning: 45', '   critical: 42', ...g.module, 'inputNames: ', ...S.flatMap((n, i) => ['   ' + i + ':', '      val: "' + n + '"']), ...g.screen, ''].join(nl); };
  return {okName, lend, text};
})();
