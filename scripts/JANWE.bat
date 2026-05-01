@echo off
title JANWE AI Assistant - Startup
echo ========================================
echo    JANWE AI Assistant Starting...
echo ========================================
echo.

:: Set working directory
cd /d "%~dp0.."

:: Set Execution Policy for the session to allow npm/npx scripts
powershell -Command "Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process" -ErrorAction SilentlyContinue

:: Check Python installation
python --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Python not found. Please install Python 3.10+
    pause
    exit /b 1
)

:: Check Node.js installation
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js not found. Please install Node.js 18+
    pause
    exit /b 1
)

:: Install/Check Python dependencies
echo [1/4] Checking Python dependencies...
python -m pip install --upgrade pip --quiet
pip install -r backend/requirements.txt --quiet

:: Install/Check Node dependencies
echo [2/4] Checking Node dependencies...
cd frontend
:: We use legacy-peer-deps to avoid version conflicts on install
call npm install --legacy-peer-deps --silent
cd ..

:: Start Backend Server
echo [3/4] Starting Backend Server...
:: We run in a new window so the user can see logs if needed
start "JANWE Backend" cmd /c "cd backend && python main.py"

:: Wait for backend to initialize
echo Waiting for backend...
timeout /t 5 /nobreak >nul

:: Start Frontend
echo [4/4] Starting Frontend...
start "JANWE Frontend" cmd /c "cd frontend && npm run dev"

:: Open browser
echo Finalizing...
timeout /t 10 /nobreak >nul
start http://localhost:3001

echo.
echo ========================================
echo    JANWE is Ready!
echo    Web Interface: http://localhost:3001
echo    API: http://localhost:8000
echo ========================================
echo.
echo Minimize these windows but DO NOT close them while using JANWE.
echo Press any key in THIS window to shutdown all services...
pause >nul

:: Cleanup on exit
echo Shutting down...
taskkill /f /im python.exe /t >nul 2>&1
taskkill /f /im node.exe /t >nul 2>&1
:: We keep Ollama running as it might be used by other apps

echo Shutdown complete.
pause
