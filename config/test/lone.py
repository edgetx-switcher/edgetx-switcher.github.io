"""A settings file (.txt) opened by itself, for the tests of the pages only: since 0.24.0 the editor opens nothing but projects (the
settings file, its model and the structure together). Importing this module lets the page be looked at from inside (window.__etxTest)."""
import os
from pathlib import Path
from playwright.async_api import Browser
_new = Browser.new_context
async def _context(self, *a, **k):
    ctx = await _new(self, *a, **k); await ctx.add_init_script('window.__etxTest = window.__etxTest || {};'); return ctx
if Browser.new_context is not _context and not getattr(Browser, '_lone', False): Browser.new_context = _context; Browser._lone = True

async def open_txt(pg, path=None, name='TinyWhoop.txt'):
    """path: a file; none: the text put in window.__fs.text"""
    if path is None: await pg.evaluate("n => __etxTest.openText(__fs.text, n)", name); return
    b = Path(path).read_bytes(); t = b.decode('utf-16') if b[:2] in (b'\xff\xfe', b'\xfe\xff') else b.decode('utf-8-sig')
    await pg.evaluate("([t, n, d]) => __etxTest.openText(t, n, d)", [t, os.path.basename(str(path)), round(os.path.getmtime(path) * 1000)])

async def new_txt(pg, name='MonModele'):
    """an empty settings file, not saved yet"""
    await pg.evaluate("n => __etxTest.newText(n)", name)

async def text_now(pg):
    """the settings file as it would be written now"""
    return await pg.evaluate("__etxTest.text()")
