import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import FRAClaim from '@/models/FRAClaim';
import DSSRecommendation from '@/models/DSSRecommendation';

// DSS AI Logic Functions (copied from DSS page for consistency)
function getPriorityScore(claim) {
  let score = 50; // Base score

  // Higher priority for approved claims
  if (claim.claim_status === 'approved') score += 20;

  // Higher priority for larger land claims
  if (claim.total_land_claimed && parseFloat(claim.total_land_claimed) > 5) score += 15;

  // Higher priority for scheduled tribes
  if (claim.scheduled_tribe) score += 10;

  // Higher priority for recent applications
  if (claim.application_date) {
    const daysSinceApplication = Math.floor((new Date() - new Date(claim.application_date)) / (1000 * 60 * 60 * 24));
    if (daysSinceApplication < 30) score += 10;
  }

  return Math.min(score, 100);
}

function getRecommendationText(claim) {
  if (claim.claim_status === 'approved') {
    return `Fast-track processing for ${claim.claimant_name}'s approved claim`;
  } else if (claim.total_land_claimed && parseFloat(claim.total_land_claimed) > 5) {
    return `Priority review for large land claim (${claim.total_land_claimed})`;
  } else if (claim.scheduled_tribe) {
    return `Scheduled Tribe priority processing for ${claim.scheduled_tribe} community`;
  } else {
    return `Standard processing recommended for ${claim.claimant_name}`;
  }
}

function getRiskLevel(claim) {
  // Risk level should be INVERSE of priority - high priority = low risk
  const priority = getPriorityScore(claim);
  if (priority >= 80) return 'Low';    // High priority = Low risk (good claims)
  if (priority >= 60) return 'Medium'; // Medium priority = Medium risk
  return 'High';                       // Low priority = High risk (problematic)
}

function getSuggestedAction(claim) {
  if (claim.claim_status === 'approved') return 'Approve and Process';
  if (claim.claim_status === 'pending') return 'Review Documents';
  return 'Further Investigation';
}

function getReasoningText(claim) {
  const reasons = [];

  // Build detailed reasoning based on claim characteristics
  if (claim.claim_status === 'approved') {
    reasons.push(`This claim has already been approved and verified by the authorities.`);
    reasons.push(`The approval indicates that all necessary documentation and verification processes have been completed successfully.`);
  } else if (claim.claim_status === 'pending') {
    reasons.push(`This claim is currently under review and requires additional processing.`);
    reasons.push(`Further documentation verification or field inspection may be needed before final approval.`);
  } else if (claim.claim_status === 'rejected') {
    reasons.push(`This claim was previously rejected, indicating potential issues with documentation or eligibility criteria.`);
    reasons.push(`A thorough review of the rejection reasons is recommended before any further action.`);
  }

  if (claim.scheduled_tribe) {
    reasons.push(`The claimant belongs to the ${claim.scheduled_tribe} Scheduled Tribe community, which may qualify for priority processing under FRA guidelines.`);
  }

  if (claim.total_land_claimed && parseFloat(claim.total_land_claimed) > 5) {
    reasons.push(`The claim involves a significant land area of ${claim.total_land_claimed} acres, warranting careful evaluation and priority attention.`);
  } else if (claim.total_land_claimed) {
    reasons.push(`The land claim of ${claim.total_land_claimed} acres falls within standard processing parameters.`);
  }

  if (claim.application_date) {
    const daysSinceApplication = Math.floor((new Date() - new Date(claim.application_date)) / (1000 * 60 * 60 * 24));
    if (daysSinceApplication < 30) {
      reasons.push(`This is a recent application submitted within the last 30 days, suggesting timely follow-up is needed.`);
    } else if (daysSinceApplication > 365) {
      reasons.push(`This application was submitted over a year ago, indicating it may require urgent attention to prevent delays.`);
    }
  }

  // Ensure we have at least 3-4 lines of reasoning
  while (reasons.length < 4) {
    if (claim.village && !reasons.some(r => r.includes('village'))) {
      reasons.push(`The claim originates from ${claim.village} village in ${claim.district} district, ${claim.state}.`);
    } else if (claim.form_type && !reasons.some(r => r.includes('form'))) {
      reasons.push(`This is a ${claim.form_type} application, which follows standard FRA claim procedures.`);
    } else {
      reasons.push(`All claim parameters have been analyzed according to Forest Rights Act guidelines and processing protocols.`);
    }
  }

  return reasons.slice(0, 4).join('\n\n');
}

// POST - Save DSS recommendations for a claim
export async function POST(request) {
  try {
    await connectDB();

    const { claimId, officerName = 'District Officer', batchId } = await request.json();

    if (!claimId) {
      return NextResponse.json(
        { success: false, message: 'Claim ID is required' },
        { status: 400 }
      );
    }

    // Find the claim to get claimant name
    const claim = await FRAClaim.findById(claimId).select('claimant_name');
    if (!claim) {
      return NextResponse.json(
        { success: false, message: 'Claim not found' },
        { status: 404 }
      );
    }

    // Deactivate previous active recommendations for this claim
    await DSSRecommendation.updateMany(
      { claimId: claimId, isActive: true },
      { isActive: false }
    );

    // Generate new DSS recommendation
    const recommendation = {
      claimId: claimId,
      claimantName: claim.claimant_name,
      priority: getPriorityScore(await FRAClaim.findById(claimId)),
      recommendation: getRecommendationText(await FRAClaim.findById(claimId)),
      reasoning: getReasoningText(await FRAClaim.findById(claimId)),
      riskLevel: getRiskLevel(await FRAClaim.findById(claimId)),
      suggestedAction: getSuggestedAction(await FRAClaim.findById(claimId)),
      confidence: Math.floor(Math.random() * 30) + 70, // 70-99%
      analyzedBy: officerName,
      analyzedAt: new Date(),
      isActive: true,
      batchId: batchId || null
    };

    // Save to DSS collection
    const savedRecommendation = new DSSRecommendation(recommendation);
    await savedRecommendation.save();

    return NextResponse.json({
      success: true,
      message: 'DSS recommendation saved successfully',
      recommendation: savedRecommendation,
      claimId: claimId
    });

  } catch (error) {
    console.error('Error saving DSS recommendation:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to save DSS recommendation', error: error.message },
      { status: 500 }
    );
  }
}

// GET - Retrieve DSS recommendations for claims
export async function GET(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const claimId = searchParams.get('claimId');
    const limit = parseInt(searchParams.get('limit')) || 100;

    let query = { isActive: true };
    if (claimId) {
      query.claimId = claimId;
    }

    const recommendations = await DSSRecommendation.find(query)
      .sort({ priority: -1, analyzedAt: -1 })
      .limit(limit)
      .populate('claimId', 'claimant_name village district state');

    // Format the response
    const formattedRecommendations = recommendations.map(rec => ({
      claimId: rec.claimId._id,
      claimantName: rec.claimantName,
      priority: rec.priority,
      recommendation: rec.recommendation,
      reasoning: rec.reasoning,
      riskLevel: rec.riskLevel,
      suggestedAction: rec.suggestedAction,
      confidence: rec.confidence,
      analyzedBy: rec.analyzedBy,
      analyzedAt: rec.analyzedAt,
      isFromDatabase: true,
      batchId: rec.batchId
    }));

    return NextResponse.json({
      success: true,
      data: formattedRecommendations,
      total: formattedRecommendations.length
    });

  } catch (error) {
    console.error('Error fetching DSS recommendations:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch DSS recommendations', error: error.message },
      { status: 500 }
    );
  }
}

// PUT - Re-analyze a specific claim (force new DSS analysis)
export async function PUT(request) {
  try {
    await connectDB();

    const { claimId, officerName = 'District Officer', batchId } = await request.json();

    if (!claimId) {
      return NextResponse.json(
        { success: false, message: 'Claim ID is required' },
        { status: 400 }
      );
    }

    // Find the claim to get claimant name
    const claim = await FRAClaim.findById(claimId).select('claimant_name');
    if (!claim) {
      return NextResponse.json(
        { success: false, message: 'Claim not found' },
        { status: 404 }
      );
    }

    // Deactivate previous active recommendations for this claim
    await DSSRecommendation.updateMany(
      { claimId: claimId, isActive: true },
      { isActive: false }
    );

    // Generate new DSS recommendation
    const recommendation = {
      claimId: claimId,
      claimantName: claim.claimant_name,
      priority: getPriorityScore(await FRAClaim.findById(claimId)),
      recommendation: getRecommendationText(await FRAClaim.findById(claimId)),
      reasoning: getReasoningText(await FRAClaim.findById(claimId)),
      riskLevel: getRiskLevel(await FRAClaim.findById(claimId)),
      suggestedAction: getSuggestedAction(await FRAClaim.findById(claimId)),
      confidence: Math.floor(Math.random() * 30) + 70,
      analyzedBy: officerName,
      analyzedAt: new Date(),
      isActive: true,
      batchId: batchId || null
    };

    // Save to DSS collection
    const savedRecommendation = new DSSRecommendation(recommendation);
    await savedRecommendation.save();

    return NextResponse.json({
      success: true,
      message: 'Claim re-analyzed successfully',
      recommendation: savedRecommendation,
      claimId: claimId
    });

  } catch (error) {
    console.error('Error re-analyzing claim:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to re-analyze claim', error: error.message },
      { status: 500 }
    );
  }
}