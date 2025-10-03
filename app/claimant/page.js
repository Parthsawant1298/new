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
  LogOut
} from "lucide-react";
import Link from "next/link";
import Footer from "../../components/Footer";

export default function ClaimantListPage() {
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
    claimStatus: "",
    scheduledTribe: "",
    formType: "",
    dateFrom: "",
    dateTo: ""
  });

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

  const getUniqueValues = (field) => {
    return [...new Set(fraData.map(item => item[field]).filter(Boolean))];
  };

  const applyFilters = () => {
    let filtered = fraData;

    // Apply search term
    if (searchTerm) {
      filtered = filtered.filter(item =>
        item.claimant_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.village?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.district?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.state?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.scheduled_tribe?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    Object.keys(filters).forEach(key => {
      if (filters[key]) {
        if (key === 'dateFrom' || key === 'dateTo') {
          filtered = filtered.filter(item => {
            const itemDate = new Date(item.application_date);
            const filterDate = new Date(filters[key]);
            return key === 'dateFrom' ? itemDate >= filterDate : itemDate <= filterDate;
          });
        } else {
          filtered = filtered.filter(item =>
            item[key]?.toLowerCase().includes(filters[key].toLowerCase())
          );
        }
      }
    });

    setFilteredData(filtered);
  };

  const resetFilters = () => {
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
    setSearchTerm("");
    setFilteredData(fraData);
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

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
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
                  className="transition-colors text-green-600 hover:text-green-700"
                >
                  DSS Recommendations
                </Link>
                <Link
                  href="/claimant"
                  className="transition-colors text-green-600 hover:text-green-700 font-semibold"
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
                    className="transition-colors text-green-600 hover:text-green-700"
                  >
                    DSS Recommendations
                  </Link>
                  <Link
                    href="/claimant"
                    className="transition-colors text-green-600 hover:text-green-700 font-semibold"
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
              className="w-full flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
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
                  <Filter className="w-5 h-5 mr-2 text-blue-600" />
                  Filters
                </h3>
                <button
                  onClick={resetFilters}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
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
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">All Districts</option>
                    {getUniqueValues('district').map(district => (
                      <option key={district} value={district}>{district}</option>
                    ))}
                  </select>
                </div>

                {/* Village Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Village</label>
                  <input
                    type="text"
                    value={filters.village}
                    onChange={(e) => handleFilterChange('village', e.target.value)}
                    placeholder="Search village..."
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {/* Claim Status Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Claim Status</label>
                  <select
                    value={filters.claimStatus}
                    onChange={(e) => handleFilterChange('claim_status', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">All Status</option>
                    <option value="approved">Approved</option>
                    <option value="pending">Pending</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>

                {/* Form Type Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Form Type</label>
                  <select
                    value={filters.formType}
                    onChange={(e) => handleFilterChange('form_type', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">All Forms</option>
                    {getUniqueValues('form_type').map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                {/* Scheduled Tribe Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Scheduled Tribe</label>
                  <input
                    type="text"
                    value={filters.scheduledTribe}
                    onChange={(e) => handleFilterChange('scheduled_tribe', e.target.value)}
                    placeholder="Search tribe..."
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Statistics */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h4 className="text-sm font-semibold text-gray-900 mb-4 flex items-center">
                  <BarChart3 className="w-4 h-4 mr-2 text-indigo-600" />
                  Quick Stats
                </h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm bg-green-50 p-2 rounded">
                    <span className="text-gray-600 flex items-center">
                      <CheckCircle className="w-4 h-4 mr-1 text-green-600" />
                      Approved:
                    </span>
                    <span className="font-bold text-green-700">
                      {filteredData.filter(d => d.claim_status === 'approved').length}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm bg-yellow-50 p-2 rounded">
                    <span className="text-gray-600 flex items-center">
                      <Clock className="w-4 h-4 mr-1 text-yellow-600" />
                      Pending:
                    </span>
                    <span className="font-bold text-yellow-700">
                      {filteredData.filter(d => d.claim_status === 'pending').length}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm bg-red-50 p-2 rounded">
                    <span className="text-gray-600 flex items-center">
                      <XCircle className="w-4 h-4 mr-1 text-red-600" />
                      Rejected:
                    </span>
                    <span className="font-bold text-red-700">
                      {filteredData.filter(d => d.claim_status === 'rejected').length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content - Claims List */}
          <div className="xl:col-span-3">
            <div className="bg-white rounded-xl shadow-xl border border-gray-100">
              <div className="px-4 py-4 sm:px-6 sm:py-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 flex items-center">
                    <Database className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3 text-blue-600" />
                    Claimant Database
                  </h3>
                  <button className="flex items-center px-3 py-2 sm:px-4 sm:py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 shadow-md text-sm">
                    <Download className="w-4 h-4 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">Export Data</span>
                    <span className="sm:hidden">Export</span>
                  </button>
                </div>
              </div>

              {loading ? (
                <div className="p-8 sm:p-12 text-center">
                  <div className="animate-spin rounded-full h-8 w-8 sm:h-12 sm:w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                  <p className="text-gray-600 text-base sm:text-lg">Loading claimant data...</p>
                  <p className="text-gray-500 text-sm mt-2">Fetching from database</p>
                </div>
              ) : fraData.length === 0 ? (
                <div className="p-8 sm:p-12 text-center">
                  <FileText className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 text-base sm:text-lg">No claimants found</p>
                  <p className="text-gray-500 text-sm mt-2">Claimants will appear here once processed</p>
                </div>
              ) : (
                <>
                  {/* Desktop Table View */}
                  <div className="hidden lg:block overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                        <tr>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Claimant</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Location</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Form Type</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Land Area</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Date</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {filteredData.map((claim) => (
                          <tr key={claim._id} className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div>
                                <div className="text-sm font-semibold text-gray-900">{claim.claimant_name}</div>
                                <div className="text-sm text-gray-500 flex items-center">
                                  <Users className="w-3 h-3 mr-1" />
                                  {claim.scheduled_tribe}
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 font-medium">{claim.village}</div>
                              <div className="text-sm text-gray-500">{claim.district}, {claim.state}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                              {claim.form_type}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              <div className="font-medium">{claim.total_land_claimed}</div>
                              <div className="text-xs text-gray-500">
                                Hab: {claim.land_for_habitation}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(claim.claim_status)} shadow-sm`}>
                                {getStatusIcon(claim.claim_status)}
                                <span className="ml-1 capitalize">{claim.claim_status}</span>
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              <div className="flex items-center">
                                <Calendar className="w-3 h-3 mr-1" />
                                {claim.application_date}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <button
                                onClick={() => {
                                  setSelectedClaim(claim);
                                  setShowModal(true);
                                }}
                                className="text-blue-600 hover:text-blue-800 flex items-center px-3 py-1 rounded-md hover:bg-blue-50 transition-colors"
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
                    {filteredData.map((claim) => (
                      <div key={claim._id} className="p-4 hover:bg-gray-50 transition-colors">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h4 className="text-base font-semibold text-gray-900 mb-1">{claim.claimant_name}</h4>
                            <div className="flex items-center text-sm text-gray-500 mb-1">
                              <Users className="w-4 h-4 mr-1" />
                              <span className="truncate">{claim.scheduled_tribe}</span>
                            </div>
                          </div>
                          <div className="flex-shrink-0 ml-3">
                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(claim.claim_status)}`}>
                              {getStatusIcon(claim.claim_status)}
                              <span className="ml-1 capitalize">{claim.claim_status}</span>
                            </span>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-3 text-sm mb-3">
                          <div>
                            <div className="flex items-center text-gray-500 mb-1">
                              <MapPin className="w-3 h-3 mr-1" />
                              <span className="font-medium">Location</span>
                            </div>
                            <div className="text-gray-900 truncate">{claim.village}</div>
                            <div className="text-gray-500 text-xs truncate">{claim.district}, {claim.state}</div>
                          </div>
                          
                          <div>
                            <div className="flex items-center text-gray-500 mb-1">
                              <FileText className="w-3 h-3 mr-1" />
                              <span className="font-medium">Form & Land</span>
                            </div>
                            <div className="text-gray-900">{claim.form_type}</div>
                            <div className="text-gray-500 text-xs">{claim.total_land_claimed}</div>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center text-xs text-gray-500">
                            <Calendar className="w-3 h-3 mr-1" />
                            {claim.application_date}
                          </div>
                          <button
                            onClick={() => {
                              setSelectedClaim(claim);
                              setShowModal(true);
                            }}
                            className="flex items-center px-3 py-1 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded transition-colors text-sm"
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

      {/* Claim Details Modal */}
      {showModal && selectedClaim && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 p-4">
          <div className="relative top-4 sm:top-10 mx-auto p-4 sm:p-5 border w-full max-w-6xl shadow-2xl rounded-xl bg-white max-h-[calc(100vh-2rem)] sm:max-h-[calc(100vh-5rem)] overflow-y-auto">
            <div className="mt-3">
              <div className="flex items-start sm:items-center justify-between mb-4 sm:mb-6 pb-4 border-b border-gray-200">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 flex items-start sm:items-center pr-4">
                  <FileText className="w-6 h-6 sm:w-7 sm:h-7 mr-2 sm:mr-3 text-blue-600 flex-shrink-0 mt-0.5 sm:mt-0" />
                  <span className="break-words">Claim Details - {selectedClaim.claimant_name}</span>
                </h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600 p-2 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0"
                >
                  <XCircle className="w-6 h-6 sm:w-8 sm:h-8" />
                </button>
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
                        <span className="text-gray-600 font-medium mb-1 sm:mb-0">Parents:</span>
                        <span className="font-semibold text-gray-900 break-words">{selectedClaim.father_mother_name}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 border-b border-gray-100">
                        <span className="text-gray-600 font-medium mb-1 sm:mb-0">Tribe:</span>
                        <span className="font-semibold text-gray-900 break-words">{selectedClaim.scheduled_tribe}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2">
                        <span className="text-gray-600 font-medium mb-1 sm:mb-0">Form Type:</span>
                        <span className="font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded">{selectedClaim.form_type}</span>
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
                        <span className="text-gray-600 font-medium mb-1 sm:mb-0">Gram Panchayat:</span>
                        <span className="font-semibold text-gray-900 break-words">{selectedClaim.gram_panchayat}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 border-b border-gray-100">
                        <span className="text-gray-600 font-medium mb-1 sm:mb-0">Tehsil:</span>
                        <span className="font-semibold text-gray-900 break-words">{selectedClaim.tehsil_taluka}</span>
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
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 sm:p-6 rounded-lg border border-purple-200">
                    <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4 flex items-center">
                      <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-purple-600" />
                      Land Information
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-1 gap-3 sm:gap-4">
                      <div className="p-3 sm:p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <p className="text-xs sm:text-sm text-gray-600 mb-1 font-medium">Habitation Land</p>
                        <p className="text-lg sm:text-xl font-bold text-blue-900 break-words">{selectedClaim.land_for_habitation}</p>
                      </div>
                      <div className="p-3 sm:p-4 bg-green-50 rounded-lg border border-green-200">
                        <p className="text-xs sm:text-sm text-gray-600 mb-1 font-medium">Cultivation Land</p>
                        <p className="text-lg sm:text-xl font-bold text-green-900 break-words">{selectedClaim.land_for_cultivation}</p>
                      </div>
                      <div className="p-3 sm:p-4 bg-indigo-50 rounded-lg border border-indigo-200">
                        <p className="text-xs sm:text-sm text-gray-600 mb-1 font-medium">Total Land Claimed</p>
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
                        <span className="text-gray-600 font-medium mb-1 sm:mb-0">Application Date:</span>
                        <span className="font-semibold text-gray-900">{selectedClaim.application_date}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 border-b border-gray-100">
                        <span className="text-gray-600 font-medium mb-1 sm:mb-0">Processing Date:</span>
                        <span className="font-semibold text-gray-900">{new Date(selectedClaim.processing_date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 border-b border-gray-100">
                        <span className="text-gray-600 font-medium mb-1 sm:mb-0">Processed By:</span>
                        <span className="font-semibold text-gray-900 break-words">{selectedClaim.processed_by}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2">
                        <span className="text-gray-600 font-medium mb-1 sm:mb-0">Status:</span>
                        <span className={`font-bold px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm ${getStatusColor(selectedClaim.claim_status)}`}>
                          {selectedClaim.claim_status?.toUpperCase()}
                        </span>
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