module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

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
"[project]/components/Footer.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Footer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/styled-jsx/style.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/phone.js [app-ssr] (ecmascript) <export default as Phone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mail.js [app-ssr] (ecmascript) <export default as Mail>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.js [app-ssr] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.js [app-ssr] (ecmascript) <export default as Star>");
"use client";
;
;
;
;
// Custom Button component
function Button({ children, size, variant, className, style, ...props }) {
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
// Custom Input component
function Input({ className, style, ...props }) {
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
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
function Footer() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        style: {
            backgroundColor: 'black',
            color: '#E5E5E5'
        },
        className: "jsx-2438ecaf79732c84",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    maxWidth: '1200px',
                    margin: '0 auto',
                    padding: '3rem 1rem'
                },
                className: "jsx-2438ecaf79732c84",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                            gap: '2rem',
                            marginBottom: '2rem'
                        },
                        className: "jsx-2438ecaf79732c84",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-2438ecaf79732c84",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.75rem',
                                            marginBottom: '1rem'
                                        },
                                        className: "jsx-2438ecaf79732c84",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-2438ecaf79732c84" + " " + "h-10 w-10 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-lg",
                                                children: "TC"
                                            }, void 0, false, {
                                                fileName: "[project]/components/Footer.jsx",
                                                lineNumber: 165,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-2438ecaf79732c84",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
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
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                                        ].map((star)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-2438ecaf79732c84",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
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
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                                        ].map((link)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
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
                                            }, `${link.href}-${link.label}`, false, {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-2438ecaf79732c84",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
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
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                                        ].map((service)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-2438ecaf79732c84",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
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
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '0.75rem'
                                        },
                                        className: "jsx-2438ecaf79732c84",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: 'flex',
                                                    alignItems: 'flex-start',
                                                    gap: '0.75rem'
                                                },
                                                className: "jsx-2438ecaf79732c84",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__["Phone"], {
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
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-2438ecaf79732c84",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: 'flex',
                                                    alignItems: 'flex-start',
                                                    gap: '0.75rem'
                                                },
                                                className: "jsx-2438ecaf79732c84",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"], {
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
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-2438ecaf79732c84",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: 'flex',
                                                    alignItems: 'flex-start',
                                                    gap: '0.75rem'
                                                },
                                                className: "jsx-2438ecaf79732c84",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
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
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-2438ecaf79732c84",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            borderTop: '1px solid rgba(229, 229, 229, 0.2)',
                            marginTop: '2rem',
                            paddingTop: '2rem'
                        },
                        className: "jsx-2438ecaf79732c84",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                alignItems: 'flex-start',
                                gap: '1rem'
                            },
                            className: "jsx-2438ecaf79732c84" + " " + "newsletter-container",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        flex: 1
                                    },
                                    className: "jsx-2438ecaf79732c84",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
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
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        display: 'flex',
                                        gap: '0.5rem',
                                        width: '100%',
                                        maxWidth: '400px'
                                    },
                                    className: "jsx-2438ecaf79732c84",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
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
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/contact",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Button, {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            borderTop: '1px solid rgba(229, 229, 229, 0.2)',
                            marginTop: '2rem',
                            paddingTop: '2rem',
                            textAlign: 'center'
                        },
                        className: "jsx-2438ecaf79732c84",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                id: "2438ecaf79732c84",
                children: "@media (width>=768px){.newsletter-container.jsx-2438ecaf79732c84{flex-direction:row!important;align-items:center!important}}@media (width<=640px){.newsletter-container.jsx-2438ecaf79732c84>div.jsx-2438ecaf79732c84:last-child{flex-direction:column;width:100%!important;max-width:none!important}.newsletter-container.jsx-2438ecaf79732c84>div.jsx-2438ecaf79732c84:last-child input.jsx-2438ecaf79732c84{min-width:100%!important}}"
            }, void 0, false, void 0, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Footer.jsx",
        lineNumber: 134,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/access-portal/fra-atlas/page.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FRAAtlasDashboard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$funnel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Filter$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/funnel.js [app-ssr] (ecmascript) <export default as Filter>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/users.js [app-ssr] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-text.js [app-ssr] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check-big.js [app-ssr] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clock.js [app-ssr] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-x.js [app-ssr] (ecmascript) <export default as XCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chart-column.js [app-ssr] (ecmascript) <export default as BarChart3>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layers.js [app-ssr] (ecmascript) <export default as Layers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/database.js [app-ssr] (ecmascript) <export default as Database>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trending-up.js [app-ssr] (ecmascript) <export default as TrendingUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$pie$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__PieChart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chart-pie.js [app-ssr] (ecmascript) <export default as PieChart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$no$2d$axes$2d$column$2d$increasing$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chart-no-axes-column-increasing.js [app-ssr] (ecmascript) <export default as BarChart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$line$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LineChart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chart-line.js [app-ssr] (ecmascript) <export default as LineChart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/activity.js [app-ssr] (ecmascript) <export default as Activity>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/phone.js [app-ssr] (ecmascript) <export default as Phone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/menu.js [app-ssr] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/log-out.js [app-ssr] (ecmascript) <export default as LogOut>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$BarChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/chart/BarChart.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Bar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/Bar.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/XAxis.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/YAxis.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/CartesianGrid.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/component/Tooltip.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/component/ResponsiveContainer.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$PieChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/chart/PieChart.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$polar$2f$Pie$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/polar/Pie.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Cell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/component/Cell.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$LineChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/chart/LineChart.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Line$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/Line.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Area$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/Area.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$AreaChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/chart/AreaChart.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Footer$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Footer.jsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
function FRAAtlasDashboard() {
    const [fraData, setFraData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [filteredData, setFilteredData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [mapLoading, setMapLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isMenuOpen, setIsMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    // Filter states
    const [filters, setFilters] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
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
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        fetchFRAData();
    }, []);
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
                console.log('Data loaded successfully, length:', result.data.length);
                console.log('Sample data item:', result.data[0]);
                console.log('Data structure check:');
                console.log('- claim_status:', result.data[0]?.claim_status);
                console.log('- district:', result.data[0]?.district);
                console.log('- state:', result.data[0]?.state);
                console.log('- application_date:', result.data[0]?.application_date);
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
                    filtered = filtered.filter((item)=>item[dataField]?.toLowerCase().includes(filters[key].toLowerCase()));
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
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        applyFilters();
    }, [
        filters,
        fraData
    ]);
    const getStatusColor = (status)=>{
        switch(status?.toLowerCase()){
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
        switch(status?.toLowerCase()){
            case 'approved':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                    className: "w-4 h-4"
                }, void 0, false, {
                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                    lineNumber: 188,
                    columnNumber: 31
                }, this);
            case 'pending':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                    className: "w-4 h-4"
                }, void 0, false, {
                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                    lineNumber: 189,
                    columnNumber: 30
                }, this);
            case 'rejected':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
                    className: "w-4 h-4"
                }, void 0, false, {
                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                    lineNumber: 190,
                    columnNumber: 31
                }, this);
            default:
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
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
        const result = Object.entries(statusCounts).map(([status, count])=>({
                name: status.charAt(0).toUpperCase() + status.slice(1),
                value: count,
                percentage: (count / filteredData.length * 100).toFixed(1)
            }));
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
        const result = Object.entries(stateCounts).sort(([, a], [, b])=>b - a).slice(0, 10).map(([state, count])=>({
                state: state.length > 15 ? state.substring(0, 15) + '...' : state,
                fullState: state,
                count
            }));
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
        const result = Object.entries(districtCounts).sort(([, a], [, b])=>b - a).slice(0, 15).map(([district, count])=>({
                district: district.length > 20 ? district.substring(0, 20) + '...' : district,
                fullDistrict: district,
                count
            }));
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
            const monthYear = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            acc[monthYear] = (acc[monthYear] || 0) + 1;
            return acc;
        }, {});
        console.log('Monthly data after parsing:', monthlyData);
        const result = Object.entries(monthlyData).sort(([a], [b])=>a.localeCompare(b)).slice(-12) // Last 12 months
        .map(([month, count])=>({
                month: new Date(month + '-01').toLocaleDateString('en-US', {
                    month: 'short',
                    year: 'numeric'
                }),
                claims: count
            }));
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
        const result = Object.entries(formCounts).map(([form, count])=>({
                name: form,
                value: count
            }));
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
        const result = Object.entries(tribeCounts).sort(([, a], [, b])=>b - a).slice(0, 10).map(([tribe, count])=>({
                tribe: tribe.length > 20 ? tribe.substring(0, 20) + '...' : tribe,
                fullTribe: tribe,
                count
            }));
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
        const mapData = filteredData.filter((claim)=>claim.latitude && claim.longitude).map((claim)=>({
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
                familyMembers: claim.family_members?.length || 0,
                applicationDate: claim.application_date,
                processedBy: claim.processed_by,
                processingDate: claim.processing_date
            }));
        return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8" />
        <title>FRA Claims Atlas - Interactive Map</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
        <link rel="stylesheet" href="https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.css" />
        <link rel="stylesheet" href="https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.Default.css" />
        <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
        <script src="https://unpkg.com/leaflet.markercluster@1.5.3/dist/leaflet.markercluster.js"></script>
        <script src="https://d3js.org/d3.v7.min.js"></script>
        <style>
          .custom-popup {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            max-width: 300px;
          }
          .popup-header {
            font-size: 16px;
            font-weight: bold;
            color: #2d3748;
            margin-bottom: 8px;
            border-bottom: 2px solid #e2e8f0;
            padding-bottom: 4px;
          }
          .popup-content {
            font-size: 13px;
            line-height: 1.4;
          }
          .status-approved { color: #38a169; font-weight: bold; }
          .status-pending { color: #d69e2e; font-weight: bold; }
          .status-rejected { color: #e53e3e; font-weight: bold; }
          .land-area {
            background: #f7fafc;
            padding: 6px;
            border-radius: 4px;
            margin: 4px 0;
            border-left: 3px solid #4a5568;
          }
          .custom-cluster-icon {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            text-align: center;
            line-height: 1;
          }
          .leaflet-interactive {
            cursor: pointer !important;
          }
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          .land-segmentation-overlay {
            pointer-events: auto !important;
            cursor: pointer !important;
          }
          .land-segmentation-overlay img {
            transition: all 0.3s ease;
          }
          .land-segmentation-overlay:hover img {
            opacity: 0.8 !important;
          }
        </style>
      </head>
      <body style="margin: 0; padding: 0;">
        <div id="map" style="height: 100vh; width: 100%;"></div>

        <!-- Water Detection Loading Indicator -->
        <div id="waterDetectionLoading" style="position: absolute; top: 20px; right: 20px; background: rgba(255,255,255,0.9); padding: 10px 15px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); display: none; z-index: 1000; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; font-size: 14px;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <div style="width: 16px; height: 16px; border: 2px solid #007bff; border-top: 2px solid transparent; border-radius: 50%; animation: spin 1s linear infinite;"></div>
            <span>Detecting water bodies...</span>
          </div>
        </div>

        <!-- Land Detection Loading Indicator -->
        <div id="landDetectionLoading" style="position: absolute; top: 20px; right: 220px; background: rgba(255,255,255,0.9); padding: 10px 15px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); display: none; z-index: 1000; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; font-size: 14px;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <div style="width: 16px; height: 16px; border: 2px solid #28a745; border-top: 2px solid transparent; border-radius: 50%; animation: spin 1s linear infinite;"></div>
            <span>Detecting land segments...</span>
          </div>
        </div>

        <!-- Water Detection Status (hidden element for status updates) -->
        <div id="waterDetectionStatus" style="display: none;"></div>

        <!-- Land Detection Status (hidden element for status updates) -->
        <div id="landDetectionStatus" style="display: none;"></div>

        <!-- Test Button for Water Detection -->
        <button id="testWaterDetection" style="position: absolute; top: 80px; right: 20px; background: #28a745; color: white; border: none; padding: 8px 12px; border-radius: 6px; cursor: pointer; font-size: 12px; z-index: 1000; box-shadow: 0 2px 8px rgba(0,0,0,0.2);">
          🔍 Detect Water (YOLO)
        </button>

        <!-- Test Button for Land Detection -->
        <button id="testLandDetection" style="position: absolute; top: 110px; right: 20px; background: #ffc107; color: black; border: none; padding: 8px 12px; border-radius: 6px; cursor: pointer; font-size: 12px; z-index: 1000; box-shadow: 0 2px 8px rgba(0,0,0,0.2);">
          🌾 Detect Land (YOLO)
        </button>

        <!-- Choropleth Controls Panel -->
        <div id="choroplethControls" style="position: absolute; top: 140px; right: 20px; background: white; border: 2px solid #4a5568; border-radius: 8px; padding: 15px; z-index: 1000; box-shadow: 0 4px 12px rgba(0,0,0,0.3); display: none; min-width: 280px;">
          <div style="margin-bottom: 12px; text-align: center; font-weight: bold; color: #2d3748; font-size: 14px;">🗺️ Choropleth Controls</div>
          
          <!-- State Selector -->
          <div style="margin-bottom: 10px;">
            <label style="display: block; font-size: 12px; font-weight: bold; color: #4a5568; margin-bottom: 4px;">State:</label>
            <select id="choroplethState" style="width: 100%; padding: 6px 8px; border: 1px solid #cbd5e0; border-radius: 4px; font-size: 12px; background: white;">
              <option value="Show_All" selected>Show All States</option>
              <option value="Madhya_Pradhesh">Madhya Pradesh</option>
              <option value="Odisha">Odisha</option>
              <option value="Tripura">Tripura</option>
              <option value="Telangana">Telangana</option>
            </select>
          </div>
          
          <!-- Data Type Selector -->
          <div style="margin-bottom: 10px;">
            <label style="display: block; font-size: 12px; font-weight: bold; color: #4a5568; margin-bottom: 4px;">Data Type:</label>
            <select id="choroplethDataType" style="width: 100%; padding: 6px 8px; border: 1px solid #cbd5e0; border-radius: 4px; font-size: 12px; background: white;">
              <option value="forest_cover_percent" selected>🌲 Forest Cover</option>
              <option value="agricultural_land">🌾 Agricultural Land</option>
              <option value="water_bodies">💧 Water Bodies</option>
              <option value="homesteads">🏠 Homesteads</option>
            </select>
          </div>

          <!-- Map Style Selector - Hidden in choropleth mode -->
          <div id="mapStyleContainer" style="margin-bottom: 10px; display: none;">
            <label style="display: block; font-size: 12px; font-weight: bold; color: #4a5568; margin-bottom: 4px;">Map Style:</label>
            <select id="choroplethMapStyle" style="width: 100%; padding: 6px 8px; border: 1px solid #cbd5e0; border-radius: 4px; font-size: 12px; background: white;">
              <option value="standard" selected>🗺️ Standard</option>
              <option value="satellite">🛰️ Satellite</option>
              <option value="light">🧭 Light</option>
              <option value="terrain">🏞️ Terrain</option>
              <option value="monochrome">📰 Monochrome</option>
            </select>
          </div>

          <!-- Density Legend -->
          <div id="densityLegend" style="margin-bottom: 10px;">
            <label style="display: block; font-size: 12px; font-weight: bold; color: #4a5568; margin-bottom: 4px;" id="densityLegendTitle">Data Density:</label>
            <div id="densityGradient" style="background: linear-gradient(to right, #f0f0f0 0%, #228B22 100%); height: 20px; border-radius: 4px; border: 1px solid #cbd5e0; position: relative;">
              <div style="position: absolute; left: 2px; top: 2px; font-size: 10px; color: white; text-shadow: 1px 1px 1px rgba(0,0,0,0.7);">Low</div>
              <div style="position: absolute; right: 2px; top: 2px; font-size: 10px; color: white; text-shadow: 1px 1px 1px rgba(0,0,0,0.7);">High</div>
            </div>
            <div style="font-size: 10px; color: #666; margin-top: 4px; text-align: center;" id="legendRange">Loading...</div>
          </div>
          
          <!-- Close Button -->
          <button id="closeChoroplethControls" style="width: 100%; padding: 6px 8px; background: #e53e3e; color: white; border: none; border-radius: 4px; font-size: 12px; cursor: pointer; margin-top: 8px;">Close Choropleth</button>
        </div>

        <!-- Choropleth Toggle Button -->
        <button id="choroplethToggle" style="position: absolute; top: 140px; right: 20px; background: #6366f1; color: white; border: none; padding: 8px 12px; border-radius: 6px; cursor: pointer; font-size: 12px; z-index: 1000; box-shadow: 0 2px 8px rgba(0,0,0,0.2); display: block;">
          🗺️ Toggle Choropleth
        </button>

        <script>
          var map = L.map('map').setView([22.5, 77.5], 5);

          // Dynamic cluster configuration based on zoom level
          function getClusterRadius(zoom) {
            if (zoom <= 6) return 120;      // State level - Large clusters
            if (zoom <= 8) return 80;       // Regional level - Medium clusters
            if (zoom <= 10) return 60;      // District level - Smaller clusters
            if (zoom <= 12) return 40;      // Sub-district - Very small clusters
            if (zoom <= 14) return 25;      // Village level - Minimal clustering
            if (zoom <= 15) return 15;      // Individual level - Almost no clustering
            return 10;                      // Zoom 16+ - Complete separation
          }

          // Smart cluster icon creation based on cluster size
          function createClusterIcon(cluster) {
            var childCount = cluster.getChildCount();
            var zoom = map.getZoom();

            // Determine cluster size category
            var size, color, fontSize;
            if (childCount < 5) {
              size = 30; color = '#10B981'; fontSize = '12px'; // Small - Green
            } else if (childCount < 15) {
              size = 40; color = '#3B82F6'; fontSize = '14px'; // Medium - Blue
            } else if (childCount < 50) {
              size = 50; color = '#F59E0B'; fontSize = '16px'; // Large - Orange
            } else {
              size = 60; color = '#EF4444'; fontSize = '18px'; // Extra-large - Red
            }

            // Scale size based on zoom level for better visibility
            var zoomScale = Math.max(0.7, Math.min(1.3, zoom / 10));
            size = Math.round(size * zoomScale);
            fontSize = Math.round(parseInt(fontSize) * zoomScale) + 'px';

            return new L.DivIcon({
              html: '<div style="background-color: ' + color + '; border: 3px solid white; border-radius: 50%; width: ' + size + 'px; height: ' + size + 'px; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 8px rgba(0,0,0,0.3); font-weight: bold; color: white; font-size: ' + fontSize + ';">' + childCount + '</div>',
              className: 'custom-cluster-icon',
              iconSize: new L.Point(size, size),
              iconAnchor: new L.Point(size/2, size/2)
            });
          }

          // Create layer groups for better control
          var landBoundaries = L.layerGroup();
          var markers = L.markerClusterGroup({
            chunkedLoading: true,
            chunkInterval: 200,
            chunkDelay: 50,
            maxClusterRadius: getClusterRadius(map.getZoom()),
            spiderfyOnMaxZoom: true,
            showCoverageOnHover: true,
            zoomToBoundsOnClick: true,
            removeOutsideVisibleBounds: true,
            animate: true,
            animateAddingMarkers: true,
            iconCreateFunction: createClusterIcon,
            spiderfyDistanceMultiplier: 1.5
          });

          // Water Detection System Variables
          var waterDetectionActive = false;
          var waterMarkers = L.layerGroup();
          var waterPolygons = L.layerGroup();
          var currentWaterDetections = [];
          var detectionTimeout = null;
          var lastDetectionBounds = null;
          var detectionDebounceTime = 1000; // 1 second debounce

          // Land Detection System Variables
          var landDetectionActive = false;
          var landMarkers = L.layerGroup();
          var landPolygons = L.layerGroup();
          var currentLandDetections = [];
          var landDetectionTimeout = null;
          var lastLandDetectionBounds = null;
          var landDetectionDebounceTime = 1000; // 1 second debounce

          // Choropleth System Variables - INITIAL STATE: IMAGERY WITH FRA CLAIMS
          var choroplethActive = false; // START WITH IMAGERY MODE (SATELLITE + FRA CLAIMS)
          var choroplethLayer = null;
          var choroplethIframe = null;
          var currentDataType = 'forest_cover_percent';
          var currentState = 'Show_All';
          var currentMapStyle = 'satellite'; // Start with satellite imagery
          var choroplethDataTypes = ['forest_cover_percent', 'agricultural_land', 'water_bodies', 'homesteads'];
          var baseLayersMap = {};
          var satelliteLayer = null;
          var osmLayer = null;

          // Create base layers
          osmLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors | FRA Claims Atlas'
          });

          satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
            attribution: '© Esri Satellite | FRA Claims Atlas'
          });

          // Start with satellite imagery to show FRA claims perfectly
          satelliteLayer.addTo(map);

          // Choropleth Functions - Simple overlay on existing imagery map
          function toggleChoropleth() {
            choroplethActive = !choroplethActive;
            var toggleBtn = document.getElementById('choroplethToggle');
            var controlsPanel = document.getElementById('choroplethControls');

            if (choroplethActive) {
              // SHOW CHOROPLETH OVERLAY
              toggleBtn.innerHTML = '❌ Hide Choropleth';
              toggleBtn.style.background = '#dc2626';
              controlsPanel.style.display = 'block'; // Show controls panel

              // Load choropleth data for the selected state only
              loadChoroplethOverlay(currentDataType, currentState);

              console.log('🗺️ Showing CHOROPLETH for state:', currentState);
            } else {
              // COMPLETELY HIDE CHOROPLETH
              toggleBtn.innerHTML = '🗺️ Toggle Choropleth';
              toggleBtn.style.background = '#6366f1';
              controlsPanel.style.display = 'none'; // Hide controls panel

              // Use the robust cleanup function
              clearAllChoroplethLayers();

              console.log('🛰️ Choropleth mode OFF - back to satellite + FRA claims only');
            }
          }

          // Function to load choropleth data for all states - Sequential loading
          function loadAllStatesChoropleth(dataType, loadingDiv) {
            var allStates = ['Madhya_Pradhesh', 'Odisha', 'Tripura', 'Telangana'];
            var allFeatures = [];
            var columnName = null;
            var currentStateIndex = 0;

            console.log('🔄 Loading choropleth for all states:', allStates);

            function loadNextState() {
              if (currentStateIndex >= allStates.length) {
                // All states processed
                console.log('🎯 All states processed! Total features:', allFeatures.length);
                if (allFeatures.length > 0) {
                  var combinedGeoJSON = {
                    type: 'FeatureCollection',
                    features: allFeatures
                  };
                  addChoroplethToMap(combinedGeoJSON, columnName, dataType, loadingDiv);
                } else {
                  if (loadingDiv.parentNode) {
                    loadingDiv.parentNode.removeChild(loadingDiv);
                  }
                  alert('No choropleth data found for any states.');
                }
                return;
              }

              var stateName = allStates[currentStateIndex];
              var apiUrl = 'http://localhost:5005/api/choropleth/' + stateName + '/' + dataType;
              console.log('📡 Fetching data for state:', stateName, 'from:', apiUrl);

              fetch(apiUrl)
                .then(response => {
                  if (!response.ok) {
                    throw new Error('HTTP ' + response.status + ' for ' + stateName);
                  }
                  return response.json();
                })
                .then(data => {
                  console.log('✅ Data received for', stateName, ':', {
                    hasGeojson: !!data.geojson,
                    featureCount: data.geojson ? data.geojson.features.length : 0,
                    columnName: data.column_name
                  });

                  if (data.geojson && data.geojson.features && data.geojson.features.length > 0) {
                    // Store column name from first successful load
                    if (!columnName) {
                      columnName = data.column_name;
                    }

                    // Add state name to each feature
                    data.geojson.features.forEach(function(feature) {
                      feature.properties.state_name = stateName.replace('_', ' ');
                    });
                    allFeatures = allFeatures.concat(data.geojson.features);
                    console.log('📊 Added', data.geojson.features.length, 'features from', stateName, '- Total so far:', allFeatures.length);
                  } else {
                    console.warn('⚠️ No features found for state:', stateName);
                  }

                  currentStateIndex++;
                  loadNextState(); // Load next state
                })
                .catch(error => {
                  console.error('❌ Error loading data for', stateName, ':', error);
                  currentStateIndex++;
                  loadNextState(); // Continue with next state even if this one failed
                });
            }

            loadNextState(); // Start loading
          }

          // Function to add choropleth layer to map
          function addChoroplethToMap(geojsonData, columnName, dataType, loadingDiv) {
            // Calculate data range for proper color scaling
            var values = [];
            geojsonData.features.forEach(function(feature) {
              var value = feature.properties[columnName];
              if (value !== null && value !== undefined && !isNaN(value)) {
                values.push(parseFloat(value));
              }
            });

            var minValue = Math.min(...values);
            var maxValue = Math.max(...values);

            // Calculate quantiles for better color distribution
            values.sort(function(a, b) { return a - b; });
            var quantiles = [];
            for (var i = 0; i <= 8; i++) {
              var index = Math.floor((i / 8) * (values.length - 1));
              quantiles.push(values[index]);
            }

            console.log('📊 Data analysis for', dataType, ':', {
              minValue: minValue,
              maxValue: maxValue,
              range: maxValue - minValue,
              valueCount: values.length,
              quantiles: quantiles,
              sampleValues: values.slice(0, 10)
            });

            // Update density legend with proper data type and range
            updateDensityLegend(dataType, minValue, maxValue);

            // Color scales for each data type with enhanced contrast
            var colorScales = {
              'forest_cover_percent': ['#f0fdf4', '#dcfce7', '#bbf7d0', '#86efac', '#4ade80', '#22c55e', '#16a34a', '#15803d', '#14532d'],
              'agricultural_land': ['#fffbeb', '#fef3c7', '#fed7aa', '#fdba74', '#fb923c', '#f97316', '#ea580c', '#c2410c', '#9a3412'],
              'water_bodies': ['#f8fafc', '#e2e8f0', '#cbd5e1', '#94a3b8', '#64748b', '#475569', '#334155', '#1e293b', '#0f172a'],
              'homesteads': ['#fdf2f8', '#fce7f3', '#fbcfe8', '#f9a8d4', '#f472b6', '#ec4899', '#db2777', '#be185d', '#9d174d']
            };

            function getColorForValue(value, dataType, min, max, quantiles) {
              var colors = colorScales[dataType] || colorScales['water_bodies'];
              if (max === min) return colors[4]; // Middle color if no variation

              // Use quantile-based mapping for better distribution
              var colorIndex = 0;
              for (var i = 0; i < quantiles.length - 1; i++) {
                if (value >= quantiles[i]) {
                  colorIndex = i;
                }
              }

              // Ensure we don't exceed color array bounds
              colorIndex = Math.max(0, Math.min(colors.length - 1, colorIndex));

              console.log('🎨 Quantile color mapping:', {
                value: value,
                dataType: dataType,
                quantiles: quantiles,
                colorIndex: colorIndex,
                color: colors[colorIndex]
              });

              return colors[colorIndex];
            }

            // Add choropleth layer to existing map
            choroplethLayer = L.geoJSON(geojsonData, {
              style: function(feature) {
                var value = feature.properties[columnName];
                if (value === null || value === undefined || isNaN(value)) {
                  return {
                    fillColor: '#cccccc',
                    weight: 2,
                    opacity: 0.8,
                    color: 'white',
                    fillOpacity: 0.5
                  };
                }

                return {
                  fillColor: getColorForValue(parseFloat(value), dataType, minValue, maxValue, quantiles),
                  weight: 2,
                  opacity: 0.8,
                  color: 'white',
                  fillOpacity: 0.8
                };
              },
              onEachFeature: function(feature, layer) {
                var value = feature.properties[columnName];
                var districtName = feature.properties.STNAME || feature.properties.district || 'Unknown';

                // Enhanced state name detection with proper formatting
                var stateNameMapping = {
                  'Madhya_Pradhesh': 'Madhya Pradesh',
                  'Odisha': 'Odisha',
                  'Tripura': 'Tripura',
                  'Telangana': 'Telangana',
                  'Show_All': 'Multi-State View'
                };

                var stateName = feature.properties.state_name ||
                               feature.properties.State ||
                               feature.properties.state ||
                               stateNameMapping[currentState] ||
                               currentState.replace('_', ' ') ||
                               'Unknown';

                console.log('🔍 Debug popup data:', {
                  district: districtName,
                  state: stateName,
                  currentState: currentState,
                  value: value,
                  allProperties: feature.properties
                });

                layer.bindPopup(
                  '<div style="font-family: Arial; padding: 10px;">' +
                  '<div style="font-weight: bold; color: #2c3e50; margin-bottom: 8px;">📍 ' + districtName + '</div>' +
                  '<div style="color: #34495e;">' +
                  '<p><strong>State:</strong> ' + stateName + '</p>' +
                  '<p><strong>Data Type:</strong> ' + dataType.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) + '</p>' +
                  '<p><strong>Value:</strong> ' + (value !== null && value !== undefined ? value.toFixed(2) + (dataType.includes('percent') ? '%' : '') : 'No data') + '</p>' +
                  '</div>' +
                  '</div>'
                );

                layer.on('mouseover', function(e) {
                  this.setStyle({
                    weight: 4,
                    opacity: 1,
                    fillOpacity: 0.9
                  });
                });

                layer.on('mouseout', function(e) {
                  this.setStyle({
                    weight: 2,
                    opacity: 0.8,
                    fillOpacity: 0.8
                  });
                });
              }
            }).addTo(map);

            if (loadingDiv.parentNode) {
              loadingDiv.parentNode.removeChild(loadingDiv);
            }

            console.log('✅ Combined choropleth overlay added to map');
          }

          // Function to update density legend based on data type and range
          function updateDensityLegend(dataType, minValue, maxValue) {
            var legendTitle = document.getElementById('densityLegendTitle');
            var densityGradient = document.getElementById('densityGradient');
            var legendRange = document.getElementById('legendRange');

            // Data type specific configurations
            var dataTypeConfig = {
              'forest_cover_percent': {
                title: '🌲 Forest Cover Density:',
                gradient: 'linear-gradient(to right, #f0fdf4 0%, #bbf7d0 25%, #22c55e 50%, #15803d 75%, #14532d 100%)',
                unit: '%',
                description: 'Forest Cover Percentage'
              },
              'water_bodies': {
                title: '💧 Water Bodies Density:',
                gradient: 'linear-gradient(to right, #f8fafc 0%, #cbd5e1 25%, #64748b 50%, #334155 75%, #0f172a 100%)',
                unit: '%',
                description: 'Water Percentage'
              },
              'agricultural_land': {
                title: '🌾 Agricultural Land Density:',
                gradient: 'linear-gradient(to right, #fffbeb 0%, #fed7aa 25%, #fb923c 50%, #ea580c 75%, #9a3412 100%)',
                unit: 'ha',
                description: 'Net Sown Area'
              },
              'homesteads': {
                title: '🏠 Homestead Density:',
                gradient: 'linear-gradient(to right, #fdf2f8 0%, #fbcfe8 25%, #f472b6 50%, #db2777 75%, #9d174d 100%)',
                unit: '/sqkm',
                description: 'Homestead Density'
              }
            };

            var config = dataTypeConfig[dataType] || dataTypeConfig['forest_cover_percent'];

            // Update legend title
            legendTitle.textContent = config.title;

            // Update gradient colors
            densityGradient.style.background = config.gradient;

            // Update range text
            var rangeText = config.description + ': ' + minValue.toFixed(1) + config.unit + ' - ' + maxValue.toFixed(1) + config.unit;
            legendRange.textContent = rangeText;

            console.log('🎨 Updated density legend for', dataType, 'with range:', minValue, '-', maxValue);
          }

          // New function: Load choropleth as overlay on existing map
          // Helper function to completely clear all choropleth layers
          function clearAllChoroplethLayers() {
            if (choroplethLayer) {
              try {
                map.removeLayer(choroplethLayer);
                console.log('✅ Removed choropleth layer from map');
              } catch (e) {
                console.warn('⚠️ Error removing choropleth layer:', e);
              }
              choroplethLayer = null;
            }

            // Remove any loading indicators
            var loadingDiv = document.getElementById('choroplethLoading');
            if (loadingDiv && loadingDiv.parentNode) {
              loadingDiv.parentNode.removeChild(loadingDiv);
              console.log('✅ Removed loading indicator');
            }
          }

          function loadChoroplethOverlay(dataType, state) {
            // COMPLETELY remove existing choropleth layer if any
            clearAllChoroplethLayers();

            console.log('🗺️ Loading choropleth overlay for state:', state, 'dataType:', dataType);

            // Show loading indicator
            var loadingDiv = document.createElement('div');
            loadingDiv.id = 'choroplethLoading';
            loadingDiv.style.cssText = 'position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); background: rgba(255,255,255,0.95); padding: 20px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.3); z-index: 2000; font-family: Arial, sans-serif; text-align: center;';
            loadingDiv.innerHTML = '<div style="font-size: 16px; margin-bottom: 10px;">🗺️ Loading Choropleth Overlay...</div><div style="font-size: 12px; color: #666;">State: ' + state.replace('_', ' ') + '<br>Data Type: ' + dataType.replace('_', ' ') + '</div>';
            document.body.appendChild(loadingDiv);

            // Use Flask API to get choropleth data
            var apiUrl;
            if (state === 'Show_All') {
              // For Show_All, we'll load each state separately and combine
              loadAllStatesChoropleth(dataType, loadingDiv);
              return;
            } else {
              apiUrl = 'http://localhost:5005/api/choropleth/' + state + '/' + dataType;
            }

            console.log('📡 Fetching choropleth data from:', apiUrl);

            fetch(apiUrl)
              .then(response => {
                if (!response.ok) {
                  throw new Error('HTTP ' + response.status + ': ' + response.statusText);
                }
                return response.json();
              })
              .then(data => {
                console.log('📊 Choropleth data received:', data);

                if (data.geojson && data.geojson.type === 'FeatureCollection') {
                  var columnName = data.column_name;

                  // Add state name to features if not present (for individual state requests)
                  if (data.state_name) {
                    data.geojson.features.forEach(function(feature) {
                      if (!feature.properties.state_name) {
                        feature.properties.state_name = data.state_name;
                      }
                    });
                  }

                  addChoroplethToMap(data.geojson, columnName, dataType, loadingDiv);
                } else {
                  throw new Error('Invalid GeoJSON data received');
                }
              })
              .catch(error => {
                console.error('❌ Error loading choropleth data:', error);
                if (loadingDiv.parentNode) {
                  loadingDiv.parentNode.removeChild(loadingDiv);
                }
                alert('Error loading choropleth data: ' + error.message + '. Make sure Flask server is running on port 5005.');
              });
          }


          function switchMapStyle(style) {
            // Remove all existing base layers
            if (satelliteLayer && map.hasLayer(satelliteLayer)) {
              map.removeLayer(satelliteLayer);
            }
            if (osmLayer && map.hasLayer(osmLayer)) {
              map.removeLayer(osmLayer);
            }

            // Remove any existing base layers from baseLayersMap
            Object.values(baseLayersMap).forEach(layer => {
              if (map.hasLayer(layer)) {
                map.removeLayer(layer);
              }
            });

            // Create and add the selected base layer
            switch(style) {
              case 'satellite':
                if (!satelliteLayer) {
                  satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
                    attribution: '© Esri Satellite'
                  });
                }
                satelliteLayer.addTo(map);
                break;
              case 'standard':
                if (!osmLayer) {
                  osmLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    attribution: '© OpenStreetMap contributors'
                  });
                }
                osmLayer.addTo(map);
                break;
              case 'light':
                if (!baseLayersMap.light) {
                  baseLayersMap.light = L.tileLayer('https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}{r}.png', {
                    attribution: '© Stadia Maps, © OpenMapTiles © OpenStreetMap contributors'
                  });
                }
                baseLayersMap.light.addTo(map);
                break;
              case 'terrain':
                if (!baseLayersMap.terrain) {
                  baseLayersMap.terrain = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
                    attribution: '© OpenStreetMap contributors, © SRTM | Map style: © OpenTopoMap (CC-BY-SA)'
                  });
                }
                baseLayersMap.terrain.addTo(map);
                break;
              case 'monochrome':
                if (!baseLayersMap.monochrome) {
                  baseLayersMap.monochrome = L.tileLayer('https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png', {
                    attribution: '© Stadia Maps, © OpenMapTiles © OpenStreetMap contributors'
                  });
                }
                baseLayersMap.monochrome.addTo(map);
                break;
            }
          }

          // Water Detection Functions
          function isZoomLevelForDetection(zoom) {
            return zoom >= 11; // Lowered from 14 to 11 for better detection
          }

          function shouldTriggerDetection(map) {
            if (!isZoomLevelForDetection(map.getZoom())) {
              return false;
            }

            var currentBounds = map.getBounds();
            if (!lastDetectionBounds) {
              return true; // First detection
            }

            // Check if we've moved significantly (more than 20% of viewport)
            var boundsDiff = {
              north: Math.abs(currentBounds.getNorth() - lastDetectionBounds.getNorth()),
              south: Math.abs(currentBounds.getSouth() - lastDetectionBounds.getSouth()),
              east: Math.abs(currentBounds.getEast() - lastDetectionBounds.getEast()),
              west: Math.abs(currentBounds.getWest() - lastDetectionBounds.getWest())
            };

            var viewportHeight = currentBounds.getNorth() - currentBounds.getSouth();
            var viewportWidth = currentBounds.getEast() - currentBounds.getWest();

            // Trigger if moved more than 20% of viewport in any direction
            return (boundsDiff.north > viewportHeight * 0.2 ||
                    boundsDiff.south > viewportHeight * 0.2 ||
                    boundsDiff.east > viewportWidth * 0.2 ||
                    boundsDiff.west > viewportWidth * 0.2);
          }

          function runWaterDetection(center, zoom, bounds) {
            if (detectionTimeout) {
              clearTimeout(detectionTimeout);
            }

            detectionTimeout = setTimeout(function() {
              console.log('🔍 Running water detection for zoom:', zoom);

              // Show detection loading indicator
              showDetectionLoading(true);

              fetch('http://localhost:5003/api/water-detection', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                  center: [center.lat, center.lng],
                  zoom: zoom,
                  bounds: {
                    north: bounds.getNorth(),
                    south: bounds.getSouth(),
                    east: bounds.getEast(),
                    west: bounds.getWest()
                  },
                  confidence: 0.3
                })
              })
              .then(response => response.json())
              .then(data => {
                console.log('🔍 API Response:', data);
                showDetectionLoading(false);

                if (data.success && data.detections && data.detections.length > 0) {
                  console.log('💧 Water detected:', data.detections.length, 'bodies');
                  console.log('Sample detection:', data.detections[0]);
                  displayWaterDetections(data.detections, center, zoom);
                  lastDetectionBounds = bounds;
                  updateDetectionStatus('Active: ' + data.detections.length + ' water bodies detected');
                } else {
                  console.log('🏜️ No water detected in current view');
                  clearWaterLayers();
                  updateDetectionStatus('Active: No water detected');
                }
              })
              .catch(error => {
                console.error('❌ Water detection error:', error);
                showDetectionLoading(false);
                updateDetectionStatus('Error: Detection failed');
              });
            }, detectionDebounceTime);
          }

          function displayWaterDetections(detections, center, zoom) {
            clearWaterLayers();
            console.log('🎯 Displaying detections:', detections);

            detections.forEach(function(detection, index) {
              console.log('Processing detection', index, ':', detection);

              // Create polygon from mask if available
              if (detection.mask && detection.mask.length > 0) {
                console.log('Creating polygon from mask with', detection.mask.length, 'points');

                try {
                  // Use the geographic coordinates from the server
                  var geoCoords = detection.mask;

                  var waterPolygon = L.polygon(geoCoords, {
                    className: 'water-body-polygon',
                    fillOpacity: 0.4,
                    weight: 2,
                    opacity: 0.8,
                    color: '#007bff',
                    fillColor: '#007bff'
                  });

                  waterPolygon.bindPopup(
                    '<div class="custom-popup water-popup">' +
                    '<div class="popup-header">💧 Water Body Detected</div>' +
                    '<div class="popup-content">' +
                    '<p><strong>Confidence:</strong> ' + (detection.confidence * 100).toFixed(1) + '%</p>' +
                    '<p><strong>Area:</strong> ' + (detection.area || 0).toFixed(0) + ' pixels</p>' +
                    '<p><strong>Points:</strong> ' + detection.mask.length + '</p>' +
                    '<p><strong>Type:</strong> YOLO Detection</p>' +
                    '</div>' +
                    '</div>'
                  );

                  waterPolygons.addLayer(waterPolygon);
                  console.log('✅ Polygon added to layer');
                } catch (error) {
                  console.error('❌ Error creating polygon:', error);
                }
              }

              // Create marker at detection center if geo_center is provided
              if (detection.geo_center && Array.isArray(detection.geo_center) && detection.geo_center.length >= 2) {
                console.log('Creating marker at geo_center:', detection.geo_center);

                try {
                  var waterIcon = L.divIcon({
                    className: 'water-marker',
                    html: '<div style="width: 12px; height: 12px; background: #007bff; border: 2px solid white; border-radius: 50%; box-shadow: 0 2px 4px rgba(0,0,0,0.2);"></div>',
                    iconSize: [12, 12],
                    iconAnchor: [6, 6]
                  });

                  var waterMarker = L.marker([detection.geo_center[0], detection.geo_center[1]], { icon: waterIcon });
                  waterMarker.bindPopup(
                    '<div class="custom-popup water-popup">' +
                    '<div class="popup-header">💧 YOLO Water Detection</div>' +
                    '<div class="popup-content">' +
                    '<p><strong>Confidence:</strong> ' + (detection.confidence * 100).toFixed(1) + '%</p>' +
                    '<p><strong>Location:</strong> ' + detection.geo_center[0].toFixed(6) + ', ' + detection.geo_center[1].toFixed(6) + '</p>' +
                    '<p><strong>Area:</strong> ' + (detection.area || 0).toFixed(0) + ' pixels</p>' +
                    '<p><strong>Model:</strong> YOLO Segmentation</p>' +
                    '</div>' +
                    '</div>'
                  );

                  waterMarkers.addLayer(waterMarker);
                  console.log('✅ Marker added to layer');
                } catch (error) {
                  console.error('❌ Error creating marker:', error);
                }
              } else {
                console.log('No valid geo_center found for marker');
              }
            });

            currentWaterDetections = detections;
            updateWaterLayers();
            console.log('🎯 Finished displaying', detections.length, 'detections');
          }

          function clearWaterLayers() {
            waterMarkers.clearLayers();
            waterPolygons.clearLayers();
            currentWaterDetections = [];
          }

          // Land Detection Functions
          function runLandDetection(center, zoom, bounds) {
            if (landDetectionTimeout) {
              clearTimeout(landDetectionTimeout);
            }

            landDetectionTimeout = setTimeout(function() {
              console.log('🌾 Running land detection for zoom:', zoom);

              // Show detection loading indicator
              showLandDetectionLoading(true);

              fetch('http://localhost:5004/api/land-detection', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                  lat: center.lat,
                  lng: center.lng,
                  zoom: zoom
                })
              })
              .then(response => response.json())
              .then(data => {
                console.log('🌾 Land API Response:', data);
                showLandDetectionLoading(false);

                if (data.success && data.detections && data.detections.length > 0) {
                  console.log('🌾 Land detected:', data.detections.length, 'segments');
                  console.log('📊 Coverage:', data.summary);
                  displayLandDetections(data.detections, data.summary, center, zoom);
                  lastLandDetectionBounds = bounds;
                  updateLandDetectionStatus('Active: ' + data.detections.length + ' land segments detected');
                } else {
                  console.log('🏜️ No land segments detected in current view');
                  clearLandLayers();
                  updateLandDetectionStatus('Active: No land segments detected');
                }
              })
              .catch(error => {
                console.error('❌ Land detection error:', error);
                showLandDetectionLoading(false);
                updateLandDetectionStatus('Error: Detection failed');
              });
            }, landDetectionDebounceTime);
          }

          function displayLandDetections(detections, summary, center, zoom) {
            clearLandLayers();
            console.log('🎯 Displaying individual land segmentation polygons:', detections);

            if (!detections || detections.length === 0) {
              console.log('No land detections to display');
              return;
            }

            // Display individual detection polygons (like water detection)
            detections.forEach(function(detection, index) {
              try {
                console.log('Processing detection', index, ':', detection);

                // Create polygon from mask if available (same as water detection)
                if (detection.mask && detection.mask.length > 0) {
                  console.log('Creating polygon from mask with', detection.mask.length, 'points');

                  // Use the geographic coordinates from the server
                  var geoCoords = detection.mask;

                  // Set colors based on land type: Green for farm, Yellow for barren
                  var polygonColor = detection.land_type === 'farm' ? '#00FF00' : '#FFFF00'; // Green for farm, Yellow for barren
                  var fillColor = detection.land_type === 'farm' ? '#00FF00' : '#FFFF00';

                  var landPolygon = L.polygon(geoCoords, {
                    className: 'land-body-polygon',
                    fillOpacity: 0.5,
                    weight: 3,
                    opacity: 0.9,
                    color: polygonColor,
                    fillColor: fillColor
                  });

                  landPolygon.bindPopup(
                    '<div class="custom-popup land-popup">' +
                    '<div class="popup-header">🌾 ' + detection.land_type.toUpperCase() + ' LAND DETECTED</div>' +
                    '<div class="popup-content">' +
                    '<p><strong>Confidence:</strong> ' + (detection.confidence * 100).toFixed(1) + '%</p>' +
                    '<p><strong>Land Type:</strong> ' + detection.land_type.charAt(0).toUpperCase() + detection.land_type.slice(1) + '</p>' +
                    '<p><strong>Area:</strong> ' + (detection.area || 0).toFixed(0) + ' pixels</p>' +
                    '<p><strong>Points:</strong> ' + detection.mask.length + '</p>' +
                    '<p><strong>Type:</strong> YOLO Segmentation</p>' +
                    '</div>' +
                    '</div>'
                  );

                  landPolygons.addLayer(landPolygon);
                  console.log('✅ Polygon added to layer for', detection.land_type);
                }
                
                // Add center marker for each detection
                if (detection.center && detection.mask_shape) {
                  var currentBounds = map.getBounds();
                  var centerLat = currentBounds.getSouth() + (currentBounds.getNorth() - currentBounds.getSouth()) * 
                                  (1 - detection.center[1] / detection.mask_shape[0]);
                  var centerLng = currentBounds.getWest() + (currentBounds.getEast() - currentBounds.getWest()) * 
                                  (detection.center[0] / detection.mask_shape[1]);

                  var markerColor = detection.land_type === 'farm' ? '#00FF00' : '#FFFF00'; // Green for farm, Yellow for barren
                  // Create enhanced, larger markers with tooltips
                  var landIcon = L.divIcon({
                    className: 'land-marker-enhanced',
                    html: '<div style="width: 24px; height: 24px; background: ' + markerColor + '; border: 4px solid white; border-radius: 50%; box-shadow: 0 4px 8px rgba(0,0,0,0.6); position: relative;">' +
                          '<div style="position: absolute; top: -30px; left: 50%; transform: translateX(-50%); background: rgba(0,0,0,0.9); color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; white-space: nowrap; font-weight: bold; box-shadow: 0 2px 4px rgba(0,0,0,0.5);">' +
                          detection.land_type.toUpperCase() + '<br>' + Math.round(detection.confidence * 100) + '%' +
                          '</div></div>',
                    iconSize: [24, 24],
                    iconAnchor: [12, 12]
                  });

                  var landMarker = L.marker([centerLat, centerLng], { icon: landIcon });
                  landMarker.bindPopup(
                    '<div class="custom-popup land-popup">' +
                    '<div class="popup-header">🌾 ' + detection.land_type.toUpperCase() + ' CENTER</div>' +
                    '<div class="popup-content">' +
                    '<p><strong>Confidence:</strong> ' + (detection.confidence * 100).toFixed(1) + '%</p>' +
                    '<p><strong>Land Type:</strong> ' + detection.land_type.charAt(0).toUpperCase() + detection.land_type.slice(1) + '</p>' +
                    '<p><strong>Area:</strong> ' + (detection.area || 0).toFixed(0) + ' pixels</p>' +
                    '<p><strong>Location:</strong> ' + centerLat.toFixed(6) + ', ' + centerLng.toFixed(6) + '</p>' +
                    '</div>' +
                    '</div>'
                  );

                  landMarkers.addLayer(landMarker);
                  console.log('✅ Enhanced land marker added for', detection.land_type, '- Detection #' + (index + 1), 'with confidence:', Math.round(detection.confidence * 100) + '%');
                }
              } catch (error) {
                console.error('❌ Error creating land detection:', error);
              }
            });

            // Add layers to map if not already added
            if (!map.hasLayer(landPolygons)) {
              map.addLayer(landPolygons);
            }
            if (!map.hasLayer(landMarkers)) {
              map.addLayer(landMarkers);
            }
            
            // Show summary in console
            if (summary) {
              console.log('📊 Land Analysis Summary:');
              console.log('- Barren Land Coverage:', (summary.barren_coverage_percent || 0).toFixed(1) + '%');
              console.log('- Farm Coverage:', (summary.farm_coverage_percent || 0).toFixed(1) + '%');
              console.log('- Total Detections:', detections.length);
            }
            
            console.log('🎯 Successfully displayed', detections.length, 'individual land segmentation masks');
          }
          function clearLandLayers() {
            landMarkers.clearLayers();
            landPolygons.clearLayers();
            currentLandDetections = [];
          }

          function updateLandLayers() {
            if (landDetectionActive) {
              map.addLayer(landMarkers);
              map.addLayer(landPolygons);
            }
          }

          function showLandDetectionLoading(show) {
            var loadingEl = document.getElementById('landDetectionLoading');
            if (loadingEl) {
              loadingEl.style.display = show ? 'block' : 'none';
            }
          }

          function updateLandDetectionStatus(status) {
            var statusEl = document.getElementById('landDetectionStatus');
            if (statusEl) {
              statusEl.textContent = status;
            }
          }

          function activateLandDetection() {
            if (!landDetectionActive) {
              console.log('🔄 Activating land detection system');
              landDetectionActive = true;
              updateLandDetectionStatus('Active: Scanning...');
              updateLandLayers();
            }
          }

          function deactivateLandDetection() {
            if (landDetectionActive) {
              console.log('🔄 Deactivating land detection system');
              landDetectionActive = false;
              clearLandLayers();
              updateLandDetectionStatus('Idle');
              if (landDetectionTimeout) {
                clearTimeout(landDetectionTimeout);
                landDetectionTimeout = null;
              }
            }
          }

          function updateWaterLayers() {
            if (waterDetectionActive) {
              map.addLayer(waterMarkers);
              map.addLayer(waterPolygons);
            }
          }

          function showDetectionLoading(show) {
            var loadingEl = document.getElementById('waterDetectionLoading');
            if (loadingEl) {
              loadingEl.style.display = show ? 'block' : 'none';
            }
          }

          function updateDetectionStatus(status) {
            var statusEl = document.getElementById('waterDetectionStatus');
            if (statusEl) {
              statusEl.textContent = status;
            }
          }

          function activateWaterDetection() {
            if (!waterDetectionActive) {
              console.log('🔄 Activating water detection system');
              waterDetectionActive = true;
              updateDetectionStatus('Active: Scanning...');
              updateWaterLayers();
            }
          }

          function deactivateWaterDetection() {
            if (waterDetectionActive) {
              console.log('🔄 Deactivating water detection system');
              waterDetectionActive = false;
              clearWaterLayers();
              updateDetectionStatus('Idle');
              if (detectionTimeout) {
                clearTimeout(detectionTimeout);
                detectionTimeout = null;
              }
            }
          }

          // Event handlers for automatic detection
          map.on('zoomend', function() {
            var currentZoom = map.getZoom();
            var center = map.getCenter();
            var bounds = map.getBounds();

            // Update cluster radius
            var newRadius = getClusterRadius(currentZoom);
            markers.options.maxClusterRadius = newRadius;
            markers.refreshClusters();
            info.update();

            // Handle water detection activation/deactivation
            if (isZoomLevelForDetection(currentZoom)) {
              activateWaterDetection();
              if (shouldTriggerDetection(map)) {
                runWaterDetection(center, currentZoom, bounds);
              }
            } else {
              deactivateWaterDetection();
            }

            // Handle land detection activation/deactivation
            if (isZoomLevelForDetection(currentZoom)) {
              activateLandDetection();
              if (shouldTriggerLandDetection(map)) {
                runLandDetection(center, currentZoom, bounds);
              }
            } else {
              deactivateLandDetection();
            }
          });

          map.on('moveend', function() {
            var currentZoom = map.getZoom();
            var center = map.getCenter();
            var bounds = map.getBounds();

            // Only run water detection if system is active and we should trigger
            if (waterDetectionActive && shouldTriggerDetection(map)) {
              runWaterDetection(center, currentZoom, bounds);
            }

            // Only run land detection if system is active and we should trigger
            if (landDetectionActive && shouldTriggerLandDetection(map)) {
              runLandDetection(center, currentZoom, bounds);
            }
          });

          function shouldTriggerLandDetection(map) {
            if (!isZoomLevelForDetection(map.getZoom())) {
              return false;
            }

            var currentBounds = map.getBounds();
            if (!lastLandDetectionBounds) {
              return true; // First detection
            }

            // Check if we've moved significantly (more than 20% of viewport)
            var boundsDiff = {
              north: Math.abs(currentBounds.getNorth() - lastLandDetectionBounds.getNorth()),
              south: Math.abs(currentBounds.getSouth() - lastLandDetectionBounds.getSouth()),
              east: Math.abs(currentBounds.getEast() - lastLandDetectionBounds.getEast()),
              west: Math.abs(currentBounds.getWest() - lastLandDetectionBounds.getWest())
            };

            var viewportHeight = currentBounds.getNorth() - currentBounds.getSouth();
            var viewportWidth = currentBounds.getEast() - currentBounds.getWest();

            // Trigger if moved more than 20% of viewport in any direction
            return (boundsDiff.north > viewportHeight * 0.2 ||
                    boundsDiff.south > viewportHeight * 0.2 ||
                    boundsDiff.east > viewportWidth * 0.2 ||
                    boundsDiff.west > viewportWidth * 0.2);
          }

          // Initial check on map load
          map.whenReady(function() {
            var currentZoom = map.getZoom();
            if (isZoomLevelForDetection(currentZoom)) {
              activateWaterDetection();
              setTimeout(function() {
                runWaterDetection(map.getCenter(), currentZoom, map.getBounds());
              }, 1000);
            }
          });

          var claimMarkers = ${JSON.stringify(mapData)};

          claimMarkers.forEach(function(claim) {
            var statusClass = claim.status === 'approved' ? 'status-approved' :
                             claim.status === 'pending' ? 'status-pending' : 'status-rejected';

            var statusColor = claim.status === 'approved' ? '#38a169' :
                             claim.status === 'pending' ? '#d69e2e' : '#e53e3e';

            // Create custom icon based on status
            var customIcon = L.divIcon({
              className: 'custom-marker',
              html: '<div style="background-color: ' + statusColor + '; width: 20px; height: 20px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.2);"></div>',
              iconSize: [20, 20],
              iconAnchor: [10, 10]
            });

            var marker = L.marker([claim.lat, claim.lng], { icon: customIcon });

            // Calculate land area from database field (total_land_claimed)
            var landAreaText = claim.total_land_claimed || claim.land || '0.5';
            var landArea = parseFloat(landAreaText.replace(/[^0-9.]/g, '')) || 0.5;

            // Calculate radius based on land area in hectares
            // 1 hectare ≈ 100m radius for circular area, but we'll scale it for visibility
            var radius = Math.max(50, Math.min(300, Math.sqrt(landArea * 10000 / Math.PI))); // Convert hectares to approximate radius in meters

            // Add circle to represent land claim area
            var landCircle = L.circle([claim.lat, claim.lng], {
              color: statusColor,
              fillColor: 'transparent',
              fillOpacity: 0,
              weight: 3,
              radius: radius,
              dashArray: '10, 10', // Dotted line pattern
              opacity: 0.8
            });

            marker.bindPopup(\`
              <div class="custom-popup">
                <div class="popup-header">\${claim.name}</div>
                <div class="popup-content">
                  <p><strong>📍 Location:</strong> \${claim.village}, \${claim.district}</p>
                  <p><strong>🏛️ State:</strong> \${claim.state}</p>
                  <p><strong>📋 Status:</strong> <span class="\${statusClass}">\${claim.status.toUpperCase()}</span></p>
                  <div class="land-area">
                    <p><strong>🌾 Land Details:</strong></p>
                    <p>• Total: \${claim.land}</p>
                    <p>• Habitation: \${claim.habitation}</p>
                    <p>• Cultivation: \${claim.cultivation}</p>
                  </div>
                  <p><strong>👨‍👩‍👧‍👦 Family:</strong> \${claim.familyMembers} members</p>
                  <p><strong>📄 Form:</strong> \${claim.formType}</p>
                  <p><strong>🏘️ Tribe:</strong> \${claim.tribe}</p>
                  <p><strong>📅 Applied:</strong> \${claim.applicationDate}</p>
                  <p><strong>👤 Processed by:</strong> \${claim.processedBy}</p>
                </div>
              </div>
            \`, {
              maxWidth: 350,
              className: 'custom-popup-container'
            });

            // Enhanced click event to zoom and trigger asset detection
            marker.on('click', function() {
              // Zoom to maximum level for closest view
              map.setView([claim.lat, claim.lng], 18, {
                animate: true,
                duration: 2.0
              });
            });

            // Add hover effects - only show popup when at maximum zoom level (after clicking)
            marker.on('mouseover', function() {
              if (map.getZoom() >= 17) { // Only show popup at maximum zoom levels
                this.openPopup();
              }
            });

            marker.on('mouseout', function() {
              if (map.getZoom() >= 17) { // Only close popup at maximum zoom levels
                setTimeout(() => {
                  map.closePopup();
                }, 3000);
              }
            });

            // Add marker to cluster group (only the marker, not the circle)
            markers.addLayer(marker);

            // Add land circle to land boundaries layer group
            if (landArea > 0) {
              landBoundaries.addLayer(landCircle);
            }
          });

          // Add markers to map
          map.addLayer(markers);
          map.addLayer(landBoundaries);

          // Add layer control with overlays
          var overlays = {
            "Claim Markers": markers,
            "Land Boundaries": landBoundaries,
            "Water Bodies": waterMarkers,
            "Water Polygons": waterPolygons,
            "Land Polygons": landPolygons,
            "Land Markers": landMarkers
          };

          var baseLayers = {
            "OpenStreetMap": L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'),
            "Satellite": L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
              attribution: '© Esri'
            })
          };

          L.control.layers(baseLayers, overlays).addTo(map);

          // Add scale control
          L.control.scale().addTo(map);

          // Add zoom control with custom position
          map.zoomControl.setPosition('topright');

          // Add custom info control
          var info = L.control({position: 'bottomright'});

          info.onAdd = function (map) {
            this._div = L.DomUtil.create('div', 'info bg-white p-3 rounded shadow border');
            this._div.style.cssText = 'background: white; padding: 10px; border-radius: 5px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border: 1px solid #e2e8f0;';
            this.update();
            return this._div;
          };

          info.update = function (props) {
            var currentZoom = map.getZoom();
            var clusterRadius = getClusterRadius(currentZoom);
            var zoomLevel = '';
            if (currentZoom <= 6) zoomLevel = 'State Level';
            else if (currentZoom <= 8) zoomLevel = 'Regional Level';
            else if (currentZoom <= 10) zoomLevel = 'District Level';
            else if (currentZoom <= 12) zoomLevel = 'Sub-district Level';
            else if (currentZoom <= 14) zoomLevel = 'Village Level';
            else zoomLevel = 'Individual Level';

            var detectionStatus = waterDetectionActive ?
              'Active (' + currentWaterDetections.length + ' water bodies)' : 'Idle';
            var landDetectionStatus = landDetectionActive ?
              'Active (' + (currentLandDetections ? currentLandDetections.length : 0) + ' land segments)' : 'Idle';

            this._div.innerHTML = '<h4 class="font-bold text-gray-800 mb-2">FRA Claims Atlas</h4>' +
              '<div class="text-sm text-gray-600 mb-2">' +
              '<p><strong>Zoom:</strong> ' + currentZoom + ' (' + zoomLevel + ')</p>' +
              '<p><strong>Cluster Radius:</strong> ' + clusterRadius + 'px</p>' +
              '<p><strong>Water Detection:</strong> ' + detectionStatus + '</p>' +
              '<p><strong>Land Detection:</strong> ' + landDetectionStatus + '</p>' +
              '</div>' +
              '<div class="text-sm text-gray-600">' +
              '<p>🟢 Approved: ' + claimMarkers.filter(c => c.status === 'approved').length + '</p>' +
              '<p>🟡 Pending: ' + claimMarkers.filter(c => c.status === 'pending').length + '</p>' +
              '<p>🔴 Rejected: ' + claimMarkers.filter(c => c.status === 'rejected').length + '</p>' +
              '<p>📊 Total: ' + claimMarkers.length + ' claims</p>' +
              '</div>';
          };

          info.addTo(map);

          // Add test button handler
          document.getElementById('testWaterDetection').addEventListener('click', function() {
            console.log('🧪 Manual test water detection triggered');
            var center = map.getCenter();
            var zoom = map.getZoom();
            var bounds = map.getBounds();

            // Trigger real YOLO detection
            runWaterDetection(center, zoom, bounds);
          });

          // Add land detection test button handler
          document.getElementById('testLandDetection').addEventListener('click', function() {
            console.log('🧪 Manual test land detection triggered');
            var center = map.getCenter();
            var zoom = map.getZoom();
            var bounds = map.getBounds();

            // Trigger real YOLO land detection
            runLandDetection(center, zoom, bounds);
          });

          // Add choropleth controls event handlers
          document.getElementById('choroplethState').addEventListener('change', function() {
            currentState = this.value;
            console.log('🔄 State filter changed to:', currentState);

            if (choroplethActive) {
              // Load choropleth for the NEW selected state only
              loadChoroplethOverlay(currentDataType, currentState);
            }
          });

          document.getElementById('choroplethDataType').addEventListener('change', function() {
            currentDataType = this.value;
            console.log('🔄 Data type filter changed to:', currentDataType);

            if (choroplethActive) {
              // Load NEW data type for current state
              loadChoroplethOverlay(currentDataType, currentState);
            }
          });

          document.getElementById('choroplethMapStyle').addEventListener('change', function() {
            currentMapStyle = this.value;
            switchMapStyle(currentMapStyle);
          });

          document.getElementById('closeChoroplethControls').addEventListener('click', function() {
            toggleChoropleth(); // This will close the controls
          });

          // Add main choropleth toggle button handler
          document.getElementById('choroplethToggle').addEventListener('click', function() {
            toggleChoropleth();
          });

        </script>
      </body>
      </html>
    `;
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-gradient-to-br from-green-50 to-blue-50",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "sticky top-0 z-50",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "py-2 px-4 bg-black text-white",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "container mx-auto flex flex-col sm:flex-row justify-between items-center text-xs sm:text-sm gap-2 sm:gap-0",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col sm:flex-row items-center gap-2 sm:gap-4",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-1 sm:gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__["Phone"], {
                                                className: "h-3 w-3 sm:h-4 sm:w-4"
                                            }, void 0, false, {
                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                lineNumber: 1976,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-center sm:text-right",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-white border-b border-gray-300",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "container mx-auto px-4 py-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex justify-between items-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/",
                                            className: "flex items-center gap-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "h-12 w-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-xl",
                                                    children: "TC"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 1992,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                            className: "text-xl font-bold text-green-600",
                                                            children: "Tribal Connect"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 1996,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                            className: "hidden md:flex items-center gap-8",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/access-portal/district-officer",
                                                    className: "transition-colors text-green-600 hover:text-green-700",
                                                    children: "OCR Processing"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2007,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/access-portal/fra-atlas",
                                                    className: "transition-colors text-green-600 hover:text-green-700 font-semibold",
                                                    children: "FRA Atlas"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2013,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/officer-dss",
                                                    className: "transition-colors text-green-600 hover:text-green-700",
                                                    children: "DSS Recommendations"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2019,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/claimant",
                                                    className: "transition-colors text-green-600 hover:text-green-700",
                                                    children: "Claimant Database"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2025,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/scheme-analysis",
                                                    className: "transition-colors text-green-600 hover:text-green-700",
                                                    children: "Scheme Analysis"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                    lineNumber: 2031,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/",
                                                    className: "flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__["LogOut"], {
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
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            className: "md:hidden text-black",
                                            onClick: ()=>setIsMenuOpen(!isMenuOpen),
                                            children: isMenuOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                className: "h-6 w-6"
                                            }, void 0, false, {
                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                lineNumber: 2051,
                                                columnNumber: 31
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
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
                                isMenuOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                    className: "md:hidden mt-4 pb-4 pt-4 border-t border-gray-300",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col gap-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/access-portal/district-officer",
                                                className: "transition-colors text-green-600 hover:text-green-700",
                                                children: "OCR Processing"
                                            }, void 0, false, {
                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                lineNumber: 2059,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/access-portal/fra-atlas",
                                                className: "transition-colors text-green-600 hover:text-green-700 font-semibold",
                                                children: "FRA Atlas"
                                            }, void 0, false, {
                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                lineNumber: 2065,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/officer-dss",
                                                className: "transition-colors text-green-600 hover:text-green-700",
                                                children: "DSS Recommendations"
                                            }, void 0, false, {
                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                lineNumber: 2071,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/claimant",
                                                className: "transition-colors text-green-600 hover:text-green-700",
                                                children: "Claimant Database"
                                            }, void 0, false, {
                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                lineNumber: 2077,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/scheme-analysis",
                                                className: "transition-colors text-green-600 hover:text-green-700",
                                                children: "Scheme Analysis"
                                            }, void 0, false, {
                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                lineNumber: 2083,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/",
                                                className: "flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__["LogOut"], {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 lg:grid-cols-4 gap-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-1",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-white rounded-xl shadow-xl p-6 border border-gray-100",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center justify-between mb-6",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-lg font-semibold text-gray-900 flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$funnel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Filter$3e$__["Filter"], {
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
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-5",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "block text-sm font-medium text-gray-700 mb-2",
                                                            children: "State"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2125,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                            value: filters.state,
                                                            onChange: (e)=>handleFilterChange('state', e.target.value),
                                                            className: "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "",
                                                                    children: "All States"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2131,
                                                                    columnNumber: 21
                                                                }, this),
                                                                getUniqueValues('state').map((state)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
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
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "block text-sm font-medium text-gray-700 mb-2",
                                                            children: "District"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2140,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                            value: filters.district,
                                                            onChange: (e)=>handleFilterChange('district', e.target.value),
                                                            className: "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "",
                                                                    children: "All Districts"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2146,
                                                                    columnNumber: 21
                                                                }, this),
                                                                getUniqueValues('district').map((district)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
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
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "block text-sm font-medium text-gray-700 mb-2",
                                                            children: "Village"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2155,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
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
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "block text-sm font-medium text-gray-700 mb-2",
                                                            children: "Claim Status"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2167,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                            value: filters.claimStatus,
                                                            onChange: (e)=>handleFilterChange('claimStatus', e.target.value),
                                                            className: "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "",
                                                                    children: "All Status"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2173,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "approved",
                                                                    children: "Approved"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2174,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "pending",
                                                                    children: "Pending"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2175,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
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
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "block text-sm font-medium text-gray-700 mb-2",
                                                            children: "Form Type"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2182,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                            value: filters.formType,
                                                            onChange: (e)=>handleFilterChange('formType', e.target.value),
                                                            className: "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "",
                                                                    children: "All Forms"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2188,
                                                                    columnNumber: 21
                                                                }, this),
                                                                getUniqueValues('form_type').map((type)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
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
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "block text-sm font-medium text-gray-700 mb-2",
                                                            children: "Scheduled Tribe"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                            lineNumber: 2197,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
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
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-8 pt-6 border-t border-gray-200",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                    className: "text-sm font-semibold text-gray-900 mb-4 flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__["BarChart3"], {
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
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "space-y-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex justify-between items-center text-sm bg-green-50 p-2 rounded",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-gray-600 flex items-center",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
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
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex justify-between items-center text-sm bg-yellow-50 p-2 rounded",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-gray-600 flex items-center",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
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
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex justify-between items-center text-sm bg-red-50 p-2 rounded",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-gray-600 flex items-center",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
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
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-6 pt-6 border-t border-gray-200",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: "/claimant",
                                                className: "w-full flex items-center justify-center px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 shadow-md transition-colors",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__["Database"], {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-3",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-white rounded-xl shadow-xl border border-gray-100",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-green-50 to-blue-50",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center justify-between",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "text-xl font-semibold text-gray-900 flex items-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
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
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center space-x-4 text-sm",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "w-4 h-4 bg-green-500 rounded-full mr-2 shadow-sm"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                        lineNumber: 2270,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "p-6",
                                            children: [
                                                mapLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-10 rounded-lg",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2283,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("iframe", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-8",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-white rounded-xl shadow-xl border border-gray-100 p-6 mb-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between mb-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-2xl font-bold text-gray-900 flex items-center",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__["BarChart3"], {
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
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-lg border border-green-200",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center justify-between",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm font-medium text-green-800",
                                                                children: "Total Claims"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2318,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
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
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-lg border border-blue-200",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center justify-between",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm font-medium text-blue-800",
                                                                children: "Approved Claims"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2328,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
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
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-gradient-to-r from-yellow-50 to-yellow-100 p-6 rounded-lg border border-yellow-200",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center justify-between",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm font-medium text-yellow-800",
                                                                children: "Pending Claims"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2340,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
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
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-gradient-to-r from-red-50 to-red-100 p-6 rounded-lg border border-red-200",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center justify-between",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm font-medium text-red-800",
                                                                children: "Rejected Claims"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2352,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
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
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-1 lg:grid-cols-2 gap-8",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-white p-6 rounded-lg border border-gray-200",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-lg font-semibold text-gray-900 mb-4 flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$pie$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__PieChart$3e$__["PieChart"], {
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
                                                filteredData.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$pie$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__PieChart$3e$__["PieChart"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2374,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No data available"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2375,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                                }, this) : getStatusDistribution().length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
                                                    width: "100%",
                                                    height: 300,
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$PieChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PieChart"], {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$polar$2f$Pie$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Pie"], {
                                                                data: getStatusDistribution(),
                                                                cx: "50%",
                                                                cy: "50%",
                                                                labelLine: false,
                                                                label: ({ name, percentage })=>`${name}: ${percentage}%`,
                                                                outerRadius: 80,
                                                                fill: "#8884d8",
                                                                dataKey: "value",
                                                                children: getStatusDistribution().map((entry, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Cell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Cell"], {
                                                                        fill: STATUS_COLORS[index % STATUS_COLORS.length]
                                                                    }, `cell-${index}`, false, {
                                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                        lineNumber: 2393,
                                                                        columnNumber: 27
                                                                    }, this))
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2382,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {}, void 0, false, {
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
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$pie$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__PieChart$3e$__["PieChart"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2402,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No status data found"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2403,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-white p-6 rounded-lg border border-gray-200",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-lg font-semibold text-gray-900 mb-4 flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$no$2d$axes$2d$column$2d$increasing$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart$3e$__["BarChart"], {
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
                                                filteredData.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$no$2d$axes$2d$column$2d$increasing$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart$3e$__["BarChart"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2419,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No data available"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2420,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                                }, this) : getStateDistribution().length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
                                                    width: "100%",
                                                    height: 300,
                                                    children: (()=>{
                                                        const stateData = getStateDistribution();
                                                        console.log('=== Rendering State Bar Chart ===');
                                                        console.log('State data:', stateData);
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$BarChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BarChart"], {
                                                            data: stateData,
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CartesianGrid"], {
                                                                    strokeDasharray: "3 3"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2432,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["XAxis"], {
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
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["YAxis"], {}, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2440,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
                                                                    labelFormatter: (label)=>stateData.find((d)=>d.state === label)?.fullState || label
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2441,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Bar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Bar"], {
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
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$no$2d$axes$2d$column$2d$increasing$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart$3e$__["BarChart"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2452,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No state data found"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2453,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-white p-6 rounded-lg border border-gray-200",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-lg font-semibold text-gray-900 mb-4 flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$no$2d$axes$2d$column$2d$increasing$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart$3e$__["BarChart"], {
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
                                                filteredData.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$no$2d$axes$2d$column$2d$increasing$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart$3e$__["BarChart"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2469,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No data available"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2470,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                                }, this) : getDistrictDistribution().length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
                                                    width: "100%",
                                                    height: 300,
                                                    children: (()=>{
                                                        const districtData = getDistrictDistribution();
                                                        console.log('=== Rendering District Bar Chart ===');
                                                        console.log('District data:', districtData);
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$BarChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BarChart"], {
                                                            data: districtData,
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CartesianGrid"], {
                                                                    strokeDasharray: "3 3"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2485,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["XAxis"], {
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
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["YAxis"], {}, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2493,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
                                                                    labelFormatter: (label)=>districtData.find((d)=>d.district === label)?.fullDistrict || label
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2494,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Bar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Bar"], {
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
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$no$2d$axes$2d$column$2d$increasing$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart$3e$__["BarChart"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2505,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No district data found"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2506,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-white p-6 rounded-lg border border-gray-200",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-lg font-semibold text-gray-900 mb-4 flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$line$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LineChart$3e$__["LineChart"], {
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
                                                filteredData.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$line$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LineChart$3e$__["LineChart"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2522,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No data available"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2523,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                                }, this) : getMonthlyTrends().length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
                                                    width: "100%",
                                                    height: 300,
                                                    children: (()=>{
                                                        const trendsData = getMonthlyTrends();
                                                        console.log('=== Rendering Monthly Trends Line Chart ===');
                                                        console.log('Trends data:', trendsData);
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$LineChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LineChart"], {
                                                            data: trendsData,
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CartesianGrid"], {
                                                                    strokeDasharray: "3 3"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2535,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["XAxis"], {
                                                                    dataKey: "month",
                                                                    fontSize: 12
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2536,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["YAxis"], {}, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2537,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {}, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2538,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Line$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Line"], {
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
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$line$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LineChart$3e$__["LineChart"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2553,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No date data found"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2554,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-white p-6 rounded-lg border border-gray-200",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-lg font-semibold text-gray-900 mb-4 flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"], {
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
                                                filteredData.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2570,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No data available"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2571,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
                                                    width: "100%",
                                                    height: 300,
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$BarChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BarChart"], {
                                                        data: getLandAreaDistribution(),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CartesianGrid"], {
                                                                strokeDasharray: "3 3"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2578,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["XAxis"], {
                                                                dataKey: "range",
                                                                fontSize: 12
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2579,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["YAxis"], {}, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2580,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {}, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2581,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Bar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Bar"], {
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
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-white p-6 rounded-lg border border-gray-200",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-lg font-semibold text-gray-900 mb-4 flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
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
                                                filteredData.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2597,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No data available"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2598,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                                }, this) : getFormTypeDistribution().length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
                                                    width: "100%",
                                                    height: 300,
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$PieChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PieChart"], {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$polar$2f$Pie$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Pie"], {
                                                                data: getFormTypeDistribution(),
                                                                cx: "50%",
                                                                cy: "50%",
                                                                labelLine: false,
                                                                label: ({ name, value })=>`${name}: ${value}`,
                                                                outerRadius: 80,
                                                                fill: "#8884d8",
                                                                dataKey: "value",
                                                                children: getFormTypeDistribution().map((entry, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Cell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Cell"], {
                                                                        fill: CHART_COLORS[index % CHART_COLORS.length]
                                                                    }, `cell-${index}`, false, {
                                                                        fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                        lineNumber: 2616,
                                                                        columnNumber: 27
                                                                    }, this))
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2605,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {}, void 0, false, {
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
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2625,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No form type data found"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2626,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-white p-6 rounded-lg border border-gray-200 lg:col-span-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-lg font-semibold text-gray-900 mb-4 flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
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
                                                filteredData.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2642,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No data available"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2643,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                                }, this) : getTribeDistribution().length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
                                                    width: "100%",
                                                    height: 300,
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$BarChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BarChart"], {
                                                        data: getTribeDistribution(),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CartesianGrid"], {
                                                                strokeDasharray: "3 3"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2650,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["XAxis"], {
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
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["YAxis"], {}, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2658,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
                                                                labelFormatter: (label)=>getTribeDistribution().find((d)=>d.tribe === label)?.fullTribe || label
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2659,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Bar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Bar"], {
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
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2668,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No tribe data found"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2669,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-white p-6 rounded-lg border border-gray-200 lg:col-span-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-lg font-semibold text-gray-900 mb-4 flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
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
                                                filteredData.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2685,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No data available"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2686,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                                }, this) : getMonthlyTrends().length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
                                                    width: "100%",
                                                    height: 300,
                                                    children: (()=>{
                                                        const trendsData = getMonthlyTrends();
                                                        console.log('=== Rendering Monthly Trends Area Chart ===');
                                                        console.log('Trends data:', trendsData);
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$AreaChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AreaChart"], {
                                                            data: trendsData,
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CartesianGrid"], {
                                                                    strokeDasharray: "3 3"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2698,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["XAxis"], {
                                                                    dataKey: "month",
                                                                    fontSize: 12
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2699,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["YAxis"], {}, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2700,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {}, void 0, false, {
                                                                    fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                    lineNumber: 2701,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Area$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Area"], {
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
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center h-64 text-gray-500",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
                                                                className: "w-12 h-12 mx-auto mb-2 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2716,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No trend data available"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/access-portal/fra-atlas/page.js",
                                                                lineNumber: 2717,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Footer$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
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
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__b083f769._.js.map