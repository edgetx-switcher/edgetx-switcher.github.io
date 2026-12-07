#!/bin/sh
cd "$(dirname "$0")" || exit 1
if ! command -v python3 >/dev/null 2>&1; then
  echo "Python 3 is needed for this launcher: install it with your package manager (for example: sudo apt install python3)."
  echo "Python 3 est nécessaire pour ce lanceur : installez-le avec votre gestionnaire de paquets (par exemple : sudo apt install python3)."
  exit 1
fi
exec python3 server.py
