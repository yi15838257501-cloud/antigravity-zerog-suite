param([int]$DelaySeconds = 0)

$ErrorActionPreference = 'Continue'
$autoDir = Join-Path $env:USERPROFILE '.gemini\config\auto-patch'
$logPath = Join-Path $autoDir 'zerog_restart.log'

$candidates = @(
    (Join-Path $env:LOCALAPPDATA 'Programs\antigravity'),
    'C:\Program Files\Antigravity',
    'D:\Programs\antigravity'
)
$appRoot = $candidates | Where-Object { Test-Path (Join-Path $_ 'Antigravity.exe') } | Select-Object -First 1
if (-not $appRoot) {
    $appRoot = Join-Path $env:LOCALAPPDATA 'Programs\antigravity'
}

$resDir = Join-Path $appRoot 'resources'
$origAsar = Join-Path $resDir 'app.asar'
$newAsar = Join-Path $resDir 'app.asar.new'
$appExe = Join-Path $appRoot 'Antigravity.exe'

New-Item -ItemType Directory -Path $autoDir -Force | Out-Null

function Write-RestartLog([string]$msg) {
    try {
        Add-Content -Path $logPath -Value "[$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')] $msg" -Encoding UTF8
    } catch {}
}

Write-RestartLog "启动重启脚本 (PID=$PID, DelaySeconds=$DelaySeconds, AppRoot=$appRoot)."

if ($DelaySeconds -gt 0) {
    Write-Host "[Zero-G OS v3.0] 将在 $DelaySeconds 秒后自动重启 Antigravity..." -ForegroundColor Cyan
    Start-Sleep -Seconds $DelaySeconds
}

Write-Host '[Zero-G OS v3.0] 正在优雅关闭 Antigravity 客户端...' -ForegroundColor Cyan
Write-RestartLog '正在关闭 Antigravity 进程...'
Get-Process -Name 'Antigravity' -ErrorAction SilentlyContinue | ForEach-Object {
    try { [void]$_.CloseMainWindow() } catch {}
}

Start-Sleep -Seconds 3
Get-Process -Name 'Antigravity' -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue

for ($i = 0; $i -lt 30; $i++) {
    if (-not (Get-Process -Name 'Antigravity' -ErrorAction SilentlyContinue)) {
        break
    }
    Start-Sleep -Milliseconds 300
}

Start-Sleep -Milliseconds 600
if (Test-Path $newAsar) {
    $replaced = $false
    for ($try = 0; $try -lt 10; $try++) {
        try {
            Move-Item -Path $newAsar -Destination $origAsar -Force -ErrorAction Stop
            $msg = "已将 app.asar.new 应用至核心包 ($((Get-Item $origAsar).Length) 字节)"
            Write-Host "[Zero-G OS v3.0] $msg" -ForegroundColor Green
            Write-RestartLog $msg
            $replaced = $true
            break
        } catch {
            if ($try -eq 9) {
                $errMsg = "移动 app.asar.new 提示: $($_.Exception.Message)"
                Write-Host "[Zero-G OS v3.0] $errMsg" -ForegroundColor Yellow
                Write-RestartLog $errMsg
            } else {
                Start-Sleep -Milliseconds 500
            }
        }
    }
} elseif (Test-Path $origAsar) {
    $msg = "核心包已就绪 ($((Get-Item $origAsar).Length) 字节)"
    Write-Host "[Zero-G OS v3.0] $msg" -ForegroundColor Green
    Write-RestartLog $msg
}

if (Test-Path $appExe) {
    Write-Host '[Zero-G OS v3.0] 正在重新启动 Antigravity 桌面端...' -ForegroundColor Cyan
    Write-RestartLog "重新拉起: $appExe"
    Start-Process -FilePath $appExe -ArgumentList '--remote-debugging-port=0'
    Write-RestartLog '重启流程完成。'
} else {
    Write-Host "[Zero-G OS v3.0] 未找到主程序: $appExe" -ForegroundColor Red
    Write-RestartLog "未找到主程序: $appExe"
}
