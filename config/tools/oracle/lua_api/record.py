#!/usr/bin/env python3
"""What EdgeTX really answers to a Lua script, recorded for test/luaapi.js.

usage: record.py <gtests-radio built with zz_screen.cpp> <work folder>
Runs of the whole firmware, each with one function script that writes what it gets, or that speaks:
  full   every source, every position of switch, the whole model as model.get... gives it (full.lua), on the model of the tests
  rich   the same on a model that uses almost everything
  args   what each function answers to good and bad arguments (args.lua)
  mixes  a mix script and the names of its outputs, its menu on and off (radio and model)
  voice  120 gestures on a script that speaks (fixtures/lua/voice.lua): each sound and its time"""
import gzip, json, os, pathlib, random, re, shutil, subprocess, sys
HERE = pathlib.Path(__file__).resolve().parent; FX = HERE.parents[2]/'test'/'fixtures'
GT, WORK = pathlib.Path(sys.argv[1]).resolve(), pathlib.Path(sys.argv[2]).resolve(); WORK.mkdir(parents=True, exist_ok=True)
rd = lambda f: (FX/f).read_text(encoding='latin1').replace('\r\n', '\n')

def sections(t):
    d, k = {}, None
    for l in t.split('\n'):
        m = re.match(r'^([A-Za-z]\w*):', l)
        if m: k = m.group(1); d[k] = [l]
        elif k and l.strip(): d[k].append(l)
    return d
join = lambda d: '\n'.join('\n'.join(v) for v in d.values()) + '\n'
sf = lambda i, s, f, d: ['   %d:' % i, '      swtch: "%s"' % s, '      func: %s' % f, '      def: "%s"' % d]

def models():
    base = sections(rd('tinywhoop_20261213.yml')); base['customFn'] = ['customFn: '] + sf(0, 'ON', 'PLAY_SCRIPT', 'probe,1,On') + sf(1, 'SA2', 'PLAY_SOUND', 'Wrn1,1,5'); base.pop('screenData', None)
    mix, log = sections(rd('sim_mixer.yml')), sections(rd('sim_logic.yml')); rich = dict(base)
    for k in ('flightModeData', 'gvars', 'expoData', 'mixData', 'limitData', 'curves', 'points'): rich[k] = mix[k]
    rich['logicalSw'] = log['logicalSw']; rich['gvars'] = [l.replace('name: ""', 'name: "Gz"') for l in rich['gvars']]
    fn = [('SA2', 'OVERRIDE_CHANNEL', '3,-45,1'), ('SB0', 'TRAINER', 'sticks,1'), ('SB1', 'TRAINER', 'Thr,1'), ('SB2', 'TRAINER', 'chans,0'), ('ON', 'RESET', 'Tmr2,1'), ('L3', 'RESET', 'All,1'), ('L4', 'RESET', 'Tele,1'), ('L4', 'RESET', 'Trims,1'), ('L4', 'RESET', '2,1'), ('SC0', 'SET_TIMER', 'Tmr1,95,1'),
          ('SC1', 'ADJUST_GVAR', '2,Cst,-33,1'), ('SC1', 'ADJUST_GVAR', '3,Src,SA,1'), ('SC1', 'ADJUST_GVAR', '4,GVar,gv(1),1'), ('SC1', 'ADJUST_GVAR', '5,IncDec,-4,1'), ('SA1', 'VOLUME', 'P1,1'), ('SA1', 'BACKLIGHT', 'P2,1'), ('SA1', 'PLAY_SOUND', 'Ring,1,5'), ('SA0', 'PLAY_TRACK', 'armed,1,1x'), ('SA0', 'PLAY_TRACK', 'nope,1,!1x'),
          ('SA0', 'PLAY_VALUE', 'tele(1),1,10'), ('SA0', 'PLAY_VALUE', 'gv(2),0,1x'), ('SA0', 'BACKGND_MUSIC', 'music,1'), ('SA0', 'HAPTIC', '2,1,3'), ('SA0', 'LOGS', '10,1'), ('SA0', 'SET_SCREEN', '2,1'), ('!SB2', 'PUSH_CUST_SWITCH', '2,15,1'), ('SD2', 'SET_FAILSAFE', 'Ext,1'), ('FM1', 'VARIO', '1'), ('TrimThrUp', 'SCREENSHOT', '1'),
          ('T3', 'RACING_MODE', '1'), ('TELEMETRY_STREAMING', 'INSTANT_TRIM', '1'), ('SE2', 'ADJUST_GVAR', '6,SrcRaw,T2,1'), ('SA0', 'PLAY_TRACK', 'old,1x'), ('SA0', 'PLAY_SOUND', 'Bp1,4'), ('SA0', 'HAPTIC', '1,!1x')]
    for i, x in enumerate(fn): rich['customFn'] = rich['customFn'] + sf(2 + i, *x)
    rich['timers'] = '''timers: 
   0:
      start: 300
      value: 12
      mode: THR
      swtch: "SA2"
      countdownBeep: 2
      minuteBeep: 1
      persistent: 1
      countdownStart: -1
      showElapsed: 1
      extraHaptic: 1
      name: "VOL"
   1:
      start: 0
      value: 0
      mode: ON
      swtch: "L4"
      countdownBeep: 0
      minuteBeep: 0
      persistent: 0
      countdownStart: 1
      showElapsed: 0
      extraHaptic: 0
      name: ""'''.split('\n')
    rich['telemetrySensors'] = rich['telemetrySensors'] + '''   12:
      id1: 
         persistentValue: 0
      id2: 
         formula: FORMULA_MAX
      label: "MaxC"
      subId: 0
      type: TYPE_CALCULATED
      unit: 1
      prec: 2
      autoOffset: 0
      filter: 0
      logs: 1
      persistent: 0
      onlyPositive: 0
      cfg: 
         calc: 
            sources: 
               0:
                  val: 1'''.split('\n')
    rich['swashR'] = '''swashR: 
   type: TYPE_120
   value: 40
   collectiveSource: "Thr"
   aileronSource: "I3"
   elevatorSource: "NONE"
   collectiveWeight: 60
   aileronWeight: -60
   elevatorWeight: 30'''.split('\n')
    t = join(rich); t, n = re.subn(r'(\n   SW2:\n      name: )""', r'\1"ARM"', t, count=1); assert n == 1
    r = re.sub(r'^checksum:.*\n', '', rd('radio_20261213.yml'), flags=re.M); r = re.sub(r'(?m)^currModelFilename:.*$', 'currModelFilename: "model1.yml"', r); r2, n = re.subn(r'(\n   SB:\n      name: )""', r'\1"Pid"', r, count=1); assert n == 1; r2, n = re.subn(r'(\n   P1:\n      type: \w+\n      inv: \d\n      name: )""', r'\1"Vol"', r2, count=1); assert n == 1
    return {'full':[join(base), r], 'rich':[t, r2]}

def run(name, model, radio, script, scen, mix=None):
    d = WORK/name; shutil.rmtree(d, ignore_errors=True)
    for p in ('RADIO', 'MODELS', 'SCRIPTS/FUNCTIONS'): (d/p).mkdir(parents=True)
    (d/'RADIO/radio.yml').write_text(radio, encoding='latin1'); (d/'MODELS/model1.yml').write_text(model, encoding='latin1'); (d/'SCRIPTS/FUNCTIONS/probe.lua').write_text(script, encoding='utf-8'); (d/'scen.txt').write_text('\n'.join(scen) + '\n')
    if mix: (d/'SCRIPTS/MIXES').mkdir(); (d/'SCRIPTS/MIXES/vary.lua').write_text(mix, encoding='utf-8')
    env = dict(os.environ, SCREEN_SD=str(d), SCREEN_SCEN=str(d/'scen.txt'), SCREEN_OUT=str(d/'out.txt'), SCREEN_PLAY=str(d/'play.txt'))
    subprocess.run([str(GT), '--gtest_filter=Screen.Run'], stdout=(d/'log.txt').open('w'), stderr=subprocess.STDOUT, env=env); return d

M = models(); full, args = (HERE/'full.lua').read_text(encoding='utf-8'), (HERE/'args.lua').read_text(encoding='utf-8'); out = {'firmware':'EdgeTX 2.12.5 (TX15), native build of its sources'}
for n in ('full', 'rich'): d = run(n, *M[n], full, ['wait 4500']); out[n] = {'model':M[n][0], 'radio':M[n][1], 'lines':(d/'probe.txt').read_text(encoding='latin1').strip().split('\n')}
d = run('args', *M['full'], args, ['wait 4500']); out['args'] = {'lines':(d/'probe.txt').read_text(encoding='latin1').strip().split('\n')}
random.seed(11); two, pos, SW = {'SE', 'SF'}, dict.fromkeys(['SA', 'SB', 'SC', 'SD', 'SE', 'SF'], -1), ['SA', 'SB', 'SC', 'SD', 'SE', 'SF']; g = [['ana', 2, -1024], ['ana', 4, -1024], ['wait', 4000]]; W = lambda: ['wait', random.choice([350, 450, 700, 900, 1500])]
for _ in range(120):
    if random.random() < .25: g += [['ana', *random.choice([(2, -1024), (2, -900), (2, 0), (2, 1024), (4, -1024), (4, -1000), (4, 500)])], W()]
    k = random.choice(SW); v = random.choice([x for x in ([-1, 1] if k in two else [-1, 0, 1]) if x != pos[k]]); pos[k] = v; g += [['sw', k, v], W()]
d = run('voice', *M['full'], (FX/'lua'/'voice.lua').read_text(encoding='utf-8'), ['sw %d %d' % (SW.index(x[1]), x[2]) if x[0] == 'sw' else ' '.join(map(str, x)) for x in g])
out['voice'] = {'gestures':g, 'play':[[int(l.split(' ', 1)[0]), l.split(' ', 1)[1]] for l in (d/'play.txt').read_text(encoding='latin1').strip().split('\n')]}
# a mix script: its outputs among the sources, as another script sees them
MIX = 'return { input = {{"in", SOURCE}}, output = {"out", "two"}, run = function(a) return a // 2 + 7, 55 end }'
SEEN = '''local n = 0 return {run = function() n = n + 1 if n ~= 30 then return end local id, l = getFieldInfo("lua1"), {} for i, k in sources(33, 40) do l[#l + 1] = i .. "=" .. k end local f = io.open("/probe.txt", "w")
io.write(f, table.concat({tostring(id and id.id), tostring(id and id.name), tostring(getSourceName(33)), tostring(getSourceName(34)), tostring(getSourceName(35)), tostring(getValue("lua1")), tostring(getValue("lua2")), tostring(getSourceIndex(CHAR_LUA .. "Vary/out")), table.concat(l, ",")}, "|") .. "\\n") io.close(f) end}'''
out['mixes'] = {'mix':MIX, 'script':SEEN, 'got':[]}
for rf in '10':
    for mf in ('GLOBAL', 'ON', 'OFF'):
        m = re.sub(r'modelCustomScriptsDisabled: \w+', 'modelCustomScriptsDisabled: ' + mf, M['full'][0]).replace('mixData:', 'scriptsData: \n   0: \n      file: "vary"\n      name: "Vary"\n      inputs: \n         0: \n            u: \n               source: "SD"\nmixData:', 1); r = re.sub(r'modelCustomScriptsDisabled: \d', 'modelCustomScriptsDisabled: ' + rf, M['full'][1])
        d = run('mixes', m, r, SEEN, ['wait 4500'], MIX); out['mixes']['got'].append([m, r, (d/'probe.txt').read_text(encoding='utf-8').strip()])
# the buttons of the radio, in groups: SW1 to SW3 (group 1), SW4 to SW6 (group 2, one always on); channels 21 and 22 follow the groups
B = sections(M['full'][0]); cs, i = [], 0
for l in B['customSwitches']:
    if re.match(r'^   SW\d', l): i += 1
    cs.append(re.sub(r'group: \d', 'group: %d' % (1 if i < 4 else 2), re.sub(r'type: \w+', 'type: 2POS', re.sub(r'state: \d', 'state: %d' % (i in (2, 5)), re.sub(r'start: \w+', 'start: START_PREVIOUS', l)))))
B['customSwitches'] = cs; B['cfsGroupOn'] = ['cfsGroupOn: ', '   1:', '      v: 0', '   2:', '      v: 1']
for c, src in ((20, 'GR1'), (21, 'GR2')): B['mixData'] = B['mixData'] + '\n'.join([' -', '   destCh: %d' % c, '   srcRaw: "%s"' % src, '   carryTrim: 0', '   mixWarn: 0', '   mltpx: ADD', '   delayPrec: 0', '   speedPrec: 0', '   flightModes: 000000000', '   weight: 100', '   offset: 0', '   swtch: "NONE"', '   delayUp: 0', '   delayDown: 0', '   speedUp: 0', '   speedDown: 0', '   name: ""']).split('\n')
script = 'local last = "" return {run = function() local s = "" for i = 1, 6 do s = s .. (getValue("SW" .. i) > 0 and "1" or "0") end s = s .. " " .. getValue("ch21") .. " " .. getValue("ch22") if s ~= last then last = s playFile("/P/" .. s) end end}\n'
press = [random.randint(1, 6) for _ in range(40)]; d = run('buttons', join(B), M['full'][1], script, ['wait 2000'] + [x for p in press for x in ('press %d' % p, 'wait 300')])
out['buttons'] = {'model':join(B), 'press':press, 'script':script, 'play':[l.split(' ', 1)[1] for l in (d/'play.txt').read_text(encoding='latin1').strip().split('\n')]}
with gzip.GzipFile(FX/'luaapi_reference.json.gz', 'wb', mtime=0) as f: f.write(json.dumps(out, ensure_ascii=False, separators=(',', ':')).encode())
print({k:len(v.get('lines', v.get('play', []))) for k, v in out.items() if isinstance(v, dict)})
