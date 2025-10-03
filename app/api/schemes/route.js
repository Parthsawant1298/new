import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Scheme from '@/models/Scheme';

export async function GET(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit')) || 100;
    const offset = parseInt(searchParams.get('offset')) || 0;
    const category = searchParams.get('category');

    // Build query filter
    let query = { status: 'active' };
    if (category) {
      query['eligibility_criteria.category_criteria.tribal_specific'] = category === 'tribal';
    }

    const schemes = await Scheme.find(query)
      .sort({ created_at: -1 })
      .limit(limit)
      .skip(offset)
      .populate('applicable_claimants.claimant_id', 'claimant_name village district');

    const total = await Scheme.countDocuments(query);

    // Format the response for NGO use
    const formattedSchemes = schemes.map(scheme => ({
      _id: scheme._id,
      name: scheme.name,
      scheme_name: scheme.name,
      description: scheme.description || 'Government scheme for tribal community development',
      category: scheme.eligibility_criteria?.category_criteria?.tribal_specific ? 'tribal' : 'general',
      applicable_claimants: scheme.applicable_claimants || [],
      total_applicable_claimants: scheme.total_applicable_claimants,
      average_eligibility_score: scheme.average_eligibility_score,
      status: scheme.status,
      created_at: scheme.created_at,
      // Add NGO-specific fields
      applicable_to: scheme.eligibility_criteria?.category_criteria?.tribal_specific ? ['ngo', 'tribal'] : ['general'],
      eligibility_criteria: scheme.eligibility_criteria
    }));

    return NextResponse.json({
      success: true,
      schemes: formattedSchemes,
      data: formattedSchemes,
      pagination: {
        total,
        limit,
        offset,
        hasMore: offset + limit < total
      }
    });

  } catch (error) {
    console.error('Error fetching schemes:', error);

    return NextResponse.json(
      {
        success: false,
        message: 'Failed to fetch schemes',
        error: error.message,
        schemes: [],
        data: []
      },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    await connectDB();

    const schemeData = await request.json();

    // Create new scheme document
    const newScheme = new Scheme({
      ...schemeData,
      created_at: new Date(),
      updated_at: new Date(),
      created_by: 'District Officer',
      status: 'active'
    });

    // Save to MongoDB
    const savedScheme = await newScheme.save();

    return NextResponse.json(
      {
        success: true,
        message: 'Scheme created successfully',
        schemeId: savedScheme._id,
        data: savedScheme
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('Error creating scheme:', error);

    return NextResponse.json(
      {
        success: false,
        message: 'Failed to create scheme',
        error: error.message
      },
      { status: 500 }
    );
  }
}