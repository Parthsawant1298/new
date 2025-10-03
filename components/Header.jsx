"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Phone, Mail } from "lucide-react"

// Custom Button component
function Button({ children, className, ...props }) {
  return (
    <button
      className={`px-4 py-2 rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${className}`}
      style={{
        boxShadow: '0 0 0 2px #DAA520',
        ...props.style
      }}
      {...props}
    >
      {children}
    </button>
  )
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header 
      className="sticky top-0 z-50"
      style={{
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid #D9D9D9'
      }}
    >
      {/* Top contact bar */}
      <div 
        className="py-2 px-4"
        style={{
          backgroundColor: 'black',
          color: '#FFFFFF'
        }}
      >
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
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="h-12 w-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
              TC
            </div>
            <div>
              <h1 
                className="text-xl font-bold"
                style={{ color: '#22c55e' }}
              >
                Tribal Connect
              </h1>
              <p 
                className="text-sm"
                style={{ color: '#6B7280' }}
              >
                Forest Rights Act Platform
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link 
              href="/" 
              className="transition-colors"
              style={{ color: '#22c55e' }}
              onMouseEnter={(e) => e.target.style.color = '#16a34a'}
              onMouseLeave={(e) => e.target.style.color = '#22c55e'}
            >
              Home
            </Link>
            <Link 
              href="/about" 
              className="transition-colors"
              style={{ color: '#22c55e' }}
              onMouseEnter={(e) => e.target.style.color = '#16a34a'}
              onMouseLeave={(e) => e.target.style.color = '#22c55e'}
            >
              About FRA
            </Link>
            <Link 
              href="/scheme-analysis" 
              className="transition-colors"
              style={{ color: '#22c55e' }}
              onMouseEnter={(e) => e.target.style.color = '#16a34a'}
              onMouseLeave={(e) => e.target.style.color = '#22c55e'}
            >
              Scheme Analysis
            </Link>
            <Link 
              href="/contact" 
              className="transition-colors"
              style={{ color: '#22c55e' }}
              onMouseEnter={(e) => e.target.style.color = '#16a34a'}
              onMouseLeave={(e) => e.target.style.color = '#22c55e'}
            >
              Contact
            </Link>
            <Link 
              href="/faq" 
              className="transition-colors"
              style={{ color: '#22c55e' }}
              onMouseEnter={(e) => e.target.style.color = '#16a34a'}
              onMouseLeave={(e) => e.target.style.color = '#22c55e'}
            >
              FAQ
            </Link>
            <Link href="/access-portal">
              <Button 
                style={{
                  backgroundColor: '#22c55e',
                  color: '#FFFFFF'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = '#16a34a'}
                onMouseLeave={(e) => e.target.style.backgroundColor = '#22c55e'}
              >
                Access Portal
              </Button>
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button 
            className="md:hidden" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            style={{ color: '#000000' }}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav 
            className="md:hidden mt-4 pb-4 pt-4"
            style={{
              borderTop: '1px solid #D9D9D9'
            }}
          >
            <div className="flex flex-col gap-4">
              <Link 
                href="/" 
                className="transition-colors"
                style={{ color: '#22c55e' }}
                onMouseEnter={(e) => e.target.style.color = '#16a34a'}
                onMouseLeave={(e) => e.target.style.color = '#22c55e'}
              >
                Home
              </Link>
              <Link 
                href="/about" 
                className="transition-colors"
                style={{ color: '#22c55e' }}
                onMouseEnter={(e) => e.target.style.color = '#16a34a'}
                onMouseLeave={(e) => e.target.style.color = '#22c55e'}
              >
                About FRA
              </Link>
              <Link 
                href="/scheme-analysis" 
                className="transition-colors"
                style={{ color: '#22c55e' }}
                onMouseEnter={(e) => e.target.style.color = '#16a34a'}
                onMouseLeave={(e) => e.target.style.color = '#22c55e'}
              >
                Scheme Analysis
              </Link>
              <Link 
                href="/contact" 
                className="transition-colors"
                style={{ color: '#22c55e' }}
                onMouseEnter={(e) => e.target.style.color = '#16a34a'}
                onMouseLeave={(e) => e.target.style.color = '#22c55e'}
              >
                Contact
              </Link>
              <Link 
                href="/faq" 
                className="transition-colors"
                style={{ color: '#22c55e' }}
                onMouseEnter={(e) => e.target.style.color = '#16a34a'}
                onMouseLeave={(e) => e.target.style.color = '#22c55e'}
              >
                FAQ
              </Link>
              <Link href="/access-portal">
                <Button 
                  className="w-fit"
                  style={{
                    backgroundColor: '#22c55e',
                    color: '#FFFFFF'
                  }}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#16a34a'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = '#22c55e'}
                >
                  Access Portal
                </Button>
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}