# FRA Platform Setup Script
# ===========================

#!/bin/bash

echo "🚀 Setting up FRA Platform..."

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is required but not installed. Please install Python 3.8+ first."
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is required but not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check if MongoDB is running
if ! pgrep mongod > /dev/null; then
    echo "⚠️  MongoDB doesn't appear to be running. Please start MongoDB service."
    echo "   On Ubuntu/Debian: sudo systemctl start mongod"
    echo "   On macOS: brew services start mongodb-community"
    echo "   On Windows: net start MongoDB"
fi

echo "📦 Installing Python dependencies..."
pip install -r requirements.txt

if [ $? -ne 0 ]; then
    echo "❌ Failed to install Python dependencies"
    exit 1
fi

echo "📦 Installing Node.js dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install Node.js dependencies"
    exit 1
fi

echo "🔧 Setting up environment variables..."
if [ ! -f .env.local ]; then
    echo "📝 Creating .env.local template..."
    cat > .env.local << EOF
MONGODB_URI=mongodb://localhost:27017/fra_database
NEXTAUTH_SECRET=your-secure-random-secret-here
NEXTAUTH_URL=http://localhost:3000
EOF
    echo "⚠️  Please update .env.local with your actual values before running the application."
else
    echo "✅ .env.local already exists"
fi

echo "📁 Creating uploads directory..."
mkdir -p uploads

echo "✅ Setup complete!"
echo ""
echo "🎯 Next steps:"
echo "1. Update .env.local with your actual MongoDB URI and NextAuth secret"
echo "2. Place YOLO model files (best.pt, farm.pt, water.pt) in the root directory"
echo "3. Run: python add_fra_claims.py (to seed initial data)"
echo "4. Start services in separate terminals:"
echo "   - python app.py (Main API - Port 5005)"
echo "   - python land_detection_server.py (Land Detection - Port 5001)"
echo "   - python water_detection_server.py (Water Detection - Port 5002)"
echo "   - python scheme_analysis_server.py (Scheme Analysis - Port 5003)"
echo "   - python officer_recommendation_server.py (Officer DSS - Port 5004)"
echo "   - python ocr_service.py (OCR Service - Port 5006)"
echo "5. In another terminal: npm run dev (Frontend - Port 3000)"
echo ""
echo "🌐 Access the application at: http://localhost:3000"