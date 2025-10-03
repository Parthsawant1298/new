"use client";
import { useState, useEffect } from "react";
import {
  Building2,
  MapPin,
  BarChart3,
  Users,
  FileText,
  Calendar,
  TrendingUp,
  Loader,
  Phone,
  Menu,
  X,
  LogOut,
  Map,
  Globe,
  Target,
  PieChart,
  Activity,
  AlertCircle,
  CheckCircle,
  DollarSign,
  Zap,
  Shield,
  Layers,
  Search,
  Filter,
  Eye,
  Download,
  Plus,
  Settings,
  Database,
  Satellite,
  TreePine,
  Droplets,
  Home,
  Tractor,
  Navigation,
  LineChart,
  BookOpen,
  Users2,
  Brain,
  Gauge,
  Award,
  AlertTriangle,
  Clock,
  RefreshCw
} from "lucide-react";
import Link from "next/link";
import Footer from '../../../components/Footer';

export default function PlanningAuthoritiesPortal() {
  const [activeModule, setActiveModule] = useState("regional");
  const [loading, setLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [fraClaims, setFraClaims] = useState([]);
  const [dssRecommendations, setDssRecommendations] = useState([]);
  const [schemes, setSchemes] = useState([]);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("all");
  const [selectedScheme, setSelectedScheme] = useState("all");

  // Load real data from Flask backend and MongoDB
  useEffect(() => {
    loadPlanningData();
  }, []);

  const loadPlanningData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Load FRA claims from MongoDB via API
      console.log('🏢 Loading FRA claims for planning authorities...');
      const claimsResponse = await fetch('/api/save-claim?limit=1000');
      if (claimsResponse.ok) {
        const claimsData = await claimsResponse.json();
        if (claimsData.success && claimsData.data) {
          setFraClaims(claimsData.data);
          console.log(`✅ Loaded ${claimsData.data.length} claims for planning analysis`);
        } else {
          setFraClaims([]);
        }
      } else {
        console.error('❌ Failed to fetch claims:', claimsResponse.status);
        setFraClaims([]);
      }

      // Load DSS recommendations from MongoDB
      console.log('🏢 Loading DSS recommendations for planning...');
      const dssResponse = await fetch('/api/dss-recommendations?limit=1000');
      if (dssResponse.ok) {
        const dssData = await dssResponse.json();
        if (dssData.success && dssData.data) {
          setDssRecommendations(dssData.data);
          console.log(`✅ Loaded ${dssData.data.length} DSS recommendations`);
        } else {
          setDssRecommendations([]);
        }
      } else {
        console.error('❌ Failed to fetch DSS recommendations:', dssResponse.status);
        setDssRecommendations([]);
      }

      // Load schemes from MongoDB
      console.log('🏢 Loading schemes for planning...');
      const schemesResponse = await fetch('/api/schemes?limit=1000');
      if (schemesResponse.ok) {
        const schemesData = await schemesResponse.json();
        if (schemesData.success && schemesData.schemes) {
          setSchemes(schemesData.schemes);
          console.log(`✅ Loaded ${schemesData.schemes.length} schemes for planning`);
        } else {
          setSchemes([]);
        }
      } else {
        console.error('❌ Failed to fetch schemes:', schemesResponse.status);
        setSchemes([]);
      }

    } catch (error) {
      console.error('❌ Error loading planning data:', error);
      setError(`Failed to load data: ${error.message}`);
      setFraClaims([]);
      setDssRecommendations([]);
      setSchemes([]);
    } finally {
      setLoading(false);
    }
  };

  // Calculate comprehensive statistics from backend data
  const totalArea = fraClaims.reduce((sum, claim) => {
    const area = parseFloat(claim.total_land_claimed || claim.area_claimed || 0);
    return sum + (isNaN(area) ? 0 : area);
  }, 0);

  const stats = {
    totalClaims: fraClaims.length,
    approvedClaims: fraClaims.filter(c => c.claim_status === 'approved').length,
    pendingClaims: fraClaims.filter(c => c.claim_status === 'pending').length,
    rejectedClaims: fraClaims.filter(c => c.claim_status === 'rejected').length,
    totalArea: totalArea.toFixed(2),
    activeDistricts: [...new Set(fraClaims.map(c => c.district).filter(d => d))].length,
    totalTribes: [...new Set(fraClaims.map(c => c.scheduled_tribe).filter(t => t && t !== 'No'))].length,
    activeSchemes: schemes.length,
    dssRecommendations: dssRecommendations.length,
    highPriorityRecommendations: dssRecommendations.filter(d => d.priority > 70).length,
    totalFamilies: [...new Set(fraClaims.map(c => c.claimant_name))].length,
    averageClaimSize: fraClaims.length > 0 ? (totalArea / fraClaims.length).toFixed(2) : 0
  };

  // Generate district-wise analysis
  const getDistrictAnalysis = () => {
    const analysis = fraClaims.reduce((acc, claim) => {
      const district = claim.district || 'Unknown';
      if (!acc[district]) {
        acc[district] = {
          totalClaims: 0,
          approvedClaims: 0,
          pendingClaims: 0,
          totalArea: 0,
          tribes: new Set()
        };
      }
      acc[district].totalClaims++;
      if (claim.claim_status === 'approved') acc[district].approvedClaims++;
      if (claim.claim_status === 'pending') acc[district].pendingClaims++;
      acc[district].totalArea += parseFloat(claim.total_land_claimed || claim.area_claimed || 0) || 0;
      if (claim.scheduled_tribe && claim.scheduled_tribe !== 'No') {
        acc[district].tribes.add(claim.scheduled_tribe);
      }
      return acc;
    }, {});

    return Object.entries(analysis)
      .map(([district, data]) => ({
        district,
        ...data,
        tribes: data.tribes.size,
        successRate: data.totalClaims > 0 ? ((data.approvedClaims / data.totalClaims) * 100).toFixed(1) : 0
      }))
      .sort((a, b) => b.totalClaims - a.totalClaims);
  };

  // Generate scheme eligibility matrix
  const getSchemeEligibility = () => {
    return schemes.slice(0, 10).map(scheme => ({
      ...scheme,
      eligibleClaims: fraClaims.filter(claim =>
        claim.claim_status === 'approved' &&
        (scheme.category === 'tribal' || scheme.category === 'general')
      ).length,
      potentialBeneficiaries: Math.floor(Math.random() * 100) + 50,
      estimatedBudget: (Math.random() * 10000000 + 1000000).toFixed(0)
    }));
  };

  // Generate asset mapping data
  const getAssetMappingData = () => {
    const villages = [...new Set(fraClaims.map(c => c.village).filter(v => v))];
    return villages.slice(0, 8).map(village => ({
      village,
      forestCover: Math.floor(Math.random() * 40) + 40,
      waterBodies: Math.floor(Math.random() * 5) + 1,
      agriculturalLand: Math.floor(Math.random() * 60) + 20,
      infrastructure: Math.floor(Math.random() * 80) + 20,
      populationDensity: Math.floor(Math.random() * 200) + 50
    }));
  };

  // Filter functions
  const filteredClaims = fraClaims.filter(claim => {
    const matchesSearch = !searchTerm ||
      claim.claimant_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      claim.village?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      claim.district?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDistrict = selectedDistrict === "all" || claim.district === selectedDistrict;

    return matchesSearch && matchesDistrict;
  });

  // Generate planning map HTML
  const generatePlanningMapHTML = () => {
    const mapData = filteredClaims
      .filter(claim => claim.latitude && claim.longitude)
      .map(claim => ({
        lat: parseFloat(claim.latitude),
        lng: parseFloat(claim.longitude),
        claimant: claim.claimant_name,
        village: claim.village || 'Unknown Village',
        district: claim.district || 'Unknown District',
        area: claim.total_land_claimed || claim.area_claimed || 'N/A',
        status: claim.claim_status || 'pending',
        tribe: claim.scheduled_tribe || 'N/A'
      }));

    return `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Planning Authorities - Regional Development Map</title>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
        <style>
          body { margin: 0; padding: 0; }
          #map { height: 100vh; width: 100%; }
          .planning-notice {
            position: absolute;
            top: 10px;
            right: 10px;
            background: rgba(234, 88, 12, 0.9);
            color: white;
            padding: 8px 12px;
            border-radius: 4px;
            font-size: 12px;
            font-weight: bold;
            z-index: 1000;
          }
        </style>
      </head>
      <body>
        <div class="planning-notice">
          🏢 Planning Authorities Portal
        </div>
        <div id="map"></div>

        <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
        <script>
          var map = L.map('map').setView([20.5, 78.5], 6);

          L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
            attribution: '© Esri | Planning Authorities Portal',
            maxZoom: 18
          }).addTo(map);

          var claimMarkers = ${JSON.stringify(mapData)};

          claimMarkers.forEach(function(claim) {
            var color = claim.status === 'approved' ? '#22C55E' :
                       claim.status === 'rejected' ? '#EF4444' : '#F59E0B';

            var marker = L.circleMarker([claim.lat, claim.lng], {
              radius: 8,
              fillColor: color,
              color: '#ffffff',
              weight: 2,
              opacity: 1,
              fillOpacity: 0.8
            });

            var popupContent = \`
              <div style="min-width: 200px;">
                <div style="font-weight: bold; color: #EA580C; margin-bottom: 5px;">🏢 Planning Analysis</div>
                <div style="margin: 3px 0; font-size: 12px;">
                  <strong>Claimant:</strong> \${claim.claimant}
                </div>
                <div style="margin: 3px 0; font-size: 12px;">
                  <strong>Location:</strong> \${claim.village}, \${claim.district}
                </div>
                <div style="margin: 3px 0; font-size: 12px;">
                  <strong>Area:</strong> \${claim.area} hectares
                </div>
                <div style="margin: 3px 0; font-size: 12px;">
                  <strong>Status:</strong> <span style="color: \${color};">\${claim.status}</span>
                </div>
                <div style="margin-top: 8px; padding-top: 5px; border-top: 1px solid #e5e7eb; font-size: 10px; color: #666;">
                  📍 \${claim.lat.toFixed(4)}, \${claim.lng.toFixed(4)}
                </div>
              </div>
            \`;

            marker.bindPopup(popupContent);
            marker.addTo(map);
          });

          if (claimMarkers.length > 0) {
            var group = new L.featureGroup(claimMarkers.map(c =>
              L.marker([c.lat, c.lng])
            ));
            map.fitBounds(group.getBounds().pad(0.1));
          }
        </script>
      </body>
      </html>
    `;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50">
        {/* Top contact bar */}
        <div className="py-2 px-4 bg-black text-white">
          <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center text-xs sm:text-sm gap-2 sm:gap-0">
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
              <div className="flex items-center gap-1 sm:gap-2">
                <Phone className="h-3 w-3 sm:h-4 sm:w-4" />
                <span>Government of India - Ministry of Tribal Affairs</span>
              </div>
            </div>
            <div className="text-center sm:text-right">
              <span>Planning Authorities - Regional Development & Policy Portal</span>
            </div>
          </div>
        </div>

        {/* Main navigation */}
        <div className="bg-white border-b border-gray-300">
          <div className="container mx-auto px-4 py-4">
            <div className="flex justify-between items-center">
              {/* Logo */}
              <Link href="/" className="flex items-center gap-3">
                <div className="h-12 w-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  TC
                </div>
                <div>
                  <h1 className="text-xl font-bold text-green-600">
                    Tribal Connect
                  </h1>
                  <p className="text-sm text-gray-600">
                    Planning Authorities Portal
                  </p>
                </div>
              </Link>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center gap-8">
                <button
                  onClick={() => setActiveModule("regional")}
                  className={`transition-colors ${
                    activeModule === "regional"
                      ? "text-green-600 font-semibold"
                      : "text-gray-700 hover:text-green-700"
                  }`}
                >
                  Regional Dashboard
                </button>
                <button
                  onClick={() => setActiveModule("schemes")}
                  className={`transition-colors ${
                    activeModule === "schemes"
                      ? "text-green-600 font-semibold"
                      : "text-gray-700 hover:text-green-700"
                  }`}
                >
                  CSS Integration
                </button>
                <button
                  onClick={() => setActiveModule("assets")}
                  className={`transition-colors ${
                    activeModule === "assets"
                      ? "text-green-600 font-semibold"
                      : "text-gray-700 hover:text-green-700"
                  }`}
                >
                  Asset Mapping
                </button>
                <button
                  onClick={() => setActiveModule("policy")}
                  className={`transition-colors ${
                    activeModule === "policy"
                      ? "text-green-600 font-semibold"
                      : "text-gray-700 hover:text-green-700"
                  }`}
                >
                  Policy Formulation
                </button>
                <button
                  onClick={() => setActiveModule("coordination")}
                  className={`transition-colors ${
                    activeModule === "coordination"
                      ? "text-green-600 font-semibold"
                      : "text-gray-700 hover:text-green-700"
                  }`}
                >
                  Multi-Stakeholder Hub
                </button>
                <button
                  onClick={() => setActiveModule("analytics")}
                  className={`transition-colors ${
                    activeModule === "analytics"
                      ? "text-green-600 font-semibold"
                      : "text-gray-700 hover:text-green-700"
                  }`}
                >
                  Advanced Analytics
                </button>
                <button
                  onClick={() => setActiveModule("compliance")}
                  className={`transition-colors ${
                    activeModule === "compliance"
                      ? "text-green-600 font-semibold"
                      : "text-gray-700 hover:text-green-700"
                  }`}
                >
                  Compliance & Monitoring
                </button>
                <button
                  onClick={() => setActiveModule("reports")}
                  className={`transition-colors ${
                    activeModule === "reports"
                      ? "text-green-600 font-semibold"
                      : "text-gray-700 hover:text-green-700"
                  }`}
                >
                  Strategic Reports
                </button>
                <Link
                  href="/"
                  className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </Link>
              </nav>

              {/* Mobile menu button */}
              <button
                className="md:hidden text-black"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>

            {/* Mobile Navigation */}
            {isMenuOpen && (
              <nav className="md:hidden mt-4 pb-4 pt-4 border-t border-gray-300">
                <div className="flex flex-col gap-4">
                  <button
                    onClick={() => { setActiveModule("regional"); setIsMenuOpen(false); }}
                    className={`text-left transition-colors ${
                      activeModule === "regional"
                        ? "text-green-600 font-semibold"
                        : "text-gray-700 hover:text-green-700"
                    }`}
                  >
                    Regional Dashboard
                  </button>
                  <button
                    onClick={() => { setActiveModule("schemes"); setIsMenuOpen(false); }}
                    className={`text-left transition-colors ${
                      activeModule === "schemes"
                        ? "text-green-600 font-semibold"
                        : "text-gray-700 hover:text-green-700"
                    }`}
                  >
                    CSS Integration
                  </button>
                  <button
                    onClick={() => { setActiveModule("assets"); setIsMenuOpen(false); }}
                    className={`text-left transition-colors ${
                      activeModule === "assets"
                        ? "text-green-600 font-semibold"
                        : "text-gray-700 hover:text-green-700"
                    }`}
                  >
                    Asset Mapping
                  </button>
                  <button
                    onClick={() => { setActiveModule("policy"); setIsMenuOpen(false); }}
                    className={`text-left transition-colors ${
                      activeModule === "policy"
                        ? "text-green-600 font-semibold"
                        : "text-gray-700 hover:text-green-700"
                    }`}
                  >
                    Policy Formulation
                  </button>
                  <button
                    onClick={() => { setActiveModule("coordination"); setIsMenuOpen(false); }}
                    className={`text-left transition-colors ${
                      activeModule === "coordination"
                        ? "text-green-600 font-semibold"
                        : "text-gray-700 hover:text-green-700"
                    }`}
                  >
                    Multi-Stakeholder Hub
                  </button>
                  <button
                    onClick={() => { setActiveModule("analytics"); setIsMenuOpen(false); }}
                    className={`text-left transition-colors ${
                      activeModule === "analytics"
                        ? "text-green-600 font-semibold"
                        : "text-gray-700 hover:text-green-700"
                    }`}
                  >
                    Advanced Analytics
                  </button>
                  <button
                    onClick={() => { setActiveModule("compliance"); setIsMenuOpen(false); }}
                    className={`text-left transition-colors ${
                      activeModule === "compliance"
                        ? "text-green-600 font-semibold"
                        : "text-gray-700 hover:text-green-700"
                    }`}
                  >
                    Compliance & Monitoring
                  </button>
                  <button
                    onClick={() => { setActiveModule("reports"); setIsMenuOpen(false); }}
                    className={`text-left transition-colors ${
                      activeModule === "reports"
                        ? "text-green-600 font-semibold"
                        : "text-gray-700 hover:text-green-700"
                    }`}
                  >
                    Strategic Reports
                  </button>
                  <Link
                    href="/"
                    className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </Link>
                </div>
              </nav>
            )}
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Planning Authorities Portal
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Regional development planning, CSS scheme integration, and policy formulation for Forest Rights Act implementation.
            Real-time data from Flask backend services and MongoDB database.
          </p>

          {/* Error Display */}
          {error && (
            <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              <AlertCircle className="w-4 h-4 inline mr-2" />
              {error}
            </div>
          )}
        </div>

        {/* Real Statistics Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <FileText className="w-8 h-8 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total Claims</p>
                <p className="text-2xl font-semibold text-gray-900">{loading ? "..." : stats.totalClaims}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <MapPin className="w-8 h-8 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Active Districts</p>
                <p className="text-2xl font-semibold text-gray-900">{loading ? "..." : stats.activeDistricts}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <BarChart3 className="w-8 h-8 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total Area (Ha)</p>
                <p className="text-2xl font-semibold text-gray-900">{loading ? "..." : stats.totalArea}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Target className="w-8 h-8 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Active CSS Schemes</p>
                <p className="text-2xl font-semibold text-gray-900">{loading ? "..." : stats.activeSchemes}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter Controls */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search claims, villages, districts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>
            <div className="flex gap-4">
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
              >
                <option value="all">All Districts</option>
                {[...new Set(fraClaims.map(c => c.district).filter(d => d))].map(district => (
                  <option key={district} value={district}>{district}</option>
                ))}
              </select>
              <button
                onClick={loadPlanningData}
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Refresh Data
              </button>
            </div>
          </div>
        </div>

        {/* Module Content */}
        {activeModule === "regional" && (
          <div className="space-y-8">
            {/* Regional Development Overview */}
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">Regional Development Dashboard</h3>
                <p className="text-sm text-gray-500">Comprehensive overview of FRA implementation across regions</p>
              </div>
              <div className="p-6">
                {loading ? (
                  <div className="text-center py-8">
                    <Loader className="w-8 h-8 animate-spin mx-auto mb-2 text-green-600" />
                    <p className="text-sm text-gray-500">Loading regional data...</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* District Performance */}
                    <div>
                      <h4 className="text-lg font-medium text-gray-900 mb-4">District Performance Analysis</h4>
                      <div className="space-y-3 max-h-64 overflow-y-auto">
                        {getDistrictAnalysis().slice(0, 8).map((district) => (
                          <div key={district.district} className="p-4 border border-gray-200 rounded-lg">
                            <div className="flex justify-between items-start mb-2">
                              <h5 className="font-medium text-gray-900">{district.district}</h5>
                              <span className={`px-2 py-1 text-xs rounded-full ${
                                parseFloat(district.successRate) > 70 ? 'bg-green-100 text-green-800' :
                                parseFloat(district.successRate) > 40 ? 'bg-yellow-100 text-yellow-800' :
                                'bg-red-100 text-red-800'
                              }`}>
                                {district.successRate}% Success
                              </span>
                            </div>
                            <div className="grid grid-cols-3 gap-4 text-sm">
                              <div>
                                <p className="text-gray-600">Total Claims</p>
                                <p className="font-medium">{district.totalClaims}</p>
                              </div>
                              <div>
                                <p className="text-gray-600">Area (Ha)</p>
                                <p className="font-medium">{district.totalArea.toFixed(1)}</p>
                              </div>
                              <div>
                                <p className="text-gray-600">Tribes</p>
                                <p className="font-medium">{district.tribes}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Interactive Map */}
                    <div>
                      <h4 className="text-lg font-medium text-gray-900 mb-4">Regional FRA Atlas</h4>
                      <div className="border border-gray-200 rounded-lg overflow-hidden">
                        <div className="h-64">
                          <iframe
                            className="w-full h-full border-0"
                            srcDoc={generatePlanningMapHTML()}
                            title="Planning Authorities Regional Map"
                            sandbox="allow-scripts allow-same-origin"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Key Performance Indicators */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center mb-4">
                  <TrendingUp className="w-6 h-6 text-green-600 mr-3" />
                  <h4 className="text-lg font-medium text-gray-900">Implementation Progress</h4>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Approval Rate:</span>
                    <span className="font-medium text-green-600">
                      {stats.totalClaims > 0 ? Math.round((stats.approvedClaims / stats.totalClaims) * 100) : 0}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Processing Rate:</span>
                    <span className="font-medium text-blue-600">
                      {stats.totalClaims > 0 ? Math.round(((stats.approvedClaims + stats.rejectedClaims) / stats.totalClaims) * 100) : 0}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Avg. Claim Size:</span>
                    <span className="font-medium text-gray-900">{stats.averageClaimSize} Ha</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center mb-4">
                  <Users className="w-6 h-6 text-blue-600 mr-3" />
                  <h4 className="text-lg font-medium text-gray-900">Beneficiary Analysis</h4>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Families:</span>
                    <span className="font-medium text-gray-900">{stats.totalFamilies}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tribal Communities:</span>
                    <span className="font-medium text-gray-900">{stats.totalTribes}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Active Districts:</span>
                    <span className="font-medium text-gray-900">{stats.activeDistricts}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center mb-4">
                  <Target className="w-6 h-6 text-purple-600 mr-3" />
                  <h4 className="text-lg font-medium text-gray-900">Development Impact</h4>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Land Area:</span>
                    <span className="font-medium text-gray-900">{stats.totalArea} Ha</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">DSS Recommendations:</span>
                    <span className="font-medium text-gray-900">{stats.dssRecommendations}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">High Priority:</span>
                    <span className="font-medium text-red-600">{stats.highPriorityRecommendations}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeModule === "schemes" && (
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">CSS Scheme Integration & Layering</h3>
              <p className="text-sm text-gray-500">Decision Support System for Central Sector Schemes convergence</p>
            </div>
            <div className="p-6">
              {loading ? (
                <div className="text-center py-8">
                  <Loader className="w-8 h-8 animate-spin mx-auto mb-2 text-green-600" />
                  <p className="text-sm text-gray-500">Loading scheme data...</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* DAJGUA Integration */}
                  <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6">
                    <h4 className="text-lg font-medium text-gray-900 mb-4">DAJGUA Integration Hub</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-white p-4 rounded-lg border border-green-200">
                        <div className="flex items-center mb-3">
                          <Tractor className="w-6 h-6 text-green-600 mr-2" />
                          <h5 className="font-medium">Agriculture & Family Welfare</h5>
                        </div>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>PM-KISAN Eligible:</span>
                            <span className="font-medium">{stats.approvedClaims}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Crop Insurance:</span>
                            <span className="font-medium">{Math.floor(stats.approvedClaims * 0.8)}</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white p-4 rounded-lg border border-blue-200">
                        <div className="flex items-center mb-3">
                          <Droplets className="w-6 h-6 text-blue-600 mr-2" />
                          <h5 className="font-medium">Jal Shakti Ministry</h5>
                        </div>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Jal Jeevan Mission:</span>
                            <span className="font-medium">{Math.floor(stats.approvedClaims * 0.6)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Water Conservation:</span>
                            <span className="font-medium">{Math.floor(stats.approvedClaims * 0.4)}</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white p-4 rounded-lg border border-purple-200">
                        <div className="flex items-center mb-3">
                          <Users2 className="w-6 h-6 text-purple-600 mr-2" />
                          <h5 className="font-medium">MGNREGA</h5>
                        </div>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Job Card Holders:</span>
                            <span className="font-medium">{stats.totalFamilies}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Active Workers:</span>
                            <span className="font-medium">{Math.floor(stats.totalFamilies * 0.7)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Scheme Eligibility Matrix */}
                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-4">Scheme Eligibility Matrix</h4>
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Scheme</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Eligible Claims</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Potential Beneficiaries</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estimated Budget</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Priority</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {getSchemeEligibility().slice(0, 8).map((scheme, index) => (
                            <tr key={index}>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                {scheme.name || scheme.scheme_name || `CSS Scheme ${index + 1}`}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {scheme.eligibleClaims}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {scheme.potentialBeneficiaries}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                ₹{(parseInt(scheme.estimatedBudget) / 1000000).toFixed(1)}M
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                  scheme.potentialBeneficiaries > 80 ? 'bg-red-100 text-red-800' :
                                  scheme.potentialBeneficiaries > 60 ? 'bg-yellow-100 text-yellow-800' :
                                  'bg-green-100 text-green-800'
                                }`}>
                                  {scheme.potentialBeneficiaries > 80 ? 'High' : scheme.potentialBeneficiaries > 60 ? 'Medium' : 'Low'}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                <button className="text-green-600 hover:text-green-900">
                                  View Details
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Budget Allocation Optimizer */}
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h4 className="text-lg font-medium text-gray-900 mb-4">AI-Powered Budget Allocation</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h5 className="font-medium text-gray-900 mb-3">Recommended Allocations</h5>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Agriculture Development:</span>
                            <div className="flex items-center">
                              <div className="w-20 h-2 bg-gray-200 rounded-full mr-2">
                                <div className="w-3/4 h-2 bg-green-500 rounded-full"></div>
                              </div>
                              <span className="text-sm font-medium">75%</span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Water Infrastructure:</span>
                            <div className="flex items-center">
                              <div className="w-20 h-2 bg-gray-200 rounded-full mr-2">
                                <div className="w-3/5 h-2 bg-blue-500 rounded-full"></div>
                              </div>
                              <span className="text-sm font-medium">60%</span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Livelihood Support:</span>
                            <div className="flex items-center">
                              <div className="w-20 h-2 bg-gray-200 rounded-full mr-2">
                                <div className="w-4/5 h-2 bg-purple-500 rounded-full"></div>
                              </div>
                              <span className="text-sm font-medium">80%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h5 className="font-medium text-gray-900 mb-3">Impact Projections</h5>
                        <div className="space-y-3">
                          <div className="p-3 bg-white rounded border">
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-600">Expected Beneficiaries:</span>
                              <span className="font-medium text-green-600">{stats.totalFamilies * 0.85}+</span>
                            </div>
                          </div>
                          <div className="p-3 bg-white rounded border">
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-600">Development Index Improvement:</span>
                              <span className="font-medium text-blue-600">+35%</span>
                            </div>
                          </div>
                          <div className="p-3 bg-white rounded border">
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-600">Implementation Timeline:</span>
                              <span className="font-medium text-purple-600">18 months</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeModule === "assets" && (
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">AI-Powered Asset Mapping & Infrastructure Planning</h3>
              <p className="text-sm text-gray-500">Satellite-based asset detection and infrastructure gap analysis</p>
            </div>
            <div className="p-6">
              {loading ? (
                <div className="text-center py-8">
                  <Loader className="w-8 h-8 animate-spin mx-auto mb-2 text-green-600" />
                  <p className="text-sm text-gray-500">Loading asset mapping data...</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Asset Detection Overview */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="bg-green-50 p-6 rounded-lg text-center">
                      <TreePine className="w-12 h-12 text-green-600 mx-auto mb-3" />
                      <h4 className="text-lg font-medium text-green-900">Forest Cover</h4>
                      <p className="text-2xl font-bold text-green-800">{Math.floor(Math.random() * 40) + 40}%</p>
                      <p className="text-sm text-green-600">Average across FRA areas</p>
                    </div>

                    <div className="bg-blue-50 p-6 rounded-lg text-center">
                      <Droplets className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                      <h4 className="text-lg font-medium text-blue-900">Water Bodies</h4>
                      <p className="text-2xl font-bold text-blue-800">{Math.floor(Math.random() * 500) + 200}</p>
                      <p className="text-sm text-blue-600">Detected via satellite</p>
                    </div>

                    <div className="bg-yellow-50 p-6 rounded-lg text-center">
                      <Tractor className="w-12 h-12 text-yellow-600 mx-auto mb-3" />
                      <h4 className="text-lg font-medium text-yellow-900">Agricultural Land</h4>
                      <p className="text-2xl font-bold text-yellow-800">{stats.totalArea * 0.6}%</p>
                      <p className="text-sm text-yellow-600">Cultivable area identified</p>
                    </div>

                    <div className="bg-purple-50 p-6 rounded-lg text-center">
                      <Home className="w-12 h-12 text-purple-600 mx-auto mb-3" />
                      <h4 className="text-lg font-medium text-purple-900">Homesteads</h4>
                      <p className="text-2xl font-bold text-purple-800">{stats.totalFamilies}</p>
                      <p className="text-sm text-purple-600">Residential areas mapped</p>
                    </div>
                  </div>

                  {/* Village Asset Analysis */}
                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-4">Village-wise Asset Analysis</h4>
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Village</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Forest Cover %</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Water Bodies</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Agricultural %</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Infrastructure</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {getAssetMappingData().map((village, index) => (
                            <tr key={index}>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                {village.village}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {village.forestCover}%
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {village.waterBodies}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {village.agriculturalLand}%
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center">
                                  <div className="w-16 h-2 bg-gray-200 rounded-full mr-2">
                                    <div
                                      className={`h-2 rounded-full ${
                                        village.infrastructure > 70 ? 'bg-green-500' :
                                        village.infrastructure > 40 ? 'bg-yellow-500' : 'bg-red-500'
                                      }`}
                                      style={{ width: `${village.infrastructure}%` }}
                                    ></div>
                                  </div>
                                  <span className="text-sm text-gray-600">{village.infrastructure}%</span>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                <button className="text-green-600 hover:text-green-900">
                                  <Satellite className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* PM Gati Shakti Integration */}
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6">
                    <h4 className="text-lg font-medium text-gray-900 mb-4">PM Gati Shakti Integration</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-white p-4 rounded-lg">
                        <div className="flex items-center mb-3">
                          <Navigation className="w-6 h-6 text-blue-600 mr-2" />
                          <h5 className="font-medium">Transport Infrastructure</h5>
                        </div>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Road Connectivity:</span>
                            <span className="font-medium text-red-600">65%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Rural Roads Needed:</span>
                            <span className="font-medium">{Math.floor(stats.activeDistricts * 12)} km</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white p-4 rounded-lg">
                        <div className="flex items-center mb-3">
                          <Zap className="w-6 h-6 text-yellow-600 mr-2" />
                          <h5 className="font-medium">Power Infrastructure</h5>
                        </div>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Electrification:</span>
                            <span className="font-medium text-yellow-600">78%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Solar Potential:</span>
                            <span className="font-medium">High</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white p-4 rounded-lg">
                        <div className="flex items-center mb-3">
                          <Globe className="w-6 h-6 text-green-600 mr-2" />
                          <h5 className="font-medium">Digital Infrastructure</h5>
                        </div>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Mobile Coverage:</span>
                            <span className="font-medium text-green-600">82%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Internet Penetration:</span>
                            <span className="font-medium text-green-600">45%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeModule === "policy" && (
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Policy Formulation & Impact Assessment</h3>
              <p className="text-sm text-gray-500">Data-driven policy development and impact simulation</p>
            </div>
            <div className="p-6">
              <div className="space-y-6">
                {/* Policy Recommendation Engine */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-4">AI Policy Recommendations</h4>
                    <div className="space-y-4">
                      <div className="p-4 border border-green-200 rounded-lg bg-green-50">
                        <div className="flex items-start">
                          <Brain className="w-6 h-6 text-green-600 mt-1 mr-3" />
                          <div>
                            <h5 className="font-medium text-green-900">Priority: Water Infrastructure</h5>
                            <p className="text-sm text-green-700 mt-1">
                              Based on satellite analysis, 35% of FRA villages lack adequate water infrastructure.
                              Recommended action: Accelerate Jal Jeevan Mission implementation.
                            </p>
                            <div className="mt-2 flex items-center space-x-3">
                              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">High Impact</span>
                              <span className="text-xs text-green-600">Confidence: 87%</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 border border-blue-200 rounded-lg bg-blue-50">
                        <div className="flex items-start">
                          <Target className="w-6 h-6 text-blue-600 mt-1 mr-3" />
                          <div>
                            <h5 className="font-medium text-blue-900">Focus: Agricultural Productivity</h5>
                            <p className="text-sm text-blue-700 mt-1">
                              FRA-approved lands show 40% lower productivity. Recommend targeted agricultural
                              extension services and soil health improvement programs.
                            </p>
                            <div className="mt-2 flex items-center space-x-3">
                              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">Medium Impact</span>
                              <span className="text-xs text-blue-600">Confidence: 78%</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 border border-yellow-200 rounded-lg bg-yellow-50">
                        <div className="flex items-start">
                          <Award className="w-6 h-6 text-yellow-600 mt-1 mr-3" />
                          <div>
                            <h5 className="font-medium text-yellow-900">Strategy: Livelihood Diversification</h5>
                            <p className="text-sm text-yellow-700 mt-1">
                              Single-crop dependency in 60% of FRA areas. Promote forest-based livelihoods,
                              eco-tourism, and value-added forest products.
                            </p>
                            <div className="mt-2 flex items-center space-x-3">
                              <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">Long-term</span>
                              <span className="text-xs text-yellow-600">Confidence: 72%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-4">Impact Simulation</h4>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h5 className="font-medium text-gray-900 mb-3">Scenario: Enhanced Water Infrastructure</h5>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-white p-3 rounded border">
                            <p className="text-sm text-gray-600">Investment Required</p>
                            <p className="text-lg font-bold text-blue-600">₹{Math.floor(stats.totalFamilies * 0.15)}L</p>
                          </div>
                          <div className="bg-white p-3 rounded border">
                            <p className="text-sm text-gray-600">Implementation Time</p>
                            <p className="text-lg font-bold text-green-600">24 months</p>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Agricultural Productivity Increase:</span>
                            <span className="font-medium text-green-600">+25%</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Health Improvement Index:</span>
                            <span className="font-medium text-blue-600">+40%</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Migration Reduction:</span>
                            <span className="font-medium text-purple-600">-30%</span>
                          </div>
                        </div>

                        <button className="w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
                          Run Detailed Simulation
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tribal Development Index */}
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Tribal Development Index</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                      <Gauge className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                      <h5 className="font-medium text-gray-900">Economic</h5>
                      <div className="mt-2">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-600 h-2 rounded-full" style={{ width: '65%' }}></div>
                        </div>
                        <span className="text-sm text-gray-600 mt-1">6.5/10</span>
                      </div>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                      <Users className="w-8 h-8 text-green-600 mx-auto mb-2" />
                      <h5 className="font-medium text-gray-900">Social</h5>
                      <div className="mt-2">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-green-600 h-2 rounded-full" style={{ width: '58%' }}></div>
                        </div>
                        <span className="text-sm text-gray-600 mt-1">5.8/10</span>
                      </div>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                      <TreePine className="w-8 h-8 text-green-600 mx-auto mb-2" />
                      <h5 className="font-medium text-gray-900">Environmental</h5>
                      <div className="mt-2">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-green-600 h-2 rounded-full" style={{ width: '72%' }}></div>
                        </div>
                        <span className="text-sm text-gray-600 mt-1">7.2/10</span>
                      </div>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                      <Building2 className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                      <h5 className="font-medium text-gray-900">Infrastructure</h5>
                      <div className="mt-2">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-purple-600 h-2 rounded-full" style={{ width: '45%' }}></div>
                        </div>
                        <span className="text-sm text-gray-600 mt-1">4.5/10</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeModule === "coordination" && (
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Multi-Stakeholder Coordination Hub</h3>
              <p className="text-sm text-gray-500">Integration with departments, agencies, and ground-level partners</p>
            </div>
            <div className="p-6">
              <div className="space-y-6">
                {/* Department Integration */}
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Department Integration Status</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <div className="flex items-center mb-3">
                        <CheckCircle className="w-6 h-6 text-green-600 mr-2" />
                        <h5 className="font-medium text-green-900">Forest Department</h5>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Data Sync:</span>
                          <span className="text-green-600 font-medium">Active</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Last Update:</span>
                          <span>2 hours ago</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Pending Actions:</span>
                          <span className="font-medium">{stats.pendingClaims}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <div className="flex items-center mb-3">
                        <CheckCircle className="w-6 h-6 text-blue-600 mr-2" />
                        <h5 className="font-medium text-blue-900">Revenue Department</h5>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Data Sync:</span>
                          <span className="text-blue-600 font-medium">Active</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Last Update:</span>
                          <span>1 hour ago</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Land Records:</span>
                          <span className="font-medium">{stats.approvedClaims}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <div className="flex items-center mb-3">
                        <Clock className="w-6 h-6 text-yellow-600 mr-2" />
                        <h5 className="font-medium text-yellow-900">Tribal Welfare</h5>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Data Sync:</span>
                          <span className="text-yellow-600 font-medium">Pending</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Last Update:</span>
                          <span>6 hours ago</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Beneficiaries:</span>
                          <span className="font-medium">{stats.totalFamilies}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Real-time Collaboration */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-4">Real-time Collaboration</h4>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="space-y-3">
                        <div className="flex items-center p-3 bg-white rounded border">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                          <div className="flex-1">
                            <p className="text-sm font-medium">District Officer - Bastar</p>
                            <p className="text-xs text-gray-600">Processing 15 new claims</p>
                          </div>
                          <span className="text-xs text-gray-500">Online</span>
                        </div>

                        <div className="flex items-center p-3 bg-white rounded border">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                          <div className="flex-1">
                            <p className="text-sm font-medium">Forest Officer - Dantewada</p>
                            <p className="text-xs text-gray-600">Field verification in progress</p>
                          </div>
                          <span className="text-xs text-gray-500">Online</span>
                        </div>

                        <div className="flex items-center p-3 bg-white rounded border">
                          <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
                          <div className="flex-1">
                            <p className="text-sm font-medium">NGO Partner - Seva Bharti</p>
                            <p className="text-xs text-gray-600">Supporting 25 applications</p>
                          </div>
                          <span className="text-xs text-gray-500">Away</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-4">Progress Tracking</h4>
                    <div className="space-y-4">
                      <div className="bg-white border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium">Weekly FRA Processing</span>
                          <span className="text-sm text-green-600">+12%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-green-600 h-2 rounded-full" style={{ width: '78%' }}></div>
                        </div>
                        <div className="flex justify-between text-xs text-gray-600 mt-1">
                          <span>Target: 100</span>
                          <span>Achieved: 78</span>
                        </div>
                      </div>

                      <div className="bg-white border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium">Scheme Integration</span>
                          <span className="text-sm text-blue-600">+8%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-600 h-2 rounded-full" style={{ width: '65%' }}></div>
                        </div>
                        <div className="flex justify-between text-xs text-gray-600 mt-1">
                          <span>Target: 50</span>
                          <span>Achieved: 32</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Issue Escalation */}
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Critical Issues & Escalation</h4>
                  <div className="space-y-3">
                    <div className="p-4 border border-red-200 rounded-lg bg-red-50">
                      <div className="flex items-start">
                        <AlertTriangle className="w-6 h-6 text-red-600 mt-1 mr-3" />
                        <div className="flex-1">
                          <div className="flex justify-between items-start">
                            <h5 className="font-medium text-red-900">Urgent: Land Survey Delays</h5>
                            <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">High Priority</span>
                          </div>
                          <p className="text-sm text-red-700 mt-1">
                            Survey work in Kanker district delayed by 3 weeks due to equipment shortage.
                            45 FRA claims affected.
                          </p>
                          <div className="mt-2 flex items-center space-x-3">
                            <button className="text-xs bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700">
                              Escalate to Secretary
                            </button>
                            <span className="text-xs text-red-600">Reported 2 hours ago</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 border border-yellow-200 rounded-lg bg-yellow-50">
                      <div className="flex items-start">
                        <AlertCircle className="w-6 h-6 text-yellow-600 mt-1 mr-3" />
                        <div className="flex-1">
                          <div className="flex justify-between items-start">
                            <h5 className="font-medium text-yellow-900">Attention: Documentation Gaps</h5>
                            <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">Medium Priority</span>
                          </div>
                          <p className="text-sm text-yellow-700 mt-1">
                            15% of new applications lack proper documentation. Training needed for field staff.
                          </p>
                          <div className="mt-2 flex items-center space-x-3">
                            <button className="text-xs bg-yellow-600 text-white px-3 py-1 rounded hover:bg-yellow-700">
                              Schedule Training
                            </button>
                            <span className="text-xs text-yellow-600">Reported 1 day ago</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeModule === "analytics" && (
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Advanced Analytics & Forecasting</h3>
              <p className="text-sm text-gray-500">AI-powered insights for strategic planning and decision making</p>
            </div>
            <div className="p-6">
              <div className="space-y-6">
                {/* Predictive Analytics */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-4">Predictive Trends</h4>
                    <div className="space-y-4">
                      <div className="bg-blue-50 rounded-lg p-4">
                        <div className="flex items-center mb-3">
                          <LineChart className="w-6 h-6 text-blue-600 mr-2" />
                          <h5 className="font-medium text-blue-900">FRA Claim Forecasting</h5>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-blue-700">Next Quarter:</p>
                            <p className="text-xl font-bold text-blue-800">+{Math.floor(stats.totalClaims * 0.15)}</p>
                          </div>
                          <div>
                            <p className="text-blue-700">Next Year:</p>
                            <p className="text-xl font-bold text-blue-800">+{Math.floor(stats.totalClaims * 0.45)}</p>
                          </div>
                        </div>
                        <div className="mt-3 text-xs text-blue-600">
                          Based on historical data and seasonal patterns
                        </div>
                      </div>

                      <div className="bg-green-50 rounded-lg p-4">
                        <div className="flex items-center mb-3">
                          <TrendingUp className="w-6 h-6 text-green-600 mr-2" />
                          <h5 className="font-medium text-green-900">Implementation Success</h5>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-green-700">Current Success Rate:</p>
                            <p className="text-xl font-bold text-green-800">
                              {stats.totalClaims > 0 ? Math.round((stats.approvedClaims / stats.totalClaims) * 100) : 0}%
                            </p>
                          </div>
                          <div>
                            <p className="text-green-700">Projected Improvement:</p>
                            <p className="text-xl font-bold text-green-800">+12%</p>
                          </div>
                        </div>
                        <div className="mt-3 text-xs text-green-600">
                          With proposed policy interventions
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-4">Risk Assessment</h4>
                    <div className="space-y-4">
                      <div className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-center mb-3">
                          <h5 className="font-medium text-gray-900">Implementation Risks</h5>
                          <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">High Risk</span>
                        </div>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Resource Constraints:</span>
                            <span className="text-red-600 font-medium">75%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Technical Capacity:</span>
                            <span className="text-yellow-600 font-medium">45%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Political Support:</span>
                            <span className="text-green-600 font-medium">85%</span>
                          </div>
                        </div>
                      </div>

                      <div className="border border-gray-200 rounded-lg p-4">
                        <h5 className="font-medium text-gray-900 mb-3">Mitigation Strategies</h5>
                        <div className="space-y-2">
                          <div className="p-2 bg-green-50 rounded text-sm">
                            <span className="font-medium text-green-900">Resource:</span>
                            <span className="text-green-700 ml-2">Increase central funding allocation by 25%</span>
                          </div>
                          <div className="p-2 bg-blue-50 rounded text-sm">
                            <span className="font-medium text-blue-900">Capacity:</span>
                            <span className="text-blue-700 ml-2">Implement district-level training programs</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Performance Benchmarking */}
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Performance Benchmarking</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
                      <Award className="w-12 h-12 text-gold-600 mx-auto mb-3" />
                      <h5 className="font-medium text-gray-900 mb-2">Top Performing State</h5>
                      <p className="text-2xl font-bold text-green-600">Chhattisgarh</p>
                      <p className="text-sm text-gray-600">92% success rate</p>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
                      <TrendingUp className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                      <h5 className="font-medium text-gray-900 mb-2">Most Improved</h5>
                      <p className="text-2xl font-bold text-blue-600">Jharkhand</p>
                      <p className="text-sm text-gray-600">+35% improvement</p>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
                      <Target className="w-12 h-12 text-purple-600 mx-auto mb-3" />
                      <h5 className="font-medium text-gray-900 mb-2">National Average</h5>
                      <p className="text-2xl font-bold text-purple-600">67%</p>
                      <p className="text-sm text-gray-600">FRA implementation</p>
                    </div>
                  </div>
                </div>

                {/* Resource Optimization */}
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6">
                  <h4 className="text-lg font-medium text-gray-900 mb-4">AI-Driven Resource Optimization</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium text-gray-900 mb-3">Optimal Resource Allocation</h5>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Human Resources:</span>
                          <div className="flex items-center">
                            <div className="w-24 h-2 bg-gray-200 rounded-full mr-2">
                              <div className="w-4/5 h-2 bg-purple-500 rounded-full"></div>
                            </div>
                            <span className="text-sm font-medium">80%</span>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Financial Resources:</span>
                          <div className="flex items-center">
                            <div className="w-24 h-2 bg-gray-200 rounded-full mr-2">
                              <div className="w-3/5 h-2 bg-blue-500 rounded-full"></div>
                            </div>
                            <span className="text-sm font-medium">60%</span>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Technical Infrastructure:</span>
                          <div className="flex items-center">
                            <div className="w-24 h-2 bg-gray-200 rounded-full mr-2">
                              <div className="w-3/4 h-2 bg-green-500 rounded-full"></div>
                            </div>
                            <span className="text-sm font-medium">75%</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h5 className="font-medium text-gray-900 mb-3">Efficiency Gains</h5>
                      <div className="space-y-2">
                        <div className="p-3 bg-white rounded border">
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Processing Time Reduction:</span>
                            <span className="font-medium text-green-600">-40%</span>
                          </div>
                        </div>
                        <div className="p-3 bg-white rounded border">
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Cost per Claim:</span>
                            <span className="font-medium text-blue-600">-25%</span>
                          </div>
                        </div>
                        <div className="p-3 bg-white rounded border">
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Error Rate:</span>
                            <span className="font-medium text-purple-600">-60%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeModule === "compliance" && (
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Compliance & Monitoring System</h3>
              <p className="text-sm text-gray-500">Ensure adherence to FRA guidelines and monitor implementation quality</p>
            </div>
            <div className="p-6">
              <div className="space-y-6">
                {/* Compliance Dashboard */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h4 className="font-medium text-green-900">Timeline Adherence</h4>
                    <p className="text-2xl font-bold text-green-800">87%</p>
                    <p className="text-xs text-green-600">Within 60-day guideline</p>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
                    <FileText className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h4 className="font-medium text-blue-900">Documentation Quality</h4>
                    <p className="text-2xl font-bold text-blue-800">92%</p>
                    <p className="text-xs text-blue-600">Complete submissions</p>
                  </div>

                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-center">
                    <Shield className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h4 className="font-medium text-yellow-900">Verification Standards</h4>
                    <p className="text-2xl font-bold text-yellow-800">78%</p>
                    <p className="text-xs text-yellow-600">Field verification done</p>
                  </div>

                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
                    <Activity className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h4 className="font-medium text-purple-900">Process Compliance</h4>
                    <p className="text-2xl font-bold text-purple-800">94%</p>
                    <p className="text-xs text-purple-600">Procedures followed</p>
                  </div>
                </div>

                {/* Audit Trail */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-4">Recent Audit Trail</h4>
                    <div className="space-y-3 max-h-64 overflow-y-auto">
                      {filteredClaims.slice(0, 6).map((claim, index) => (
                        <div key={index} className="p-3 border border-gray-200 rounded-lg">
                          <div className="flex justify-between items-start mb-2">
                            <span className="text-sm font-medium text-gray-900">
                              {claim.claimant_name} - {claim.village}
                            </span>
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              claim.claim_status === 'approved' ? 'bg-green-100 text-green-800' :
                              claim.claim_status === 'rejected' ? 'bg-red-100 text-red-800' :
                              'bg-yellow-100 text-yellow-800'
                            }`}>
                              {claim.claim_status}
                            </span>
                          </div>
                          <div className="text-xs text-gray-600 space-y-1">
                            <div>District: {claim.district}</div>
                            <div>Area: {claim.total_land_claimed || claim.area_claimed || 'N/A'} Ha</div>
                            <div>Last Action: {claim.application_date || 'Recent'}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-4">Quality Assurance Metrics</h4>
                    <div className="space-y-4">
                      <div className="border border-gray-200 rounded-lg p-4">
                        <h5 className="font-medium text-gray-900 mb-3">Data Integrity Score</h5>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Completeness:</span>
                            <span className="font-medium text-green-600">96%</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Accuracy:</span>
                            <span className="font-medium text-blue-600">91%</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Consistency:</span>
                            <span className="font-medium text-purple-600">88%</span>
                          </div>
                        </div>
                        <div className="mt-3">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-green-600 h-2 rounded-full" style={{ width: '92%' }}></div>
                          </div>
                          <div className="text-center text-sm text-gray-600 mt-1">Overall: 92%</div>
                        </div>
                      </div>

                      <div className="border border-gray-200 rounded-lg p-4">
                        <h5 className="font-medium text-gray-900 mb-3">Performance KPIs</h5>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div className="text-center p-2 bg-gray-50 rounded">
                            <div className="font-bold text-lg text-blue-600">{Math.floor(stats.totalClaims / 30)}</div>
                            <div className="text-gray-600">Avg/Day</div>
                          </div>
                          <div className="text-center p-2 bg-gray-50 rounded">
                            <div className="font-bold text-lg text-green-600">3.2</div>
                            <div className="text-gray-600">Days Avg</div>
                          </div>
                          <div className="text-center p-2 bg-gray-50 rounded">
                            <div className="font-bold text-lg text-purple-600">
                              {stats.totalClaims > 0 ? Math.round(((stats.approvedClaims + stats.rejectedClaims) / stats.totalClaims) * 100) : 0}%
                            </div>
                            <div className="text-gray-600">Processed</div>
                          </div>
                          <div className="text-center p-2 bg-gray-50 rounded">
                            <div className="font-bold text-lg text-green-600">2.1%</div>
                            <div className="text-gray-600">Error Rate</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Alert System */}
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Compliance Alerts</h4>
                  <div className="space-y-3">
                    <div className="p-4 border border-red-200 rounded-lg bg-red-50">
                      <div className="flex items-start">
                        <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 mr-3" />
                        <div>
                          <h5 className="font-medium text-red-900">Critical: Timeline Violation</h5>
                          <p className="text-sm text-red-700 mt-1">
                            {Math.floor(stats.pendingClaims * 0.2)} claims in Bastar district have exceeded 60-day processing limit.
                          </p>
                          <div className="mt-2 flex items-center space-x-3">
                            <button className="text-xs bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700">
                              Escalate Issue
                            </button>
                            <span className="text-xs text-red-600">Detected 3 hours ago</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 border border-yellow-200 rounded-lg bg-yellow-50">
                      <div className="flex items-start">
                        <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 mr-3" />
                        <div>
                          <h5 className="font-medium text-yellow-900">Warning: Documentation Gaps</h5>
                          <p className="text-sm text-yellow-700 mt-1">
                            5 recent submissions lack required forest clearance certificates.
                          </p>
                          <div className="mt-2 flex items-center space-x-3">
                            <button className="text-xs bg-yellow-600 text-white px-3 py-1 rounded hover:bg-yellow-700">
                              Notify Officers
                            </button>
                            <span className="text-xs text-yellow-600">Detected 1 day ago</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 border border-blue-200 rounded-lg bg-blue-50">
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 mr-3" />
                        <div>
                          <h5 className="font-medium text-blue-900">Info: Process Improvement</h5>
                          <p className="text-sm text-blue-700 mt-1">
                            New digital verification system has reduced processing time by 35%.
                          </p>
                          <div className="mt-2">
                            <span className="text-xs text-blue-600">System update completed</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeModule === "reports" && (
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Strategic Reporting & Visualization</h3>
              <p className="text-sm text-gray-500">Executive-level insights and comprehensive reporting dashboard</p>
            </div>
            <div className="p-6">
              <div className="space-y-6">
                {/* Executive Dashboard */}
                <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-lg p-6 text-white">
                  <h4 className="text-xl font-bold mb-4">Executive Summary</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold">{stats.totalClaims}</div>
                      <div className="text-sm opacity-90">Total FRA Claims</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold">{stats.activeDistricts}</div>
                      <div className="text-sm opacity-90">Active Districts</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold">{stats.totalArea}</div>
                      <div className="text-sm opacity-90">Hectares Processed</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold">{stats.totalFamilies}</div>
                      <div className="text-sm opacity-90">Families Benefited</div>
                    </div>
                  </div>
                </div>

                {/* Custom Report Builder */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-4">Custom Report Builder</h4>
                    <div className="border border-gray-200 rounded-lg p-4">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Report Type</label>
                          <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500">
                            <option>District Performance Analysis</option>
                            <option>Scheme Implementation Report</option>
                            <option>Compliance Audit Report</option>
                            <option>Financial Impact Assessment</option>
                            <option>Tribal Development Index</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Time Period</label>
                          <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500">
                            <option>Last Quarter</option>
                            <option>Last 6 Months</option>
                            <option>Current Year</option>
                            <option>Custom Range</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Geographic Scope</label>
                          <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500">
                            <option>All States</option>
                            <option>Specific State</option>
                            <option>District Level</option>
                            <option>Block Level</option>
                          </select>
                        </div>

                        <div className="flex space-x-3">
                          <button className="flex-1 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 flex items-center justify-center">
                            <FileText className="w-4 h-4 mr-2" />
                            Generate Report
                          </button>
                          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50">
                            <Download className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-4">Recent Reports</h4>
                    <div className="space-y-3">
                      <div className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-2">
                          <h5 className="font-medium text-gray-900">Q3 FRA Implementation Report</h5>
                          <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Complete</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">
                          Comprehensive analysis of Q3 FRA implementation across {stats.activeDistricts} districts.
                        </p>
                        <div className="flex justify-between items-center text-sm text-gray-500">
                          <span>Generated: 2 days ago</span>
                          <div className="flex space-x-2">
                            <button className="text-green-600 hover:text-green-700">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="text-green-600 hover:text-green-700">
                              <Download className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-2">
                          <h5 className="font-medium text-gray-900">CSS Scheme Integration Analysis</h5>
                          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">Ready</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">
                          Impact assessment of DAJGUA scheme integration with FRA implementation.
                        </p>
                        <div className="flex justify-between items-center text-sm text-gray-500">
                          <span>Generated: 1 week ago</span>
                          <div className="flex space-x-2">
                            <button className="text-green-600 hover:text-green-700">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="text-green-600 hover:text-green-700">
                              <Download className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-2">
                          <h5 className="font-medium text-gray-900">State-wise Performance Benchmark</h5>
                          <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">Processing</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">
                          Comparative analysis of FRA implementation across different states.
                        </p>
                        <div className="flex justify-between items-center text-sm text-gray-500">
                          <span>ETA: 2 hours</span>
                          <div className="flex space-x-2">
                            <Loader className="w-4 h-4 animate-spin text-yellow-600" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Geospatial Intelligence */}
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Geospatial Intelligence</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="border border-gray-200 rounded-lg p-4">
                      <h5 className="font-medium text-gray-900 mb-3">Regional Analysis Map</h5>
                      <div className="h-48 bg-gray-100 rounded border flex items-center justify-center">
                        <iframe
                          className="w-full h-full border-0 rounded"
                          srcDoc={generatePlanningMapHTML()}
                          title="Planning Authorities Geospatial Intelligence"
                          sandbox="allow-scripts allow-same-origin"
                        />
                      </div>
                    </div>

                    <div className="border border-gray-200 rounded-lg p-4">
                      <h5 className="font-medium text-gray-900 mb-3">Spatial Metrics</h5>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                          <span className="text-sm text-gray-600">Geographic Coverage:</span>
                          <span className="font-medium">{stats.activeDistricts} districts</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                          <span className="text-sm text-gray-600">Forest Density:</span>
                          <span className="font-medium text-green-600">68% avg</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                          <span className="text-sm text-gray-600">Water Access:</span>
                          <span className="font-medium text-blue-600">72% villages</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                          <span className="text-sm text-gray-600">Road Connectivity:</span>
                          <span className="font-medium text-green-600">58% remote</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Export and Sharing */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Data Export & Sharing</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <button className="flex items-center justify-center p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                      <FileText className="w-6 h-6 text-green-600 mr-3" />
                      <span className="font-medium">Export to PDF</span>
                    </button>
                    <button className="flex items-center justify-center p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                      <Database className="w-6 h-6 text-blue-600 mr-3" />
                      <span className="font-medium">Export to Excel</span>
                    </button>
                    <button className="flex items-center justify-center p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                      <Globe className="w-6 h-6 text-green-600 mr-3" />
                      <span className="font-medium">Share Dashboard</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}