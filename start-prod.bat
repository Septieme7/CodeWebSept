@echo off
title CodeWebSept - Mode PROD
cd /d "%~dp0"
setlocal enabledelayedexpansion

REM ============================================
REM Verification des prerequis
REM ============================================
where node >nul 2>nul
if errorlevel 1 (
  echo [ERREUR] Node.js n'est pas installe ou n'est pas dans le PATH.
  echo Installez Node.js depuis https://nodejs.org
  pause
  exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
  echo [ERREUR] npm n'est pas disponible.
  pause
  exit /b 1
)

if not exist "package.json" (
  echo [ERREUR] package.json introuvable dans le repertoire courant.
  pause
  exit /b 1
)

REM ============================================
REM Verification des dependances (node_modules)
REM ============================================
if not exist "node_modules" (
  echo.
  echo [INFO] Les dependances sont absentes. Installation en cours...
  call npm install
  if errorlevel 1 (
    echo [ERREUR] Echec de npm install.
    pause
    exit /b 1
  )
  echo [INFO] Dependances installees avec succes.
)

REM ============================================
REM Menu interactif
REM ============================================
:menu
cls
echo.
echo ============================================
echo    CodeWebSept - Mode PROD
echo ============================================
echo.
echo   1. Demarrer le serveur PROD (port 4008)
echo   2. Test pour debug
echo   3. Fermer / Sortir
echo.
set /p "choix=Choisissez une option (1-3) : "

if "%choix%"=="1" goto demarrer
if "%choix%"=="2" goto debug
if "%choix%"=="3" goto sortir

echo.
echo [ERREUR] Choix invalide. Veuillez entrer 1, 2 ou 3.
pause
goto menu

:demarrer
cls
echo.
echo [INFO] Build de production en cours...
call npm run build
if errorlevel 1 (
  echo [ERREUR] Echec du build de production.
  pause
  goto menu
)
echo.
echo [INFO] Lancement du serveur PROD sur le port 4008...
echo.
call npm run preview -- --port 4008
echo.
echo [INFO] Serveur arrete.
pause
goto menu

:debug
cls
echo.
echo [INFO] Lancement des tests de debug...
echo.
if exist "package.json" (
  findstr /C:"\"test\"" package.json >nul
  if !errorlevel!==0 (
    call npm run test
  ) else (
    echo [INFO] Aucun script test configure dans package.json.
    echo [INFO] Verifiez votre configuration manuellement.
  )
) else (
  echo [ERREUR] package.json introuvable.
)
echo.
pause
goto menu

:sortir
echo.
echo [INFO] Fermeture du script. A bientot !
exit /b 0
