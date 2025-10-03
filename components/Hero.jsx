"use client";
import { ArrowRight, CheckCircle } from "lucide-react"
import Link from "next/link"

// Custom Button component
function Button({ children, size, variant, className, ...props }) {
  const baseStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '0.375rem',
    fontWeight: '500',
    transition: 'all 0.2s',
    cursor: 'pointer',
    textDecoration: 'none',
    border: 'none',
    outline: 'none'
  }
  
  const sizeStyles = {
    lg: {
      padding: '0.75rem 2rem',
      fontSize: '1.125rem'
    },
    md: {
      padding: '0.5rem 1rem',
      fontSize: '1rem'
    }
  }
  
  const variantStyles = {
    default: {
      backgroundColor: '#22c55e',
      color: '#FFFFFF'
    },
    outline: {
      backgroundColor: 'transparent',
      color: '#22c55e',
      border: '2px solid #22c55e'
    }
  }
  
  const currentSize = sizeStyles[size] || sizeStyles.md
  const currentVariant = variantStyles[variant] || variantStyles.default
  
  return (
    <button
      style={{
        ...baseStyles,
        ...currentSize,
        ...currentVariant
      }}
      onMouseEnter={(e) => {
        if (variant === 'outline') {
          e.target.style.backgroundColor = '#22c55e'
          e.target.style.color = '#FFFFFF'
        } else {
          e.target.style.backgroundColor = '#16a34a'
        }
      }}
      onMouseLeave={(e) => {
        if (variant === 'outline') {
          e.target.style.backgroundColor = 'transparent'
          e.target.style.color = '#22c55e'
        } else {
          e.target.style.backgroundColor = '#22c55e'
        }
      }}
      {...props}
    >
      {children}
    </button>
  )
}

export default function Hero() {

  return (
    <section className="relative py-8 lg:py-8 min-h-screen" style={{ backgroundColor: '#FFFFFF' }}>
      {/* Background image with responsive opacity */}
      <div 
        className="absolute inset-0 opacity-5 md:opacity-80"
        style={{
          backgroundImage: `url(/background.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      ></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <h1 
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6"
              style={{ 
                color: '#22c55e',
                lineHeight: '1.1'
              }}
            >
              Empowering Forest Communities through{' '}
              <span style={{ color: '#16a34a' }}>Digital Rights Management</span>
            </h1>

            <p 
              className="text-base mb-8"
              style={{ 
                color: '#374151',
                lineHeight: '1.6'
              }}
            >
              The Forest Rights Act (FRA), 2006 recognizes the rights of forest-dwelling communities. Our AI-powered platform digitizes legacy records, creates an FRA Atlas, and provides a Decision Support System for targeted development interventions.
            </p>

            {/* Key Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8 max-w-xs sm:max-w-sm mx-auto lg:mx-0">
              <div className="flex items-center gap-3 justify-center lg:justify-start">
                <CheckCircle 
                  className="h-5 w-5" 
                  style={{ color: '#22c55e' }}
                />
                <span style={{ color: '#22c55e', fontSize: '1rem' }}>AI-Powered Digitization</span>
              </div>
              <div className="flex items-center gap-3 justify-center lg:justify-start">
                <CheckCircle 
                  className="h-5 w-5" 
                  style={{ color: '#22c55e' }}
                />
                <span style={{ color: '#22c55e', fontSize: '1rem' }}>FRA Atlas Mapping</span>
              </div>
              <div className="flex items-center gap-3 justify-center lg:justify-start">
                <CheckCircle 
                  className="h-5 w-5" 
                  style={{ color: '#22c55e' }}
                />
                <span style={{ color: '#22c55e', fontSize: '1rem' }}>Asset Detection</span>
              </div>
              <div className="flex items-center gap-3 justify-center lg:justify-start">
                <CheckCircle 
                  className="h-5 w-5" 
                  style={{ color: '#22c55e' }}
                />
                <span style={{ color: '#22c55e', fontSize: '1rem' }}>Decision Support System</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href="/contact">
                <Button size="lg">
                  <span className="flex items-center gap-2">
                    Access FRA Atlas
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline">
                  Learn About FRA
                </Button>
              </Link>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div 
              className="relative rounded-2xl overflow-hidden"
              style={{
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
              }}
            >
              <video
                autoPlay
                muted
                loop
                className="w-full h-[400px] lg:h-[500px] object-cover"
              >
                <source src="/images/IMG_9433.mov" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div 
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to top, rgba(0,0,0,0.2), transparent)'
                }}
              ></div>
            </div>

            {/* Floating Card */}
            <div 
              className="absolute -bottom-6 -left-6 rounded-xl p-6"
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E5E5E5',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
              }}
            >
              <div className="flex items-center gap-4">
                <div 
                  className="p-3 rounded-full"
                  style={{
                    backgroundColor: 'rgba(34, 197, 94, 0.1)'
                  }}
                >
                  <CheckCircle 
                    className="h-6 w-6" 
                    style={{ color: '#22c55e' }}
                  />
                </div>
                <div>
                  <p 
                    className="font-semibold"
                    style={{ color: '#22c55e' }}
                  >
                    10,000+ Claims
                  </p>
                  <p 
                    className="text-sm"
                    style={{ color: '#6B7280' }}
                  >
                    Digitized & Mapped
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}