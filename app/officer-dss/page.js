"use client";
import { useState, useEffect } from "react";
import {
  Search,
  Filter,
  Eye,
  Users,
  MapPin,
  Calendar,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Download,
  RefreshCw,
  BarChart3,
  Database,
  Home,
  ArrowLeft,
  Menu,
  X,
  Phone,
  LogOut,
  Brain,
  TrendingUp,
  AlertTriangle,
  Target,
  Lightbulb
} from "lucide-react";
import Link from "next/link";
import Footer from "../../components/Footer";

export default function OfficerDSSPage() {
  const [fraData, setFraData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedClaim, setSelectedClaim] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Filter states
  const [filters, setFilters] = useState({
    state: "",
    district: "",
    village: "",
    claim_status: "", // Changed to match the field name
    scheduledTribe: "",
    formType: "",
    dateFrom: "",
    dateTo: "",
    riskLevel: "" // Add risk level filter
  });

  // DSS specific states
  const [dssRecommendations, setDssRecommendations] = useState([]);
  const [selectedRecommendation, setSelectedRecommendation] = useState(null);
  const [reanalyzingClaims, setReanalyzingClaims] = useState(new Set());
  const [hasBeenAnalyzed, setHasBeenAnalyzed] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Filtered DSS recommendations for display
  const [filteredDssRecommendations, setFilteredDssRecommendations] = useState([]);

  // Fetch real data from database
  useEffect(() => {
    fetchFRAData();
  }, []);

  const fetchFRAData = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/save-claim');
      const result = await response.json();

      if (result.success) {
        setFraData(result.data);
        setFilteredData(result.data);
        // Check if DSS recommendations already exist
        await checkExistingDSSRecommendations();
      } else {
        console.error('Failed to fetch FRA data:', result.message);
        setFraData([]);
        setFilteredData([]);
      }
    } catch (error) {
      console.error('Error fetching FRA data:', error);
      setFraData([]);
      setFilteredData([]);
    } finally {
      setLoading(false);
    }
  };

  const checkExistingDSSRecommendations = async () => {
    try {
      const response = await fetch('/api/dss-recommendations');
      const result = await response.json();

      if (result.success && result.data.length > 0) {
        // Sort by priority (highest first)
        const sortedRecommendations = result.data.sort((a, b) => b.priority - a.priority);
        setDssRecommendations(sortedRecommendations);
        setFilteredDssRecommendations(sortedRecommendations);
        setHasBeenAnalyzed(true);
        
        // Log the actual database values for debugging
        console.log('DSS Recommendations from database:', sortedRecommendations.map(rec => ({
          claimId: rec.claimId?.slice(-8),
          priority: rec.priority,
          riskLevel: rec.riskLevel,
          claimantName: rec.claimantName
        })));
      } else {
        setDssRecommendations([]);
        setFilteredDssRecommendations([]);
        setHasBeenAnalyzed(false);
      }
    } catch (error) {
      console.error('Error checking DSS recommendations:', error);
      setDssRecommendations([]);
      setFilteredDssRecommendations([]);
      setHasBeenAnalyzed(false);
    }
  };

  const analyzeAllClaims = async () => {
    try {
      setIsAnalyzing(true);
      setReanalyzingClaims(new Set(fraData.map(claim => claim._id)));

      const batchId = `batch_${Date.now()}`;
      const recommendations = [];

      for (const claim of fraData) {
        try {
          const response = await fetch('/api/dss-recommendations', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              claimId: claim._id,
              officerName: hasBeenAnalyzed ? 'AI DSS System - Re-analysis' : 'AI DSS System - Initial Analysis',
              batchId: batchId
            }),
          });

          const result = await response.json();

          if (result.success) {
            recommendations.push({
              claimId: claim._id,
              claimantName: claim.claimant_name,
              priority: result.recommendation.priority,
              recommendation: result.recommendation.recommendation,
              reasoning: result.recommendation.reasoning,
              riskLevel: result.recommendation.riskLevel,
              suggestedAction: result.recommendation.suggestedAction,
              confidence: result.recommendation.confidence,
              analyzedBy: result.recommendation.analyzedBy,
              analyzedAt: result.recommendation.analyzedAt,
              isFromDatabase: true,
              batchId: batchId
            });
          } else {
            console.error('Failed to analyze claim:', claim._id, result.message);
          }
        } catch (error) {
          console.error('Error analyzing claim:', claim._id, error);
        }
      }

      setDssRecommendations(recommendations.sort((a, b) => b.priority - a.priority));
      setFilteredDssRecommendations(recommendations.sort((a, b) => b.priority - a.priority));
      setHasBeenAnalyzed(true);
    } catch (error) {
      console.error('Error in batch analysis:', error);
    } finally {
      setIsAnalyzing(false);
      setReanalyzingClaims(new Set());
    }
  };

  const reanalyzeClaim = async (claimId) => {
    try {
      setReanalyzingClaims(prev => new Set(prev).add(claimId));

      const response = await fetch('/api/dss-recommendations', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          claimId: claimId,
          officerName: 'District Officer'
        }),
      });

      const result = await response.json();

      if (result.success) {
        // Update the recommendation in the local state
        setDssRecommendations(prev => prev.map(rec =>
          rec.claimId === claimId
            ? {
                ...rec,
                priority: result.recommendation.priority,
                recommendation: result.recommendation.recommendation,
                reasoning: result.recommendation.reasoning,
                riskLevel: result.recommendation.riskLevel,
                suggestedAction: result.recommendation.suggestedAction,
                confidence: result.recommendation.confidence,
                analyzedBy: result.recommendation.analyzedBy,
                analyzedAt: result.recommendation.analyzedAt,
                isFromDatabase: true
              }
            : rec
        ));

        // Also update filtered recommendations
        setFilteredDssRecommendations(prev => prev.map(rec =>
          rec.claimId === claimId
            ? {
                ...rec,
                priority: result.recommendation.priority,
                recommendation: result.recommendation.recommendation,
                reasoning: result.recommendation.reasoning,
                riskLevel: result.recommendation.riskLevel,
                suggestedAction: result.recommendation.suggestedAction,
                confidence: result.recommendation.confidence,
                analyzedBy: result.recommendation.analyzedBy,
                analyzedAt: result.recommendation.analyzedAt,
                isFromDatabase: true
              }
            : rec
        ));

        // Show success message (you could add a toast notification here)
        console.log('Claim re-analyzed successfully');
      } else {
        console.error('Failed to re-analyze claim:', result.message);
      }
    } catch (error) {
      console.error('Error re-analyzing claim:', error);
    }
  };

  const reanalyzeAllClaims = async () => {
    try {
      setReanalyzingClaims(new Set(fraData.map(claim => claim._id)));

      const updatedRecommendations = [];

      for (const claim of fraData) {
        try {
          const response = await fetch('/api/dss-recommendations', {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              claimId: claim._id,
              officerName: 'AI DSS System - Batch Analysis'
            }),
          });

          const result = await response.json();

          if (result.success) {
            updatedRecommendations.push({
              claimId: claim._id,
              claimantName: claim.claimant_name,
              priority: result.recommendation.priority,
              recommendation: result.recommendation.recommendation,
              reasoning: result.recommendation.reasoning,
              riskLevel: result.recommendation.riskLevel,
              suggestedAction: result.recommendation.suggestedAction,
              confidence: result.recommendation.confidence,
              analyzedBy: result.recommendation.analyzedBy,
              analyzedAt: result.recommendation.analyzedAt,
              isFromDatabase: true
            });
          } else {
            console.error('Failed to re-analyze claim:', claim._id, result.message);
            // Keep existing recommendation if re-analysis fails
            const existingRec = dssRecommendations.find(r => r.claimId === claim._id);
            if (existingRec) {
              updatedRecommendations.push(existingRec);
            }
          }
        } catch (error) {
          console.error('Error re-analyzing claim:', claim._id, error);
          // Keep existing recommendation if re-analysis fails
          const existingRec = dssRecommendations.find(r => r.claimId === claim._id);
          if (existingRec) {
            updatedRecommendations.push(existingRec);
          }
        }
      }

      setDssRecommendations(updatedRecommendations.sort((a, b) => b.priority - a.priority));
      setFilteredDssRecommendations(updatedRecommendations.sort((a, b) => b.priority - a.priority));
    } catch (error) {
      console.error('Error in batch re-analysis:', error);
    } finally {
      setReanalyzingClaims(new Set());
    }
  };

  const getPriorityScore = (claim) => {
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
  };

  const getRecommendationText = (claim) => {
    if (claim.claim_status === 'approved') {
      return `Fast-track processing for ${claim.claimant_name}'s approved claim`;
    } else if (claim.total_land_claimed && parseFloat(claim.total_land_claimed) > 5) {
      return `Priority review for large land claim (${claim.total_land_claimed})`;
    } else if (claim.scheduled_tribe) {
      return `Scheduled Tribe priority processing for ${claim.scheduled_tribe} community`;
    } else {
      return `Standard processing recommended for ${claim.claimant_name}`;
    }
  };

  // Note: getRiskLevel is now handled by the API and stored in database
  // We use the riskLevel from the database recommendations directly

  const getSuggestedAction = (claim) => {
    if (claim.claim_status === 'approved') return 'Approve and Process';
    if (claim.claim_status === 'pending') return 'Review Documents';
    return 'Further Investigation';
  };

  const getReasoningText = (claim) => {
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
  };

  const getUniqueValues = (field) => {
    return [...new Set(fraData.map(item => item[field]).filter(Boolean))];
  };

  const applyFilters = () => {
    let filtered = fraData || [];

    // Apply search term
    if (searchTerm) {
      filtered = filtered.filter(item =>
        item?.claimant_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item?.village?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item?.district?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item?.state?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item?.scheduled_tribe?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    Object.keys(filters).forEach(key => {
      if (filters[key]) {
        if (key === 'dateFrom' || key === 'dateTo') {
          filtered = filtered.filter(item => {
            const itemDate = new Date(item?.application_date);
            const filterDate = new Date(filters[key]);
            return key === 'dateFrom' ? itemDate >= filterDate : itemDate <= filterDate;
          });
        } else if (key === 'claim_status') {
          // Exact match for claim status
          filtered = filtered.filter(item =>
            item?.[key]?.toLowerCase() === filters[key].toLowerCase()
          );
        } else {
          // Partial match for other fields (search-like)
          filtered = filtered.filter(item =>
            item?.[key]?.toLowerCase().includes(filters[key].toLowerCase())
          );
        }
      }
    });

    setFilteredData(filtered);

    // Filter DSS recommendations based on filtered claims and additional DSS filters
    let filteredRecommendations = (dssRecommendations || []).filter(rec =>
      (filtered || []).some(claim => claim?._id === rec?.claimId)
    );

    // Apply DSS-specific filters
    if (filters.riskLevel) {
      console.log('=== Risk Level Filter Debug ===');
      console.log('Filter risk level:', filters.riskLevel);
      console.log('Total recommendations before risk filter:', filteredRecommendations.length);
      console.log('Risk levels available:', filteredRecommendations.map(r => ({
        claimId: r.claimId?.slice(-8),
        riskLevel: r.riskLevel,
        priority: r.priority
      })));

      const beforeCount = filteredRecommendations.length;
      filteredRecommendations = filteredRecommendations.filter(rec => {
        const matches = rec?.riskLevel?.toLowerCase() === filters.riskLevel.toLowerCase();
        if (!matches && rec?.riskLevel) {
          console.log(`Risk level mismatch: "${rec.riskLevel}" vs filter "${filters.riskLevel}"`);
        }
        return matches;
      });

      console.log(`After risk filter: ${filteredRecommendations.length} (from ${beforeCount})`);
      console.log('Matching recommendations:', filteredRecommendations.map(r => ({
        claimId: r.claimId?.slice(-8),
        riskLevel: r.riskLevel,
        priority: r.priority
      })));
    }

    setFilteredDssRecommendations(filteredRecommendations);
  };

  const resetFilters = () => {
    setFilters({
      state: "",
      district: "",
      village: "",
      claim_status: "", // Changed to match field name
      scheduledTribe: "",
      formType: "",
      dateFrom: "",
      dateTo: "",
      riskLevel: "" // Reset DSS-specific filter
    });
    setSearchTerm("");
    setFilteredData(fraData || []);
    setFilteredDssRecommendations(dssRecommendations || []); // Reset to show all recommendations with safety check
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  useEffect(() => {
    applyFilters();
  }, [filters, fraData, searchTerm]);

  const getStatusColor = (status) => {
    switch(status?.toLowerCase()) {
      case 'approved': return 'text-green-600 bg-green-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'rejected': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status) => {
    switch(status?.toLowerCase()) {
      case 'approved': return <CheckCircle className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'rejected': return <XCircle className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getRiskColor = (risk) => {
    switch(risk?.toLowerCase()) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPriorityColor = (priority) => {
    if (priority >= 80) return 'text-red-600 bg-red-100';
    if (priority >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-green-600 bg-green-100';
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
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
              <span>Forest Rights Act Digitization Initiative</span>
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
                    Forest Rights Act Platform
                  </p>
                </div>
              </Link>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center gap-8">
                <Link
                  href="/access-portal/district-officer"
                  className="transition-colors text-green-600 hover:text-green-700"
                >
                  OCR Processing
                </Link>
                <Link
                  href="/access-portal/fra-atlas"
                  className="transition-colors text-green-600 hover:text-green-700"
                >
                  FRA Atlas
                </Link>
                <Link
                  href="/officer-dss"
                  className="transition-colors text-green-600 hover:text-green-700 font-semibold"
                >
                  DSS Recommendations
                </Link>
                <Link
                  href="/claimant"
                  className="transition-colors text-green-600 hover:text-green-700"
                >
                  Claimant Database
                </Link>
                <Link
                  href="/scheme-analysis"
                  className="transition-colors text-green-600 hover:text-green-700"
                >
                  Scheme Analysis
                </Link>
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
                  <Link
                    href="/access-portal/district-officer"
                    className="transition-colors text-green-600 hover:text-green-700"
                  >
                    OCR Processing
                  </Link>
                  <Link
                    href="/access-portal/fra-atlas"
                    className="transition-colors text-green-600 hover:text-green-700"
                  >
                    FRA Atlas
                  </Link>
                  <Link
                    href="/officer-dss"
                    className="transition-colors text-green-600 hover:text-green-700 font-semibold"
                  >
                    DSS Recommendations
                  </Link>
                  <Link
                    href="/claimant"
                    className="transition-colors text-green-600 hover:text-green-700"
                  >
                    Claimant Database
                  </Link>
                  <Link
                    href="/scheme-analysis"
                    className="transition-colors text-green-600 hover:text-green-700"
                  >
                    Scheme Analysis
                  </Link>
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-4 sm:gap-6">

          {/* Mobile Filters Toggle Button - Only visible on mobile */}
          <div className="xl:hidden mb-4">
            <button
              onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
              className="w-full flex items-center justify-center px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Filter className="w-5 h-5 mr-2" />
              {mobileFiltersOpen ? 'Hide Filters' : 'Show Filters & Stats'}
            </button>
          </div>

          {/* Filters Sidebar */}
          <div className={`xl:col-span-1 ${mobileFiltersOpen ? 'block' : 'hidden xl:block'}`}>
            <div className="bg-white rounded-xl shadow-xl p-6 border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <Filter className="w-5 h-5 mr-2 text-green-600" />
                  Filters
                </h3>
                <button
                  onClick={resetFilters}
                  className="text-sm text-green-600 hover:text-green-700 font-medium"
                >
                  Reset All
                </button>
              </div>

              {/* Search Bar */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search claimants, villages, districts..."
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="space-y-5">
                {/* State Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                  <select
                    value={filters.state}
                    onChange={(e) => handleFilterChange('state', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="">All States</option>
                    {getUniqueValues('state').map(state => (
                      <option key={state} value={state}>{state}</option>
                    ))}
                  </select>
                </div>

                {/* District Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">District</label>
                  <select
                    value={filters.district}
                    onChange={(e) => handleFilterChange('district', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="">All Districts</option>
                    {getUniqueValues('district').map(district => (
                      <option key={district} value={district}>{district}</option>
                    ))}
                  </select>
                </div>

                {/* Claim Status Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Claim Status</label>
                  <select
                    value={filters.claim_status}
                    onChange={(e) => handleFilterChange('claim_status', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="">All Status</option>
                    <option value="approved">Approved</option>
                    <option value="pending">Pending</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>

                {/* Risk Level Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Risk Level</label>
                  <select
                    value={filters.riskLevel}
                    onChange={(e) => handleFilterChange('riskLevel', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="">All Risk Levels</option>
                    <option value="High">High Risk</option>
                    <option value="Medium">Medium Risk</option>
                    <option value="Low">Low Risk</option>
                  </select>
                </div>
              </div>

              {/* DSS Statistics */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h4 className="text-sm font-semibold text-gray-900 mb-4 flex items-center">
                  <Brain className="w-4 h-4 mr-2 text-green-600" />
                  DSS Analytics
                </h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm bg-red-50 p-2 rounded">
                    <span className="text-gray-600 flex items-center">
                      <Target className="w-4 h-4 mr-1 text-red-600" />
                      High Risk:
                    </span>
                    <span className="font-bold text-red-700">
                      {(filteredDssRecommendations || []).filter(r => r && r.riskLevel === 'High').length}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm bg-yellow-50 p-2 rounded">
                    <span className="text-gray-600 flex items-center">
                      <TrendingUp className="w-4 h-4 mr-1 text-yellow-600" />
                      Medium Risk:
                    </span>
                    <span className="font-bold text-yellow-700">
                      {(filteredDssRecommendations || []).filter(r => r && r.riskLevel === 'Medium').length}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm bg-green-50 p-2 rounded">
                    <span className="text-gray-600 flex items-center">
                      <CheckCircle className="w-4 h-4 mr-1 text-green-600" />
                      Low Risk:
                    </span>
                    <span className="font-bold text-green-700">
                      {(filteredDssRecommendations || []).filter(r => r && r.riskLevel === 'Low').length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content - DSS Recommendations */}
          <div className="xl:col-span-3">
            <div className="bg-white rounded-xl shadow-xl border border-gray-100">
              <div className="px-4 py-4 sm:px-6 sm:py-4 border-b border-gray-200 bg-gradient-to-r from-green-50 to-blue-50">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 flex items-center">
                    <Brain className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3 text-green-600" />
                    AI-Powered DSS Recommendations
                    {reanalyzingClaims.size > 0 && (
                      <span className="ml-3 flex items-center text-sm text-blue-600">
                        <RefreshCw className="w-4 h-4 mr-1 animate-spin" />
                        Re-analyzing {reanalyzingClaims.size} claims
                      </span>
                    )}
                  </h3>
                  <div className="flex items-center gap-3">
                    {!hasBeenAnalyzed ? (
                      <button
                        onClick={analyzeAllClaims}
                        disabled={isAnalyzing}
                        className="flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white rounded-lg transition-colors font-medium text-sm"
                      >
                        {isAnalyzing ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Analyzing...
                          </>
                        ) : (
                          <>
                            <Brain className="w-4 h-4 mr-2" />
                            Analysis
                          </>
                        )}
                      </button>
                    ) : (
                      <button
                        onClick={analyzeAllClaims}
                        disabled={isAnalyzing}
                        className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg transition-colors font-medium text-sm"
                      >
                        {isAnalyzing ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Re-analyzing...
                          </>
                        ) : (
                          <>
                            <RefreshCw className="w-4 h-4 mr-2" />
                            Re-analysis
                          </>
                        )}
                      </button>
                    )}
                    <div className="text-sm text-gray-600 bg-green-50 px-3 py-1 rounded-full">
                      {filters.riskLevel 
                        ? `${filteredDssRecommendations.length} ${filters.riskLevel} risk recommendations`
                        : `${filteredDssRecommendations.length} recommendations`
                      }
                    </div>
                  </div>
                </div>
              </div>

              {loading || reanalyzingClaims.size > 0 || isAnalyzing ? (
                <div className="p-8 sm:p-12 text-center">
                  <div className="animate-spin rounded-full h-8 w-8 sm:h-12 sm:w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
                  <p className="text-gray-600 text-base sm:text-lg">
                    {loading ? 'Loading DSS recommendations...' : isAnalyzing ? `Analyzing ${fraData.length} claims...` : `Re-analyzing ${reanalyzingClaims.size} claims...`}
                  </p>
                  <p className="text-gray-500 text-sm mt-2">
                    {loading ? 'AI analysis in progress' : 'AI analysis in progress'}
                  </p>
                </div>
              ) : filteredDssRecommendations.length === 0 ? (
                <div className="p-8 sm:p-12 text-center">
                  <Brain className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 text-base sm:text-lg">
                    {filters.riskLevel
                      ? `No ${filters.riskLevel} risk recommendations found`
                      : !hasBeenAnalyzed
                        ? "No recommendations available"
                        : "No matching recommendations found"
                    }
                  </p>
                  <p className="text-gray-500 text-sm mt-2">
                    {filters.riskLevel
                      ? `There are currently no claims with ${filters.riskLevel} risk level matching your filters. Try selecting a different risk level or clear all filters to see available recommendations.`
                      : !hasBeenAnalyzed
                        ? "Click the 'Analysis' button to generate AI-powered recommendations for all claims"
                        : "Try adjusting your search or filter criteria to see more results"
                    }
                  </p>
                  {filters.riskLevel && dssRecommendations.length > 0 && (
                    <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                      <p className="text-sm text-blue-700">
                        <strong>Available risk levels:</strong> {
                          [...new Set(dssRecommendations.map(r => r.riskLevel).filter(Boolean))]
                            .sort()
                            .join(', ')
                        }
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  {/* Desktop Table View */}
                  <div className="hidden lg:block overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                        <tr>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Priority</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Claimant</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Recommendation</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Risk Level</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Confidence</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {filteredDssRecommendations.map((rec) => (
                          <tr key={rec.claimId} className="hover:bg-gradient-to-r hover:from-green-50 hover:to-blue-50 transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${getPriorityColor(rec.priority)}`}>
                                <Target className="w-3 h-3 mr-1" />
                                {rec.priority}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div>
                                <div className="text-sm font-semibold text-gray-900">{rec.claimantName}</div>
                                <div className="text-sm text-gray-500">ID: {rec.claimId.slice(-8)}</div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="text-sm text-gray-900 max-w-xs truncate">{rec.recommendation}</div>
                              <div className="text-xs text-gray-500 mt-1">{rec.suggestedAction}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${getRiskColor(rec.riskLevel)}`}>
                                {rec.riskLevel}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              <div className="flex items-center">
                                <div className="w-full bg-gray-200 rounded-full h-2 mr-2">
                                  <div className="bg-green-600 h-2 rounded-full" style={{width: `${rec.confidence}%`}}></div>
                                </div>
                                {rec.confidence}%
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <button
                                onClick={() => {
                                  const claim = fraData.find(c => c._id === rec.claimId);
                                  setSelectedClaim(claim);
                                  setSelectedRecommendation(rec);
                                  setShowModal(true);
                                }}
                                className="text-green-600 hover:text-green-800 flex items-center px-3 py-1 rounded-md hover:bg-green-50 transition-colors"
                              >
                                <Eye className="w-4 h-4 mr-1" />
                                View Details
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Card View */}
                  <div className="lg:hidden divide-y divide-gray-200">
                    {filteredDssRecommendations.map((rec) => (
                      <div key={rec.claimId} className="p-4 hover:bg-gray-50 transition-colors">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h4 className="text-base font-semibold text-gray-900 mb-1">{rec.claimantName}</h4>
                            <div className="flex items-center gap-2 mb-2">
                              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold ${getPriorityColor(rec.priority)}`}>
                                <Target className="w-3 h-3 mr-1" />
                                Priority: {rec.priority}
                              </span>
                              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold ${getRiskColor(rec.riskLevel)}`}>
                                {rec.riskLevel} Risk
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium text-green-600">{rec.confidence}% Confidence</div>
                          </div>
                        </div>

                        <div className="mb-3">
                          <p className="text-sm text-gray-900 mb-1">{rec.recommendation}</p>
                          <p className="text-xs text-green-600 font-medium">{rec.suggestedAction}</p>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="text-xs text-gray-500">
                            ID: {rec.claimId.slice(-8)}
                          </div>
                          <button
                            onClick={() => {
                              const claim = fraData.find(c => c._id === rec.claimId);
                              setSelectedClaim(claim);
                              setSelectedRecommendation(rec);
                              setShowModal(true);
                            }}
                            className="flex items-center px-3 py-1 text-green-600 hover:text-green-800 hover:bg-green-50 rounded transition-colors text-sm"
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            View Details
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* DSS Recommendation Details Modal */}
      {showModal && selectedClaim && selectedRecommendation && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 p-4">
          <div className="relative top-4 sm:top-10 mx-auto p-4 sm:p-5 border w-full max-w-6xl shadow-2xl rounded-xl bg-white max-h-[calc(100vh-2rem)] sm:max-h-[calc(100vh-5rem)] overflow-y-auto">
            <div className="mt-3">
              <div className="flex items-start sm:items-center justify-between mb-4 sm:mb-6 pb-4 border-b border-gray-200">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 flex items-start sm:items-center pr-4">
                  <Brain className="w-6 h-6 sm:w-7 sm:h-7 mr-2 sm:mr-3 text-green-600 flex-shrink-0 mt-0.5 sm:mt-0" />
                  <span className="break-words">DSS Analysis - {selectedClaim.claimant_name}</span>
                </h3>
                <div className="flex items-center space-x-2 flex-shrink-0">
                  <button
                    onClick={() => reanalyzeClaim(selectedRecommendation.claimId)}
                    disabled={reanalyzingClaims.has(selectedRecommendation.claimId)}
                    className="flex items-center px-3 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white rounded-lg transition-colors text-sm font-medium"
                  >
                    {reanalyzingClaims.has(selectedRecommendation.claimId) ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Re-analyzing...
                      </>
                    ) : (
                      <>
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Re-analyze
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => setShowModal(false)}
                    className="text-gray-400 hover:text-gray-600 p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <XCircle className="w-6 h-6 sm:w-8 sm:h-8" />
                  </button>
                </div>
              </div>

              {/* Analysis Metadata */}
              <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 mb-4">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center text-xs sm:text-sm text-gray-600">
                  <div className="flex items-center space-x-4 mb-2 sm:mb-0">
                    <span>Analyzed by: <span className="font-semibold text-gray-900">{selectedRecommendation.analyzedBy}</span></span>
                    <span>Last analyzed: <span className="font-semibold text-gray-900">
                      {new Date(selectedRecommendation.analyzedAt).toLocaleString()}
                    </span></span>
                  </div>
                  <div className="flex items-center">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      selectedRecommendation.isFromDatabase ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {selectedRecommendation.isFromDatabase ? 'Saved to Database' : 'Pending Save'}
                    </span>
                  </div>
                </div>
              </div>

              {/* DSS Recommendation Summary */}
              <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 sm:p-6 rounded-lg border border-green-200 mb-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Lightbulb className="w-5 h-5 mr-2 text-green-600" />
                  AI Recommendation
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="bg-white rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Priority Score</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getPriorityColor(selectedRecommendation.priority)}`}>
                        {selectedRecommendation.priority}/100
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className="bg-green-600 h-3 rounded-full" style={{width: `${selectedRecommendation.priority}%`}}></div>
                    </div>
                  </div>
                  <div className="bg-white rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Risk Level</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getRiskColor(selectedRecommendation.riskLevel)}`}>
                        {selectedRecommendation.riskLevel}
                      </span>
                    </div>
                    <div className="text-sm font-medium text-gray-900">{selectedRecommendation.suggestedAction}</div>
                  </div>
                  <div className="bg-white rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Confidence</span>
                      <span className="text-sm font-semibold text-green-600">{selectedRecommendation.confidence}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className="bg-green-600 h-3 rounded-full" style={{width: `${selectedRecommendation.confidence}%`}}></div>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <h5 className="font-medium text-gray-900 mb-2">Recommendation:</h5>
                  <p className="text-gray-700">{selectedRecommendation.recommendation}</p>
                  <h5 className="font-medium text-gray-900 mb-2 mt-4">Reasoning:</h5>
                  <p className="text-sm text-gray-600">{selectedRecommendation.reasoning}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                <div className="space-y-4 sm:space-y-6">
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 sm:p-6 rounded-lg border border-blue-200">
                    <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4 flex items-center">
                      <Users className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-blue-600" />
                      Claimant Information
                    </h4>
                    <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 border-b border-gray-100">
                        <span className="text-gray-600 font-medium mb-1 sm:mb-0">Name:</span>
                        <span className="font-semibold text-gray-900 break-words">{selectedClaim.claimant_name}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 border-b border-gray-100">
                        <span className="text-gray-600 font-medium mb-1 sm:mb-0">Spouse:</span>
                        <span className="font-semibold text-gray-900 break-words">{selectedClaim.spouse_name}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 border-b border-gray-100">
                        <span className="text-gray-600 font-medium mb-1 sm:mb-0">Scheduled Tribe:</span>
                        <span className="font-semibold text-gray-900 break-words">{selectedClaim.scheduled_tribe}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2">
                        <span className="text-gray-600 font-medium mb-1 sm:mb-0">Status:</span>
                        <span className={`font-bold px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm ${getStatusColor(selectedClaim.claim_status)}`}>
                          {selectedClaim.claim_status?.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 sm:p-6 rounded-lg border border-indigo-200">
                    <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4 flex items-center">
                      <MapPin className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-indigo-600" />
                      Location Details
                    </h4>
                    <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 border-b border-gray-100">
                        <span className="text-gray-600 font-medium mb-1 sm:mb-0">Village:</span>
                        <span className="font-semibold text-gray-900 break-words">{selectedClaim.village}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 border-b border-gray-100">
                        <span className="text-gray-600 font-medium mb-1 sm:mb-0">District:</span>
                        <span className="font-semibold text-gray-900 break-words">{selectedClaim.district}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 border-b border-gray-100">
                        <span className="text-gray-600 font-medium mb-1 sm:mb-0">State:</span>
                        <span className="font-semibold text-gray-900 break-words">{selectedClaim.state}</span>
                      </div>
                      {(selectedClaim.latitude && selectedClaim.longitude) && (
                        <div className="mt-3 sm:mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
                          <p className="text-xs sm:text-sm text-gray-600 mb-1 font-medium">GPS Coordinates:</p>
                          <p className="font-mono text-xs sm:text-sm text-green-800 font-semibold break-all">
                            {selectedClaim.latitude}, {selectedClaim.longitude}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-4 sm:space-y-6">
                  <div className="bg-gradient-to-r from-green-50 to-pink-50 p-4 sm:p-6 rounded-lg border border-green-200">
                    <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4 flex items-center">
                      <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-green-600" />
                      Land Information
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-1 gap-3 sm:gap-4">
                      <div className="p-3 sm:p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <p className="text-sm text-gray-600 mb-1 font-medium">Habitation Land</p>
                        <p className="text-lg sm:text-xl font-bold text-blue-900 break-words">{selectedClaim.land_for_habitation}</p>
                      </div>
                      <div className="p-3 sm:p-4 bg-green-50 rounded-lg border border-green-200">
                        <p className="text-sm text-gray-600 mb-1 font-medium">Cultivation Land</p>
                        <p className="text-lg sm:text-xl font-bold text-green-900 break-words">{selectedClaim.land_for_cultivation}</p>
                      </div>
                      <div className="p-3 sm:p-4 bg-indigo-50 rounded-lg border border-indigo-200">
                        <p className="text-sm text-gray-600 mb-1 font-medium">Total Land Claimed</p>
                        <p className="text-xl sm:text-2xl font-bold text-indigo-900 break-words">{selectedClaim.total_land_claimed}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 sm:p-6 rounded-lg border border-yellow-200">
                    <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4 flex items-center">
                      <Calendar className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-yellow-600" />
                      Application Details
                    </h4>
                    <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 border-b border-gray-100">
                        <span className="text-gray-600 font-medium mb-1 sm:mb-0">Form Type:</span>
                        <span className="font-semibold text-gray-900">{selectedClaim.form_type}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 border-b border-gray-100">
                        <span className="text-gray-600 font-medium mb-1 sm:mb-0">Application Date:</span>
                        <span className="font-semibold text-gray-900">{selectedClaim.application_date}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2">
                        <span className="text-gray-600 font-medium mb-1 sm:mb-0">Processing Date:</span>
                        <span className="font-semibold text-gray-900">{new Date(selectedClaim.processing_date).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {selectedClaim.family_members && selectedClaim.family_members.length > 0 && (
                <div className="mt-6 sm:mt-8">
                  <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4 flex items-center">
                    <Users className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-indigo-600" />
                    Family Members ({selectedClaim.family_members.length})
                  </h4>

                  {/* Desktop Table View for Family Members */}
                  <div className="hidden sm:block overflow-x-auto bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border border-indigo-200">
                    <table className="min-w-full divide-y divide-indigo-200">
                      <thead className="bg-indigo-100">
                        <tr>
                          <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-indigo-700 uppercase tracking-wider">Name</th>
                          <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-indigo-700 uppercase tracking-wider">Age</th>
                          <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-indigo-700 uppercase tracking-wider">Relation</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-indigo-200">
                        {selectedClaim.family_members.map((member, index) => (
                          <tr key={index} className="hover:bg-indigo-50">
                            <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm font-medium text-gray-900 break-words">{member.name}</td>
                            <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm text-gray-900">{member.age}</td>
                            <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm text-gray-900">{member.relation}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Card View for Family Members */}
                  <div className="sm:hidden space-y-3">
                    {selectedClaim.family_members.map((member, index) => (
                      <div key={index} className="bg-white p-4 rounded-lg border border-indigo-200 shadow-sm">
                        <div className="grid grid-cols-3 gap-3 text-sm">
                          <div>
                            <span className="text-gray-600 font-medium block mb-1">Name</span>
                            <span className="text-gray-900 font-semibold break-words">{member.name}</span>
                          </div>
                          <div>
                            <span className="text-gray-600 font-medium block mb-1">Age</span>
                            <span className="text-gray-900">{member.age}</span>
                          </div>
                          <div>
                            <span className="text-gray-600 font-medium block mb-1">Relation</span>
                            <span className="text-gray-900">{member.relation}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
    <Footer />
  </>
);
}
