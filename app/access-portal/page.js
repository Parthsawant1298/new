"use client";
import { useState } from "react";
import { Building2, User, BarChart3, Users, MapPin, Crown } from "lucide-react";
import Link from "next/link";

export default function AccessPortal() {
  const [selectedRole, setSelectedRole] = useState(null);

  const roles = [
    {
      id: "forest-officer",
      title: "Forest Officer",
      description: "Field operations and technical verification",
      icon: User,
      color: "#22c55e",
      badge: "FOREST",
      href: "/access-portal/forest-officer"
    },
    {
      id: "district-officer",
      title: "District Officer",
      description: "District-level administration and oversight",
      icon: BarChart3,
      color: "#3b82f6",
      badge: "DISTRICT",
      href: "/access-portal/district-officer"
    },
    {
      id: "ngo-partner",
      title: "NGO Partner",
      description: "Community support and claim assistance",
      icon: Users,
      color: "#a855f7",
      badge: "NGO",
      href: "/access-portal/ngo-partner"
    },
    {
      id: "planning-authorities",
      title: "Planning Authorities Portal",
      description: "Regional planning and development oversight",
      icon: Building2,
      color: "#f59e0b",
      badge: "PLANNING",
      href: "/access-portal/planning-authorities"
    },
    {
      id: "ministry-tribal-affairs",
      title: "Ministry of Tribal Affairs Portal",
      description: "National policy and administration portal",
      icon: Crown,
      color: "#ef4444",
      badge: "MINISTRY",
      href: "/access-portal/ministry-tribal-affairs"
    }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center" style={{backgroundColor: '#f0f9ff'}}>
      <div className="max-w-md w-full mx-4">
        <div 
          className="bg-white rounded-lg shadow-lg p-8"
          style={{
            border: '1px solid rgba(34, 197, 94, 0.2)'
          }}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <div 
              className="w-16 h-16 mx-auto mb-4 rounded-lg flex items-center justify-center"
              style={{backgroundColor: '#22c55e'}}
            >
              <MapPin className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">FRA Atlas</h1>
            <p className="text-gray-600">Select your role to access the system</p>
          </div>

          {/* Role Selection */}
          <div className="space-y-3 mb-6">
            {roles.map((role) => (
              <div
                key={role.id}
                className={`border rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                  selectedRole === role.id 
                    ? 'border-green-500 bg-green-50' 
                    : 'border-gray-200 hover:border-green-300 hover:bg-gray-50'
                }`}
                onClick={() => setSelectedRole(role.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <role.icon 
                      className="w-5 h-5" 
                      style={{color: role.color}}
                    />
                    <div>
                      <h3 className="font-medium text-gray-900">{role.title}</h3>
                      <p className="text-sm text-gray-500">{role.description}</p>
                    </div>
                  </div>
                  <span 
                    className="px-2 py-1 text-xs font-medium rounded"
                    style={{
                      backgroundColor: `${role.color}20`,
                      color: role.color
                    }}
                  >
                    {role.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Access Button */}
          <Link 
            href={selectedRole ? roles.find(r => r.id === selectedRole)?.href : '#'}
            className={`w-full py-3 px-4 rounded-md font-medium text-center block transition-all duration-200 ${
              selectedRole 
                ? 'bg-green-600 text-white hover:bg-green-700' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
            onClick={(e) => {
              if (!selectedRole) {
                e.preventDefault();
              }
            }}
          >
            Access System
          </Link>

          {/* Demo Notice */}
          <p className="text-center text-sm text-gray-500 mt-4">
            Demo mode - no actual authentication required
          </p>
        </div>
      </div>
    </div>
  );
}