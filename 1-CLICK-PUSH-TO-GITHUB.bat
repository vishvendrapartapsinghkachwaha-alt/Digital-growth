@echo off
title Digi Suru - Push to GitHub
cd /d "C:\vishvendra"
echo ========================================================
echo Pushing latest website changes to GitHub...
echo ========================================================
echo.
git\cmd\git.exe push origin main
echo.
if %ERRORLEVEL% EQU 0 (
    echo [SUCCESS] Website successfully updated on GitHub!
) else (
    echo [ERROR] Push failed. Please check your GitHub credentials or Internet connection.
)
echo.
pause
