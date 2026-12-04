$ErrorActionPreference = 'Stop'

$projectRoot = Split-Path -Parent $PSScriptRoot
$viteEntrypoint = Join-Path $projectRoot 'node_modules/vite/bin/vite.js'
$pidFile = Join-Path $env:TEMP 'educacao-interativa/vite.pid'

if (-not (Test-Path -LiteralPath $pidFile)) {
  Write-Host 'Não há um servidor iniciado pelo atalho local para encerrar.'
  exit 0
}

$serverId = 0
if (-not [int]::TryParse((Get-Content -LiteralPath $pidFile -Raw), [ref]$serverId)) {
  Remove-Item -LiteralPath $pidFile -Force
  throw 'O identificador salvo do servidor está inválido. Removi o arquivo antigo sem encerrar outros processos.'
}

$server = Get-CimInstance -ClassName Win32_Process -Filter "ProcessId = $serverId" -ErrorAction SilentlyContinue
if (-not $server) {
  Remove-Item -LiteralPath $pidFile -Force
  Write-Host 'O servidor já estava encerrado.'
  exit 0
}

if (-not $server.CommandLine -or -not $server.CommandLine.Contains($viteEntrypoint)) {
  throw "O PID $serverId não corresponde ao Vite deste projeto. Não encerrei esse processo."
}

Stop-Process -Id $serverId -Force
Remove-Item -LiteralPath $pidFile -Force
Write-Host 'Servidor local encerrado.'
