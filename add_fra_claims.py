from pymongo import MongoClient
import json
from datetime import datetime, timedelta
import random

# Connect to database
client = MongoClient('mongodb://localhost:27017/fra_database')
db = client.get_default_database()

# Real tribal communities and their locations
tribal_data = {
    "Madhya Pradesh": {
        "districts": ["Ratlam", "Dindori", "Jhabua", "Barwani", "Anuppur", "Sheopur", "Khandwa"],
        "villages": ["Ratlam", "Dindori", "Jhabua", "Barwani", "Amarkantak", "Sheopur", "Khandwa"],
        "tribes": ["Bhil", "Gond", "Baiga", "Sahariya", "Korku", "Bharia", "Mil"],
        "coordinates": [
            {"lat": "22.9676", "lng": "74.5951"},  # Jhabua
            {"lat": "22.0330", "lng": "74.9014"},  # Barwani
            {"lat": "22.7676", "lng": "74.5951"},  # Jhabua
            {"lat": "22.8269", "lng": "76.3644"},  # Khandwa
            {"lat": "25.6667", "lng": "76.7000"},  # Sheopur
            {"lat": "22.6667", "lng": "81.7500"},  # Anuppur
            {"lat": "22.5525", "lng": "85.8086"}   # Dindori area
        ]
    },
    "Odisha": {
        "districts": ["Kalahandi", "Mayurbhanj", "Kandhamal", "Nabarangpur", "Rayagada"],
        "villages": ["Kalahandi", "Baripada", "Karanjia", "Nabarangpur", "Rayagada"],
        "tribes": ["Kondh", "Santal", "Saora", "Gond", "Bhumij", "Munda", "Oraon"],
        "coordinates": [
            {"lat": "19.9137", "lng": "83.1649"},  # Kalahandi
            {"lat": "21.9347", "lng": "86.7350"},  # Baripada
            {"lat": "21.8058", "lng": "85.8428"},  # Karanjia
            {"lat": "19.2333", "lng": "82.5500"},  # Nabarangpur
            {"lat": "19.1667", "lng": "83.4167"}   # Rayagada
        ]
    },
    "Tripura": {
        "districts": ["Khowai", "North Tripura", "Unakoti", "Dhalai", "Gomati"],
        "villages": ["Khowai", "Teliamura", "Kanchanpur", "Panisagar", "Kailashahar"],
        "tribes": ["Tripura", "Reang", "Jamatia", "Chakma", "Halam", "Noatia", "Uchai"],
        "coordinates": [
            {"lat": "24.0627", "lng": "91.6039"},  # Khowai
            {"lat": "24.3333", "lng": "91.4667"},  # Teliamura
            {"lat": "24.1667", "lng": "92.0667"},  # Kanchanpur
            {"lat": "24.2667", "lng": "92.1333"},  # Panisagar
            {"lat": "24.3333", "lng": "92.0000"}   # Kailashahar
        ]
    }
}

# Form B (Community Rights) - Gram Sabha level claims
form_b_templates = [
    {
        "form_type": "Form - B",
        "claimant_name": "Gram Sabha - {village}",
        "spouse_name": "N/A",
        "father_mother_name": "N/A",
        "village": "{village}",
        "gram_panchayat": "{village} Gram Panchayat",
        "tehsil_taluka": "{district}",
        "district": "{district}",
        "state": "{state}",
        "scheduled_tribe": "Multiple Tribes",
        "other_traditional_forest_dweller": "Yes",
        "family_members": [],
        "land_for_habitation": "0 hectare",
        "land_for_cultivation": "0 hectare",
        "total_land_claimed": "{area} hectare",
        "application_date": "{date}",
        "claim_status": "{status}",
        "latitude": "{lat}",
        "longitude": "{lng}",
        "processed_by": "{processor}",
        "processing_date": "{processing_date}",
        "community_rights_type": "Common land for grazing and collection of minor forest produce",
        "total_families_benefited": "{families}",
        "forest_area_claimed": "{area} hectare"
    }
]

# Form C (Community Forest Resource Rights) - Forest management rights
form_c_templates = [
    {
        "form_type": "Form - C",
        "claimant_name": "Van Suraksha Samiti - {village}",
        "spouse_name": "N/A",
        "father_mother_name": "N/A",
        "village": "{village}",
        "gram_panchayat": "{village} Gram Panchayat",
        "tehsil_taluka": "{district}",
        "district": "{district}",
        "state": "{state}",
        "scheduled_tribe": "Multiple Tribes",
        "other_traditional_forest_dweller": "Yes",
        "family_members": [],
        "land_for_habitation": "0 hectare",
        "land_for_cultivation": "0 hectare",
        "total_land_claimed": "{area} hectare",
        "application_date": "{date}",
        "claim_status": "{status}",
        "latitude": "{lat}",
        "longitude": "{lng}",
        "processed_by": "{processor}",
        "processing_date": "{processing_date}",
        "cfr_rights_type": "Management and use of community forest resources",
        "total_families_benefited": "{families}",
        "forest_area_managed": "{area} hectare",
        "forest_produce_rights": "NTFP collection, grazing, and sustainable harvesting"
    }
]

def generate_date(start_year=2024, end_year=2025):
    """Generate a random date within the range"""
    start_date = datetime(start_year, 1, 1)
    end_date = datetime(end_year, 12, 31)
    random_date = start_date + timedelta(days=random.randint(0, (end_date - start_date).days))
    return random_date.strftime("%dth %B %Y")

def generate_processing_date(application_date_str):
    """Generate processing date after application date"""
    try:
        # Parse the application date
        date_formats = ["%dth %B %Y", "%dst %B %Y", "%dnd %B %Y", "%drd %B %Y"]
        for fmt in date_formats:
            try:
                app_date = datetime.strptime(application_date_str, fmt)
                # Add 30-90 days for processing
                processing_date = app_date + timedelta(days=random.randint(30, 90))
                return processing_date.strftime("%Y-%m-%d %H:%M:%S.%f")
            except ValueError:
                continue
    except:
        pass
    # Fallback
    return datetime.now().strftime("%Y-%m-%d %H:%M:%S.%f")

def create_form_b_claims():
    """Create 25 Form B claims"""
    claims = []
    claim_id = 27  # Starting after existing 26 claims

    for i in range(25):
        # Select random state
        state = random.choice(["Madhya Pradesh", "Odisha", "Tripura"])
        state_data = tribal_data[state]

        # Select random location data
        village = random.choice(state_data["villages"])
        district = random.choice(state_data["districts"])
        coord = random.choice(state_data["coordinates"])

        # Generate random data
        area = round(random.uniform(50, 500), 1)  # 50-500 hectares for community
        families = random.randint(50, 200)
        status = random.choice(["approved", "pending", "approved", "approved"])  # Bias towards approved
        processor = random.choice(["District Collector", "Sub-Divisional Officer", "Divisional Forest Officer"])

        application_date = generate_date(2024, 2025)
        processing_date = generate_processing_date(application_date)

        # Create claim
        claim = {
            "form_type": "Form - B",
            "claimant_name": f"Gram Sabha - {village}",
            "spouse_name": "N/A",
            "father_mother_name": "N/A",
            "village": village,
            "gram_panchayat": f"{village} Gram Panchayat",
            "tehsil_taluka": district,
            "district": district,
            "state": state,
            "scheduled_tribe": "Multiple Tribes",
            "other_traditional_forest_dweller": "Yes",
            "family_members": [],
            "land_for_habitation": "0 hectare",
            "land_for_cultivation": "0 hectare",
            "total_land_claimed": f"{area} hectare",
            "application_date": application_date,
            "claim_status": status,
            "latitude": coord["lat"],
            "longitude": coord["lng"],
            "processed_by": processor,
            "processing_date": processing_date,
            "createdAt": datetime.now(),
            "updatedAt": datetime.now(),
            "__v": 0,
            "community_rights_type": "Common land for grazing and collection of minor forest produce",
            "total_families_benefited": families,
            "forest_area_claimed": f"{area} hectare"
        }

        claims.append(claim)
        claim_id += 1

    return claims

def create_form_c_claims():
    """Create 25 Form C claims"""
    claims = []
    claim_id = 52  # Starting after Form B claims

    for i in range(25):
        # Select random state
        state = random.choice(["Madhya Pradesh", "Odisha", "Tripura"])
        state_data = tribal_data[state]

        # Select random location data
        village = random.choice(state_data["villages"])
        district = random.choice(state_data["districts"])
        coord = random.choice(state_data["coordinates"])

        # Generate random data
        area = round(random.uniform(100, 1000), 1)  # 100-1000 hectares for CFR
        families = random.randint(100, 500)
        status = random.choice(["approved", "pending", "approved", "approved"])  # Bias towards approved
        processor = random.choice(["District Collector", "Divisional Forest Officer", "Conservator of Forests"])

        application_date = generate_date(2024, 2025)
        processing_date = generate_processing_date(application_date)

        # Create claim
        claim = {
            "form_type": "Form - C",
            "claimant_name": f"Van Suraksha Samiti - {village}",
            "spouse_name": "N/A",
            "father_mother_name": "N/A",
            "village": village,
            "gram_panchayat": f"{village} Gram Panchayat",
            "tehsil_taluka": district,
            "district": district,
            "state": state,
            "scheduled_tribe": "Multiple Tribes",
            "other_traditional_forest_dweller": "Yes",
            "family_members": [],
            "land_for_habitation": "0 hectare",
            "land_for_cultivation": "0 hectare",
            "total_land_claimed": f"{area} hectare",
            "application_date": application_date,
            "claim_status": status,
            "latitude": coord["lat"],
            "longitude": coord["lng"],
            "processed_by": processor,
            "processing_date": processing_date,
            "createdAt": datetime.now(),
            "updatedAt": datetime.now(),
            "__v": 0,
            "cfr_rights_type": "Management and use of community forest resources",
            "total_families_benefited": families,
            "forest_area_managed": f"{area} hectare",
            "forest_produce_rights": "NTFP collection, grazing, and sustainable harvesting"
        }

        claims.append(claim)
        claim_id += 1

    return claims

def main():
    print("🌱 Adding 50 new FRA claims to database...")
    print("📋 25 Form B (Community Rights) + 25 Form C (Community Forest Resource Rights)")

    # Create claims
    form_b_claims = create_form_b_claims()
    form_c_claims = create_form_c_claims()

    # Insert into database
    try:
        if form_b_claims:
            result_b = db.fra_claims.insert_many(form_b_claims)
            print(f"✅ Inserted {len(result_b.inserted_ids)} Form B claims")

        if form_c_claims:
            result_c = db.fra_claims.insert_many(form_c_claims)
            print(f"✅ Inserted {len(result_c.inserted_ids)} Form C claims")

        # Update total count
        total_claims = db.fra_claims.count_documents({})
        print(f"\\n📊 Database now contains {total_claims} total FRA claims")

        # Show summary by form type and state
        pipeline = [
            {"$group": {
                "_id": {"form_type": "$form_type", "state": "$state"},
                "count": {"$sum": 1}
            }},
            {"$sort": {"_id.form_type": 1, "_id.state": 1}}
        ]

        results = list(db.fra_claims.aggregate(pipeline))

        print("\\n📈 Claims by Form Type and State:")
        for result in results:
            form_type = result["_id"]["form_type"]
            state = result["_id"]["state"]
            count = result["count"]
            print(f"  {form_type} - {state}: {count} claims")

        print("\\n🎯 Ready for SIH demo with comprehensive FRA data!")

    except Exception as e:
        print(f"❌ Error inserting claims: {e}")

if __name__ == "__main__":
    main()