/* A new EdgeTX model, as the radio makes it with « Create model » (model_init.cpp, recorded in test/fixtures/newmodel_fw.yml): four
   sticks on four channels (Ail, Ele, Thr, Rud), nothing else. Left out: what belongs to one radio (its switches, its function
   switches) and what the radio puts back by itself when it is not there */
const NEWMODEL = (() => {
  const S = ['Ail', 'Ele', 'Thr', 'Rud'], nl = '\r\n';
  const mix = (i) => [' -', '   destCh: ' + i, '   srcRaw: "I' + i + '"', '   carryTrim: 0', '   mixWarn: 0', '   mltpx: ADD', '   delayPrec: 0', '   speedPrec: 0', '   flightModes: 000000000', '   weight: 100', '   offset: 0', '   swtch: "NONE"', '   delayUp: 0', '   delayDown: 0', '   speedUp: 0', '   speedDown: 0', '   name: ""'];
  const inp = (i) => [' -', '   mode: 3', '   scale: 0', '   trimSource: 0', '   srcRaw: "' + S[i] + '"', '   weight: 100', '   offset: 0', '   swtch: "NONE"', '   curve: ', '      type: 1', '      value: 0', '   chn: ' + i, '   flightModes: 000000000', '   name: ""'];
  const okName = (n) => /^[A-Za-z0-9 _.+#-]{1,15}$/.test(n);
  return {okName, text:(name, semver) => ['semver: ' + (semver || '2.12.5'), 'header: ', '   name: "' + name + '"', '   bitmap: ""', '   labels: ""', 'telemetryProtocol: 0', 'thrTrim: 0', 'noGlobalFunctions: 0', 'displayTrims: 0', 'ignoreSensorIds: 0', 'trimInc: 0',
    'disableThrottleWarning: 0', 'displayChecklist: 0', 'extendedLimits: 0', 'extendedTrims: 0', 'throttleReversed: 0', 'mixData: ', ...[0, 1, 2, 3].flatMap(mix), 'expoData: ', ...[0, 1, 2, 3].flatMap(inp), 'thrTraceSrc: Thr', 'rfAlarms: ', '   warning: 45', '   critical: 42', 'inputNames: ', ...S.flatMap((n, i) => ['   ' + i + ':', '      val: "' + n + '"']), ''].join(nl)};
})();
