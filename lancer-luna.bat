@echo off
cd /d "%~dp0"
echo Lancement du serveur Luna IA...
echo.

if not exist ".env" (
  echo ATTENTION : le fichier .env est introuvable.
  echo Copie .env.example en .env puis ajoute ta cle API.
  echo.
)

node server.js
echo.
pause
