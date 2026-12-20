@echo off
title AapdaSathi Emergency App
echo ===================================================
echo        AapdaSathi - Your Safety, Our Priority
echo ===================================================
echo.
echo Launching AapdaSathi Web Application on your PC...
echo.

cd /d "%~dp0"

:: Try launching with vite preview or dev server
where node >nul 2>nul
if %ERRORLEVEL% equ 0 (
    echo Starting local web server on http://localhost:3000 ...
    start "" cmd /c "npx vite --host --port 3000"
    timeout /t 2 >nul
    start http://localhost:3000
    echo AapdaSathi is running at http://localhost:3000
) else (
    where python >nul 2>nul
    if %ERRORLEVEL% equ 0 (
        echo Starting Python local server on http://localhost:3000 ...
        start "" cmd /c "python -m http.server 3000"
        timeout /t 2 >nul
        start http://localhost:3000
    ) else (
        if exist "dist\index.html" (
            echo Opening built HTML file in browser...
            start "" "dist\index.html"
        ) else (
            echo Opening standalone index.html in browser...
            start "" "index.html"
        )
    )
)

echo.
echo App launched! Keep this window open while using the app.
pause
