from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import json
from datetime import datetime, timedelta
import random
import pymongo
from bson import ObjectId
import traceback
import requests
import time

app = Flask(__name__)
CORS(app)

# MongoDB Configuration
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

class AIRecommendationEngine:
    """AI-powered recommendation engine using OpenRouter"""

    def __init__(self):
        self.api_key = OPENROUTER_API_KEY
        self.base_url = OPENROUTER_BASE_URL
        self.models = FREE_MODELS.copy()
        random.shuffle(self.models)

        if not self.api_key:
            print("Warning: OPENROUTER_API_KEY not configured. AI features will be disabled.")
        else:
            print("✅ OpenRouter API key configured successfully")

    def call_llm(self, messages: list, temperature: float = 0.1, max_tokens: int = 2000) -> str:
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

    def _make_api_call(self, messages: list, model: str, temperature: float, max_tokens: int) -> str:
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
            pass
        raise Exception(error_msg)

    def get_smart_recommendation(self, claim_data: dict) -> dict:
        """Get AI-powered smart recommendation for claim processing"""

        # Prepare claim context for AI
        claim_context = {
            "claimant_name": claim_data.get('claimant_name', 'Unknown'),
            "village": claim_data.get('village', 'Unknown'),
            "district": claim_data.get('district', 'Unknown'),
            "state": claim_data.get('state', 'Unknown'),
            "scheduled_tribe": claim_data.get('scheduled_tribe', 'No'),
            "forest_dweller": claim_data.get('other_traditional_forest_dweller', 'No'),
            "land_claimed": claim_data.get('total_land_claimed', '0'),
            "form_type": claim_data.get('form_type', 'Unknown'),
            "current_status": claim_data.get('claim_status', 'pending'),
            "application_date": claim_data.get('application_date', 'Unknown'),
            "family_members": len(claim_data.get('family_members', []))
        }

        prompt = f"""
        You are an expert FRA (Forest Rights Act) officer with 15+ years of experience in tribal rights and forest governance.

        Analyze this FRA claim and provide a SMART RECOMMENDATION for processing:

        CLAIM DETAILS:
        - Claimant: {claim_context['claimant_name']}
        - Location: {claim_context['village']}, {claim_context['district']}, {claim_context['state']}
        - Tribal Status: {claim_context['scheduled_tribe']}
        - Forest Dweller: {claim_context['forest_dweller']}
        - Land Claimed: {claim_context['land_claimed']}
        - Form Type: {claim_context['form_type']}
        - Family Size: {claim_context['family_members']} members
        - Current Status: {claim_context['current_status']}
        - Application Date: {claim_context['application_date']}

        Based on FRA guidelines and your expertise, provide:

        1. **RECOMMENDATION**: Should this claim be APPROVED, CONDITIONAL APPROVAL, or REJECTED?

        2. **CONFIDENCE LEVEL**: High, Medium, or Low (explain why)

        3. **KEY REASONS**: 3-5 specific reasons for your recommendation, citing relevant FRA sections

        4. **RISK ASSESSMENT**: Identify any red flags or compliance issues

        5. **NEXT STEPS**: Specific actions the officer should take

        6. **PRIORITY LEVEL**: High, Medium, or Low for processing urgency

        IMPORTANT: Be specific, cite FRA rules, and provide actionable recommendations.

        Return ONLY valid JSON in this exact format:
        {{
            "recommendation": "APPROVED|CONDITIONAL_APPROVAL|REJECTED",
            "confidence": "HIGH|MEDIUM|LOW",
            "confidence_reason": "Brief explanation of confidence level",
            "key_reasons": ["Reason 1 with FRA reference", "Reason 2", "Reason 3"],
            "risk_assessment": {{
                "risk_level": "LOW|MEDIUM|HIGH",
                "red_flags": ["Flag 1", "Flag 2"],
                "compliance_issues": ["Issue 1", "Issue 2"]
            }},
            "next_steps": ["Step 1", "Step 2", "Step 3"],
            "priority_level": "HIGH|MEDIUM|LOW",
            "processing_timeline": "Recommended timeline",
            "additional_notes": "Any other important observations"
        }}
        """

        try:
            messages = [
                {"role": "system", "content": "You are an expert FRA officer providing smart recommendations based on tribal rights law and forest governance best practices."},
                {"role": "user", "content": prompt}
            ]

            print("🤖 Calling AI for smart recommendation...")
            response = self.call_llm(messages, temperature=0.2, max_tokens=1500)

            # Extract and parse JSON
            json_start = response.find('{')
            json_end = response.rfind('}') + 1

            if json_start != -1 and json_end > json_start:
                json_text = response[json_start:json_end]
                ai_recommendation = json.loads(json_text)
                return ai_recommendation
            else:
                raise Exception("No valid JSON structure found in AI response")

        except Exception as e:
            print(f"AI recommendation failed: {e}")
            # Fallback to rule-based recommendation
            return self.get_rule_based_recommendation(claim_context)

    def get_rule_based_recommendation(self, claim_context: dict) -> dict:
        """Fallback rule-based recommendation when AI fails"""
        print("Using rule-based recommendation fallback...")

        # Basic rule-based logic
        recommendation = "CONDITIONAL_APPROVAL"
        confidence = "MEDIUM"
        risk_level = "MEDIUM"

        reasons = []
        red_flags = []
        next_steps = []

        # Check tribal status
        if claim_context['scheduled_tribe'] not in ['No', ''] or claim_context['forest_dweller'] == 'Yes':
            reasons.append("✓ Claimant appears to be from eligible tribal/forest dweller category")
            recommendation = "APPROVED"
            confidence = "HIGH"
        else:
            red_flags.append("Tribal status verification required")
            risk_level = "HIGH"

        # Check land claim
        try:
            land_str = str(claim_context['land_claimed']).split()[0]
            land_area = float(land_str)
            if land_area > 10:
                red_flags.append("Large land claim requires additional verification")
                risk_level = "HIGH"
        except:
            pass

        next_steps = [
            "Verify all submitted documents",
            "Conduct field inspection",
            "Obtain Gram Sabha recommendation",
            "Cross-check with revenue records"
        ]

        return {
            "recommendation": recommendation,
            "confidence": confidence,
            "confidence_reason": "Based on basic eligibility criteria matching",
            "key_reasons": reasons,
            "risk_assessment": {
                "risk_level": risk_level,
                "red_flags": red_flags,
                "compliance_issues": []
            },
            "next_steps": next_steps,
            "priority_level": "MEDIUM",
            "processing_timeline": "30-45 days",
            "additional_notes": "AI recommendation unavailable, using rule-based analysis"
        }

# Initialize AI recommendation engine
ai_engine = AIRecommendationEngine()

class OfficerRecommendationEngine:
    """Smart recommendation engine for FRA officers"""

    def __init__(self):
        self.db = db
        self.ai_engine = ai_engine

    def get_claim_priority_score(self, claim):
        """Calculate priority score for claim processing"""
        score = 50  # Base score
        reasons = []

        # Age priority (elderly first)
        if claim.get('age'):
            try:
                age = int(claim.get('age', 0))
                if age >= 65:
                    score += 25
                    reasons.append("High priority: Elderly claimant (65+ years)")
                elif age >= 50:
                    score += 15
                    reasons.append("Medium priority: Senior claimant (50+ years)")
            except:
                pass

        # Family size priority (larger families)
        family_size = len(claim.get('family_members', []))
        if family_size >= 8:
            score += 20
            reasons.append("High priority: Large family (8+ members)")
        elif family_size >= 5:
            score += 10
            reasons.append("Medium priority: Medium family (5+ members)")

        # Land area priority (larger claims)
        land_claimed = claim.get('total_land_claimed', '0')
        try:
            if isinstance(land_claimed, str):
                land_num = float(land_claimed.split()[0])
                if land_num >= 5.0:
                    score += 15
                    reasons.append("High priority: Large land claim (5+ hectares)")
                elif land_num >= 2.0:
                    score += 8
                    reasons.append("Medium priority: Medium land claim (2+ hectares)")
        except:
            pass

        # Tribal status priority
        if claim.get('scheduled_tribe') and claim.get('scheduled_tribe') != 'No':
            score += 10
            reasons.append("Priority: Scheduled Tribe claimant")

        # Application date priority (older applications first)
        if claim.get('application_date'):
            try:
                # Simple date parsing
                app_date_str = claim.get('application_date', '')
                if '2023' in app_date_str:
                    score += 15
                    reasons.append("High priority: Older application (2023)")
                elif '2024' in app_date_str and 'January' in app_date_str:
                    score += 10
                    reasons.append("Medium priority: Early 2024 application")
            except:
                pass

        # State priority (backward areas)
        priority_states = ['Chhattisgarh', 'Jharkhand', 'Odisha', 'Madhya Pradesh']
        if claim.get('state') in priority_states:
            score += 5
            reasons.append("Priority: Developmentally backward state")

        return min(100, score), reasons

    def detect_risk_alerts(self, claim):
        """Detect potential risks and issues in claims"""
        alerts = []
        risk_level = "low"

        # Missing critical documents
        required_fields = ['claimant_name', 'village', 'district', 'state', 'total_land_claimed']
        missing_fields = [field for field in required_fields if not claim.get(field)]
        if missing_fields:
            alerts.append({
                "type": "documentation",
                "severity": "high",
                "message": f"Missing critical information: {', '.join(missing_fields)}",
                "action": "Request claimant to provide missing documents"
            })
            risk_level = "high"

        # Suspicious land claims
        land_claimed = claim.get('total_land_claimed', '0')
        try:
            if isinstance(land_claimed, str):
                land_num = float(land_claimed.split()[0])
                if land_num > 10.0:
                    alerts.append({
                        "type": "land_verification",
                        "severity": "medium",
                        "message": f"Unusually large land claim ({land_num} hectares) - verify ownership documents",
                        "action": "Cross-check with revenue records and conduct field verification"
                    })
                    if risk_level == "low":
                        risk_level = "medium"
        except:
            pass

        # Inconsistent tribal status
        tribal_status = claim.get('scheduled_tribe', '')
        forest_dweller = claim.get('other_traditional_forest_dweller', '')

        if tribal_status in ['No', ''] and forest_dweller in ['No', '']:
            alerts.append({
                "type": "eligibility",
                "severity": "high",
                "message": "Claimant does not appear to be from eligible tribal/forest dweller category",
                "action": "Verify tribal status certificates and traditional forest dweller status"
            })
            risk_level = "high"

        # Duplicate location check (basic)
        village = claim.get('village', '')
        claimant_name = claim.get('claimant_name', '')

        # Check for similar claims in same village
        similar_claims = list(db.fra_claims.find({
            "village": village,
            "claimant_name": {"$ne": claimant_name}
        }).limit(5))

        if len(similar_claims) > 3:
            alerts.append({
                "type": "duplicate_check",
                "severity": "medium",
                "message": f"Multiple claims from same village ({village}) - check for duplicates",
                "action": "Review all claims from this village for potential duplication"
            })
            if risk_level == "low":
                risk_level = "medium"

        # Age verification for family members
        if claim.get('age'):
            try:
                claimant_age = int(claim.get('age', 0))
                if claimant_age < 18:
                    alerts.append({
                        "type": "age_verification",
                        "severity": "high",
                        "message": f"Claimant age ({claimant_age}) below legal requirement (18+)",
                        "action": "Verify age proof and consider claim invalid if underage"
                    })
                    risk_level = "high"
            except:
                pass

        return alerts, risk_level

    def get_processing_recommendations(self, claim):
        """Get processing recommendations for officers"""
        recommendations = []

        # Status-based recommendations
        status = claim.get('claim_status', 'pending')

        if status == 'pending':
            # Check processing time
            created_date = claim.get('createdAt', datetime.now())
            if isinstance(created_date, str):
                created_date = datetime.fromisoformat(created_date.replace('Z', '+00:00'))

            days_pending = (datetime.now() - created_date).days

            if days_pending > 90:
                recommendations.append({
                    "type": "timeline",
                    "priority": "high",
                    "message": f"Claim pending for {days_pending} days - exceeds 90-day processing limit",
                    "action": "Fast-track processing and provide status update to claimant"
                })
            elif days_pending > 60:
                recommendations.append({
                    "type": "timeline",
                    "priority": "medium",
                    "message": f"Claim pending for {days_pending} days - monitor closely",
                    "action": "Schedule for next processing cycle"
                })

        # Document verification recommendations
        if not claim.get('land_documents_verified'):
            recommendations.append({
                "type": "verification",
                "priority": "high",
                "message": "Land ownership documents not verified",
                "action": "Verify land records with revenue department"
            })

        if not claim.get('tribal_certificate_verified'):
            recommendations.append({
                "type": "verification",
                "priority": "high",
                "message": "Tribal status certificate not verified",
                "action": "Cross-check with tribal welfare department"
            })

        # Field verification recommendations
        if not claim.get('field_verification_done'):
            recommendations.append({
                "type": "field_visit",
                "priority": "medium",
                "message": "Field verification not completed",
                "action": "Schedule field visit to verify claim location and boundaries"
            })

        # Gram Sabha recommendation
        if not claim.get('gram_sabha_recommendation'):
            recommendations.append({
                "type": "gram_sabha",
                "priority": "high",
                "message": "Gram Sabha recommendation not obtained",
                "action": "Obtain written recommendation from Gram Sabha"
            })

        return recommendations

    def get_performance_insights(self, officer_id=None):
        """Get performance insights for officers"""
        insights = {}

        # Overall statistics
        total_claims = db.fra_claims.count_documents({})
        approved_claims = db.fra_claims.count_documents({"claim_status": "approved"})
        rejected_claims = db.fra_claims.count_documents({"claim_status": "rejected"})
        pending_claims = db.fra_claims.count_documents({"claim_status": "pending"})

        approval_rate = (approved_claims / total_claims * 100) if total_claims > 0 else 0

        insights['overall_stats'] = {
            'total_claims': total_claims,
            'approved': approved_claims,
            'rejected': rejected_claims,
            'pending': pending_claims,
            'approval_rate': round(approval_rate, 1)
        }

        # State-wise performance
        pipeline = [
            {"$group": {
                "_id": "$state",
                "total": {"$sum": 1},
                "approved": {"$sum": {"$cond": [{"$eq": ["$claim_status", "approved"]}, 1, 0]}},
                "rejected": {"$sum": {"$cond": [{"$eq": ["$claim_status", "rejected"]}, 1, 0]}},
                "pending": {"$sum": {"$cond": [{"$eq": ["$claim_status", "pending"]}, 1, 0]}}
            }}
        ]

        state_stats = list(db.fra_claims.aggregate(pipeline))
        insights['state_performance'] = state_stats

        # Processing time insights
        recent_claims = list(db.fra_claims.find({
            "createdAt": {"$exists": True},
            "claim_status": {"$in": ["approved", "rejected"]}
        }).sort("createdAt", -1).limit(50))

        processing_times = []
        for claim in recent_claims:
            created = claim.get('createdAt')
            processed = claim.get('processing_date')

            if created and processed:
                if isinstance(created, str):
                    created = datetime.fromisoformat(created.replace('Z', '+00:00'))
                if isinstance(processed, str):
                    try:
                        processed = datetime.fromisoformat(processed.replace('Z', '+00:00'))
                    except:
                        continue

                if isinstance(processed, datetime) and isinstance(created, datetime):
                    days = (processed - created).days
                    processing_times.append(days)

        avg_processing_time = sum(processing_times) / len(processing_times) if processing_times else 0

        insights['processing_insights'] = {
            'average_processing_days': round(avg_processing_time, 1),
            'claims_over_90_days': len([d for d in processing_times if d > 90]),
            'claims_under_30_days': len([d for d in processing_times if d <= 30])
        }

        return insights

    def get_claim_recommendations(self, claim_id):
        """Get comprehensive recommendations for a specific claim"""
        try:
            claim = db.fra_claims.find_one({"_id": ObjectId(claim_id)})
            if not claim:
                return {"error": "Claim not found"}

            # Get AI-powered smart recommendation
            print(f"Getting AI recommendation for claim: {claim.get('claimant_name', 'Unknown')}")
            ai_recommendation = self.ai_engine.get_smart_recommendation(claim)

            # Get traditional rule-based analysis as backup
            priority_score, priority_reasons = self.get_claim_priority_score(claim)
            risk_alerts, risk_level = self.detect_risk_alerts(claim)
            processing_recs = self.get_processing_recommendations(claim)

            # Combine AI and rule-based analysis
            overall_recommendation = ai_recommendation.get('recommendation', 'CONDITIONAL_APPROVAL')
            confidence = ai_recommendation.get('confidence', 'MEDIUM')

            # Map AI recommendation to our format
            recommendation_mapping = {
                "APPROVED": "approve",
                "CONDITIONAL_APPROVAL": "conditional_approve",
                "REJECTED": "review"
            }

            final_recommendation = recommendation_mapping.get(overall_recommendation, "conditional_approve")

            # Get next steps from AI or fallback
            next_steps = ai_recommendation.get('next_steps', self.get_next_steps(final_recommendation, risk_level))

            return {
                "claim_id": str(claim_id),
                "claimant_name": claim.get('claimant_name', 'Unknown'),
                "village": claim.get('village', 'Unknown'),
                "district": claim.get('district', 'Unknown'),
                "state": claim.get('state', 'Unknown'),
                "current_status": claim.get('claim_status', 'pending'),

                "ai_recommendation": {
                    "decision": final_recommendation,
                    "confidence": confidence.lower(),
                    "confidence_reason": ai_recommendation.get('confidence_reason', ''),
                    "key_reasons": ai_recommendation.get('key_reasons', []),
                    "risk_assessment": ai_recommendation.get('risk_assessment', {}),
                    "next_steps": next_steps,
                    "priority_level": ai_recommendation.get('priority_level', 'MEDIUM').lower(),
                    "processing_timeline": ai_recommendation.get('processing_timeline', '30-45 days'),
                    "additional_notes": ai_recommendation.get('additional_notes', '')
                },

                "traditional_analysis": {
                    "priority_score": priority_score,
                    "priority_level": "high" if priority_score >= 80 else "medium" if priority_score >= 60 else "low",
                    "priority_reasons": priority_reasons,
                    "risk_level": risk_level,
                    "risk_alerts": risk_alerts,
                    "processing_recommendations": processing_recs
                },

                "generated_at": datetime.now().isoformat()
            }

        except Exception as e:
            print(f"Error in get_claim_recommendations: {e}")
            return {"error": str(e)}

    def get_next_steps(self, recommendation, risk_level):
        """Get next steps based on recommendation and risk level"""
        steps = []

        if recommendation == "approve" and risk_level == "low":
            steps = [
                "Verify all documents are complete",
                "Obtain Gram Sabha approval",
                "Issue final approval letter",
                "Update land records",
                "Inform claimant of approval"
            ]
        elif recommendation == "conditional_approve":
            steps = [
                "Conduct field verification",
                "Cross-check land ownership documents",
                "Obtain additional tribal certificates if needed",
                "Schedule hearing with claimant",
                "Make conditional approval with follow-up requirements"
            ]
        elif recommendation == "review":
            steps = [
                "Gather additional documentation",
                "Conduct detailed investigation",
                "Consult with legal team",
                "Schedule personal hearing",
                "Consider rejection if issues cannot be resolved"
            ]

        return steps

    def get_bulk_recommendations(self, limit=20):
        """Get recommendations for multiple pending claims"""
        try:
            # Get pending claims
            pending_claims = list(db.fra_claims.find({
                "claim_status": "pending"
            }).sort("createdAt", 1).limit(limit))  # Oldest first

            recommendations = []

            for claim in pending_claims:
                rec = self.get_claim_recommendations(str(claim['_id']))
                if 'error' not in rec:
                    recommendations.append(rec)

            # Sort by priority score (highest first)
            recommendations.sort(key=lambda x: x['traditional_analysis']['priority_score'], reverse=True)

            return {
                "total_pending": len(pending_claims),
                "recommendations_count": len(recommendations),
                "high_priority_count": len([r for r in recommendations if r['traditional_analysis']['priority_level'] == 'high']),
                "medium_priority_count": len([r for r in recommendations if r['traditional_analysis']['priority_level'] == 'medium']),
                "low_priority_count": len([r for r in recommendations if r['traditional_analysis']['priority_level'] == 'low']),
                "recommendations": recommendations
            }

        except Exception as e:
            return {"error": str(e)}

# Initialize recommendation engine
recommendation_engine = OfficerRecommendationEngine()

@app.route('/api/ai-recommendation/<claim_id>', methods=['GET'])
def get_ai_recommendation(claim_id):
    """Get AI-powered smart recommendation for a specific claim"""
    try:
        claim = db.fra_claims.find_one({"_id": ObjectId(claim_id)})
        if not claim:
            return jsonify({"error": "Claim not found"}), 404

        print(f"🤖 Getting AI recommendation for claim: {claim.get('claimant_name', 'Unknown')}")
        ai_recommendation = ai_engine.get_smart_recommendation(claim)

        return jsonify({
            "success": True,
            "claim_id": claim_id,
            "claimant_name": claim.get('claimant_name', 'Unknown'),
            "ai_recommendation": ai_recommendation,
            "generated_at": datetime.now().isoformat()
        })

    except Exception as e:
        print(f"AI recommendation error: {e}")
        return jsonify({
            "success": False,
            "error": str(e),
            "fallback": "AI recommendation unavailable"
        }), 500

@app.route('/api/bulk-recommendations', methods=['GET'])
def get_bulk_recommendations():
    """Get recommendations for multiple pending claims"""
    try:
        limit = int(request.args.get('limit', 20))
        recommendations = recommendation_engine.get_bulk_recommendations(limit)
        return jsonify(recommendations)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/performance-insights', methods=['GET'])
def get_performance_insights():
    """Get performance insights for officers"""
    try:
        insights = recommendation_engine.get_performance_insights()
        return jsonify(insights)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/priority-queue', methods=['GET'])
def get_priority_queue():
    """Get prioritized list of claims for processing"""
    try:
        # Get all pending claims with priority scores
        pending_claims = list(db.fra_claims.find({"claim_status": "pending"}))

        priority_queue = []
        for claim in pending_claims:
            score, reasons = recommendation_engine.get_claim_priority_score(claim)
            priority_queue.append({
                "claim_id": str(claim['_id']),
                "claimant_name": claim.get('claimant_name', 'Unknown'),
                "village": claim.get('village', 'Unknown'),
                "district": claim.get('district', 'Unknown'),
                "state": claim.get('state', 'Unknown'),
                "priority_score": score,
                "priority_reasons": reasons,
                "application_date": claim.get('application_date', 'Unknown'),
                "land_claimed": claim.get('total_land_claimed', 'Unknown')
            })

        # Sort by priority score (highest first)
        priority_queue.sort(key=lambda x: x['priority_score'], reverse=True)

        return jsonify({
            "total_pending": len(priority_queue),
            "high_priority": len([c for c in priority_queue if c['priority_score'] >= 80]),
            "medium_priority": len([c for c in priority_queue if 60 <= c['priority_score'] < 80]),
            "low_priority": len([c for c in priority_queue if c['priority_score'] < 60]),
            "priority_queue": priority_queue
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    try:
        claims_count = db.fra_claims.count_documents({})
        return jsonify({
            "status": "healthy",
            "timestamp": datetime.now().isoformat(),
            "claims_count": claims_count,
            "recommendation_engine": "active"
        })
    except Exception as e:
        return jsonify({
            "status": "unhealthy",
            "error": str(e),
            "timestamp": datetime.now().isoformat()
        }), 500

if __name__ == '__main__':
    print("=" * 60)
    print("🚀 STARTING AI-POWERED OFFICER RECOMMENDATION ENGINE")
    print("=" * 60)
    print(f"📊 MongoDB URI: {MONGODB_URI}")
    print("🤖 AI Recommendation Engine: ACTIVE")
    print("🧠 Smart Rule-Based Recommendations: ENABLED")
    print("🌐 Server will start on: http://localhost:5002")
    print("=" * 60)

    try:
        db.list_collection_names()
        print("✅ Database connection successful")
    except Exception as e:
        print(f"❌ Database connection failed: {e}")

    print("Starting Flask application...")
    app.run(debug=True, host='0.0.0.0', port=5002)