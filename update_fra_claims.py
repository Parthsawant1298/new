from pymongo import MongoClient
from datetime import datetime
import random

# Connect to database
client = MongoClient('mongodb://localhost:27017/fra_database')
db = client.get_default_database()

# Real tribal names for uniqueness
tribal_names = {
    "Madhya Pradesh": [
        "Ram Singh Bhil", "Mohan Gond", "Suresh Baiga", "Rajesh Sahariya", "Vijay Korku",
        "Anil Bharia", "Sunil Mil", "Rakesh Kol", "Mahesh Halba", "Sohan Pardhi",
        "Ganesh Bhil", "Ramesh Gond", "Suresh Baiga", "Rajesh Sahariya", "Vijay Korku"
    ],
    "Odisha": [
        "Bipin Kondh", "Sanjay Santal", "Rakesh Saora", "Mohan Gond", "Amit Bhumij",
        "Vijay Munda", "Rajesh Oraon", "Sunil Kharia", "Anil Juang", "Mahesh Paraja",
        "Ganesh Kondh", "Ramesh Santal", "Suresh Saora", "Rajesh Gond", "Vijay Bhumij"
    ],
    "Tripura": [
        "Bikash Tripura", "Sanjay Reang", "Rakesh Jamatia", "Mohan Chakma", "Amit Halam",
        "Vijay Noatia", "Rajesh Uchai", "Sunil Mog", "Anil Darlong", "Mahesh Rupini",
        "Ganesh Tripura", "Ramesh Reang", "Suresh Jamatia", "Rajesh Chakma", "Vijay Halam"
    ],
    "Chhattisgarh": [
        "Ramesh Gond", "Suresh Baiga", "Rajesh Halba", "Vijay Oraon", "Anil Kawar",
        "Sunil Dhanwar", "Mahesh Pardhi", "Ganesh Bhattra", "Rakesh Kanwar", "Mohan Binjhwar",
        "Bipin Gond", "Amit Baiga", "Vijay Halba", "Sunil Oraon", "Rajesh Kawar"
    ],
    "Jharkhand": [
        "Ramesh Oraon", "Suresh Munda", "Rajesh Kharia", "Vijay Santal", "Anil Ho",
        "Sunil Lohra", "Mahesh Bhumij", "Ganesh Mahli", "Rakesh Birhor", "Mohan Asur",
        "Bipin Oraon", "Amit Munda", "Vijay Kharia", "Sunil Santal", "Rajesh Ho"
    ]
}

# Unique village names for each state
unique_villages = {
    "Madhya Pradesh": [
        "Amarpur", "Badnagar", "Bamori", "Bhanpura", "Garoth", "Jawad", "Manasa",
        "Neemuch", "Piploda", "Rampura", "Sailana", "Susner", "Tal", "Ujjain",
        "Agar", "Alot", "Badod", "Betul", "Bhainsdehi", "Bhikangaon", "Burhanpur"
    ],
    "Odisha": [
        "Angul", "Athagarh", "Athmallik", "Bantala", "Bhubaneswar", "Cuttack",
        "Dhenkanal", "Jajpur", "Kendrapara", "Khordha", "Nayagarh", "Puri",
        "Balasore", "Bhadrak", "Jagatsinghpur", "Kendujhar", "Mayurbhanj"
    ],
    "Tripura": [
        "Agartala", "Amarpur", "Belonia", "Dharmanagar", "Kailashahar", "Khowai",
        "Melaghar", "Ranirbazar", "Sabroom", "Santirbazar", "Sonamura", "Teliamura",
        "Udaipur", "Ambassa", "Bishalgarh", "Jirania", "Mohanpur"
    ],
    "Chhattisgarh": [
        "Raipur", "Bilaspur", "Durg", "Bhilai", "Korba", "Rajnandgaon", "Raigarh",
        "Jagdalpur", "Ambikapur", "Mahasamund", "Dhamtari", "Kanker", "Narayanpur",
        "Dantewada", "Bijapur", "Sukma", "Kondagaon", "Balod", "Bemetara", "Baloda Bazar"
    ],
    "Jharkhand": [
        "Ranchi", "Jamshedpur", "Dhanbad", "Bokaro", "Deoghar", "Hazaribagh", "Giridih",
        "Ramgarh", "Palamu", "Dumka", "Chaibasa", "Gumla", "Lohardaga", "Simdega",
        "Khunti", "West Singhbhum", "Saraikela", "East Singhbhum", "Godda", "Sahibganj"
    ]
}

# Unique coordinates for each state (slightly varied)
coordinates_mp = [
    {"lat": "22.9676", "lng": "74.5951"}, {"lat": "22.0330", "lng": "74.9014"},
    {"lat": "22.7676", "lng": "74.5951"}, {"lat": "22.8269", "lng": "76.3644"},
    {"lat": "25.6667", "lng": "76.7000"}, {"lat": "22.6667", "lng": "81.7500"},
    {"lat": "22.5525", "lng": "85.8086"}, {"lat": "23.1815", "lng": "75.7885"},
    {"lat": "24.5854", "lng": "74.6870"}, {"lat": "22.7196", "lng": "75.8577"},
    {"lat": "23.8365", "lng": "78.7378"}, {"lat": "24.1333", "lng": "77.4000"},
    {"lat": "22.0667", "lng": "78.9333"}, {"lat": "21.8333", "lng": "80.1833"},
    {"lat": "25.1667", "lng": "78.4667"}, {"lat": "24.0333", "lng": "76.3667"},
    {"lat": "23.2833", "lng": "77.8000"}, {"lat": "22.0667", "lng": "76.0667"},
    {"lat": "24.2000", "lng": "77.6167"}, {"lat": "23.1667", "lng": "79.9333"},
    {"lat": "22.6000", "lng": "77.7167"}
]

coordinates_odisha = [
    {"lat": "19.9137", "lng": "83.1649"}, {"lat": "21.9347", "lng": "86.7350"},
    {"lat": "21.8058", "lng": "85.8428"}, {"lat": "19.2333", "lng": "82.5500"},
    {"lat": "19.1667", "lng": "83.4167"}, {"lat": "20.4625", "lng": "85.8830"},
    {"lat": "20.2719", "lng": "85.8333"}, {"lat": "20.4667", "lng": "85.8833"},
    {"lat": "19.8167", "lng": "85.8333"}, {"lat": "20.2333", "lng": "86.1667"},
    {"lat": "21.4667", "lng": "86.4333"}, {"lat": "21.0667", "lng": "86.5167"},
    {"lat": "20.7167", "lng": "86.6167"}, {"lat": "19.8833", "lng": "86.0833"},
    {"lat": "20.2833", "lng": "85.8167"}, {"lat": "19.9833", "lng": "85.6167"},
    {"lat": "21.3833", "lng": "85.9333"}, {"lat": "20.7833", "lng": "85.6167"},
    {"lat": "19.6833", "lng": "84.8167"}, {"lat": "21.2833", "lng": "86.7167"},
    {"lat": "20.4833", "lng": "85.8833"}
]

coordinates_tripura = [
    {"lat": "24.0627", "lng": "91.6039"}, {"lat": "24.3333", "lng": "91.4667"},
    {"lat": "24.1667", "lng": "92.0667"}, {"lat": "24.2667", "lng": "92.1333"},
    {"lat": "24.3333", "lng": "92.0000"}, {"lat": "23.8364", "lng": "91.2868"},
    {"lat": "24.1000", "lng": "91.4000"}, {"lat": "24.1833", "lng": "91.7333"},
    {"lat": "24.0833", "lng": "91.2833"}, {"lat": "24.0167", "lng": "91.9833"},
    {"lat": "24.2833", "lng": "91.7167"}, {"lat": "24.1167", "lng": "91.6333"},
    {"lat": "24.0667", "lng": "91.2833"}, {"lat": "23.9500", "lng": "91.5167"},
    {"lat": "24.2167", "lng": "91.8500"}, {"lat": "24.0333", "lng": "91.9833"},
    {"lat": "24.1833", "lng": "91.2833"}, {"lat": "23.8833", "lng": "91.2833"},
    {"lat": "24.1333", "lng": "91.9833"}, {"lat": "24.0667", "lng": "91.7167"},
    {"lat": "24.0167", "lng": "91.4000"}
]

coordinates_chhattisgarh = [
    {"lat": "21.2514", "lng": "81.6296"}, {"lat": "22.0797", "lng": "82.1409"},
    {"lat": "21.1904", "lng": "81.2849"}, {"lat": "21.1938", "lng": "81.3509"},
    {"lat": "22.3595", "lng": "82.7500"}, {"lat": "21.0971", "lng": "81.0302"},
    {"lat": "21.8974", "lng": "83.3940"}, {"lat": "19.0822", "lng": "82.0109"},
    {"lat": "23.1355", "lng": "83.1950"}, {"lat": "21.1090", "lng": "82.0950"},
    {"lat": "20.7128", "lng": "81.5510"}, {"lat": "20.2719", "lng": "81.4911"},
    {"lat": "19.6333", "lng": "81.2833"}, {"lat": "18.9000", "lng": "81.8167"},
    {"lat": "18.7833", "lng": "80.6833"}, {"lat": "18.3833", "lng": "81.4167"},
    {"lat": "20.1333", "lng": "81.2833"}, {"lat": "20.7167", "lng": "81.2833"},
    {"lat": "21.7167", "lng": "81.2833"}, {"lat": "21.5333", "lng": "81.2833"}
]

coordinates_jharkhand = [
    {"lat": "23.3441", "lng": "85.3096"}, {"lat": "22.8046", "lng": "86.2029"},
    {"lat": "23.7957", "lng": "86.4304"}, {"lat": "23.6693", "lng": "86.1511"},
    {"lat": "24.4763", "lng": "86.6917"}, {"lat": "24.0000", "lng": "85.3500"},
    {"lat": "24.1833", "lng": "86.3000"}, {"lat": "23.6333", "lng": "85.5167"},
    {"lat": "24.0667", "lng": "84.0667"}, {"lat": "24.2667", "lng": "87.2500"},
    {"lat": "22.3667", "lng": "85.3333"}, {"lat": "23.0333", "lng": "84.5500"},
    {"lat": "23.4333", "lng": "84.6833"}, {"lat": "22.6167", "lng": "84.5167"},
    {"lat": "23.0833", "lng": "85.2833"}, {"lat": "22.4833", "lng": "85.7333"},
    {"lat": "22.7833", "lng": "86.1833"}, {"lat": "22.5667", "lng": "86.7167"},
    {"lat": "24.8333", "lng": "87.2833"}, {"lat": "24.9833", "lng": "87.6167"}
]

def get_unique_name(state, used_names):
    """Get a unique name for the state"""
    available_names = [name for name in tribal_names[state] if name not in used_names]
    if not available_names:
        # If all names used, create variations
        base_name = random.choice(tribal_names[state])
        suffix = random.randint(1, 100)
        return f"{base_name} {suffix}"
    name = random.choice(available_names)
    used_names.add(name)
    return name

def get_unique_village(state, used_villages):
    """Get a unique village for the state"""
    available_villages = [village for village in unique_villages[state] if village not in used_villages]
    if not available_villages:
        # If all villages used, create variations
        base_village = random.choice(unique_villages[state])
        suffix = random.randint(1, 50)
        return f"{base_village}-{suffix}"
    village = random.choice(available_villages)
    used_villages.add(village)
    return village

def get_unique_coordinates(state, used_coords):
    """Get unique coordinates for the state"""
    if state == "Madhya Pradesh":
        coords_list = coordinates_mp
    elif state == "Odisha":
        coords_list = coordinates_odisha
    elif state == "Tripura":
        coords_list = coordinates_tripura
    elif state == "Chhattisgarh":
        coords_list = coordinates_chhattisgarh
    elif state == "Jharkhand":
        coords_list = coordinates_jharkhand
    else:
        # Default fallback
        coords_list = coordinates_mp

    # Try to find unused coordinates
    for coord in coords_list:
        coord_str = f"{coord['lat']},{coord['lng']}"
        if coord_str not in used_coords:
            used_coords.add(coord_str)
            return coord

    # If all used, add slight variation to a random coordinate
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

def update_claim_uniqueness(claim, used_names, used_villages, used_coords):
    """Update a claim to ensure uniqueness"""
    state = claim.get("state")

    # Update processed_by to District Officer
    claim["processed_by"] = "District Officer"

    # For Form A (individual claims), update claimant names and villages
    if claim.get("form_type") == "Form - A":
        if "claimant_name" in claim:
            claim["claimant_name"] = get_unique_name(state, used_names)

        if "village" in claim:
            claim["village"] = get_unique_village(state, used_villages)
            claim["gram_panchayat"] = f"{claim['village']} Gram Panchayat"

        # Update coordinates
        new_coords = get_unique_coordinates(state, used_coords)
        claim["latitude"] = new_coords["lat"]
        claim["longitude"] = new_coords["lng"]

    # For Form B and C (community claims), update village and coordinates
    elif claim.get("form_type") in ["Form - B", "Form - C"]:
        if "village" in claim:
            claim["village"] = get_unique_village(state, used_villages)
            claim["gram_panchayat"] = f"{claim['village']} Gram Panchayat"
            # Update claimant name to match village
            claim["claimant_name"] = f"Gram Sabha - {claim['village']}" if claim.get("form_type") == "Form - B" else f"Van Suraksha Samiti - {claim['village']}"

        # Update coordinates
        new_coords = get_unique_coordinates(state, used_coords)
        claim["latitude"] = new_coords["lat"]
        claim["longitude"] = new_coords["lng"]

    # Update timestamp
    claim["updatedAt"] = datetime.now()

    return claim

def main():
    print("🔄 Updating all 76 FRA claims for uniqueness...")
    print("👤 Setting processed_by to 'District Officer' for all claims")
    print("🎯 Ensuring unique names, villages, and coordinates")

    try:
        # Get all claims
        all_claims = list(db.fra_claims.find({}))

        if not all_claims:
            print("❌ No claims found in database")
            return

        print(f"📊 Found {len(all_claims)} claims to update")

        # Track used values for uniqueness
        used_names = set()
        used_villages = set()
        used_coords = set()

        # First pass: collect existing values to avoid conflicts
        for claim in all_claims:
            if "claimant_name" in claim:
                used_names.add(claim["claimant_name"])
            if "village" in claim:
                used_villages.add(claim["village"])
            if "latitude" in claim and "longitude" in claim:
                coord_str = f"{claim['latitude']},{claim['longitude']}"
                used_coords.add(coord_str)

        # Update each claim
        updated_count = 0
        for claim in all_claims:
            updated_claim = update_claim_uniqueness(claim, used_names, used_villages, used_coords)

            # Update in database
            db.fra_claims.update_one(
                {"_id": claim["_id"]},
                {"$set": updated_claim}
            )
            updated_count += 1

        print(f"✅ Successfully updated {updated_count} claims")

        # Verification
        print("\\n🔍 Verification:")

        # Check processed_by
        district_officer_count = db.fra_claims.count_documents({"processed_by": "District Officer"})
        print(f"  👤 Claims processed by District Officer: {district_officer_count}")

        # Check uniqueness
        total_claims = db.fra_claims.count_documents({})
        unique_names = len(db.fra_claims.distinct("claimant_name"))
        unique_villages_db = len(db.fra_claims.distinct("village"))
        unique_coords_db = len(db.fra_claims.distinct("latitude"))

        print(f"  📊 Total claims: {total_claims}")
        print(f"  🎯 Unique claimant names: {unique_names}")
        print(f"  🏘️  Unique villages: {unique_villages_db}")
        print(f"  📍 Unique coordinates: {unique_coords_db}")

        # Show sample updated claims
        print("\\n📋 Sample updated claims:")
        sample_claims = list(db.fra_claims.find({}).limit(3))
        for i, claim in enumerate(sample_claims, 1):
            print(f"  {i}. {claim.get('form_type')} - {claim.get('claimant_name')} ({claim.get('village')}, {claim.get('state')})")
            print(f"     Processed by: {claim.get('processed_by')}")
            print(f"     Coordinates: {claim.get('latitude')}, {claim.get('longitude')}")

        print("\\n🎉 All claims updated successfully! Ready for SIH demo.")

    except Exception as e:
        print(f"❌ Error updating claims: {e}")

if __name__ == "__main__":
    main()