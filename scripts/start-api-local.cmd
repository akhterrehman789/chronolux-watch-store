@echo off
set "PATH=C:\tmp\node-v24.16.0-win-x64;%PATH%"
set "PORT=5000"
set "NODE_ENV=development"
cd /d "%~dp0\.."
call pnpm.cmd --filter @workspace/api-server run build
call pnpm.cmd --filter @workspace/api-server run start
