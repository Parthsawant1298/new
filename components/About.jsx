"use client";
import React from 'react';
import Link from "next/link";

export default function About() {
  return (
    <div className="min-h-screen py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative overflow-hidden" style={{backgroundColor: '#FFFFFF'}}>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-8 sm:mb-10 md:mb-12">
          <div className="max-w-4xl mb-6 lg:mb-0">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black leading-tight text-center lg:text-left">
              About the <span style={{color: '#22c55e'}}>Forest Rights Act</span> and <span className="text-black">Tribal Connect Platform</span> 
            </h2>
          </div>
          <div className="text-center lg:text-right lg:mt-2">
            <div className="bg-white backdrop-blur-xl border border-gray-300 rounded-2xl p-4 shadow-lg shadow-gray-400/25">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1" style={{color: '#DAA520'}}>4536+</div>
              <div className="text-xs sm:text-sm" style={{color: '#6B7280'}}>Completed Projects</div>
            </div>
          </div>
        </div>

        {/* Main Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12 items-center">
          {/* Left Side - Image */}
          <div className="relative order-2 lg:order-1">
            <div className="bg-gray-100 rounded-2xl shadow-xl border border-gray-300 overflow-hidden shadow-lg shadow-gray-400/25">
              <img
                src="/images/about.webp"
                alt="Forest Rights Act Implementation"
                className="w-full rounded-lg shadow-lg object-cover"
                style={{
                  height: '600px',
                  minHeight: '600px'
                }}
                onError={(e) => {
                  e.target.src = "https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1";
                  e.target.onerror = () => {
                    e.target.src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgdmlld0JveD0iMCAwIDgwMCA2MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiBmaWxsPSIjMjJjNTVlIi8+Cjx0ZXh0IHg9IjQwMCIgeT0iMzAwIiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjI4IiBmb250LXdlaWdodD0iYm9sZCI+Rm9yZXN0IFJpZ2h0cyBBY3Q8L3RleHQ+Cjwvc3ZnPg==";
                  };
                }}
              />
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="space-y-4 sm:space-y-5 md:space-y-6 order-1 lg:order-2">
            {/* Professional Badge */}
            <div className="flex justify-center lg:justify-start">
              <div className="inline-flex items-center px-4 py-2 rounded-full text-xs sm:text-sm font-medium text-white border" style={{backgroundColor: 'rgba(34, 197, 94, 0.2)', color: '#22c55e', borderColor: 'rgba(34, 197, 94, 0.3)'}}>
                Government Initiative for Tribal Rights
              </div>
            </div>

            {/* Heading */}
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-black leading-tight text-center lg:text-left">
             The Forest Rights Act, 2006 empowers forest-dwelling communities with rights over land and resources. <span className="text-black">Tribal Connect digitizes legacy records, maps FRA areas, and provides AI-driven insights for sustainable development.</span>
            </h3>

            {/* Description */}
            <p className="text-base leading-relaxed text-center lg:text-left" style={{color: '#374151', lineHeight: '1.6'}}>
              Despite the FRA's significance, challenges persist with scattered, non-digitized records. Tribal Connect addresses this through AI-powered digitization, FRA Atlas creation, asset mapping, and a Decision Support System linking FRA holders to Central Sector Schemes for targeted interventions.
            </p>

            {/* Statistics */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 sm:gap-6 md:gap-8 lg:gap-12 mb-4 sm:mb-6">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-1 sm:mb-2">10,000+</div>
                <div className="text-gray-700 text-xs sm:text-sm">
                  Claims
                  <br />
                  Digitized
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-1 sm:mb-2">500+</div>
                <div className="text-gray-700 text-xs sm:text-sm">
                  Villages
                  <br />
                  Mapped
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-1 sm:mb-2">15</div>
                <div className="text-gray-700 text-xs sm:text-sm">
                  States
                  <br />
                  Covered
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
              <Link href="/contact">
                <button 
                  className="text-white font-semibold py-3 px-8 rounded-lg transition-all duration-200 text-base w-full sm:w-auto shadow-lg border"
                  style={{
                    backgroundColor: '#22c55e',
                    borderColor: 'rgba(34, 197, 94, 0.3)',
                    boxShadow: '0 4px 6px -1px rgba(34, 197, 94, 0.25)'
                  }}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#16a34a'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = '#22c55e'}
                >
                  Explore FRA Atlas
                </button>
              </Link>
              <Link href="/contact">
                <button 
                  className="border border-gray-400 hover:border-gray-500 hover:bg-gray-100 text-gray-700 hover:text-black font-semibold py-3 px-8 rounded-lg transition-all duration-200 bg-white text-base w-full sm:w-auto"
                  style={{
                    borderColor: 'rgba(34, 197, 94, 0.5)'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = 'rgba(34, 197, 94, 0.1)'
                    e.target.style.borderColor = '#22c55e'
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = 'white'
                    e.target.style.borderColor = 'rgba(34, 197, 94, 0.5)'
                  }}
                >
                  Learn More
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}