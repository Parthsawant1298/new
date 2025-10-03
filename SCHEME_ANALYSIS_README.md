# AI-Powered Scheme Analysis & FRA Claimant Matching System

## Overview
This system uses AI to analyze government scheme PDFs and automatically match them with Forest Rights Act (FRA) claimants in your database. The system extracts eligibility criteria from PDF documents and uses intelligent matching to identify applicable claimants.

## Components Created

### 1. Backend (Flask Server)
- **File**: `scheme_analysis_server.py`
- **Port**: 5001
- **Features**:
  - PDF text extraction using PyPDF2
  - AI-powered eligibility criteria extraction using OpenRouter API
  - Intelligent FRA claimant matching
  - MongoDB integration with your existing database

### 2. Database Models
- **File**: `models/Scheme.js` - MongoDB schema for schemes with applicable claimants
- Integrates with your existing `models/FRAClaim.js`

### 3. Frontend Components
- **File**: `components/SchemeAnalysis.jsx` - Main UI component
- **File**: `app/scheme-analysis/page.js` - Page wrapper
- Updated navigation in `components/Header.jsx`

### 4. API Integration
- Direct Flask API calls from frontend
- Optional proxy API route for CORS handling

## Setup Instructions

### 1. Install Python Dependencies
```bash
pip install -r requirements_scheme.txt
```

### 2. Environment Variables
Add to your `.env` file:
```
MONGODB_URI=your_mongodb_connection_string
OPENROUTER_API_KEY=your_openrouter_api_key
FLASK_API_URL=http://localhost:5001/api
```

### 3. Start the Flask Server
Run the batch file:
```bash
start_scheme_server.bat
```

Or manually:
```bash
python scheme_analysis_server.py
```

### 4. Start Your Next.js Application
```bash
npm run dev
```

### 5. Access the Application
- Main App: http://localhost:3000
- Scheme Analysis: http://localhost:3000/scheme-analysis
- Flask API: http://localhost:5001/api

## How It Works

### 1. Upload Process
1. User uploads a PDF scheme document
2. System extracts text using PyPDF2
3. AI analyzes the text to extract eligibility criteria
4. System matches criteria with FRA claimants in database
5. Results are stored in MongoDB with scheme details and applicable claimants

### 2. AI Analysis
The system uses OpenRouter's free models to:
- Extract income criteria (amounts, limits)
- Identify category requirements (ST, SC, OBC, Forest Dwellers)
- Parse land ownership requirements
- Extract geographic restrictions
- Identify age and family size criteria

### 3. Claimant Matching
Intelligent matching considers:
- Tribal status (Scheduled Tribe, Traditional Forest Dweller)
- Land claimed vs scheme requirements
- Geographic location (state, district)
- Family composition
- Processing status of FRA claims

### 4. Database Storage
Each scheme is stored with:
- Complete eligibility criteria
- List of applicable claimants with scores
- Processing metadata
- PDF text extract

## API Endpoints

### Flask Server (Port 5001)

#### POST `/api/upload-scheme`
Upload and analyze PDF scheme
- **Body**: `multipart/form-data`
  - `file`: PDF file
  - `scheme_name`: Name of the scheme
- **Response**: Analysis results with matched claimants

#### GET `/api/schemes`
Get all schemes
- **Response**: Array of scheme objects

#### GET `/api/scheme/{scheme_id}/claimants`
Get all claimants for a specific scheme
- **Response**: Detailed claimant information

#### GET `/api/health`
Health check endpoint

## Database Collections

### `schemes`
```javascript
{
  name: String,
  eligibility_criteria: Object,
  applicable_claimants: [{
    claimant_id: ObjectId,
    eligibility_score: Number,
    eligibility_reason: String,
    is_eligible: Boolean,
    matched_at: Date
  }],
  pdf_filename: String,
  total_applicable_claimants: Number,
  average_eligibility_score: Number,
  status: String,
  created_at: Date,
  updated_at: Date
}
```

### Integration with existing `fra_claims`
The system reads from your existing FRA claims collection and matches against scheme criteria.

## Features

### AI-Powered Analysis
- Uses multiple free LLM models with fallback
- Extracts structured eligibility criteria
- Rule-based fallback if AI fails

### Intelligent Matching
- Scores claimants based on eligibility
- Provides detailed reasoning for matches
- Handles complex criteria combinations

### Comprehensive UI
- Upload interface with real-time progress
- Scheme management dashboard
- Detailed claimant viewing
- Mobile-responsive design

### Data Management
- Automatic duplicate prevention
- Version control for schemes
- Statistics and analytics
- Export capabilities

## Troubleshooting

### Common Issues

1. **Flask Server Won't Start**
   - Check Python dependencies are installed
   - Verify MongoDB connection string
   - Ensure port 5001 is available

2. **PDF Analysis Fails**
   - Check OpenRouter API key is valid
   - Verify PDF is text-based (not scanned images)
   - Check file size limits

3. **No Claimants Matched**
   - Verify FRA claims exist in database
   - Check collection name is `fra_claims`
   - Review eligibility criteria extraction

4. **CORS Errors**
   - Ensure Flask-CORS is installed
   - Check API URL configuration
   - Use proxy API route if needed

## Performance Considerations

- PDF analysis is limited to first 8000 characters for AI processing
- Claimant matching is limited to 200 records for performance
- Results are cached in database to avoid reprocessing
- Async processing for large datasets

## Security Notes

- File uploads are validated for PDF format
- Uploaded files are cleaned up after processing
- API endpoints should be secured in production
- Environment variables contain sensitive data

## Future Enhancements

- Batch PDF processing
- Advanced search and filtering
- Email notifications for matches
- Integration with other government databases
- Multi-language support
- OCR for scanned PDFs