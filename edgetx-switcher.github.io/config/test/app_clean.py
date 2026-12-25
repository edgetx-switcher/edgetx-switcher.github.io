"""Offline app on a clean machine (simulated): the zip unpacked in an empty folder, nothing else installed but Python;
launcher messages in English (French on a French system), launchers without Python 3 explain what to do,
Windows files in the form Windows expects, README in English first, then French."""
import os, shutil, subprocess, sys, tempfile, time, urllib.request, zipfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from paths import ROOT

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)

tmp = tempfile.mkdtemp()
zipfile.ZipFile(ROOT / 'dist' / 'EdgeTX-Switcher-Config-App.zip').extractall(tmp)
app = os.path.join(tmp, 'EdgeTX Switcher Config')
names = sorted(os.listdir(app))
check({'index.html', 'README.txt', 'Start EdgeTX Switcher Config (Windows).bat', 'Start EdgeTX Switcher Config (Mac).command', 'start-linux.sh'} <= set(names), 'zip unpacks to one folder with the tool, README and launchers')
check(not any('LISEZMOI' in n or 'Lancer' in n or 'serveur' in n for n in names), 'file names in English')
zi = {i.filename.split('/')[-1]: i for i in zipfile.ZipFile(ROOT / 'dist' / 'EdgeTX-Switcher-Config-App.zip').infolist()}
for n in ('Start EdgeTX Switcher Config (Mac).command', 'start-linux.sh', 'server.py'):
    check((zi[n].external_attr >> 16) & 0o111, '%s is executable in the zip (Mac / Linux unzip keeps it)' % n)
bat = open(os.path.join(app, 'Start EdgeTX Switcher Config (Windows).bat'), 'rb').read()
check(b'\r\n' in bat and b'\n' not in bat.replace(b'\r\n', b'') and all(c < 128 for c in bat), '.bat: Windows line ends, plain ASCII (no accent garbled in the console)')
check(b'server.ps1' in bat and b'Extract All' in bat, '.bat: tells to extract the zip when started from inside it')
check(open(os.path.join(app, 'server.ps1'), 'rb').read(3) == b'\xef\xbb\xbf', 'server.ps1: UTF-8 BOM kept (PowerShell 5.1)')
rd = open(os.path.join(app, 'README.txt'), encoding='utf-8-sig').read()
check(rd.index('offline app') < rd.index('application hors ligne') and 'never leave' in rd.split('----')[0], 'README: English first (privacy promise on top), then French')

def run(env_lang):
    env = {'PATH': os.environ['PATH'], 'HOME': tmp}
    if env_lang: env['LANG'] = env_lang
    stub = "import runpy, webbrowser, subprocess; webbrowser.open = lambda *a, **k: None; subprocess.call = lambda *a, **k: 1\n" \
           "def nope(*a, **k): raise OSError()\nsubprocess.Popen = nope\nrunpy.run_path('server.py', run_name='__main__')"
    p = subprocess.Popen([sys.executable, '-I', '-u', '-c', stub], cwd=app, env=env, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    for _ in range(50):
        try: urllib.request.urlopen('http://localhost:8765/'); break
        except Exception: time.sleep(0.1)
    ok = urllib.request.urlopen('http://localhost:8765/').status == 200
    p.terminate(); out = p.communicate(timeout=5)[0]
    return ok, out
ok, out = run(None)
check(ok and 'local server running' in out, 'Python only, no other software, English system: tool served, English message')
ok, out = run('fr_FR.UTF-8')
check(ok and 'serveur local actif' in out, 'French system: French message')

# launchers with no Python 3 on the machine
nopy = tempfile.mkdtemp()
for tool in ('sh', 'dirname', 'printf', 'cat'):
    w = shutil.which(tool)
    if w: os.symlink(w, os.path.join(nopy, tool))
for n, want in (('Start EdgeTX Switcher Config (Mac).command', 'online page'), ('start-linux.sh', 'package manager')):
    r = subprocess.run(['sh', os.path.join(app, n)], env={'PATH': nopy}, input='\n', capture_output=True, text=True, timeout=10)
    check(r.returncode != 0 and want in r.stdout and 'Python 3' in r.stdout and 'est nécessaire' in r.stdout, '%s without Python 3: explains what to do (English, then French)' % n)
shutil.rmtree(tmp, ignore_errors=True); shutil.rmtree(nopy, ignore_errors=True)
print('app_clean OK')
