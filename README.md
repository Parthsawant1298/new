# FRA (Forest Rights Act) Platform

A comprehensive platform for managing Forest Rights Act claims, scheme analysis, and geospatial visualization for tribal communities in India.

## 🏗️ Architecture

This platform consists of multiple components:

### Frontend (Next.js)
- **Framework**: Next.js 15 with React 19
- **Styling**: Tailwind CSS
- **Mapping**: Leaflet with choropleth visualization
- **Charts**: Recharts for analytics
- **Authentication**: NextAuth.js

### Backend Services (Flask)
- **Main API**: `app.py` - Choropleth data and geospatial operations
- **Land Detection**: `land_detection_server.py` - YOLO-based land segmentation
- **Water Detection**: `water_detection_server.py` - YOLO-based water body detection
- **Scheme Analysis**: `scheme_analysis_server.py` - Document analysis and recommendations
- **Officer DSS**: `officer_recommendation_server.py` - Decision support system
- **OCR Service**: `ocr_service.py` - Document text extraction

### Database
- **MongoDB**: Document storage for FRA claims and user data
- **CSV/GeoJSON**: Static geospatial data files

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Python 3.8+
- MongoDB
- Git

### 1. Clone and Setup
```bash
git clone <repository-url>
cd fra
```

### 2. Install Python Dependencies
```bash
pip install -r requirements.txt
```

### 3. Install Node.js Dependencies
```bash
npm install
```

### 4. Setup Environment Variables
Create `.env.local` in the root directory:
```bash
MONGODB_URI=mongodb://localhost:27017/fra_database
NEXTAUTH_SECRET=your-secure-random-secret-here
NEXTAUTH_URL=http://localhost:3000
```

### 5. Setup MongoDB
Ensure MongoDB is running on localhost:27017, or update the connection string in `.env.local`.

### 6. Start Backend Services
Open separate terminals for each service:

```bash
# Main Flask API (Port 5005)
python app.py

# Land Detection Service (Port 5001)
python land_detection_server.py

# Water Detection Service (Port 5002)
python water_detection_server.py

# Scheme Analysis Service (Port 5003)
python scheme_analysis_server.py

# Officer DSS Service (Port 5004)
python officer_recommendation_server.py

# OCR Service (Port 5006)
python ocr_service.py
```

### 7. Start Frontend
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to access the application.

## 📁 Project Structure

```
fra/
├── app/                          # Next.js frontend
│   ├── access-portal/
│   │   ├── fra-atlas/           # Main FRA Atlas page
│   │   ├── admin/
│   │   ├── district-officer/
│   │   └── ngo-partner/
│   ├── api/                     # Next.js API routes
│   └── components/              # React components
├── public/                      # Static assets
├── data/                        # Geospatial data files
├── uploads/                     # File uploads directory
├── *.py                         # Flask backend services
├── requirements.txt             # Python dependencies
├── package.json                 # Node.js dependencies
└── README.md
```

## 🔧 Configuration

### Environment Variables
- `MONGODB_URI`: MongoDB connection string
- `NEXTAUTH_SECRET`: Secret key for NextAuth.js
- `NEXTAUTH_URL`: Base URL for the application

### YOLO Models
Place the following YOLO model files in the root directory:
- `best.pt` - Land detection model
- `farm.pt` - Farm detection model
- `water.pt` - Water detection model

## 🗄️ Database Setup

### Initialize Database
Run the data seeding scripts:
```bash
python add_fra_claims.py
python update_fra_claims.py
```

### Export Data
```bash
python export_fra_data.py
```

## 🌐 API Endpoints

### Main Flask API (Port 5005)
- `GET /api/health` - Health check
- `GET /api/data-types` - Available choropleth data types
- `GET /api/geojson/<data_type>` - Choropleth GeoJSON data

### Land Detection (Port 5001)
- `POST /detect-land` - Detect land features in image

### Water Detection (Port 5002)
- `POST /detect-water` - Detect water bodies in image

### Scheme Analysis (Port 5003)
- `POST /analyze-scheme` - Analyze scheme documents

### Officer DSS (Port 5004)
- `GET /recommendations/<claim_id>` - Get officer recommendations

### OCR Service (Port 5006)
- `POST /extract-text` - Extract text from images

## 🗺️ Features

### FRA Atlas
- Interactive map with Leaflet
- Choropleth visualization for Madhya Pradesh districts
- Real-time land and water detection
- FRA claims clustering and visualization
- Multi-layer satellite imagery

### Analytics Dashboard
- Status distribution charts
- Tribal community analysis
- District-wise statistics
- Temporal trends

### Document Processing
- PDF text extraction
- OCR for scanned documents
- Scheme analysis and recommendations
- Automated decision support

## 🛠️ Development

### Adding New Features
1. Backend: Create new Flask service or add to existing
2. Frontend: Add components in `app/components/`
3. API: Add routes in `app/api/`

### Testing
```bash
# Run Python tests
python -m pytest

# Run Next.js tests
npm test
```

## 📦 Deployment

### Production Setup
1. Update environment variables for production
2. Configure MongoDB for production
3. Build Next.js application: `npm run build`
4. Start production server: `npm start`
5. Deploy Flask services behind reverse proxy (nginx)

### Docker (Optional)
```dockerfile
# Add Dockerfile configurations for containerized deployment
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support and questions, please open an issue on GitHub or contact the development team.
