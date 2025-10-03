from pymongo import MongoClient
import json
from datetime import datetime, timedelta
import random

# Connect to database
client = MongoClient('mongodb://localhost:27017/fra_database')
db = client.get_default_database()

# Get existing data to ensure uniqueness
existing_names = set(db.fra_claims.distinct("claimant_name"))
existing_villages = set(db.fra_claims.distinct("village"))
existing_coords = set()
for claim in db.fra_claims.find({}, {"latitude": 1, "longitude": 1}):
    if "latitude" in claim and "longitude" in claim:
        existing_coords.add(f"{claim['latitude']},{claim['longitude']}")

# Additional tribal names for rejected claims
additional_tribal_names = {
    "Madhya Pradesh": [
        "Shyam Bhil", "Dinesh Gond", "Prakash Baiga", "Suraj Sahariya", "Arun Korku",
        "Vishal Bharia", "Ravi Mil", "Amit Kol", "Sanjay Halba", "Deepak Pardhi"
    ],
    "Odisha": [
        "Suresh Kondh", "Raj Santal", "Vijay Saora", "Prakash Gond", "Ravi Bhumij",
        "Arun Munda", "Sunil Oraon", "Deepak Kharia", "Amit Juang", "Vishal Paraja"
    ],
    "Tripura": [
        "Rajesh Tripura", "Vijay Reang", "Prakash Jamatia", "Suresh Chakma", "Ravi Halam",
        "Arun Noatia", "Sunil Uchai", "Deepak Mog", "Amit Darlong", "Vishal Rupini"
    ]
}

# Additional villages for rejected claims
additional_villages = {
    "Madhya Pradesh": [
        "Shajapur", "Shajapur", "Rajgarh", "Rajgarh", "Vidisha", "Vidisha", "Bhopal",
        "Indore", "Dewas", "Ujjain", "Ratlam", "Mandsaur", "Neemuch", "Jhabua"
    ],
    "Odisha": [
        "Sambalpur", "Sundargarh", "Kendujhar", "Mayurbhanj", "Bargarh", "Jharsuguda",
        "Debagarh", "Sonepur", "Boudh", "Kandhamal", "Gajapati", "Rayagada"
    ],
    "Tripura": [
        "North Tripura", "South Tripura", "West Tripura", "Sepahijala", "Khowai",
        "Gomati", "Unakoti", "Dhalai", "Sipahijala", "Jampaijala", "Kakraban"
    ]
}

# Additional coordinates for rejected claims
additional_coords_mp = [
    {"lat": "23.4264", "lng": "76.2683"}, {"lat": "24.0063", "lng": "76.2784"},
    {"lat": "23.3342", "lng": "77.4094"}, {"lat": "22.7196", "lng": "75.8577"},
    {"lat": "22.9676", "lng": "76.0534"}, {"lat": "23.1765", "lng": "75.7885"},
    {"lat": "22.9676", "lng": "74.5951"}, {"lat": "24.5854", "lng": "74.6870"}
]

additional_coords_odisha = [
    {"lat": "20.4667", "lng": "85.8833"}, {"lat": "22.1167", "lng": "84.0333"},
    {"lat": "21.4667", "lng": "85.6333"}, {"lat": "21.9389", "lng": "86.7400"},
    {"lat": "21.8058", "lng": "85.8428"}, {"lat": "19.9137", "lng": "83.1649"},
    {"lat": "19.2333", "lng": "82.5500"}, {"lat": "19.1667", "lng": "83.4167"}
]

additional_coords_tripura = [
    {"lat": "24.3333", "lng": "92.0000"}, {"lat": "23.8364", "lng": "91.2868"},
    {"lat": "24.1000", "lng": "91.4000"}, {"lat": "24.1833", "lng": "91.7333"},
    {"lat": "24.0627", "lng": "91.6039"}, {"lat": "24.3333", "lng": "91.4667"},
    {"lat": "24.1667", "lng": "92.0667"}, {"lat": "24.2667", "lng": "92.1333"}
]

def get_unique_name(state, used_names):
    """Get a unique name for rejected claims"""
    available_names = [name for name in additional_tribal_names[state] if name not in used_names]
    if not available_names:
        # Create variation if needed
        base_name = random.choice(additional_tribal_names[state])
        suffix = random.randint(1, 100)
        return f"{base_name} {suffix}"
    name = random.choice(available_names)
    used_names.add(name)
    return name

def get_unique_village(state, used_villages):
    """Get a unique village for rejected claims"""
    available_villages = [village for village in additional_villages[state] if village not in used_villages]
    if not available_villages:
        # Create variation if needed
        base_village = random.choice(additional_villages[state])
        suffix = random.randint(1, 50)
        return f"{base_village}-{suffix}"
    village = random.choice(available_villages)
    used_villages.add(village)
    return village

def get_unique_coordinates(state, used_coords):
    """Get unique coordinates for rejected claims"""
    if state == "Madhya Pradesh":
        coords_list = additional_coords_mp
    elif state == "Odisha":
        coords_list = additional_coords_odisha
    elif state == "Tripura":
        coords_list = additional_coords_tripura
    else:
        coords_list = additional_coords_mp

    # Try to find unused coordinates
    for coord in coords_list:
        coord_str = f"{coord['lat']},{coord['lng']}"
        if coord_str not in used_coords:
            used_coords.add(coord_str)
            return coord

    # If all used, add slight variation
    base_coord = random.choice(coords_list)
    lat_variation = random.uniform(-0.01, 0.01)
    lng_variation = random.uniform(-0.01, 0.01)
    new_coord = {
        "lat": str(float(base_coord["lat"]) + lat_variation),
        "lng": str(float(base_coord["lng"]) + lng_variation)
    }
    coord_str = f"{new_coord['lat']},{new_coord['lng']}"
    used_coords.add(coord_str)
    return new_coord

def create_rejected_form_a_claims():
    """Create 4 rejected Form A claims"""
    claims = []

    for i in range(4):
        # Select random state (focus on MP, Odisha, Tripura)
        state = random.choice(["Madhya Pradesh", "Odisha", "Tripura"])
        state_data = additional_tribal_names[state]

        # Select random location data
        village = get_unique_village(state, existing_villages)
        district = random.choice(additional_villages[state])  # Use village as district approximation

        # Generate random data
        area = round(random.uniform(0.5, 2.0), 2)  # Smaller areas for individual claims
        family_members = random.randint(3, 8)

        application_date = f"{random.randint(15, 30)}th {random.choice(['January', 'February', 'March', 'April'])} 2024"
        processing_date = datetime.now().strftime("%Y-%m-%d %H:%M:%S.%f")

        # Create claim
        claim = {
            "form_type": "Form - A",
            "claimant_name": get_unique_name(state, existing_names),
            "spouse_name": "N/A",
            "father_mother_name": random.choice(["Ram Prasad", "Shyam Lal", "Mohan Singh", "Ravi Kumar"]),
            "village": village,
            "gram_panchayat": f"{village} Gram Panchayat",
            "tehsil_taluka": district,
            "district": district,
            "state": state,
            "scheduled_tribe": random.choice(["Bhil", "Gond", "Kondh", "Santal", "Tripura"]),
            "other_traditional_forest_dweller": "Yes",
            "family_members": [f"Member {j+1}" for j in range(family_members)],
            "land_for_habitation": f"{round(area * 0.3, 2)} hectare",
            "land_for_cultivation": f"{round(area * 0.7, 2)} hectare",
            "total_land_claimed": f"{area} hectare",
            "application_date": application_date,
            "claim_status": "rejected",
            "latitude": get_unique_coordinates(state, existing_coords)["lat"],
            "longitude": get_unique_coordinates(state, existing_coords)["lng"],
            "processed_by": "District Officer",
            "processing_date": processing_date,
            "createdAt": datetime.now(),
            "updatedAt": datetime.now(),
            "__v": 0
        }

        claims.append(claim)

    return claims

def create_rejected_form_b_claims():
    """Create 4 rejected Form B claims"""
    claims = []

    for i in range(4):
        # Select random state
        state = random.choice(["Madhya Pradesh", "Odisha", "Tripura"])

        # Select random location data
        village = get_unique_village(state, existing_villages)
        district = random.choice(additional_villages[state])

        # Generate random data
        area = round(random.uniform(30, 80), 1)  # Community areas
        families = random.randint(30, 80)

        application_date = f"{random.randint(10, 25)}th {random.choice(['May', 'June', 'July'])} 2024"
        processing_date = datetime.now().strftime("%Y-%m-%d %H:%M:%S.%f")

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
            "claim_status": "rejected",
            "latitude": get_unique_coordinates(state, existing_coords)["lat"],
            "longitude": get_unique_coordinates(state, existing_coords)["lng"],
            "processed_by": "District Officer",
            "processing_date": processing_date,
            "createdAt": datetime.now(),
            "updatedAt": datetime.now(),
            "__v": 0,
            "community_rights_type": "Common land for grazing and collection of minor forest produce",
            "total_families_benefited": families,
            "forest_area_claimed": f"{area} hectare"
        }

        claims.append(claim)

    return claims

def create_rejected_form_c_claims():
    """Create 4 rejected Form C claims"""
    claims = []

    for i in range(4):
        # Select random state
        state = random.choice(["Madhya Pradesh", "Odisha", "Tripura"])

        # Select random location data
        village = get_unique_village(state, existing_villages)
        district = random.choice(additional_villages[state])

        # Generate random data
        area = round(random.uniform(80, 200), 1)  # Forest management areas
        families = random.randint(80, 150)

        application_date = f"{random.randint(5, 20)}th {random.choice(['August', 'September', 'October'])} 2024"
        processing_date = datetime.now().strftime("%Y-%m-%d %H:%M:%S.%f")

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
            "claim_status": "rejected",
            "latitude": get_unique_coordinates(state, existing_coords)["lat"],
            "longitude": get_unique_coordinates(state, existing_coords)["lng"],
            "processed_by": "District Officer",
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

    return claims

def main():
    print("❌ Adding 12 rejected FRA claims to database...")
    print("📋 4 Form A + 4 Form B + 4 Form C rejected claims")

    # Create rejected claims
    rejected_form_a = create_rejected_form_a_claims()
    rejected_form_b = create_rejected_form_b_claims()
    rejected_form_c = create_rejected_form_c_claims()

    # Insert into database
    try:
        if rejected_form_a:
            result_a = db.fra_claims.insert_many(rejected_form_a)
            print(f"✅ Inserted {len(result_a.inserted_ids)} rejected Form A claims")

        if rejected_form_b:
            result_b = db.fra_claims.insert_many(rejected_form_b)
            print(f"✅ Inserted {len(result_b.inserted_ids)} rejected Form B claims")

        if rejected_form_c:
            result_c = db.fra_claims.insert_many(rejected_form_c)
            print(f"✅ Inserted {len(result_c.inserted_ids)} rejected Form C claims")

        # Update total count
        total_claims = db.fra_claims.count_documents({})
        print(f"\\n📊 Database now contains {total_claims} total FRA claims")

        # Show status breakdown
        pipeline = [
            {"$group": {
                "_id": {"form_type": "$form_type", "status": "$claim_status"},
                "count": {"$sum": 1}
            }},
            {"$sort": {"_id.form_type": 1, "_id.status": 1}}
        ]

        results = list(db.fra_claims.aggregate(pipeline))

        print("\\n📈 Claims by Form Type and Status:")
        for result in results:
            form_type = result["_id"]["form_type"]
            status = result["_id"]["status"]
            count = result["count"]
            print(f"  {form_type} - {status}: {count} claims")

        print("\\n🎯 Ready for SIH demo with realistic approval/rejection ratios!")

    except Exception as e:
        print(f"❌ Error inserting rejected claims: {e}")

if __name__ == "__main__":
    main()