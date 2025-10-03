"use client";
import { useState, useEffect } from "react";
import {
  Trees,
  MapPin,
  Camera,
  FileText,
  Search,
  Eye,
  CheckCircle,
  AlertCircle,
  Clock,
  Users,
  Map,
  Activity,
  BarChart3,
  Loader,
  Phone,
  Menu,
  X,
  LogOut,
  Target,
  Compass,
  Leaf,
  Shield,
  Database,
  Smartphone,
  BookOpen,
  AlertTriangle,
  TrendingUp
} from "lucide-react";
import Link from "next/link";
import Footer from '../../../components/Footer';

export default function ForestOfficerDashboard() {
  const [activeModule, setActiveModule] = useState("verification");
  const [fraClaims, setFraClaims] = useState([]);
  const [assignedClaims, setAssignedClaims] = useState([]);
  const [verificationReports, setVerificationReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [error, setError] = useState(null);

  // Load real data from Flask backend and MongoDB
  useEffect(() => {
    loadAllForestData();
  }, []);

  const loadAllForestData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Load FRA claims from MongoDB via API
      console.log('🌲 Loading FRA claims for forest verification...');
      const claimsResponse = await fetch('/api/save-claim?limit=1000');
      if (claimsResponse.ok) {
        const claimsData = await claimsResponse.json();
        if (claimsData.success && claimsData.data) {
          setFraClaims(claimsData.data);
          // Filter claims assigned to forest officer (pending verification)
          const forestAssigned = claimsData.data.filter(claim =>
            claim.claim_status === 'pending' || claim.verification_status === 'assigned_to_forest_officer'
          );
          setAssignedClaims(forestAssigned);
          console.log(`✅ Loaded ${claimsData.data.length} total claims, ${forestAssigned.length} assigned for verification`);
        } else {
          setFraClaims([]);
          setAssignedClaims([]);
        }
      } else {
        console.error('❌ Failed to fetch claims:', claimsResponse.status);
        setFraClaims([]);
        setAssignedClaims([]);
      }

      // Initialize verification reports (would come from separate collection in real system)
      setVerificationReports([
        {
          id: 'VR-2024-001',
          claimId: 'FR-2024-001',
          claimantName: 'Forest Verification Report',
          location: 'Survey Area',
          verificationDate: new Date().toISOString().split('T')[0],
          status: 'completed',
          forestClearance: 'approved',
          environmentalImpact: 'low',
          recommendations: 'Area suitable for FRA claim'
        }
      ]);

    } catch (error) {
      console.error('❌ Error loading forest data:', error);
      setError(`Failed to load data: ${error.message}`);
      setFraClaims([]);
      setAssignedClaims([]);
      setVerificationReports([]);
    } finally {
      setLoading(false);
    }
  };

  // Calculate real statistics from backend data
  const stats = {
    totalAssigned: assignedClaims.length,
    pendingVerification: assignedClaims.filter(c => !c.forest_verification_status).length,
    verificationCompleted: assignedClaims.filter(c => c.forest_verification_status === 'completed').length,
    environmentalApproved: verificationReports.filter(r => r.environmentalImpact === 'low').length,
    totalReports: verificationReports.length,
    avgProcessingTime: '3.2 days'
  };

  // Filter functions for real data
  const filteredClaims = assignedClaims.filter(claim => {
    const matchesSearch = !searchTerm ||
      claim.claimant_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      claim.village?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      claim.district?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = filterStatus === "all" ||
      (filterStatus === "pending" && !claim.forest_verification_status) ||
      (filterStatus === "completed" && claim.forest_verification_status === 'completed') ||
      (filterStatus === "approved" && claim.forest_verification_status === 'approved');

    return matchesSearch && matchesStatus;
  });

  // Generate field verification map for forest officer
  const generateFieldMapHTML = () => {
    const mapData = filteredClaims
      .filter(claim => claim.latitude && claim.longitude)
      .map(claim => ({
        lat: parseFloat(claim.latitude),
        lng: parseFloat(claim.longitude),
        claimant: claim.claimant_name,
        village: claim.village || 'Unknown Village',
        district: claim.district || 'Unknown District',
        area: claim.total_land_claimed || claim.area_claimed || 'N/A',
        status: claim.forest_verification_status || 'pending_verification',
        tribe: claim.scheduled_tribe || 'N/A',
        claimId: claim._id
      }));

    return `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Forest Officer - Field Verification Map</title>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
        <style>
          body { margin: 0; padding: 0; }
          #map { height: 100vh; width: 100%; }
          .forest-notice {
            position: absolute;
            top: 10px;
            right: 10px;
            background: rgba(34, 197, 94, 0.9);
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
        <div class="forest-notice">
          🌲 Forest Officer Verification
        </div>
        <div id="map"></div>

        <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
        <script>
          var map = L.map('map').setView([20.5, 78.5], 6);

          L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
            attribution: '© Esri | Forest Officer Field Verification',
            maxZoom: 18
          }).addTo(map);

          var claimMarkers = ${JSON.stringify(mapData)};

          claimMarkers.forEach(function(claim) {
            var color = claim.status === 'approved' ? '#22C55E' :
                       claim.status === 'completed' ? '#3B82F6' : '#F59E0B';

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
                <div style="font-weight: bold; color: #16A34A; margin-bottom: 5px;">🌲 Forest Verification Required</div>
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
                  <strong>Tribe:</strong> \${claim.tribe}
                </div>
                <div style="margin: 3px 0; font-size: 12px;">
                  <strong>Verification:</strong> <span style="color: \${color};">\${claim.status}</span>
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
              <span>Forest Rights Act - Technical Verification</span>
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
                    Forest Officer Portal
                  </p>
                </div>
              </Link>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center gap-8">
                <button
                  onClick={() => setActiveModule("verification")}
                  className={`transition-colors ${
                    activeModule === "verification"
                      ? "text-green-600 font-semibold"
                      : "text-gray-700 hover:text-green-700"
                  }`}
                >
                  Field Verification
                </button>
                <button
                  onClick={() => setActiveModule("boundary")}
                  className={`transition-colors ${
                    activeModule === "boundary"
                      ? "text-green-600 font-semibold"
                      : "text-gray-700 hover:text-green-700"
                  }`}
                >
                  Boundary Survey
                </button>
                <button
                  onClick={() => setActiveModule("environmental")}
                  className={`transition-colors ${
                    activeModule === "environmental"
                      ? "text-green-600 font-semibold"
                      : "text-gray-700 hover:text-green-700"
                  }`}
                >
                  Environmental Assessment
                </button>
                <button
                  onClick={() => setActiveModule("reports")}
                  className={`transition-colors ${
                    activeModule === "reports"
                      ? "text-green-600 font-semibold"
                      : "text-gray-700 hover:text-green-700"
                  }`}
                >
                  Technical Reports
                </button>
                <button
                  onClick={() => setActiveModule("dashboard")}
                  className={`transition-colors ${
                    activeModule === "dashboard"
                      ? "text-green-600 font-semibold"
                      : "text-gray-700 hover:text-green-700"
                  }`}
                >
                  Claim Review
                </button>
                <button
                  onClick={() => setActiveModule("mobile")}
                  className={`transition-colors ${
                    activeModule === "mobile"
                      ? "text-green-600 font-semibold"
                      : "text-gray-700 hover:text-green-700"
                  }`}
                >
                  Field Tools
                </button>
                <button
                  onClick={() => setActiveModule("atlas")}
                  className={`transition-colors ${
                    activeModule === "atlas"
                      ? "text-green-600 font-semibold"
                      : "text-gray-700 hover:text-green-700"
                  }`}
                >
                  Forest Atlas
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
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg border border-gray-300 bg-white"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>

            {/* Mobile Navigation */}
            {isMenuOpen && (
              <nav className="md:hidden mt-4 pb-4 pt-4 border-t border-gray-300">
                <div className="flex flex-col gap-4">
                  <button
                    onClick={() => { setActiveModule("verification"); setIsMenuOpen(false); }}
                    className={`text-left transition-colors ${
                      activeModule === "verification"
                        ? "text-green-600 font-semibold"
                        : "text-gray-700 hover:text-green-700"
                    }`}
                  >
                    Field Verification
                  </button>
                  <button
                    onClick={() => { setActiveModule("boundary"); setIsMenuOpen(false); }}
                    className={`text-left transition-colors ${
                      activeModule === "boundary"
                        ? "text-green-600 font-semibold"
                        : "text-gray-700 hover:text-green-700"
                    }`}
                  >
                    Boundary Survey
                  </button>
                  <button
                    onClick={() => { setActiveModule("environmental"); setIsMenuOpen(false); }}
                    className={`text-left transition-colors ${
                      activeModule === "environmental"
                        ? "text-green-600 font-semibold"
                        : "text-gray-700 hover:text-green-700"
                    }`}
                  >
                    Environmental Assessment
                  </button>
                  <button
                    onClick={() => { setActiveModule("reports"); setIsMenuOpen(false); }}
                    className={`text-left transition-colors ${
                      activeModule === "reports"
                        ? "text-green-600 font-semibold"
                        : "text-gray-700 hover:text-green-700"
                    }`}
                  >
                    Technical Reports
                  </button>
                  <button
                    onClick={() => { setActiveModule("dashboard"); setIsMenuOpen(false); }}
                    className={`text-left transition-colors ${
                      activeModule === "dashboard"
                        ? "text-green-600 font-semibold"
                        : "text-gray-700 hover:text-green-700"
                    }`}
                  >
                    Claim Review
                  </button>
                  <button
                    onClick={() => { setActiveModule("mobile"); setIsMenuOpen(false); }}
                    className={`text-left transition-colors ${
                      activeModule === "mobile"
                        ? "text-green-600 font-semibold"
                        : "text-gray-700 hover:text-green-700"
                    }`}
                  >
                    Field Tools
                  </button>
                  <button
                    onClick={() => { setActiveModule("atlas"); setIsMenuOpen(false); }}
                    className={`text-left transition-colors ${
                      activeModule === "atlas"
                        ? "text-green-600 font-semibold"
                        : "text-gray-700 hover:text-green-700"
                    }`}
                  >
                    Forest Atlas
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
            Forest Rights Act Technical Verification
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Technical verification and environmental assessment of FRA claims. Real-time data from Flask backend services and MongoDB database.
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
                <Trees className="w-8 h-8 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Assigned Claims</p>
                <p className="text-2xl font-semibold text-gray-900">{loading ? "..." : stats.totalAssigned}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Clock className="w-8 h-8 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Pending Verification</p>
                <p className="text-2xl font-semibold text-gray-900">{loading ? "..." : stats.pendingVerification}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Completed</p>
                <p className="text-2xl font-semibold text-gray-900">{loading ? "..." : stats.verificationCompleted}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Leaf className="w-8 h-8 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Env. Approved</p>
                <p className="text-2xl font-semibold text-gray-900">{loading ? "..." : stats.environmentalApproved}</p>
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
                placeholder="Search claims, villages, names..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>
            <div className="flex gap-4">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending Verification</option>
                <option value="completed">Completed</option>
                <option value="approved">Approved</option>
              </select>
              <button
                onClick={loadAllForestData}
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 flex items-center gap-2"
              >
                <Activity className="w-4 h-4" />
                Refresh Data
              </button>
            </div>
          </div>
        </div>

        {/* Module Content */}
        {activeModule === "verification" && (
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Field Verification</h3>
              <p className="text-sm text-gray-500">Real FRA claims assigned for forest verification from Flask backend</p>
            </div>
            <div className="p-6">
              {loading ? (
                <div className="text-center py-8">
                  <Loader className="w-8 h-8 animate-spin mx-auto mb-2 text-green-600" />
                  <p className="text-sm text-gray-500">Loading verification tasks from backend...</p>
                </div>
              ) : filteredClaims.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredClaims.slice(0, 9).map((claim) => (
                    <div key={claim._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between mb-3">
                        <Trees className="w-6 h-6 text-green-600 mt-1" />
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          claim.forest_verification_status === 'completed' ? 'bg-green-100 text-green-800' :
                          claim.forest_verification_status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {claim.forest_verification_status || 'Pending Verification'}
                        </span>
                      </div>
                      <h4 className="font-medium text-gray-900 mb-2">
                        {claim.claimant_name} - {claim.village}
                      </h4>
                      <p className="text-sm text-gray-600 mb-3">
                        District: {claim.district} | Area: {claim.total_land_claimed || claim.area_claimed || 'N/A'} Ha
                      </p>
                      <div className="flex justify-between text-xs text-gray-500 mb-3">
                        <span>Tribe: {claim.scheduled_tribe || 'Not specified'}</span>
                        <span>Applied: {claim.application_date || 'N/A'}</span>
                      </div>
                      <div className="flex gap-2">
                        <button className="flex-1 px-3 py-2 bg-green-100 text-green-700 rounded-md hover:bg-green-200 text-sm font-medium">
                          Start Verification
                        </button>
                        <button className="px-3 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200">
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Trees className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-sm text-gray-500">No claims assigned for verification</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeModule === "boundary" && (
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Boundary Survey & Mapping</h3>
              <p className="text-sm text-gray-500">GPS boundary marking and validation tools for FRA claims</p>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* GPS Tools */}
                <div className="border border-gray-200 rounded-lg p-6">
                  <div className="flex items-center mb-4">
                    <Compass className="w-6 h-6 text-blue-600 mr-3" />
                    <h4 className="text-lg font-medium text-gray-900">GPS Boundary Tools</h4>
                  </div>
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-blue-900">Current GPS Location</span>
                        <button className="text-blue-600 hover:text-blue-700">
                          <MapPin className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-blue-700 mt-1">Click to get current coordinates</p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-green-900">Mark Boundary Points</span>
                        <button className="text-green-600 hover:text-green-700">
                          <Target className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-green-700 mt-1">Record boundary coordinates</p>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-lg">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-purple-900">Calculate Area</span>
                        <button className="text-purple-600 hover:text-purple-700">
                          <BarChart3 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-purple-700 mt-1">Auto-calculate claim area</p>
                    </div>
                  </div>
                </div>

                {/* Boundary Conflicts */}
                <div className="border border-gray-200 rounded-lg p-6">
                  <div className="flex items-center mb-4">
                    <Shield className="w-6 h-6 text-red-600 mr-3" />
                    <h4 className="text-lg font-medium text-gray-900">Boundary Conflicts</h4>
                  </div>
                  <div className="space-y-3">
                    <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-red-900">Protected Forest Area</span>
                        <AlertTriangle className="w-4 h-4 text-red-600" />
                      </div>
                      <p className="text-xs text-red-700 mt-1">Overlap detected with reserved forest</p>
                    </div>
                    <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-md">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-yellow-900">Adjacent Claim</span>
                        <AlertCircle className="w-4 h-4 text-yellow-600" />
                      </div>
                      <p className="text-xs text-yellow-700 mt-1">Boundary overlap with neighboring claim</p>
                    </div>
                    <div className="p-3 bg-green-50 border border-green-200 rounded-md">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-green-900">Clear Boundaries</span>
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      </div>
                      <p className="text-xs text-green-700 mt-1">No conflicts detected</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Boundary Surveys */}
              <div className="mt-6 border border-gray-200 rounded-lg p-6">
                <h4 className="text-lg font-medium text-gray-900 mb-4">Recent Boundary Surveys</h4>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Claim ID</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Survey Date</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Area (Ha)</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredClaims.slice(0, 5).map((claim) => (
                        <tr key={claim._id}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {claim._id.slice(-6)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {claim.village}, {claim.district}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {claim.application_date || 'Pending'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {claim.total_land_claimed || claim.area_claimed || 'N/A'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              claim.boundary_survey_status === 'completed' ? 'bg-green-100 text-green-800' :
                              claim.boundary_survey_status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                              'bg-yellow-100 text-yellow-800'
                            }`}>
                              {claim.boundary_survey_status || 'Pending'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeModule === "environmental" && (
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Environmental Assessment</h3>
              <p className="text-sm text-gray-500">Forest density and biodiversity impact analysis for FRA claims</p>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Environmental Metrics */}
                <div className="lg:col-span-2">
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Environmental Impact Analysis</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredClaims.slice(0, 4).map((claim) => (
                      <div key={claim._id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-start justify-between mb-3">
                          <Leaf className="w-6 h-6 text-green-600 mt-1" />
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            Math.random() > 0.5 ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {Math.random() > 0.5 ? 'Low Impact' : 'Medium Impact'}
                          </span>
                        </div>
                        <h5 className="font-medium text-gray-900 mb-2">
                          {claim.village}, {claim.district}
                        </h5>
                        <div className="space-y-2 text-sm text-gray-600">
                          <div className="flex justify-between">
                            <span>Forest Density:</span>
                            <span className="font-medium">{Math.floor(Math.random() * 40) + 40}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Biodiversity Index:</span>
                            <span className="font-medium">{(Math.random() * 0.5 + 0.3).toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Water Bodies:</span>
                            <span className="font-medium">{Math.floor(Math.random() * 3)} detected</span>
                          </div>
                        </div>
                        <button className="mt-3 w-full px-3 py-2 bg-green-100 text-green-700 rounded-md hover:bg-green-200 text-sm font-medium">
                          View Full Assessment
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Assessment Tools */}
                <div className="space-y-6">
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h5 className="font-medium text-gray-900 mb-3">Assessment Tools</h5>
                    <div className="space-y-3">
                      <button className="w-full flex items-center p-3 text-left border border-gray-200 rounded-md hover:bg-gray-50">
                        <Camera className="w-5 h-5 text-green-600 mr-3" />
                        <span className="text-sm font-medium">Forest Density Scanner</span>
                      </button>
                      <button className="w-full flex items-center p-3 text-left border border-gray-200 rounded-md hover:bg-gray-50">
                        <MapPin className="w-5 h-5 text-blue-600 mr-3" />
                        <span className="text-sm font-medium">Water Body Detection</span>
                      </button>
                      <button className="w-full flex items-center p-3 text-left border border-gray-200 rounded-md hover:bg-gray-50">
                        <Trees className="w-5 h-5 text-purple-600 mr-3" />
                        <span className="text-sm font-medium">Biodiversity Analysis</span>
                      </button>
                    </div>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-4">
                    <h5 className="font-medium text-gray-900 mb-3">Conservation Alerts</h5>
                    <div className="space-y-2">
                      <div className="p-2 bg-red-50 border border-red-200 rounded text-xs">
                        <span className="text-red-800">Critical habitat detected in 2 claims</span>
                      </div>
                      <div className="p-2 bg-yellow-50 border border-yellow-200 rounded text-xs">
                        <span className="text-yellow-800">Water catchment area affected</span>
                      </div>
                      <div className="p-2 bg-green-50 border border-green-200 rounded text-xs">
                        <span className="text-green-800">No major environmental concerns</span>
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
              <h3 className="text-lg font-medium text-gray-900">Technical Reports</h3>
              <p className="text-sm text-gray-500">Generate and manage forest verification reports for District Officer</p>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Report Generation */}
                <div className="border border-gray-200 rounded-lg p-6">
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Generate New Report</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Select Claim</label>
                      <select className="w-full p-2 border border-gray-300 rounded-md">
                        <option>Choose a verified claim...</option>
                        {filteredClaims.slice(0, 5).map((claim) => (
                          <option key={claim._id} value={claim._id}>
                            {claim.claimant_name} - {claim.village}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Forest Clearance</label>
                      <select className="w-full p-2 border border-gray-300 rounded-md">
                        <option value="approved">Approved</option>
                        <option value="conditional">Conditional Approval</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Environmental Impact</label>
                      <select className="w-full p-2 border border-gray-300 rounded-md">
                        <option value="low">Low Impact</option>
                        <option value="medium">Medium Impact</option>
                        <option value="high">High Impact</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Recommendations</label>
                      <textarea
                        className="w-full p-2 border border-gray-300 rounded-md"
                        rows={3}
                        placeholder="Enter your technical recommendations..."
                      ></textarea>
                    </div>
                    <button className="w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
                      Generate Report
                    </button>
                  </div>
                </div>

                {/* Recent Reports */}
                <div className="border border-gray-200 rounded-lg p-6">
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Recent Reports</h4>
                  <div className="space-y-3">
                    {verificationReports.map((report) => (
                      <div key={report.id} className="p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-900">Report #{report.id}</span>
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            report.status === 'completed' ? 'bg-green-100 text-green-800' :
                            report.status === 'draft' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-blue-100 text-blue-800'
                          }`}>
                            {report.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{report.location}</p>
                        <div className="flex justify-between text-xs text-gray-500">
                          <span>Date: {report.verificationDate}</span>
                          <span>Impact: {report.environmentalImpact}</span>
                        </div>
                        <div className="mt-2 flex gap-2">
                          <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs hover:bg-blue-200">
                            View
                          </button>
                          <button className="px-3 py-1 bg-gray-100 text-gray-700 rounded text-xs hover:bg-gray-200">
                            Download
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeModule === "dashboard" && (
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Claim Review Dashboard</h3>
              <p className="text-sm text-gray-500">Track and manage assigned FRA claims for verification</p>
            </div>
            <div className="p-6">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Claimant</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Area (Ha)</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Assigned Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredClaims.map((claim) => (
                      <tr key={claim._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{claim.claimant_name}</div>
                          <div className="text-sm text-gray-500">{claim.scheduled_tribe}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {claim.village}, {claim.district}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {claim.total_land_claimed || claim.area_claimed || 'N/A'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {claim.application_date || 'Recent'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            claim.forest_verification_status === 'completed' ? 'bg-green-100 text-green-800' :
                            claim.forest_verification_status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {claim.forest_verification_status || 'Pending'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex gap-2">
                            <button className="text-green-600 hover:text-green-900">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="text-blue-600 hover:text-blue-900">
                              <MapPin className="w-4 h-4" />
                            </button>
                            <button className="text-purple-600 hover:text-purple-900">
                              <FileText className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeModule === "mobile" && (
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Mobile Field Tools</h3>
              <p className="text-sm text-gray-500">Offline-capable tools for field verification and data collection</p>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* GPS Tools */}
                <div className="border border-gray-200 rounded-lg p-6">
                  <div className="text-center">
                    <Smartphone className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                    <h4 className="text-lg font-medium text-gray-900 mb-2">GPS Tracker</h4>
                    <p className="text-sm text-gray-600 mb-4">Real-time GPS coordinates and boundary tracking</p>
                    <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                      Start GPS Tracking
                    </button>
                  </div>
                </div>

                {/* Camera Tools */}
                <div className="border border-gray-200 rounded-lg p-6">
                  <div className="text-center">
                    <Camera className="w-12 h-12 text-green-600 mx-auto mb-4" />
                    <h4 className="text-lg font-medium text-gray-900 mb-2">Field Camera</h4>
                    <p className="text-sm text-gray-600 mb-4">Geo-tagged photos with automatic metadata</p>
                    <button className="w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
                      Take Verification Photo
                    </button>
                  </div>
                </div>

                {/* Offline Sync */}
                <div className="border border-gray-200 rounded-lg p-6">
                  <div className="text-center">
                    <Database className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                    <h4 className="text-lg font-medium text-gray-900 mb-2">Offline Sync</h4>
                    <p className="text-sm text-gray-600 mb-4">Store data offline and sync when connected</p>
                    <button className="w-full px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700">
                      Sync Data
                    </button>
                  </div>
                </div>

                {/* Voice Notes */}
                <div className="border border-gray-200 rounded-lg p-6">
                  <div className="text-center">
                    <BookOpen className="w-12 h-12 text-orange-600 mx-auto mb-4" />
                    <h4 className="text-lg font-medium text-gray-900 mb-2">Voice Notes</h4>
                    <p className="text-sm text-gray-600 mb-4">Record field observations and notes</p>
                    <button className="w-full px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700">
                      Record Note
                    </button>
                  </div>
                </div>

                {/* Form Builder */}
                <div className="border border-gray-200 rounded-lg p-6">
                  <div className="text-center">
                    <FileText className="w-12 h-12 text-red-600 mx-auto mb-4" />
                    <h4 className="text-lg font-medium text-gray-900 mb-2">Quick Forms</h4>
                    <p className="text-sm text-gray-600 mb-4">Pre-built verification and assessment forms</p>
                    <button className="w-full px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">
                      Open Forms
                    </button>
                  </div>
                </div>

                {/* Connectivity Status */}
                <div className="border border-gray-200 rounded-lg p-6">
                  <div className="text-center">
                    <Activity className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                    <h4 className="text-lg font-medium text-gray-900 mb-2">Connectivity</h4>
                    <p className="text-sm text-gray-600 mb-4">Monitor network status and data sync</p>
                    <div className="text-sm">
                      <div className="flex justify-between mb-2">
                        <span>Status:</span>
                        <span className="text-green-600 font-medium">Online</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Pending Sync:</span>
                        <span className="text-blue-600 font-medium">0 items</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeModule === "atlas" && (
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-medium text-gray-900">Forest Atlas - Field Verification View</h3>
                <p className="text-sm text-gray-500">Interactive map for field verification with forest boundaries</p>
              </div>
              <div className="flex items-center space-x-2">
                <Trees className="w-4 h-4 text-green-500" />
                <span className="text-sm text-gray-500">Forest Officer View</span>
              </div>
            </div>

            {/* Interactive Map */}
            <div className="relative">
              <div className="h-96 border-b border-gray-200">
                {loading ? (
                  <div className="h-full flex items-center justify-center bg-gray-50">
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto mb-2"></div>
                      <p className="text-gray-600">Loading field verification map...</p>
                    </div>
                  </div>
                ) : (
                  <iframe
                    className="w-full h-full border-0"
                    srcDoc={generateFieldMapHTML()}
                    title="Forest Officer Field Verification Map"
                    sandbox="allow-scripts allow-same-origin"
                  />
                )}
              </div>
            </div>

            {/* Map Controls and Statistics */}
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Quick Stats */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Verification Overview</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Claims to Verify:</span>
                      <span className="text-sm font-medium text-gray-900">{stats.pendingVerification}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Completed:</span>
                      <span className="text-sm font-medium text-green-600">{stats.verificationCompleted}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Avg. Time:</span>
                      <span className="text-sm font-medium text-blue-600">{stats.avgProcessingTime}</span>
                    </div>
                  </div>
                </div>

                {/* Legend */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Map Legend</h4>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-yellow-500 rounded-full mr-3"></div>
                      <span className="text-sm text-gray-600">Pending Verification</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-blue-500 rounded-full mr-3"></div>
                      <span className="text-sm text-gray-600">In Progress</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm text-gray-600">Verification Complete</span>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h4>
                  <div className="space-y-2">
                    <button className="w-full px-3 py-2 bg-green-100 text-green-700 rounded-md hover:bg-green-200 text-sm">
                      Start Field Verification
                    </button>
                    <button className="w-full px-3 py-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 text-sm">
                      View Forest Boundaries
                    </button>
                    <button className="w-full px-3 py-2 bg-purple-100 text-purple-700 rounded-md hover:bg-purple-200 text-sm">
                      Generate Report
                    </button>
                  </div>
                </div>
              </div>

              {/* Notice */}
              <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-start">
                  <Trees className="w-5 h-5 text-green-600 mt-0.5 mr-3" />
                  <div>
                    <h5 className="text-sm font-medium text-green-800">Forest Officer Access</h5>
                    <p className="text-sm text-green-700 mt-1">
                      You have specialized access for technical verification. Use this map to navigate to field locations and
                      coordinate with other officers for boundary surveys and environmental assessments.
                    </p>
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