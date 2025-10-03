from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import json
import re
import requests
import time
import random
from datetime import datetime
from werkzeug.utils import secure_filename
import PyPDF2
from typing import Dict, List, Any
import traceback
import pymongo
from bson import ObjectId

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Configuration
app.config['UPLOAD_FOLDER'] = 'uploads'
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

# Ensure upload directory exists
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

# MongoDB Configuration - using default local connection
MONGODB_URI = 'mongodb://localhost:27017/fra_database'
client = pymongo.MongoClient(MONGODB_URI)
db = client.get_default_database()

# OpenRouter Configuration - using the same API key as OCR service
OPENROUTER_API_KEY = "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"
OPENROUTER_BASE_URL = 'https://openrouter.ai/api/v1'

# Free LLM Models
FREE_MODELS = [
    "deepseek/deepseek-r1:free",
    "google/gemini-2.0-flash-exp:free",
    "meta-llama/llama-3.3-70b-instruct:free",
    "qwen/qwen2.5-72b-instruct:free",
    "openai/gpt-oss-120b:free"
]

class LLMClient:
    """Handles LLM API calls for scheme analysis"""
    
    def __init__(self):
        self.api_key = OPENROUTER_API_KEY
        self.base_url = OPENROUTER_BASE_URL
        self.models = FREE_MODELS.copy()
        random.shuffle(self.models)
        
        if not self.api_key:
            print("Warning: OPENROUTER_API_KEY not configured. LLM features will be disabled.")
        else:
            print("✅ OpenRouter API key configured successfully")
    
    def call_llm(self, messages: List[Dict], temperature: float = 0.1, max_tokens: int = 2000) -> str:
        """Call LLM with fallback strategy across multiple free models"""
        if not self.api_key:
            raise Exception("LLM API key not configured")
            
        last_error = None
        
        for model in self.models:
            try:
                response = self._make_api_call(messages, model, temperature, max_tokens)
                if response:
                    print(f"Successfully used model: {model}")
                    return response
            except Exception as e:
                last_error = e
                print(f"Model {model} failed: {str(e)}")
                time.sleep(random.uniform(1, 3))
                continue
        
        raise Exception(f"All LLM models failed. Last error: {str(last_error)}")
    
    def _make_api_call(self, messages: List[Dict], model: str, temperature: float, max_tokens: int) -> str:
        """Make actual API call to OpenRouter"""
        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json",
        }
        
        data = {
            "model": model,
            "messages": messages,
            "temperature": temperature,
            "max_tokens": max_tokens,
        }
        
        response = requests.post(
            f"{self.base_url}/chat/completions",
            headers=headers,
            json=data,
            timeout=30
        )
        
        if response.status_code == 200:
            result = response.json()
            if 'choices' in result and len(result['choices']) > 0:
                return result['choices'][0]['message']['content'].strip()
        
        error_msg = f"API call failed with status {response.status_code}"
        try:
            error_detail = response.json()
            error_msg += f": {error_detail.get('error', {}).get('message', 'Unknown error')}"
        except:
            error_msg += f": {response.text}"
        raise Exception(error_msg)


class SchemeAnalyzer:
    """Handles PDF analysis and FRA claimant matching"""
    
    def __init__(self):
        self.llm_client = LLMClient()
    
    def extract_text_from_pdf(self, pdf_path: str) -> str:
        """Extract text content from PDF"""
        try:
            print(f"Extracting text from PDF: {pdf_path}")
            text = ""
            
            with open(pdf_path, 'rb') as file:
                pdf_reader = PyPDF2.PdfReader(file)
                print(f"PDF has {len(pdf_reader.pages)} pages")
                
                for i, page in enumerate(pdf_reader.pages):
                    try:
                        page_text = page.extract_text()
                        if page_text:
                            text += page_text + "\n"
                            print(f"Extracted {len(page_text)} characters from page {i+1}")
                    except Exception as e:
                        print(f"Error extracting text from page {i+1}: {e}")
                        continue
            
            if not text.strip():
                raise Exception("No readable text found in PDF")
            
            print(f"Total extracted text length: {len(text)} characters")
            return text
            
        except Exception as e:
            print(f"PDF extraction error: {str(e)}")
            raise Exception(f"Error extracting text from PDF: {str(e)}")
    
    def analyze_scheme_with_llm(self, pdf_text: str, scheme_name: str) -> Dict[str, Any]:
        """Use LLM to extract eligibility criteria from PDF text"""
        
        try:
            # Truncate text to fit within token limits
            max_chars = 8000
            truncated_text = pdf_text[:max_chars] if len(pdf_text) > max_chars else pdf_text
            
            prompt = f"""
            Analyze this government scheme document and extract SPECIFIC eligibility criteria.

            DOCUMENT TEXT:
            {truncated_text}

            TASK: Extract exact eligibility criteria mentioned in the document for scheme: {scheme_name}

            Look for:
            1. Who can apply (categories, tribes, castes, forest dwellers)
            2. Income limits or requirements
            3. Age restrictions
            4. Land ownership requirements
            5. Geographic restrictions (states, districts, rural/urban)
            6. Family size limits
            7. Benefit amounts

            IMPORTANT: Only extract criteria EXPLICITLY mentioned in the document.

            Return ONLY valid JSON in this exact format:
            {{
                "scheme_name": "{scheme_name}",
                "income_criteria": {{
                    "type": null,
                    "amount": null,
                    "currency": "INR"
                }},
                "age_criteria": {{
                    "min_age": null,
                    "max_age": null,
                    "specific_age_groups": []
                }},
                "category_criteria": {{
                    "allowed_categories": [],
                    "excluded_categories": [],
                    "tribal_specific": false
                }},
                "land_ownership": {{
                    "required": false,
                    "max_land_size": null,
                    "min_land_size": null,
                    "unit": "hectares"
                }},
                "geographic_criteria": {{
                    "rural_only": false,
                    "urban_only": false,
                    "specific_states": [],
                    "specific_districts": []
                }},
                "family_criteria": {{
                    "max_family_size": null,
                    "min_family_size": null
                }},
                "benefits": {{
                    "amount": null,
                    "frequency": null,
                    "duration": null
                }},
                "documents_required": [],
                "special_provisions": {{}}
            }}
            """
            
            messages = [
                {"role": "system", "content": "Extract eligibility criteria from government documents. Return only valid JSON."},
                {"role": "user", "content": prompt}
            ]
            
            print("Calling LLM for scheme analysis...")
            response = self.llm_client.call_llm(messages, temperature=0.1, max_tokens=2000)
            
            # Extract and parse JSON
            json_start = response.find('{')
            json_end = response.rfind('}') + 1
            
            if json_start != -1 and json_end > json_start:
                json_text = response[json_start:json_end]
                criteria = json.loads(json_text)
                return criteria
            else:
                raise Exception("No valid JSON structure found in LLM response")
                
        except Exception as e:
            print(f"LLM analysis failed: {e}")
            # Fallback to rule-based extraction
            return self.extract_criteria_rule_based(pdf_text, scheme_name)
    
    def extract_criteria_rule_based(self, pdf_text: str, scheme_name: str) -> Dict[str, Any]:
        """Rule-based extraction as fallback"""
        print("Using rule-based extraction...")
        
        text_lower = pdf_text.lower()
        criteria = {
            "scheme_name": scheme_name,
            "income_criteria": {"type": None, "amount": None, "currency": "INR"},
            "age_criteria": {"min_age": None, "max_age": None, "specific_age_groups": []},
            "category_criteria": {"allowed_categories": [], "excluded_categories": [], "tribal_specific": False},
            "land_ownership": {"required": False, "max_land_size": None, "min_land_size": None, "unit": "hectares"},
            "geographic_criteria": {"rural_only": False, "urban_only": False, "specific_states": [], "specific_districts": []},
            "family_criteria": {"max_family_size": None, "min_family_size": None},
            "benefits": {"amount": None, "frequency": None, "duration": None},
            "documents_required": [],
            "special_provisions": {}
        }

        # Extract category criteria
        if any(word in text_lower for word in ['scheduled tribe', 'st', 'tribal', 'forest dweller']):
            criteria['category_criteria']['tribal_specific'] = True
            criteria['category_criteria']['allowed_categories'].append('ST')
            criteria['category_criteria']['allowed_categories'].append('Traditional Forest Dweller')

        if any(word in text_lower for word in ['scheduled caste', 'sc']):
            criteria['category_criteria']['allowed_categories'].append('SC')

        # Extract income criteria (basic pattern matching)
        income_pattern = r'income.*?(?:rs\.?|rupees?|₹)\s*(\d+(?:,\d+)*)'
        income_matches = re.findall(income_pattern, text_lower)
        if income_matches:
            try:
                amount = int(income_matches[0].replace(',', ''))
                criteria['income_criteria']['amount'] = amount
            except:
                pass

        # Extract land criteria
        land_pattern = r'land.*?(\d+(?:\.\d+)?)\s*(?:hectare|ha)'
        land_matches = re.findall(land_pattern, text_lower)
        if land_matches:
            try:
                land_size = float(land_matches[0])
                criteria['land_ownership']['max_land_size'] = land_size
                criteria['land_ownership']['required'] = True
            except:
                pass

        return criteria
    
    def match_fra_claimants(self, criteria: Dict[str, Any]) -> List[Dict[str, Any]]:
        """Match FRA claimants based on scheme criteria"""
        try:
            # Get all FRA claimants from database
            claimants_cursor = db.fra_claims.find().limit(200)  # Limit for performance
            all_claimants = list(claimants_cursor)
            
            if not all_claimants:
                print("No FRA claimants found in database")
                return []
            
            print(f"Found {len(all_claimants)} FRA claimants in database")
            
            # Debug: Print first few claimants
            print("Sample claimants:")
            for i, claimant in enumerate(all_claimants[:3]):
                print(f"  {i+1}. Name: {claimant.get('claimant_name', 'N/A')}, ST: {claimant.get('scheduled_tribe', 'N/A')}, Land: {claimant.get('total_land_claimed', 'N/A')}, State: {claimant.get('state', 'N/A')}")
            
            matched_claimants = []
            
            for claimant in all_claimants:
                eligibility_result = self.evaluate_claimant_eligibility(claimant, criteria)
                
                if eligibility_result['is_eligible']:
                    matched_claimants.append({
                        'claimant_id': claimant['_id'],
                        'claimant_data': claimant,
                        'eligibility_score': eligibility_result['score'],
                        'eligibility_reason': eligibility_result['reason']
                    })
            
            # Sort by eligibility score (highest first)
            matched_claimants.sort(key=lambda x: x['eligibility_score'], reverse=True)
            
            print(f"Matched {len(matched_claimants)} eligible claimants")
            return matched_claimants
            
        except Exception as e:
            print(f"Error matching claimants: {e}")
            return []
    
    def evaluate_claimant_eligibility(self, claimant: Dict[str, Any], criteria: Dict[str, Any]) -> Dict[str, Any]:
        """Evaluate if a claimant is eligible based on scheme criteria"""

        reasons = []
        score = 50  # Start with neutral score
        is_eligible = False  # Start as not eligible, must prove eligibility

        # Get claimant data
        claimant_name = claimant.get('claimant_name', 'Unknown')
        scheduled_tribe = claimant.get('scheduled_tribe', 'No')
        forest_dweller = claimant.get('other_traditional_forest_dweller', 'No')
        land_claimed = claimant.get('total_land_claimed', 0)
        state = claimant.get('state', '')
        district = claimant.get('district', '')
        village = claimant.get('village', '')

        # More flexible tribal status checking
        is_tribal = False
        if scheduled_tribe and scheduled_tribe != 'No':
            # Check for various tribal indicators
            tribal_indicators = ['yes', 'tribal', 'scheduled tribe', 'st']
            st_lower = str(scheduled_tribe).lower()
            if any(indicator in st_lower for indicator in tribal_indicators) or len(st_lower) > 3:
                # If it contains tribal keywords or is a long string (likely a tribe name), consider it tribal
                is_tribal = True

        is_forest_dweller = forest_dweller and str(forest_dweller).lower() in ['yes', 'true', '1']

        # Convert land to float if it's a string
        try:
            if isinstance(land_claimed, str):
                # Handle various land formats: "1.25 hectare", "2 hectares", "3 ha", etc.
                land_str = land_claimed.lower().replace('hectare', '').replace('hectares', '').replace('ha', '').strip()
                land_claimed = float(land_str)
            elif not isinstance(land_claimed, (int, float)):
                land_claimed = 0
        except:
            land_claimed = 0

        print(f"Evaluating claimant: {claimant_name}, ST: {scheduled_tribe}, FD: {forest_dweller}, Land: {land_claimed} ha, Tribal: {is_tribal}, ForestDweller: {is_forest_dweller}")

        # Check category criteria - this is the most important factor
        category_criteria = criteria.get('category_criteria', {})
        category_match = False

        if category_criteria.get('tribal_specific'):
            if is_tribal or is_forest_dweller:
                reasons.append("✓ Eligible as Scheduled Tribe/Traditional Forest Dweller")
                score += 40
                category_match = True
                is_eligible = True
            else:
                reasons.append("✗ Not from eligible tribal/forest dweller category")
                score -= 30
                return {'is_eligible': False, 'score': max(0, score), 'reason': '; '.join(reasons)}

        # Check allowed categories
        allowed_categories = category_criteria.get('allowed_categories', [])
        if allowed_categories and not category_match:
            if 'ST' in allowed_categories and is_tribal:
                reasons.append("✓ Belongs to Scheduled Tribe category")
                score += 35
                category_match = True
                is_eligible = True
            elif 'Traditional Forest Dweller' in allowed_categories and is_forest_dweller:
                reasons.append("✓ Traditional Forest Dweller status confirmed")
                score += 30
                category_match = True
                is_eligible = True
            elif 'SC' in allowed_categories and claimant.get('scheduled_caste') == 'Yes':
                reasons.append("✓ Belongs to Scheduled Caste category")
                score += 25
                category_match = True
                is_eligible = True
            elif 'OBC' in allowed_categories and claimant.get('other_backward_class') == 'Yes':
                reasons.append("✓ Belongs to OBC category")
                score += 20
                category_match = True
                is_eligible = True

        # If no category match and categories are specified, reject
        if allowed_categories and not category_match:
            reasons.append("✗ Does not belong to any allowed category")
            score -= 25
            return {'is_eligible': False, 'score': max(0, score), 'reason': '; '.join(reasons)}

        # If no category criteria specified, be more lenient for general schemes
        if not category_criteria.get('tribal_specific') and not allowed_categories:
            if is_tribal or is_forest_dweller:
                reasons.append("✓ Forest dweller - eligible for general schemes")
                score += 20
                is_eligible = True
            else:
                reasons.append("General eligibility check passed")
                score += 10
                is_eligible = True  # General schemes should accept non-tribal claimants too

        # Check land ownership criteria
        land_criteria = criteria.get('land_ownership', {})
        if land_criteria.get('required') or land_criteria.get('max_land_size') or land_criteria.get('min_land_size'):
            if land_claimed > 0:
                if land_criteria.get('max_land_size') and land_claimed > land_criteria['max_land_size']:
                    reasons.append(f"✗ Land claimed ({land_claimed} ha) exceeds maximum ({land_criteria['max_land_size']} ha)")
                    score -= 20
                    is_eligible = False
                elif land_criteria.get('min_land_size') and land_claimed < land_criteria['min_land_size']:
                    reasons.append(f"✗ Land claimed ({land_claimed} ha) below minimum ({land_criteria['min_land_size']} ha)")
                    score -= 15
                    is_eligible = False
                else:
                    reasons.append(f"✓ Land ownership requirement met ({land_claimed} ha)")
                    score += 15
            else:
                if land_criteria.get('required'):
                    reasons.append("✗ Land ownership required but no land claimed")
                    score -= 25
                    is_eligible = False
                else:
                    reasons.append("No land ownership requirement")

        # Check geographic criteria
        geo_criteria = criteria.get('geographic_criteria', {})
        geo_match = True

        if geo_criteria.get('specific_states') and state:
            # More flexible geographic matching - check if state name contains the restriction
            state_matches = False
            for restricted_state in geo_criteria['specific_states']:
                if restricted_state.lower() in state.lower() or state.lower() in restricted_state.lower():
                    state_matches = True
                    break
                # Handle "North-East States" - check for common NE states
                if "north-east" in restricted_state.lower() and state.lower() in [
                    "assam", "meghalaya", "tripura", "manipur", "mizoram", "nagaland", "arunachal pradesh", "sikkim"
                ]:
                    state_matches = True
                    break

            if not state_matches:
                reasons.append(f"✗ State '{state}' not in eligible areas")
                score -= 15  # Reduced penalty for geographic mismatch
                geo_match = False

        if geo_criteria.get('specific_districts') and district:
            district_matches = False
            for restricted_district in geo_criteria['specific_districts']:
                if restricted_district.lower() in district.lower() or district.lower() in restricted_district.lower():
                    district_matches = True
                    break

            if not district_matches:
                reasons.append(f"✗ District '{district}' not in eligible areas")
                score -= 10
                geo_match = False

        # Geographic restrictions should not make completely ineligible for FRA schemes
        # FRA is nationwide, so be more lenient
        if not geo_match and (geo_criteria.get('specific_states') or geo_criteria.get('specific_districts')):
            reasons.append("⚠ Geographic restriction noted but not disqualifying for FRA claimants")
            # Don't set is_eligible = False for geographic mismatch in FRA context

        # Check income criteria if specified
        income_criteria = criteria.get('income_criteria', {})
        if income_criteria.get('amount') and income_criteria.get('type'):
            # This would require income data in claimant records
            reasons.append("Income criteria present but not evaluated (data not available)")

        # Check age criteria if specified
        age_criteria = criteria.get('age_criteria', {})
        if age_criteria.get('min_age') or age_criteria.get('max_age'):
            # This would require age data in claimant records
            reasons.append("Age criteria present but not evaluated (data not available)")

        # Final eligibility decision
        if not is_eligible:
            score = max(0, score - 10)  # Penalty for ineligibility

        # Ensure score is within bounds
        score = max(0, min(100, score))

        print(f"Final result for {claimant_name}: Eligible={is_eligible}, Score={score}")

        return {
            'is_eligible': is_eligible,
            'score': score,
            'reason': '; '.join(reasons) if reasons else 'No specific criteria matched'
        }
    
    def save_scheme_to_database(self, scheme_name: str, criteria: Dict[str, Any], 
                               matched_claimants: List[Dict[str, Any]], pdf_filename: str, pdf_text: str) -> str:
        """Save scheme and matched claimants to database"""
        try:
            # Prepare applicable claimants data
            applicable_claimants = []
            for match in matched_claimants:
                applicable_claimants.append({
                    'claimant_id': match['claimant_id'],
                    'eligibility_score': match['eligibility_score'],
                    'eligibility_reason': match['eligibility_reason'],
                    'is_eligible': True,
                    'matched_at': datetime.now()
                })
            
            # Create scheme document
            scheme_doc = {
                'name': scheme_name,
                'description': f"Auto-generated scheme from PDF: {pdf_filename}",
                'eligibility_criteria': criteria,
                'applicable_claimants': applicable_claimants,
                'pdf_filename': pdf_filename,
                'pdf_text_extracted': pdf_text[:5000],  # Store first 5000 chars
                'pdf_analysis_status': 'completed',
                'total_applicable_claimants': len(applicable_claimants),
                'average_eligibility_score': sum(c['eligibility_score'] for c in applicable_claimants) / len(applicable_claimants) if applicable_claimants else 0,
                'created_by': 'AI Analysis',
                'status': 'active',
                'version': 1,
                'created_at': datetime.now(),
                'updated_at': datetime.now()
            }
            
            # Insert into database
            result = db.schemes.insert_one(scheme_doc)
            scheme_id = str(result.inserted_id)
            
            print(f"Scheme saved to database with ID: {scheme_id}")
            print(f"Total applicable claimants: {len(applicable_claimants)}")
            
            return scheme_id
            
        except Exception as e:
            print(f"Error saving scheme to database: {e}")
            raise Exception(f"Failed to save scheme: {str(e)}")


# Initialize services
scheme_analyzer = SchemeAnalyzer()

# Routes
@app.route('/api/upload-scheme', methods=['POST'])
def upload_scheme():
    """Upload PDF scheme and analyze with AI matching"""
    filepath = None
    try:
        print("=== SCHEME UPLOAD AND ANALYSIS START ===")
        
        # Validate request
        if 'file' not in request.files:
            return jsonify({'error': 'No file uploaded'}), 400
        
        file = request.files['file']
        scheme_name = request.form.get('scheme_name', '').strip()
        
        if not scheme_name:
            return jsonify({'error': 'Scheme name is required'}), 400
        
        if file.filename == '' or not file.filename.lower().endswith('.pdf'):
            return jsonify({'error': 'Please upload a PDF file'}), 400
        
        # Save uploaded file
        filename = secure_filename(f"{scheme_name}_{int(time.time())}_{file.filename}")
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(filepath)
        
        print(f"File saved: {filepath}")
        
        # Extract text from PDF
        pdf_text = scheme_analyzer.extract_text_from_pdf(filepath)
        
        # Analyze with AI to extract eligibility criteria
        print("Starting AI analysis...")
        criteria = scheme_analyzer.analyze_scheme_with_llm(pdf_text, scheme_name)
        
        # Match FRA claimants based on criteria
        print("Matching FRA claimants...")
        matched_claimants = scheme_analyzer.match_fra_claimants(criteria)
        
        # Save to database
        print("Saving to database...")
        scheme_id = scheme_analyzer.save_scheme_to_database(
            scheme_name, criteria, matched_claimants, filename, pdf_text
        )
        
        # Clean up uploaded file
        if os.path.exists(filepath):
            os.remove(filepath)
        
        return jsonify({
            'success': True,
            'message': 'Scheme analyzed and claimants matched successfully!',
            'scheme_id': scheme_id,
            'scheme_name': scheme_name,
            'total_matched_claimants': len(matched_claimants),
            'eligibility_criteria': criteria,
            'matched_claimants': [{
                'claimant_id': str(match['claimant_id']),
                'claimant_name': match['claimant_data'].get('claimant_name', 'N/A'),
                'village': match['claimant_data'].get('village', 'N/A'),
                'district': match['claimant_data'].get('district', 'N/A'),
                'eligibility_score': match['eligibility_score'],
                'eligibility_reason': match['eligibility_reason']
            } for match in matched_claimants[:20]]  # Return first 20 for UI
        })
        
    except Exception as e:
        print(f"Error in upload_scheme: {str(e)}")
        print(f"Traceback: {traceback.format_exc()}")
        
        # Clean up file
        if filepath and os.path.exists(filepath):
            os.remove(filepath)
        
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/schemes', methods=['GET'])
def get_schemes():
    """Get all schemes from database"""
    try:
        schemes = list(db.schemes.find().sort('created_at', -1))
        
        # Convert ObjectIds to strings
        for scheme in schemes:
            scheme['_id'] = str(scheme['_id'])
            # Convert applicable_claimants ObjectIds
            for claimant in scheme.get('applicable_claimants', []):
                claimant['claimant_id'] = str(claimant['claimant_id'])
        
        return jsonify({
            'success': True,
            'schemes': schemes
        })
        
    except Exception as e:
        print(f"Error getting schemes: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/scheme/<scheme_id>/claimants', methods=['GET'])
def get_scheme_claimants(scheme_id):
    """Get all claimants for a specific scheme with full details"""
    try:
        # Get scheme from database
        scheme = db.schemes.find_one({'_id': ObjectId(scheme_id)})
        
        if not scheme:
            return jsonify({'error': 'Scheme not found'}), 404
        
        # Get full claimant details
        claimant_details = []
        for applicable_claimant in scheme.get('applicable_claimants', []):
            claimant_id = applicable_claimant['claimant_id']
            
            # Get full claimant data
            claimant = db.fra_claims.find_one({'_id': claimant_id})
            
            if claimant:
                claimant['_id'] = str(claimant['_id'])
                claimant_details.append({
                    'claimant_data': claimant,
                    'eligibility_score': applicable_claimant['eligibility_score'],
                    'eligibility_reason': applicable_claimant['eligibility_reason'],
                    'matched_at': applicable_claimant['matched_at']
                })
        
        return jsonify({
            'success': True,
            'scheme_id': scheme_id,
            'scheme_name': scheme['name'],
            'total_claimants': len(claimant_details),
            'claimants': claimant_details
        })
        
    except Exception as e:
        print(f"Error getting scheme claimants: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/re-analyze-scheme/<scheme_id>', methods=['POST'])
def re_analyze_scheme(scheme_id):
    """Re-run matching for an existing scheme with updated logic"""
    try:
        # Get existing scheme
        scheme = db.schemes.find_one({'_id': ObjectId(scheme_id)})

        if not scheme:
            return jsonify({'error': 'Scheme not found'}), 404

        criteria = scheme.get('eligibility_criteria', {})

        # Re-run matching
        print(f"Re-analyzing scheme: {scheme['name']}")
        matched_claimants = scheme_analyzer.match_fra_claimants(criteria)

        # Update scheme with new matches
        applicable_claimants = []
        for match in matched_claimants:
            applicable_claimants.append({
                'claimant_id': match['claimant_id'],
                'eligibility_score': match['eligibility_score'],
                'eligibility_reason': match['eligibility_reason'],
                'is_eligible': True,
                'matched_at': datetime.now()
            })

        # Update the scheme
        db.schemes.update_one(
            {'_id': ObjectId(scheme_id)},
            {
                '$set': {
                    'applicable_claimants': applicable_claimants,
                    'total_applicable_claimants': len(applicable_claimants),
                    'average_eligibility_score': sum(c['eligibility_score'] for c in applicable_claimants) / len(applicable_claimants) if applicable_claimants else 0,
                    'updated_at': datetime.now()
                }
            }
        )

        return jsonify({
            'success': True,
            'message': f'Re-analysis complete. Found {len(matched_claimants)} eligible claimants.',
            'total_matched_claimants': len(matched_claimants),
            'matched_claimants': [{
                'claimant_id': str(match['claimant_id']),
                'claimant_name': match['claimant_data'].get('claimant_name', 'N/A'),
                'village': match['claimant_data'].get('village', 'N/A'),
                'district': match['claimant_data'].get('district', 'N/A'),
                'eligibility_score': match['eligibility_score'],
                'eligibility_reason': match['eligibility_reason']
            } for match in matched_claimants[:10]]
        })

    except Exception as e:
        print(f"Error re-analyzing scheme: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    try:
        # Test database connection
        collections = db.list_collection_names()
        schemes_count = db.schemes.count_documents({})
        fra_claims_count = db.fra_claims.count_documents({})
        
        return jsonify({
            'status': 'healthy',
            'timestamp': datetime.now().isoformat(),
            'database': 'connected',
            'collections': collections,
            'schemes_count': schemes_count,
            'fra_claims_count': fra_claims_count,
            'llm_available': bool(OPENROUTER_API_KEY),
            'api_key_configured': bool(OPENROUTER_API_KEY)
        })
    except Exception as e:
        return jsonify({
            'status': 'unhealthy',
            'error': str(e),
            'timestamp': datetime.now().isoformat()
        }), 500

@app.route('/api/debug-claimants', methods=['GET'])
def debug_claimants():
    """Debug endpoint to check claimant data"""
    try:
        claimants = list(db.fra_claims.find().limit(5))
        debug_info = []

        for claimant in claimants:
            debug_info.append({
                'name': claimant.get('claimant_name', 'N/A'),
                'scheduled_tribe': claimant.get('scheduled_tribe', 'N/A'),
                'forest_dweller': claimant.get('other_traditional_forest_dweller', 'N/A'),
                'land_claimed': claimant.get('total_land_claimed', 'N/A'),
                'state': claimant.get('state', 'N/A'),
                'district': claimant.get('district', 'N/A'),
                'all_keys': list(claimant.keys())
            })

        return jsonify({
            'success': True,
            'claimant_count': len(claimants),
            'sample_claimants': debug_info
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    print("=" * 60)
    print("🚀 STARTING SCHEME ANALYSIS FLASK SERVER")
    print("=" * 60)
    print(f"📊 MongoDB URI: {MONGODB_URI}")
    print(f"🤖 OpenRouter API: {'✅ Configured' if OPENROUTER_API_KEY else '❌ Not configured'}")
    print(f"🌐 Server will start on: http://localhost:5001")
    print(f"📁 Upload folder: {app.config['UPLOAD_FOLDER']}")
    print("=" * 60)
    
    try:
        # Test database connection
        db.list_collection_names()
        print("✅ Database connection successful")
    except Exception as e:
        print(f"❌ Database connection failed: {e}")
    
    print("Starting Flask application...")
    app.run(debug=True, host='0.0.0.0', port=5001)