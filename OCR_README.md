# FRA OCR Service

This Flask service provides OCR (Optical Character Recognition) functionality for FRA (Forest Rights Act) claim documents.

## Setup

1. **Activate Virtual Environment:**
   ```bash
   .\.venv\Scripts\Activate.ps1
   ```

2. **Install Dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Start the Service:**
   ```bash
   python ocr_service.py
   ```
   Or double-click `start_ocr_service.bat`

## API Endpoints

### POST /process_ocr
Processes an uploaded image and extracts FRA claim information.

**Request:**
- Content-Type: `application/json`
- Body: `{"image": "base64_encoded_image_data"}`

**Response:**
```json
{
  "success": true,
  "original_text": "...",
  "detected_language": "English",
  "translated_text": "...",
  "extracted_data": {
    "form_type": "",
    "claimant_name": "",
    "spouse_name": "",
    "father_mother_name": "",
    "village": "",
    "gram_panchayat": "",
    "tehsil_taluka": "",
    "district": "",
    "state": "",
    "scheduled_tribe": "",
    "other_traditional_forest_dweller": "",
    "family_members": [{"name": "", "age": "", "relation": ""}],
    "land_for_habitation": "",
    "land_for_cultivation": "",
    "total_land_claimed": "",
    "application_date": "",
    "claim_status": "",
    "latitude": 0.0,
    "longitude": 0.0
  }
}
```

### GET /health
Health check endpoint.

## Usage with Forest Officer Dashboard

The service integrates with the Forest Officer dashboard in the Next.js application. Upload FRA claim documents through the "OCR Processing" tab to automatically extract and process claim information.

## Requirements

- Python 3.10+
- Flask
- OpenAI API key (configured in the service)
- Internet connection for geocoding