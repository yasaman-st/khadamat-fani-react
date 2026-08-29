@echo off
cd /d "%~dp0"

where php >nul 2>&1
if %errorlevel%==0 (
    php -S 0.0.0.0:8001 router.php
) else (
    if exist "C:\php\php.exe" (
        C:\php\php.exe -S 0.0.0.0:8001 router.php
    ) else (
        echo PHP was not found.
        echo Add PHP to PATH or extract it to C:\php
        pause
    )
)
