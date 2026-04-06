@echo off
cd /d %~dp0\..\..
echo Starting local development server...
npx serve .
pause