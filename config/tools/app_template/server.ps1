# EdgeTX Switcher Config - local server (http://localhost:8765/)
# Serves only the files of this folder listed below, and only to this computer.
# (Serveur local : il ne sert que les fichiers de ce dossier, et seulement à cet ordinateur.)
$ErrorActionPreference = 'Stop'
$port = 8765
$fr = ((Get-UICulture).TwoLetterISOLanguageName -eq 'fr')   # French messages on a French Windows, English otherwise
$url  = "http://localhost:$port/"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$files = @{
  '/'                     = @('index.html',          'text/html; charset=utf-8')
  '/index.html'           = @('index.html',          'text/html; charset=utf-8')
  '/sw.js'                = @('sw.js',               'text/javascript; charset=utf-8')
  '/manifest.webmanifest' = @('manifest.webmanifest','application/manifest+json')
  '/icon-192.png'         = @('icon-192.png',        'image/png')
  '/icon-512.png'         = @('icon-512.png',        'image/png')
  '/icon-maskable.png'    = @('icon-maskable.png',   'image/png')
  '/voice/worker.js' = @('voice/worker.js', 'text/javascript; charset=utf-8')
  '/voice/ort.wasm.min.js' = @('voice/ort.wasm.min.js', 'text/javascript; charset=utf-8')
  '/voice/ort-wasm-simd-threaded.mjs' = @('voice/ort-wasm-simd-threaded.mjs', 'text/javascript; charset=utf-8')
  '/voice/ort-wasm-simd-threaded.wasm' = @('voice/ort-wasm-simd-threaded.wasm', 'application/wasm')
  '/voice/free-fr.wav' = @('voice/free-fr.wav', 'audio/wav')
  '/voice/free-en.wav' = @('voice/free-en.wav', 'audio/wav')
  '/voice/free-de.wav' = @('voice/free-de.wav', 'audio/wav')
  '/voice/free-es.wav' = @('voice/free-es.wav', 'audio/wav')
  '/voice/free-it.wav' = @('voice/free-it.wav', 'audio/wav')
  '/voice/free-pt.wav' = @('voice/free-pt.wav', 'audio/wav')
}

function Open-Browser {
  $cands = @(
    "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
    "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
    "$env:LocalAppData\Google\Chrome\Application\chrome.exe",
    "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
    "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe")
  $b = $cands | Where-Object { $_ -and (Test-Path $_) } | Select-Object -First 1
  if ($b) { Start-Process -FilePath $b -ArgumentList $url } else { Start-Process $url }
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($url)
try { $listener.Start() }
catch {
  # Port déjà utilisé : le serveur tourne probablement déjà dans une autre fenêtre.
  if ($fr) { Write-Host "Le port $port est déjà utilisé (serveur déjà lancé ?). Ouverture de $url" } else { Write-Host "Port $port is already in use (server already running?). Opening $url" }
  Open-Browser
  Start-Sleep -Seconds 3
  exit
}

Write-Host ""
if ($fr) {
  Write-Host "  EdgeTX Switcher Config : serveur local actif sur $url"
  Write-Host "  Fermez cette fenêtre pour l'arrêter."
  Write-Host "  Une fois l'application installée, elle s'ouvre aussi sans ce serveur."
} else {
  Write-Host "  EdgeTX Switcher Config: local server running at $url"
  Write-Host "  Close this window to stop it."
  Write-Host "  Once the app is installed, it also opens without this server."
}
Write-Host ""
Open-Browser

while ($listener.IsListening) {
  $ctx = $listener.GetContext()
  $res = $ctx.Response
  try {
    $path = $ctx.Request.Url.AbsolutePath
    if ($ctx.Request.HttpMethod -eq 'GET' -and $files.ContainsKey($path)) {
      $f = Join-Path $root $files[$path][0]
      if (Test-Path -LiteralPath $f) {
        $bytes = [System.IO.File]::ReadAllBytes($f)
        $res.ContentType = $files[$path][1]
        $res.Headers.Add('Cache-Control', 'no-cache')
        $res.ContentLength64 = $bytes.Length
        $res.OutputStream.Write($bytes, 0, $bytes.Length)
      } else { $res.StatusCode = 404 }
    } else { $res.StatusCode = 404 }
  } catch { try { $res.StatusCode = 500 } catch {} }
  finally { try { $res.Close() } catch {} }
}
