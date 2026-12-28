@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"

where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    if exist "%~dp0.tools\node\node.exe" (
        set "PATH=%~dp0.tools\node;%PATH%"
    ) else (
        echo [HATA] Node.js bulunamadi. Lutfen Node.js kurun.
        pause
        exit /b 1
    )
)

if not exist "%~dp0node_modules" (
    echo Bağımlılıklar yükleniyor...
    call npm install
)

echo KYK KULELERİ: Köksanat Liderleri başlatılıyor...
start "" "http://127.0.0.1:5173"
call npm run dev
