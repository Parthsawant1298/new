"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function ClientsSection() {
  const [currentPage, setCurrentPage] = useState(0)

  // Sample client logos - you can replace these with your actual 40 client images
  const clientLogos = [
    "/images/client_1.jpg",
    "/images/client_2.jpg",
    "/images/client_3.jpg",
    "/images/client_4.jpg",
    "/images/client_5.jpg",
    "/images/client_6.jpg",
    "/images/client_7.jpg",
    "/images/client_8.jpg",
    "/images/client_9.jpg",
    "/images/client_10.jpg",
    "/images/client_11.jpg",
    "/images/client_12.jpg",
    "/images/client_13.jpg",
    "/images/client_14.jpg",
    "/images/client_15.jpg",
    "/images/client_16.jpg",
    "/images/client_17.jpg",
    "/images/client_18.jpg",
    "/images/client_19.jpg",
    "/images/client_20.jpg",
    "/images/client_21.jpg",
    "/images/client_22.jpg",
    "/images/client_23.jpg",
    "/images/client_24.jpg",
    "/images/client_25.jpg",
    "/images/client_26.jpg",
    "/images/client_27.jpg",
    "/images/client_28.jpg",
    "/images/client_29.jpg",
    "/images/client_30.jpg",
    "/images/client_31.jpg",
    "/images/client_32.jpg",
    "/images/client_33.jpg",
    "/images/client_34.jpg",
    "/images/client_35.jpg",
    "/images/client_36.jpg",
    "/images/client_37.jpg",
    "/images/client_38.jpg",
    "/images/client_39.jpg",
    "/images/client_40.jpg",
    "/images/client_41.jpg",
    "/images/client_42.jpg",
    "/images/client_43.jpg",
    "/images/client_44.jpg",
  ]

  const itemsPerPage = 12 // 3x4 grid
  const totalPages = Math.ceil(clientLogos.length / itemsPerPage)

  const getCurrentPageLogos = () => {
    const startIndex = currentPage * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    return clientLogos.slice(startIndex, endIndex)
  }

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages)
  }

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages)
  }

  return (
    <section className="relative overflow-hidden py-16 px-4 md:px-8 lg:px-16" style={{backgroundColor: '#FFFFFF'}}>
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full blur-3xl" style={{backgroundColor: '#22c55e', opacity: 0.05}}></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl" style={{backgroundColor: '#22c55e', opacity: 0.03}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-3xl" style={{backgroundColor: '#22c55e', opacity: 0.02}}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold leading-tight" style={{color: '#22c55e'}}>
                Our Government
                <br />
                Partners
              </h2>
              <p className="text-lg leading-relaxed max-w-md" style={{color: '#374151'}}>
                Collaborating with ministries and departments to empower tribal communities through technology.
              </p>
            </div>

            <Link href="/about">
              <button className="group flex items-center gap-3 border px-6 py-3 rounded-md transition-all duration-300" style={{
                borderColor: 'rgba(34, 197, 94, 0.3)',
                backgroundColor: 'transparent'
              }}
              onMouseEnter={(e) => {
                e.target.style.borderColor = '#22c55e'
                e.target.style.backgroundColor = '#22c55e'
              }}
              onMouseLeave={(e) => {
                e.target.style.borderColor = 'rgba(34, 197, 94, 0.3)'
                e.target.style.backgroundColor = 'transparent'
              }}>
                <span className="font-medium group-hover:text-white" style={{color: '#22c55e'}}>View all Partners</span>
                <ArrowRight className="w-5 h-5 transition-colors group-hover:text-white" style={{color: '#22c55e'}} />
              </button>
            </Link>
          </div>

          {/* Right Content - Clients Grid with Carousel */}
          <div className="relative">
            {/* Navigation Arrows */}
            <button
              onClick={prevPage}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 z-10 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 group"
              style={{
                backgroundColor: 'rgba(34, 197, 94, 0.1)',
                border: '1px solid rgba(34, 197, 94, 0.3)'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#22c55e'
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'rgba(34, 197, 94, 0.1)'
              }}
              disabled={totalPages <= 1}
            >
              <ChevronLeft className="w-6 h-6 group-hover:text-white" style={{color: '#22c55e'}} />
            </button>

            <button
              onClick={nextPage}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 z-10 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 group"
              style={{
                backgroundColor: 'rgba(34, 197, 94, 0.1)',
                border: '1px solid rgba(34, 197, 94, 0.3)'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#22c55e'
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'rgba(34, 197, 94, 0.1)'
              }}
              disabled={totalPages <= 1}
            >
              <ChevronRight className="w-6 h-6 group-hover:text-white" style={{color: '#22c55e'}} />
            </button>

            {/* Clients Grid */}
            <div className="grid grid-cols-4 grid-rows-3 gap-4">
              {getCurrentPageLogos().map((logo, index) => (
                <div
                  key={`${currentPage}-${index}`}
                  className="bg-white rounded-lg p-4 flex items-center justify-center h-24 hover:shadow-lg transition-all duration-300 hover:scale-105"
                  style={{
                    border: '1px solid rgba(34, 197, 94, 0.3)',
                    boxShadow: '0 4px 6px -1px rgba(34, 197, 94, 0.1)'
                  }}
                >
                  <img
                    src={logo || "/placeholder.svg"}
                    alt={`Client logo ${index + 1}`}
                    className="max-w-full max-h-full object-contain transition-all duration-300"
                  />
                </div>
              ))}
            </div>

            {/* Page Indicators */}
            {totalPages > 1 && (
              <div className="flex justify-center mt-6 gap-2">
                {Array.from({ length: totalPages }, (_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPage(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      currentPage === index ? "bg-[#22c55e]" : "hover:bg-[#22c55e]"
                    }`}
                    style={{
                      backgroundColor: currentPage === index ? '#22c55e' : 'rgba(34, 197, 94, 0.3)'
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
