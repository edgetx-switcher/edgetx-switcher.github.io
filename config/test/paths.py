"""Paths and browser settings of the workshop, wherever it is installed."""
import os, shutil
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
REF = Path(os.environ.get('SWPAGE_REF') or ROOT / 'reference' / 'swpage')
FIXT = ROOT / 'test' / 'fixtures'
URL = (ROOT / 'dist' / 'index.html').as_uri()
SHOTS = ROOT / 'shots'
SHOTS.mkdir(exist_ok=True)
TINY = str(REF / 'SCRIPTS' / 'SWPAGE' / 'TinyWhoop.txt')
FAKESD = str(FIXT / 'fakesd' / 'SD')
def launch_args(extra=None):
    """Chrome installed on the machine if present (CHROME overrides), else the Chromium of Playwright."""
    exe = os.environ.get('CHROME') or shutil.which('google-chrome') or shutil.which('chromium') or shutil.which('chromium-browser')
    kw = {'args': ['--no-sandbox'] + (extra or [])}
    if exe: kw['executable_path'] = exe
    return kw

# the guided tour opens once, on the first visit: essays that do not test it skip it
NO_TOUR = "try { localStorage.setItem('etxm.tourDone', 'true'); } catch (e) {}"
