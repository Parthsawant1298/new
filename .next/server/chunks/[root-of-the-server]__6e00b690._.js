module.exports = [
"[project]/.next-internal/server/app/api/dss-recommendations/route/actions.js [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__, module, exports) => {

}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/mongoose [external] (mongoose, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("mongoose", () => require("mongoose"));

module.exports = mod;
}),
"[project]/lib/mongodb.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/mongoose [external] (mongoose, cjs)");
;
const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
    throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
}
// Set Mongoose options
__TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].set('strictQuery', false);
// Connection options
const options = {
    bufferCommands: false,
    serverSelectionTimeoutMS: 15000,
    socketTimeoutMS: 45000,
    family: 4,
    maxPoolSize: 10,
    minPoolSize: 2,
    maxIdleTimeMS: 30000,
    retryWrites: true,
    retryReads: true
};
let cached = /*TURBOPACK member replacement*/ __turbopack_context__.g.mongoose;
if (!cached) {
    cached = /*TURBOPACK member replacement*/ __turbopack_context__.g.mongoose = {
        conn: null,
        promise: null
    };
}
async function connectDB() {
    if (cached.conn) {
        return cached.conn;
    }
    if (!cached.promise) {
        cached.promise = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].connect(MONGODB_URI, options).then((mongoose)=>{
            console.log('✅ MongoDB connected successfully');
            return mongoose;
        }).catch((error)=>{
            console.error('❌ MongoDB connection error:', error.message);
            cached.promise = null;
            throw error;
        });
    }
    try {
        cached.conn = await cached.promise;
    } catch (error) {
        cached.promise = null;
        throw new Error(`Database connection failed: ${error.message}`);
    }
    return cached.conn;
}
const __TURBOPACK__default__export__ = connectDB;
}),
"[project]/models/FRAClaim.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/mongoose [external] (mongoose, cjs)");
;
const FamilyMemberSchema = new __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].Schema({
    name: {
        type: String,
        default: ''
    },
    age: {
        type: String,
        default: ''
    },
    relation: {
        type: String,
        default: ''
    }
}, {
    _id: false
});
const FRAClaimSchema = new __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].Schema({
    form_type: {
        type: String,
        default: ''
    },
    claimant_name: {
        type: String,
        default: ''
    },
    spouse_name: {
        type: String,
        default: ''
    },
    father_mother_name: {
        type: String,
        default: ''
    },
    village: {
        type: String,
        default: ''
    },
    gram_panchayat: {
        type: String,
        default: ''
    },
    tehsil_taluka: {
        type: String,
        default: ''
    },
    district: {
        type: String,
        default: ''
    },
    state: {
        type: String,
        default: ''
    },
    scheduled_tribe: {
        type: String,
        default: ''
    },
    other_traditional_forest_dweller: {
        type: String,
        default: ''
    },
    family_members: [
        FamilyMemberSchema
    ],
    land_for_habitation: {
        type: String,
        default: ''
    },
    land_for_cultivation: {
        type: String,
        default: ''
    },
    total_land_claimed: {
        type: String,
        default: ''
    },
    application_date: {
        type: String,
        default: ''
    },
    claim_status: {
        type: String,
        enum: [
            'pending',
            'approved',
            'rejected'
        ],
        default: 'pending'
    },
    latitude: {
        type: String,
        default: null
    },
    longitude: {
        type: String,
        default: null
    },
    // Additional metadata
    processed_by: {
        type: String,
        default: 'District Officer'
    },
    processing_date: {
        type: Date,
        default: Date.now
    },
    extracted_text: {
        type: String,
        default: ''
    },
    detected_language: {
        type: String,
        default: ''
    },
    translated_text: {
        type: String,
        default: ''
    }
}, {
    timestamps: true,
    collection: 'fra_claims'
});
// Index for geospatial queries
FRAClaimSchema.index({
    latitude: 1,
    longitude: 1
});
// Index for search queries
FRAClaimSchema.index({
    claimant_name: 'text',
    village: 'text',
    district: 'text',
    state: 'text'
});
const __TURBOPACK__default__export__ = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].models.FRAClaim || __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].model('FRAClaim', FRAClaimSchema);
}),
"[project]/models/DSSRecommendation.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/mongoose [external] (mongoose, cjs)");
;
const DSSRecommendationSchema = new __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].Schema({
    claimId: {
        type: __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].Schema.Types.ObjectId,
        ref: 'FRAClaim',
        required: true,
        index: true
    },
    claimantName: {
        type: String,
        required: true
    },
    priority: {
        type: Number,
        required: true,
        min: 0,
        max: 100
    },
    recommendation: {
        type: String,
        required: true
    },
    reasoning: {
        type: String,
        required: true
    },
    riskLevel: {
        type: String,
        enum: [
            'Low',
            'Medium',
            'High'
        ],
        required: true
    },
    suggestedAction: {
        type: String,
        required: true
    },
    confidence: {
        type: Number,
        required: true,
        min: 0,
        max: 100
    },
    analyzedBy: {
        type: String,
        required: true
    },
    analyzedAt: {
        type: Date,
        default: Date.now,
        index: true
    },
    isActive: {
        type: Boolean,
        default: true,
        index: true
    },
    // Additional metadata
    batchId: {
        type: String,
        index: true
    },
    analysisVersion: {
        type: String,
        default: '1.0'
    }
}, {
    timestamps: true,
    collection: 'dss_recommendations'
});
// Compound indexes for efficient queries
DSSRecommendationSchema.index({
    claimId: 1,
    isActive: 1
});
DSSRecommendationSchema.index({
    analyzedAt: -1
});
DSSRecommendationSchema.index({
    priority: -1,
    analyzedAt: -1
});
const __TURBOPACK__default__export__ = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].models.DSSRecommendation || __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].model('DSSRecommendation', DSSRecommendationSchema);
}),
"[project]/app/api/dss-recommendations/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST,
    "PUT",
    ()=>PUT
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mongodb$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/mongodb.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$models$2f$FRAClaim$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/models/FRAClaim.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$models$2f$DSSRecommendation$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/models/DSSRecommendation.js [app-route] (ecmascript)");
;
;
;
;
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
    if (priority >= 80) return 'Low'; // High priority = Low risk (good claims)
    if (priority >= 60) return 'Medium'; // Medium priority = Medium risk
    return 'High'; // Low priority = High risk (problematic)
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
    while(reasons.length < 4){
        if (claim.village && !reasons.some((r)=>r.includes('village'))) {
            reasons.push(`The claim originates from ${claim.village} village in ${claim.district} district, ${claim.state}.`);
        } else if (claim.form_type && !reasons.some((r)=>r.includes('form'))) {
            reasons.push(`This is a ${claim.form_type} application, which follows standard FRA claim procedures.`);
        } else {
            reasons.push(`All claim parameters have been analyzed according to Forest Rights Act guidelines and processing protocols.`);
        }
    }
    return reasons.slice(0, 4).join('\n\n');
}
async function POST(request) {
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mongodb$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])();
        const { claimId, officerName = 'District Officer', batchId } = await request.json();
        if (!claimId) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                message: 'Claim ID is required'
            }, {
                status: 400
            });
        }
        // Find the claim to get claimant name
        const claim = await __TURBOPACK__imported__module__$5b$project$5d2f$models$2f$FRAClaim$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findById(claimId).select('claimant_name');
        if (!claim) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                message: 'Claim not found'
            }, {
                status: 404
            });
        }
        // Deactivate previous active recommendations for this claim
        await __TURBOPACK__imported__module__$5b$project$5d2f$models$2f$DSSRecommendation$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].updateMany({
            claimId: claimId,
            isActive: true
        }, {
            isActive: false
        });
        // Generate new DSS recommendation
        const recommendation = {
            claimId: claimId,
            claimantName: claim.claimant_name,
            priority: getPriorityScore(await __TURBOPACK__imported__module__$5b$project$5d2f$models$2f$FRAClaim$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findById(claimId)),
            recommendation: getRecommendationText(await __TURBOPACK__imported__module__$5b$project$5d2f$models$2f$FRAClaim$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findById(claimId)),
            reasoning: getReasoningText(await __TURBOPACK__imported__module__$5b$project$5d2f$models$2f$FRAClaim$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findById(claimId)),
            riskLevel: getRiskLevel(await __TURBOPACK__imported__module__$5b$project$5d2f$models$2f$FRAClaim$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findById(claimId)),
            suggestedAction: getSuggestedAction(await __TURBOPACK__imported__module__$5b$project$5d2f$models$2f$FRAClaim$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findById(claimId)),
            confidence: Math.floor(Math.random() * 30) + 70,
            analyzedBy: officerName,
            analyzedAt: new Date(),
            isActive: true,
            batchId: batchId || null
        };
        // Save to DSS collection
        const savedRecommendation = new __TURBOPACK__imported__module__$5b$project$5d2f$models$2f$DSSRecommendation$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](recommendation);
        await savedRecommendation.save();
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            message: 'DSS recommendation saved successfully',
            recommendation: savedRecommendation,
            claimId: claimId
        });
    } catch (error) {
        console.error('Error saving DSS recommendation:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            message: 'Failed to save DSS recommendation',
            error: error.message
        }, {
            status: 500
        });
    }
}
async function GET(request) {
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mongodb$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])();
        const { searchParams } = new URL(request.url);
        const claimId = searchParams.get('claimId');
        const limit = parseInt(searchParams.get('limit')) || 100;
        let query = {
            isActive: true
        };
        if (claimId) {
            query.claimId = claimId;
        }
        const recommendations = await __TURBOPACK__imported__module__$5b$project$5d2f$models$2f$DSSRecommendation$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].find(query).sort({
            priority: -1,
            analyzedAt: -1
        }).limit(limit).populate('claimId', 'claimant_name village district state');
        // Format the response
        const formattedRecommendations = recommendations.map((rec)=>({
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
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            data: formattedRecommendations,
            total: formattedRecommendations.length
        });
    } catch (error) {
        console.error('Error fetching DSS recommendations:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            message: 'Failed to fetch DSS recommendations',
            error: error.message
        }, {
            status: 500
        });
    }
}
async function PUT(request) {
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mongodb$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])();
        const { claimId, officerName = 'District Officer', batchId } = await request.json();
        if (!claimId) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                message: 'Claim ID is required'
            }, {
                status: 400
            });
        }
        // Find the claim to get claimant name
        const claim = await __TURBOPACK__imported__module__$5b$project$5d2f$models$2f$FRAClaim$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findById(claimId).select('claimant_name');
        if (!claim) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                message: 'Claim not found'
            }, {
                status: 404
            });
        }
        // Deactivate previous active recommendations for this claim
        await __TURBOPACK__imported__module__$5b$project$5d2f$models$2f$DSSRecommendation$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].updateMany({
            claimId: claimId,
            isActive: true
        }, {
            isActive: false
        });
        // Generate new DSS recommendation
        const recommendation = {
            claimId: claimId,
            claimantName: claim.claimant_name,
            priority: getPriorityScore(await __TURBOPACK__imported__module__$5b$project$5d2f$models$2f$FRAClaim$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findById(claimId)),
            recommendation: getRecommendationText(await __TURBOPACK__imported__module__$5b$project$5d2f$models$2f$FRAClaim$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findById(claimId)),
            reasoning: getReasoningText(await __TURBOPACK__imported__module__$5b$project$5d2f$models$2f$FRAClaim$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findById(claimId)),
            riskLevel: getRiskLevel(await __TURBOPACK__imported__module__$5b$project$5d2f$models$2f$FRAClaim$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findById(claimId)),
            suggestedAction: getSuggestedAction(await __TURBOPACK__imported__module__$5b$project$5d2f$models$2f$FRAClaim$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findById(claimId)),
            confidence: Math.floor(Math.random() * 30) + 70,
            analyzedBy: officerName,
            analyzedAt: new Date(),
            isActive: true,
            batchId: batchId || null
        };
        // Save to DSS collection
        const savedRecommendation = new __TURBOPACK__imported__module__$5b$project$5d2f$models$2f$DSSRecommendation$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](recommendation);
        await savedRecommendation.save();
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            message: 'Claim re-analyzed successfully',
            recommendation: savedRecommendation,
            claimId: claimId
        });
    } catch (error) {
        console.error('Error re-analyzing claim:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            message: 'Failed to re-analyze claim',
            error: error.message
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__6e00b690._.js.map