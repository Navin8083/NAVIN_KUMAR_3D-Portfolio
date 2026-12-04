@echo off
title Navin Kumar - 3D Portfolio Dev Server
cd /d "%~dp0"
set PATH=%~dp0.node\node-v20.18.0-win-x64;%PATH%
echo ====================================================
echo  Launching Navin Kumar - Futuristic 3D Portfolio...
echo  Local Server: http://localhost:3000
echo ====================================================
npm run dev
pause

