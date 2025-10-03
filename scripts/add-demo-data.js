#!/usr/bin/env node

import mongoose from 'mongoose';
import FRAClaim from '../models/FRAClaim.js';
import DSSRecommendation from '../models/DSSRecommendation.js';
import Scheme from '../models/Scheme.js';

const MONGODB_URI = 'mongodb://localhost:27017/fra_database';

async function connectDB() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
}

async function addDemoData() {
  try {
    console.log('🔄 Adding demo data...');

    // Demo FRA Claims
    const demoClaims = [
      {
        claimant_name: 'Ravi Kumar',
        village: 'Malkapur',
        district: 'Gadchiroli',
        state: 'Maharashtra',
        total_land_claimed: '3.5',
        land_for_habitation: '1.0',
        land_for_cultivation: '2.5',
        claim_status: 'pending',
        scheduled_tribe: 'Gond',
        application_date: '2024-01-15',
        latitude: '20.1234',
        longitude: '80.2567'
      },
      {
        claimant_name: 'Sunita Devi',
        village: 'Bramhapuri',
        district: 'Chandrapur',
        state: 'Maharashtra',
        total_land_claimed: '2.8',
        land_for_habitation: '0.8',
        land_for_cultivation: '2.0',
        claim_status: 'approved',
        scheduled_tribe: 'Kolam',
        application_date: '2023-12-10',
        latitude: '20.6078',
        longitude: '79.6119'
      },
      {
        claimant_name: 'Mohan Bhagat',
        village: 'Kurkheda',
        district: 'Gadchiroli',
        state: 'Maharashtra',
        total_land_claimed: '4.2',
        land_for_habitation: '1.2',
        land_for_cultivation: '3.0',
        claim_status: 'pending',
        scheduled_tribe: 'Gond',
        application_date: '2024-02-20',
        latitude: '21.1234',
        longitude: '80.5678'
      },
      {
        claimant_name: 'Anita Madavi',
        village: 'Aheri',
        district: 'Gadchiroli',
        state: 'Maharashtra',
        total_land_claimed: '5.1',
        land_for_habitation: '1.5',
        land_for_cultivation: '3.6',
        claim_status: 'approved',
        scheduled_tribe: 'Madiya',
        application_date: '2023-11-05',
        latitude: '19.0987',
        longitude: '80.8765'
      },
      {
        claimant_name: 'Rajesh Uikey',
        village: 'Bhamragad',
        district: 'Gadchiroli',
        state: 'Maharashtra',
        total_land_claimed: '6.3',
        land_for_habitation: '2.0',
        land_for_cultivation: '4.3',
        claim_status: 'pending',
        scheduled_tribe: 'Gond',
        application_date: '2024-01-30',
        latitude: '19.8765',
        longitude: '80.1234'
      }
    ];

    // Clear existing data
    await FRAClaim.deleteMany({});
    await DSSRecommendation.deleteMany({});
    await Scheme.deleteMany({});

    // Insert demo claims
    const savedClaims = await FRAClaim.insertMany(demoClaims);
    console.log(`✅ Added ${savedClaims.length} demo FRA claims`);

    // Demo DSS Recommendations
    const demoRecommendations = savedClaims.map((claim, index) => ({
      claimId: claim._id,
      claimantName: claim.claimant_name,
      priority: 60 + (index * 10),
      recommendation: `Priority processing for ${claim.claimant_name}'s ${claim.claim_status} claim`,
      reasoning: `This claim from ${claim.village} village requires attention due to ${claim.scheduled_tribe} tribal status and ${claim.total_land_claimed} hectare land requirement.`,
      riskLevel: claim.claim_status === 'approved' ? 'Low' : 'Medium',
      suggestedAction: claim.claim_status === 'approved' ? 'Approve and Process' : 'Review Documents',
      confidence: 75 + (index * 5),
      analyzedBy: 'District Officer',
      isActive: true
    }));

    const savedRecommendations = await DSSRecommendation.insertMany(demoRecommendations);
    console.log(`✅ Added ${savedRecommendations.length} demo DSS recommendations`);

    // Demo Schemes
    const demoSchemes = [
      {
        name: 'Tribal Forest Rights Scheme',
        description: 'Government scheme for tribal community forest rights and land allocation',
        eligibility_criteria: {
          category_criteria: {
            tribal_specific: true,
            allowed_categories: ['ST']
          },
          land_ownership: {
            required: false,
            max_land_size: 10
          }
        },
        applicable_claimants: savedClaims.slice(0, 3).map(claim => ({
          claimant_id: claim._id,
          eligibility_score: 85,
          eligibility_reason: 'Meets tribal criteria',
          is_eligible: true
        })),
        status: 'active'
      },
      {
        name: 'Community Forest Management Scheme',
        description: 'Scheme for community-based forest resource management and conservation',
        eligibility_criteria: {
          category_criteria: {
            tribal_specific: true,
            allowed_categories: ['ST', 'SC']
          },
          geographic_criteria: {
            rural_only: true,
            specific_states: ['Maharashtra']
          }
        },
        applicable_claimants: savedClaims.slice(1, 4).map(claim => ({
          claimant_id: claim._id,
          eligibility_score: 78,
          eligibility_reason: 'Community forest area resident',
          is_eligible: true
        })),
        status: 'active'
      },
      {
        name: 'Livelihood Support for Forest Dwellers',
        description: 'Financial and technical support for sustainable livelihood of forest dwelling communities',
        eligibility_criteria: {
          category_criteria: {
            tribal_specific: true,
            allowed_categories: ['ST']
          },
          land_ownership: {
            required: true,
            max_land_size: 5
          }
        },
        applicable_claimants: savedClaims.slice(2, 5).map(claim => ({
          claimant_id: claim._id,
          eligibility_score: 82,
          eligibility_reason: 'Eligible for livelihood support',
          is_eligible: true
        })),
        status: 'active'
      }
    ];

    const savedSchemes = await Scheme.insertMany(demoSchemes);
    console.log(`✅ Added ${savedSchemes.length} demo schemes`);

    console.log('🎉 Demo data added successfully!');
    console.log(`
📊 Summary:
- FRA Claims: ${savedClaims.length}
- DSS Recommendations: ${savedRecommendations.length}
- Schemes: ${savedSchemes.length}

🚀 Your NGO dashboard should now display real data from MongoDB!
    `);

  } catch (error) {
    console.error('❌ Error adding demo data:', error);
  }
}

async function main() {
  await connectDB();
  await addDemoData();
  await mongoose.disconnect();
  console.log('✅ Disconnected from MongoDB');
}

main().catch(console.error);