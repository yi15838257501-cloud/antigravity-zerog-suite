param(
  [switch]$NoI18n,
  [switch]$Uninstall,
  [switch]$NoRestart
)

$ErrorActionPreference = 'Stop'

function Get-RuntimeNode {
  $cmd = Get-Command node -CommandType Application -ErrorAction SilentlyContinue
  if ($cmd) { return $cmd.Source }
  $agyNode = Join-Path $env:APPDATA 'Antigravity\bin\agy-node.cmd'
  if (Test-Path -LiteralPath $agyNode) { return $agyNode }
  throw '未检测到 Node.js，请先安装 Node.js (>= 20) 或启动过一次 Antigravity 客户端。'
}

$nodeBin = Get-RuntimeNode
$extraArgs = @()
if ($NoI18n) { $extraArgs += '--no-i18n' }
if ($Uninstall) { $extraArgs += '--uninstall' }
if ($NoRestart) { $extraArgs += '--no-restart' }

$localSetup = if ($PSScriptRoot) { Join-Path $PSScriptRoot 'scripts\setup.mjs' } else { '' }
if ($localSetup -and (Test-Path -LiteralPath $localSetup)) {
  & $nodeBin $localSetup @extraArgs
  exit $LASTEXITCODE
}

$zipUrl = 'https://codeload.github.com/yi15838257501-cloud/antigravity-zerog-suite/zip/refs/heads/main'
$tmpRoot = Join-Path ([System.IO.Path]::GetTempPath()) ("zerog-suite-" + [System.Guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $tmpRoot -Force | Out-Null
try {
  $zipFile = Join-Path $tmpRoot 'suite.zip'
  Write-Host "[Zero-G Suite] 正在拉取安装套件: $zipUrl"
  Invoke-WebRequest -Uri $zipUrl -OutFile $zipFile -UseBasicParsing
  Expand-Archive -LiteralPath $zipFile -DestinationPath $tmpRoot -Force
  $setupScript = Get-ChildItem -Path $tmpRoot -Filter 'setup.mjs' -Recurse | Select-Object -First 1
  if (-not $setupScript) {
    throw '压缩包中未找到 scripts\setup.mjs'
  }
  & $nodeBin $setupScript.FullName @extraArgs
  exit $LASTEXITCODE
} finally {
  Remove-Item -LiteralPath $tmpRoot -Recurse -Force -ErrorAction SilentlyContinue
}
