$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot

$nodeDirectory = Join-Path $PSScriptRoot '.tools\node'
$nodeExecutable = Join-Path $nodeDirectory 'node.exe'
if (-not (Test-Path -LiteralPath $nodeExecutable)) {
    throw 'No se encuentra Node portable en .tools\node.'
}

# Estos ajustes solo afectan a este proceso y sus procesos hijos.
$env:PATH = "$nodeDirectory;$env:PATH"
$env:npm_config_cache = Join-Path $PSScriptRoot '.tools\npm-cache'
$env:npm_config_prefix = Join-Path $PSScriptRoot '.tools\npm-global'

if (-not (Test-Path -LiteralPath (Join-Path $PSScriptRoot 'node_modules\@sveltejs\kit\package.json'))) {
    & (Join-Path $nodeDirectory 'npm.cmd') ci
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}

& $nodeExecutable 'node_modules\vite\bin\vite.js' --host 127.0.0.1 --port 5173 --strictPort
