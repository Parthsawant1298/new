"use client"

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import Link from 'next/link'

export default function FAQPage({ backgroundImage = null }) {
  const [openFaq, setOpenFaq] = useState(null)

  // Default background image
  const defaultBackgroundImage = "https://images.pexels.com/photos/159306/construction-site-build-construction-work-159306.jpeg?auto=compress&cs=tinysrgb&w=1920&q=80"
  
  // Use provided image or default
  const displayBackgroundImage = backgroundImage || defaultBackgroundImage
  
  // Background styles
  const backgroundStyles = {
    backgroundImage: `url(${displayBackgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  }

  const faqs = [
    {
      id: 1,
      question: "What is the Forest Rights Act (FRA), 2006?",
      answer:
        "The Forest Rights Act, 2006 recognizes the rights of forest-dwelling communities over land and resources. It provides legal recognition to traditional rights, including individual and community forest rights, and aims to empower tribal communities with secure land tenure.",
    },
    {
      id: 2,
      question: "How does Tribal Connect help with FRA implementation?",
      answer:
        "Tribal Connect provides AI-powered digitization of legacy FRA records, creates interactive FRA Atlases, enables asset detection through satellite imagery, and offers a Decision Support System linking FRA holders with eligible government schemes for targeted development interventions.",
    },
    {
      id: 3,
      question: "What documents are required for FRA claim digitization?",
      answer:
        "We digitize various FRA documents including patta certificates, claim forms, resolution letters, maps, and supporting documents. Our AI system can process multi-language documents and extract critical information automatically.",
    },
    {
      id: 4,
      question: "How accurate is the AI-powered document processing?",
      answer:
        "Our AI system achieves over 95% accuracy in document processing, with human verification for complex cases. The system continuously learns and improves accuracy through machine learning algorithms trained on diverse FRA document types.",
    },
    {
      id: 5,
      question: "What is the FRA Atlas and how does it work?",
      answer:
        "The FRA Atlas is an interactive WebGIS platform that visualizes FRA claims, potential areas, and granted titles. It integrates satellite imagery, GPS coordinates, and spatial data to provide comprehensive mapping and monitoring capabilities.",
    },
    {
      id: 6,
      question: "How does the Decision Support System work?",
      answer:
        "Our DSS intelligently matches FRA patta holders with eligible Central Sector Schemes like PM-KISAN, MGNREGA, and Jal Jeevan Mission. It analyzes eligibility criteria and provides personalized recommendations for development interventions.",
    },
    {
      id: 7,
      question: "Is the platform secure and compliant with government regulations?",
      answer:
        "Yes, Tribal Connect follows all government security standards and data protection regulations. We implement encryption, audit trails, access controls, and comply with tribal data privacy requirements to ensure secure handling of sensitive information.",
    },
    {
      id: 8,
      question: "Which states and regions does Tribal Connect serve?",
      answer:
        "Tribal Connect serves all states and union territories in India where FRA is applicable. We have successfully implemented solutions in 15+ states and continue to expand our coverage to support nationwide FRA digitization efforts.",
    },
    {
      id: 9,
      question: "How long does it take to digitize FRA records?",
      answer:
        "The digitization timeline depends on the volume of records. Typically, we can process 1,000-5,000 claims per month per implementation team, with complete digitization and mapping taking 3-6 months for larger districts.",
    },
    {
      id: 10,
      question: "Can Tribal Connect integrate with existing government systems?",
      answer:
        "Yes, our platform is designed for seamless integration with government databases, forest department systems, and other stakeholder platforms. We support standard APIs and data exchange formats for interoperability.",
    },
    {
      id: 11,
      question: "What training and support do you provide to users?",
      answer:
        "We provide comprehensive training programs for forest department officials, tribal communities, and other stakeholders. This includes system usage training, data management workshops, and ongoing technical support through our helpdesk.",
    },
    {
      id: 12,
      question: "How does Tribal Connect ensure stakeholder collaboration?",
      answer:
        "Our platform enables multi-agency collaboration between Ministry of Tribal Affairs, forest departments, state governments, and tribal communities. It provides shared dashboards, communication tools, and collaborative workflows for effective FRA implementation.",
    },
  ]

  const toggleFaq = (id) => {
    setOpenFaq(openFaq === id ? null : id)
  }

  // Split FAQs into two columns
  const leftColumnFAQs = faqs.filter((_, index) => index % 2 === 0)
  const rightColumnFAQs = faqs.filter((_, index) => index % 2 === 1)

  const FAQItem = ({ faq }) => (
    <div className="mb-4 sm:mb-6">
      <div 
        className="bg-white rounded-xl border overflow-hidden hover:border-opacity-70 transition-all duration-300 shadow-lg hover:shadow-xl"
        style={{
          borderColor: 'rgba(34, 197, 94, 0.3)',
          boxShadow: '0 4px 6px -1px rgba(34, 197, 94, 0.1)'
        }}
      >
        <button
          onClick={() => toggleFaq(faq.id)}
          className="w-full px-4 sm:px-6 py-5 sm:py-6 flex items-center justify-between text-left focus:outline-none min-h-[60px] sm:min-h-[70px]"
          style={{
            focusRing: '2px solid #DAA520'
          }}
        >
          <div className="flex items-start gap-3 sm:gap-4 flex-1">
            <div 
              className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center mt-1"
              style={{
                background: 'linear-gradient(135deg, #22c55e, #16a34a)'
              }}
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <h3 className="text-sm sm:text-base md:text-lg font-semibold text-black leading-6 pr-2 sm:pr-4">{faq.question}</h3>
          </div>
          <div className="flex-shrink-0 ml-2 sm:ml-4">
            {openFaq === faq.id ? (
              <ChevronUp 
                className="w-4 h-4 sm:w-5 sm:h-5" 
                style={{color: '#22c55e'}}
              />
            ) : (
              <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
            )}
          </div>
        </button>
        
        <div className={`transition-all duration-300 ease-in-out ${
          openFaq === faq.id 
            ? 'max-h-96 opacity-100' 
            : 'max-h-0 opacity-0 overflow-hidden'
        }`}>
          <div className="px-4 sm:px-6 pb-4 sm:pb-5 pl-12 sm:pl-16 md:pl-20">
            <p className="text-gray-700 leading-relaxed text-sm sm:text-base">{faq.answer}</p>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen relative overflow-hidden" style={{backgroundColor: '#FFFFFF'}}>
      {/* Hero Section */}
      <section 
        className="relative h-[350px] sm:h-[400px] md:h-[450px] lg:h-[625px] overflow-hidden pt-16 sm:pt-20 md:pt-16"
        style={backgroundStyles}
      >

        <div className="container mx-auto px-4 sm:px-6 relative z-20 h-full">
          <div className="flex flex-col items-center justify-center h-full min-h-full">
            <div className="text-center">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-7xl font-bold text-black text-center mb-4">
                FAQ &
                <span 
                  className="text-transparent bg-clip-text"
                  style={{
                    background: 'linear-gradient(to right, #22c55e, #16a34a, #22c55e)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  SUPPORT
                </span>
              </h1>
              
            </div>
          </div>
        </div>
      </section>

      <div className="py-8 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-4 sm:mb-6">
              Frequently Asked
              <span 
                className="text-transparent bg-clip-text"
                style={{
                  background: 'linear-gradient(to right, #22c55e, #16a34a, #22c55e)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              > Questions</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed px-4 sm:px-0">
              Get answers to common questions about Forest Rights Act digitization, FRA Atlas mapping, AI-powered document processing, and our government-backed platform for tribal rights implementation.
            </p>
          </div>

          {/* FAQ Grid */}
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
            {/* Left Column */}
            <div>
              {leftColumnFAQs.map((faq) => (
                <FAQItem key={faq.id} faq={faq} />
              ))}
            </div>

            {/* Right Column */}
            <div>
              {rightColumnFAQs.map((faq) => (
                <FAQItem key={faq.id} faq={faq} />
              ))}
            </div>
          </div>

          {/* Bottom CTA Section */}
          <div className="mt-12 sm:mt-16 md:mt-20 text-center bg-white border border-gray-300 rounded-2xl py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 shadow-lg">
            <div className="max-w-2xl mx-auto">
              <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-black mb-4 sm:mb-6">
                Still have questions?
              </h3>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-6 sm:mb-8 leading-relaxed">
                Can't find the answer you're looking for? Our FRA implementation experts are here to help you understand how Tribal Connect can support your digitization and mapping needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <Link href="/contact">
                  <button 
                    className="text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl text-sm sm:text-base"
                    style={{
                      background: 'linear-gradient(to right, #22c55e, #16a34a)',
                    }}
                    onMouseEnter={(e) => e.target.style.background = 'linear-gradient(to right, #16a34a, #22c55e)'}
                    onMouseLeave={(e) => e.target.style.background = 'linear-gradient(to right, #22c55e, #16a34a)'}
                  >
                    Get FRA Consultation
                  </button>
                </Link>
                <Link href="/contact">
                  <button 
                    className="bg-gray-100 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold border-2 hover:bg-gray-50 transform hover:scale-105 transition-all duration-200 text-sm sm:text-base"
                    style={{
                      color: '#22c55e',
                      borderColor: '#22c55e'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = 'rgba(34, 197, 94, 0.1)'
                      e.target.style.borderColor = '#16a34a'
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = '#F9FAFB'
                      e.target.style.borderColor = '#22c55e'
                    }}
                  >
                    Schedule FRA Demo
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}