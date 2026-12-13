/* ===== MODELUI: the "EdgeTX model" view (read only): every setting of a model in plain words =====
   Opened from the top bar or the welcome screen; uses the shell of the editor (top bar, SD card folder, journal,
   language). Nothing is written: the file is only read. Data from MODELREAD (decoding) and ETXYAML (format check).
   Created by app.js with its helpers: MODELUI({h, t, $, toast, Struct, structModels, needSD, logAdd, fmtDate, onEnter, onLeave}). ===== */
const MODELUI_TEXT = {
fr:{
  mvBtn:'Modèle', mvBtnTip:'Lire tout le paramétrage d’un modèle EdgeTX (.yml), en clair', mvBack:'Boutons', mvBackTip:'Revenir à la configuration des boutons',
  mvTitle:'Modèle EdgeTX', mvRO:'Lecture seule : rien n’est écrit sur la carte ni dans le fichier.',
  mvPick:'Modèle de la carte SD', mvOpenFile:'Ouvrir un fichier .yml…', mvOpenTip:'Choisissez le fichier du modèle (/MODELS/modelN.yml). Vous pouvez ajouter RADIO/radio.yml dans la même sélection pour les types d’interrupteurs.',
  mvNone:'Aucun modèle ouvert.', mvNoneHelp:'Choisissez un modèle de la carte SD (dossier de la radio en stockage USB) ou ouvrez un fichier .yml. Le fichier RADIO/radio.yml, s’il est trouvé, donne les types d’interrupteurs (2 ou 3 positions, momentané) et le nom des potentiomètres.',
  mvSdBtn:'Choisir le dossier de la carte SD…', mvLoading:'Lecture de la carte SD…', mvNoModels:'Aucun modèle trouvé dans /MODELS de la carte.',
  mvWelcome:'Lire un modèle EdgeTX', mvWelcomeSub:'Tout le paramétrage d’un modèle, en clair',
  mvHead:'{name} · EdgeTX {ver}', mvFile:'Fichier : {file}', mvRadioFile:'avec RADIO/radio.yml', mvNoRadio:'sans RADIO/radio.yml (positions des interrupteurs affichées en 3 positions)',
  mvOkFmt:'Format vérifié : {n} réglages conformes au format EdgeTX {ver} de la radio « {board} ».', mvGuess:'(radio déduite du fichier)',
  mvBadFmt:'{n} écart(s) avec le format EdgeTX {ver} de la radio « {board} » : voir Vérification.', mvUnknownVer:'Version d’EdgeTX non couverte ({ver}) : lecture sans vérification du format (versions vérifiées : {list}).',
  mvReadErr:'Ce fichier n’est pas un modèle EdgeTX lisible (ligne {line}).',
  sChannels:'Voies', sLs:'Inters logiques', sInputs:'Entrées', sGv:'Variables globales', sFm:'Phases de vol et trims', sSf:'Fonctions spéciales', sSw:'Interrupteurs', sOut:'Sorties', sMore:'Minuteurs, courbes, télémétrie', sAll:'Tout le fichier', sCheck:'Vérification',
  mvChHelp:'Chaque voie avec ses lignes de mixage dans l’ordre de la radio, et sous chaque ligne ce qui la commande (inters logiques, entrées, variables globales), jusqu’aux interrupteurs physiques.',
  mvNoMix:'Aucune ligne de mixage.', mvOps:'ADD:+= (ajoute)|MULT:*= (multiplie)|REPL::= (remplace)',
  mvWhen:'si {sw}', mvAlways:'toujours', mvFmOff:'inactif en {list}', mvTrimOff:'sans trim', mvDelay:'délai ↑{u} ↓{d}', mvSlow:'lent ↑{u} ↓{d}', mvOffset:'décalage {v}', mvCurve:'courbe {v}',
  mvOut:'Sortie : {min} à {max} %, neutre {ofs} %{rev}', mvRev:', inversée', mvUsedBy:'Utilisé par : {list}',
  mvLsAnd:'ET', mvLsOr:'OU', mvLsXor:'OU exclusif', mvLsSticky:'s’allume avec {a}, s’éteint avec {b}', mvLsEdge:'{a} relâché après une durée de {b} à {c}',
  mvLsTimer:'{a} allumé, {b} éteint', mvLsDiff:'variation de {a} ≥ {b}', mvLsAdiff:'variation absolue de {a} ≥ {b}',
  mvLsAndSw:'et seulement si {sw}', mvLsDur:'reste allumé {v}', mvLsDelay:'s’allume après {v}', mvLsPersist:'Persistant (état gardé à l’extinction)', mvLsTele:'valeur dans l’unité brute du capteur', mvLsLua:'sans déclencheur : seul un script Lua (comme EdgeTX Switcher) peut le basculer',
  mvLsNone:'Aucun inter logique.', mvLoop:'(déjà montré plus haut)', mvMissing:'(n’existe pas dans ce modèle)',
  mvInHelp:'Entrées (onglet Entrées / Inputs de la radio) : d’où vient chaque entrée I1, I2…', mvInNone:'Aucune entrée.',
  mvGvHelp:'Valeur de chaque variable globale par phase de vol. « = FM0 » : reprend la valeur de la phase 0.', mvGvRange:'de {min} à {max}', mvGvUnused:'non utilisée',
  mvFmHelp:'Phases de vol définies, avec le réglage de chaque trim. FM0 est la phase par défaut. Un trim désactivé ne règle plus le neutre de son manche : ses boutons peuvent alors servir à autre chose, par exemple à tourner les pages d’EdgeTX Switcher.', mvFmFade:'fondu entrée {i} / sortie {o}', mvTrimNone:'désactivé', mvTrimOwn:'propre', mvTrimFrom:'celui de FM{n}', mvTrimAdd:' (+)', mvTrims:'Trims :', mvTrim3pos:'utilisé comme inter 3 positions',
  mvSfHelp:'Fonctions spéciales du modèle (SF1, SF2…), avec ce qui les déclenche.', mvSfNone:'Aucune fonction spéciale.', mvSfOff:'désactivée', mvRepeat:'répétition {v}',
  mvSwHelp:'Interrupteurs de la radio (types tirés de RADIO/radio.yml) et position attendue au démarrage du modèle.', mvSwNoRadio:'Ouvrez aussi RADIO/radio.yml pour voir les types des interrupteurs.',
  mvSwStart:'au démarrage : {p}', mvSwPos:'up:haut|mid:milieu|down:bas|none:non vérifié', mvSwTypes:'3POS:3 positions|2POS:2 positions|TOGGLE:momentané|NONE:aucun|GLOBAL:réglage de la radio',
  mvOutHelp:'Sorties des voies (onglet Sorties / Outputs). Les voies absentes du fichier sont aux réglages par défaut : -100 à 100 %, neutre 0, non inversées.', mvDefault:'par défaut',
  mvTimers:'Minuteurs', mvCurves:'Courbes', mvSensors:'Capteurs de télémétrie', mvModules:'Modules', mvNoneShort:'aucun',
  mvAllHelp:'Tout le contenu du fichier, tel qu’il est écrit (numérotation du fichier : 0 = premier élément). Filtrez par mot.', mvFilter:'Filtrer (ex. logicalSw, SA, gv)…',
  mvCheckHelp:'Contrôles faits en lisant le fichier, sans rien modifier.', mvRT:'Relu puis réécrit selon les règles du firmware : identique à l’octet près.', mvRTko:'Réécriture différente du fichier d’origine : écriture impossible sans écart.',
  mvIssue:'{path} : {what}', mvIss_key:'clé inconnue de ce format', mvIss_int:'nombre entier attendu', mvIss_range:'valeur hors limites', mvIss_enum:'valeur inconnue', mvIss_quote:'texte entre guillemets attendu', mvIss_index:'numéro hors limites', mvIss_kids:'contenu inattendu', mvIss_other:'forme inattendue',
  mvW_lsMissing:'L{n} est utilisé ({where}) mais n’est pas défini.', mvW_lsLater:'L{n} utilise {to}, calculé(s) après lui : son effet arrive un cycle plus tard (quelques millisecondes). Normal pour une bascule.',
  mvRadioSum:'RADIO/radio.yml : somme de contrôle {ok}.', mvSumOk:'correcte', mvSumBad:'incorrecte (la radio ignorerait ce fichier)',
  mvNoWarn:'Aucune remarque.', mvRemarks:'Remarques', sTest:'Essai en direct',
  mvTestHelp:'Bougez les manches et les interrupteurs : les voies, les inters logiques, la phase de vol et les variables globales sont calculés comme sur la radio, toutes les 10 ms (calcul identique au firmware EdgeTX 2.12, vérifié en le comparant au firmware compilé depuis ses sources).',
  mvSticks:'Manches et potentiomètres', mvSwitches:'Interrupteurs', mvOutputs:'Voies', mvLsLive:'Inters logiques allumés', mvFmLive:'Phase de vol', mvGvLive:'Variables globales', mvCenter:'Tout au centre', mvReset:'Redémarrer', mvResetTip:'Repart comme à l’allumage du modèle : états enregistrés des inters logiques persistants, interrupteurs SW1–SW6 à leur position de départ.',
  mvHold:'maintenir', mvNotSim:'Non simulé ici (valeur 0, inter éteint) : {list}.', mvNoneOn:'aucun', mvUs:'µs', mvCompare:'À comparer avec la radio : les numéros (L1, CH1, GV1, SF1, I1) sont ceux affichés par la radio et par Companion.'
},
en:{
  mvBtn:'Model', mvBtnTip:'Read all the settings of an EdgeTX model (.yml), in plain words', mvBack:'Buttons', mvBackTip:'Back to the button configuration',
  mvTitle:'EdgeTX model', mvRO:'Read only: nothing is written to the card or the file.',
  mvPick:'Model of the SD card', mvOpenFile:'Open a .yml file…', mvOpenTip:'Choose the model file (/MODELS/modelN.yml). You can add RADIO/radio.yml to the same selection for the switch types.',
  mvNone:'No model open.', mvNoneHelp:'Choose a model of the SD card (radio folder in USB storage mode) or open a .yml file. The RADIO/radio.yml file, when found, gives the switch types (2 or 3 positions, momentary) and the names of the pots.',
  mvSdBtn:'Choose the SD card folder…', mvLoading:'Reading the SD card…', mvNoModels:'No model found in /MODELS of the card.',
  mvWelcome:'Read an EdgeTX model', mvWelcomeSub:'All the settings of a model, in plain words',
  mvHead:'{name} · EdgeTX {ver}', mvFile:'File: {file}', mvRadioFile:'with RADIO/radio.yml', mvNoRadio:'without RADIO/radio.yml (switch positions shown as 3 positions)',
  mvOkFmt:'Format checked: {n} settings match the EdgeTX {ver} format of the “{board}” radio.', mvGuess:'(radio worked out from the file)',
  mvBadFmt:'{n} difference(s) with the EdgeTX {ver} format of the “{board}” radio: see Check.', mvUnknownVer:'EdgeTX version not covered ({ver}): read without format check (checked versions: {list}).',
  mvReadErr:'This file is not a readable EdgeTX model (line {line}).',
  sChannels:'Channels', sLs:'Logical switches', sInputs:'Inputs', sGv:'Global variables', sFm:'Flight modes and trims', sSf:'Special functions', sSw:'Switches', sOut:'Outputs', sMore:'Timers, curves, telemetry', sAll:'Whole file', sCheck:'Check',
  mvChHelp:'Each channel with its mixer lines in the radio’s order, and under each line what drives it (logical switches, inputs, global variables), down to the physical switches.',
  mvNoMix:'No mixer line.', mvOps:'ADD:+= (adds)|MULT:*= (multiplies)|REPL::= (replaces)',
  mvWhen:'if {sw}', mvAlways:'always', mvFmOff:'off in {list}', mvTrimOff:'no trim', mvDelay:'delay ↑{u} ↓{d}', mvSlow:'slow ↑{u} ↓{d}', mvOffset:'offset {v}', mvCurve:'curve {v}',
  mvOut:'Output: {min} to {max} %, centre {ofs} %{rev}', mvRev:', reversed', mvUsedBy:'Used by: {list}',
  mvLsAnd:'AND', mvLsOr:'OR', mvLsXor:'XOR', mvLsSticky:'turned on by {a}, off by {b}', mvLsEdge:'{a} released after {b} to {c}',
  mvLsTimer:'{a} on, {b} off', mvLsDiff:'change of {a} ≥ {b}', mvLsAdiff:'absolute change of {a} ≥ {b}',
  mvLsAndSw:'and only if {sw}', mvLsDur:'stays on {v}', mvLsDelay:'turns on after {v}', mvLsPersist:'Persistent (state kept at power off)', mvLsTele:'value in the sensor’s raw unit', mvLsLua:'no trigger: only a Lua script (such as EdgeTX Switcher) can switch it',
  mvLsNone:'No logical switch.', mvLoop:'(already shown above)', mvMissing:'(does not exist in this model)',
  mvInHelp:'Inputs (Inputs page of the radio): where each input I1, I2… comes from.', mvInNone:'No input.',
  mvGvHelp:'Value of each global variable in each flight mode. “= FM0”: takes the value of mode 0.', mvGvRange:'from {min} to {max}', mvGvUnused:'not used',
  mvFmHelp:'Flight modes defined, with the setting of each trim. FM0 is the default mode. A trim that is off no longer adjusts the centre of its stick: its buttons can then be used for something else, for example to turn the EdgeTX Switcher pages.', mvFmFade:'fade in {i} / out {o}', mvTrimNone:'off', mvTrimOwn:'own', mvTrimFrom:'trim of FM{n}', mvTrimAdd:' (+)', mvTrims:'Trims:', mvTrim3pos:'used as a 3-position switch',
  mvSfHelp:'Special functions of the model (SF1, SF2…), with what triggers them.', mvSfNone:'No special function.', mvSfOff:'disabled', mvRepeat:'repeat {v}',
  mvSwHelp:'Switches of the radio (types from RADIO/radio.yml) and position expected when the model starts.', mvSwNoRadio:'Open RADIO/radio.yml as well to see the switch types.',
  mvSwStart:'at start: {p}', mvSwPos:'up:up|mid:middle|down:down|none:not checked', mvSwTypes:'3POS:3 positions|2POS:2 positions|TOGGLE:momentary|NONE:none|GLOBAL:radio setting',
  mvOutHelp:'Outputs of the channels (Outputs page). Channels absent from the file have the default settings: -100 to 100 %, centre 0, not reversed.', mvDefault:'default',
  mvTimers:'Timers', mvCurves:'Curves', mvSensors:'Telemetry sensors', mvModules:'Modules', mvNoneShort:'none',
  mvAllHelp:'The whole content of the file, as written (file numbering: 0 = first element). Filter by word.', mvFilter:'Filter (e.g. logicalSw, SA, gv)…',
  mvCheckHelp:'Checks made by reading the file, without changing anything.', mvRT:'Read then written back with the firmware’s rules: identical to the byte.', mvRTko:'Writing back differs from the original file: no writing possible without a difference.',
  mvIssue:'{path}: {what}', mvIss_key:'key unknown to this format', mvIss_int:'whole number expected', mvIss_range:'value out of range', mvIss_enum:'unknown value', mvIss_quote:'text between quotes expected', mvIss_index:'number out of range', mvIss_kids:'unexpected content', mvIss_other:'unexpected form',
  mvW_lsMissing:'L{n} is used ({where}) but not defined.', mvW_lsLater:'L{n} uses {to}, computed after it: its effect comes one cycle later (a few milliseconds). Normal for a latch.',
  mvRadioSum:'RADIO/radio.yml: checksum {ok}.', mvSumOk:'correct', mvSumBad:'wrong (the radio would ignore this file)',
  mvNoWarn:'No remark.', mvRemarks:'Remarks', sTest:'Live test',
  mvTestHelp:'Move the sticks and switches: channels, logical switches, flight mode and global variables are computed as on the radio, every 10 ms (same computation as the EdgeTX 2.12 firmware, checked against the firmware compiled from its sources).',
  mvSticks:'Sticks and pots', mvSwitches:'Switches', mvOutputs:'Channels', mvLsLive:'Logical switches on', mvFmLive:'Flight mode', mvGvLive:'Global variables', mvCenter:'All centred', mvReset:'Restart', mvResetTip:'Starts again as when the model is switched on: saved states of persistent logical switches, switches SW1–SW6 at their start position.',
  mvHold:'hold', mvNotSim:'Not simulated here (value 0, switch off): {list}.', mvNoneOn:'none', mvUs:'µs', mvCompare:'To compare with the radio: the numbers (L1, CH1, GV1, SF1, I1) are those shown by the radio and by Companion.'
}};
/* special functions: names as on the radio (English, like the firmware's menus) */
const MODELUI_SF = {OVERRIDE_CHANNEL:'Override', TRAINER:'Trainer', INSTANT_TRIM:'Instant trim', RESET:'Reset', SET_TIMER:'Set timer', ADJUST_GVAR:'Adjust GV', VOLUME:'Volume', SET_FAILSAFE:'Set failsafe', RANGECHECK:'Range check', BIND:'Module bind',
  PLAY_SOUND:'Play sound', PLAY_TRACK:'Play track', PLAY_VALUE:'Play value', PLAY_SCRIPT:'Lua script', BACKGND_MUSIC:'BG music', BACKGND_MUSIC_PAUSE:'BG music pause', VARIO:'Vario', HAPTIC:'Haptic', LOGS:'SD logs', BACKLIGHT:'Backlight',
  SCREENSHOT:'Screenshot', RACING_MODE:'Racing mode', DISABLE_TOUCH:'No touch', SET_SCREEN:'Set main screen', DISABLE_AUDIO_AMP:'Audio amp off', RGB_LED:'RGB leds', PUSH_CUST_SWITCH:'Push CS', TEST:'Test'};
if (typeof UI_TEXT !== 'undefined'){ Object.assign(UI_TEXT.fr, MODELUI_TEXT.fr); Object.assign(UI_TEXT.en, MODELUI_TEXT.en); }

function MODELUI(env){
  'use strict';
  const {h, t, $, toast, Struct, structModels, needSD, logAdd, onEnter, onLeave} = env;
  const MR = MODELREAD, Y = ETXYAML;
  const V = {on:false, sec:'channels', file:'', text:null, radioText:null, o:null, err:null, models:null, path:'', filter:'', focus:null};
  const pick = (spec, k) => { const m = String(spec).split('|').map(x => x.split(/:(.*)/s)).find(x => x[0] === k); return m ? m[1] : k; };
  const chip = (x) => h('span', {class:'mvref' + (x && x.ref ? ' link' : ''), text:x ? x.t : '—', on:x && x.ref ? {click:() => go(x.ref)} : null});
  const secTitle = (k) => t('s' + k[0].toUpperCase() + k.slice(1));
  const SECS = ['channels', 'test', 'ls', 'inputs', 'gv', 'fm', 'sf', 'sw', 'out', 'more', 'all', 'check'];
  const SECKEY = {channels:'sChannels', test:'sTest', ls:'sLs', inputs:'sInputs', gv:'sGv', fm:'sFm', sf:'sSf', sw:'sSw', out:'sOut', more:'sMore', all:'sAll', check:'sCheck'};

  /* ---------- entering / leaving ---------- */
  async function open(){
    if (V.on) return render();
    V.on = true; onEnter && onEnter();
    $('#modelview').hidden = false; document.body.classList.add('inmodel');
    render();
    if (!V.text && Struct.ok()) await listModels();
  }
  function close(){
    if (!V.on) return;
    V.on = false; $('#modelview').hidden = true; document.body.classList.remove('inmodel');
    onLeave && onLeave();
  }
  async function listModels(){
    V.models = 'loading'; render();
    try { V.models = await structModels(); } catch (e) { V.models = []; }
    if (!V.text && V.models.length === 1) await loadFromSD(V.models[0].path); else render();
  }
  async function readRadioFromSD(){ try { const f = await Struct.file('/RADIO/radio.yml'); return f ? await f.text() : null; } catch (e) { return null; } }
  async function loadFromSD(path){
    try { const f = await Struct.file(path); if (!f) return toast(t('mvNoModels'));
      const txt = await f.text(), rad = await readRadioFromSD(); setFile(txt, rad, path); } catch (e) { toast(String(e && e.message || e)); }
  }
  async function openFiles(){
    const use = async (files) => {
      let model = null, radio = null;
      for (const f of files){ const txt = await f.text(); if (/^checksum: |^board: /m.test(txt) && !/^header:/m.test(txt)) radio = txt; else if (!model) model = {txt, name:f.name}; }
      if (!model) return toast(t('mvNone'));
      if (!radio && Struct.ok()) radio = await readRadioFromSD();
      setFile(model.txt, radio, model.name);
    };
    if (window.showOpenFilePicker && window.self === window.top){
      try { const hs = await window.showOpenFilePicker({multiple:true, types:[{description:'EdgeTX', accept:{'text/yaml':['.yml', '.yaml']}}]}); await use(await Promise.all(hs.map(x => x.getFile()))); return; }
      catch (e) { if (e && e.name === 'AbortError') return; }
    }
    const inp = h('input', {type:'file', accept:'.yml,.yaml', multiple:true, hidden:true, on:{change:async () => { await use([...inp.files]); inp.remove(); }}});
    document.body.append(inp); inp.click();
  }
  function setFile(text, radioText, file){
    V.text = text; V.radioText = radioText || null; V.file = file; V.err = null; V.o = null; V.focus = null;
    try { V.o = MR.build(text, radioText); }
    catch (e) { const m = /line (\d+)/.exec(String(e && e.message)); V.err = t('mvReadErr', {line:m ? m[1] : '?'}); }
    if (V.o) logAdd('info', t('mvHead', {name:V.o.name || file, ver:V.o.semver}) + ' · ' + t('mvFile', {file}) + ' · ' + statusLine(V.o));
    render();
  }
  function setText(text, radioText, file){ setFile(text, radioText, file || 'model.yml'); }   /* for the tests */

  /* ---------- status of the format check ---------- */
  function statusLine(o){
    const r = o.read;
    if (!r.known) return t('mvUnknownVer', {ver:o.semver || '?', list:Y.versions().join(', ')});
    if (r.issues.length) return t('mvBadFmt', {n:r.issues.length, ver:r.version, board:r.board});
    return t('mvOkFmt', {n:r.stats.fields, ver:r.version, board:r.board}) + (r.boardGuessed ? ' ' + t('mvGuess') : '');
  }

  /* ---------- navigation to an item ---------- */
  function go(ref){
    const sec = {ls:'ls', in:'inputs', gv:'gv', ch:'channels', fm:'fm', swpos:'sw', sw:'sw', tele:'more', tmr:'more'}[ref.k];
    if (!sec) return;
    V.sec = sec; V.focus = ref.k + ':' + (ref.n != null ? ref.n : ref.name); render();
    const el = document.querySelector('#modelview [data-key="' + V.focus + '"]');
    if (el){ el.scrollIntoView({block:'center'}); el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1600); }
  }

  /* ---------- texts of the items ---------- */
  const CMP = {FUNC_VEQUAL:'{a} = {b}', FUNC_VALMOSTEQUAL:'{a} ≈ {b}', FUNC_VPOS:'{a} > {b}', FUNC_VNEG:'{a} < {b}', FUNC_APOS:'|{a}| > {b}', FUNC_ANEG:'|{a}| < {b}', FUNC_EQUAL:'{a} = {b}', FUNC_GREATER:'{a} > {b}', FUNC_LESS:'{a} < {b}'};
  const lsText = (l) => {
    const d = l.def, a = d.a, b = d.b;
    let parts;
    switch (d.fam){
      case 'bool': parts = [chip(a), ' ' + t(l.func === 'FUNC_AND' ? 'mvLsAnd' : l.func === 'FUNC_OR' ? 'mvLsOr' : 'mvLsXor') + ' ', chip(b)]; break;
      case 'sticky': parts = fill(t('mvLsSticky'), {a:chip(a), b:chip(b)}); break;
      case 'edge': parts = fill(t('mvLsEdge'), {a:chip(a), b:b.t, c:d.c.t}); break;
      case 'timer': parts = fill(t('mvLsTimer'), {a:a.t, b:b.t}); break;
      case 'diff': parts = fill(t(l.func === 'FUNC_ADIFFEGREATER' ? 'mvLsAdiff' : 'mvLsDiff'), {a:chip(a), b:b.t}); break;
      case 'ofs': case 'comp': parts = fill(CMP[l.func] || '{a} ? {b}', {a:chip(a), b:d.fam === 'comp' ? chip(b) : b.t}); break;
      default: parts = ['—'];
    }
    const extra = [];
    if (l.and && !l.and.none) extra.push(fill(t('mvLsAndSw'), {sw:chip(l.and)}));
    if (l.delay) extra.push(t('mvLsDelay', {v:(l.delay / 10) + ' s'}));
    if (l.duration) extra.push(t('mvLsDur', {v:(l.duration / 10) + ' s'}));
    if (l.persist) extra.push(t('mvLsPersist'));
    if (d.tele) extra.push(t('mvLsTele'));
    if (d.fam === 'sticky' && a && b && a.t === '—' && b.t === '—') extra.push(t('mvLsLua'));
    return {main:parts, extra};
  };
  /* "text {a} more {b}" with nodes for {a} {b} */
  function fill(s, map){
    const out = []; let rest = s;
    const re = /\{(\w+)\}/; let m;
    while ((m = re.exec(rest))){ out.push(rest.slice(0, m.index)); const v = map[m[1]]; out.push(v == null ? '' : v); rest = rest.slice(m.index + m[0].length); }
    out.push(rest); return out.flat();
  }
  const fmList = (arr) => arr.map(n => 'FM' + n).join(', ');
  const curveText = (c, o) => {
    if (!c) return null; const v = MR.numSrc(c.value, o.ctx, '');
    if ((+c.type === 0 || +c.type === 1) && v.t === '0') return null;
    const ty = +c.type;
    if (ty === 0) return 'Diff ' + v.t + (v.ref ? '' : '%');
    if (ty === 1) return 'Expo ' + v.t + (v.ref ? '' : '%');
    if (ty === 2) return ['x>0', 'x<0', '|x|', 'f>0', 'f<0', '|f|'][(+c.value || 1) - 1] || ('f' + c.value);
    if (ty === 3) { const n = +c.value; return (n < 0 ? '!' : '') + 'CV' + Math.abs(n); }
    return null;
  };
  const tsec = (v, prec) => (v / (prec ? 100 : 10)) + ' s';

  /* one mixer line or input line */
  function lineRow(x, o, kind){
    const op = kind === 'mix' ? pick(t('mvOps'), x.mltpx).split(' ')[0] : '';
    const bits = [];
    if (x.offset && x.offset.t !== '0%' && x.offset.t !== '0') bits.push(fill(t('mvOffset', {v:'{v}'}), {v:chip(x.offset)}));
    const cv = curveText(x.curve, o); if (cv) bits.push(t('mvCurve', {v:cv}));
    if (x.fmOff && x.fmOff.length) bits.push(t('mvFmOff', {list:fmList(x.fmOff)}));
    if (kind === 'mix'){
      if (!x.trim) bits.push(t('mvTrimOff'));
      if (x.delayUp || x.delayDown) bits.push(t('mvDelay', {u:tsec(x.delayUp, x.prec.delay), d:tsec(x.delayDown, x.prec.delay)}));
      if (x.speedUp || x.speedDown) bits.push(t('mvSlow', {u:tsec(x.speedUp, x.prec.speed), d:tsec(x.speedDown, x.prec.speed)}));
    }
    return h('div', {class:'mvline'},
      kind === 'mix' ? h('span', {class:'mvop', title:pick(t('mvOps'), x.mltpx), text:op}) : null,
      h('span', {class:'mvsrc'}, chip(x.src)), h('span', {class:'mvw'}, '× ', chip(x.weight)),
      h('span', {class:'mvsw'}, x.sw && !x.sw.none && x.sw.t !== '—' ? fill(t('mvWhen', {sw:'{sw}'}), {sw:chip(x.sw)}) : t('mvAlways')),
      x.name ? h('span', {class:'mvname', text:x.name}) : null,
      bits.length ? h('span', {class:'mvbits'}, bits.map((b, i) => [i ? ' · ' : '', b])) : null);
  }
  /* the chain under a line: what drives it */
  function chain(o, refs, seen){
    const items = refs.map(r => MR.expand(o, r, seen || new Set())).filter(Boolean).filter(x => x.ls || x.input || x.gv || x.loop || x.missing || x.fm);
    if (!items.length) return null;
    return h('ul', {class:'mvtree'}, items.map(x => h('li', {}, node(o, x))));
  }
  function node(o, x){
    if (x.missing) return h('span', {}, chip({t:'L' + x.ref.n}), ' ', h('em', {text:t('mvMissing')}));
    if (x.loop) return h('span', {}, chip({t:(x.ref.k === 'ls' ? 'L' : x.ref.k === 'in' ? 'I' : 'CH') + (x.ref.k === 'ls' ? x.ref.n : x.ref.n + 1), ref:x.ref}), ' ', h('em', {text:t('mvLoop')}));
    if (x.ls){
      const tx = lsText(x.ls);
      return h('span', {}, h('b', {}, chip({t:'L' + x.ls.n, ref:{k:'ls', n:x.ls.n}})), ' ', h('span', {class:'mvsym', text:x.ls.sym}), ' : ', tx.main, tx.extra.length ? h('small', {}, ' — ', tx.extra.map((e, i) => [i ? ', ' : '', e])) : null,
        x.kids && x.kids.length ? h('ul', {class:'mvtree'}, x.kids.filter(k => k.ls || k.loop || k.missing || k.gv || k.input).map(k => h('li', {}, node(o, k)))) : null);
    }
    if (x.input) return h('span', {}, h('b', {}, chip({t:'I' + (x.ref.n + 1) + (o.ctx.inputs[x.ref.n] ? ' ' + o.ctx.inputs[x.ref.n] : ''), ref:x.ref})), ' : ',
      x.input.length ? x.input.map((l, i) => [i ? ' ; ' : '', chip(l.src), ' × ', chip(l.weight), l.sw && l.sw.t !== '—' ? [' ', fill(t('mvWhen', {sw:'{sw}'}), {sw:chip(l.sw)})] : '']) : t('mvInNone'),
      x.kids && x.kids.length ? h('ul', {class:'mvtree'}, x.kids.filter(k => k.ls || k.gv || k.loop).map(k => h('li', {}, node(o, k)))) : null);
    if (x.gv){ const g = x.gv; return h('span', {}, h('b', {}, chip({t:'GV' + g.n + (g.name ? ' ' + g.name : ''), ref:x.ref})), ' : FM0 = ', gvVal(g, g.vals[0])); }
    if (x.fm) return h('span', {}, h('b', {}, chip({t:'FM' + x.fm.n + (x.fm.name ? ' ' + x.fm.name : ''), ref:x.ref})), ' : ', chip(x.fm.sw));
    return null;
  }
  const gvVal = (g, v) => v.link != null ? '= FM' + v.link : (g.prec ? (v.v / 10).toFixed(1) : String(v.v)) + (g.unit === 1 ? ' %' : '');

  /* who uses an item (for the "used by" lines) */
  function usedBy(o, k, n){
    const out = [];
    const has = (refs) => refs.some(r => r && r.k === k && r.n === n);
    o.mixes.forEach(x => { if (has(x.refs)) out.push({t:'CH' + (x.ch + 1), ref:{k:'ch', n:x.ch}}); });
    o.inputs.forEach(x => { if (has(x.refs)) out.push({t:'I' + (x.input + 1), ref:{k:'in', n:x.input}}); });
    o.ls.forEach(l => { if (has(l.def.refs)) out.push({t:'L' + l.n, ref:{k:'ls', n:l.n}}); });
    o.sfs.forEach(s => { if (has(s.def.refs)) out.push({t:'SF' + s.n}); });
    o.fms.forEach(f => { if (has(f.refs)) out.push({t:'FM' + f.n, ref:{k:'fm', n:f.n}}); });
    const seen = new Set(); return out.filter(x => !seen.has(x.t) && seen.add(x.t));
  }
  const usedLine = (o, k, n) => { const u = usedBy(o, k, n); return u.length ? h('div', {class:'mvused'}, fill(t('mvUsedBy', {list:'{l}'}), {l:u.map((x, i) => [i ? ', ' : '', chip(x)])})) : null; };

  /* ---------- sections ---------- */
  const card = (key, title, ...kids) => h('div', {class:'mvcard' + (V.focus === key ? ' focus' : ''), 'data-key':key}, title ? h('div', {class:'mvct'}, title) : null, kids);
  const S = {
    channels(o){
      if (!o.channels.length) return [h('p', {class:'help', text:t('mvNoMix')})];
      return [h('p', {class:'help', text:t('mvChHelp')}), o.channels.map(c => card('ch:' + c.ch, [h('b', {text:'CH' + c.n}), c.name ? ' ' + c.name : ''],
        c.lines.map(x => h('div', {class:'mvmix'}, lineRow(x, o, 'mix'), chain(o, x.refs.filter(r => r.k !== 'ch')))),
        h('div', {class:'mvout', text:t('mvOut', {min:c.out.min, max:c.out.max, ofs:c.out.offset, rev:c.out.revert ? t('mvRev') : ''})})))];
    },
    ls(o){
      if (!o.ls.length) return [h('p', {class:'help', text:t('mvLsNone')})];
      return o.ls.map(l => { const tx = lsText(l); return card('ls:' + l.n, [h('b', {text:'L' + l.n}), ' ', h('span', {class:'mvsym', text:l.sym})],
        h('div', {class:'mvls'}, tx.main), tx.extra.length ? h('div', {class:'mvbits'}, tx.extra.map((e, i) => [i ? ' · ' : '', e])) : null,
        chain(o, l.def.refs.concat(l.and && l.and.ref ? [] : []).filter(r => r.k !== 'ls' || r.n !== l.n), new Set(['ls:' + l.n])), usedLine(o, 'ls', l.n)); });
    },
    inputs(o){
      if (!o.inputs.length) return [h('p', {class:'help', text:t('mvInNone')})];
      const byIn = {}; o.inputs.forEach(x => { (byIn[x.input] = byIn[x.input] || []).push(x); });
      return [h('p', {class:'help', text:t('mvInHelp')}), Object.keys(byIn).map(Number).sort((a, b) => a - b).map(n => card('in:' + n, [h('b', {text:'I' + (n + 1)}), o.ctx.inputs[n] ? ' ' + o.ctx.inputs[n] : ''],
        byIn[n].map(x => h('div', {class:'mvmix'}, lineRow(x, o, 'in'), chain(o, x.refs.filter(r => r.k !== 'in')))), usedLine(o, 'in', n)))];
    },
    gv(o){
      const rows = o.gvars.filter(g => g.set || usedBy(o, 'gv', g.n - 1).length || g.vals.some(v => v.v));
      return [h('p', {class:'help', text:t('mvGvHelp')}), rows.length ? rows.map(g => card('gv:' + (g.n - 1), [h('b', {text:'GV' + g.n}), g.name ? ' ' + g.name : ''],
        h('div', {class:'mvgv'}, g.vals.map((v, f) => (f === 0 || o.fms.some(x => x.n === f)) ? h('span', {class:'mvfmv'}, 'FM' + f + ' ', h('b', {text:gvVal(g, v)})) : null)),
        h('div', {class:'mvbits', text:t('mvGvRange', {min:g.prec ? (g.min / 10).toFixed(1) : g.min, max:g.prec ? (g.max / 10).toFixed(1) : g.max}) + (g.unit === 1 ? ' %' : '')}),
        usedLine(o, 'gv', g.n - 1))) : h('p', {class:'help', text:t('mvNoneShort')})];
    },
    fm(o){
      return [h('p', {class:'help', text:t('mvFmHelp')}), o.fms.map(f => card('fm:' + f.n, [h('b', {text:'FM' + f.n}), f.name ? ' ' + f.name : ''],
        h('div', {}, f.n ? chip(f.sw) : t('mvAlways')), (f.fadeIn || f.fadeOut) ? h('div', {class:'mvbits', text:t('mvFmFade', {i:(f.fadeIn / 10) + ' s', o:(f.fadeOut / 10) + ' s'})}) : null,
        h('div', {class:'mvtrims'}, h('span', {class:'mvbits', text:t('mvTrims')}), f.trims.map(x => h('span', {class:'mvtrim', 'data-trim':x.name},
          h('b', {text:x.name}), ' ', x.kind === 'off' ? t('mvTrimNone') : x.kind === '3pos' ? t('mvTrim3pos') : [(x.kind === 'own' ? t('mvTrimOwn') : t('mvTrimFrom', {n:x.fm})) + (x.add ? t('mvTrimAdd') : ''), x.kind === 'own' || x.add ? ' = ' + x.value : '']))),
        usedLine(o, 'fm', f.n)))];
    },
    sf(o){
      if (!o.sfs.length) return [h('p', {class:'help', text:t('mvSfNone')})];
      return [h('p', {class:'help', text:t('mvSfHelp')}), o.sfs.map(s => card('sf:' + s.n, [h('b', {text:'SF' + s.n}), ' ', MODELUI_SF[s.func] || s.func],
        h('div', {}, fill(t('mvWhen', {sw:'{sw}'}), {sw:chip(s.sw)}), s.def.params.length ? [' → ', s.def.params.map((p, i) => [i ? ', ' : '', chip(p)])] : null),
        h('div', {class:'mvbits'}, [!s.def.active ? t('mvSfOff') : null, s.def.repeat ? t('mvRepeat', {v:s.def.repeat}) : null].filter(Boolean).join(' · ')),
        chain(o, s.def.refs.filter(r => r.k === 'ls' || r.k === 'gv'))))];
    },
    sw(o){
      if (!o.switches.length) return [h('p', {class:'help', text:t('mvSwNoRadio')})];
      return [h('p', {class:'help', text:t('mvSwHelp')}), o.radio ? null : h('p', {class:'help', text:t('mvSwNoRadio')}), o.switches.map(s => card('sw:' + s.name, [h('b', {text:s.name}), s.label ? ' ' + s.label : ''],
        h('div', {}, pick(t('mvSwTypes'), s.type)), s.warn ? h('div', {class:'mvbits', text:t('mvSwStart', {p:pick(t('mvSwPos'), s.warn)})}) : null,
        usedSw(o, s.name)))];
    },
    out(o){
      const used = new Set(o.channels.map(c => c.ch));
      const rows = o.outputs.filter(x => x.set || used.has(x.n - 1));
      return [h('p', {class:'help', text:t('mvOutHelp')}), h('div', {class:'mvtable'}, h('table', {}, h('thead', {}, h('tr', {}, ['', 'min', 'max', 'subtrim', 'PPM', 'inv.', ''].map(x => h('th', {text:x})))),
        h('tbody', {}, rows.map(x => h('tr', {'data-key':'out:' + x.n}, h('td', {}, h('b', {text:'CH' + x.n}), x.name ? ' ' + x.name : ''), h('td', {text:x.min}), h('td', {text:x.max}), h('td', {text:x.offset}), h('td', {text:String(x.ppmCenter)}), h('td', {text:x.revert ? '✓' : ''}), h('td', {class:'mvbits', text:x.set ? '' : t('mvDefault')}))))))];
    },
    more(o){
      const kv = (title, list) => card(null, h('b', {text:title}), list.length ? list.map(x => h('div', {}, x)) : h('div', {class:'mvbits', text:t('mvNoneShort')}));
      const mods = Object.keys(o.model.moduleData || {}).map(k => { const m = o.model.moduleData[k]; return [h('b', {text:k === '0' ? 'Int.' : 'Ext.'}), ' ', String(m.type || '').replace(/^TYPE_/, ''), ' · CH' + (+m.channelsStart + 1) + '–' + (+m.channelsStart + (+m.channelsCount || 0)), m.failsafeMode ? ' · failsafe ' + m.failsafeMode : '']; });
      return [kv(t('mvTimers'), o.timers.map(x => ['Tmr' + x.n + ' ', x.name ? x.name + ' ' : '', String(x.mode || ''), ' · ', chip(x.sw)])),
        kv(t('mvCurves'), o.curves.map(x => 'CV' + x.n + (x.name ? ' ' + x.name : '') + ' · ' + x.points + ' pts' + (x.smooth ? ' · smooth' : ''))),
        kv(t('mvSensors'), o.sensors.map(x => h('span', {'data-key':'tele:' + (x.n - 1)}, 'T' + x.n + ' ' + x.label))),
        kv(t('mvModules'), mods)];
    },
    all(o){
      const box = h('div', {class:'mvraw'});
      const inp = h('input', {class:'mvfilter', type:'search', placeholder:t('mvFilter'), value:V.filter, on:{input:() => { V.filter = inp.value; paintRaw(o, box); }}});
      paintRaw(o, box);
      return [h('p', {class:'help', text:t('mvAllHelp')}), inp, box];
    },
    test(o){ return testSection(o); },
    check(o){
      const r = o.read, lst = [];
      lst.push(h('p', {class:r.known && !r.issues.length ? 'mvok' : 'mvwarn', text:statusLine(o)}));
      if (r.roundTrip != null) lst.push(h('p', {class:r.roundTrip ? 'mvok' : 'mvwarn', text:t(r.roundTrip ? 'mvRT' : 'mvRTko')}));
      if (o.radioRead){ const ok = Y.declaredChecksum(V.radioText) === null || Y.declaredChecksum(V.radioText) === Y.checksum(V.radioText); lst.push(h('p', {class:ok ? 'mvok' : 'mvwarn', text:t('mvRadioSum', {ok:t(ok ? 'mvSumOk' : 'mvSumBad')})})); }
      r.issues.slice(0, 50).forEach(x => lst.push(h('p', {class:'mvwarn', text:t('mvIssue', {path:x.path, what:t('mvIss_' + (['key', 'int', 'range', 'enum', 'quote', 'index', 'kids'].includes(x.id) ? x.id : 'other')) + (x.v != null ? ' (' + x.v + ')' : '')})})));
      const w = o.warnings.map(x => x.id === 'lsMissing' ? t('mvW_lsMissing', {n:x.n, where:x.where.k === 'mix' ? 'CH' + x.where.ch : x.where.k === 'ls' ? 'L' + x.where.n : x.where.k === 'sf' ? 'SF' + x.where.n : 'I' + x.where.n})
        : t('mvW_lsLater', {n:x.n, to:x.to.map(n => 'L' + n).join(', ')}));
      lst.push(h('div', {class:'mvct'}, h('b', {text:t('mvRemarks')})));
      if (w.length) w.forEach(s => lst.push(h('p', {class:'mvnote', text:s}))); else lst.push(h('p', {class:'help', text:t('mvNoWarn')}));
      lst.push(h('p', {class:'help', text:t('mvCompare')}));
      return [h('p', {class:'help', text:t('mvCheckHelp')}), card(null, null, lst)];
    }
  };

  /* ---------- live test: the mixer of the radio, computed here (modelsim.js) ---------- */
  function simGet(){
    if (!V.sim || V.simText !== V.text || V.simRadio !== V.radioText){ V.sim = MODELSIM.create(V.text, V.radioText); V.simText = V.text; V.simRadio = V.radioText; V.simUi = {sticks:{}, pots:{}}; }
    return V.sim;
  }
  function simLoop(){
    if (V.timer) return;
    let last = performance.now(), acc = 0;
    V.timer = setInterval(() => {
      if (!V.on || V.sec !== 'test' || !V.sim){ clearInterval(V.timer); V.timer = null; return; }
      const now = performance.now(); acc += Math.min(500, now - last); last = now;
      const n = Math.floor(acc / 10); if (n > 0){ V.sim.step(n); acc -= n * 10; }
      paintLive();
    }, 50);
  }
  const pct = (v) => (v / 10.24).toFixed(1);
  function paintLive(){
    const sim = V.sim, o = V.o, root = document.getElementById('mvLive'); if (!sim || !root) return;
    const st = sim.state();
    root.querySelectorAll('[data-ch]').forEach(row => {
      const c = +row.dataset.ch, v = st.out[c], w = Math.min(50, Math.abs(v) / 1024 * 50);
      const bar = row.querySelector('.mvbar i'); bar.style.left = (v < 0 ? 50 - w : 50) + '%'; bar.style.width = w + '%';
      const ppm = Math.round(((o.outputs[c] && o.outputs[c].ppmCenter) || 1500) + v / 2);
      row.querySelector('.mvval').textContent = pct(v) + ' % · ' + ppm + ' ' + t('mvUs');
    });
    root.querySelectorAll('[data-lsl]').forEach(ch => { ch.classList.toggle('on', !!st.ls[+ch.dataset.lsl - 1]); });
    const fm = o.fms.find(f => f.n === st.fm);
    const fmEl = root.querySelector('#mvFmNow'); if (fmEl) fmEl.textContent = 'FM' + st.fm + (fm && fm.name ? ' ' + fm.name : '');
    root.querySelectorAll('[data-gvl]').forEach(el => { const g = +el.dataset.gvl, d = o.gvars[g]; el.textContent = (d.prec ? (st.gv[g] / 10).toFixed(1) : st.gv[g]) + (d.unit === 1 ? ' %' : ''); });
    root.querySelectorAll('[data-swb]').forEach(b => { const [i, p] = b.dataset.swb.split(':').map(Number); b.classList.toggle('on', sim.model.isFs[i] ? (p === 2) === st.cfs[i] : st.hw[i] === p); });
  }
  function testSection(o){
    const sim = simGet(), M = sim.model;
    const sticks = h('div', {class:'mvctl'}, ['Rud', 'Ele', 'Thr', 'Ail'].map(n => slider(n, (v) => sim.setStick(n, v), V.simUi.sticks[n] || 0, (v) => { V.simUi.sticks[n] = v; })),
      M.pots.map((n, i) => slider(n, (v) => sim.setPot(i, v), V.simUi.pots[n] || 0, (v) => { V.simUi.pots[n] = v; })));
    const sws = h('div', {class:'mvsws'}, M.swNames.map((n, i) => {
      const ty = M.swType[i]; if (ty === 'NONE') return null;
      let btns;
      if (M.isFs[i] || ty === 'TOGGLE'){
        const hold = ty === 'TOGGLE';
        const b = h('button', {class:'btn mvswb' + (hold ? ' hold' : ''), 'data-swb':i + ':2', title:hold ? t('mvHold') : ''}, hold ? '● ' + t('mvHold') : 'ON / OFF');
        if (hold){
          const set = (on) => { if (M.isFs[i]) sim.setFs(i, on); else sim.setSwitch(i, on ? 2 : 0); paintLive(); };
          b.addEventListener('pointerdown', (e) => { e.preventDefault(); b.setPointerCapture && b.setPointerCapture(e.pointerId); set(true); });
          ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => b.addEventListener(ev, () => set(false)));
        } else b.addEventListener('click', () => { sim.setFs(i, !sim.state().cfs[i]); paintLive(); });
        btns = [b];
      } else {
        const poss = ty === '2POS' ? [0, 2] : [0, 1, 2];
        btns = poss.map(p => h('button', {class:'btn mvswb', 'data-swb':i + ':' + p, on:{click:() => { sim.setSwitch(i, p); paintLive(); }}}, ['↑', '−', '↓'][p]));
      }
      return h('div', {class:'mvsw'}, h('b', {text:n}), btns);
    }));
    const used = new Set(o.channels.map(c => c.ch)); o.outputs.forEach((x, c) => { if (x.set) used.add(c); });
    const outs = h('div', {class:'mvouts'}, [...used].sort((a, b) => a - b).map(c => h('div', {class:'mvoutrow', 'data-ch':c},
      h('span', {class:'mvchn'}, h('b', {text:'CH' + (c + 1)}), ' ', (o.channels.find(x => x.ch === c) || {}).lines ? (o.channels.find(x => x.ch === c).lines[0].name || o.ctx.chNames[c] || '') : ''),
      h('span', {class:'mvbar'}, h('i')), h('span', {class:'mvval'}))));
    const lsl = h('div', {class:'mvlsl'}, o.ls.length ? o.ls.map(l => h('span', {class:'mvref mvlsc', 'data-lsl':l.n, title:l.sym}, 'L' + l.n)) : t('mvNoneOn'));
    const gvs = o.gvars.filter(g => g.set);
    const notSim = M.unsupported.concat(M.ls.some(l => l.tele) ? ['telemetry'] : []);
    const box = h('div', {id:'mvLive', class:'mvlive'},
      h('div', {class:'mvlcol'}, h('div', {class:'mvct'}, h('b', {text:t('mvSticks')})), sticks, h('div', {class:'mvct'}, h('b', {text:t('mvSwitches')})), sws,
        h('div', {class:'mvbtns'}, h('button', {class:'btn', id:'mvCenter', on:{click:() => { ['Rud', 'Ele', 'Thr', 'Ail'].forEach(n => { sim.setStick(n, 0); V.simUi.sticks[n] = 0; }); M.pots.forEach((n, i) => { sim.setPot(i, 0); V.simUi.pots[n] = 0; }); render(); }}}, t('mvCenter')),
          h('button', {class:'btn', id:'mvRestart', title:t('mvResetTip'), on:{click:() => { V.sim = null; render(); }}}, t('mvReset')))),
      h('div', {class:'mvlcol'}, h('div', {class:'mvct'}, h('b', {text:t('mvOutputs')})), outs,
        h('div', {class:'mvct'}, h('b', {text:t('mvFmLive')}), ' ', h('span', {id:'mvFmNow', class:'mvref'})),
        h('div', {class:'mvct'}, h('b', {text:t('mvLsLive')})), lsl,
        gvs.length ? [h('div', {class:'mvct'}, h('b', {text:t('mvGvLive')})), h('div', {class:'mvgv'}, gvs.map(g => h('span', {class:'mvfmv'}, 'GV' + g.n + (g.name ? ' ' + g.name : '') + ' ', h('b', {'data-gvl':g.n - 1}))))] : null));
    setTimeout(() => { paintLive(); simLoop(); }, 0);
    return [h('p', {class:'help', text:t('mvTestHelp')}), notSim.length ? h('p', {class:'mvnote', text:t('mvNotSim', {list:notSim.join(', ')})}) : null, box];
  }
  function slider(name, set, val, keep){
    const out = h('output', {text:String(val)});
    const r = h('input', {type:'range', min:-100, max:100, step:1, value:val, 'aria-label':name, 'data-stick':name, on:{input:() => { const v = +r.value; out.textContent = v; set(v * 10.24); keep(v); paintLive(); }, dblclick:() => { r.value = 0; r.dispatchEvent(new Event('input')); }}});
    set(val * 10.24);
    return h('label', {class:'mvsl'}, h('span', {text:name}), r, out);
  }
  function usedSw(o, name){
    const out = [], seen = new Set();
    const has = (refs) => refs.some(r => r && (r.k === 'swpos' || r.k === 'sw') && r.name === name);
    o.mixes.forEach(x => { if (has(x.refs)) out.push({t:'CH' + (x.ch + 1), ref:{k:'ch', n:x.ch}}); });
    o.ls.forEach(l => { if (has(l.def.refs) || (l.and && l.and.ref && has([l.and.ref]))) out.push({t:'L' + l.n, ref:{k:'ls', n:l.n}}); });
    o.sfs.forEach(s => { if (has([s.sw.ref])) out.push({t:'SF' + s.n}); });
    o.fms.forEach(f => { if (has(f.refs)) out.push({t:'FM' + f.n, ref:{k:'fm', n:f.n}}); });
    const u = out.filter(x => !seen.has(x.t) && seen.add(x.t));
    return u.length ? h('div', {class:'mvused'}, fill(t('mvUsedBy', {list:'{l}'}), {l:u.map((x, i) => [i ? ', ' : '', chip(x)])})) : null;
  }
  function paintRaw(o, box){
    const f = V.filter.trim().toLowerCase();
    const walk = (n, path) => n.kids.map((c, i) => {
      const key = c.seq ? String(n.kids.filter(k => k.seq).indexOf(c)) : c.key, p = path ? path + '/' + key : key;
      if (c.kids.length){
        const sub = walk(c, p).filter(Boolean);
        if (f && !p.toLowerCase().includes(f) && !sub.length) return null;
        return h('details', {open:!!f || !path}, h('summary', {text:key}), sub);
      }
      const line = key + ' : ' + (c.value || '');
      if (f && !(p.toLowerCase().includes(f) || String(c.value).toLowerCase().includes(f))) return null;
      return h('div', {class:'mvkv'}, h('span', {class:'k', text:key}), ' ', h('span', {class:'v', text:c.value || ''}));
    });
    box.replaceChildren(...o.read.doc.root.kids.map((c, i) => walk({kids:[c]}, '')).flat().filter(Boolean));
  }

  /* ---------- the page ---------- */
  function render(){
    const root = $('#modelview'); if (!root) return;
    const head = [h('button', {class:'btn', id:'mvBack', title:t('mvBackTip'), on:{click:close}}, '← ' + t('mvBack')), h('h1', {text:t('mvTitle')})];
    const src = [];
    if (Struct.ok()){
      if (V.models === 'loading') src.push(h('span', {class:'help', text:t('mvLoading')}));
      else if (Array.isArray(V.models)){
        if (V.models.length){ const sel = h('select', {id:'mvModels', 'aria-label':t('mvPick'), on:{change:() => { if (sel.value) loadFromSD(sel.value); }}}, h('option', {value:'', text:t('mvPick') + '…'}), V.models.map(m => h('option', {value:m.path, text:(m.name || m.file) + ' — ' + m.file, selected:V.file === m.path})));
          src.push(sel); }
        else src.push(h('span', {class:'help', text:t('mvNoModels')}));
      }
    } else if (Struct.pending || Struct.canPick()) src.push(h('button', {class:'btn', id:'mvSd', on:{click:async () => { if (await needSD() || Struct.ok()) await listModels(); else if (env.pickSD){ await env.pickSD(); if (Struct.ok()) await listModels(); } }}}, t('mvSdBtn')));
    src.push(h('button', {class:'btn', id:'mvOpen', title:t('mvOpenTip'), on:{click:openFiles}}, t('mvOpenFile')));
    const kids = [h('div', {class:'mvhead'}, head, h('div', {class:'mvsrcrow'}, src)), h('p', {class:'mvro', text:t('mvRO')})];
    if (V.err) kids.push(h('p', {class:'mvwarn', text:V.err}));
    const o = V.o;
    if (!o){ kids.push(h('div', {class:'mvempty'}, h('p', {text:t('mvNone')}), h('p', {class:'help', text:t('mvNoneHelp')}))); root.replaceChildren(h('div', {class:'mvwrap'}, kids)); return; }
    kids.push(h('div', {class:'mvsum'}, h('b', {text:t('mvHead', {name:o.name || V.file, ver:o.semver})}), h('span', {class:'help', text:' · ' + t('mvFile', {file:V.file}) + ' · ' + (o.radio ? t('mvRadioFile') : t('mvNoRadio'))}),
      h('div', {class:o.read.known && !o.read.issues.length ? 'mvok' : 'mvwarn', id:'mvStatus', text:statusLine(o)})));
    const nav = h('nav', {class:'mvnav', role:'tablist'}, SECS.map(k => h('button', {class:'mvtab' + (V.sec === k ? ' on' : ''), role:'tab', 'aria-selected':String(V.sec === k), 'data-sec':k, on:{click:() => { V.sec = k; V.focus = null; render(); }}}, t(SECKEY[k]))));
    const body = h('section', {class:'mvbody', id:'mvBody'}, h('h2', {text:t(SECKEY[V.sec])}), S[V.sec](o));
    kids.push(h('div', {class:'mvmain'}, nav, body));
    root.replaceChildren(h('div', {class:'mvwrap'}, kids));
  }

  return {open, close, render, setText, get on(){ return V.on; }, state:V};
}
if (typeof module !== 'undefined') module.exports = {MODELUI_TEXT, MODELUI_SF};
