module.exports = [
"[project]/.next-internal/server/app/api/schemes/route/actions.js [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__, module, exports) => {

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
"[project]/models/Scheme.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/mongoose [external] (mongoose, cjs)");
;
const EligibilityCriteriaSchema = new __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].Schema({
    income_criteria: {
        type: {
            type: String,
            default: null
        },
        amount: {
            type: Number,
            default: null
        },
        currency: {
            type: String,
            default: 'INR'
        }
    },
    age_criteria: {
        min_age: {
            type: Number,
            default: null
        },
        max_age: {
            type: Number,
            default: null
        },
        specific_age_groups: [
            {
                type: String
            }
        ]
    },
    category_criteria: {
        allowed_categories: [
            {
                type: String
            }
        ],
        excluded_categories: [
            {
                type: String
            }
        ],
        tribal_specific: {
            type: Boolean,
            default: false
        }
    },
    land_ownership: {
        required: {
            type: Boolean,
            default: false
        },
        max_land_size: {
            type: Number,
            default: null
        },
        min_land_size: {
            type: Number,
            default: null
        },
        unit: {
            type: String,
            default: 'hectares'
        }
    },
    geographic_criteria: {
        rural_only: {
            type: Boolean,
            default: false
        },
        urban_only: {
            type: Boolean,
            default: false
        },
        specific_states: [
            {
                type: String
            }
        ],
        specific_districts: [
            {
                type: String
            }
        ]
    },
    family_criteria: {
        max_family_size: {
            type: Number,
            default: null
        },
        min_family_size: {
            type: Number,
            default: null
        }
    },
    benefits: {
        amount: {
            type: Number,
            default: null
        },
        frequency: {
            type: String,
            default: null
        },
        duration: {
            type: String,
            default: null
        }
    },
    documents_required: [
        {
            type: String
        }
    ],
    special_provisions: {
        type: __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].Schema.Types.Mixed,
        default: {}
    }
}, {
    _id: false
});
const ApplicableClaimantSchema = new __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].Schema({
    claimant_id: {
        type: __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].Schema.Types.ObjectId,
        ref: 'FRAClaim',
        required: true
    },
    eligibility_score: {
        type: Number,
        default: 0
    },
    eligibility_reason: {
        type: String,
        default: ''
    },
    is_eligible: {
        type: Boolean,
        default: true
    },
    matched_at: {
        type: Date,
        default: Date.now
    }
}, {
    _id: false
});
const SchemeSchema = new __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        default: ''
    },
    eligibility_criteria: {
        type: EligibilityCriteriaSchema,
        required: true
    },
    applicable_claimants: [
        ApplicableClaimantSchema
    ],
    // PDF processing metadata
    pdf_filename: {
        type: String,
        default: ''
    },
    pdf_text_extracted: {
        type: String,
        default: ''
    },
    pdf_analysis_status: {
        type: String,
        enum: [
            'pending',
            'processing',
            'completed',
            'failed'
        ],
        default: 'pending'
    },
    // Statistics
    total_applicable_claimants: {
        type: Number,
        default: 0
    },
    average_eligibility_score: {
        type: Number,
        default: 0
    },
    // Metadata
    created_by: {
        type: String,
        default: 'System'
    },
    status: {
        type: String,
        enum: [
            'active',
            'inactive',
            'draft'
        ],
        default: 'active'
    },
    version: {
        type: Number,
        default: 1
    },
    created_at: {
        type: Date,
        default: Date.now
    },
    updated_at: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: false,
    collection: 'schemes'
});
// Indexes for better performance
SchemeSchema.index({
    name: 1
});
SchemeSchema.index({
    status: 1
});
SchemeSchema.index({
    'applicable_claimants.claimant_id': 1
});
SchemeSchema.index({
    created_at: -1
});
// Pre-save middleware to update timestamps and stats
SchemeSchema.pre('save', function(next) {
    this.updated_at = new Date();
    // Update statistics
    this.total_applicable_claimants = this.applicable_claimants.length;
    if (this.applicable_claimants.length > 0) {
        const totalScore = this.applicable_claimants.reduce((sum, claimant)=>sum + (claimant.eligibility_score || 0), 0);
        this.average_eligibility_score = Math.round(totalScore / this.applicable_claimants.length);
    } else {
        this.average_eligibility_score = 0;
    }
    next();
});
// Instance method to add applicable claimant
SchemeSchema.methods.addApplicableClaimant = function(claimantId, eligibilityScore, reason) {
    // Check if claimant already exists
    const existingIndex = this.applicable_claimants.findIndex((claimant)=>claimant.claimant_id.toString() === claimantId.toString());
    if (existingIndex !== -1) {
        // Update existing claimant
        this.applicable_claimants[existingIndex].eligibility_score = eligibilityScore;
        this.applicable_claimants[existingIndex].eligibility_reason = reason;
        this.applicable_claimants[existingIndex].matched_at = new Date();
    } else {
        // Add new claimant
        this.applicable_claimants.push({
            claimant_id: claimantId,
            eligibility_score: eligibilityScore,
            eligibility_reason: reason,
            is_eligible: true,
            matched_at: new Date()
        });
    }
};
// Instance method to remove applicable claimant
SchemeSchema.methods.removeApplicableClaimant = function(claimantId) {
    this.applicable_claimants = this.applicable_claimants.filter((claimant)=>claimant.claimant_id.toString() !== claimantId.toString());
};
// Static method to find schemes by claimant
SchemeSchema.statics.findByClaimant = function(claimantId) {
    return this.find({
        'applicable_claimants.claimant_id': claimantId
    });
};
const __TURBOPACK__default__export__ = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].models.Scheme || __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].model('Scheme', SchemeSchema);
}),
"[project]/app/api/schemes/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mongodb$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/mongodb.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$models$2f$Scheme$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/models/Scheme.js [app-route] (ecmascript)");
;
;
;
async function GET(request) {
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mongodb$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])();
        const { searchParams } = new URL(request.url);
        const limit = parseInt(searchParams.get('limit')) || 100;
        const offset = parseInt(searchParams.get('offset')) || 0;
        const category = searchParams.get('category');
        // Build query filter
        let query = {
            status: 'active'
        };
        if (category) {
            query['eligibility_criteria.category_criteria.tribal_specific'] = category === 'tribal';
        }
        const schemes = await __TURBOPACK__imported__module__$5b$project$5d2f$models$2f$Scheme$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].find(query).sort({
            created_at: -1
        }).limit(limit).skip(offset).populate('applicable_claimants.claimant_id', 'claimant_name village district');
        const total = await __TURBOPACK__imported__module__$5b$project$5d2f$models$2f$Scheme$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].countDocuments(query);
        // Format the response for NGO use
        const formattedSchemes = schemes.map((scheme)=>({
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
                applicable_to: scheme.eligibility_criteria?.category_criteria?.tribal_specific ? [
                    'ngo',
                    'tribal'
                ] : [
                    'general'
                ],
                eligibility_criteria: scheme.eligibility_criteria
            }));
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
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
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            message: 'Failed to fetch schemes',
            error: error.message,
            schemes: [],
            data: []
        }, {
            status: 500
        });
    }
}
async function POST(request) {
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mongodb$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])();
        const schemeData = await request.json();
        // Create new scheme document
        const newScheme = new __TURBOPACK__imported__module__$5b$project$5d2f$models$2f$Scheme$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"]({
            ...schemeData,
            created_at: new Date(),
            updated_at: new Date(),
            created_by: 'District Officer',
            status: 'active'
        });
        // Save to MongoDB
        const savedScheme = await newScheme.save();
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            message: 'Scheme created successfully',
            schemeId: savedScheme._id,
            data: savedScheme
        }, {
            status: 201
        });
    } catch (error) {
        console.error('Error creating scheme:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            message: 'Failed to create scheme',
            error: error.message
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__c59f62da._.js.map