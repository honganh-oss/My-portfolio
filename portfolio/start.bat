@echo off
rem Double-click to preview the portfolio at http://localhost:3000
cd /d "%~dp0"
start "" http://localhost:3000
node server.js
pause
