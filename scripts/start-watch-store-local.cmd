@echo off
set "PATH=C:\tmp\node-v24.16.0-win-x64;%PATH%"
set "PORT=5173"
set "BASE_PATH=/"
cd /d "%~dp0\.."
pnpm.cmd --filter @workspace/watch-store run dev
