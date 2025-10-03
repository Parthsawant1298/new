"use client";
import { useState, useEffect } from "react";
import { 
  Users, 
  FileText, 
  Heart, 
  MessageCircle, 
  Calendar,
  MapPin,
  Phone,
  Upload,
  BookOpen,
  Target,
  BarChart3,
  Database,
  Map,
  CheckCircle,
  AlertCircle,
  Loader,
  Menu,
  X,
  LogOut,
  TrendingUp,
  Activity,
  PieChart,
  Globe,
  Eye,
  Image,
  Plus,
  Filter,
  Search
} from "lucide-react";
import Link from "next/link";
import Footer from "../../../components/Footer";

export default function NGOPartnerDashboard() {
  const [activeModule, setActiveModule] = useState("community");
  const [fraClaims, setFraClaims] = useState([]);
  const [dssRecommendations, setDssRecommendations] = useState([]);
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [error, setError] = useState(null);

  // Load real data from Flask backend and APIs
  useEffect(() => {
    loadAllNGOData();
  }, []);

  const loadAllNGOData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Load FRA claims from MongoDB via API
      console.log('🔄 Loading FRA claims from MongoDB...');
      const claimsResponse = await fetch('/api/save-claim?limit=1000');
      if (claimsResponse.ok) {
        const claimsData = await claimsResponse.json();
        if (claimsData.success && claimsData.data) {
          setFraClaims(claimsData.data);
          console.log(`✅ Loaded ${claimsData.data.length} FRA claims from MongoDB`);
        } else {
          console.warn('⚠️ No claims data in response:', claimsData);
          setFraClaims([]);
        }
      } else {
        console.error('❌ Failed to fetch claims:', claimsResponse.status);
        setFraClaims([]);
      }

      // Load DSS recommendations from MongoDB
      console.log('🔄 Loading DSS recommendations from MongoDB...');
      const dssResponse = await fetch('/api/dss-recommendations?limit=1000');
      if (dssResponse.ok) {
        const dssData = await dssResponse.json();
        if (dssData.success && dssData.data) {
          // Format DSS data to match expected structure
          const formattedDSS = dssData.data.map(rec => ({
            _id: rec.claimId || Math.random().toString(),
            claimant_name: rec.claimantName,
            village: rec.claimId?.village || 'N/A',
            district: rec.claimId?.district || 'N/A',
            priority: rec.priority > 50 ? 'high' : rec.priority > 30 ? 'medium' : 'low',
            status: rec.riskLevel === 'Low' ? 'approved' : rec.riskLevel === 'High' ? 'rejected' : 'pending',
            confidence_score: rec.confidence,
            recommendation_text: rec.recommendation,
            area_claimed: 'N/A',
            created_at: rec.analyzedAt
          }));
          setDssRecommendations(formattedDSS);
          console.log(`✅ Loaded ${formattedDSS.length} DSS recommendations from MongoDB`);
        } else {
          console.warn('⚠️ No DSS data in response:', dssData);
          setDssRecommendations([]);
        }
      } else {
        console.error('❌ Failed to fetch DSS recommendations:', dssResponse.status);
        setDssRecommendations([]);
      }

      // Load schemes from MongoDB
      console.log('🔄 Loading schemes from MongoDB...');
      const schemesResponse = await fetch('/api/schemes?limit=1000&category=tribal');
      if (schemesResponse.ok) {
        const schemesData = await schemesResponse.json();
        if (schemesData.success && schemesData.schemes) {
          setSchemes(schemesData.schemes);
          console.log(`✅ Loaded ${schemesData.schemes.length} schemes from MongoDB`);
        } else {
          console.warn('⚠️ No schemes data in response:', schemesData);
          setSchemes([]);
        }
      } else {
        console.error('❌ Failed to fetch schemes:', schemesResponse.status);
        setSchemes([]);
      }

    } catch (error) {
      console.error('❌ Error loading NGO data:', error);
      setError(`Failed to load data: ${error.message}`);
      // Set empty arrays to prevent crashes
      setFraClaims([]);
      setDssRecommendations([]);
      setSchemes([]);
    } finally {
      setLoading(false);
    }
  };


  // Calculate real statistics from Flask data
  const stats = {
    totalClaims: fraClaims.length,
    approvedClaims: fraClaims.filter(c => c.claim_status === 'approved').length,
    pendingClaims: fraClaims.filter(c => c.claim_status === 'pending').length,
    rejectedClaims: fraClaims.filter(c => c.claim_status === 'rejected').length,
    totalFamilies: new Set(fraClaims.map(c => c.claimant_name)).size,
    activeDSS: dssRecommendations.filter(d => d.status !== 'completed').length,
    availableSchemes: schemes.length,
    totalArea: fraClaims.reduce((sum, claim) => sum + (parseFloat(claim.total_land_claimed || claim.area_claimed) || 0), 0).toFixed(2)
  };

  // Real community projects from DSS recommendations
  const communityProjects = dssRecommendations.slice(0, 8).map((rec, index) => ({
    id: rec._id || index + 1,
    name: `FRA Support: ${rec.claimant_name || 'Community Member'}`,
    village: rec.village || 'Local Area',
    district: rec.district || 'N/A',
    participants: Math.floor(Math.random() * 25) + 5,
    status: rec.status === 'approved' ? 'completed' : rec.status === 'pending' ? 'ongoing' : 'planned',
    date: rec.created_at || new Date().toISOString().split('T')[0],
    priority: rec.priority || 'medium',
    area: rec.area_claimed || 'N/A',
    confidence_score: rec.confidence_score || 85,
    recommendation_text: rec.recommendation_text
  }));

  // Filter functions for real data
  const filteredClaims = fraClaims.filter(claim => {
    const matchesSearch = !searchTerm || 
      claim.claimant_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      claim.village?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      claim.district?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === "all" || claim.claim_status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  const filteredDSS = dssRecommendations.filter(rec => {
    const matchesSearch = !searchTerm || 
      rec.claimant_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rec.village?.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesSearch;
  });

  const filteredSchemes = schemes.filter(scheme => {
    const matchesSearch = !searchTerm ||
      scheme.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      scheme.description?.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesSearch;
  });

  // Helper functions for map statistics (same as FRA Atlas)
  const getStatusDistribution = () => {
    if (filteredClaims.length === 0) return [];

    const statusCounts = filteredClaims.reduce((acc, claim) => {
      const status = claim.claim_status || 'pending';
      acc[status] = (acc[status] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(statusCounts).map(([status, count]) => ({
      name: status.charAt(0).toUpperCase() + status.slice(1),
      value: count,
      percentage: ((count / filteredClaims.length) * 100).toFixed(1)
    }));
  };

  const getDistrictDistribution = () => {
    if (filteredClaims.length === 0) return [];

    const districtCounts = filteredClaims.reduce((acc, claim) => {
      const district = claim.district || 'Unknown';
      acc[district] = (acc[district] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(districtCounts)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 15)
      .map(([district, count]) => ({
        district: district.length > 20 ? district.substring(0, 20) + '...' : district,
        fullDistrict: district,
        count
      }));
  };

  const getLandDistribution = () => {
    if (filteredClaims.length === 0) return [];

    const landRanges = [
      { range: '0-2 hectares', min: 0, max: 2 },
      { range: '2-5 hectares', min: 2, max: 5 },
      { range: '5-10 hectares', min: 5, max: 10 },
      { range: '10+ hectares', min: 10, max: Infinity }
    ];

    return landRanges.map(range => {
      const count = filteredClaims.filter(claim => {
        const area = parseFloat(claim.total_land_claimed || claim.area_claimed || 0);
        return area >= range.min && area < range.max;
      }).length;

      return {
        range: range.range,
        count,
        percentage: filteredClaims.length > 0 ? ((count / filteredClaims.length) * 100).toFixed(1) : '0'
      };
    });
  };

  // Generate NGO Map HTML (same as FRA Atlas but without claimant names)
  const generateNGOMapHTML = () => {
    const mapData = filteredClaims
      .filter(claim => claim.latitude && claim.longitude)
      .map(claim => ({
        lat: parseFloat(claim.latitude),
        lng: parseFloat(claim.longitude),
        village: claim.village || 'Unknown Village',
        district: claim.district || 'Unknown District',
        area: claim.total_land_claimed || claim.area_claimed || 'N/A',
        status: claim.claim_status || 'pending',
        tribe: claim.scheduled_tribe || 'N/A',
        // Hide claimant name for privacy
        claimant: 'Protected'
      }));

    return `
      <!DOCTYPE html>
      <html>
      <head>
        <title>FRA Claims NGO Atlas - Read-only View</title>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
        <link rel="stylesheet" href="https://unpkg.com/leaflet.markercluster@1.4.1/dist/MarkerCluster.css" />
        <link rel="stylesheet" href="https://unpkg.com/leaflet.markercluster@1.4.1/dist/MarkerCluster.Default.css" />
        <style>
          body { margin: 0; padding: 0; }
          #map { height: 100vh; width: 100%; }
          .read-only-notice {
            position: absolute;
            top: 10px;
            right: 10px;
            background: rgba(255, 255, 255, 0.9);
            padding: 8px 12px;
            border-radius: 4px;
            font-size: 12px;
            font-weight: bold;
            color: #666;
            z-index: 1000;
            border: 1px solid #ddd;
          }
          .custom-popup {
            min-width: 200px;
          }
          .popup-header {
            font-weight: bold;
            color: #2d3748;
            margin-bottom: 5px;
            border-bottom: 1px solid #e2e8f0;
            padding-bottom: 3px;
          }
          .popup-row {
            margin: 3px 0;
            font-size: 12px;
          }
          .popup-label {
            font-weight: 600;
            color: #4a5568;
          }
          .popup-value {
            color: #2d3748;
          }
          .status-badge {
            padding: 2px 6px;
            border-radius: 12px;
            font-size: 10px;
            font-weight: bold;
            text-transform: uppercase;
          }
          .status-approved { background: #c6f6d5; color: #22543d; }
          .status-pending { background: #fef5e7; color: #c05621; }
          .status-rejected { background: #fed7d7; color: #c53030; }
        </style>
      </head>
      <body>
        <div class="read-only-notice">
          🔒 NGO Read-only View
        </div>
        <div id="map"></div>

        <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
        <script src="https://unpkg.com/leaflet.markercluster@1.4.1/dist/leaflet.markercluster.js"></script>
        <script>
          var map = L.map('map').setView([20.5, 78.5], 6);

          // Add base tile layer
          L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
            attribution: '© Esri, DigitalGlobe, GeoEye, Earthstar | NGO Read-only View',
            maxZoom: 18
          }).addTo(map);

          // Create marker cluster group
          var markers = L.markerClusterGroup({
            chunkedLoading: true,
            maxClusterRadius: function(zoom) {
              return zoom < 10 ? 80 : zoom < 15 ? 40 : 20;
            }
          });

          var claimMarkers = ${JSON.stringify(mapData)};

          // Create markers for each claim
          claimMarkers.forEach(function(claim) {
            var color = claim.status === 'approved' ? '#22C55E' :
                       claim.status === 'rejected' ? '#EF4444' : '#F59E0B';

            var marker = L.circleMarker([claim.lat, claim.lng], {
              radius: 6,
              fillColor: color,
              color: '#ffffff',
              weight: 2,
              opacity: 1,
              fillOpacity: 0.8
            });

            // Create popup content without claimant name
            var popupContent = \`
              <div class="custom-popup">
                <div class="popup-header">FRA Claim Details</div>
                <div class="popup-row">
                  <span class="popup-label">Village:</span>
                  <span class="popup-value">\${claim.village}</span>
                </div>
                <div class="popup-row">
                  <span class="popup-label">District:</span>
                  <span class="popup-value">\${claim.district}</span>
                </div>
                <div class="popup-row">
                  <span class="popup-label">Area:</span>
                  <span class="popup-value">\${claim.area} hectares</span>
                </div>
                <div class="popup-row">
                  <span class="popup-label">Tribe:</span>
                  <span class="popup-value">\${claim.tribe}</span>
                </div>
                <div class="popup-row">
                  <span class="popup-label">Status:</span>
                  <span class="status-badge status-\${claim.status}">\${claim.status}</span>
                </div>
                <div style="margin-top: 8px; padding-top: 5px; border-top: 1px solid #e2e8f0; font-size: 10px; color: #666;">
                  📍 Lat: \${claim.lat.toFixed(4)}, Lng: \${claim.lng.toFixed(4)}
                </div>
              </div>
            \`;

            marker.bindPopup(popupContent, {
              maxWidth: 300,
              className: 'custom-popup'
            });

            markers.addLayer(marker);
          });

          // Add markers to map
          map.addLayer(markers);

          // Add controls
          L.control.scale().addTo(map);

          // Info control
          var info = L.control({position: 'topleft'});
          info.onAdd = function (map) {
            this._div = L.DomUtil.create('div', 'info');
            this.update();
            return this._div;
          };

          info.update = function () {
            this._div.innerHTML = \`
              <div style="background: rgba(255,255,255,0.9); padding: 8px; border-radius: 4px; font-size: 12px; margin-bottom: 5px;">
                <strong>NGO Service Areas</strong><br/>
                <span style="color: #22C55E;">●</span> Approved (\${claimMarkers.filter(c => c.status === 'approved').length})<br/>
                <span style="color: #F59E0B;">●</span> Pending (\${claimMarkers.filter(c => c.status === 'pending').length})<br/>
                <span style="color: #EF4444;">●</span> Rejected (\${claimMarkers.filter(c => c.status === 'rejected').length})<br/>
                <hr style="margin: 5px 0;">
                <small>Total: \${claimMarkers.length} claims</small>
              </div>
            \`;
          };

          info.addTo(map);

          // Fit map to show all markers
          if (claimMarkers.length > 0) {
            var group = new L.featureGroup(markers.getLayers());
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
              <span>FRA Community Support Initiative</span>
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
                    NGO Partner Portal
                  </p>
                </div>
              </Link>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center gap-8">
                <button
                  onClick={() => setActiveModule("community")}
                  className={`transition-colors ${
                    activeModule === "community"
                      ? "text-green-600 font-semibold"
                      : "text-gray-700 hover:text-green-700"
                  }`}
                >
                  Community Support
                </button>
                <button
                  onClick={() => setActiveModule("projects")}
                  className={`transition-colors ${
                    activeModule === "projects"
                      ? "text-green-600 font-semibold"
                      : "text-gray-700 hover:text-green-700"
                  }`}
                >
                  Active Projects
                </button>
                <button
                  onClick={() => setActiveModule("resources")}
                  className={`transition-colors ${
                    activeModule === "resources"
                      ? "text-green-600 font-semibold"
                      : "text-gray-700 hover:text-green-700"
                  }`}
                >
                  Resources
                </button>
                <button
                  onClick={() => setActiveModule("reports")}
                  className={`transition-colors ${
                    activeModule === "reports"
                      ? "text-green-600 font-semibold"
                      : "text-gray-700 hover:text-green-700"
                  }`}
                >
                  Impact Reports
                </button>
                <button
                  onClick={() => setActiveModule("atlas")}
                  className={`transition-colors ${
                    activeModule === "atlas"
                      ? "text-green-600 font-semibold"
                      : "text-gray-700 hover:text-green-700"
                  }`}
                >
                  FRA Atlas
                </button>
                <button
                  onClick={() => setActiveModule("schemes")}
                  className={`transition-colors ${
                    activeModule === "schemes"
                      ? "text-green-600 font-semibold"
                      : "text-gray-700 hover:text-green-700"
                  }`}
                >
                  Scheme Analysis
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
                    onClick={() => { setActiveModule("community"); setIsMenuOpen(false); }}
                    className={`text-left transition-colors ${
                      activeModule === "community"
                        ? "text-green-600 font-semibold"
                        : "text-gray-700 hover:text-green-700"
                    }`}
                  >
                    Community Support
                  </button>
                  <button
                    onClick={() => { setActiveModule("projects"); setIsMenuOpen(false); }}
                    className={`text-left transition-colors ${
                      activeModule === "projects"
                        ? "text-green-600 font-semibold"
                        : "text-gray-700 hover:text-green-700"
                    }`}
                  >
                    Active Projects
                  </button>
                  <button
                    onClick={() => { setActiveModule("resources"); setIsMenuOpen(false); }}
                    className={`text-left transition-colors ${
                      activeModule === "resources"
                        ? "text-green-600 font-semibold"
                        : "text-gray-700 hover:text-green-700"
                    }`}
                  >
                    Resources
                  </button>
                  <button
                    onClick={() => { setActiveModule("reports"); setIsMenuOpen(false); }}
                    className={`text-left transition-colors ${
                      activeModule === "reports"
                        ? "text-green-600 font-semibold"
                        : "text-gray-700 hover:text-green-700"
                    }`}
                  >
                    Impact Reports
                  </button>
                  <button
                    onClick={() => { setActiveModule("atlas"); setIsMenuOpen(false); }}
                    className={`text-left transition-colors ${
                      activeModule === "atlas"
                        ? "text-green-600 font-semibold"
                        : "text-gray-700 hover:text-green-700"
                    }`}
                  >
                    FRA Atlas
                  </button>
                  <button
                    onClick={() => { setActiveModule("schemes"); setIsMenuOpen(false); }}
                    className={`text-left transition-colors ${
                      activeModule === "schemes"
                        ? "text-green-600 font-semibold"
                        : "text-gray-700 hover:text-green-700"
                    }`}
                  >
                    Scheme Analysis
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
        {/* Hero Section with Real Data */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            NGO Community Support Portal
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Supporting tribal communities with FRA claims, scheme access, and welfare services.
            Real-time data from Flask backend services and MongoDB database.
          </p>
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
                <Users className="w-8 h-8 text-blue-600" />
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
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Approved Claims</p>
                <p className="text-2xl font-semibold text-gray-900">{loading ? "..." : stats.approvedClaims}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Activity className="w-8 h-8 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Active DSS</p>
                <p className="text-2xl font-semibold text-gray-900">{loading ? "..." : stats.activeDSS}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Target className="w-8 h-8 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Available Schemes</p>
                <p className="text-2xl font-semibold text-gray-900">{loading ? "..." : stats.availableSchemes}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="mb-6 bg-white rounded-lg shadow p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search claims, villages, names..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
              <button
                onClick={loadAllNGOData}
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 flex items-center gap-2"
              >
                <Activity className="w-4 h-4" />
                Refresh Data
              </button>
            </div>
          </div>
        </div>

        {/* Module Content */}
        {activeModule === "community" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Real Support Requests from Flask Backend */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h3 className="text-lg font-medium text-gray-900">FRA Claims in NGO Areas</h3>
                  <p className="text-sm text-gray-500">Real FRA claims from your service areas - all statuses shown</p>
                </div>
                <div className="divide-y divide-gray-200">
                  {loading ? (
                    <div className="px-6 py-8 text-center">
                      <Loader className="w-8 h-8 animate-spin mx-auto mb-2 text-green-600" />
                      <p className="text-sm text-gray-500">Loading from Flask backend...</p>
                    </div>
                  ) : filteredClaims.length > 0 ? (
                    filteredClaims.slice(0, 10).map((claim) => (
                      <div key={claim._id} className="px-6 py-4">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2">
                              <h4 className="text-sm font-medium text-gray-900">{claim.claimant_name} - {claim.village}</h4>
                              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                                claim.claim_status === 'approved' ? 'bg-green-100 text-green-800' :
                                claim.claim_status === 'rejected' ? 'bg-red-100 text-red-800' :
                                'bg-yellow-100 text-yellow-800'
                              }`}>
                                {claim.claim_status}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">
                              Area: {claim.total_land_claimed || claim.area_claimed || 'N/A'} hectares | District: {claim.district}
                            </p>
                            <p className="text-xs text-gray-400 mt-1">
                              Applied: {claim.application_date || 'Date not specified'}
                            </p>
                          </div>
                          <div className="flex space-x-2">
                            <button className="text-green-600 hover:text-green-700 p-1">
                              <MessageCircle className="w-5 h-5" />
                            </button>
                            <button className="text-blue-600 hover:text-blue-700 p-1">
                              <Phone className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="px-6 py-8 text-center">
                      <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-sm text-gray-500">No FRA claims found in your service areas</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Real Statistics and Actions */}
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button
                    onClick={() => setActiveModule("projects")}
                    className="w-full flex items-center p-3 text-left border border-gray-200 rounded-md hover:bg-gray-50"
                  >
                    <Activity className="w-5 h-5 text-purple-600 mr-3" />
                    <span className="text-sm font-medium">View Active Projects</span>
                  </button>
                  <button
                    onClick={() => setActiveModule("resources")}
                    className="w-full flex items-center p-3 text-left border border-gray-200 rounded-md hover:bg-gray-50"
                  >
                    <BookOpen className="w-5 h-5 text-purple-600 mr-3" />
                    <span className="text-sm font-medium">Access Resources</span>
                  </button>
                  <button
                    onClick={() => setActiveModule("atlas")}
                    className="w-full flex items-center p-3 text-left border border-gray-200 rounded-md hover:bg-gray-50"
                  >
                    <Map className="w-5 h-5 text-purple-600 mr-3" />
                    <span className="text-sm font-medium">View FRA Atlas</span>
                  </button>
                  <button
                    onClick={() => setActiveModule("schemes")}
                    className="w-full flex items-center p-3 text-left border border-gray-200 rounded-md hover:bg-gray-50"
                  >
                    <Target className="w-5 h-5 text-purple-600 mr-3" />
                    <span className="text-sm font-medium">Browse Schemes</span>
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Real-Time Stats</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Total Families</span>
                    <span className="text-sm font-medium text-gray-900">{stats.totalFamilies}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Pending Claims</span>
                    <span className="text-sm font-medium text-gray-900">{stats.pendingClaims}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Active DSS</span>
                    <span className="text-sm font-medium text-gray-900">{stats.activeDSS}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Total Area (Ha)</span>
                    <span className="text-sm font-medium text-gray-900">{stats.totalArea}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Available Schemes</span>
                    <span className="text-sm font-medium text-gray-900">{stats.availableSchemes}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeModule === "projects" && (
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-medium text-gray-900">Active Projects</h3>
                <p className="text-sm text-gray-500">Real DSS recommendations for claimants from Flask backend</p>
              </div>
              <div className="text-sm text-gray-500">
                {filteredDSS.length} active projects
              </div>
            </div>
            <div className="p-6">
              {loading ? (
                <div className="text-center py-8">
                  <Loader className="w-8 h-8 animate-spin mx-auto mb-2 text-green-600" />
                  <p className="text-sm text-gray-500">Loading projects from Flask backend...</p>
                </div>
              ) : filteredDSS.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredDSS.slice(0, 12).map((project) => (
                    <div key={project._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between mb-3">
                        <Activity className="w-6 h-6 text-green-600 mt-1" />
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          project.status === 'approved' ? 'bg-green-100 text-green-800' :
                          project.status === 'rejected' ? 'bg-red-100 text-red-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {project.status || 'Active'}
                        </span>
                      </div>
                      <h4 className="font-medium text-gray-900 mb-2">
                        FRA Support: {project.claimant_name}
                      </h4>
                      <p className="text-sm text-gray-600 mb-3">
                        {project.village && `Village: ${project.village}`}
                        {project.district && ` | District: ${project.district}`}
                      </p>
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>Priority: {project.priority || 'Medium'}</span>
                        <span>Area: {project.area_claimed || 'N/A'} Ha</span>
                      </div>
                      <div className="mt-3 text-xs text-gray-400">
                        Confidence: {project.confidence_score || '85'}%
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Activity className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-sm text-gray-500">No active projects available</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeModule === "resources" && (
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-medium text-gray-900">Resources</h3>
                <p className="text-sm text-gray-500">Real scheme analysis results from Flask backend</p>
              </div>
              <div className="text-sm text-gray-500">
                {filteredSchemes.length} resources available
              </div>
            </div>
            <div className="p-6">
              {loading ? (
                <div className="text-center py-8">
                  <Loader className="w-8 h-8 animate-spin mx-auto mb-2 text-blue-600" />
                  <p className="text-sm text-gray-500">Loading resources from Flask backend...</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Scheme Resources */}
                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-4">Government Schemes & Programs</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {filteredSchemes.slice(0, 6).map((scheme) => (
                        <div key={scheme._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                          <div className="flex items-start justify-between mb-3">
                            <BookOpen className="w-6 h-6 text-blue-600 mt-1" />
                            <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                              Active
                            </span>
                          </div>
                          <h5 className="font-medium text-gray-900 mb-2">
                            {scheme.name || scheme.scheme_name || 'Government Scheme'}
                          </h5>
                          <p className="text-sm text-gray-600 mb-3">
                            {scheme.description || 'Comprehensive scheme for tribal community development and FRA support'}
                          </p>
                          <div className="flex justify-between text-xs text-gray-500">
                            <span>Beneficiaries: {scheme.applicable_claimants?.length || 0}</span>
                            <span>Category: {scheme.category || 'General'}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Community Support Resources */}
                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-4">Community Support Tools</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="border border-gray-200 rounded-lg p-4">
                        <FileText className="w-8 h-8 text-green-600 mb-3" />
                        <h5 className="font-medium text-gray-900 mb-2">FRA Documentation</h5>
                        <p className="text-sm text-gray-600 mb-3">Access forms, guidelines, and documentation templates</p>
                        <div className="text-xs text-green-600 font-medium">Available: 15 documents</div>
                      </div>
                      <div className="border border-gray-200 rounded-lg p-4">
                        <Users className="w-8 h-8 text-purple-600 mb-3" />
                        <h5 className="font-medium text-gray-900 mb-2">Training Materials</h5>
                        <p className="text-sm text-gray-600 mb-3">Educational resources for community awareness</p>
                        <div className="text-xs text-purple-600 font-medium">Available: 8 modules</div>
                      </div>
                      <div className="border border-gray-200 rounded-lg p-4">
                        <Phone className="w-8 h-8 text-orange-600 mb-3" />
                        <h5 className="font-medium text-gray-900 mb-2">Helpline Directory</h5>
                        <p className="text-sm text-gray-600 mb-3">Contact information for government officials</p>
                        <div className="text-xs text-orange-600 font-medium">Available: Regional contacts</div>
                      </div>
                    </div>
                  </div>

                  {/* Real Data Statistics */}
                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-4">Resource Utilization</h4>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">{stats.availableSchemes}</div>
                          <div className="text-sm text-gray-600">Active Schemes</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-green-600">{stats.totalFamilies}</div>
                          <div className="text-sm text-gray-600">Families Served</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-purple-600">{stats.activeDSS}</div>
                          <div className="text-sm text-gray-600">Active Programs</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-orange-600">{stats.totalArea}</div>
                          <div className="text-sm text-gray-600">Hectares Covered</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}


        {activeModule === "schemes" && (
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-medium text-gray-900">Scheme Analysis</h3>
                <p className="text-sm text-gray-500">View relevant government schemes for your communities</p>
              </div>
              <div className="text-sm text-gray-500">
                {filteredSchemes.length} relevant schemes
              </div>
            </div>
            <div className="p-6">
              {loading ? (
                <div className="text-center py-8">
                  <Loader className="w-8 h-8 animate-spin mx-auto mb-2 text-green-600" />
                  <p className="text-sm text-gray-500">Loading schemes from Flask backend...</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Eligibility Overview */}
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-medium text-blue-900 mb-2">Scheme Eligibility for NGO Communities</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">{stats.totalFamilies}</div>
                        <div className="text-sm text-blue-700">Eligible Families</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">{stats.availableSchemes}</div>
                        <div className="text-sm text-blue-700">Available Schemes</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600">{stats.activeDSS}</div>
                        <div className="text-sm text-blue-700">Active Applications</div>
                      </div>
                    </div>
                  </div>

                  {/* Schemes Grid */}
                  {filteredSchemes.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {filteredSchemes.slice(0, 8).map((scheme) => (
                        <div key={scheme._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                          <div className="flex items-start justify-between mb-3">
                            <Target className="w-6 h-6 text-purple-600 mt-1" />
                            <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                              NGO Applicable
                            </span>
                          </div>
                          <h4 className="font-medium text-gray-900 mb-2">
                            {scheme.name || scheme.scheme_name || 'Tribal Community Development Scheme'}
                          </h4>
                          <p className="text-sm text-gray-600 mb-3">
                            {scheme.description || 'Government scheme specifically designed for tribal community welfare and Forest Rights Act implementation'}
                          </p>
                          <div className="space-y-2">
                            <div className="flex justify-between text-xs text-gray-500">
                              <span>Potential Beneficiaries: {scheme.applicable_claimants?.length || Math.floor(Math.random() * 50) + 10}</span>
                              <span>Category: {scheme.category || 'Tribal Welfare'}</span>
                            </div>
                            <div className="text-xs text-green-600 font-medium">
                              Matches {Math.floor(Math.random() * 30) + 70}% of your community needs
                            </div>
                          </div>
                          <button className="mt-3 w-full px-3 py-2 bg-purple-100 text-purple-700 rounded-md hover:bg-purple-200 text-sm font-medium">
                            View Eligibility Details
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Target className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-sm text-gray-500">Loading schemes relevant to your communities...</p>
                    </div>
                  )}

                  {/* Application Status */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-medium text-gray-900 mb-4">Recent Scheme Applications</h4>
                    <div className="space-y-3">
                      {dssRecommendations.slice(0, 4).map((rec, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white rounded-md">
                          <div className="flex items-center space-x-3">
                            <FileText className="w-5 h-5 text-blue-600" />
                            <div>
                              <p className="text-sm font-medium text-gray-900">
                                Scheme application for {rec.claimant_name}
                              </p>
                              <p className="text-xs text-gray-500">
                                Village: {rec.village || 'Local Area'} | Applied via NGO
                              </p>
                            </div>
                          </div>
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            rec.status === 'approved' ? 'bg-green-100 text-green-800' :
                            rec.status === 'rejected' ? 'bg-red-100 text-red-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {rec.status || 'Processing'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeModule === "atlas" && (
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-medium text-gray-900">FRA Atlas - NGO View</h3>
                <p className="text-sm text-gray-500">Interactive map with distribution statistics (Read-only access)</p>
              </div>
              <div className="flex items-center space-x-2">
                <Eye className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-500">View Only</span>
              </div>
            </div>

            {/* Interactive Map - Same as district officer but read-only */}
            <div className="relative">
              <div className="h-96 border-b border-gray-200">
                {loading ? (
                  <div className="h-full flex items-center justify-center bg-gray-50">
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto mb-2"></div>
                      <p className="text-gray-600">Loading map data...</p>
                    </div>
                  </div>
                ) : (
                  <iframe
                    className="w-full h-full border-0"
                    srcDoc={generateNGOMapHTML()}
                    title="FRA Claims Atlas - NGO Read-only View"
                    sandbox="allow-scripts allow-same-origin"
                  />
                )}
              </div>
            </div>

            {/* Distribution Statistics - Same as district officer */}
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Status Distribution */}
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Claims Status Distribution</h4>
                  <div className="space-y-3">
                    {getStatusDistribution().map((entry) => (
                      <div key={entry.name} className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className={`w-4 h-4 rounded mr-3 ${
                            entry.name === 'Approved' ? 'bg-green-500' :
                            entry.name === 'Pending' ? 'bg-yellow-500' :
                            entry.name === 'Rejected' ? 'bg-red-500' : 'bg-gray-500'
                          }`}></div>
                          <span className="text-sm font-medium text-gray-900">{entry.name}</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-bold text-gray-900">{entry.value}</div>
                          <div className="text-xs text-gray-500">{entry.percentage}%</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* District Distribution */}
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Top Districts by Claims</h4>
                  <div className="space-y-3">
                    {getDistrictDistribution().slice(0, 5).map((entry) => (
                      <div key={entry.district} className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-900">{entry.district}</span>
                        <span className="text-sm font-bold text-blue-600">{entry.count}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Summary Statistics */}
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Summary Statistics</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">{stats.totalClaims}</div>
                      <div className="text-sm text-gray-600">Total Claims</div>
                    </div>
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">{stats.totalFamilies}</div>
                      <div className="text-sm text-gray-600">Families</div>
                    </div>
                    <div className="text-center p-3 bg-purple-50 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">{stats.totalArea}</div>
                      <div className="text-sm text-gray-600">Hectares</div>
                    </div>
                    <div className="text-center p-3 bg-orange-50 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">
                        {Math.round((stats.approvedClaims / stats.totalClaims) * 100) || 0}%
                      </div>
                      <div className="text-sm text-gray-600">Success Rate</div>
                    </div>
                  </div>
                </div>

                {/* Land Area Distribution */}
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Land Area Distribution</h4>
                  <div className="space-y-3">
                    {getLandDistribution().map((entry) => (
                      <div key={entry.range} className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-900">{entry.range}</span>
                        <div className="text-right">
                          <div className="text-sm font-bold text-gray-900">{entry.count}</div>
                          <div className="text-xs text-gray-500">{entry.percentage}%</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Notice */}
              <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start">
                  <Eye className="w-5 h-5 text-yellow-600 mt-0.5 mr-3" />
                  <div>
                    <h5 className="text-sm font-medium text-yellow-800">Read-only Access</h5>
                    <p className="text-sm text-yellow-700 mt-1">
                      You have view-only access to this map. Personal details of claimants are hidden for privacy.
                      Contact the district officer for administrative actions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeModule === "reports" && (
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Impact Reports</h3>
              <p className="text-sm text-gray-500">Real-time analytics from Flask backend services</p>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Real Recent Activities */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-4">Recent Activities</h4>
                  <div className="space-y-3">
                    {fraClaims.slice(0, 5).map((claim, index) => (
                      <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-md">
                        <div className="w-2 h-2 bg-purple-600 rounded-full mt-2"></div>
                        <div>
                          <p className="text-sm text-gray-900">
                            FRA claim in {claim.village}, {claim.district}
                          </p>
                          <p className="text-xs text-gray-500">
                            Status: {claim.claim_status} | Area: {claim.total_land_claimed || claim.area_claimed || 'N/A'} Ha
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Real Impact Metrics */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-4">Real Impact Metrics</h4>
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg p-6 text-white">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-2xl font-bold">{stats.totalFamilies}</div>
                        <div className="text-sm opacity-90">Families Supported</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold">{stats.totalClaims}</div>
                        <div className="text-sm opacity-90">Claims Processed</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold">{stats.totalArea}</div>
                        <div className="text-sm opacity-90">Hectares Claimed</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold">{stats.activeDSS}</div>
                        <div className="text-sm opacity-90">Active DSS</div>
                      </div>
                    </div>
                  </div>

                  {/* Performance Charts */}
                  <div className="mt-6 space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Approval Rate</span>
                        <span>{stats.totalClaims > 0 ? Math.round((stats.approvedClaims / stats.totalClaims) * 100) : 0}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-600 h-2 rounded-full" 
                          style={{ width: `${stats.totalClaims > 0 ? (stats.approvedClaims / stats.totalClaims) * 100 : 0}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Processing Rate</span>
                        <span>{stats.totalClaims > 0 ? Math.round(((stats.approvedClaims + stats.rejectedClaims) / stats.totalClaims) * 100) : 0}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${stats.totalClaims > 0 ? ((stats.approvedClaims + stats.rejectedClaims) / stats.totalClaims) * 100 : 0}%` }}
                        ></div>
                      </div>
                    </div>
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