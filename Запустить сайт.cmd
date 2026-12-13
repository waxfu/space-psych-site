@echo off
rem =====================================================
rem  SPACE - website launcher
rem  Double-click this file to open the website.
rem  Keep this file inside the website folder.
rem =====================================================
if not exist "%~dp0index.html" (
  echo Oops! index.html not found.
  echo Keep this file in the website folder.
  pause
  exit /b 1
)
start "" "%~dp0index.html"
exit /b 0
