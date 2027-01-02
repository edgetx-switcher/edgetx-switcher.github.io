#!/usr/bin/env python3
"""EdgeTX Switcher Config - local server (http://localhost:8765/), for Mac and Linux.
Serves only the files of this folder listed below, and only to this computer.
(Serveur local pour Mac et Linux : il ne sert que les fichiers de ce dossier, et seulement à cet ordinateur.)"""
import http.server, locale, os, socket, subprocess, sys, webbrowser

PORT = 8765
URL = f"http://localhost:{PORT}/"
ROOT = os.path.dirname(os.path.abspath(__file__))
FILES = {
    "/": ("index.html", "text/html; charset=utf-8"),
    "/index.html": ("index.html", "text/html; charset=utf-8"),
    "/sw.js": ("sw.js", "text/javascript; charset=utf-8"),
    "/manifest.webmanifest": ("manifest.webmanifest", "application/manifest+json"),
    "/icon-192.png": ("icon-192.png", "image/png"),
    "/icon-512.png": ("icon-512.png", "image/png"),
    "/icon-maskable.png": ("icon-maskable.png", "image/png"),
    "/voice/worker.js": ("voice/worker.js", "text/javascript; charset=utf-8"),
    "/voice/ort.wasm.min.js": ("voice/ort.wasm.min.js", "text/javascript; charset=utf-8"),
    "/voice/ort-wasm-simd-threaded.mjs": ("voice/ort-wasm-simd-threaded.mjs", "text/javascript; charset=utf-8"),
    "/voice/ort-wasm-simd-threaded.wasm": ("voice/ort-wasm-simd-threaded.wasm", "application/wasm"),
    "/voice/free-fr.wav": ("voice/free-fr.wav", "audio/wav"),
    "/voice/free-en.wav": ("voice/free-en.wav", "audio/wav"),
    "/voice/free-de.wav": ("voice/free-de.wav", "audio/wav"),
    "/voice/free-es.wav": ("voice/free-es.wav", "audio/wav"),
    "/voice/free-it.wav": ("voice/free-it.wav", "audio/wav"),
    "/voice/free-pt.wav": ("voice/free-pt.wav", "audio/wav"),
}

def french():
    """Messages in French when the computer is set to French, in English otherwise."""
    for k in ("LC_ALL", "LC_MESSAGES", "LANGUAGE", "LANG"):
        v = os.environ.get(k, "")
        if v:
            return v.lower().startswith("fr")
    try:
        return (locale.getlocale()[0] or "").lower().startswith("fr")
    except Exception:
        return False

FR = french()

def open_browser():
    if sys.platform == "darwin":
        for app in ("Google Chrome", "Microsoft Edge"):
            if subprocess.call(["open", "-a", app, URL], stderr=subprocess.DEVNULL) == 0:
                return
    else:
        for exe in ("google-chrome", "chromium", "chromium-browser", "microsoft-edge"):
            try:
                subprocess.Popen([exe, URL], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                return
            except OSError:
                pass
    webbrowser.open(URL)

class H(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        item = FILES.get(self.path.split("?")[0])
        path = os.path.join(ROOT, item[0]) if item else None
        if not path or not os.path.isfile(path):
            self.send_error(404)
            return
        with open(path, "rb") as f:
            data = f.read()
        self.send_response(200)
        self.send_header("Content-Type", item[1])
        self.send_header("Cache-Control", "no-cache")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)
    def log_message(self, *a):
        pass

try:
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", PORT), H)
except OSError:
    print(f"Le port {PORT} est déjà utilisé (serveur déjà lancé ?). Ouverture de {URL}" if FR else f"Port {PORT} is already in use (server already running?). Opening {URL}")
    open_browser()
    sys.exit(0)
print(f"\n  EdgeTX Switcher Config : serveur local actif sur {URL}\n  Fermez cette fenêtre (ou Ctrl+C) pour l'arrêter.\n  Une fois l'application installée, elle s'ouvre aussi sans ce serveur.\n" if FR else
      f"\n  EdgeTX Switcher Config: local server running at {URL}\n  Close this window (or press Ctrl+C) to stop it.\n  Once the app is installed, it also opens without this server.\n")
open_browser()
try:
    srv.serve_forever()
except KeyboardInterrupt:
    pass
