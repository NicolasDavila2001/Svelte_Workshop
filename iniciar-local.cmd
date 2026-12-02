@echo off
setlocal
cd /d "%~dp0"
set "PATH=%CD%\.tools\node;%PATH%"
set "npm_config_cache=%CD%\.tools\npm-cache"
set "npm_config_prefix=%CD%\.tools\npm-global"
if not exist ".tools\node\node.exe" (
  echo No se encuentra Node portable en .tools\node.
  exit /b 1
)
if not exist "node_modules\@sveltejs\kit\package.json" (
  call ".tools\node\npm.cmd" ci
  if errorlevel 1 exit /b 1
)
".tools\node\node.exe" "node_modules\vite\bin\vite.js" --host 127.0.0.1 --port 5173 --strictPort
