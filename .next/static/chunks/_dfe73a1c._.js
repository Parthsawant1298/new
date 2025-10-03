(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/Footer.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Footer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/styled-jsx/style.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/phone.js [app-client] (ecmascript) <export default as Phone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mail.js [app-client] (ecmascript) <export default as Mail>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.js [app-client] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.js [app-client] (ecmascript) <export default as Star>");
"use client";
;
;
;
;
// Custom Button component
function Button(param) {
    let { children, size, variant, className, style, ...props } = param;
    const baseStyles = {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '0.375rem',
        fontWeight: '500',
        transition: 'all 0.2s ease-in-out',
        cursor: 'pointer',
        textDecoration: 'none',
        border: 'none',
        outline: 'none',
        fontFamily: 'inherit',
        whiteSpace: 'nowrap'
    };
    const sizeStyles = {
        lg: {
            padding: '0.75rem 2rem',
            fontSize: '1.125rem',
            minHeight: '3rem'
        },
        md: {
            padding: '0.5rem 1.5rem',
            fontSize: '1rem',
            minHeight: '2.5rem'
        },
        sm: {
            padding: '0.375rem 1rem',
            fontSize: '0.875rem',
            minHeight: '2rem'
        }
    };
    const variantStyles = {
        default: {
            backgroundColor: '#22c55e',
            color: '#FFFFFF',
            border: '2px solid transparent'
        },
        secondary: {
            backgroundColor: '#F5F5F5',
            color: '#000000',
            border: '2px solid transparent'
        },
        outline: {
            backgroundColor: 'transparent',
            color: '#22c55e',
            border: '2px solid #22c55e'
        }
    };
    const currentSize = sizeStyles[size] || sizeStyles.md;
    const currentVariant = variantStyles[variant] || variantStyles.default;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        style: {
            ...baseStyles,
            ...currentSize,
            ...currentVariant,
            ...style
        },
        onMouseEnter: (e)=>{
            if (variant === 'secondary') {
                e.target.style.backgroundColor = '#E5E5E5';
            } else if (variant === 'outline') {
                e.target.style.backgroundColor = '#22c55e';
                e.target.style.color = '#FFFFFF';
            } else {
                e.target.style.backgroundColor = '#16a34a';
            }
        },
        onMouseLeave: (e)=>{
            if (variant === 'secondary') {
                e.target.style.backgroundColor = '#F5F5F5';
            } else if (variant === 'outline') {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = '#22c55e';
            } else {
                e.target.style.backgroundColor = '#22c55e';
            }
        },
        className: className,
        ...props,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/Footer.jsx",
        lineNumber: 62,
        columnNumber: 5
    }, this);
}
_c = Button;
// Custom Input component
function Input(param) {
    let { className, style, ...props } = param;
    const baseStyles = {
        width: '100%',
        padding: '0.5rem 0.75rem',
        fontSize: '1rem',
        borderRadius: '0.375rem',
        border: '2px solid #E5E5E5',
        backgroundColor: '#FFFFFF',
        color: '#000000',
        outline: 'none',
        transition: 'all 0.2s ease-in-out',
        fontFamily: 'inherit'
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
        style: {
            ...baseStyles,
            ...style
        },
        onFocus: (e)=>{
            e.target.style.borderColor = '#22c55e';
            e.target.style.boxShadow = '0 0 0 3px rgba(34, 197, 94, 0.1)';
        },
        onBlur: (e)=>{
            e.target.style.borderColor = '#E5E5E5';
            e.target.style.boxShadow = 'none';
        },
        className: className,
        ...props
    }, void 0, false, {
        fileName: "[project]/components/Footer.jsx",
        lineNumber: 113,
        columnNumber: 5
    }, this);
}
_c1 = Input;
function Footer() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        style: {
            backgroundColor: 'black',
            color: '#E5E5E5'
        },
        className: "jsx-2438ecaf79732c84",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    maxWidth: '1200px',
                    margin: '0 auto',
                    padding: '3rem 1rem'
                },
                className: "jsx-2438ecaf79732c84",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                            gap: '2rem',
                            marginBottom: '2rem'
                        },
                        className: "jsx-2438ecaf79732c84",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-2438ecaf79732c84",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.75rem',
                                            marginBottom: '1rem'
                                        },
                                        className: "jsx-2438ecaf79732c84",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-2438ecaf79732c84" + " " + "h-10 w-10 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-lg",
                                                children: "TC"
                                            }, void 0, false, {
                                                fileName: "[project]/components/Footer.jsx",
                                                lineNumber: 165,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-2438ecaf79732c84",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        style: {
                                                            fontSize: '1.125rem',
                                                            fontWeight: 'bold',
                                                            color: '#FFFFFF',
                                                            margin: '0 0 0.25rem 0'
                                                        },
                                                        className: "jsx-2438ecaf79732c84",
                                                        children: "Tribal Connect"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/Footer.jsx",
                                                        lineNumber: 169,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        style: {
                                                            fontSize: '0.875rem',
                                                            color: '#B3B3B3',
                                                            margin: 0
                                                        },
                                                        className: "jsx-2438ecaf79732c84",
                                                        children: "FRA Digitization Platform"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/Footer.jsx",
                                                        lineNumber: 179,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/Footer.jsx",
                                                lineNumber: 168,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/Footer.jsx",
                                        lineNumber: 157,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        style: {
                                            color: '#B3B3B3',
                                            marginBottom: '1rem',
                                            lineHeight: '1.5',
                                            fontSize: '0.875rem'
                                        },
                                        className: "jsx-2438ecaf79732c84",
                                        children: "AI-powered platform for Forest Rights Act digitization, mapping tribal lands, and connecting communities with government schemes."
                                    }, void 0, false, {
                                        fileName: "[project]/components/Footer.jsx",
                                        lineNumber: 190,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'flex',
                                            gap: '0.25rem'
                                        },
                                        className: "jsx-2438ecaf79732c84",
                                        children: [
                                            1,
                                            2,
                                            3,
                                            4,
                                            5
                                        ].map((star)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                style: {
                                                    height: '1rem',
                                                    width: '1rem',
                                                    fill: '#22c55e',
                                                    color: '#22c55e'
                                                }
                                            }, star, false, {
                                                fileName: "[project]/components/Footer.jsx",
                                                lineNumber: 202,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/components/Footer.jsx",
                                        lineNumber: 200,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/Footer.jsx",
                                lineNumber: 156,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-2438ecaf79732c84",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                        style: {
                                            fontSize: '1.125rem',
                                            fontWeight: '600',
                                            marginBottom: '1rem',
                                            color: '#FFFFFF'
                                        },
                                        className: "jsx-2438ecaf79732c84",
                                        children: "Quick Links"
                                    }, void 0, false, {
                                        fileName: "[project]/components/Footer.jsx",
                                        lineNumber: 217,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '0.5rem'
                                        },
                                        className: "jsx-2438ecaf79732c84",
                                        children: [
                                            {
                                                href: '/',
                                                label: 'Home'
                                            },
                                            {
                                                href: '/about',
                                                label: 'About FRA'
                                            },
                                            {
                                                href: '/contact',
                                                label: 'FRA Atlas'
                                            },
                                            {
                                                href: '/contact',
                                                label: 'DSS'
                                            },
                                            {
                                                href: '/faq',
                                                label: 'FAQ'
                                            }
                                        ].map((link)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: link.href,
                                                style: {
                                                    color: '#B3B3B3',
                                                    textDecoration: 'none',
                                                    fontSize: '0.875rem',
                                                    transition: 'color 0.2s ease-in-out'
                                                },
                                                onMouseEnter: (e)=>e.target.style.color = '#22c55e',
                                                onMouseLeave: (e)=>e.target.style.color = '#B3B3B3',
                                                children: link.label
                                            }, "".concat(link.href, "-").concat(link.label), false, {
                                                fileName: "[project]/components/Footer.jsx",
                                                lineNumber: 235,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/components/Footer.jsx",
                                        lineNumber: 227,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/Footer.jsx",
                                lineNumber: 216,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-2438ecaf79732c84",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                        style: {
                                            fontSize: '1.125rem',
                                            fontWeight: '600',
                                            marginBottom: '1rem',
                                            color: '#FFFFFF'
                                        },
                                        className: "jsx-2438ecaf79732c84",
                                        children: "Our Services"
                                    }, void 0, false, {
                                        fileName: "[project]/components/Footer.jsx",
                                        lineNumber: 255,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '0.5rem'
                                        },
                                        className: "jsx-2438ecaf79732c84",
                                        children: [
                                            'AI Document Digitization',
                                            'Multi-language OCR',
                                            'FRA Atlas Mapping',
                                            'Asset Detection',
                                            'Scheme Matching',
                                            'Real-time Monitoring',
                                            'Stakeholder Dashboards',
                                            'Data Analytics'
                                        ].map((service)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                style: {
                                                    color: '#B3B3B3',
                                                    fontSize: '0.875rem',
                                                    margin: 0
                                                },
                                                className: "jsx-2438ecaf79732c84",
                                                children: service
                                            }, service, false, {
                                                fileName: "[project]/components/Footer.jsx",
                                                lineNumber: 276,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/components/Footer.jsx",
                                        lineNumber: 265,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/Footer.jsx",
                                lineNumber: 254,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-2438ecaf79732c84",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                        style: {
                                            fontSize: '1.125rem',
                                            fontWeight: '600',
                                            marginBottom: '1rem',
                                            color: '#FFFFFF'
                                        },
                                        className: "jsx-2438ecaf79732c84",
                                        children: "Contact Info"
                                    }, void 0, false, {
                                        fileName: "[project]/components/Footer.jsx",
                                        lineNumber: 292,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '0.75rem'
                                        },
                                        className: "jsx-2438ecaf79732c84",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: 'flex',
                                                    alignItems: 'flex-start',
                                                    gap: '0.75rem'
                                                },
                                                className: "jsx-2438ecaf79732c84",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__["Phone"], {
                                                        style: {
                                                            height: '1.25rem',
                                                            width: '1.25rem',
                                                            color: '#22c55e',
                                                            marginTop: '0.125rem',
                                                            flexShrink: 0
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/Footer.jsx",
                                                        lineNumber: 304,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-2438ecaf79732c84",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            style: {
                                                                color: '#B3B3B3',
                                                                fontSize: '0.875rem',
                                                                margin: 0
                                                            },
                                                            className: "jsx-2438ecaf79732c84",
                                                            children: "1800-FRA-HELP"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/Footer.jsx",
                                                            lineNumber: 314,
                                                            columnNumber: 19
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/Footer.jsx",
                                                        lineNumber: 313,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/Footer.jsx",
                                                lineNumber: 303,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: 'flex',
                                                    alignItems: 'flex-start',
                                                    gap: '0.75rem'
                                                },
                                                className: "jsx-2438ecaf79732c84",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"], {
                                                        style: {
                                                            height: '1.25rem',
                                                            width: '1.25rem',
                                                            color: '#22c55e',
                                                            marginTop: '0.125rem',
                                                            flexShrink: 0
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/Footer.jsx",
                                                        lineNumber: 320,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-2438ecaf79732c84",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            style: {
                                                                color: '#B3B3B3',
                                                                fontSize: '0.875rem',
                                                                margin: 0
                                                            },
                                                            className: "jsx-2438ecaf79732c84",
                                                            children: "support@tribalconnect.gov.in"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/Footer.jsx",
                                                            lineNumber: 330,
                                                            columnNumber: 19
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/Footer.jsx",
                                                        lineNumber: 329,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/Footer.jsx",
                                                lineNumber: 319,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: 'flex',
                                                    alignItems: 'flex-start',
                                                    gap: '0.75rem'
                                                },
                                                className: "jsx-2438ecaf79732c84",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                                        style: {
                                                            height: '1.25rem',
                                                            width: '1.25rem',
                                                            color: '#22c55e',
                                                            marginTop: '0.125rem',
                                                            flexShrink: 0
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/Footer.jsx",
                                                        lineNumber: 336,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-2438ecaf79732c84",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            style: {
                                                                color: '#B3B3B3',
                                                                fontSize: '0.875rem',
                                                                margin: 0
                                                            },
                                                            className: "jsx-2438ecaf79732c84",
                                                            children: "New Delhi, India"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/Footer.jsx",
                                                            lineNumber: 346,
                                                            columnNumber: 19
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/Footer.jsx",
                                                        lineNumber: 345,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/Footer.jsx",
                                                lineNumber: 335,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/Footer.jsx",
                                        lineNumber: 302,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/Footer.jsx",
                                lineNumber: 291,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Footer.jsx",
                        lineNumber: 147,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            borderTop: '1px solid rgba(229, 229, 229, 0.2)',
                            marginTop: '2rem',
                            paddingTop: '2rem'
                        },
                        className: "jsx-2438ecaf79732c84",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                alignItems: 'flex-start',
                                gap: '1rem'
                            },
                            className: "jsx-2438ecaf79732c84" + " " + "newsletter-container",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        flex: 1
                                    },
                                    className: "jsx-2438ecaf79732c84",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                            style: {
                                                fontSize: '1.125rem',
                                                fontWeight: '600',
                                                marginBottom: '0.5rem',
                                                color: '#FFFFFF'
                                            },
                                            className: "jsx-2438ecaf79732c84",
                                            children: "Get FRA Updates"
                                        }, void 0, false, {
                                            fileName: "[project]/components/Footer.jsx",
                                            lineNumber: 374,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            style: {
                                                color: '#B3B3B3',
                                                fontSize: '0.875rem',
                                                margin: 0
                                            },
                                            className: "jsx-2438ecaf79732c84",
                                            children: "Stay updated with FRA implementation progress and new features."
                                        }, void 0, false, {
                                            fileName: "[project]/components/Footer.jsx",
                                            lineNumber: 384,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/Footer.jsx",
                                    lineNumber: 373,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        display: 'flex',
                                        gap: '0.5rem',
                                        width: '100%',
                                        maxWidth: '400px'
                                    },
                                    className: "jsx-2438ecaf79732c84",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                            placeholder: "Enter your email for FRA updates",
                                            style: {
                                                flex: 1,
                                                minWidth: '200px'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/components/Footer.jsx",
                                            lineNumber: 396,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/contact",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Button, {
                                                children: "                Subscribe"
                                            }, void 0, false, {
                                                fileName: "[project]/components/Footer.jsx",
                                                lineNumber: 404,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/Footer.jsx",
                                            lineNumber: 403,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/Footer.jsx",
                                    lineNumber: 388,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/Footer.jsx",
                            lineNumber: 363,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/Footer.jsx",
                        lineNumber: 356,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            borderTop: '1px solid rgba(229, 229, 229, 0.2)',
                            marginTop: '2rem',
                            paddingTop: '2rem',
                            textAlign: 'center'
                        },
                        className: "jsx-2438ecaf79732c84",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            style: {
                                color: '#B3B3B3',
                                fontSize: '0.875rem',
                                margin: 0
                            },
                            className: "jsx-2438ecaf79732c84",
                            children: "© 2025 Tribal Connect. Government of India Initiative. | Ministry of Tribal Affairs"
                        }, void 0, false, {
                            fileName: "[project]/components/Footer.jsx",
                            lineNumber: 419,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/Footer.jsx",
                        lineNumber: 411,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Footer.jsx",
                lineNumber: 140,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                id: "2438ecaf79732c84",
                children: "@media (min-width:768px){.newsletter-container.jsx-2438ecaf79732c84{flex-direction:row!important;align-items:center!important}}@media (max-width:640px){.newsletter-container.jsx-2438ecaf79732c84>div.jsx-2438ecaf79732c84:last-child{flex-direction:column;width:100%!important;max-width:none!important}.newsletter-container.jsx-2438ecaf79732c84>div.jsx-2438ecaf79732c84:last-child input.jsx-2438ecaf79732c84{min-width:100%!important}}"
            }, void 0, false, void 0, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Footer.jsx",
        lineNumber: 134,
        columnNumber: 5
    }, this);
}
_c2 = Footer;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "Button");
__turbopack_context__.k.register(_c1, "Input");
__turbopack_context__.k.register(_c2, "Footer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/access-portal/fra-atlas/page.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FRAAtlasDashboard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$funnel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Filter$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/funnel.js [app-client] (ecmascript) <export default as Filter>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/users.js [app-client] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-text.js [app-client] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check-big.js [app-client] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clock.js [app-client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-x.js [app-client] (ecmascript) <export default as XCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chart-column.js [app-client] (ecmascript) <export default as BarChart3>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layers.js [app-client] (ecmascript) <export default as Layers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/database.js [app-client] (ecmascript) <export default as Database>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trending-up.js [app-client] (ecmascript) <export default as TrendingUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$pie$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PieChart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chart-pie.js [app-client] (ecmascript) <export default as PieChart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$no$2d$axes$2d$column$2d$increasing$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chart-no-axes-column-increasing.js [app-client] (ecmascript) <export default as BarChart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$line$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LineChart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chart-line.js [app-client] (ecmascript) <export default as LineChart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/activity.js [app-client] (ecmascript) <export default as Activity>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/phone.js [app-client] (ecmascript) <export default as Phone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/menu.js [app-client] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/log-out.js [app-client] (ecmascript) <export default as LogOut>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$BarChart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/chart/BarChart.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Bar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/Bar.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/XAxis.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/YAxis.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/CartesianGrid.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/component/Tooltip.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/component/ResponsiveContainer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$PieChart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/chart/PieChart.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$polar$2f$Pie$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/polar/Pie.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Cell$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/component/Cell.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$LineChart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/chart/LineChart.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Line$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/Line.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Area$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/Area.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$AreaChart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/chart/AreaChart.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Footer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Footer.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
function FRAAtlasDashboard() {
    _s();
    const [fraData, setFraData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [filteredData, setFilteredData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [mapLoading, setMapLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isMenuOpen, setIsMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Filter states
    const [filters, setFilters] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        state: "",
        district: "",
        village: "",
        claimStatus: "",
        scheduledTribe: "",
        formType: "",
        dateFrom: "",
        dateTo: ""
    });
    // Fetch real data from database
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FRAAtlasDashboard.useEffect": ()=>{
            fetchFRAData();
        }
    }["FRAAtlasDashboard.useEffect"], []);
    const fetchFRAData = async ()=>{
        try {
            setLoading(true);
            console.log('Fetching FRA data...');
            const response = await fetch('/api/save-claim');
            const result = await response.json();
            console.log('API response:', result);
            console.log('API response success:', result.success);
            console.log('API response data length:', result.data ? result.data.length : 'no data');
            if (result.success && result.data && result.data.length > 0) {
                var _result_data_, _result_data_1, _result_data_2, _result_data_3;
                console.log('Data loaded successfully, length:', result.data.length);
                console.log('Sample data item:', result.data[0]);
                console.log('Data structure check:');
                console.log('- claim_status:', (_result_data_ = result.data[0]) === null || _result_data_ === void 0 ? void 0 : _result_data_.claim_status);
                console.log('- district:', (_result_data_1 = result.data[0]) === null || _result_data_1 === void 0 ? void 0 : _result_data_1.district);
                console.log('- state:', (_result_data_2 = result.data[0]) === null || _result_data_2 === void 0 ? void 0 : _result_data_2.state);
                console.log('- application_date:', (_result_data_3 = result.data[0]) === null || _result_data_3 === void 0 ? void 0 : _result_data_3.application_date);
                setFraData(result.data);
                setFilteredData(result.data);
            } else {
                console.error('No data received from API or empty dataset');
                console.log('Setting empty arrays for fraData and filteredData');
                setFraData([]);
                setFilteredData([]);
            }
        } catch (error) {
            console.error('Error fetching FRA data:', error);
            setFraData([]);
            setFilteredData([]);
        } finally{
            setLoading(false);
        }
    };
    const getUniqueValues = (field)=>{
        return [
            ...new Set(fraData.map((item)=>item[field]).filter(Boolean))
        ];
    };
    const applyFilters = ()=>{
        let filtered = fraData;
        Object.keys(filters).forEach((key)=>{
            if (filters[key]) {
                if (key === 'dateFrom' || key === 'dateTo') {
                    // Handle date filtering with improved parsing
                    filtered = filtered.filter((item)=>{
                        const itemDate = parseApplicationDate(item.application_date) || new Date(item.createdAt);
                        const filterDate = new Date(filters[key]);
                        if (!itemDate || isNaN(itemDate.getTime()) || isNaN(filterDate.getTime())) {
                            return true; // Include items with invalid dates to avoid losing data
                        }
                        return key === 'dateFrom' ? itemDate >= filterDate : itemDate <= filterDate;
                    });
                } else {
                    // Map filter keys to data field names
                    const fieldMapping = {
                        'claimStatus': 'claim_status',
                        'scheduledTribe': 'scheduled_tribe',
                        'formType': 'form_type'
                    };
                    const dataField = fieldMapping[key] || key;
                    filtered = filtered.filter((item)=>{
                        var _item_dataField;
                        return (_item_dataField = item[dataField]) === null || _item_dataField === void 0 ? void 0 : _item_dataField.toLowerCase().includes(filters[key].toLowerCase());
                    });
                }
            }
        });
        setFilteredData(filtered);
    };
    const resetFilters = ()=>{
        setFilters({
            state: "",
            district: "",
            village: "",
            claimStatus: "",
            scheduledTribe: "",
            formType: "",
            dateFrom: "",
            dateTo: ""
        });
        setFilteredData(fraData);
    };
    const handleFilterChange = (key, value)=>{
        setFilters((prev)=>({
                ...prev,
                [key]: value
            }));
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FRAAtlasDashboard.useEffect": ()=>{
            applyFilters();
        }
    }["FRAAtlasDashboard.useEffect"], [
        filters,
        fraData
    ]);
    const getStatusColor = (status)=>{
        switch(status === null || status === void 0 ? void 0 : status.toLowerCase()){
            case 'approved':
                return 'text-green-600 bg-green-100';
            case 'pending':
                return 'text-yellow-600 bg-yellow-100';
            case 'rejected':
                return 'text-red-600 bg-red-100';
            default:
                return 'text-gray-600 bg-gray-100';
        }
    };
    const getStatusIcon = (status)=>{
        switch(status === null || status === void 0 ? void 0 : status.toLowerCase()){
            case 'approved':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                    className: "w-4 h-4"
                }, void 0, false, {
                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                    lineNumber: 188,
                    columnNumber: 31
                }, this);
            case 'pending':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                    className: "w-4 h-4"
                }, void 0, false, {
                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                    lineNumber: 189,
                    columnNumber: 30
                }, this);
            case 'rejected':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
                    className: "w-4 h-4"
                }, void 0, false, {
                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                    lineNumber: 190,
                    columnNumber: 31
                }, this);
            default:
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                    className: "w-4 h-4"
                }, void 0, false, {
                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                    lineNumber: 191,
                    columnNumber: 23
                }, this);
        }
    };
    // Chart data processing functions
    const getStatusDistribution = ()=>{
        console.log('=== Status Distribution Debug ===');
        console.log('filteredData length:', filteredData.length);
        if (filteredData.length === 0) {
            console.log('No data available for status distribution');
            return [];
        }
        console.log('Sample items for status check:', filteredData.slice(0, 3).map((item)=>({
                id: item._id,
                claim_status: item.claim_status,
                claimStatus: item.claimStatus // Check if it's a different field name
            })));
        const statusCounts = filteredData.reduce((acc, claim)=>{
            const status = claim.claim_status || 'pending';
            acc[status] = (acc[status] || 0) + 1;
            return acc;
        }, {});
        console.log('Status counts:', statusCounts);
        const result = Object.entries(statusCounts).map((param)=>{
            let [status, count] = param;
            return {
                name: status.charAt(0).toUpperCase() + status.slice(1),
                value: count,
                percentage: (count / filteredData.length * 100).toFixed(1)
            };
        });
        console.log('Final status distribution:', result);
        return result;
    };
    const getStateDistribution = ()=>{
        console.log('=== State Distribution Debug ===');
        console.log('filteredData length:', filteredData.length);
        if (filteredData.length === 0) {
            console.log('No data available for state distribution');
            return [];
        }
        console.log('Sample items for state check:', filteredData.slice(0, 3).map((item)=>({
                id: item._id,
                state: item.state
            })));
        const stateCounts = filteredData.reduce((acc, claim)=>{
            const state = claim.state || 'Unknown';
            acc[state] = (acc[state] || 0) + 1;
            return acc;
        }, {});
        console.log('State counts:', stateCounts);
        const result = Object.entries(stateCounts).sort((param, param1)=>{
            let [, a] = param, [, b] = param1;
            return b - a;
        }).slice(0, 10).map((param)=>{
            let [state, count] = param;
            return {
                state: state.length > 15 ? state.substring(0, 15) + '...' : state,
                fullState: state,
                count
            };
        });
        console.log('Final state distribution:', result);
        return result;
    };
    const getDistrictDistribution = ()=>{
        console.log('=== District Distribution Debug ===');
        console.log('filteredData length:', filteredData.length);
        if (filteredData.length === 0) {
            console.log('No data available for district distribution');
            return [];
        }
        console.log('Sample items for district check:', filteredData.slice(0, 3).map((item)=>({
                id: item._id,
                district: item.district
            })));
        const districtCounts = filteredData.reduce((acc, claim)=>{
            const district = claim.district || 'Unknown';
            acc[district] = (acc[district] || 0) + 1;
            return acc;
        }, {});
        console.log('District counts:', districtCounts);
        const result = Object.entries(districtCounts).sort((param, param1)=>{
            let [, a] = param, [, b] = param1;
            return b - a;
        }).slice(0, 15).map((param)=>{
            let [district, count] = param;
            return {
                district: district.length > 20 ? district.substring(0, 20) + '...' : district,
                fullDistrict: district,
                count
            };
        });
        console.log('Final district distribution:', result);
        return result;
    };
    // Helper function to parse various date formats
    const parseApplicationDate = (dateStr)=>{
        if (!dateStr) return null;
        // Handle formats like "30th January 2025", "13th March 2025", etc.
        const ordinalRegex = /(\d{1,2})(st|nd|rd|th)\s+(\w+)\s+(\d{4})/i;
        const match = dateStr.match(ordinalRegex);
        if (match) {
            const day = parseInt(match[1]);
            const monthName = match[3];
            const year = parseInt(match[4]);
            const monthMap = {
                'january': 0,
                'february': 1,
                'march': 2,
                'april': 3,
                'may': 4,
                'june': 5,
                'july': 6,
                'august': 7,
                'september': 8,
                'october': 9,
                'november': 10,
                'december': 11
            };
            const monthIndex = monthMap[monthName.toLowerCase()];
            if (monthIndex !== undefined) {
                return new Date(year, monthIndex, day);
            }
        }
        // Fallback to standard date parsing
        const fallbackDate = new Date(dateStr);
        return !isNaN(fallbackDate.getTime()) ? fallbackDate : null;
    };
    const getMonthlyTrends = ()=>{
        console.log('=== Monthly Trends Debug ===');
        console.log('filteredData length:', filteredData.length);
        if (filteredData.length === 0) {
            console.log('No data available for monthly trends');
            return [];
        }
        console.log('Sample items for date check:', filteredData.slice(0, 5).map((item)=>({
                id: item._id,
                application_date: item.application_date,
                createdAt: item.createdAt,
                parsed_date: parseApplicationDate(item.application_date)
            })));
        const monthlyData = filteredData.reduce((acc, claim)=>{
            // Prioritize application_date over createdAt/processing_date
            let date = parseApplicationDate(claim.application_date);
            // Fallback to createdAt if application_date parsing fails
            if (!date && claim.createdAt) {
                date = new Date(claim.createdAt);
            }
            if (!date || isNaN(date.getTime())) {
                console.log('No valid date found for claim:', claim._id, 'application_date:', claim.application_date);
                return acc;
            }
            const monthYear = "".concat(date.getFullYear(), "-").concat(String(date.getMonth() + 1).padStart(2, '0'));
            acc[monthYear] = (acc[monthYear] || 0) + 1;
            return acc;
        }, {});
        console.log('Monthly data after parsing:', monthlyData);
        const result = Object.entries(monthlyData).sort((param, param1)=>{
            let [a] = param, [b] = param1;
            return a.localeCompare(b);
        }).slice(-12) // Last 12 months
        .map((param)=>{
            let [month, count] = param;
            return {
                month: new Date(month + '-01').toLocaleDateString('en-US', {
                    month: 'short',
                    year: 'numeric'
                }),
                claims: count
            };
        });
        console.log('Final monthly trends:', result);
        return result;
    };
    const getLandAreaDistribution = ()=>{
        console.log('=== Land Area Distribution Debug ===');
        console.log('filteredData length:', filteredData.length);
        if (filteredData.length === 0) {
            console.log('No data available for land area distribution');
            return [];
        }
        console.log('Sample items for land area check:', filteredData.slice(0, 3).map((item)=>({
                id: item._id,
                total_land_claimed: item.total_land_claimed
            })));
        const landRanges = [
            {
                range: '0-1 ha',
                min: 0,
                max: 1
            },
            {
                range: '1-2 ha',
                min: 1,
                max: 2
            },
            {
                range: '2-5 ha',
                min: 2,
                max: 5
            },
            {
                range: '5-10 ha',
                min: 5,
                max: 10
            },
            {
                range: '10+ ha',
                min: 10,
                max: Infinity
            }
        ];
        const distribution = landRanges.map((range)=>{
            const count = filteredData.filter((claim)=>{
                const landAreaStr = claim.total_land_claimed;
                if (!landAreaStr) return range.min === 0; // Count as 0 if no data
                const landArea = parseFloat(landAreaStr.toString().replace(/[^0-9.]/g, '')) || 0;
                return landArea >= range.min && landArea < range.max;
            }).length;
            return {
                range: range.range,
                count
            };
        });
        console.log('Land area distribution:', distribution);
        return distribution;
    };
    const getFormTypeDistribution = ()=>{
        console.log('=== Form Type Distribution Debug ===');
        console.log('filteredData length:', filteredData.length);
        if (filteredData.length === 0) {
            console.log('No data available for form type distribution');
            return [];
        }
        console.log('Sample items for form type check:', filteredData.slice(0, 3).map((item)=>({
                id: item._id,
                form_type: item.form_type
            })));
        const formCounts = filteredData.reduce((acc, claim)=>{
            const formType = claim.form_type || 'Unknown';
            acc[formType] = (acc[formType] || 0) + 1;
            return acc;
        }, {});
        console.log('Form type counts:', formCounts);
        const result = Object.entries(formCounts).map((param)=>{
            let [form, count] = param;
            return {
                name: form,
                value: count
            };
        });
        console.log('Final form type distribution:', result);
        return result;
    };
    const getTribeDistribution = ()=>{
        console.log('=== Tribe Distribution Debug ===');
        console.log('filteredData length:', filteredData.length);
        if (filteredData.length === 0) {
            console.log('No data available for tribe distribution');
            return [];
        }
        console.log('Sample items for tribe check:', filteredData.slice(0, 3).map((item)=>({
                id: item._id,
                scheduled_tribe: item.scheduled_tribe
            })));
        const tribeCounts = filteredData.reduce((acc, claim)=>{
            const tribe = claim.scheduled_tribe || 'Unknown';
            acc[tribe] = (acc[tribe] || 0) + 1;
            return acc;
        }, {});
        console.log('Tribe counts:', tribeCounts);
        const result = Object.entries(tribeCounts).sort((param, param1)=>{
            let [, a] = param, [, b] = param1;
            return b - a;
        }).slice(0, 10).map((param)=>{
            let [tribe, count] = param;
            return {
                tribe: tribe.length > 20 ? tribe.substring(0, 20) + '...' : tribe,
                fullTribe: tribe,
                count
            };
        });
        console.log('Final tribe distribution:', result);
        return result;
    };
    // Chart colors
    const STATUS_COLORS = [
        '#10B981',
        '#F59E0B',
        '#EF4444'
    ]; // Green, Yellow, Red
    const CHART_COLORS = [
        '#3B82F6',
        '#8B5CF6',
        '#06B6D4',
        '#10B981',
        '#F59E0B',
        '#EF4444',
        '#EC4899',
        '#84CC16'
    ];
    const generateMapHTML = ()=>{
        const mapData = filteredData.filter((claim)=>claim.latitude && claim.longitude).map((claim)=>{
            var _claim_family_members;
            return {
                id: claim._id,
                lat: parseFloat(claim.latitude),
                lng: parseFloat(claim.longitude),
                name: claim.claimant_name,
                village: claim.village,
                district: claim.district,
                state: claim.state,
                status: claim.claim_status,
                land: claim.total_land_claimed,
                tribe: claim.scheduled_tribe,
                formType: claim.form_type,
                habitation: claim.land_for_habitation,
                cultivation: claim.land_for_cultivation,
                familyMembers: ((_claim_family_members = claim.family_members) === null || _claim_family_members === void 0 ? void 0 : _claim_family_members.length) || 0,
                applicationDate: claim.application_date,
                processedBy: claim.processed_by,
                processingDate: claim.processing_date
            };
        });
        return "\n      <!DOCTYPE html>\n      <html>\n      <head>\n        <meta charset=\"utf-8\" />\n        <title>FRA Claims Atlas - Interactive Map</title>\n        <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n        <link rel=\"stylesheet\" href=\"https://unpkg.com/leaflet@1.9.4/dist/leaflet.css\" />\n        <link rel=\"stylesheet\" href=\"https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.css\" />\n        <link rel=\"stylesheet\" href=\"https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.Default.css\" />\n        <script src=\"https://unpkg.com/leaflet@1.9.4/dist/leaflet.js\"></script>\n        <script src=\"https://unpkg.com/leaflet.markercluster@1.5.3/dist/leaflet.markercluster.js\"></script>\n        <script src=\"https://d3js.org/d3.v7.min.js\"></script>\n        <style>\n          .custom-popup {\n            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;\n            max-width: 300px;\n          }\n          .popup-header {\n            font-size: 16px;\n            font-weight: bold;\n            color: #2d3748;\n            margin-bottom: 8px;\n            border-bottom: 2px solid #e2e8f0;\n            padding-bottom: 4px;\n          }\n          .popup-content {\n            font-size: 13px;\n            line-height: 1.4;\n          }\n          .status-approved { color: #38a169; font-weight: bold; }\n          .status-pending { color: #d69e2e; font-weight: bold; }\n          .status-rejected { color: #e53e3e; font-weight: bold; }\n          .land-area {\n            background: #f7fafc;\n            padding: 6px;\n            border-radius: 4px;\n            margin: 4px 0;\n            border-left: 3px solid #4a5568;\n          }\n          .custom-cluster-icon {\n            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;\n            text-align: center;\n            line-height: 1;\n          }\n          .leaflet-interactive {\n            cursor: pointer !important;\n          }\n          @keyframes spin {\n            0% { transform: rotate(0deg); }\n            100% { transform: rotate(360deg); }\n          }\n          .land-segmentation-overlay {\n            pointer-events: auto !important;\n            cursor: pointer !important;\n          }\n          .land-segmentation-overlay img {\n            transition: all 0.3s ease;\n          }\n          .land-segmentation-overlay:hover img {\n            opacity: 0.8 !important;\n          }\n        </style>\n      </head>\n      <body style=\"margin: 0; padding: 0;\">\n        <div id=\"map\" style=\"height: 100vh; width: 100%;\"></div>\n\n        <!-- Water Detection Loading Indicator -->\n        <div id=\"waterDetectionLoading\" style=\"position: absolute; top: 20px; right: 20px; background: rgba(255,255,255,0.9); padding: 10px 15px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); display: none; z-index: 1000; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; font-size: 14px;\">\n          <div style=\"display: flex; align-items: center; gap: 8px;\">\n            <div style=\"width: 16px; height: 16px; border: 2px solid #007bff; border-top: 2px solid transparent; border-radius: 50%; animation: spin 1s linear infinite;\"></div>\n            <span>Detecting water bodies...</span>\n          </div>\n        </div>\n\n        <!-- Land Detection Loading Indicator -->\n        <div id=\"landDetectionLoading\" style=\"position: absolute; top: 20px; right: 220px; background: rgba(255,255,255,0.9); padding: 10px 15px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); display: none; z-index: 1000; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; font-size: 14px;\">\n          <div style=\"display: flex; align-items: center; gap: 8px;\">\n            <div style=\"width: 16px; height: 16px; border: 2px solid #28a745; border-top: 2px solid transparent; border-radius: 50%; animation: spin 1s linear infinite;\"></div>\n            <span>Detecting land segments...</span>\n          </div>\n        </div>\n\n        <!-- Water Detection Status (hidden element for status updates) -->\n        <div id=\"waterDetectionStatus\" style=\"display: none;\"></div>\n\n        <!-- Land Detection Status (hidden element for status updates) -->\n        <div id=\"landDetectionStatus\" style=\"display: none;\"></div>\n\n        <!-- Test Button for Water Detection -->\n        <button id=\"testWaterDetection\" style=\"position: absolute; top: 80px; right: 20px; background: #28a745; color: white; border: none; padding: 8px 12px; border-radius: 6px; cursor: pointer; font-size: 12px; z-index: 1000; box-shadow: 0 2px 8px rgba(0,0,0,0.2);\">\n          🔍 Detect Water (YOLO)\n        </button>\n\n        <!-- Test Button for Land Detection -->\n        <button id=\"testLandDetection\" style=\"position: absolute; top: 110px; right: 20px; background: #ffc107; color: black; border: none; padding: 8px 12px; border-radius: 6px; cursor: pointer; font-size: 12px; z-index: 1000; box-shadow: 0 2px 8px rgba(0,0,0,0.2);\">\n          🌾 Detect Land (YOLO)\n        </button>\n\n        <!-- Choropleth Controls Panel -->\n        <div id=\"choroplethControls\" style=\"position: absolute; top: 140px; right: 20px; background: white; border: 2px solid #4a5568; border-radius: 8px; padding: 15px; z-index: 1000; box-shadow: 0 4px 12px rgba(0,0,0,0.3); display: none; min-width: 280px;\">\n          <div style=\"margin-bottom: 12px; text-align: center; font-weight: bold; color: #2d3748; font-size: 14px;\">🗺️ Choropleth Controls</div>\n          \n          <!-- State Selector -->\n          <div style=\"margin-bottom: 10px;\">\n            <label style=\"display: block; font-size: 12px; font-weight: bold; color: #4a5568; margin-bottom: 4px;\">State:</label>\n            <select id=\"choroplethState\" style=\"width: 100%; padding: 6px 8px; border: 1px solid #cbd5e0; border-radius: 4px; font-size: 12px; background: white;\">\n              <option value=\"Show_All\" selected>Show All States</option>\n              <option value=\"Madhya_Pradhesh\">Madhya Pradesh</option>\n              <option value=\"Odisha\">Odisha</option>\n              <option value=\"Tripura\">Tripura</option>\n              <option value=\"Telangana\">Telangana</option>\n            </select>\n          </div>\n          \n          <!-- Data Type Selector -->\n          <div style=\"margin-bottom: 10px;\">\n            <label style=\"display: block; font-size: 12px; font-weight: bold; color: #4a5568; margin-bottom: 4px;\">Data Type:</label>\n            <select id=\"choroplethDataType\" style=\"width: 100%; padding: 6px 8px; border: 1px solid #cbd5e0; border-radius: 4px; font-size: 12px; background: white;\">\n              <option value=\"forest_cover_percent\" selected>🌲 Forest Cover</option>\n              <option value=\"agricultural_land\">🌾 Agricultural Land</option>\n              <option value=\"water_bodies\">💧 Water Bodies</option>\n              <option value=\"homesteads\">🏠 Homesteads</option>\n            </select>\n          </div>\n\n          <!-- Map Style Selector - Hidden in choropleth mode -->\n          <div id=\"mapStyleContainer\" style=\"margin-bottom: 10px; display: none;\">\n            <label style=\"display: block; font-size: 12px; font-weight: bold; color: #4a5568; margin-bottom: 4px;\">Map Style:</label>\n            <select id=\"choroplethMapStyle\" style=\"width: 100%; padding: 6px 8px; border: 1px solid #cbd5e0; border-radius: 4px; font-size: 12px; background: white;\">\n              <option value=\"standard\" selected>🗺️ Standard</option>\n              <option value=\"satellite\">🛰️ Satellite</option>\n              <option value=\"light\">🧭 Light</option>\n              <option value=\"terrain\">🏞️ Terrain</option>\n              <option value=\"monochrome\">📰 Monochrome</option>\n            </select>\n          </div>\n\n          <!-- Density Legend -->\n          <div id=\"densityLegend\" style=\"margin-bottom: 10px;\">\n            <label style=\"display: block; font-size: 12px; font-weight: bold; color: #4a5568; margin-bottom: 4px;\" id=\"densityLegendTitle\">Data Density:</label>\n            <div id=\"densityGradient\" style=\"background: linear-gradient(to right, #f0f0f0 0%, #228B22 100%); height: 20px; border-radius: 4px; border: 1px solid #cbd5e0; position: relative;\">\n              <div style=\"position: absolute; left: 2px; top: 2px; font-size: 10px; color: white; text-shadow: 1px 1px 1px rgba(0,0,0,0.7);\">Low</div>\n              <div style=\"position: absolute; right: 2px; top: 2px; font-size: 10px; color: white; text-shadow: 1px 1px 1px rgba(0,0,0,0.7);\">High</div>\n            </div>\n            <div style=\"font-size: 10px; color: #666; margin-top: 4px; text-align: center;\" id=\"legendRange\">Loading...</div>\n          </div>\n          \n          <!-- Close Button -->\n          <button id=\"closeChoroplethControls\" style=\"width: 100%; padding: 6px 8px; background: #e53e3e; color: white; border: none; border-radius: 4px; font-size: 12px; cursor: pointer; margin-top: 8px;\">Close Choropleth</button>\n        </div>\n\n        <!-- Choropleth Toggle Button -->\n        <button id=\"choroplethToggle\" style=\"position: absolute; top: 140px; right: 20px; background: #6366f1; color: white; border: none; padding: 8px 12px; border-radius: 6px; cursor: pointer; font-size: 12px; z-index: 1000; box-shadow: 0 2px 8px rgba(0,0,0,0.2); display: block;\">\n          🗺️ Toggle Choropleth\n        </button>\n\n        <script>\n          var map = L.map('map').setView([22.5, 77.5], 5);\n\n          // Dynamic cluster configuration based on zoom level\n          function getClusterRadius(zoom) {\n            if (zoom <= 6) return 120;      // State level - Large clusters\n            if (zoom <= 8) return 80;       // Regional level - Medium clusters\n            if (zoom <= 10) return 60;      // District level - Smaller clusters\n            if (zoom <= 12) return 40;      // Sub-district - Very small clusters\n            if (zoom <= 14) return 25;      // Village level - Minimal clustering\n            if (zoom <= 15) return 15;      // Individual level - Almost no clustering\n            return 10;                      // Zoom 16+ - Complete separation\n          }\n\n          // Smart cluster icon creation based on cluster size\n          function createClusterIcon(cluster) {\n            var childCount = cluster.getChildCount();\n            var zoom = map.getZoom();\n\n            // Determine cluster size category\n            var size, color, fontSize;\n            if (childCount < 5) {\n              size = 30; color = '#10B981'; fontSize = '12px'; // Small - Green\n            } else if (childCount < 15) {\n              size = 40; color = '#3B82F6'; fontSize = '14px'; // Medium - Blue\n            } else if (childCount < 50) {\n              size = 50; color = '#F59E0B'; fontSize = '16px'; // Large - Orange\n            } else {\n              size = 60; color = '#EF4444'; fontSize = '18px'; // Extra-large - Red\n            }\n\n            // Scale size based on zoom level for better visibility\n            var zoomScale = Math.max(0.7, Math.min(1.3, zoom / 10));\n            size = Math.round(size * zoomScale);\n            fontSize = Math.round(parseInt(fontSize) * zoomScale) + 'px';\n\n            return new L.DivIcon({\n              html: '<div style=\"background-color: ' + color + '; border: 3px solid white; border-radius: 50%; width: ' + size + 'px; height: ' + size + 'px; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 8px rgba(0,0,0,0.3); font-weight: bold; color: white; font-size: ' + fontSize + ';\">' + childCount + '</div>',\n              className: 'custom-cluster-icon',\n              iconSize: new L.Point(size, size),\n              iconAnchor: new L.Point(size/2, size/2)\n            });\n          }\n\n          // Create layer groups for better control\n          var landBoundaries = L.layerGroup();\n          var markers = L.markerClusterGroup({\n            chunkedLoading: true,\n            chunkInterval: 200,\n            chunkDelay: 50,\n            maxClusterRadius: getClusterRadius(map.getZoom()),\n            spiderfyOnMaxZoom: true,\n            showCoverageOnHover: true,\n            zoomToBoundsOnClick: true,\n            removeOutsideVisibleBounds: true,\n            animate: true,\n            animateAddingMarkers: true,\n            iconCreateFunction: createClusterIcon,\n            spiderfyDistanceMultiplier: 1.5\n          });\n\n          // Water Detection System Variables\n          var waterDetectionActive = false;\n          var waterMarkers = L.layerGroup();\n          var waterPolygons = L.layerGroup();\n          var currentWaterDetections = [];\n          var detectionTimeout = null;\n          var lastDetectionBounds = null;\n          var detectionDebounceTime = 1000; // 1 second debounce\n\n          // Land Detection System Variables\n          var landDetectionActive = false;\n          var landMarkers = L.layerGroup();\n          var landPolygons = L.layerGroup();\n          var currentLandDetections = [];\n          var landDetectionTimeout = null;\n          var lastLandDetectionBounds = null;\n          var landDetectionDebounceTime = 1000; // 1 second debounce\n\n          // Choropleth System Variables - INITIAL STATE: IMAGERY WITH FRA CLAIMS\n          var choroplethActive = false; // START WITH IMAGERY MODE (SATELLITE + FRA CLAIMS)\n          var choroplethLayer = null;\n          var choroplethIframe = null;\n          var currentDataType = 'forest_cover_percent';\n          var currentState = 'Show_All';\n          var currentMapStyle = 'satellite'; // Start with satellite imagery\n          var choroplethDataTypes = ['forest_cover_percent', 'agricultural_land', 'water_bodies', 'homesteads'];\n          var baseLayersMap = {};\n          var satelliteLayer = null;\n          var osmLayer = null;\n\n          // Create base layers\n          osmLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {\n            attribution: '© OpenStreetMap contributors | FRA Claims Atlas'\n          });\n\n          satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {\n            attribution: '© Esri Satellite | FRA Claims Atlas'\n          });\n\n          // Start with satellite imagery to show FRA claims perfectly\n          satelliteLayer.addTo(map);\n\n          // Choropleth Functions - Simple overlay on existing imagery map\n          function toggleChoropleth() {\n            choroplethActive = !choroplethActive;\n            var toggleBtn = document.getElementById('choroplethToggle');\n            var controlsPanel = document.getElementById('choroplethControls');\n\n            if (choroplethActive) {\n              // SHOW CHOROPLETH OVERLAY\n              toggleBtn.innerHTML = '❌ Hide Choropleth';\n              toggleBtn.style.background = '#dc2626';\n              controlsPanel.style.display = 'block'; // Show controls panel\n\n              // Load choropleth data for the selected state only\n              loadChoroplethOverlay(currentDataType, currentState);\n\n              console.log('🗺️ Showing CHOROPLETH for state:', currentState);\n            } else {\n              // COMPLETELY HIDE CHOROPLETH\n              toggleBtn.innerHTML = '🗺️ Toggle Choropleth';\n              toggleBtn.style.background = '#6366f1';\n              controlsPanel.style.display = 'none'; // Hide controls panel\n\n              // Use the robust cleanup function\n              clearAllChoroplethLayers();\n\n              console.log('🛰️ Choropleth mode OFF - back to satellite + FRA claims only');\n            }\n          }\n\n          // Function to load choropleth data for all states - Sequential loading\n          function loadAllStatesChoropleth(dataType, loadingDiv) {\n            var allStates = ['Madhya_Pradhesh', 'Odisha', 'Tripura', 'Telangana'];\n            var allFeatures = [];\n            var columnName = null;\n            var currentStateIndex = 0;\n\n            console.log('🔄 Loading choropleth for all states:', allStates);\n\n            function loadNextState() {\n              if (currentStateIndex >= allStates.length) {\n                // All states processed\n                console.log('🎯 All states processed! Total features:', allFeatures.length);\n                if (allFeatures.length > 0) {\n                  var combinedGeoJSON = {\n                    type: 'FeatureCollection',\n                    features: allFeatures\n                  };\n                  addChoroplethToMap(combinedGeoJSON, columnName, dataType, loadingDiv);\n                } else {\n                  if (loadingDiv.parentNode) {\n                    loadingDiv.parentNode.removeChild(loadingDiv);\n                  }\n                  alert('No choropleth data found for any states.');\n                }\n                return;\n              }\n\n              var stateName = allStates[currentStateIndex];\n              var apiUrl = 'http://localhost:5005/api/choropleth/' + stateName + '/' + dataType;\n              console.log('📡 Fetching data for state:', stateName, 'from:', apiUrl);\n\n              fetch(apiUrl)\n                .then(response => {\n                  if (!response.ok) {\n                    throw new Error('HTTP ' + response.status + ' for ' + stateName);\n                  }\n                  return response.json();\n                })\n                .then(data => {\n                  console.log('✅ Data received for', stateName, ':', {\n                    hasGeojson: !!data.geojson,\n                    featureCount: data.geojson ? data.geojson.features.length : 0,\n                    columnName: data.column_name\n                  });\n\n                  if (data.geojson && data.geojson.features && data.geojson.features.length > 0) {\n                    // Store column name from first successful load\n                    if (!columnName) {\n                      columnName = data.column_name;\n                    }\n\n                    // Add state name to each feature\n                    data.geojson.features.forEach(function(feature) {\n                      feature.properties.state_name = stateName.replace('_', ' ');\n                    });\n                    allFeatures = allFeatures.concat(data.geojson.features);\n                    console.log('📊 Added', data.geojson.features.length, 'features from', stateName, '- Total so far:', allFeatures.length);\n                  } else {\n                    console.warn('⚠️ No features found for state:', stateName);\n                  }\n\n                  currentStateIndex++;\n                  loadNextState(); // Load next state\n                })\n                .catch(error => {\n                  console.error('❌ Error loading data for', stateName, ':', error);\n                  currentStateIndex++;\n                  loadNextState(); // Continue with next state even if this one failed\n                });\n            }\n\n            loadNextState(); // Start loading\n          }\n\n          // Function to add choropleth layer to map\n          function addChoroplethToMap(geojsonData, columnName, dataType, loadingDiv) {\n            // Calculate data range for proper color scaling\n            var values = [];\n            geojsonData.features.forEach(function(feature) {\n              var value = feature.properties[columnName];\n              if (value !== null && value !== undefined && !isNaN(value)) {\n                values.push(parseFloat(value));\n              }\n            });\n\n            var minValue = Math.min(...values);\n            var maxValue = Math.max(...values);\n\n            // Calculate quantiles for better color distribution\n            values.sort(function(a, b) { return a - b; });\n            var quantiles = [];\n            for (var i = 0; i <= 8; i++) {\n              var index = Math.floor((i / 8) * (values.length - 1));\n              quantiles.push(values[index]);\n            }\n\n            console.log('📊 Data analysis for', dataType, ':', {\n              minValue: minValue,\n              maxValue: maxValue,\n              range: maxValue - minValue,\n              valueCount: values.length,\n              quantiles: quantiles,\n              sampleValues: values.slice(0, 10)\n            });\n\n            // Update density legend with proper data type and range\n            updateDensityLegend(dataType, minValue, maxValue);\n\n            // Color scales for each data type with enhanced contrast\n            var colorScales = {\n              'forest_cover_percent': ['#f0fdf4', '#dcfce7', '#bbf7d0', '#86efac', '#4ade80', '#22c55e', '#16a34a', '#15803d', '#14532d'],\n              'agricultural_land': ['#fffbeb', '#fef3c7', '#fed7aa', '#fdba74', '#fb923c', '#f97316', '#ea580c', '#c2410c', '#9a3412'],\n              'water_bodies': ['#f8fafc', '#e2e8f0', '#cbd5e1', '#94a3b8', '#64748b', '#475569', '#334155', '#1e293b', '#0f172a'],\n              'homesteads': ['#fdf2f8', '#fce7f3', '#fbcfe8', '#f9a8d4', '#f472b6', '#ec4899', '#db2777', '#be185d', '#9d174d']\n            };\n\n            function getColorForValue(value, dataType, min, max, quantiles) {\n              var colors = colorScales[dataType] || colorScales['water_bodies'];\n              if (max === min) return colors[4]; // Middle color if no variation\n\n              // Use quantile-based mapping for better distribution\n              var colorIndex = 0;\n              for (var i = 0; i < quantiles.length - 1; i++) {\n                if (value >= quantiles[i]) {\n                  colorIndex = i;\n                }\n              }\n\n              // Ensure we don't exceed color array bounds\n              colorIndex = Math.max(0, Math.min(colors.length - 1, colorIndex));\n\n              console.log('🎨 Quantile color mapping:', {\n                value: value,\n                dataType: dataType,\n                quantiles: quantiles,\n                colorIndex: colorIndex,\n                color: colors[colorIndex]\n              });\n\n              return colors[colorIndex];\n            }\n\n            // Add choropleth layer to existing map\n            choroplethLayer = L.geoJSON(geojsonData, {\n              style: function(feature) {\n                var value = feature.properties[columnName];\n                if (value === null || value === undefined || isNaN(value)) {\n                  return {\n                    fillColor: '#cccccc',\n                    weight: 2,\n                    opacity: 0.8,\n                    color: 'white',\n                    fillOpacity: 0.5\n                  };\n                }\n\n                return {\n                  fillColor: getColorForValue(parseFloat(value), dataType, minValue, maxValue, quantiles),\n                  weight: 2,\n                  opacity: 0.8,\n                  color: 'white',\n                  fillOpacity: 0.8\n                };\n              },\n              onEachFeature: function(feature, layer) {\n                var value = feature.properties[columnName];\n                var districtName = feature.properties.STNAME || feature.properties.district || 'Unknown';\n\n                // Enhanced state name detection with proper formatting\n                var stateNameMapping = {\n                  'Madhya_Pradhesh': 'Madhya Pradesh',\n                  'Odisha': 'Odisha',\n                  'Tripura': 'Tripura',\n                  'Telangana': 'Telangana',\n                  'Show_All': 'Multi-State View'\n                };\n\n                var stateName = feature.properties.state_name ||\n                               feature.properties.State ||\n                               feature.properties.state ||\n                               stateNameMapping[currentState] ||\n                               currentState.replace('_', ' ') ||\n                               'Unknown';\n\n                console.log('🔍 Debug popup data:', {\n                  district: districtName,\n                  state: stateName,\n                  currentState: currentState,\n                  value: value,\n                  allProperties: feature.properties\n                });\n\n                layer.bindPopup(\n                  '<div style=\"font-family: Arial; padding: 10px;\">' +\n                  '<div style=\"font-weight: bold; color: #2c3e50; margin-bottom: 8px;\">📍 ' + districtName + '</div>' +\n                  '<div style=\"color: #34495e;\">' +\n                  '<p><strong>State:</strong> ' + stateName + '</p>' +\n                  '<p><strong>Data Type:</strong> ' + dataType.replace(/_/g, ' ').replace(/\bw/g, l => l.toUpperCase()) + '</p>' +\n                  '<p><strong>Value:</strong> ' + (value !== null && value !== undefined ? value.toFixed(2) + (dataType.includes('percent') ? '%' : '') : 'No data') + '</p>' +\n                  '</div>' +\n                  '</div>'\n                );\n\n                layer.on('mouseover', function(e) {\n                  this.setStyle({\n                    weight: 4,\n                    opacity: 1,\n                    fillOpacity: 0.9\n                  });\n                });\n\n                layer.on('mouseout', function(e) {\n                  this.setStyle({\n                    weight: 2,\n                    opacity: 0.8,\n                    fillOpacity: 0.8\n                  });\n                });\n              }\n            }).addTo(map);\n\n            if (loadingDiv.parentNode) {\n              loadingDiv.parentNode.removeChild(loadingDiv);\n            }\n\n            console.log('✅ Combined choropleth overlay added to map');\n          }\n\n          // Function to update density legend based on data type and range\n          function updateDensityLegend(dataType, minValue, maxValue) {\n            var legendTitle = document.getElementById('densityLegendTitle');\n            var densityGradient = document.getElementById('densityGradient');\n            var legendRange = document.getElementById('legendRange');\n\n            // Data type specific configurations\n            var dataTypeConfig = {\n              'forest_cover_percent': {\n                title: '🌲 Forest Cover Density:',\n                gradient: 'linear-gradient(to right, #f0fdf4 0%, #bbf7d0 25%, #22c55e 50%, #15803d 75%, #14532d 100%)',\n                unit: '%',\n                description: 'Forest Cover Percentage'\n              },\n              'water_bodies': {\n                title: '💧 Water Bodies Density:',\n                gradient: 'linear-gradient(to right, #f8fafc 0%, #cbd5e1 25%, #64748b 50%, #334155 75%, #0f172a 100%)',\n                unit: '%',\n                description: 'Water Percentage'\n              },\n              'agricultural_land': {\n                title: '🌾 Agricultural Land Density:',\n                gradient: 'linear-gradient(to right, #fffbeb 0%, #fed7aa 25%, #fb923c 50%, #ea580c 75%, #9a3412 100%)',\n                unit: 'ha',\n                description: 'Net Sown Area'\n              },\n              'homesteads': {\n                title: '🏠 Homestead Density:',\n                gradient: 'linear-gradient(to right, #fdf2f8 0%, #fbcfe8 25%, #f472b6 50%, #db2777 75%, #9d174d 100%)',\n                unit: '/sqkm',\n                description: 'Homestead Density'\n              }\n            };\n\n            var config = dataTypeConfig[dataType] || dataTypeConfig['forest_cover_percent'];\n\n            // Update legend title\n            legendTitle.textContent = config.title;\n\n            // Update gradient colors\n            densityGradient.style.background = config.gradient;\n\n            // Update range text\n            var rangeText = config.description + ': ' + minValue.toFixed(1) + config.unit + ' - ' + maxValue.toFixed(1) + config.unit;\n            legendRange.textContent = rangeText;\n\n            console.log('🎨 Updated density legend for', dataType, 'with range:', minValue, '-', maxValue);\n          }\n\n          // New function: Load choropleth as overlay on existing map\n          // Helper function to completely clear all choropleth layers\n          function clearAllChoroplethLayers() {\n            if (choroplethLayer) {\n              try {\n                map.removeLayer(choroplethLayer);\n                console.log('✅ Removed choropleth layer from map');\n              } catch (e) {\n                console.warn('⚠️ Error removing choropleth layer:', e);\n              }\n              choroplethLayer = null;\n            }\n\n            // Remove any loading indicators\n            var loadingDiv = document.getElementById('choroplethLoading');\n            if (loadingDiv && loadingDiv.parentNode) {\n              loadingDiv.parentNode.removeChild(loadingDiv);\n              console.log('✅ Removed loading indicator');\n            }\n          }\n\n          function loadChoroplethOverlay(dataType, state) {\n            // COMPLETELY remove existing choropleth layer if any\n            clearAllChoroplethLayers();\n\n            console.log('🗺️ Loading choropleth overlay for state:', state, 'dataType:', dataType);\n\n            // Show loading indicator\n            var loadingDiv = document.createElement('div');\n            loadingDiv.id = 'choroplethLoading';\n            loadingDiv.style.cssText = 'position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); background: rgba(255,255,255,0.95); padding: 20px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.3); z-index: 2000; font-family: Arial, sans-serif; text-align: center;';\n            loadingDiv.innerHTML = '<div style=\"font-size: 16px; margin-bottom: 10px;\">🗺️ Loading Choropleth Overlay...</div><div style=\"font-size: 12px; color: #666;\">State: ' + state.replace('_', ' ') + '<br>Data Type: ' + dataType.replace('_', ' ') + '</div>';\n            document.body.appendChild(loadingDiv);\n\n            // Use Flask API to get choropleth data\n            var apiUrl;\n            if (state === 'Show_All') {\n              // For Show_All, we'll load each state separately and combine\n              loadAllStatesChoropleth(dataType, loadingDiv);\n              return;\n            } else {\n              apiUrl = 'http://localhost:5005/api/choropleth/' + state + '/' + dataType;\n            }\n\n            console.log('📡 Fetching choropleth data from:', apiUrl);\n\n            fetch(apiUrl)\n              .then(response => {\n                if (!response.ok) {\n                  throw new Error('HTTP ' + response.status + ': ' + response.statusText);\n                }\n                return response.json();\n              })\n              .then(data => {\n                console.log('📊 Choropleth data received:', data);\n\n                if (data.geojson && data.geojson.type === 'FeatureCollection') {\n                  var columnName = data.column_name;\n\n                  // Add state name to features if not present (for individual state requests)\n                  if (data.state_name) {\n                    data.geojson.features.forEach(function(feature) {\n                      if (!feature.properties.state_name) {\n                        feature.properties.state_name = data.state_name;\n                      }\n                    });\n                  }\n\n                  addChoroplethToMap(data.geojson, columnName, dataType, loadingDiv);\n                } else {\n                  throw new Error('Invalid GeoJSON data received');\n                }\n              })\n              .catch(error => {\n                console.error('❌ Error loading choropleth data:', error);\n                if (loadingDiv.parentNode) {\n                  loadingDiv.parentNode.removeChild(loadingDiv);\n                }\n                alert('Error loading choropleth data: ' + error.message + '. Make sure Flask server is running on port 5005.');\n              });\n          }\n\n\n          function switchMapStyle(style) {\n            // Remove all existing base layers\n            if (satelliteLayer && map.hasLayer(satelliteLayer)) {\n              map.removeLayer(satelliteLayer);\n            }\n            if (osmLayer && map.hasLayer(osmLayer)) {\n              map.removeLayer(osmLayer);\n            }\n\n            // Remove any existing base layers from baseLayersMap\n            Object.values(baseLayersMap).forEach(layer => {\n              if (map.hasLayer(layer)) {\n                map.removeLayer(layer);\n              }\n            });\n\n            // Create and add the selected base layer\n            switch(style) {\n              case 'satellite':\n                if (!satelliteLayer) {\n                  satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {\n                    attribution: '© Esri Satellite'\n                  });\n                }\n                satelliteLayer.addTo(map);\n                break;\n              case 'standard':\n                if (!osmLayer) {\n                  osmLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {\n                    attribution: '© OpenStreetMap contributors'\n                  });\n                }\n                osmLayer.addTo(map);\n                break;\n              case 'light':\n                if (!baseLayersMap.light) {\n                  baseLayersMap.light = L.tileLayer('https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}{r}.png', {\n                    attribution: '© Stadia Maps, © OpenMapTiles © OpenStreetMap contributors'\n                  });\n                }\n                baseLayersMap.light.addTo(map);\n                break;\n              case 'terrain':\n                if (!baseLayersMap.terrain) {\n                  baseLayersMap.terrain = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {\n                    attribution: '© OpenStreetMap contributors, © SRTM | Map style: © OpenTopoMap (CC-BY-SA)'\n                  });\n                }\n                baseLayersMap.terrain.addTo(map);\n                break;\n              case 'monochrome':\n                if (!baseLayersMap.monochrome) {\n                  baseLayersMap.monochrome = L.tileLayer('https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png', {\n                    attribution: '© Stadia Maps, © OpenMapTiles © OpenStreetMap contributors'\n                  });\n                }\n                baseLayersMap.monochrome.addTo(map);\n                break;\n            }\n          }\n\n          // Water Detection Functions\n          function isZoomLevelForDetection(zoom) {\n            return zoom >= 11; // Lowered from 14 to 11 for better detection\n          }\n\n          function shouldTriggerDetection(map) {\n            if (!isZoomLevelForDetection(map.getZoom())) {\n              return false;\n            }\n\n            var currentBounds = map.getBounds();\n            if (!lastDetectionBounds) {\n              return true; // First detection\n            }\n\n            // Check if we've moved significantly (more than 20% of viewport)\n            var boundsDiff = {\n              north: Math.abs(currentBounds.getNorth() - lastDetectionBounds.getNorth()),\n              south: Math.abs(currentBounds.getSouth() - lastDetectionBounds.getSouth()),\n              east: Math.abs(currentBounds.getEast() - lastDetectionBounds.getEast()),\n              west: Math.abs(currentBounds.getWest() - lastDetectionBounds.getWest())\n            };\n\n            var viewportHeight = currentBounds.getNorth() - currentBounds.getSouth();\n            var viewportWidth = currentBounds.getEast() - currentBounds.getWest();\n\n            // Trigger if moved more than 20% of viewport in any direction\n            return (boundsDiff.north > viewportHeight * 0.2 ||\n                    boundsDiff.south > viewportHeight * 0.2 ||\n                    boundsDiff.east > viewportWidth * 0.2 ||\n                    boundsDiff.west > viewportWidth * 0.2);\n          }\n\n          function runWaterDetection(center, zoom, bounds) {\n            if (detectionTimeout) {\n              clearTimeout(detectionTimeout);\n            }\n\n            detectionTimeout = setTimeout(function() {\n              console.log('🔍 Running water detection for zoom:', zoom);\n\n              // Show detection loading indicator\n              showDetectionLoading(true);\n\n              fetch('http://localhost:5003/api/water-detection', {\n                method: 'POST',\n                headers: {\n                  'Content-Type': 'application/json',\n                },\n                body: JSON.stringify({\n                  center: [center.lat, center.lng],\n                  zoom: zoom,\n                  bounds: {\n                    north: bounds.getNorth(),\n                    south: bounds.getSouth(),\n                    east: bounds.getEast(),\n                    west: bounds.getWest()\n                  },\n                  confidence: 0.3\n                })\n              })\n              .then(response => response.json())\n              .then(data => {\n                console.log('🔍 API Response:', data);\n                showDetectionLoading(false);\n\n                if (data.success && data.detections && data.detections.length > 0) {\n                  console.log('💧 Water detected:', data.detections.length, 'bodies');\n                  console.log('Sample detection:', data.detections[0]);\n                  displayWaterDetections(data.detections, center, zoom);\n                  lastDetectionBounds = bounds;\n                  updateDetectionStatus('Active: ' + data.detections.length + ' water bodies detected');\n                } else {\n                  console.log('🏜️ No water detected in current view');\n                  clearWaterLayers();\n                  updateDetectionStatus('Active: No water detected');\n                }\n              })\n              .catch(error => {\n                console.error('❌ Water detection error:', error);\n                showDetectionLoading(false);\n                updateDetectionStatus('Error: Detection failed');\n              });\n            }, detectionDebounceTime);\n          }\n\n          function displayWaterDetections(detections, center, zoom) {\n            clearWaterLayers();\n            console.log('🎯 Displaying detections:', detections);\n\n            detections.forEach(function(detection, index) {\n              console.log('Processing detection', index, ':', detection);\n\n              // Create polygon from mask if available\n              if (detection.mask && detection.mask.length > 0) {\n                console.log('Creating polygon from mask with', detection.mask.length, 'points');\n\n                try {\n                  // Use the geographic coordinates from the server\n                  var geoCoords = detection.mask;\n\n                  var waterPolygon = L.polygon(geoCoords, {\n                    className: 'water-body-polygon',\n                    fillOpacity: 0.4,\n                    weight: 2,\n                    opacity: 0.8,\n                    color: '#007bff',\n                    fillColor: '#007bff'\n                  });\n\n                  waterPolygon.bindPopup(\n                    '<div class=\"custom-popup water-popup\">' +\n                    '<div class=\"popup-header\">💧 Water Body Detected</div>' +\n                    '<div class=\"popup-content\">' +\n                    '<p><strong>Confidence:</strong> ' + (detection.confidence * 100).toFixed(1) + '%</p>' +\n                    '<p><strong>Area:</strong> ' + (detection.area || 0).toFixed(0) + ' pixels</p>' +\n                    '<p><strong>Points:</strong> ' + detection.mask.length + '</p>' +\n                    '<p><strong>Type:</strong> YOLO Detection</p>' +\n                    '</div>' +\n                    '</div>'\n                  );\n\n                  waterPolygons.addLayer(waterPolygon);\n                  console.log('✅ Polygon added to layer');\n                } catch (error) {\n                  console.error('❌ Error creating polygon:', error);\n                }\n              }\n\n              // Create marker at detection center if geo_center is provided\n              if (detection.geo_center && Array.isArray(detection.geo_center) && detection.geo_center.length >= 2) {\n                console.log('Creating marker at geo_center:', detection.geo_center);\n\n                try {\n                  var waterIcon = L.divIcon({\n                    className: 'water-marker',\n                    html: '<div style=\"width: 12px; height: 12px; background: #007bff; border: 2px solid white; border-radius: 50%; box-shadow: 0 2px 4px rgba(0,0,0,0.2);\"></div>',\n                    iconSize: [12, 12],\n                    iconAnchor: [6, 6]\n                  });\n\n                  var waterMarker = L.marker([detection.geo_center[0], detection.geo_center[1]], { icon: waterIcon });\n                  waterMarker.bindPopup(\n                    '<div class=\"custom-popup water-popup\">' +\n                    '<div class=\"popup-header\">💧 YOLO Water Detection</div>' +\n                    '<div class=\"popup-content\">' +\n                    '<p><strong>Confidence:</strong> ' + (detection.confidence * 100).toFixed(1) + '%</p>' +\n                    '<p><strong>Location:</strong> ' + detection.geo_center[0].toFixed(6) + ', ' + detection.geo_center[1].toFixed(6) + '</p>' +\n                    '<p><strong>Area:</strong> ' + (detection.area || 0).toFixed(0) + ' pixels</p>' +\n                    '<p><strong>Model:</strong> YOLO Segmentation</p>' +\n                    '</div>' +\n                    '</div>'\n                  );\n\n                  waterMarkers.addLayer(waterMarker);\n                  console.log('✅ Marker added to layer');\n                } catch (error) {\n                  console.error('❌ Error creating marker:', error);\n                }\n              } else {\n                console.log('No valid geo_center found for marker');\n              }\n            });\n\n            currentWaterDetections = detections;\n            updateWaterLayers();\n            console.log('🎯 Finished displaying', detections.length, 'detections');\n          }\n\n          function clearWaterLayers() {\n            waterMarkers.clearLayers();\n            waterPolygons.clearLayers();\n            currentWaterDetections = [];\n          }\n\n          // Land Detection Functions\n          function runLandDetection(center, zoom, bounds) {\n            if (landDetectionTimeout) {\n              clearTimeout(landDetectionTimeout);\n            }\n\n            landDetectionTimeout = setTimeout(function() {\n              console.log('🌾 Running land detection for zoom:', zoom);\n\n              // Show detection loading indicator\n              showLandDetectionLoading(true);\n\n              fetch('http://localhost:5004/api/land-detection', {\n                method: 'POST',\n                headers: {\n                  'Content-Type': 'application/json',\n                },\n                body: JSON.stringify({\n                  lat: center.lat,\n                  lng: center.lng,\n                  zoom: zoom\n                })\n              })\n              .then(response => response.json())\n              .then(data => {\n                console.log('🌾 Land API Response:', data);\n                showLandDetectionLoading(false);\n\n                if (data.success && data.detections && data.detections.length > 0) {\n                  console.log('🌾 Land detected:', data.detections.length, 'segments');\n                  console.log('📊 Coverage:', data.summary);\n                  displayLandDetections(data.detections, data.summary, center, zoom);\n                  lastLandDetectionBounds = bounds;\n                  updateLandDetectionStatus('Active: ' + data.detections.length + ' land segments detected');\n                } else {\n                  console.log('🏜️ No land segments detected in current view');\n                  clearLandLayers();\n                  updateLandDetectionStatus('Active: No land segments detected');\n                }\n              })\n              .catch(error => {\n                console.error('❌ Land detection error:', error);\n                showLandDetectionLoading(false);\n                updateLandDetectionStatus('Error: Detection failed');\n              });\n            }, landDetectionDebounceTime);\n          }\n\n          function displayLandDetections(detections, summary, center, zoom) {\n            clearLandLayers();\n            console.log('🎯 Displaying individual land segmentation polygons:', detections);\n\n            if (!detections || detections.length === 0) {\n              console.log('No land detections to display');\n              return;\n            }\n\n            // Display individual detection polygons (like water detection)\n            detections.forEach(function(detection, index) {\n              try {\n                console.log('Processing detection', index, ':', detection);\n\n                // Create polygon from mask if available (same as water detection)\n                if (detection.mask && detection.mask.length > 0) {\n                  console.log('Creating polygon from mask with', detection.mask.length, 'points');\n\n                  // Use the geographic coordinates from the server\n                  var geoCoords = detection.mask;\n\n                  // Set colors based on land type: Green for farm, Yellow for barren\n                  var polygonColor = detection.land_type === 'farm' ? '#00FF00' : '#FFFF00'; // Green for farm, Yellow for barren\n                  var fillColor = detection.land_type === 'farm' ? '#00FF00' : '#FFFF00';\n\n                  var landPolygon = L.polygon(geoCoords, {\n                    className: 'land-body-polygon',\n                    fillOpacity: 0.5,\n                    weight: 3,\n                    opacity: 0.9,\n                    color: polygonColor,\n                    fillColor: fillColor\n                  });\n\n                  landPolygon.bindPopup(\n                    '<div class=\"custom-popup land-popup\">' +\n                    '<div class=\"popup-header\">🌾 ' + detection.land_type.toUpperCase() + ' LAND DETECTED</div>' +\n                    '<div class=\"popup-content\">' +\n                    '<p><strong>Confidence:</strong> ' + (detection.confidence * 100).toFixed(1) + '%</p>' +\n                    '<p><strong>Land Type:</strong> ' + detection.land_type.charAt(0).toUpperCase() + detection.land_type.slice(1) + '</p>' +\n                    '<p><strong>Area:</strong> ' + (detection.area || 0).toFixed(0) + ' pixels</p>' +\n                    '<p><strong>Points:</strong> ' + detection.mask.length + '</p>' +\n                    '<p><strong>Type:</strong> YOLO Segmentation</p>' +\n                    '</div>' +\n                    '</div>'\n                  );\n\n                  landPolygons.addLayer(landPolygon);\n                  console.log('✅ Polygon added to layer for', detection.land_type);\n                }\n                \n                // Add center marker for each detection\n                if (detection.center && detection.mask_shape) {\n                  var currentBounds = map.getBounds();\n                  var centerLat = currentBounds.getSouth() + (currentBounds.getNorth() - currentBounds.getSouth()) * \n                                  (1 - detection.center[1] / detection.mask_shape[0]);\n                  var centerLng = currentBounds.getWest() + (currentBounds.getEast() - currentBounds.getWest()) * \n                                  (detection.center[0] / detection.mask_shape[1]);\n\n                  var markerColor = detection.land_type === 'farm' ? '#00FF00' : '#FFFF00'; // Green for farm, Yellow for barren\n                  // Create enhanced, larger markers with tooltips\n                  var landIcon = L.divIcon({\n                    className: 'land-marker-enhanced',\n                    html: '<div style=\"width: 24px; height: 24px; background: ' + markerColor + '; border: 4px solid white; border-radius: 50%; box-shadow: 0 4px 8px rgba(0,0,0,0.6); position: relative;\">' +\n                          '<div style=\"position: absolute; top: -30px; left: 50%; transform: translateX(-50%); background: rgba(0,0,0,0.9); color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; white-space: nowrap; font-weight: bold; box-shadow: 0 2px 4px rgba(0,0,0,0.5);\">' +\n                          detection.land_type.toUpperCase() + '<br>' + Math.round(detection.confidence * 100) + '%' +\n                          '</div></div>',\n                    iconSize: [24, 24],\n                    iconAnchor: [12, 12]\n                  });\n\n                  var landMarker = L.marker([centerLat, centerLng], { icon: landIcon });\n                  landMarker.bindPopup(\n                    '<div class=\"custom-popup land-popup\">' +\n                    '<div class=\"popup-header\">🌾 ' + detection.land_type.toUpperCase() + ' CENTER</div>' +\n                    '<div class=\"popup-content\">' +\n                    '<p><strong>Confidence:</strong> ' + (detection.confidence * 100).toFixed(1) + '%</p>' +\n                    '<p><strong>Land Type:</strong> ' + detection.land_type.charAt(0).toUpperCase() + detection.land_type.slice(1) + '</p>' +\n                    '<p><strong>Area:</strong> ' + (detection.area || 0).toFixed(0) + ' pixels</p>' +\n                    '<p><strong>Location:</strong> ' + centerLat.toFixed(6) + ', ' + centerLng.toFixed(6) + '</p>' +\n                    '</div>' +\n                    '</div>'\n                  );\n\n                  landMarkers.addLayer(landMarker);\n                  console.log('✅ Enhanced land marker added for', detection.land_type, '- Detection #' + (index + 1), 'with confidence:', Math.round(detection.confidence * 100) + '%');\n                }\n              } catch (error) {\n                console.error('❌ Error creating land detection:', error);\n              }\n            });\n\n            // Add layers to map if not already added\n            if (!map.hasLayer(landPolygons)) {\n              map.addLayer(landPolygons);\n            }\n            if (!map.hasLayer(landMarkers)) {\n              map.addLayer(landMarkers);\n            }\n            \n            // Show summary in console\n            if (summary) {\n              console.log('📊 Land Analysis Summary:');\n              console.log('- Barren Land Coverage:', (summary.barren_coverage_percent || 0).toFixed(1) + '%');\n              console.log('- Farm Coverage:', (summary.farm_coverage_percent || 0).toFixed(1) + '%');\n              console.log('- Total Detections:', detections.length);\n            }\n            \n            console.log('🎯 Successfully displayed', detections.length, 'individual land segmentation masks');\n          }\n          function clearLandLayers() {\n            landMarkers.clearLayers();\n            landPolygons.clearLayers();\n            currentLandDetections = [];\n          }\n\n          function updateLandLayers() {\n            if (landDetectionActive) {\n              map.addLayer(landMarkers);\n              map.addLayer(landPolygons);\n            }\n          }\n\n          function showLandDetectionLoading(show) {\n            var loadingEl = document.getElementById('landDetectionLoading');\n            if (loadingEl) {\n              loadingEl.style.display = show ? 'block' : 'none';\n            }\n          }\n\n          function updateLandDetectionStatus(status) {\n            var statusEl = document.getElementById('landDetectionStatus');\n            if (statusEl) {\n              statusEl.textContent = status;\n            }\n          }\n\n          function activateLandDetection() {\n            if (!landDetectionActive) {\n              console.log('🔄 Activating land detection system');\n              landDetectionActive = true;\n              updateLandDetectionStatus('Active: Scanning...');\n              updateLandLayers();\n            }\n          }\n\n          function deactivateLandDetection() {\n            if (landDetectionActive) {\n              console.log('🔄 Deactivating land detection system');\n              landDetectionActive = false;\n              clearLandLayers();\n              updateLandDetectionStatus('Idle');\n              if (landDetectionTimeout) {\n                clearTimeout(landDetectionTimeout);\n                landDetectionTimeout = null;\n              }\n            }\n          }\n\n          function updateWaterLayers() {\n            if (waterDetectionActive) {\n              map.addLayer(waterMarkers);\n              map.addLayer(waterPolygons);\n            }\n          }\n\n          function showDetectionLoading(show) {\n            var loadingEl = document.getElementById('waterDetectionLoading');\n            if (loadingEl) {\n              loadingEl.style.display = show ? 'block' : 'none';\n            }\n          }\n\n          function updateDetectionStatus(status) {\n            var statusEl = document.getElementById('waterDetectionStatus');\n            if (statusEl) {\n              statusEl.textContent = status;\n            }\n          }\n\n          function activateWaterDetection() {\n            if (!waterDetectionActive) {\n              console.log('🔄 Activating water detection system');\n              waterDetectionActive = true;\n              updateDetectionStatus('Active: Scanning...');\n              updateWaterLayers();\n            }\n          }\n\n          function deactivateWaterDetection() {\n            if (waterDetectionActive) {\n              console.log('🔄 Deactivating water detection system');\n              waterDetectionActive = false;\n              clearWaterLayers();\n              updateDetectionStatus('Idle');\n              if (detectionTimeout) {\n                clearTimeout(detectionTimeout);\n                detectionTimeout = null;\n              }\n            }\n          }\n\n          // Event handlers for automatic detection\n          map.on('zoomend', function() {\n            var currentZoom = map.getZoom();\n            var center = map.getCenter();\n            var bounds = map.getBounds();\n\n            // Update cluster radius\n            var newRadius = getClusterRadius(currentZoom);\n            markers.options.maxClusterRadius = newRadius;\n            markers.refreshClusters();\n            info.update();\n\n            // Handle water detection activation/deactivation\n            if (isZoomLevelForDetection(currentZoom)) {\n              activateWaterDetection();\n              if (shouldTriggerDetection(map)) {\n                runWaterDetection(center, currentZoom, bounds);\n              }\n            } else {\n              deactivateWaterDetection();\n            }\n\n            // Handle land detection activation/deactivation\n            if (isZoomLevelForDetection(currentZoom)) {\n              activateLandDetection();\n              if (shouldTriggerLandDetection(map)) {\n                runLandDetection(center, currentZoom, bounds);\n              }\n            } else {\n              deactivateLandDetection();\n            }\n          });\n\n          map.on('moveend', function() {\n            var currentZoom = map.getZoom();\n            var center = map.getCenter();\n            var bounds = map.getBounds();\n\n            // Only run water detection if system is active and we should trigger\n            if (waterDetectionActive && shouldTriggerDetection(map)) {\n              runWaterDetection(center, currentZoom, bounds);\n            }\n\n            // Only run land detection if system is active and we should trigger\n            if (landDetectionActive && shouldTriggerLandDetection(map)) {\n              runLandDetection(center, currentZoom, bounds);\n            }\n          });\n\n          function shouldTriggerLandDetection(map) {\n            if (!isZoomLevelForDetection(map.getZoom())) {\n              return false;\n            }\n\n            var currentBounds = map.getBounds();\n            if (!lastLandDetectionBounds) {\n              return true; // First detection\n            }\n\n            // Check if we've moved significantly (more than 20% of viewport)\n            var boundsDiff = {\n              north: Math.abs(currentBounds.getNorth() - lastLandDetectionBounds.getNorth()),\n              south: Math.abs(currentBounds.getSouth() - lastLandDetectionBounds.getSouth()),\n              east: Math.abs(currentBounds.getEast() - lastLandDetectionBounds.getEast()),\n              west: Math.abs(currentBounds.getWest() - lastLandDetectionBounds.getWest())\n            };\n\n            var viewportHeight = currentBounds.getNorth() - currentBounds.getSouth();\n            var viewportWidth = currentBounds.getEast() - currentBounds.getWest();\n\n            // Trigger if moved more than 20% of viewport in any direction\n            return (boundsDiff.north > viewportHeight * 0.2 ||\n                    boundsDiff.south > viewportHeight * 0.2 ||\n                    boundsDiff.east > viewportWidth * 0.2 ||\n                    boundsDiff.west > viewportWidth * 0.2);\n          }\n\n          // Initial check on map load\n          map.whenReady(function() {\n            var currentZoom = map.getZoom();\n            if (isZoomLevelForDetection(currentZoom)) {\n              activateWaterDetection();\n              setTimeout(function() {\n                runWaterDetection(map.getCenter(), currentZoom, map.getBounds());\n              }, 1000);\n            }\n          });\n\n          var claimMarkers = ".concat(JSON.stringify(mapData), ";\n\n          claimMarkers.forEach(function(claim) {\n            var statusClass = claim.status === 'approved' ? 'status-approved' :\n                             claim.status === 'pending' ? 'status-pending' : 'status-rejected';\n\n            var statusColor = claim.status === 'approved' ? '#38a169' :\n                             claim.status === 'pending' ? '#d69e2e' : '#e53e3e';\n\n            // Create custom icon based on status\n            var customIcon = L.divIcon({\n              className: 'custom-marker',\n              html: '<div style=\"background-color: ' + statusColor + '; width: 20px; height: 20px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.2);\"></div>',\n              iconSize: [20, 20],\n              iconAnchor: [10, 10]\n            });\n\n            var marker = L.marker([claim.lat, claim.lng], { icon: customIcon });\n\n            // Calculate land area from database field (total_land_claimed)\n            var landAreaText = claim.total_land_claimed || claim.land || '0.5';\n            var landArea = parseFloat(landAreaText.replace(/[^0-9.]/g, '')) || 0.5;\n\n            // Calculate radius based on land area in hectares\n            // 1 hectare ≈ 100m radius for circular area, but we'll scale it for visibility\n            var radius = Math.max(50, Math.min(300, Math.sqrt(landArea * 10000 / Math.PI))); // Convert hectares to approximate radius in meters\n\n            // Add circle to represent land claim area\n            var landCircle = L.circle([claim.lat, claim.lng], {\n              color: statusColor,\n              fillColor: 'transparent',\n              fillOpacity: 0,\n              weight: 3,\n              radius: radius,\n              dashArray: '10, 10', // Dotted line pattern\n              opacity: 0.8\n            });\n\n            marker.bindPopup(`\n              <div class=\"custom-popup\">\n                <div class=\"popup-header\">${claim.name}</div>\n                <div class=\"popup-content\">\n                  <p><strong>📍 Location:</strong> ${claim.village}, ${claim.district}</p>\n                  <p><strong>🏛️ State:</strong> ${claim.state}</p>\n                  <p><strong>📋 Status:</strong> <span class=\"${statusClass}\">${claim.status.toUpperCase()}</span></p>\n                  <div class=\"land-area\">\n                    <p><strong>🌾 Land Details:</strong></p>\n                    <p>• Total: ${claim.land}</p>\n                    <p>• Habitation: ${claim.habitation}</p>\n                    <p>• Cultivation: ${claim.cultivation}</p>\n                  </div>\n                  <p><strong>👨‍👩‍👧‍👦 Family:</strong> ${claim.familyMembers} members</p>\n                  <p><strong>📄 Form:</strong> ${claim.formType}</p>\n                  <p><strong>🏘️ Tribe:</strong> ${claim.tribe}</p>\n                  <p><strong>📅 Applied:</strong> ${claim.applicationDate}</p>\n                  <p><strong>👤 Processed by:</strong> ${claim.processedBy}</p>\n                </div>\n              </div>\n            `, {\n              maxWidth: 350,\n              className: 'custom-popup-container'\n            });\n\n            // Enhanced click event to zoom and trigger asset detection\n            marker.on('click', function() {\n              // Zoom to maximum level for closest view\n              map.setView([claim.lat, claim.lng], 18, {\n                animate: true,\n                duration: 2.0\n              });\n            });\n\n            // Add hover effects - only show popup when at maximum zoom level (after clicking)\n            marker.on('mouseover', function() {\n              if (map.getZoom() >= 17) { // Only show popup at maximum zoom levels\n                this.openPopup();\n              }\n            });\n\n            marker.on('mouseout', function() {\n              if (map.getZoom() >= 17) { // Only close popup at maximum zoom levels\n                setTimeout(() => {\n                  map.closePopup();\n                }, 3000);\n              }\n            });\n\n            // Add marker to cluster group (only the marker, not the circle)\n            markers.addLayer(marker);\n\n            // Add land circle to land boundaries layer group\n            if (landArea > 0) {\n              landBoundaries.addLayer(landCircle);\n            }\n          });\n\n          // Add markers to map\n          map.addLayer(markers);\n          map.addLayer(landBoundaries);\n\n          // Add layer control with overlays\n          var overlays = {\n            \"Claim Markers\": markers,\n            \"Land Boundaries\": landBoundaries,\n            \"Water Bodies\": waterMarkers,\n            \"Water Polygons\": waterPolygons,\n            \"Land Polygons\": landPolygons,\n            \"Land Markers\": landMarkers\n          };\n\n          var baseLayers = {\n            \"OpenStreetMap\": L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'),\n            \"Satellite\": L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {\n              attribution: '© Esri'\n            })\n          };\n\n          L.control.layers(baseLayers, overlays).addTo(map);\n\n          // Add scale control\n          L.control.scale().addTo(map);\n\n          // Add zoom control with custom position\n          map.zoomControl.setPosition('topright');\n\n          // Add custom info control\n          var info = L.control({position: 'bottomright'});\n\n          info.onAdd = function (map) {\n            this._div = L.DomUtil.create('div', 'info bg-white p-3 rounded shadow border');\n            this._div.style.cssText = 'background: white; padding: 10px; border-radius: 5px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border: 1px solid #e2e8f0;';\n            this.update();\n            return this._div;\n          };\n\n          info.update = function (props) {\n            var currentZoom = map.getZoom();\n            var clusterRadius = getClusterRadius(currentZoom);\n            var zoomLevel = '';\n            if (currentZoom <= 6) zoomLevel = 'State Level';\n            else if (currentZoom <= 8) zoomLevel = 'Regional Level';\n            else if (currentZoom <= 10) zoomLevel = 'District Level';\n            else if (currentZoom <= 12) zoomLevel = 'Sub-district Level';\n            else if (currentZoom <= 14) zoomLevel = 'Village Level';\n            else zoomLevel = 'Individual Level';\n\n            var detectionStatus = waterDetectionActive ?\n              'Active (' + currentWaterDetections.length + ' water bodies)' : 'Idle';\n            var landDetectionStatus = landDetectionActive ?\n              'Active (' + (currentLandDetections ? currentLandDetections.length : 0) + ' land segments)' : 'Idle';\n\n            this._div.innerHTML = '<h4 class=\"font-bold text-gray-800 mb-2\">FRA Claims Atlas</h4>' +\n              '<div class=\"text-sm text-gray-600 mb-2\">' +\n              '<p><strong>Zoom:</strong> ' + currentZoom + ' (' + zoomLevel + ')</p>' +\n              '<p><strong>Cluster Radius:</strong> ' + clusterRadius + 'px</p>' +\n              '<p><strong>Water Detection:</strong> ' + detectionStatus + '</p>' +\n              '<p><strong>Land Detection:</strong> ' + landDetectionStatus + '</p>' +\n              '</div>' +\n              '<div class=\"text-sm text-gray-600\">' +\n              '<p>🟢 Approved: ' + claimMarkers.filter(c => c.status === 'approved').length + '</p>' +\n              '<p>🟡 Pending: ' + claimMarkers.filter(c => c.status === 'pending').length + '</p>' +\n              '<p>🔴 Rejected: ' + claimMarkers.filter(c => c.status === 'rejected').length + '</p>' +\n              '<p>📊 Total: ' + claimMarkers.length + ' claims</p>' +\n              '</div>';\n          };\n\n          info.addTo(map);\n\n          // Add test button handler\n          document.getElementById('testWaterDetection').addEventListener('click', function() {\n            console.log('🧪 Manual test water detection triggered');\n            var center = map.getCenter();\n            var zoom = map.getZoom();\n            var bounds = map.getBounds();\n\n            // Trigger real YOLO detection\n            runWaterDetection(center, zoom, bounds);\n          });\n\n          // Add land detection test button handler\n          document.getElementById('testLandDetection').addEventListener('click', function() {\n            console.log('🧪 Manual test land detection triggered');\n            var center = map.getCenter();\n            var zoom = map.getZoom();\n            var bounds = map.getBounds();\n\n            // Trigger real YOLO land detection\n            runLandDetection(center, zoom, bounds);\n          });\n\n          // Add choropleth controls event handlers\n          document.getElementById('choroplethState').addEventListener('change', function() {\n            currentState = this.value;\n            console.log('🔄 State filter changed to:', currentState);\n\n            if (choroplethActive) {\n              // Load choropleth for the NEW selected state only\n              loadChoroplethOverlay(currentDataType, currentState);\n            }\n          });\n\n          document.getElementById('choroplethDataType').addEventListener('change', function() {\n            currentDataType = this.value;\n            console.log('🔄 Data type filter changed to:', currentDataType);\n\n            if (choroplethActive) {\n              // Load NEW data type for current state\n              loadChoroplethOverlay(currentDataType, currentState);\n            }\n          });\n\n          document.getElementById('choroplethMapStyle').addEventListener('change', function() {\n            currentMapStyle = this.value;\n            switchMapStyle(currentMapStyle);\n          });\n\n          document.getElementById('closeChoroplethControls').addEventListener('click', function() {\n            toggleChoropleth(); // This will close the controls\n          });\n\n          // Add main choropleth toggle button handler\n          document.getElementById('choroplethToggle').addEventListener('click', function() {\n            toggleChoropleth();\n          });\n\n        </script>\n      </body>\n      </html>\n    ");
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-gradient-to-br from-green-50 to-blue-50",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "sticky top-0 z-50",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "py-2 px-4 bg-black text-white",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "container mx-auto flex flex-col sm:flex-row justify-between items-center text-xs sm:text-sm gap-2 sm:gap-0",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col sm:flex-row items-center gap-2 sm:gap-4",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-1 sm:gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__["Phone"], {
                                                className: "h-3 w-3 sm:h-4 sm:w-4"
                                            }, void 0, false, {
                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                lineNumber: 1976,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Government of India - Ministry of Tribal Affairs"
                                            }, void 0, false, {
                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                lineNumber: 1977,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                        lineNumber: 1975,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                    lineNumber: 1974,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-center sm:text-right",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Forest Rights Act Digitization Initiative"
                                    }, void 0, false, {
                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                        lineNumber: 1981,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                    lineNumber: 1980,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                            lineNumber: 1973,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                        lineNumber: 1972,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-white border-b border-gray-300",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "container mx-auto px-4 py-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex justify-between items-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/",
                                            className: "flex items-center gap-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "h-12 w-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-xl",
                                                    children: "TC"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 1992,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                            className: "text-xl font-bold text-green-600",
                                                            children: "Tribal Connect"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 1996,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-sm text-gray-600",
                                                            children: "Forest Rights Act Platform"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 1999,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 1995,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                            lineNumber: 1991,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                            className: "hidden md:flex items-center gap-8",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/access-portal/district-officer",
                                                    className: "transition-colors text-green-600 hover:text-green-700",
                                                    children: "OCR Processing"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2007,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/access-portal/fra-atlas",
                                                    className: "transition-colors text-green-600 hover:text-green-700 font-semibold",
                                                    children: "FRA Atlas"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2013,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/officer-dss",
                                                    className: "transition-colors text-green-600 hover:text-green-700",
                                                    children: "DSS Recommendations"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2019,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/claimant",
                                                    className: "transition-colors text-green-600 hover:text-green-700",
                                                    children: "Claimant Database"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2025,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/scheme-analysis",
                                                    className: "transition-colors text-green-600 hover:text-green-700",
                                                    children: "Scheme Analysis"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2031,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/",
                                                    className: "flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__["LogOut"], {
                                                            className: "w-4 h-4"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2041,
                                                            columnNumber: 19
                                                        }, this),
                                                        "Logout"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2037,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                            lineNumber: 2006,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            className: "md:hidden text-black",
                                            onClick: ()=>setIsMenuOpen(!isMenuOpen),
                                            children: isMenuOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                className: "h-6 w-6"
                                            }, void 0, false, {
                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                lineNumber: 2051,
                                                columnNumber: 31
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                                                className: "h-6 w-6"
                                            }, void 0, false, {
                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                lineNumber: 2051,
                                                columnNumber: 59
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                            lineNumber: 2047,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                    lineNumber: 1989,
                                    columnNumber: 13
                                }, this),
                                isMenuOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                    className: "md:hidden mt-4 pb-4 pt-4 border-t border-gray-300",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col gap-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/access-portal/district-officer",
                                                className: "transition-colors text-green-600 hover:text-green-700",
                                                children: "OCR Processing"
                                            }, void 0, false, {
                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                lineNumber: 2059,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/access-portal/fra-atlas",
                                                className: "transition-colors text-green-600 hover:text-green-700 font-semibold",
                                                children: "FRA Atlas"
                                            }, void 0, false, {
                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                lineNumber: 2065,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/officer-dss",
                                                className: "transition-colors text-green-600 hover:text-green-700",
                                                children: "DSS Recommendations"
                                            }, void 0, false, {
                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                lineNumber: 2071,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/claimant",
                                                className: "transition-colors text-green-600 hover:text-green-700",
                                                children: "Claimant Database"
                                            }, void 0, false, {
                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                lineNumber: 2077,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/scheme-analysis",
                                                className: "transition-colors text-green-600 hover:text-green-700",
                                                children: "Scheme Analysis"
                                            }, void 0, false, {
                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                lineNumber: 2083,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/",
                                                className: "flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__["LogOut"], {
                                                        className: "w-4 h-4"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2093,
                                                        columnNumber: 21
                                                    }, this),
                                                    "Logout"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                lineNumber: 2089,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                        lineNumber: 2058,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                    lineNumber: 2057,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                            lineNumber: 1988,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                        lineNumber: 1987,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                lineNumber: 1970,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 lg:grid-cols-4 gap-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-1",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-white rounded-xl shadow-xl p-6 border border-gray-100",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center justify-between mb-6",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-lg font-semibold text-gray-900 flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$funnel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Filter$3e$__["Filter"], {
                                                            className: "w-5 h-5 mr-2 text-green-600"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2111,
                                                            columnNumber: 19
                                                        }, this),
                                                        "Filters"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2110,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: resetFilters,
                                                    className: "text-sm text-green-600 hover:text-green-700 font-medium",
                                                    children: "Reset All"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2114,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                            lineNumber: 2109,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-5",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "block text-sm font-medium text-gray-700 mb-2",
                                                            children: "State"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2125,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                            value: filters.state,
                                                            onChange: (e)=>handleFilterChange('state', e.target.value),
                                                            className: "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "",
                                                                    children: "All States"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2131,
                                                                    columnNumber: 21
                                                                }, this),
                                                                getUniqueValues('state').map((state)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: state,
                                                                        children: state
                                                                    }, state, false, {
                                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                        lineNumber: 2133,
                                                                        columnNumber: 23
                                                                    }, this))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2126,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2124,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "block text-sm font-medium text-gray-700 mb-2",
                                                            children: "District"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2140,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                            value: filters.district,
                                                            onChange: (e)=>handleFilterChange('district', e.target.value),
                                                            className: "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "",
                                                                    children: "All Districts"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2146,
                                                                    columnNumber: 21
                                                                }, this),
                                                                getUniqueValues('district').map((district)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: district,
                                                                        children: district
                                                                    }, district, false, {
                                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                        lineNumber: 2148,
                                                                        columnNumber: 23
                                                                    }, this))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2141,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2139,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "block text-sm font-medium text-gray-700 mb-2",
                                                            children: "Village"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2155,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            type: "text",
                                                            value: filters.village,
                                                            onChange: (e)=>handleFilterChange('village', e.target.value),
                                                            placeholder: "Search village...",
                                                            className: "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2156,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2154,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "block text-sm font-medium text-gray-700 mb-2",
                                                            children: "Claim Status"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2167,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                            value: filters.claimStatus,
                                                            onChange: (e)=>handleFilterChange('claimStatus', e.target.value),
                                                            className: "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "",
                                                                    children: "All Status"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2173,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "approved",
                                                                    children: "Approved"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2174,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "pending",
                                                                    children: "Pending"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2175,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "rejected",
                                                                    children: "Rejected"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2176,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2168,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2166,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "block text-sm font-medium text-gray-700 mb-2",
                                                            children: "Form Type"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2182,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                            value: filters.formType,
                                                            onChange: (e)=>handleFilterChange('formType', e.target.value),
                                                            className: "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "",
                                                                    children: "All Forms"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2188,
                                                                    columnNumber: 21
                                                                }, this),
                                                                getUniqueValues('form_type').map((type)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: type,
                                                                        children: type
                                                                    }, type, false, {
                                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                        lineNumber: 2190,
                                                                        columnNumber: 23
                                                                    }, this))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2183,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2181,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "block text-sm font-medium text-gray-700 mb-2",
                                                            children: "Scheduled Tribe"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2197,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            type: "text",
                                                            value: filters.scheduledTribe,
                                                            onChange: (e)=>handleFilterChange('scheduledTribe', e.target.value),
                                                            placeholder: "Search tribe...",
                                                            className: "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2198,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2196,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                            lineNumber: 2122,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-8 pt-6 border-t border-gray-200",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                    className: "text-sm font-semibold text-gray-900 mb-4 flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__["BarChart3"], {
                                                            className: "w-4 h-4 mr-2 text-blue-600"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2211,
                                                            columnNumber: 19
                                                        }, this),
                                                        "Quick Stats"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2210,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "space-y-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex justify-between items-center text-sm bg-green-50 p-2 rounded",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-gray-600 flex items-center",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                                                            className: "w-4 h-4 mr-1 text-green-600"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                            lineNumber: 2217,
                                                                            columnNumber: 23
                                                                        }, this),
                                                                        "Approved:"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2216,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "font-bold text-green-700",
                                                                    children: filteredData.filter((d)=>d.claim_status === 'approved').length
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2220,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2215,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex justify-between items-center text-sm bg-yellow-50 p-2 rounded",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-gray-600 flex items-center",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                                            className: "w-4 h-4 mr-1 text-yellow-600"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                            lineNumber: 2226,
                                                                            columnNumber: 23
                                                                        }, this),
                                                                        "Pending:"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2225,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "font-bold text-yellow-700",
                                                                    children: filteredData.filter((d)=>d.claim_status === 'pending').length
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2229,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2224,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex justify-between items-center text-sm bg-red-50 p-2 rounded",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-gray-600 flex items-center",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
                                                                            className: "w-4 h-4 mr-1 text-red-600"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                            lineNumber: 2235,
                                                                            columnNumber: 23
                                                                        }, this),
                                                                        "Rejected:"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2234,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "font-bold text-red-700",
                                                                    children: filteredData.filter((d)=>d.claim_status === 'rejected').length
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2238,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2233,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2214,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                            lineNumber: 2209,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-6 pt-6 border-t border-gray-200",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: "/claimant",
                                                className: "w-full flex items-center justify-center px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 shadow-md transition-colors",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__["Database"], {
                                                        className: "w-4 h-4 mr-2"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2251,
                                                        columnNumber: 19
                                                    }, this),
                                                    "View All Claimants"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                lineNumber: 2247,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                            lineNumber: 2246,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                    lineNumber: 2108,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                lineNumber: 2107,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-3",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-white rounded-xl shadow-xl border border-gray-100",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-green-50 to-blue-50",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center justify-between",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "text-xl font-semibold text-gray-900 flex items-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                                                                className: "w-6 h-6 mr-3 text-green-600"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2265,
                                                                columnNumber: 21
                                                            }, this),
                                                            "Interactive Claims Map with Choropleth Data"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2264,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center space-x-4 text-sm",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "w-4 h-4 bg-green-500 rounded-full mr-2 shadow-sm"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                        lineNumber: 2270,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-gray-700",
                                                                        children: "Approved"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                        lineNumber: 2271,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2269,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded",
                                                                children: "Choropleth Active: Forest cover data from Flask server • Controls panel on the right"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2273,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2268,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                lineNumber: 2263,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                            lineNumber: 2262,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "p-6",
                                            children: [
                                                mapLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-10 rounded-lg",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2283,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-gray-600",
                                                                children: "Loading map..."
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2284,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2282,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2281,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("iframe", {
                                                    srcDoc: generateMapHTML(),
                                                    width: "100%",
                                                    height: "700",
                                                    className: "border border-gray-200 rounded-lg shadow-inner",
                                                    onLoad: ()=>setMapLoading(false)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2288,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                            lineNumber: 2279,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                    lineNumber: 2261,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                lineNumber: 2259,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                        lineNumber: 2104,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-8",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-white rounded-xl shadow-xl border border-gray-100 p-6 mb-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between mb-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-2xl font-bold text-gray-900 flex items-center",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__["BarChart3"], {
                                                    className: "w-7 h-7 mr-3 text-blue-600"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2305,
                                                    columnNumber: 17
                                                }, this),
                                                "FRA Claims Analytics Dashboard"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                            lineNumber: 2304,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-sm text-gray-600 bg-blue-50 px-3 py-1 rounded-full",
                                            children: [
                                                "Analyzing ",
                                                filteredData.length,
                                                " filtered claims"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                            lineNumber: 2308,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                    lineNumber: 2303,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-lg border border-green-200",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center justify-between",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm font-medium text-green-800",
                                                                children: "Total Claims"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2318,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-3xl font-bold text-green-900",
                                                                children: filteredData.length
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2319,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2317,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                        className: "w-8 h-8 text-green-600"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2321,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                lineNumber: 2316,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                            lineNumber: 2315,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-lg border border-blue-200",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center justify-between",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm font-medium text-blue-800",
                                                                children: "Approved Claims"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2328,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-3xl font-bold text-blue-900",
                                                                children: filteredData.filter((d)=>d.claim_status === 'approved').length
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2329,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2327,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                                        className: "w-8 h-8 text-blue-600"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2333,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                lineNumber: 2326,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                            lineNumber: 2325,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-gradient-to-r from-yellow-50 to-yellow-100 p-6 rounded-lg border border-yellow-200",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center justify-between",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm font-medium text-yellow-800",
                                                                children: "Pending Claims"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2340,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-3xl font-bold text-yellow-900",
                                                                children: filteredData.filter((d)=>d.claim_status === 'pending').length
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2341,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2339,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                        className: "w-8 h-8 text-yellow-600"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2345,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                lineNumber: 2338,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                            lineNumber: 2337,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-gradient-to-r from-red-50 to-red-100 p-6 rounded-lg border border-red-200",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center justify-between",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm font-medium text-red-800",
                                                                children: "Rejected Claims"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2352,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-3xl font-bold text-red-900",
                                                                children: filteredData.filter((d)=>d.claim_status === 'rejected').length
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2353,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2351,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
                                                        className: "w-8 h-8 text-red-600"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2357,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                lineNumber: 2350,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                            lineNumber: 2349,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                    lineNumber: 2314,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-1 lg:grid-cols-2 gap-8",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-white p-6 rounded-lg border border-gray-200",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-lg font-semibold text-gray-900 mb-4 flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$pie$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PieChart$3e$__["PieChart"], {
                                                            className: "w-5 h-5 mr-2 text-green-600"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2368,
                                                            columnNumber: 19
                                                        }, this),
                                                        "Claim Status Distribution"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2367,
                                                    columnNumber: 17
                                                }, this),
                                                filteredData.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$pie$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PieChart$3e$__["PieChart"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2374,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No data available"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2375,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm",
                                                                children: "Load some claims data to see the chart"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2376,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2373,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2372,
                                                    columnNumber: 19
                                                }, this) : getStatusDistribution().length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
                                                    width: "100%",
                                                    height: 300,
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$PieChart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PieChart"], {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$polar$2f$Pie$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Pie"], {
                                                                data: getStatusDistribution(),
                                                                cx: "50%",
                                                                cy: "50%",
                                                                labelLine: false,
                                                                label: (param)=>{
                                                                    let { name, percentage } = param;
                                                                    return "".concat(name, ": ").concat(percentage, "%");
                                                                },
                                                                outerRadius: 80,
                                                                fill: "#8884d8",
                                                                dataKey: "value",
                                                                children: getStatusDistribution().map((entry, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Cell$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Cell"], {
                                                                        fill: STATUS_COLORS[index % STATUS_COLORS.length]
                                                                    }, "cell-".concat(index), false, {
                                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                        lineNumber: 2393,
                                                                        columnNumber: 27
                                                                    }, this))
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2382,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Tooltip"], {}, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2396,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2381,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2380,
                                                    columnNumber: 19
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$pie$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PieChart$3e$__["PieChart"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2402,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No status data found"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2403,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm",
                                                                children: "Check console for debugging info"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2404,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2401,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2400,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                            lineNumber: 2366,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-white p-6 rounded-lg border border-gray-200",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-lg font-semibold text-gray-900 mb-4 flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$no$2d$axes$2d$column$2d$increasing$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart$3e$__["BarChart"], {
                                                            className: "w-5 h-5 mr-2 text-blue-600"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2413,
                                                            columnNumber: 19
                                                        }, this),
                                                        "Claims by State (Top 10)"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2412,
                                                    columnNumber: 17
                                                }, this),
                                                filteredData.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$no$2d$axes$2d$column$2d$increasing$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart$3e$__["BarChart"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2419,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No data available"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2420,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm",
                                                                children: "Load some claims data to see the chart"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2421,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2418,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2417,
                                                    columnNumber: 19
                                                }, this) : getStateDistribution().length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
                                                    width: "100%",
                                                    height: 300,
                                                    children: (()=>{
                                                        const stateData = getStateDistribution();
                                                        console.log('=== Rendering State Bar Chart ===');
                                                        console.log('State data:', stateData);
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$BarChart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BarChart"], {
                                                            data: stateData,
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CartesianGrid"], {
                                                                    strokeDasharray: "3 3"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2432,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["XAxis"], {
                                                                    dataKey: "state",
                                                                    angle: -45,
                                                                    textAnchor: "end",
                                                                    height: 80,
                                                                    fontSize: 12
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2433,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["YAxis"], {}, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2440,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Tooltip"], {
                                                                    labelFormatter: (label)=>{
                                                                        var _stateData_find;
                                                                        return ((_stateData_find = stateData.find((d)=>d.state === label)) === null || _stateData_find === void 0 ? void 0 : _stateData_find.fullState) || label;
                                                                    }
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2441,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Bar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Bar"], {
                                                                    dataKey: "count",
                                                                    fill: "#3B82F6"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2444,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, filteredData.length, true, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2431,
                                                            columnNumber: 25
                                                        }, this);
                                                    })()
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2425,
                                                    columnNumber: 19
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$no$2d$axes$2d$column$2d$increasing$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart$3e$__["BarChart"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2452,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No state data found"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2453,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm",
                                                                children: "Check console for debugging info"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2454,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2451,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2450,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                            lineNumber: 2411,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-white p-6 rounded-lg border border-gray-200",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-lg font-semibold text-gray-900 mb-4 flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$no$2d$axes$2d$column$2d$increasing$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart$3e$__["BarChart"], {
                                                            className: "w-5 h-5 mr-2 text-indigo-600"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2463,
                                                            columnNumber: 19
                                                        }, this),
                                                        "Claims by District (Top 15)"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2462,
                                                    columnNumber: 17
                                                }, this),
                                                filteredData.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$no$2d$axes$2d$column$2d$increasing$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart$3e$__["BarChart"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2469,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No data available"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2470,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm",
                                                                children: "Load some claims data to see the chart"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2471,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2468,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2467,
                                                    columnNumber: 19
                                                }, this) : getDistrictDistribution().length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
                                                    width: "100%",
                                                    height: 300,
                                                    children: (()=>{
                                                        const districtData = getDistrictDistribution();
                                                        console.log('=== Rendering District Bar Chart ===');
                                                        console.log('District data:', districtData);
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$BarChart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BarChart"], {
                                                            data: districtData,
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CartesianGrid"], {
                                                                    strokeDasharray: "3 3"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2485,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["XAxis"], {
                                                                    dataKey: "district",
                                                                    angle: -45,
                                                                    textAnchor: "end",
                                                                    height: 80,
                                                                    fontSize: 11
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2486,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["YAxis"], {}, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2493,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Tooltip"], {
                                                                    labelFormatter: (label)=>{
                                                                        var _districtData_find;
                                                                        return ((_districtData_find = districtData.find((d)=>d.district === label)) === null || _districtData_find === void 0 ? void 0 : _districtData_find.fullDistrict) || label;
                                                                    }
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2494,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Bar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Bar"], {
                                                                    dataKey: "count",
                                                                    fill: "#8B5CF6"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2497,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, filteredData.length, true, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2481,
                                                            columnNumber: 25
                                                        }, this);
                                                    })()
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2475,
                                                    columnNumber: 19
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$no$2d$axes$2d$column$2d$increasing$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart$3e$__["BarChart"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2505,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No district data found"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2506,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm",
                                                                children: "Check console for debugging info"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2507,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2504,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2503,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                            lineNumber: 2461,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-white p-6 rounded-lg border border-gray-200",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-lg font-semibold text-gray-900 mb-4 flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$line$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LineChart$3e$__["LineChart"], {
                                                            className: "w-5 h-5 mr-2 text-cyan-600"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2516,
                                                            columnNumber: 19
                                                        }, this),
                                                        "Claims Over Time (Last 12 Months)"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2515,
                                                    columnNumber: 17
                                                }, this),
                                                filteredData.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$line$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LineChart$3e$__["LineChart"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2522,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No data available"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2523,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm",
                                                                children: "Load some claims data to see the chart"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2524,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2521,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2520,
                                                    columnNumber: 19
                                                }, this) : getMonthlyTrends().length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
                                                    width: "100%",
                                                    height: 300,
                                                    children: (()=>{
                                                        const trendsData = getMonthlyTrends();
                                                        console.log('=== Rendering Monthly Trends Line Chart ===');
                                                        console.log('Trends data:', trendsData);
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$LineChart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LineChart"], {
                                                            data: trendsData,
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CartesianGrid"], {
                                                                    strokeDasharray: "3 3"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2535,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["XAxis"], {
                                                                    dataKey: "month",
                                                                    fontSize: 12
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2536,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["YAxis"], {}, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2537,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Tooltip"], {}, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2538,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Line$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Line"], {
                                                                    type: "monotone",
                                                                    dataKey: "claims",
                                                                    stroke: "#06B6D4",
                                                                    strokeWidth: 3,
                                                                    dot: {
                                                                        fill: '#06B6D4',
                                                                        strokeWidth: 2,
                                                                        r: 4
                                                                    }
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2539,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, filteredData.length, true, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2534,
                                                            columnNumber: 25
                                                        }, this);
                                                    })()
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2528,
                                                    columnNumber: 19
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$line$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LineChart$3e$__["LineChart"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2553,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No date data found"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2554,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm",
                                                                children: "Claims may not have valid application dates"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2555,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2552,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2551,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                            lineNumber: 2514,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-white p-6 rounded-lg border border-gray-200",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-lg font-semibold text-gray-900 mb-4 flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"], {
                                                            className: "w-5 h-5 mr-2 text-orange-600"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2564,
                                                            columnNumber: 19
                                                        }, this),
                                                        "Land Area Distribution"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2563,
                                                    columnNumber: 17
                                                }, this),
                                                filteredData.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2570,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No data available"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2571,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm",
                                                                children: "Load some claims data to see the chart"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2572,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2569,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2568,
                                                    columnNumber: 19
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
                                                    width: "100%",
                                                    height: 300,
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$BarChart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BarChart"], {
                                                        data: getLandAreaDistribution(),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CartesianGrid"], {
                                                                strokeDasharray: "3 3"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2578,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["XAxis"], {
                                                                dataKey: "range",
                                                                fontSize: 12
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2579,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["YAxis"], {}, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2580,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Tooltip"], {}, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2581,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Bar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Bar"], {
                                                                dataKey: "count",
                                                                fill: "#F59E0B"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2582,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2577,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2576,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                            lineNumber: 2562,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-white p-6 rounded-lg border border-gray-200",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-lg font-semibold text-gray-900 mb-4 flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                            className: "w-5 h-5 mr-2 text-pink-600"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2591,
                                                            columnNumber: 19
                                                        }, this),
                                                        "Form Type Distribution"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2590,
                                                    columnNumber: 17
                                                }, this),
                                                filteredData.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2597,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No data available"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2598,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm",
                                                                children: "Load some claims data to see the chart"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2599,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2596,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2595,
                                                    columnNumber: 19
                                                }, this) : getFormTypeDistribution().length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
                                                    width: "100%",
                                                    height: 300,
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$PieChart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PieChart"], {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$polar$2f$Pie$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Pie"], {
                                                                data: getFormTypeDistribution(),
                                                                cx: "50%",
                                                                cy: "50%",
                                                                labelLine: false,
                                                                label: (param)=>{
                                                                    let { name, value } = param;
                                                                    return "".concat(name, ": ").concat(value);
                                                                },
                                                                outerRadius: 80,
                                                                fill: "#8884d8",
                                                                dataKey: "value",
                                                                children: getFormTypeDistribution().map((entry, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Cell$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Cell"], {
                                                                        fill: CHART_COLORS[index % CHART_COLORS.length]
                                                                    }, "cell-".concat(index), false, {
                                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                        lineNumber: 2616,
                                                                        columnNumber: 27
                                                                    }, this))
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2605,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Tooltip"], {}, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2619,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2604,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2603,
                                                    columnNumber: 19
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2625,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No form type data found"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2626,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm",
                                                                children: "Check console for debugging info"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2627,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2624,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2623,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                            lineNumber: 2589,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-white p-6 rounded-lg border border-gray-200 lg:col-span-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-lg font-semibold text-gray-900 mb-4 flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                                                            className: "w-5 h-5 mr-2 text-teal-600"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2636,
                                                            columnNumber: 19
                                                        }, this),
                                                        "Scheduled Tribe Distribution (Top 10)"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2635,
                                                    columnNumber: 17
                                                }, this),
                                                filteredData.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2642,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No data available"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2643,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm",
                                                                children: "Load some claims data to see the chart"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2644,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2641,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2640,
                                                    columnNumber: 19
                                                }, this) : getTribeDistribution().length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
                                                    width: "100%",
                                                    height: 300,
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$BarChart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BarChart"], {
                                                        data: getTribeDistribution(),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CartesianGrid"], {
                                                                strokeDasharray: "3 3"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2650,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["XAxis"], {
                                                                dataKey: "tribe",
                                                                angle: -45,
                                                                textAnchor: "end",
                                                                height: 80,
                                                                fontSize: 12
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2651,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["YAxis"], {}, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2658,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Tooltip"], {
                                                                labelFormatter: (label)=>{
                                                                    var _getTribeDistribution_find;
                                                                    return ((_getTribeDistribution_find = getTribeDistribution().find((d)=>d.tribe === label)) === null || _getTribeDistribution_find === void 0 ? void 0 : _getTribeDistribution_find.fullTribe) || label;
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2659,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Bar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Bar"], {
                                                                dataKey: "count",
                                                                fill: "#14B8A6"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2662,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2649,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2648,
                                                    columnNumber: 19
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2668,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No tribe data found"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2669,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm",
                                                                children: "Check console for debugging info"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2670,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2667,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2666,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                            lineNumber: 2634,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-white p-6 rounded-lg border border-gray-200 lg:col-span-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-lg font-semibold text-gray-900 mb-4 flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
                                                            className: "w-5 h-5 mr-2 text-emerald-600"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2679,
                                                            columnNumber: 19
                                                        }, this),
                                                        "Claims Trend Analysis"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2678,
                                                    columnNumber: 17
                                                }, this),
                                                filteredData.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2685,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No data available"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2686,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm",
                                                                children: "Load some claims data to see the chart"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2687,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2684,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2683,
                                                    columnNumber: 19
                                                }, this) : getMonthlyTrends().length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
                                                    width: "100%",
                                                    height: 300,
                                                    children: (()=>{
                                                        const trendsData = getMonthlyTrends();
                                                        console.log('=== Rendering Monthly Trends Area Chart ===');
                                                        console.log('Trends data:', trendsData);
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$AreaChart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AreaChart"], {
                                                            data: trendsData,
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CartesianGrid"], {
                                                                    strokeDasharray: "3 3"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2698,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["XAxis"], {
                                                                    dataKey: "month",
                                                                    fontSize: 12
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2699,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["YAxis"], {}, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2700,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Tooltip"], {}, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2701,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Area$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Area"], {
                                                                    type: "monotone",
                                                                    dataKey: "claims",
                                                                    stroke: "#10B981",
                                                                    fill: "#10B981",
                                                                    fillOpacity: 0.3
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2702,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, filteredData.length, true, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2697,
                                                            columnNumber: 25
                                                        }, this);
                                                    })()
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2691,
                                                    columnNumber: 19
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2716,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No trend data available"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2717,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm",
                                                                children: "Claims may not have valid dates"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2718,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                        lineNumber: 2715,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2714,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                            lineNumber: 2677,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                    lineNumber: 2363,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                            lineNumber: 2302,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                        lineNumber: 2301,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                lineNumber: 2103,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Footer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                lineNumber: 2727,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/access-portal/fra-atlas/page.js",
        lineNumber: 1968,
        columnNumber: 5
    }, this);
}
_s(FRAAtlasDashboard, "HUxEZaTpxhFHPdJT84Rnsc9mipQ=");
_c = FRAAtlasDashboard;
var _c;
__turbopack_context__.k.register(_c, "FRAAtlasDashboard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_dfe73a1c._.js.map