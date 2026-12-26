@echo off
setlocal
cd /d "%~dp0"
title VoltRush Racers - localhost
where node.exe >nul 2>nul
if errorlevel 1 (
  echo Install Node.js LTS from https://nodejs.org/ and restart this file.
  pause
  exit /b 1
)
node source\pack.cjs
if errorlevel 1 (
  pause
  exit /b 1
)
node server.cjs
if errorlevel 1 pause
