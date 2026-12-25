#!/bin/sh
cd "$(dirname "$0")" || exit 1
if ! command -v python3 >/dev/null 2>&1; then
  echo
  echo "Python 3 is needed for this offline launcher, and it is not installed on this Mac."
  echo "Easier: use the online page instead (see README.txt), nothing to install."
  echo
  echo "Python 3 est nécessaire pour ce lanceur hors ligne, et il n'est pas installé sur ce Mac."
  echo "Plus simple : utilisez la page en ligne (voir README.txt, partie française), rien à installer."
  echo
  printf "Press Enter / Appuyez sur Entrée..."; read dummy; exit 1
fi
exec python3 server.py
