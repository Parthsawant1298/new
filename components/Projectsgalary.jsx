"use client";
import React, { useState, useEffect } from 'react';
import { X, ZoomIn, ChevronLeft, ChevronRight, Info, MapPin, Wrench } from 'lucide-react';

const ProjectGallery = () => {
  const [activeProject, setActiveProject] = useState(null);
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [imageErrors, setImageErrors] = useState(new Set());

  // Project data with actual project images from PDF
  const projectsData = [
    {
      id: 1,
      name: "FRA Claims Digitization - Amravati District",
      location: "Amravati, Maharashtra",
      description: "Successfully digitized over 5,000 FRA claims using AI-powered OCR, processing documents in Marathi and Hindi with 95% accuracy rate.",
      services: ["Document Digitization", "Multi-language OCR", "Data Validation", "Claim Verification"],
      image: "/images/fra_1.jpg",
      category: "Digitization"
    },
    {
      id: 2,
      name: "FRA Atlas Development - Tribal Areas",
      location: "Multiple States, India",
      description: "Created interactive FRA Atlas mapping 15,000+ tribal villages with satellite integration and real-time claim visualization.",
      services: ["WebGIS Development", "Spatial Mapping", "Satellite Integration", "Interactive Dashboard"],
      image: "/images/fra_2.jpg",
      category: "Mapping"
    },
    {
      id: 3,
      name: "Asset Mapping - Forest Resources",
      location: "Central India Tribal Regions",
      description: "AI-powered asset detection identifying water bodies, agricultural plots, and forest resources across 200+ FRA-holding villages.",
      services: ["Satellite Imagery Analysis", "AI Asset Detection", "Resource Mapping", "Change Detection"],
      image: "/images/fra_3.jpg",
      category: "Asset Mapping"
    },
    {
      id: 4,
      name: "Scheme Matching System - PM-KISAN Integration",
      location: "National Level Implementation",
      description: "Automated matching of 50,000+ FRA patta holders with eligible Central Sector Schemes including PM-KISAN and MGNREGA.",
      services: ["Scheme Eligibility Matching", "DSS Engine", "Benefit Tracking", "Policy Analytics"],
      image: "/images/fra_4.jpg",
      category: "DSS"
    },
    {
      id: 5,
      name: "Community Forest Resource Mapping",
      location: "Odisha Tribal Districts",
      description: "Comprehensive CFR mapping for 150+ Gram Sabhas with participatory GIS and community validation processes.",
      services: ["Community Mapping", "Participatory GIS", "CFR Documentation", "Legal Recognition"],
      image: "/images/fra_5.jpg",
      category: "CFR Mapping"
    },
    {
      id: 6,
      name: "Real-time Monitoring System",
      location: "Western Ghats Region",
      description: "Implemented continuous satellite monitoring for forest changes and encroachment detection in FRA areas.",
      services: ["Real-time Monitoring", "Alert Systems", "Change Detection", "Forest Protection"],
      image: "/images/fra_6.jpg",
      category: "Monitoring"
    },
    {
      id: 7,
      name: "Mobile Data Collection App",
      location: "Remote Tribal Villages",
      description: "Developed offline-capable mobile application for field data collection and FRA claim verification in areas with limited connectivity.",
      services: ["Mobile App Development", "Offline Data Collection", "GPS Integration", "Field Verification"],
      image: "/images/fra_7.jpg",
      category: "Mobile Solutions"
    },
    {
      id: 8,
      name: "Legacy Data Integration",
      location: "Pan-India Implementation",
      description: "Integrated 20-year legacy FRA records with modern digital systems, ensuring continuity and historical data preservation.",
      services: ["Legacy Data Migration", "Data Standardization", "Historical Records", "Digital Archiving"],
      image: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Data Integration"
    },
    {
      id: 9,
      name: "Stakeholder Dashboard Development",
      location: "Government Ministries",
      description: "Created role-based dashboards for Ministry of Tribal Affairs, Forest Department, and district officials with real-time analytics.",
      services: ["Dashboard Development", "Role-based Access", "Analytics Platform", "Reporting Tools"],
      image: "https://images.pexels.com/photos/1838640/pexels-photo-1838640.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Analytics"
    },
    {
      id: 10,
      name: "Training & Capacity Building",
      location: "State Tribal Departments",
      description: "Conducted comprehensive training programs for 500+ government officials and tribal representatives on FRA implementation.",
      services: ["Training Programs", "Capacity Building", "Knowledge Transfer", "Technical Support"],
      image: "https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Training"
    },
    {
      id: 11,
      name: "IoT Sensor Integration",
      location: "Pilot Tribal Villages",
      description: "Deployed IoT sensors for real-time monitoring of water quality, soil health, and forest parameters in FRA areas.",
      services: ["IoT Deployment", "Sensor Networks", "Real-time Monitoring", "Environmental Data"],
      image: "https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "IoT Integration"
    },
    {
      id: 12,
      name: "Policy Impact Assessment",
      location: "National Level Analysis",
      description: "Comprehensive assessment of FRA implementation impact with data-driven insights for policy formulation and improvement.",
      services: ["Impact Assessment", "Policy Analytics", "Data Insights", "Evidence-based Planning"],
      image: "https://images.pexels.com/photos/2467285/pexels-photo-2467285.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Policy Analysis"
    }
  ];


  // Fetch projects from database
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setIsLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        setProjects(projectsData);
      } catch (error) {
        console.error('Error fetching projects:', error);
        setError('Failed to load project gallery. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // Close modal on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && activeProject) {
        setActiveProject(null);
      }
    };

    if (activeProject) {
      document.addEventListener('keydown', handleEscape);
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [activeProject]);

  const handleImageClick = (project) => {
    console.log('Project clicked:', project.name); // Debug log
    setActiveProject(project);
  };

  const handleClose = (e) => {
    e?.stopPropagation();
    setActiveProject(null);
  };

  const handleNext = (e) => {
    e?.stopPropagation();
    if (!activeProject) return;
    const currentIndex = projects.findIndex(item => item.id === activeProject.id);
    const nextIndex = (currentIndex + 1) % projects.length;
    setActiveProject(projects[nextIndex]);
  };

  const handlePrev = (e) => {
    e?.stopPropagation();
    if (!activeProject) return;
    const currentIndex = projects.findIndex(item => item.id === activeProject.id);
    const prevIndex = (currentIndex - 1 + projects.length) % projects.length;
    setActiveProject(projects[prevIndex]);
  };

  const handleImageError = (projectId) => {
    console.log('Image error for project:', projectId); // Debug log
    setImageErrors(prev => new Set([...prev, projectId]));
  };

  const getImageSrc = (project) => {
    if (imageErrors.has(project.id)) {
      return "https://images.pexels.com/photos/1179532/pexels-photo-1179532.jpeg?auto=compress&cs=tinysrgb&w=800";
    }
    return project.image;
  };

  // Close modal when clicking outside the image
  const handleModalClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClose(e);
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white py-8 md:py-12 min-h-[400px] flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-500 mb-4" style={{borderTopColor: '#22c55e', borderBottomColor: '#22c55e'}}></div>
          <p className="text-gray-700 animate-pulse">Loading project gallery...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white py-8 md:py-12 min-h-[400px] flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-xl shadow-lg max-w-md">
          <p className="text-red-500 text-lg font-semibold mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="px-6 py-3 text-white rounded-md transition-colors"
            style={{backgroundColor: '#22c55e'}}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (projects.length === 0) {
    return (
      <div className="bg-white py-8 md:py-12 min-h-[400px] flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-xl shadow-lg max-w-md">
          <p className="text-gray-500 text-lg">No projects available to display in the gallery.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white py-8 md:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Gallery Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-2 tracking-tight leading-tight">
            Our <span style={{color: '#22c55e'}}>FRA Implementation Gallery</span>
          </h2>
          <p className="text-gray-700 text-sm sm:text-base md:text-lg max-w-3xl mx-auto leading-relaxed px-4 sm:px-0">
            Explore our successful FRA implementations across India, showcasing digitization, mapping, asset detection, and decision support system deployments that empower tribal communities.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="group relative aspect-[4/3] overflow-hidden rounded-xl shadow-md transition-all duration-300 hover:shadow-xl cursor-pointer bg-gray-100"
              onClick={() => handleImageClick(project)}
            >
              <img 
                src={getImageSrc(project)}
                alt={project.name || 'Project image'}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                onError={() => handleImageError(project.id)}
                loading="lazy"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-white text-sm font-medium truncate">{project.name}</p>
                  <p className="text-yellow-300 text-xs">{project.category || 'FRA Implementation'}</p>
                </div>
                <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="h-4 w-4 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {activeProject && (
          <div 
            className="fixed inset-0 bg-black/90 flex items-center justify-center p-4"
            style={{ zIndex: 9999 }}
            onClick={handleModalClick}
          >
            {/* Close Button */}
            <button 
              className="absolute top-4 right-4 text-white p-2 rounded-full bg-black/50 hover:bg-black/70 transition-colors"
              style={{ zIndex: 10000 }}
              onClick={handleClose}
            >
              <X className="h-6 w-6" />
            </button>
            
            {/* Previous Button */}
            <button 
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white p-2 rounded-full bg-black/50 hover:bg-black/70 transition-colors"
              style={{ zIndex: 10000 }}
              onClick={handlePrev}
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            
            {/* Next Button */}
            <button 
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white p-2 rounded-full bg-black/50 hover:bg-black/70 transition-colors"
              style={{ zIndex: 10000 }}
              onClick={handleNext}
            >
              <ChevronRight className="h-6 w-6" />
            </button>
            
            {/* Modal Content */}
            <div className="relative max-w-5xl max-h-[90vh] w-full bg-white rounded-lg overflow-hidden shadow-2xl mx-4">
              {/* Image Container */}
              <div className="relative w-full h-[40vh] sm:h-[50vh] md:h-[60vh] bg-gray-100">
                <img 
                  src={getImageSrc(activeProject)}
                  alt={activeProject.name || 'Project image'}
                  className="w-full h-full object-cover"
                  onError={() => handleImageError(activeProject.id)}
                />
              </div>
              
              {/* Project Details */}
              <div className="p-4 sm:p-6 bg-white max-h-[40vh] overflow-y-auto">
                <div className="flex flex-col">
                  <div className="flex-1">
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-2">{activeProject.name}</h3>
                    <div className="flex items-center text-gray-600 mb-3 sm:mb-4">
                      <MapPin className="h-4 w-4 sm:h-5 sm:w-5 mr-2" style={{color: '#22c55e'}} />
                      <span className="text-sm sm:text-base md:text-lg">{activeProject.location}</span>
                    </div>
                    <p className="text-xs sm:text-sm font-medium mb-3 sm:mb-4" style={{color: '#22c55e'}}>{activeProject.category || 'FRA Implementation'}</p>
                    
                    {activeProject.description && (
                      <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4 leading-relaxed">{activeProject.description}</p>
                    )}
                    
                    <div className="mb-4">
                      <h4 className="text-sm sm:text-base md:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                        <Wrench className="h-4 w-4 sm:h-5 sm:w-5 mr-2" style={{color: '#22c55e'}} />
                        Services Provided
                      </h4>
                      <div className="grid grid-cols-1 gap-2">
                        {activeProject.services.map((service, index) => (
                          <div
                            key={index}
                            className="flex items-center p-2 sm:p-3 rounded-lg border transition-all duration-200"
                            style={{
                              backgroundColor: 'rgba(34, 197, 94, 0.05)',
                              borderColor: 'rgba(34, 197, 94, 0.2)'
                            }}
                          >
                            <div 
                              className="w-2 h-2 rounded-full mr-2 sm:mr-3 flex-shrink-0"
                              style={{backgroundColor: '#22c55e'}}
                            ></div>
                            <span className="text-xs sm:text-sm font-medium text-gray-800">
                              {service}
                            </span>
                          </div>
                        ))}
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
  );
};

export default ProjectGallery;