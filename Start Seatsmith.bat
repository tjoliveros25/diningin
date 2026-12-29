@echo off
title Seatsmith
cd /d "%~dp0"
where py >nul 2>nul
if %errorlevel%==0 (
  py -3 seatsmith_server.py
) else (
  python seatsmith_server.py
)
if errorlevel 1 (
  echo.
  echo Python 3 was not found. Install it from https://www.python.org/downloads/ and tick "Add Python to PATH".
)
pause
