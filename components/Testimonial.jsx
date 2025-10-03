"use client";
import { Star, Quote } from "lucide-react"

// Custom Card component
function Card({ children, className, style, ...props }) {
  return (
    <div
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '0.5rem',
        border: '1px solid #E5E5E5',
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
        transition: 'all 0.3s ease-in-out',
        position: 'relative',
        ...style
      }}
      className={className}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
        e.currentTarget.style.transform = 'translateY(-2px)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
      {...props}
    >
      {children}
    </div>
  )
}

function CardContent({ children, className, style, ...props }) {
  return (
    <div
      style={{
        padding: '1.5rem',
        ...style
      }}
      className={className}
      {...props}
    >
      {children}
    </div>
  )
}

// Individual testimonial card component
function TestimonialCard({ testimonial, index }) {
  return (
    <Card>
      <CardContent 
        style={{
          paddingTop: '2rem',
          paddingBottom: '1.5rem'
        }}
      >
        {/* Quote Icon */}
        <div 
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            opacity: '0.1',
            transition: 'opacity 0.3s ease-in-out'
          }}
          className="quote-icon"
        >
          <Quote 
            style={{
              height: '2rem',
              width: '2rem',
              color: '#22c55e'
            }}
          />
        </div>

        {/* Rating */}
        <div 
          style={{
            display: 'flex',
            gap: '0.25rem',
            marginBottom: '1rem'
          }}
        >
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star 
              key={i} 
              style={{
                height: '1rem',
                width: '1rem',
                fill: '#22c55e',
                color: '#22c55e'
              }}
            />
          ))}
        </div>

        {/* Content */}
        <p 
          style={{
            color: '#374151',
            marginBottom: '1.5rem',
            fontStyle: 'italic',
            lineHeight: '1.6',
            fontSize: '1rem'
          }}
        >
          "{testimonial.content}"
        </p>

        {/* Author */}
        <div 
          style={{
            borderTop: '1px solid #E5E5E5',
            paddingTop: '1rem'
          }}
        >
          <h4 
            style={{
              fontWeight: '600',
              color: '#000000',
              marginBottom: '0.25rem',
              fontSize: '1.125rem'
            }}
          >
            {testimonial.name}
          </h4>
          <p 
            style={{
              fontSize: '1rem',
              color: '#6B7280',
              marginBottom: '0.25rem'
            }}
          >
            {testimonial.role}
          </p>
          <p 
            style={{
              fontSize: '1rem',
              color: '#22c55e',
              fontWeight: '500'
            }}
          >
            {testimonial.company}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

const testimonials = [
  {
    name: "Dr. Rajesh Kumar",
    role: "Secretary",
    company: "Ministry of Tribal Affairs",
    content: "Tribal Connect has revolutionized how we digitize and verify FRA claims. The AI-powered OCR and mapping capabilities have significantly reduced processing time and improved accuracy.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "District Collector",
    company: "Amravati District",
    content: "The FRA Atlas has been instrumental in visualizing tribal land rights. Our team can now easily identify overlapping claims and ensure fair implementation of the Forest Rights Act.",
    rating: 5,
  },
  {
    name: "Vijay Singh",
    role: "Tribal Community Leader",
    company: "Bhil Tribe Council",
    content: "For the first time, our community has clear visibility into our land rights. The platform's scheme matching feature has helped us access multiple government benefits we were eligible for.",
    rating: 5,
  },
  {
    name: "Dr. Meera Patel",
    role: "Forest Officer",
    company: "Forest Department",
    content: "The asset mapping feature using satellite imagery has transformed our monitoring capabilities. We can now track forest changes and protect tribal rights more effectively.",
    rating: 5,
  },
  {
    name: "Anil Gupta",
    role: "NGO Director",
    company: "Tribal Welfare Society",
    content: "Tribal Connect bridges the gap between tribal communities and government schemes. The decision support system ensures no eligible beneficiary is left behind.",
    rating: 5,
  },
  {
    name: "Sunita Devi",
    role: "Gram Sabha President",
    company: "Meghghat Village",
    content: "The platform has empowered our village to manage our forest resources better. Real-time monitoring and scheme benefits have improved our community's livelihood.",
    rating: 5,
  },
  {
    name: "Dr. Karan Singh",
    role: "Research Scholar",
    company: "Tribal Research Institute",
    content: "The data analytics from Tribal Connect provide valuable insights for policy formulation. It's a game-changer for evidence-based tribal development programs.",
    rating: 5,
  },
  {
    name: "Rekha Bai",
    role: "FRA Patta Holder",
    company: "Dharani Gram Panchayat",
    content: "Thanks to this platform, I now have access to PM-KISAN and other schemes I was eligible for. The digitization has made everything transparent and accessible.",
    rating: 5,
  },
  {
    name: "Mohan Lal",
    role: "State Tribal Officer",
    company: "Maharashtra Tribal Department",
    content: "The multi-language OCR support has been crucial for processing documents in regional languages. This ensures no tribal community is left out due to language barriers.",
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section 
      style={{
        padding: '5rem 0',
        backgroundColor: '#FFFFFF'
      }}
    >
      <div 
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1rem'
        }}
      >
        <div 
          style={{
            textAlign: 'center',
            marginBottom: '4rem'
          }}
        >
          <h2 
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 'bold',
              color: '#000000',
              marginBottom: '1rem',
              lineHeight: '1.2',
              trackingTight: 'tight'
            }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight"
          >
            What Our <span style={{ color: '#22c55e' }}>Stakeholders</span> Say
          </h2>
          <p 
            style={{
              color: '#374151',
              maxWidth: '32rem',
              margin: '0 auto',
              lineHeight: '1.6'
            }}
            className="text-base sm:text-lg md:text-xl"
          >
            Don't just take our word for it. Here's what government officials, tribal leaders, and community members have to say about Tribal Connect's impact.
          </p>
        </div>

        {/* Row 1: Testimonials 1-3 */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
            marginBottom: '2rem'
          }}
        >
          <TestimonialCard testimonial={testimonials[0]} index={0} />
          <TestimonialCard testimonial={testimonials[1]} index={1} />
          <TestimonialCard testimonial={testimonials[2]} index={2} />
        </div>

        {/* Row 2: Testimonials 4-6 */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
            marginBottom: '2rem'
          }}
        >
          <TestimonialCard testimonial={testimonials[3]} index={3} />
          <TestimonialCard testimonial={testimonials[4]} index={4} />
          <TestimonialCard testimonial={testimonials[5]} index={5} />
        </div>

        {/* Row 3: Testimonials 7-9 */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
            marginBottom: '4rem'
          }}
        >
          <TestimonialCard testimonial={testimonials[6]} index={6} />
          <TestimonialCard testimonial={testimonials[7]} index={7} />
          <TestimonialCard testimonial={testimonials[8]} index={8} />
        </div>

        {/* Trust Indicators with Animated Logos */}
        <div 
          style={{
            textAlign: 'center'
          }}
        >
          <p 
            style={{
              color: '#4B5563',
              marginBottom: '6rem',
              fontSize: '2rem'
            }}
          >
            Trusted by government ministries, tribal communities, and development organizations across India
          </p>
          
          <div 
            style={{
              overflow: 'hidden',
              paddingBottom: '2px'
            }}
          >
            {/* First Row - Moving Right */}
            <div 
              className="animate-scroll-right"
              style={{
                display: 'flex',
                whiteSpace: 'nowrap',
                marginBottom: '2rem'
              }}
            >
              {[
                '/images/client_1.jpg',
                '/images/client_2.jpg', 
                '/images/client_3.jpg',
                '/images/client_4.jpg',
                '/images/client_5.jpg',
                '/images/client_6.jpg',
                '/images/client_7.jpg',
                '/images/client_8.jpg',
                '/images/client_9.jpg', 
                '/images/client_10.jpg',
                '/images/client_11.jpg',
                '/images/client_12.jpg'
              ].map((logo, index) => (
                <div 
                  key={index}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minWidth: '250px',
                    padding: '0 2rem',
                    transition: 'all 0.3s ease-in-out',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.1)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)'
                  }}
                >
                  <img 
                    src={logo} 
                    alt={`Client logo ${index + 1}`}
                    style={{
                      maxWidth: '150px',
                      maxHeight: '80px',
                      objectFit: 'contain'
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Second Row - Moving Left */}
            <div 
              className="animate-scroll-left"
              style={{
                display: 'flex',
                whiteSpace: 'nowrap'
              }}
            >
              {[
                '/images/client_13.jpg',
                '/images/client_14.jpg',
                '/images/client_15.jpg',
                '/images/client_16.jpg',
                '/images/client_17.jpg',
                '/images/client_18.jpg',
                '/images/client_19.jpg',
                '/images/client_20.jpg',
                '/images/client_21.jpg',
                '/images/client_22.jpg',
                '/images/client_23.jpg',
                '/images/client_24.jpg'
              ].map((logo, index) => (
                <div 
                  key={index}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minWidth: '250px',
                    padding: '0 2rem',
                    transition: 'all 0.3s ease-in-out',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.1)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)'
                  }}
                >
                  <img 
                    src={logo} 
                    alt={`Client logo ${index + 13}`}
                    style={{
                      maxWidth: '150px',
                      maxHeight: '80px',
                      objectFit: 'contain'
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .quote-icon:hover {
          opacity: 0.2 !important;
        }
        
        @media (max-width: 640px) {
          .quote-icon {
            display: none;
          }
        }

        @keyframes scrollRight {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(0%);
          }
        }

        @keyframes scrollLeft {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-100%);
          }
        }

        .animate-scroll-right {
          animation: scrollRight 40s linear infinite;
          opacity: 0.8;
        }

        .animate-scroll-left {
          animation: scrollLeft 40s linear infinite;
          opacity: 0.8;
        }

        .animate-scroll-right:hover,
        .animate-scroll-left:hover {
          animation-play-state: paused;
          opacity: 1;
        }
      `}</style>
    </section>
  )
}