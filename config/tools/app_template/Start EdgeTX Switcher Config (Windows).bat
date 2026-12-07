@echo off
title EdgeTX Switcher Config - local server
if not exist "%~dp0server.ps1" (
  echo.
  echo  Please extract the zip file first: right-click the zip file, then "Extract All...".
  echo  Then open the extracted folder and double-click this file again.
  echo.
  echo  Veuillez d'abord extraire le fichier zip : clic droit sur le fichier zip, puis "Extraire tout...".
  echo  Ouvrez ensuite le dossier extrait et double-cliquez de nouveau sur ce fichier.
  echo.
  pause
  exit /b 1
)
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"
