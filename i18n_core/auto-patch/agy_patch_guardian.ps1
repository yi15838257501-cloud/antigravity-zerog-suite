$ErrorActionPreference = 'Continue'

$autoDir = Join-Path $env:USERPROFILE '.gemini\config\auto-patch'
$logPath = Join-Path $autoDir 'guardian.log'
$pyExe = Get-ChildItem (Join-Path $env:LOCALAPPDATA 'Programs\Python\Python3*\python.exe') -ErrorAction SilentlyContinue | Sort-Object FullName -Descending | Select-Object -First 1 -ExpandProperty FullName
if (-not $pyExe) { $cmd = Get-Command python -ErrorAction SilentlyContinue; if ($cmd) { $pyExe = $cmd.Source } }
$patchScript = Join-Path $env:USERPROFILE '.gemini\config\reapply_i18n_skin.py'
$resDir = Join-Path $env:LOCALAPPDATA 'Programs\antigravity\resources'
$targetAsar = Join-Path $resDir 'app.asar'
$newAsar = Join-Path $resDir 'app.asar.new'
$appExe = Join-Path $env:LOCALAPPDATA 'Programs\antigravity\Antigravity.exe'
$skipFlag = Join-Path $autoDir 'skip_instant_restart.flag'

New-Item -ItemType Directory -Path $autoDir -Force | Out-Null

function Write-GuardianLog([string]$msg) {
    try {
        if ((Test-Path $logPath) -and ((Get-Item $logPath).Length -gt 1048576)) {
            $tail = Get-Content $logPath -Tail 200 -Encoding UTF8
            Set-Content -Path $logPath -Value $tail -Encoding UTF8
        }
        Add-Content -Path $logPath -Value "[$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')] $msg" -Encoding UTF8
    } catch {}
}

$createdNew = $false
$mutex = New-Object System.Threading.Mutex($false, 'Local\AntigravityAutoPatchGuardianMutex', [ref]$createdNew)
$hasLock = $false
try {
    $hasLock = $mutex.WaitOne(0, $false)
} catch [System.Threading.AbandonedMutexException] {
    $hasLock = $true
}
if (-not $hasLock) {
    exit 0
}

Write-GuardianLog "Guardian started (PID=$PID, SessionId=$((Get-Process -Id $PID).SessionId))."

function Invoke-HiddenPython([string[]]$pyArgs) {
    $psi = New-Object System.Diagnostics.ProcessStartInfo
    $psi.FileName = $pyExe
    $psi.Arguments = ($pyArgs -join ' ')
    $psi.UseShellExecute = $false
    $psi.CreateNoWindow = $true
    $psi.WindowStyle = [System.Diagnostics.ProcessWindowStyle]::Hidden
    $psi.RedirectStandardOutput = $true
    $psi.RedirectStandardError = $true
    $p = [System.Diagnostics.Process]::Start($psi)
    $out = $p.StandardOutput.ReadToEnd()
    $err = $p.StandardError.ReadToEnd()
    $p.WaitForExit()
    return [PSCustomObject]@{
        ExitCode = $p.ExitCode
        StdOut   = $out
        StdErr   = $err
    }
}

function Get-AntigravityUptimeSeconds {
    $procs = Get-Process -Name 'Antigravity' -ErrorAction SilentlyContinue
    if (-not $procs) { return -1 }
    $minStart = ($procs | Sort-Object StartTime | Select-Object -First 1).StartTime
    if (-not $minStart) { return 999 }
    return ((Get-Date) - $minStart).TotalSeconds
}

$lastPatchedLen = -1L
$lastPatchedTicks = -1L

try {
    while ($true) {
        try {
            if (-not (Test-Path $targetAsar)) {
                Start-Sleep -Seconds 4
                continue
            }

            $curInfo = Get-Item $targetAsar -ErrorAction SilentlyContinue
            $hasPendingNew = (Test-Path $newAsar) -and ((Get-Item $newAsar -ErrorAction SilentlyContinue).Length -gt 5000000)

            if ($curInfo -and ($curInfo.Length -eq $lastPatchedLen) -and ($curInfo.LastWriteTimeUtc.Ticks -eq $lastPatchedTicks) -and (-not $hasPendingNew)) {
                Start-Sleep -Seconds 4
                continue
            }

            if (-not $hasPendingNew) {
                $chk = Invoke-HiddenPython @("`"$patchScript`"", '--check')
                if ($chk.ExitCode -eq 0) {
                    $lastPatchedLen = $curInfo.Length
                    $lastPatchedTicks = $curInfo.LastWriteTimeUtc.Ticks
                    Start-Sleep -Seconds 4
                    continue
                }

                Write-GuardianLog "Detected unpatched app.asar ($($chk.StdOut.Trim())), building patched package..."
                $bld = Invoke-HiddenPython @("`"$patchScript`"")
                if ($bld.ExitCode -ne 0) {
                    Write-GuardianLog "Build failed (code=$($bld.ExitCode)): $($bld.StdErr.Trim())"
                    Start-Sleep -Seconds 10
                    continue
                }

                # 若客户端当时没开着，Python 已直接原位替换
                $chk2 = Invoke-HiddenPython @("`"$patchScript`"", '--check')
                if ($chk2.ExitCode -eq 0) {
                    $newInfo = Get-Item $targetAsar
                    $lastPatchedLen = $newInfo.Length
                    $lastPatchedTicks = $newInfo.LastWriteTimeUtc.Ticks
                    Write-GuardianLog "Patched in-place directly ($($chk2.StdOut.Trim()))."
                    Start-Sleep -Seconds 4
                    continue
                }
            }

            $hasPendingNew = (Test-Path $newAsar) -and ((Get-Item $newAsar -ErrorAction SilentlyContinue).Length -gt 5000000)
            if (-not $hasPendingNew) {
                Start-Sleep -Seconds 4
                continue
            }

            $uptime = Get-AntigravityUptimeSeconds
            if ($uptime -lt 0) {
                # 情况 A：客户端未运行，直接替换
                Move-Item -Path $newAsar -Destination $targetAsar -Force -ErrorAction Stop
                $newInfo = Get-Item $targetAsar
                $lastPatchedLen = $newInfo.Length
                $lastPatchedTicks = $newInfo.LastWriteTimeUtc.Ticks
                Write-GuardianLog "Case A: Swapped app.asar.new -> app.asar while Antigravity closed ($($newInfo.Length) bytes)."
                Start-Sleep -Seconds 4
                continue
            }

            if (($uptime -lt 35) -and (-not (Test-Path $skipFlag))) {
                # 情况 B：刚被升级器拉起不到 35 秒，用户尚未开始干活，平滑重启秒生效
                Write-GuardianLog "Case B: Antigravity freshly launched (uptime=$([Math]::Round($uptime,1))s), applying seamless swap & restart..."
                Get-Process -Name 'Antigravity' -ErrorAction SilentlyContinue | ForEach-Object {
                    try { [void]$_.CloseMainWindow() } catch {}
                }
                Start-Sleep -Seconds 3
                Get-Process -Name 'Antigravity' -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue

                for ($i = 0; $i -lt 20; $i++) {
                    if (-not (Get-Process -Name 'Antigravity' -ErrorAction SilentlyContinue)) {
                        Move-Item -Path $newAsar -Destination $targetAsar -Force -ErrorAction Stop
                        $newInfo = Get-Item $targetAsar
                        $lastPatchedLen = $newInfo.Length
                        $lastPatchedTicks = $newInfo.LastWriteTimeUtc.Ticks
                        Write-GuardianLog "Case B: Swapped cleanly ($($newInfo.Length) bytes), relaunching Antigravity..."
                        Start-Process -FilePath $appExe -ArgumentList '--remote-debugging-port=0'
                        break
                    }
                    Start-Sleep -Milliseconds 300
                }
                Start-Sleep -Seconds 4
                continue
            }

            # 情况 C：用户正在会话中（uptime >= 35s），绝不打断，静默守候退出时机
            Write-GuardianLog "Case C: Antigravity in active use (uptime=$([Math]::Round($uptime,1))s), waiting silently for exit to swap app.asar.new..."
            while ((Test-Path $newAsar) -and (Get-Process -Name 'Antigravity' -ErrorAction SilentlyContinue)) {
                Start-Sleep -Seconds 2
            }
            if ((Test-Path $newAsar) -and (-not (Get-Process -Name 'Antigravity' -ErrorAction SilentlyContinue))) {
                Start-Sleep -Milliseconds 500
                Move-Item -Path $newAsar -Destination $targetAsar -Force -ErrorAction Stop
                $newInfo = Get-Item $targetAsar
                $lastPatchedLen = $newInfo.Length
                $lastPatchedTicks = $newInfo.LastWriteTimeUtc.Ticks
                Write-GuardianLog "Case C: Antigravity exited, swapped app.asar.new -> app.asar ($($newInfo.Length) bytes)."
            }
        } catch {
            Write-GuardianLog "Loop error: $($_.Exception.Message)"
            Start-Sleep -Seconds 5
        }
    }
} finally {
    if ($hasLock) {
        try { $mutex.ReleaseMutex() } catch {}
    }
    $mutex.Dispose()
}
