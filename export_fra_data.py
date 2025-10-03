from pymongo import MongoClient
import csv
import json

# Connect to database
client = MongoClient('mongodb://localhost:27017/fra_database')
db = client.get_default_database()

# Get all FRA claims
claims = list(db.fra_claims.find({}, {'_id': 0}))

print(f"✅ Retrieved {len(claims)} FRA claims from database")

# Summary by state and status
states = {}
for claim in claims:
    state = claim.get('state', 'Unknown')
    status = claim.get('claim_status', 'Unknown')

    if state not in states:
        states[state] = {'total': 0, 'approved': 0, 'pending': 0, 'rejected': 0}

    states[state]['total'] += 1
    if status in ['approved', 'pending', 'rejected']:
        states[state][status] += 1

print("\n📊 Summary by State:")
for state, stats in states.items():
    print(f"  {state}: {stats['total']} claims ({stats['approved']} approved, {stats['pending']} pending, {stats['rejected']} rejected)")

# Export to CSV
print("\n📄 Exporting to CSV...")
with open('fra_claims_export.csv', 'w', newline='', encoding='utf-8') as csvfile:
    if claims:
        # Get all unique keys
        all_keys = set()
        for claim in claims:
            all_keys.update(claim.keys())

        fieldnames = sorted(list(all_keys))
        writer = csv.DictWriter(csvfile, fieldnames=fieldnames)

        # Write header
        writer.writeheader()

        # Write data
        for claim in claims:
            row = {}
            for key, value in claim.items():
                if isinstance(value, (list, dict)):
                    row[key] = json.dumps(value, default=str, ensure_ascii=False)
                else:
                    row[key] = str(value) if value is not None else ''
            writer.writerow(row)

print("✅ Exported to fra_claims_export.csv")

# Show sample data
print("\n📋 Sample Data (First 3 claims):")
for i, claim in enumerate(claims[:3]):
    print(f"\n--- Claim {i+1} ---")
    print(f"Name: {claim.get('claimant_name', 'N/A')}")
    print(f"State: {claim.get('state', 'N/A')}")
    print(f"District: {claim.get('district', 'N/A')}")
    print(f"Tribe: {claim.get('scheduled_tribe', 'N/A')}")
    print(f"Land Claimed: {claim.get('total_land_claimed', 'N/A')}")
    print(f"Status: {claim.get('claim_status', 'N/A')}")
    print(f"Family Members: {len(claim.get('family_members', []))}")