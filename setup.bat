@echo off
REM FRA Platform Setup Script for Windows
REM =====================================

echo 🚀 Setting up FRA Platform...

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python is required but not installed. Please install Python 3.8+ first.
    pause
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is required but not installed. Please install Node.js 18+ first.
    pause
    exit /b 1
)

REM Check if MongoDB is running (basic check)
net start | find "MongoDB" >nul 2>&1
if %errorlevel% neq 0 (
    echo ⚠️  MongoDB doesn't appear to be running. Please start MongoDB service.
    echo    Run: net start MongoDB
)

echo 📦 Installing Python dependencies...
pip install -r requirements.txt

if %errorlevel% neq 0 (
    echo ❌ Failed to install Python dependencies
    pause
    exit /b 1
)

echo 📦 Installing Node.js dependencies...
npm install

if %errorlevel% neq 0 (
    echo ❌ Failed to install Node.js dependencies
    pause
    exit /b 1
)

echo 🔧 Setting up environment variables...
if not exist .env.local (
    echo 📝 Creating .env.local template...
    echo MONGODB_URI=mongodb://localhost:27017/fra_database> .env.local
    echo NEXTAUTH_SECRET=your-secure-random-secret-here>> .env.local
    echo NEXTAUTH_URL=http://localhost:3000>> .env.local
    echo ⚠️  Please update .env.local with your actual values before running the application.
) else (
    echo ✅ .env.local already exists
)

echo 📁 Creating uploads directory...
if not exist uploads mkdir uploads

echo ✅ Setup complete!
echo.
echo 🎯 Next steps:
echo 1. Update .env.local with your actual MongoDB URI and NextAuth secret
echo 2. Place YOLO model files (best.pt, farm.pt, water.pt) in the root directory
echo 3. Run: python add_fra_claims.py (to seed initial data)
echo 4. Start services in separate terminals:
echo    - python app.py (Main API - Port 5005)
echo    - python land_detection_server.py (Land Detection - Port 5001)
echo    - python water_detection_server.py (Water Detection - Port 5002)
echo    - python scheme_analysis_server.py (Scheme Analysis - Port 5003)
echo    - python officer_recommendation_server.py (Officer DSS - Port 5004)
echo    - python ocr_service.py (OCR Service - Port 5006)
echo 5. In another terminal: npm run dev (Frontend - Port 3000)
echo.
echo 🌐 Access the application at: http://localhost:3000
echo.
pause