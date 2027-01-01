@echo off
setlocal
title Progression Finder
cd /d "%~dp0" || goto error
echo Para detener el servidor, presiona Ctrl+C.
call npm.cmd run dev -- --open /progression-finder/ %*
if errorlevel 1 goto error
exit /b 0

:error
echo No se pudo iniciar Progression Finder. Revisa el error de arriba.
pause
exit /b 1
