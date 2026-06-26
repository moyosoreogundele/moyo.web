'use client'

import { ArrowRight } from 'lucide-react'

interface WelcomeScreenProps {
  onGetStarted: () => void
}

export default function WelcomeScreen({ onGetStarted }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 py-12">
      {/* Curved Wave Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg
          className="w-full h-96"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            fill="#FF6B5B"
            fillOpacity="1"
            d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,144C960,149,1056,139,1152,128C1248,117,1344,107,1392,101.3L1440,96L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-md">
        {/* Logo/Icon */}
        <div className="mb-8">
          <div className="w-20 h-20 bg-primary rounded-3xl mx-auto flex items-center justify-center text-white text-3xl font-bold">
            M
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-4xl font-bold text-dark mb-3">Welcome</h1>

        {/* Subtitle */}
        <p className="text-gray-600 text-base leading-relaxed mb-8">
          Unlock amazing products and send money across the globe instantly with zero commission.
        </p>

        {/* CTA Button */}
        <button
          onClick={onGetStarted}
          className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-6 rounded-full transition-all duration-300 flex items-center justify-center gap-2 group"
        >
          Get Started
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>

        {/* Sign In Link */}
        <p className="text-gray-600 text-sm mt-6">
          Already have an account?{' '}
          <button className="text-primary font-semibold hover:underline">
            Sign In
          </button>
        </p>
      </div>
    </div>
  )
}
