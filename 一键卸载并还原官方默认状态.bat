@echo off
chcp 65001 >nul
setlocal
set "NODE_BIN="
where node >nul 2>&1 && set "NODE_BIN=node"
if "%NODE_BIN%"=="" if exist "%APPDATA%\Antigravity\bin\agy-node.cmd" set "NODE_BIN=%APPDATA%\Antigravity\bin\agy-node.cmd"
if "%NODE_BIN%"=="" (
    echo [错误] 未检测到 Node.js，请先安装 Node.js 或启动过一次 Antigravity 客户端后再试。
    pause
    exit /b 1
)
call "%NODE_BIN%" "%~dp0scripts\setup.mjs" --uninstall
if errorlevel 1 pause
exit /b %errorlevel%
