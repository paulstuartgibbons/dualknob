@echo off
cd /d "%~dp0"
where py >nul 2>nul
if not errorlevel 1 goto usepy
where python >nul 2>nul
if not errorlevel 1 goto usepython
echo Python not found. Opening the local HTML file.
echo If WebHID is unavailable, open DualKnob.html in Chrome or Edge or install Python 3.
start "" "%~dp0DualKnob.html"
pause
exit /b
:usepy
start "" "http://localhost:8767/DualKnob.html"
py -3 -m http.server 8767 --bind 127.0.0.1
pause
exit /b
:usepython
start "" "http://localhost:8767/DualKnob.html"
python -m http.server 8767 --bind 127.0.0.1
pause
