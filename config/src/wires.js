/* ===== WIRES: "link a control to a need", without handling logical switches =====
   1. the catalogue: what pilots want (arm, flight mode, flaps…), by vehicle and flight controller, with the texts, the
      safeties that make sense for each need and what is to be set in the flight controller.
   2. compile: one link (a control, its positions, its conditions) → logical switches, mix lines, input lines, special
      functions or a timer, all ordinary EdgeTX settings, readable in the radio and in Companion.
   3. read: the links found in a model. A link is "exact" when compile gives back what the model holds, whatever the numbers
      of the logical switches: only those are changed here. Anything else is described (hand) and never touched unasked.
   4. place: channels and logical switches that nothing uses.
   No screen here: shared by the view (modelui.js) and the tests (test/wires.js, tools/oracle/wires.js). ===== */
const WIRES = (() => {
'use strict';
const arr = (x) => Array.isArray(x) ? x : Object.values(x || {});
const T2 = (x, g) => Array.isArray(x) ? x[g] : x;
const ascii = (s) => String(s || '').normalize('NFD').replace(/[^A-Za-z0-9 _\-.]/g, '').trim().slice(0, 6);
const key = (s) => ascii(s).toUpperCase().replace(/[^A-Z0-9]/g, '');

/* ---------- 1. the catalogue ---------- */
const VEH = {quad:['Drone', 'Drone'], plane:['Avion', 'Plane'], glider:['Planeur', 'Glider'], heli:['Hélicoptère', 'Helicopter'], car:['Voiture', 'Car'], boat:['Bateau', 'Boat']};
const FCS = {bf:'Betaflight', inav:'INAV', ap:'ArduPilot', rf:'Rotorflight', none:['aucun ou autre', 'none or other']};
const FC_OF = {quad:['bf', 'inav', 'ap', 'none'], plane:['none', 'inav', 'ap'], glider:['none', 'inav', 'ap'], heli:['none', 'rf', 'ap'], car:['none', 'ap'], boat:['none', 'ap']};
const AIR = ['plane', 'glider'], GROUND = ['car', 'boat'], ALLV = Object.keys(VEH);
const CATS = {safe:['Sécurité', 'Safety'], fly:['Pilotage', 'Flying'], nav:['Navigation', 'Navigation'], mec:['Mécanique et servos', 'Mechanics and servos'], cam:['Caméra et vidéo', 'Camera and video'], snd:['Sons et lumières', 'Sounds and lights'], set:['Réglages', 'Tuning'], radio:['Radio', 'Radio'], mine:['À vous', 'Your own']};
/* flight modes: [id, name on the radio, FR, EN, mode of Betaflight / INAV / Rotorflight ('' = none active) or number of ArduPilot] */
const M = (id, tag, fr, en, tok) => ({id, tag, n:[fr, en], tok});
const MODES = {
  bf:[M('angle', 'ANGLE', 'Angle (stabilisé)', 'Angle (self-level)', 'ANGLE'), M('horizon', 'HORIZ', 'Horizon', 'Horizon', 'HORIZON'), M('acro', 'ACRO', 'Acro (libre)', 'Acro (free)', ''), M('althold', 'ALTHLD', 'Maintien d’altitude', 'Altitude hold', 'ALTHOLD'), M('poshold', 'POSHLD', 'Maintien de position', 'Position hold', 'POS HOLD'), M('rth', 'RESCUE', 'Retour GPS', 'GPS rescue', 'GPS RESCUE')],
  inav:[M('angle', 'ANGLE', 'Angle (stabilisé)', 'Angle (self-level)', 'ANGLE'), M('horizon', 'HORIZ', 'Horizon', 'Horizon', 'HORIZON'), M('acro', 'ACRO', 'Acro (libre)', 'Acro (free)', ''), M('althold', 'ALTHLD', 'Maintien d’altitude', 'Altitude hold', 'NAV ALTHOLD'), M('poshold', 'POSHLD', 'Maintien de position', 'Position hold', 'NAV POSHOLD + NAV ALTHOLD'), M('rth', 'RTH', 'Retour au départ', 'Return to home', 'NAV RTH'), M('wp', 'MISSIO', 'Mission (points de passage)', 'Mission (waypoints)', 'NAV WP')],
  inavp:[M('manual', 'MANUAL', 'Manuel (direct)', 'Manual (direct)', 'MANUAL'), M('acro', 'ACRO', 'Acro', 'Acro', ''), M('angle', 'ANGLE', 'Angle (stabilisé)', 'Angle (self-level)', 'ANGLE'), M('horizon', 'HORIZ', 'Horizon', 'Horizon', 'HORIZON'), M('althold', 'ALTHLD', 'Maintien d’altitude', 'Altitude hold', 'ANGLE + NAV ALTHOLD'), M('cruise', 'CRUISE', 'Croisière (cap et altitude)', 'Cruise (course and altitude)', 'NAV CRUISE'), M('poshold', 'LOITER', 'Cercle d’attente', 'Loiter', 'NAV POSHOLD'), M('rth', 'RTH', 'Retour au départ', 'Return to home', 'NAV RTH'), M('wp', 'MISSIO', 'Mission (points de passage)', 'Mission (waypoints)', 'NAV WP')],
  rf:[M('acro', 'ACRO', 'Acro (libre)', 'Acro (free)', ''), M('angle', 'ANGLE', 'Angle (stabilisé)', 'Angle (self-level)', 'ANGLE'), M('horizon', 'HORIZ', 'Horizon', 'Horizon', 'HORIZON'), M('althold', 'ALTHLD', 'Maintien d’altitude', 'Altitude hold', 'ALTHOLD')],
  apc:[M('stab', 'STABIL', 'Stabilize (stabilisé)', 'Stabilize', 0), M('althold', 'ALTHLD', 'AltHold (maintien d’altitude)', 'AltHold', 2), M('loiter', 'LOITER', 'Loiter (maintien de position)', 'Loiter', 5), M('poshold', 'POSHLD', 'PosHold (position, réponse directe)', 'PosHold', 16), M('rth', 'RTL', 'RTL (retour au départ)', 'RTL (return to launch)', 6), M('smart', 'SMRTL', 'SmartRTL (retour par le même chemin)', 'SmartRTL', 21), M('auto', 'AUTO', 'Auto (mission)', 'Auto (mission)', 3), M('land', 'LAND', 'Land (atterrissage)', 'Land', 9), M('acro', 'ACRO', 'Acro (libre)', 'Acro', 1), M('sport', 'SPORT', 'Sport', 'Sport', 13), M('drift', 'DRIFT', 'Drift', 'Drift', 11), M('brake', 'BRAKE', 'Brake (arrêt sur place)', 'Brake', 17), M('circle', 'CIRCLE', 'Circle (cercle autour d’un point)', 'Circle', 7), M('follow', 'FOLLOW', 'Follow (suivi)', 'Follow', 23), M('zigzag', 'ZIGZAG', 'ZigZag', 'ZigZag', 24), M('guided', 'GUIDED', 'Guided (station au sol)', 'Guided (ground station)', 4)],
  app:[M('manual', 'MANUAL', 'Manual (direct)', 'Manual', 0), M('fbwa', 'FBWA', 'FBWA (assisté)', 'FBWA', 5), M('fbwb', 'FBWB', 'FBWB (assisté, altitude tenue)', 'FBWB', 6), M('cruise', 'CRUISE', 'Cruise (croisière)', 'Cruise', 7), M('stab', 'STABIL', 'Stabilize', 'Stabilize', 2), M('acro', 'ACRO', 'Acro', 'Acro', 4), M('training', 'TRAINI', 'Training (limites d’inclinaison)', 'Training', 3), M('loiter', 'LOITER', 'Loiter (cercle d’attente)', 'Loiter', 12), M('circle', 'CIRCLE', 'Circle', 'Circle', 1), M('rth', 'RTL', 'RTL (retour au départ)', 'RTL (return to launch)', 11), M('auto', 'AUTO', 'Auto (mission)', 'Auto (mission)', 10), M('takeoff', 'TAKEOF', 'Takeoff (décollage)', 'Takeoff', 13), M('autoland', 'ALAND', 'Autoland (atterrissage)', 'Autoland', 26), M('autotune', 'ATUNE', 'Autotune', 'Autotune', 8), M('thermal', 'THERMA', 'Thermal (thermique)', 'Thermal', 24), M('guided', 'GUIDED', 'Guided (station au sol)', 'Guided (ground station)', 15), M('qstab', 'QSTAB', 'QStabilize (VTOL)', 'QStabilize (VTOL)', 17), M('qhover', 'QHOVER', 'QHover (VTOL)', 'QHover (VTOL)', 18), M('qloiter', 'QLOITR', 'QLoiter (VTOL)', 'QLoiter (VTOL)', 19), M('qland', 'QLAND', 'QLand (VTOL)', 'QLand (VTOL)', 20), M('qrtl', 'QRTL', 'QRTL (VTOL)', 'QRTL (VTOL)', 21)],
  apr:[M('manual', 'MANUAL', 'Manual (direct)', 'Manual', 0), M('steering', 'STEER', 'Steering (cap et vitesse tenus)', 'Steering', 3), M('acro', 'ACRO', 'Acro', 'Acro', 1), M('hold', 'HOLD', 'Hold (arrêt)', 'Hold', 4), M('loiter', 'LOITER', 'Loiter (maintien de position)', 'Loiter', 5), M('auto', 'AUTO', 'Auto (mission)', 'Auto (mission)', 10), M('rth', 'RTL', 'RTL (retour au départ)', 'RTL (return to launch)', 11), M('smart', 'SMRTL', 'SmartRTL (retour par le même chemin)', 'SmartRTL', 12), M('simple', 'SIMPLE', 'Simple', 'Simple', 7), M('follow', 'FOLLOW', 'Follow (suivi)', 'Follow', 6), M('circle', 'CIRCLE', 'Circle', 'Circle', 9), M('guided', 'GUIDED', 'Guided (station au sol)', 'Guided (ground station)', 15)],
  none:[M('off', 'GYROFF', 'Gyro coupé', 'Gyro off', null), M('rate', 'GYRO', 'Gyro normal', 'Gyro normal', null), M('lock', 'LOCK', 'Verrouillage de cap', 'Heading lock', null), M('level', 'STABIL', 'Stabilisé (retour à plat)', 'Self-level', null), M('panic', 'PANIC', 'Rattrapage d’urgence', 'Panic recovery', null)]
};
const modesOf = (veh, fc) => fc === 'ap' ? MODES[AIR.includes(veh) ? 'app' : GROUND.includes(veh) ? 'apr' : 'apc'] : fc === 'inav' && AIR.includes(veh) ? MODES.inavp : MODES[fc] || MODES.none;
const O = (id, tag, fr, en) => ({id, tag, n:[fr, en]});
/* k: arm (a switch that arms under conditions, held by itself) · cut (the same, on the throttle channel) · on (on / off) ·
   choice (one option per position) · var (a pot, all its travel) · rates / limit (input lines) · sf (special function) · tmr (timer)
   v: vehicles; u: those that see it at first; fc: what it is called in the flight controller (absent: not one of its functions)
   sec: the safeties proposed; def: those ticked at first; syn: names found in models made by hand */
const N = (id, k, cat, v, n, x) => Object.assign({id, k, cat, v, n, u:[], sec:[], def:[]}, x);
const Q = ['quad'], FC = ['bf', 'inav', 'ap', 'rf'];
const NEEDS = [
  N('arm', 'arm', 'safe', ALLV, ['Armer', 'Arm'], {i:'power', c:'#D32F2F', u:ALLV, on:['Armé', 'Armed'], off:['Désarmé', 'Disarmed'], tag:['ARMER', 'ARM'], syn:/^ARM/, fc:{bf:'ARM', inav:'ARM', rf:'ARM', ap:153}, needFc:true, sec:['thr', 'hold'], def:['thr'], hold:true}),
  N('cut', 'cut', 'safe', ALLV, ['Autoriser le moteur', 'Enable the motor'], {i:'power', c:'#D32F2F', u:['plane', 'glider', 'heli', 'car', 'boat'], on:['Moteur autorisé', 'Motor enabled'], off:['Moteur coupé', 'Motor cut'], tag:['COUPE', 'CUT'], syn:/^(CUT|COUPE|KILL|HOLD)/, noFc:true, sec:['thr', 'hold'], def:['thr'], hold:true}),
  N('mode', 'choice', 'fly', ALLV, ['Mode de vol', 'Flight mode'], {i:'mode', c:'#1769C8', u:ALLV, opts:'modes', tag:['MODES', 'MODES'], syn:/^(MODE|FLTM|FLIGHT|VOL|FM$|GYRO|STAB)/, title:{none:['Stabilisation (gyro)', 'Stabilisation (gyro)']}, ground:['Mode de conduite', 'Driving mode']}),
  N('prearm', 'on', 'safe', ['quad', 'plane', 'glider', 'heli'], ['Pré-armement', 'Pre-arm'], {i:'key', c:'#AD1457', on:['Armement permis', 'Arming allowed'], off:['Armement refusé', 'Arming refused'], tag:['PREARM', 'PREARM'], syn:/^PREARM/, fc:{bf:'PREARM', inav:'PREARM', rf:'PREARM'}, needFc:true}),
  N('turtle', 'on', 'safe', Q, ['Mode tortue', 'Turtle mode'], {i:'flip', c:'#C25E00', u:Q, on:['Retournement prêt', 'Ready to flip'], off:['Vol normal', 'Normal flight'], tag:['TORTUE', 'TURTLE'], syn:/^(TORTUE|TURT|FLIP|CRASH)/, fc:{bf:'FLIP OVER AFTER CRASH', inav:'TURTLE', ap:151}, needFc:true, sec:['hold'], note:['Se prépare drone désarmé ; il agit après l’armement.', 'Prepared with the drone disarmed; it acts once armed.']}),
  N('beep', 'on', 'snd', ALLV, ['Faire sonner', 'Beep to find it'], {i:'horn', c:'#8A6D00', u:Q, on:['Sonne', 'Beeping'], off:['Silence', 'Silent'], tag:['BUZZER', 'BEEPER'], syn:/^(BEEP|BUZ|BIP|SONN|FIND|LOST)/, fc:{bf:'BEEPER', inav:'BEEPER', rf:'BEEPER', ap:30}, needFc:true, sec:['off']}),
  N('rth', 'on', 'nav', ALLV, ['Retour au départ', 'Return to home'], {i:'home', c:'#7A3DB8', u:['quad', 'plane'], on:['Retour en cours', 'Returning'], off:['Pilotage normal', 'Normal flight'], tag:['RETOUR', 'RTH'], syn:/^(RTH|RTL|RESCUE|RETOUR|HOME)/, fc:{bf:'GPS RESCUE', inav:'NAV RTH', ap:4}, needFc:true, sec:['hold']}),
  N('pit', 'on', 'cam', ['quad', 'plane', 'glider'], ['Couper la vidéo (PIT)', 'Video off (PIT)'], {i:'ant', c:'#00776B', u:Q, on:['Vidéo coupée', 'Video off'], off:['Vidéo en marche', 'Video on'], tag:['PIT', 'PIT'], syn:/^(PIT|VTXPIT)/, fc:{bf:'VTX PIT MODE'}, needFc:true, sec:['off', 'hold'], def:['off']}),
  N('flaps', 'choice', 'mec', AIR, ['Volets', 'Flaps'], {i:'flap', c:'#C25E00', u:AIR, opts:[O('up', 'RENTRE|UP', 'Rentrés', 'Up'), O('to', 'DECOL|TKOFF', 'Décollage', 'Take-off'), O('ld', 'ATTER|LAND', 'Atterrissage', 'Landing')], tag:['VOLETS', 'FLAPS'], syn:/^(VOLET|FLAP)/, fc:{ap:208, inav:'', none:''}}),
  N('gear', 'on', 'mec', ['plane', 'glider', 'heli'], ['Train d’atterrissage', 'Landing gear'], {i:'gear', c:'#00776B', u:['plane'], on:['Train sorti', 'Gear down'], off:['Train rentré', 'Gear up'], tag:['TRAIN', 'GEAR'], syn:/^(TRAIN|GEAR|RETRACT)/, fc:{ap:29, inav:'', none:'', rf:''}}),
  N('rates', 'rates', 'fly', ['plane', 'glider', 'heli', 'car', 'boat'], ['Débattements et expo', 'Rates and expo'], {i:'mode', c:'#5B4FC7', u:['plane', 'glider', 'heli'], opts:[O('lo', 'DOUX|LOW', 'Doux', 'Low'), O('mi', 'MOYEN|MID', 'Moyens', 'Medium'), O('hi', 'GRANDS|HIGH', 'Grands', 'High')], tag:['DEBAT', 'RATES']}),
  N('limit', 'limit', 'safe', ALLV, ['Limiter les gaz', 'Limit the throttle'], {i:'gauge', c:'#AD1457', u:['car', 'boat'], opts:[O('lo', 'DOUX|LOW', 'Doux', 'Low'), O('mi', 'MOYEN|MID', 'Moyen', 'Medium'), O('hi', 'PLEIN|FULL', 'Pleins gaz', 'Full')], tag:['LIMITE', 'LIMIT']}),
  N('air', 'on', 'fly', ['quad', 'plane'], ['Airmode', 'Airmode'], {i:'wind', c:'#1769C8', on:['Airmode actif', 'Airmode on'], off:['Airmode coupé', 'Airmode off'], tag:['AIRMOD', 'AIRMOD'], syn:/^AIR ?M/, fc:{bf:'AIR MODE', inav:'AIR MODE', ap:84}, needFc:true}),
  N('launch', 'on', 'fly', ['quad', 'plane', 'glider'], ['Départ assisté', 'Launch assist'], {i:'up', c:'#C25E00', on:['Départ assisté', 'Launch assist'], off:['Vol normal', 'Normal flight'], tag:['DEPART', 'LAUNCH'], syn:/^(LAUNCH|DEPART|TAKEOF)/, fc:{bf:'LAUNCH CONTROL', inav:'NAV LAUNCH', ap:77}, needFc:true}),
  N('alt', 'on', 'nav', ALLV.slice(0, 4), ['Maintien d’altitude', 'Altitude hold'], {i:'level', c:'#00776B', on:['Altitude tenue', 'Altitude held'], off:['Libre', 'Free'], tag:['ALTI', 'ALTHLD'], syn:/^ALT/, fc:{bf:'ALTHOLD', inav:'NAV ALTHOLD', ap:70}, needFc:true}),
  N('pos', 'on', 'nav', ALLV, ['Maintien de position', 'Position hold'], {i:'pin', c:'#00776B', on:['Position tenue', 'Position held'], off:['Libre', 'Free'], tag:['POSIT', 'POSHLD'], syn:/^(POS|LOITER|HOVER)/, fc:{bf:'POS HOLD', inav:'NAV POSHOLD', ap:56}, needFc:true}),
  N('cruise', 'on', 'nav', AIR, ['Croisière (cap tenu)', 'Cruise (course held)'], {i:'pin', c:'#1769C8', on:['Croisière', 'Cruise'], off:['Libre', 'Free'], tag:['CROIS', 'CRUISE'], syn:/^(CRUISE|CROIS)/, fc:{inav:'NAV CRUISE', ap:150}, needFc:true}),
  N('mission', 'on', 'nav', ALLV, ['Mission (points de passage)', 'Mission (waypoints)'], {i:'pin', c:'#5B4FC7', on:['Mission en cours', 'Mission running'], off:['Pilotage normal', 'Normal flight'], tag:['MISSIO', 'MISSIO'], syn:/^(WP|MISSI|AUTO$)/, fc:{inav:'NAV WP', ap:16}, needFc:true}),
  N('land', 'on', 'nav', ['quad', 'heli'], ['Atterrissage automatique', 'Automatic landing'], {i:'down', c:'#C25E00', on:['Atterrit', 'Landing'], off:['Pilotage normal', 'Normal flight'], tag:['ATTERR', 'LAND'], syn:/^LAND/, fc:{ap:18}, needFc:true}),
  N('stop', 'on', 'safe', ['quad', 'heli', 'plane', 'car', 'boat'], ['Arrêt d’urgence des moteurs', 'Motor emergency stop'], {i:'power', c:'#D32F2F', on:['Moteurs arrêtés', 'Motors stopped'], off:['Moteurs permis', 'Motors allowed'], tag:['URGENC', 'ESTOP'], syn:/^(ESTOP|URGEN)/, fc:{ap:31}, needFc:true, sec:['hold']}),
  N('rescue', 'on', 'safe', ['heli'], ['Rattrapage (rescue)', 'Rescue'], {i:'home', c:'#7A3DB8', u:['heli'], on:['Rattrapage', 'Rescue'], off:['Vol normal', 'Normal flight'], tag:['RESCUE', 'RESCUE'], syn:/^RESC/, fc:{rf:'RESCUE'}, needFc:true}),
  N('gov', 'choice', 'fly', ['heli'], ['Régime du rotor', 'Head speed'], {i:'gauge', c:'#C25E00', u:['heli'], opts:[O('g1', 'REG1|BANK1', 'Régime 1', 'Bank 1'), O('g2', 'REG2|BANK2', 'Régime 2', 'Bank 2'), O('g3', 'REG3|BANK3', 'Régime 3', 'Bank 3')], tag:['REGIME', 'BANK'], syn:/^(REGIM|BANK|GOV|IDLE)/, adj:{rf:['profil PID', 'PID profile']}}),
  N('osd', 'on', 'cam', ['quad', 'plane', 'glider'], ['Masquer l’OSD', 'Hide the OSD'], {i:'eye', c:'#59636E', on:['OSD masqué', 'OSD hidden'], off:['OSD affiché', 'OSD shown'], tag:['OSD', 'OSD'], syn:/^OSD/, fc:{bf:'OSD DISABLE', inav:'OSD OFF'}, needFc:true}),
  N('vtx', 'choice', 'cam', ['quad', 'plane', 'glider'], ['Puissance vidéo', 'Video power'], {i:'ant', c:'#C25E00', opts:[O('lo', 'VTXMIN|VTXLOW', 'Faible', 'Low'), O('mi', 'VTXMOY|VTXMID', 'Moyenne', 'Medium'), O('hi', 'VTXMAX|VTXMAX', 'Forte', 'High')], tag:['VTX', 'VTX'], syn:/^(VTX|PWR)/, fc:{ap:94, bf:'', inav:'', none:''}, adj:{inav:['puissance VTX', 'VTX power level']}, cli:{bf:'vtx'}}),
  N('rec', 'on', 'cam', ALLV, ['Enregistrer la vidéo', 'Record video'], {i:'rec', c:'#D32F2F', on:['Enregistre', 'Recording'], off:['Arrêt', 'Stopped'], tag:['VIDEO', 'RECORD'], syn:/^(REC|VIDEO|CAMERA)/, fc:{bf:'CAMERA CONTROL 1', inav:'CAMERA CONTROL 1', rf:'CAMERA CONTROL 1', ap:166, none:''}}),
  N('photo', 'on', 'cam', ALLV, ['Prendre une photo', 'Take a picture'], {i:'cam', c:'#59636E', on:['Photo', 'Picture'], off:['Attente', 'Waiting'], tag:['PHOTO', 'PHOTO'], syn:/^(PHOTO|SHUT|TRIGG)/, fc:{ap:9, none:'', bf:'', inav:'', rf:''}}),
  N('camsel', 'choice', 'cam', ALLV, ['Choix de la caméra', 'Camera choice'], {i:'cam', c:'#00776B', opts:[O('c1', 'CAM1', 'Caméra 1', 'Camera 1'), O('c2', 'CAM2', 'Caméra 2', 'Camera 2'), O('c3', 'CAM3', 'Caméra 3', 'Camera 3')], tag:['CAMERA', 'CAMERA']}),
  N('tilt', 'var', 'cam', ALLV, ['Inclinaison de la caméra', 'Camera tilt'], {i:'tilt', c:'#00776B', tag:['INCLIN', 'TILT'], syn:/^(TILT|INCLI|GIMBAL)/, fc:{ap:213, none:'', bf:'', inav:'', rf:''}}),
  N('pan', 'var', 'cam', ALLV, ['Rotation de la caméra', 'Camera pan'], {i:'tilt', c:'#1769C8', tag:['ROTAT', 'PAN'], syn:/^PAN/, fc:{ap:214, none:'', bf:'', inav:'', rf:''}}),
  N('led', 'on', 'snd', ALLV, ['Éteindre les LEDs', 'LEDs off'], {i:'lamp', c:'#B8327F', u:Q, on:['LEDs éteintes', 'LEDs off'], off:['LEDs allumées', 'LEDs on'], tag:['LEDS', 'LEDS'], syn:/^LED/, fc:{bf:'LEDLOW', inav:'LEDS OFF', rf:'LEDLOW'}, needFc:true}),
  N('light', 'on', 'snd', ALLV, ['Feux', 'Lights'], {i:'lamp', c:'#8A6D00', u:['plane', 'car', 'boat'], on:['Feux allumés', 'Lights on'], off:['Feux éteints', 'Lights off'], tag:['FEUX', 'LIGHTS'], syn:/^(FEU|LIGHT|PHARE|LUM)/, fc:{ap:28, none:'', bf:'', inav:'LIGHTS', rf:''}}),
  N('horn', 'on', 'snd', GROUND, ['Klaxon', 'Horn'], {i:'horn', c:'#C25E00', u:GROUND, on:['Klaxon', 'Horn'], off:['Silence', 'Silent'], tag:['KLAXON', 'HORN'], syn:/^(KLAX|HORN|CORNE)/}),
  N('siren', 'on', 'snd', GROUND, ['Bruiteur moteur', 'Engine sound'], {i:'horn', c:'#59636E', on:['Son en marche', 'Sound on'], off:['Son coupé', 'Sound off'], tag:['BRUIT', 'SOUND'], syn:/^(BRUIT|SOUND)/}),
  N('gearb', 'choice', 'mec', ['car'], ['Boîte de vitesses', 'Gearbox'], {i:'gear', c:'#1769C8', u:['car'], opts:[O('g1', 'VIT1|GEAR1', '1re', '1st'), O('g2', 'VIT2|GEAR2', '2e', '2nd'), O('g3', 'VIT3|GEAR3', '3e', '3rd')], tag:['BOITE', 'GEARBX'], syn:/^(BOITE|GEARB)/}),
  N('diff', 'choice', 'mec', ['car'], ['Blocage des différentiels', 'Differential locks'], {i:'gear', c:'#5B4FC7', opts:[O('d0', 'LIBRE|OPEN', 'Libres', 'Open'), O('d1', 'ARRIER|REAR', 'Arrière', 'Rear'), O('d2', 'TOUS|ALL', 'Avant et arrière', 'Front and rear')], tag:['DIFF', 'DIFF'], syn:/^DIFF/}),
  N('steer4', 'choice', 'mec', ['car'], ['Roues directrices', 'Steering wheels'], {i:'mode', c:'#00776B', opts:[O('s1', 'AVANT|FRONT', 'Avant', 'Front'), O('s2', 'CRABE|CRAB', 'Crabe', 'Crab'), O('s3', 'QUATRE|ALL4', 'Quatre roues', 'Four wheels')], tag:['DIRECT', 'STEER4'], syn:/^(4WS|DIRECT|STEER)/}),
  N('winch', 'choice', 'mec', GROUND, ['Treuil', 'Winch'], {i:'hook', c:'#C25E00', u:['car'], opts:[O('w1', 'ENROUL|IN', 'Enrouler', 'Pull in'), O('w0', 'STOP', 'Arrêt', 'Stop'), O('w2', 'DEROUL|OUT', 'Dérouler', 'Let out')], tag:['TREUIL', 'WINCH'], syn:/^(TREUIL|WINCH|ANCRE|ANCHOR)/, fc:{ap:45, none:''}}),
  N('pump', 'on', 'mec', ['boat'], ['Pompe ou canon à eau', 'Water pump or monitor'], {i:'drop', c:'#1769C8', u:['boat'], on:['Pompe en marche', 'Pump on'], off:['Pompe arrêtée', 'Pump off'], tag:['POMPE', 'PUMP'], syn:/^(POMPE|PUMP)/}),
  N('brake', 'on', 'mec', AIR, ['Aérofreins', 'Air brakes'], {i:'flap', c:'#5B4FC7', u:['glider'], on:['Aérofreins sortis', 'Air brakes out'], off:['Aérofreins rentrés', 'Air brakes in'], tag:['AEROF', 'BRAKES'], syn:/^(AEROF|BRAKE|SPOIL|CROCO|CROW)/, fc:{ap:210, inav:'', none:''}}),
  N('brakev', 'var', 'mec', AIR, ['Aérofreins progressifs', 'Progressive air brakes'], {i:'flap', c:'#5B4FC7', tag:['AEROFP', 'BRAKEP'], fc:{ap:210, inav:'', none:''}}),
  N('camber', 'choice', 'mec', ['glider'], ['Courbure de l’aile', 'Wing camber'], {i:'flap', c:'#00776B', u:['glider'], opts:[O('th', 'THERM|THERM', 'Thermique', 'Thermal'), O('nr', 'NORMAL', 'Normal', 'Normal'), O('sp', 'VITES|SPEED', 'Vitesse', 'Speed')], tag:['COURBU', 'CAMBER'], syn:/^(COURB|CAMBER)/}),
  N('tow', 'on', 'mec', AIR, ['Crochet de remorquage', 'Tow release'], {i:'hook', c:'#7A3DB8', u:['glider'], on:['Crochet ouvert', 'Released'], off:['Crochet fermé', 'Closed'], tag:['CROCHE', 'TOW'], syn:/^(CROCH|TOW|HOOK)/, sec:['hold']}),
  N('drop', 'on', 'mec', ALLV, ['Largage', 'Drop'], {i:'drop', c:'#C25E00', on:['Largué', 'Dropped'], off:['Tenu', 'Held'], tag:['LARGUE', 'DROP'], syn:/^(LARG|DROP|GRIP)/, fc:{ap:19, none:'', bf:'', inav:'', rf:''}, sec:['hold']}),
  N('chute', 'on', 'safe', ALLV.slice(0, 4), ['Parachute', 'Parachute'], {i:'chute', c:'#D32F2F', on:['Parachute ouvert', 'Parachute out'], off:['Prêt', 'Ready'], tag:['PARACH', 'CHUTE'], syn:/^(PARA|CHUTE)/, fc:{ap:22, none:'', bf:'', inav:'', rf:''}, sec:['hold'], def:['hold']}),
  N('smoke', 'on', 'mec', ['plane', 'heli'], ['Fumigène', 'Smoke'], {i:'wind', c:'#59636E', on:['Fumée', 'Smoke'], off:['Arrêt', 'Off'], tag:['FUMEE', 'SMOKE'], syn:/^(FUM|SMOKE)/}),
  N('bbox', 'on', 'set', ['quad', 'plane', 'heli'], ['Enregistrer la blackbox', 'Record the blackbox'], {i:'rec', c:'#59636E', on:['Enregistre', 'Recording'], off:['Arrêt', 'Stopped'], tag:['BBOX', 'BBOX'], syn:/^(BBOX|BLACK|LOG)/, fc:{bf:'BLACKBOX', inav:'BLACKBOX', rf:'BLACKBOX'}, needFc:true}),
  N('pid', 'choice', 'set', ALLV.slice(0, 4), ['Profil de réglages (PID)', 'Tuning profile (PID)'], {i:'gauge', c:'#5B4FC7', opts:[O('p1', 'PID1', 'Profil 1', 'Profile 1'), O('p2', 'PID2', 'Profil 2', 'Profile 2'), O('p3', 'PID3', 'Profil 3', 'Profile 3')], tag:['PID', 'PID'], syn:/^PID/, adj:{rf:['profil PID', 'PID profile']}, needFc:true, fc:{rf:''}}),
  N('ratep', 'choice', 'set', ALLV.slice(0, 4), ['Profil de taux (rates)', 'Rate profile'], {i:'gauge', c:'#1769C8', opts:[O('p1', 'RATE1', 'Profil 1', 'Profile 1'), O('p2', 'RATE2', 'Profil 2', 'Profile 2'), O('p3', 'RATE3', 'Profil 3', 'Profile 3')], tag:['RATES', 'RATES'], syn:/^RATE/, adj:{bf:['profil de taux', 'rate profile'], inav:['profil de taux', 'rate profile'], rf:['profil de taux', 'rate profile']}, needFc:true, fc:{bf:'', rf:'', inav:''}}),
  N('osdp', 'choice', 'cam', ['quad', 'heli'], ['Profil d’OSD', 'OSD profile'], {i:'eye', c:'#1769C8', opts:[O('p1', 'OSD1', 'Profil 1', 'Profile 1'), O('p2', 'OSD2', 'Profil 2', 'Profile 2'), O('p3', 'OSD3', 'Profil 3', 'Profile 3')], tag:['OSDPRO', 'OSDPRO'], adj:{bf:['profil d’OSD', 'OSD profile'], rf:['profil d’OSD', 'OSD profile']}, needFc:true, fc:{bf:'', rf:''}}),
  N('atune', 'on', 'set', ALLV.slice(0, 4), ['Réglage automatique', 'Automatic tuning'], {i:'gauge', c:'#00776B', on:['Réglage en cours', 'Tuning'], off:['Arrêt', 'Off'], tag:['AUTOTU', 'AUTOTU'], syn:/^(AUTOT|ATUNE)/, fc:{inav:'AUTO TUNE', ap:17}, needFc:true}),
  N('mute', 'on', 'snd', ['quad', 'plane', 'heli'], ['Couper les bips du contrôleur', 'Mute the controller beeps'], {i:'horn', c:'#59636E', on:['Bips coupés', 'Beeps muted'], off:['Bips permis', 'Beeps allowed'], tag:['MUET', 'MUTE'], syn:/^(MUET|MUTE)/, fc:{bf:'BEEPER MUTE', inav:'BEEPER MUTE', rf:'BEEPER MUTE'}, needFc:true}),
  N('headf', 'on', 'fly', ['quad'], ['Sans tête (headfree)', 'Headfree'], {i:'mode', c:'#59636E', on:['Sans tête', 'Headfree'], off:['Normal', 'Normal'], tag:['HEADFR', 'HEADFR'], syn:/^HEADF/, fc:{bf:'HEADFREE', inav:'HEADFREE', ap:3}, needFc:true}),
  /* the radio itself. A timer is reset on its own, never with RESET › All (« flight »): the firmware then resets every logical switch too,
     which disarms in flight (flightReset, edgetx.cpp) */
  N('trainer', 'sf', 'radio', ALLV, ['Écolage (donner les manches à l’élève)', 'Trainer (give the sticks to the student)'], {i:'two', c:'#1769C8', on:['L’élève pilote', 'Student flies'], off:['Vous pilotez', 'You fly'], sf:{func:'TRAINER', p:['sticks']}}),
  N('tmr', 'tmr', 'radio', ALLV, ['Chronomètre', 'Timer'], {i:'clock', c:'#5B4FC7', on:['Le temps avance', 'Time runs'], off:['En pause', 'Paused']}),
  N('tmr0', 'sf', 'radio', ALLV, ['Remettre un chronomètre à zéro', 'Reset a timer'], {i:'clock', c:'#C25E00', on:['Remis à zéro', 'Reset'], off:['—', '—'], sf:{func:'RESET', p:['Tmr1']}, src:['Tmr1', 'Tmr2', 'Tmr3'], press:true}),
  N('say', 'sf', 'radio', ALLV, ['Annoncer une mesure', 'Say a value'], {i:'talk', c:'#00776B', on:['Annonce', 'Says it'], off:['Silence', 'Silent'], sf:{func:'PLAY_VALUE', p:['Tmr1'], repeat:'1x'}, src:true, press:true}),
  N('vario', 'sf', 'radio', ['plane', 'glider', 'quad'], ['Son du variomètre', 'Variometer sound'], {i:'up', c:'#7A3DB8', on:['Vario sonore', 'Vario on'], off:['Vario muet', 'Vario silent'], sf:{func:'VARIO', p:[]}, u:['glider']}),
  N('logs', 'sf', 'radio', ALLV, ['Enregistrer la télémétrie', 'Record the telemetry'], {i:'rec', c:'#59636E', on:['Enregistre', 'Recording'], off:['Arrêt', 'Stopped'], sf:{func:'LOGS', p:['10']}}),
  N('itrim', 'sf', 'radio', AIR.concat('heli'), ['Trim instantané', 'Instant trim'], {i:'level', c:'#C25E00', on:['Trims réglés', 'Trims set'], off:['—', '—'], sf:{func:'INSTANT_TRIM', p:[]}, press:true, note:['Prend la position des manches comme nouveau neutre, au moment de l’appui.', 'Takes the position of the sticks as the new neutral, when pressed.']}),
  N('vol', 'sf', 'radio', ALLV, ['Volume du son', 'Sound volume'], {i:'horn', c:'#1769C8', sf:{func:'VOLUME', p:['src']}, pot:true}),
  N('lum', 'sf', 'radio', ALLV, ['Luminosité de l’écran', 'Screen brightness'], {i:'lamp', c:'#1769C8', sf:{func:'BACKLIGHT', p:['src']}, pot:true}),
  /* anything else */
  N('my1', 'on', 'mine', ALLV, ['Marche / arrêt, à nommer', 'On / off, your own name'], {i:'star', c:'#59636E', on:['Activé', 'On'], off:['Désactivé', 'Off'], tag:['VOIE', 'CHAN'], own:true, sec:['hold']}),
  N('my3', 'choice', 'mine', ALLV, ['Choix par position, à nommer', 'Choice by position, your own names'], {i:'star', c:'#1769C8', opts:[], tag:['CHOIX', 'CHOICE'], own:true}),
  N('myv', 'var', 'mine', ALLV, ['Réglage progressif, à nommer', 'Progressive setting, your own name'], {i:'star', c:'#00776B', tag:['REGLAG', 'SETTING'.slice(0, 6)], own:true})
];
const BYID = new Map(NEEDS.map(n => [n.id, n]));
const need = (id) => BYID.get(id);
/* is the need one of this vehicle and this controller? */
const fits = (n, veh, fc) => n.v.includes(veh) && (fc === 'none' ? !n.needFc : !n.noFc && (!n.fc || n.fc[fc] !== undefined));
const optsOf = (n, veh, fc) => n.opts === 'modes' ? modesOf(veh, fc) : n.opts || [];
const optTags = (o) => String(o.tag).split('|');
const optTag = (o, g) => { const a = optTags(o); return a[g] || a[0]; };
const nameOf = (n, veh, fc, g) => T2((n.title && n.title[fc]) || (n.ground && GROUND.includes(veh) && n.ground) || n.n, g);

/* ---------- 2. compile ---------- */
/* a control: {id, t, pos:[{tok, l}]}. t: '2' '3' switches, 'm' momentary, '6' rotary selector, 'p' pot or slider (src),
   'u' buttons of a page of EdgeTX Switcher. A position without token: none of the others */
const ARW = ['↑', '−', '↓'], neg = (x) => x[0] === '!' ? x.slice(1) : '!' + x;
function controls(o, units, LK, noSix){
  /* without the file of the radio: the usual switches, to show the model (nothing is linked then) */
  const ty = Object.keys(o.ctx.swType).some(k => /^S[A-Z]$/.test(k)) ? o.ctx.swType : Object.assign({SA:'3POS', SB:'3POS', SC:'3POS', SD:'3POS', SE:'3POS', SF:'3POS'}, o.ctx.swType), pn = Object.keys(o.ctx.potNames), out = [], nm = (k) => (o.ctx.swName && o.ctx.swName[k]) || k;
  for (const k of Object.keys(ty)){ const t = ty[k]; if (!t || t === 'NONE' || (/^SW\d/.test(k) && noSix) || /^FL/.test(k)) continue;
    if (t === 'TOGGLE') out.push({id:k, name:nm(k), t:'m', pos:[{tok:k + '0', l:'↑'}, {tok:k + '2', l:'↓'}]});
    else out.push({id:k, name:nm(k), t:t === '3POS' ? '3' : '2', pos:(t === '3POS' ? [0, 1, 2] : [0, 2]).map(p => ({tok:k + p, l:/^SW\d/.test(k) ? (p ? 'ON' : 'OFF') : ARW[p]}))}); }
  (pn.length ? pn : ['P1', 'P2']).forEach((k, i) => { const t = o.ctx.potType[k] || 'with_detent'; if (t === 'none' || /^axis|^switch$/.test(t)) return; const l = o.ctx.potLabel ? o.ctx.potLabel(k) : k;
    if (t === 'multipos_switch') out.push({id:k, name:l, t:'6', pos:[0, 1, 2, 3, 4, 5].map(p => ({tok:'6P' + i + p, l:String(p + 1)}))}); else out.push({id:k, name:l, t:'p', src:k, pos:[]}); });
  for (const u of units || []){ if (LK.kindOf(u) !== 'l') continue; const st = u.states.map(s => ({tok:'L' + s.outs[0].n, l:s.label})), one = st.length === 1;
    out.push({id:'u:' + u.id, unit:u, name:st.map(s => s.l).join(' · '), t:u.role === 'MOMENTARY' ? 'm' : one ? '2' : 'u', pos:one ? [{tok:neg(st[0].tok), l:u.offLabel || '○'}, {tok:st[0].tok, l:st[0].l}] : LK.hasNone(u) ? [{tok:'', l:'○'}].concat(st) : st}); }
  return out;
}
/* which controls can serve this need */
function can(n, c){
  if (n.pot || n.k === 'var') return c.t === 'p'; if (n.k === 'arm' || n.k === 'cut') return (c.t === '2' || c.t === '3') && !c.unit;
  if (n.k === 'choice') return c.pos.length > 1 && c.t !== 'm'; if (n.k === 'rates' || n.k === 'limit') return (c.t === '2' || c.t === '3' || c.t === '6' || c.t === 'u') && c.pos.every(p => p.tok); return true;
}
const LINE = (ch, x) => Object.assign({destCh:String(ch), srcRaw:'MAX', carryTrim:'1', mixWarn:'0', mltpx:'ADD', delayPrec:'0', speedPrec:'0', flightModes:'000000000', weight:'100', offset:'0', swtch:'NONE', delayUp:'0', delayDown:'0', speedUp:'0', speedDown:'0', name:''}, x);
const LS = (func, a, b, x) => Object.assign({func, a:String(a), b:String(b), c:null, andsw:'NONE', delay:0, duration:0, persist:false}, x);
const ARMCH = 4;
/* the conditions, each as a token of the radio (a logical switch is made when needed) */
function condTok(c, add){
  if (c.k === 'thr') return add(LS('FUNC_VNEG', 'Thr', -95)); if (c.k === 'mid') return add(LS('FUNC_ANEG', 'Thr', 5));
  /* armed above 50 %, as the lock of EdgeTX Switcher; a model made by hand often rests at 0 % */
  if (c.k === 'off') return add(LS('FUNC_VNEG', 'ch(' + ARMCH + ')', 50)); if (c.k === 'armed') return add(LS('FUNC_VPOS', 'ch(' + ARMCH + ')', 50));
  if (c.k === 'link') return 'TELEMETRY_STREAMING'; if (c.k === 'tele') return add(LS(c.below ? 'FUNC_VNEG' : 'FUNC_VPOS', c.src, c.v)); return c.tok;   /* sw: a position of another switch */
}
const all = (toks, add) => toks.length ? toks.slice(1).reduce((r, x) => add(LS('FUNC_AND', r, x)), toks[0]) : '';
/* one of these positions of the control */
function anyOf(c, ps, add){
  const P = [...new Set(ps)].sort((a, b) => a - b), rest = c.pos.map((_, i) => i).filter(i => !P.includes(i)); if (!P.length || !rest.length) return '';
  if (rest.length === 1 && P.length > 1 && c.pos[rest[0]].tok) return neg(c.pos[rest[0]].tok);
  const or = (l) => l.map(i => c.pos[i].tok).reduce((r, x) => r ? add(LS('FUNC_OR', r, x)) : x, ''); return P.every(i => c.pos[i].tok) ? or(P) : neg(or(rest));
}
/* the switch that is on when the need is on. next(): the number of the next logical switch */
function signal(n, l, c, next){
  const ls = [], add = (d) => { const k = next(); ls.push({n:k, ls:d}); return 'L' + k; }, K = all((l.cond || []).map(x => condTok(x, add)), add), and = {andsw:K || 'NONE'}; let out = '';
  if (n.k === 'arm' || n.k === 'cut'){ const tk = c.pos[l.arm ? c.pos.length - 1 : 0].tok, e = add(LS('FUNC_EDGE', neg(tk), 0, Object.assign({c:'-'}, and))), me = next(); ls.push({n:me, ls:LS('FUNC_OR', 'L' + me, e, {andsw:tk})}); out = 'L' + me; }
  else {
    const g = c.t === 'p' ? add(LS(l.below ? 'FUNC_VNEG' : 'FUNC_VPOS', c.src, l.lim)) : c.t === 'm' ? c.pos[1].tok : anyOf(c, l.pos || [], add);
    if (!g) return {ls, out:''};
    if (c.t === 'm' && (l.act === 'toggle' || l.act === 'ltog')){ const e = add(LS('FUNC_EDGE', g, l.act === 'ltog' ? 10 : 0, Object.assign({c:'<'}, and))); out = add(LS('FUNC_STICKY', e, e)); }
    else if (c.t === 'm' && l.act === 'long') out = add(LS('FUNC_AND', g, K || g, {delay:10})); else out = K ? add(LS('FUNC_AND', g, K)) : g;
  }
  return {ls, out};
}
/* names on the mix lines: the need on the first one, the option on the others */
const tagOf = (n, l, g) => n.own ? ascii(l.name) || T2(n.tag, g) : T2(n.tag, g);
const optOf = (n, id, env) => optsOf(n, env.veh, env.fc).find(o => o.id === id);
const vName = (n, v, env) => { if (v[0] === '=') return ascii(v.slice(1)); const o = optOf(n, v, env); return o ? optTag(o, env.g) : ascii(v); };
/* levels of a choice: spread from -100 to 100; six positions at the middle of the six ranges of ArduPilot */
const SIX = [-66, -40, -15, 11, 36, 62];
function spread(n, v){ const lv = n === 6 ? SIX : [...Array(n).keys()].map(i => n < 2 ? 0 : Math.round(-100 + 200 * i / (n - 1))); return v ? v.map((x, i) => lv[v.indexOf(x)]) : lv; }
/* env: {ctl(id), veh, fc, g, lines(ch): the lines of a channel, inputs(n), next(), curve} → {ls, mix:{ch:lines}, inp:{n:lines}, sf, tmr, cur, out} */
function compile(l, env){
  const n = need(l.need), c = env.ctl(l.c), r = {ls:[], mix:{}, inp:{}, sf:null, tmr:null, out:''}; if (!n || !c || !can(n, c)) return null;
  const nm = n.tag ? tagOf(n, l, env.g) : '';
  if (n.k === 'choice'){
    const ch = l.ch, first = c.pos.findIndex(p => !p.tok), b = first < 0 ? 0 : first;
    r.mix[ch] = [LINE(ch, {weight:String(l.w[b]), name:nm})].concat(c.pos.map((p, i) => p.tok ? LINE(ch, {mltpx:'REPL', weight:String(l.w[i]), swtch:p.tok, name:vName(n, l.v[i], env)}) : null).filter(Boolean)); return r;
  }
  if (n.k === 'var'){ r.mix[l.ch] = [LINE(l.ch, {srcRaw:(l.inv ? '!' : '') + c.src, name:nm})]; return r; }
  if (n.k === 'rates' || n.k === 'limit'){
    for (const i of l.inp){ const b = env.inputs(i)[0]; if (!b) return null; r.inp[i] = c.pos.map((p, k) => Object.assign({}, b, {swtch:p.tok, weight:String(l.w[k]), offset:n.k === 'limit' && !l.mid ? String(l.w[k] - 100) : '0', name:vName(n, l.v[k], env)}, n.k === 'rates' ? {curve:{type:'1', value:String((l.x && l.x[k]) || 0)}} : {})); }
    return r;
  }
  if (n.pot){ r.sf = {swtch:'ON', func:n.sf.func, p:[c.src], active:true, repeat:null}; return r; }
  const s = signal(n, l, c, env.next); if (!s.out) return null; r.ls = s.ls; r.out = s.out;
  if (n.k === 'sf'){ r.sf = {swtch:s.out, func:n.sf.func, p:n.src ? [l.src || 'Tmr1'] : n.sf.p.slice(), active:true, repeat:n.sf.repeat || null}; return r; }
  if (n.k === 'tmr'){ r.tmr = {mode:'ON', swtch:s.out, start:String(l.time || 0)}; return r; }
  if (n.k === 'cut'){ for (const ch of l.chs) r.mix[ch] = env.lines(ch).filter(x => !isCut(x)).concat(LINE(ch, {mltpx:'REPL', weight:String(l.low === undefined ? -100 : l.low), swtch:neg(s.out), name:nm})); return r; }
  const w = l.w || [-100, 100]; r.mix[l.ch] = [LINE(l.ch, {weight:String(w[0]), name:nm}), LINE(l.ch, {mltpx:'REPL', weight:String(w[1]), swtch:s.out, name:nm})];
  return r;
}
const isCut = (x) => x.mltpx === 'REPL' && String(x.srcRaw) === 'MAX' && /^!L\d+$/.test(String(x.swtch)) && CUTTAGS.has(key(x.name));
const CUTTAGS = new Set(need('cut').tag.map(key));

/* ---------- 3. read ---------- */
const FAM2 = {FUNC_AND:1, FUNC_OR:1, FUNC_STICKY:1, FUNC_EDGE:1, FUNC_VNEG:1, FUNC_VPOS:1, FUNC_ANEG:1};
/* a switch as an expression, without the numbers of its logical switches; own: those met on the way */
function expr(tok, L, stop, own, path){
  tok = String(tok || 'NONE'); path = path || []; const no = tok[0] === '!', b = no ? tok.slice(1) : tok, m = /^L(\d+)$/.exec(b); if (!m || (stop && stop.has(+m[1]))) return tok;
  const k = +m[1], d = L(k), at = path.indexOf(k); if (at >= 0) return (no ? '!' : '') + '@' + (path.length - at); if (!d) return tok; if (own) own.add(k); const p = path.concat(k), a = (x) => /^!?L\d+$/.test(x) ? expr(x, L, stop, own, p) : x;
  return (no ? '!' : '') + '(' + [d.func, a(String(d.a)), a(String(d.b)), d.c || '', a(String(d.andsw || 'NONE')), +d.delay || 0, +d.duration || 0, d.func === 'FUNC_STICKY' && d.persist ? 1 : 0].join(' ') + ')';
}
const PLAIN = {carryTrim:'1', mixWarn:'0', delayPrec:'0', speedPrec:'0', flightModes:'000000000', offset:'0', delayUp:'0', delayDown:'0', speedUp:'0', speedDown:'0'};
const lineKey = (x, L, stop, own) => JSON.stringify([String(x.srcRaw), String(x.weight), x.mltpx, expr(x.swtch, L, stop, own), key(x.name)].concat(Object.keys(PLAIN).map(k => k === 'carryTrim' && String(x.srcRaw) === 'MAX' ? '' : String(x[k] === undefined ? PLAIN[k] : x[k])), [x.curve ? [+x.curve.type || 0, String(x.curve.value || 0)].join() === '0,0' ? '' : JSON.stringify(x.curve) : '']));
/* the conditions and the control behind a switch, in the shapes compile() writes, and in those often made by hand */
function parseSignal(tok, X, free){   /* free: made by hand, whatever the order: a momentary switch is then the condition, not the control */
  const {L, ctls, stop} = X, get = (t) => { const m = /^L(\d+)$/.exec(t || ''); return m && !(stop && stop.has(+m[1])) ? L(+m[1]) : null; };
  const spot = (t) => { const no = t[0] === '!', b = no ? t.slice(1) : t; for (const c of ctls){ let i = c.pos.findIndex(p => p.tok && p.tok === t); if (i >= 0) return {c:c.id, t:c.t, pos:[i]}; i = c.pos.findIndex(p => p.tok && p.tok === b); if (i >= 0 && no) return {c:c.id, t:c.t, pos:c.pos.map((_, k) => k).filter(k => k !== i)}; } return null; };
  function cond(t){   /* → list of conditions, or null */
    if (!t || t === 'NONE') return []; if (t === 'TELEMETRY_STREAMING') return [{k:'link'}]; const d = get(t); if (!d){ const s = spot(t); return s ? [{k:'sw', tok:t}] : null; } if (+d.delay || +d.duration) return null;
    const an = d.andsw && d.andsw !== 'NONE' ? cond(d.andsw) : []; if (!an) return null; const a = String(d.a), b = +d.b;
    if (d.func === 'FUNC_VNEG' && a === 'Thr' && b <= -80) return [{k:'thr'}].concat(an); if (d.func === 'FUNC_ANEG' && a === 'Thr' && b <= 15) return [{k:'mid'}].concat(an);
    if (d.func === 'FUNC_VNEG' && a === 'ch(' + ARMCH + ')') return [{k:'off'}].concat(an); if (d.func === 'FUNC_VPOS' && a === 'ch(' + ARMCH + ')') return [{k:'armed'}].concat(an);
    if ((d.func === 'FUNC_VNEG' || d.func === 'FUNC_VPOS') && /^tele\(/.test(a)) return [{k:'tele', src:a, v:b, below:d.func === 'FUNC_VNEG'}].concat(an);
    if (d.func === 'FUNC_AND'){ const x = cond(d.a), y = cond(d.b); return x && y ? x.concat(y, an) : null; } return null;
  }
  function gate(t){   /* → what the control does, without its conditions */
    const s = spot(t); if (s) return s; const no = t[0] === '!', d = get(no ? t.slice(1) : t); if (!d || +d.delay || +d.duration) return null;
    if (!no && (d.func === 'FUNC_VNEG' || d.func === 'FUNC_VPOS')){ const c = ctls.find(q => q.src === String(d.a)); return c && (d.andsw || 'NONE') === 'NONE' ? {c:c.id, t:'p', lim:+d.b, below:d.func === 'FUNC_VNEG'} : null; }
    if (d.func === 'FUNC_OR' && (d.andsw || 'NONE') === 'NONE'){ const x = gate(d.a), y = gate(d.b); if (x && y && x.c === y.c && x.pos && y.pos){ const c = ctls.find(q => q.id === x.c), P = [...new Set(x.pos.concat(y.pos))].sort((a, b) => a - b); return {c:x.c, t:x.t, pos:no ? c.pos.map((_, k) => k).filter(k => !P.includes(k)) : P}; } }
    return null;
  }
  const fin = (g, cd, act) => { if (!g || !cd) return null; const r = {c:g.c, cond:cd}; if (g.t === 'p') Object.assign(r, {lim:g.lim, below:g.below}); else if (g.t === 'm'){ if (g.pos.join() !== '1') return null; r.act = act || 'hold'; } else { if (act) return null; r.pos = g.pos; } return r; };
  const d = get(tok); if (!d) return fin(gate(tok), []);
  if (d.func === 'FUNC_OR' && String(d.a) === tok && !+d.delay && !+d.duration){ const e = get(d.b), s = spot(d.andsw || ''); if (e && s && s.pos.length === 1 && e.func === 'FUNC_EDGE' && e.a === neg(d.andsw) && +e.b === 0 && e.c === '-'){ const cd = cond(e.andsw), c = ctls.find(q => q.id === s.c); if (cd && c && (s.pos[0] === 0 || s.pos[0] === c.pos.length - 1)) return {arm:s.pos[0] > 0, self:true, c:s.c, cond:cd}; } }
  if (d.func === 'FUNC_STICKY' && !+d.delay && !+d.duration && (d.andsw || 'NONE') === 'NONE'){
    if (d.a === d.b){ const e = get(d.a); if (e && e.func === 'FUNC_EDGE' && e.c === '<' && (+e.b === 0 || +e.b === 10)) return fin(gate(e.a), cond(e.andsw), +e.b ? 'ltog' : 'toggle'); }
    /* the usual way to arm by hand: on when the switch is down under conditions, off when it is up */
    const off = spot(String(d.b)); if (off){ const e = get(d.a), list = e && e.func === 'FUNC_AND' ? [e.a, e.b] : [String(d.a)], an = e && e.func === 'FUNC_AND' ? cond(e.andsw) : [], on = list.map(x => spot(String(x))), k = on.findIndex(s => s && s.c === off.c && s.pos.length === 1); if (k >= 0 && an){ const o2 = list.filter((_, i) => i !== k).map(x => cond(String(x))); const c = ctls.find(q => q.id === off.c); if (o2.every(Boolean) && (on[k].pos[0] === 0 || on[k].pos[0] === c.pos.length - 1)) return {arm:on[k].pos[0] > 0, sticky:true, c:off.c, cond:o2.flat().concat(an)}; } }
    return null;
  }
  if (d.func === 'FUNC_AND' && !+d.duration){
    if (+d.delay === 10){ const g = gate(d.a); return fin(g, d.a === d.b ? [] : cond(d.b), 'long'); } if (+d.delay) return null;
    const an = cond(d.andsw); if (!an) return null; if (free) for (const [a, b] of [[d.a, d.b], [d.b, d.a]]){ const g = gate(String(a)), cd = cond(String(b)); if (g && g.t !== 'm' && cd) return fin(g, cd.concat(an)); }
    const g = gate(String(d.a)), cd = cond(String(d.b)); return g && cd ? fin(g, cd.concat(an)) : null;
  }
  if (d.func === 'FUNC_VNEG' || d.func === 'FUNC_VPOS'){ const c = ctls.find(q => q.src === String(d.a)), cd = cond(d.andsw); if (c && cd && !+d.delay && !+d.duration) return {c:c.id, lim:+d.b, below:d.func === 'FUNC_VNEG', cond:cd}; }
  return fin(gate(tok), []);
}
const num = (x) => /^-?\d+$/.test(String(x)) ? +x : null;
/* the need a name stands for: the names written here first, then the usual ones */
function byName(names, veh, fc, kinds){
  const ks = names.map(key).filter(Boolean), l = NEEDS.filter(n => n.tag && !n.own && kinds.includes(n.k) && n.v.includes(veh)), good = (n) => fits(n, veh, fc);
  for (const pass of [(n, x) => good(n) && n.tag.some(q => key(q) === x), (n, x) => good(n) && n.syn && n.syn.test(x), (n, x) => n.syn && n.syn.test(x)]) for (const x of ks){ const n = l.find(q => pass(q, x)); if (n) return n; }
  return null;
}
/* X: {obj, L(n), ctls, stop:Set (outputs of EdgeTX Switcher), veh, fc, g, deps, usersOf} → {links:[{…link, own:Set}], hand:[{ch, …}]} */
function read(X){
  const {obj, L, ctls, stop, veh, fc} = X, links = [], hand = [], by = {}, ctl = (id) => ctls.find(c => c.id === id), inputs = (n) => arr(obj.expoData).filter(x => +x.chn === n);
  for (const x of arr(obj.mixData)) (by[+x.destCh] = by[+x.destCh] || []).push(x);
  const env0 = {ctl, veh, fc, lines:(ch) => by[ch] || [], inputs};
  /* does compile() give back these lines? */
  const same = (l, ch, now) => { for (const g of [X.g || 0, 1 - (X.g || 0)]){ let k = 1000; const tmp = new Map(), r = compile(l, Object.assign({}, env0, {g, next:() => ++k})); if (!r) continue; for (const q of r.ls) tmp.set(q.n, q.ls); const LL = (n) => n > 1000 ? tmp.get(n) : L(n), a = r.mix[ch]; if (a && a.length === now.length && a.every((q, i) => lineKey(q, LL, stop) === lineKey(now[i], L, stop))) return true; } return false; };
  const ownOf = (...t) => { const s = new Set(); t.forEach(x => expr(x, L, stop, s)); return s; };
  const mx = (x) => String(x.srcRaw) === 'MAX' && num(x.weight) !== null, names = (l) => l.map(x => x.name || '');
  /* motor cut: on the throttle channels, after their own lines */
  const cutAt = Object.keys(by).map(Number).filter(ch => by[ch].length > 1 && isCut(by[ch][by[ch].length - 1]));
  const cuts = new Map(); for (const ch of cutAt){ const x = by[ch][by[ch].length - 1], e = expr(x.swtch, L, stop) + '|' + x.weight; (cuts.get(e) || cuts.set(e, []).get(e)).push(ch); }
  for (const chs of cuts.values()){ const x = by[chs[0]][by[chs[0]].length - 1], s = parseSignal(neg(String(x.swtch)), X); if (!s || !s.self) continue; const l = {need:'cut', c:s.c, arm:s.arm, cond:s.cond, chs, low:+x.weight}; if (same(l, chs[0], by[chs[0]])) links.push(Object.assign(l, {own:ownOf(...chs.map(c => by[c][by[c].length - 1].swtch)), key:'cut'})); }
  for (const ch of Object.keys(by).map(Number).sort((a, b) => a - b)){
    const ls = by[ch], f = ls[0], rest = ls.slice(1); let l = null;
    if (ch < 4 && X.stick(ch)) continue;   /* the sticks */
    const one = (k) => byName(names(ls), veh, fc, k), P = (x) => X.pots.find(c => c.src === String(x.srcRaw).replace('!', ''));
    if (ls.length === 1 && P(f) && String(f.swtch) === 'NONE'){ const n = one(['var']) || need('myv'); l = {need:n.id, c:P(f).id, ch, inv:String(f.srcRaw)[0] === '!', name:f.name}; }
    else if (mx(f) && String(f.swtch) === 'NONE' && rest.length && rest.every(x => mx(x) && x.mltpx === 'REPL')){
      const c = ctls.find(q => q.pos.length > 1 && q.t !== 'm' && q.pos.filter(p => p.tok).length === rest.length && q.pos.filter(p => p.tok).every((p, i) => p.tok === String(rest[i].swtch)));
      if (c && rest.length > 1){ const n = one(['choice']) || need('my3'), os = optsOf(n, veh, fc); let i = 0; const w = [], v = []; c.pos.forEach((p) => { const x = p.tok ? rest[i++] : f, o = p.tok ? os.find(q => optTags(q).map(key).includes(key(x.name))) : null; w.push(+x.weight); v.push(o ? o.id : '=' + (p.tok ? x.name || '' : '')); }); l = {need:n.id, c:c.id, ch, v, w, name:f.name}; }
      else if (rest.length === 1){ const s = parseSignal(String(rest[0].swtch), X); if (s){ const n = s.self ? need('arm') : one(['on']) || need('my1'); if (!s.sticky && (s.self ? true : n.k === 'on')) l = Object.assign({need:n.id, ch, w:[+f.weight, +rest[0].weight], name:f.name}, s); if (l) delete l.self; } }
    }
    if (l && same(l, ch, ls)){ links.push(Object.assign(l, {own:ownOf(...ls.map(x => x.swtch)), key:'ch' + ch})); continue; }
    if (cutAt.includes(ch)) continue;
    /* made by hand: which need it looks like, and what could be taken over */
    const n = (ch === ARMCH && X.armed ? need('arm') : null) || one(['arm', 'on', 'choice', 'var']); let from = null;
    { const m0 = ls.filter(x => String(x.srcRaw) === 'MAX' && num(x.weight) !== null), tk = m0.find(x => String(x.swtch) !== 'NONE'), s = tk && parseSignal(String(tk.swtch), X, true); if (s){ delete s.self; from = s; } else { const m1 = /^!?ls\((\d+)\)$/.exec(String(f.srcRaw)), s1 = m1 && parseSignal('L' + m1[1], X, true); if (s1) from = s1; else { const c = ctl(String(f.srcRaw).replace('!', '')); if (c) from = c.t === 'p' ? {c:c.id} : {c:c.id, src:true}; } } }
    hand.push({ch, need:n ? n.id : '', name:names(ls).find(Boolean) || '', from, stick:X.stick(ch)});
  }
  /* inputs: rates of the sticks, throttle limit */
  const groups = new Map();
  for (const i of new Set(arr(obj.expoData).map(x => +x.chn))){ const q = inputs(i); if (q.length < 2) continue; const src = String(q[0].srcRaw).replace('!', ''), c = ctls.find(z => z.pos.length === q.length && z.pos.every((p, k) => p.tok && p.tok === String(q[k].swtch))); if (!c || !q.every(x => num(x.weight) !== null)) continue;
    const w = q.map(x => +x.weight), x = q.map(z => z.curve && +z.curve.type === 1 ? num(z.curve.value) || 0 : 0), k = src === 'Thr' ? 'limit' : ['Ail', 'Ele', 'Rud'].includes(src) ? 'rates' : ''; if (!k) continue; const n = need(k), os = n.opts, v = q.map(z => { const o = os.find(y => optTags(y).map(key).includes(key(z.name))); return o ? o.id : '=' + (z.name || ''); }), mid = k === 'limit' && q.every(z => (num(z.offset) || 0) === 0) && w.some(y => y !== 100), id = [k, c.id, w, x, v].join('|'); (groups.get(id) || groups.set(id, Object.assign({need:k, c:c.id, w, v, mid, inp:[]}, k === 'rates' ? {x} : {})).get(id)).inp.push(i); }
  for (const l of groups.values()){ const ik = (z) => JSON.stringify([z.srcRaw, z.weight, z.offset, z.swtch, key(z.name), z.curve && [+z.curve.type, String(z.curve.value)], z.mode, z.scale, z.trimSource, z.flightModes]); if ([0, 1].some(g => { const r = compile(l, Object.assign({}, env0, {g})); return r && l.inp.every(i => { const a = r.inp[i], b = inputs(i); return a.length === b.length && a.every((z, k) => ik(z) === ik(b[k])); }); })) links.push(Object.assign(l, {own:new Set(), key:'in' + l.inp.join('-')})); }
  /* special functions and timers */
  for (const [i, f0] of Object.entries(obj.customFn || {})){ const f = X.sf(f0); if (!f || f.active === false) continue; const n = NEEDS.find(q => q.sf && q.sf.func === f.func && (q.pot || q.src || q.sf.p.join() === f.p.join()) && (!q.sf.repeat || q.sf.repeat === f.repeat)); if (!n) continue;
    if (n.pot){ const c = ctls.find(q => q.src === f.p[0]); if (c && f.swtch === 'ON') links.push({need:n.id, c:c.id, cond:[], sfn:+i, own:new Set(), key:'sf' + i}); continue; }
    const s = parseSignal(f.swtch, X); if (s && !s.self && !s.sticky) put(Object.assign({need:n.id, sfn:+i}, n.src ? {src:f.p[0]} : {}, s), f.swtch, 'sf' + i); }
  for (const [i, t] of Object.entries(obj.timers || {})) if (t && t.mode === 'ON' && t.swtch && t.swtch !== 'NONE'){ const s = parseSignal(String(t.swtch), X); if (s && !s.self && !s.sticky) put(Object.assign({need:'tmr', tmrn:+i, time:+t.start || 0}, s), String(t.swtch), 'tm' + i); }
  function put(l, tok, k){ let q = 1000; const tmp = new Map(), r = compile(l, Object.assign({}, env0, {g:0, next:() => ++q})); if (!r) return; for (const y of r.ls) tmp.set(y.n, y.ls); if (expr(r.out, (n) => n > 1000 ? tmp.get(n) : L(n), stop) === expr(tok, L, stop)) links.push(Object.assign(l, {own:ownOf(tok), key:k})); }
  return {links, hand};
}

/* ---------- 4. place ---------- */
/* the logical switches named by each part of the model: Map n → [part] */
function refs(obj){
  const out = new Map(), at = (k, x) => { const s = ',' + JSON.stringify(x === undefined ? null : x) + ',', re = /[",!]L(\d+)(?=[",])|ls\((\d+)\)/g; let m; while ((m = re.exec(s))){ const n = +(m[1] || m[2]); if (!out.has(n)) out.set(n, new Set()); out.get(n).add(k); } };
  for (const x of arr(obj.mixData)) at('ch' + (+x.destCh), x); for (const x of arr(obj.expoData)) at('in' + (+x.chn), x);
  for (const [i, x] of Object.entries(obj.logicalSw || {})) at('L' + (+i + 1), x); for (const [i, x] of Object.entries(obj.customFn || {})) at('sf' + i, x); for (const [i, x] of Object.entries(obj.timers || {})) at('tm' + i, x);
  for (const k of Object.keys(obj)) if (!['mixData', 'expoData', 'logicalSw', 'customFn', 'timers'].includes(k)) at(k, obj[k]); return out;
}
/* logical switches nothing uses, the last ones first; taken: those of EdgeTX Switcher and of the radio */
function freeLs(obj, taken){ const r = refs(obj), out = []; for (let n = 64; n > 0; n--) if (!(obj.logicalSw || {})[n - 1] && !r.has(n) && !(taken && taken.has(n))) out.push(n); return out; }
/* the numbers for k logical switches, rising: those of the link first, except those something else uses too */
function slots(k, obj, taken, l, homes){
  const r = refs(obj), own = [...(l && l.own) || []], mine = new Set(own.map(n => 'L' + n).concat(homes || [])), shared = own.filter(n => [...(r.get(n) || [])].some(p => !mine.has(p)));
  for (let k = 0; k < shared.length; k++) for (const n of own) if (!shared.includes(n) && (r.get(n) || new Set()).has('L' + shared[k])) shared.push(n);   /* and what they need themselves */
  const keep = own.filter(n => !shared.includes(n));
  const f = keep.sort((a, b) => a - b).slice(0, k), more = freeLs(obj, taken).slice(0, k - f.length); return f.length + more.length < k ? null : {nums:f.concat(more).sort((a, b) => a - b), drop:keep.filter(n => !f.includes(n)), shared};
}
/* the channel for a need: CH5 for arming, CH6 for the modes, the first free one for the others */
function channelFor(n, veh, fc, C, own){
  const free = C.free.filter(c => c >= 4 && !(own && own(c))), five = (c) => c !== 4 || n.id === 'arm' || (fc === 'none' && !(C.elrs && n.k !== 'on')), l = free.filter(five);
  if (n.id === 'arm') return free.includes(4) ? 4 : l.find(c => c > 4); if (n.id === 'mode' && fc === 'ap' && !C.elrs && free.includes(4)) return 4; if (n.id === 'mode' && free.includes(5)) return 5;
  const a = l.filter(c => c > 5 || (fc === 'none' && c > 3)); return a.length ? a[0] : l[0];
}
/* a new link, set as most pilots would */
function fresh(n, c, X){
  const l = {need:n.id, c:c.id, cond:[]}, os = optsOf(n, X.veh, X.fc), k = c.pos.length;
  if (n.def.includes('thr')) l.cond.push({k:GROUND.includes(X.veh) && n.k === 'cut' ? 'mid' : 'thr'}); if (n.def.includes('off') && X.armed) l.cond.push({k:'off'}); if (n.def.includes('hold')){ const m = X.ctls.find(q => q.t === 'm' && !q.unit && q.id !== c.id); if (m) l.cond.push({k:'sw', tok:m.pos[1].tok}); }
  if (n.own) l.name = T2(n.tag, X.g);
  if (n.k === 'arm' || n.k === 'cut') l.arm = true; else if (n.k === 'choice' || n.k === 'rates' || n.k === 'limit'){
    const pick = (i) => k <= os.length ? os[k === 2 && os.length > 2 && n.id !== 'mode' ? i * (os.length - 1) : i].id : os.length ? os[Math.min(i, os.length - 1)].id : '=' + T2(['POS', 'POS'], X.g) + (i + 1);
    l.v = [...Array(k).keys()].map(pick); if (n.k === 'choice') l.w = spread(k, n.own ? null : l.v); else { const f = n.k === 'rates' ? [60, 80, 100] : [60, 80, 100]; l.w = l.v.map((v, i) => { const q = os.findIndex(o => o.id === v); return f[q < 0 ? 2 : q]; }); if (n.k === 'rates') l.x = l.v.map(() => 0); else l.mid = GROUND.includes(X.veh); }
  } else if (c.t === 'p' && !n.pot && n.k !== 'var') Object.assign(l, {lim:50, below:false}); else if (c.t === 'm') l.act = 'hold'; else if (n.k !== 'var' && !n.pot) l.pos = [k - 1];
  if (n.k === 'on' || n.k === 'arm') l.w = [-100, 100]; if (n.src) l.src = 'Tmr1'; if (n.k === 'tmr') l.time = 0;
  return l;
}
/* everything to change in the model for a link (old: the link it replaces, as read; null for a new one).
   → {ls:Map n → def|null, mix:Map, inp:Map, sf:Map, tmr:Map, out, link} or {why} */
function plan(l, old, X){
  const n = need(l.need), {obj} = X, by = (ch) => arr(obj.mixData).filter(x => +x.destCh === ch), inputs = (i) => arr(obj.expoData).filter(x => +x.chn === i), ctl = (id) => X.ctls.find(c => c.id === id);
  const e = {ls:new Map(), mix:new Map(), inp:new Map(), sf:new Map(), tmr:new Map(), link:l}, env = {ctl, veh:X.veh, fc:X.fc, g:X.g, lines:by, inputs};
  let q = 0; const dry = compile(l, Object.assign({}, env, {next:() => ++q})); if (!dry) return {why:'shape'};
  const homes = old ? homesOf(old) : [], sl = slots(q, obj, X.taken, old, homes); if (!sl) return {why:'ls'}; let i = 0; const r = compile(l, Object.assign({}, env, {next:() => sl.nums[i++]}));
  for (const x of r.ls) e.ls.set(x.n, x.ls); for (const k of sl.drop) if (!e.ls.has(k)) e.ls.set(k, null);
  if (old) undo(old, X, e, l); for (const [ch, x] of Object.entries(r.mix)) e.mix.set(+ch, x); for (const [k, x] of Object.entries(r.inp)) e.inp.set(+k, x);
  if (r.sf){ let k = l.sfn; if (k === undefined) k = [...Array(64).keys()].find(z => !(obj.customFn || {})[z]); if (k === undefined) return {why:'sf'}; l.sfn = k; e.sf.set(k, r.sf); }
  if (r.tmr){ let k = l.tmrn; if (k === undefined) k = [0, 1, 2].find(z => { const t = (obj.timers || {})[z]; return !t || !t.mode || t.mode === 'OFF'; }); if (k === undefined) return {why:'tmr'}; l.tmrn = k; e.tmr.set(k, r.tmr); }
  e.out = r.out; return e;
}
const homesOf = (l) => (l.ch !== undefined ? ['ch' + l.ch] : []).concat((l.chs || []).map(c => 'ch' + c), l.sfn !== undefined ? ['sf' + l.sfn] : [], l.tmrn !== undefined ? ['tm' + l.tmrn] : []);
/* what the old link had written elsewhere than the new one */
function undo(old, X, e, l){
  const {obj} = X, by = (ch) => arr(obj.mixData).filter(x => +x.destCh === ch);
  if (old.ch !== undefined && old.ch !== l.ch) e.mix.set(old.ch, []); for (const c of old.chs || []) if (!(l.chs || []).includes(c)) e.mix.set(c, by(c).filter(x => !isCut(x)));
  for (const i of old.inp || []) if (!(l.inp || []).includes(i)){ const b = arr(obj.expoData).find(x => +x.chn === i); e.inp.set(i, [Object.assign({}, b, {swtch:'NONE', weight:'100', offset:'0', name:'', curve:{type:'1', value:'0'}})]); }
  if (old.sfn !== undefined && old.sfn !== l.sfn) e.sf.set(old.sfn, null); if (old.tmrn !== undefined && old.tmrn !== l.tmrn) e.tmr.set(old.tmrn, null);
}
function remove(old, X){
  const e = {ls:new Map(), mix:new Map(), inp:new Map(), sf:new Map(), tmr:new Map(), link:null}, sl = slots(0, X.obj, X.taken, old, homesOf(old)); for (const k of sl.drop) e.ls.set(k, null); undo(old, X, e, {}); return e;
}
return {plan, remove, VEH, FCS, FC_OF, CATS, NEEDS, MODES, GROUND, AIR, ARMCH, need, fits, optsOf, optTag, nameOf, controls, can, compile, read, parseSignal, expr, refs, freeLs, slots, channelFor, fresh, spread, isCut, ascii, key, modesOf, neg};
})();
if (typeof module !== 'undefined') module.exports = WIRES;
