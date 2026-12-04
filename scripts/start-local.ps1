$ErrorActionPreference = 'Stop'

$port = 5174
$url = "http://127.0.0.1:$port/"
$browserUrl = "http://localhost:$port/"
$projectRoot = Split-Path -Parent $PSScriptRoot
$viteEntrypoint = Join-Path $projectRoot 'node_modules/vite/bin/vite.js'
$logDirectory = Join-Path $env:TEMP 'educacao-interativa'
$pidFile = Join-Path $logDirectory 'vite.pid'

function Get-ServedHtml {
  try {
    $response = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 2
    if ([int]$response.StatusCode -eq 200) {
      return [string]$response.Content
    }
  }
  catch {
    return $null
  }

  return $null
}

$currentHtml = Get-ServedHtml
if ($currentHtml -and $currentHtml.Contains('/@vite/client') -and $currentHtml.Contains('Educação Interativa')) {
  Write-Host "O projeto já está rodando em $browserUrl"
  exit 0
}

$listener = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue |
  Select-Object -First 1
if ($listener) {
  $owner = Get-Process -Id $listener.OwningProcess -ErrorAction SilentlyContinue
  $ownerName = if ($owner) { $owner.ProcessName } else { 'processo desconhecido' }
  throw "A porta $port está ocupada por $ownerName (PID $($listener.OwningProcess)). Feche esse servidor antes de iniciar este projeto."
}

if (-not (Test-Path -LiteralPath $viteEntrypoint)) {
  throw "O Vite não está instalado neste projeto. Execute npm install na pasta do projeto e tente novamente."
}

$node = Get-Command node.exe -ErrorAction SilentlyContinue
if (-not $node) {
  throw 'Node.js não foi encontrado. Instale Node.js 20.19+ ou 22.12+ e tente novamente.'
}

New-Item -ItemType Directory -Path $logDirectory -Force | Out-Null
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$stdoutLog = Join-Path $logDirectory "vite-$stamp.log"
$stderrLog = Join-Path $logDirectory "vite-$stamp-error.log"
$arguments = '"' + $viteEntrypoint + '" --host 127.0.0.1 --port 5174 --strictPort --bypass-lock'
$startParameters = @{
  FilePath = $node.Source
  ArgumentList = $arguments
  WorkingDirectory = $projectRoot
  WindowStyle = 'Hidden'
  RedirectStandardOutput = $stdoutLog
  RedirectStandardError = $stderrLog
  PassThru = $true
}

$server = Start-Process @startParameters
Set-Content -LiteralPath $pidFile -Value $server.Id -NoNewline

for ($attempt = 0; $attempt -lt 40; $attempt++) {
  $html = Get-ServedHtml
  if ($html -and $html.Contains('/@vite/client') -and $html.Contains('Educação Interativa')) {
    Write-Host "Projeto iniciado em $browserUrl"
    Write-Host 'O servidor continua ativo em segundo plano.'
    Write-Host "Registros: $logDirectory"
    exit 0
  }

  $server.Refresh()
  if ($server.HasExited) {
    Remove-Item -LiteralPath $pidFile -Force -ErrorAction SilentlyContinue
    $details = if (Test-Path -LiteralPath $stderrLog) {
      (Get-Content -LiteralPath $stderrLog -Tail 15 | Out-String).Trim()
    }
    else {
      'Sem detalhes no registro de erro.'
    }
    throw "O servidor encerrou durante a inicialização: $details"
  }

  Start-Sleep -Milliseconds 250
}

Stop-Process -Id $server.Id -Force -ErrorAction SilentlyContinue
Remove-Item -LiteralPath $pidFile -Force -ErrorAction SilentlyContinue
throw "O servidor iniciou, mas não respondeu em $url. Consulte os registros em $logDirectory."
