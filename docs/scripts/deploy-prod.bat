@echo off
echo This script prepares project files for production deployment.
echo Make sure npm and git are installed.

cd /d %~dp0\..\..

echo Installing dependencies...
call npm install

echo Running lint...
call npm run lint

echo Generating documentation...
call npm run docs

echo Production preparation completed.
pause