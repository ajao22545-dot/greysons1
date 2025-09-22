import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="bg-gradient-to-br from-blue-50 via-white to-emerald-50 py-20 lg:py-32 relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 via-purple-400/10 to-emerald-400/10 animate-gradient"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center relative z-10">
          {/* Hero Icon */}
          <div className="flex justify-center mb-8 animate-fade-in-up">
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-full p-6 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-110 group">
              <img 
                src="/greyson logo.jpeg" 
                alt="Greyson's Choice Logo" 
                className="h-20 w-20 rounded-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-8 leading-tight animate-fade-in-up animation-delay-200">
            Protecting Children.
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">Reforming Family Courts.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in-up animation-delay-400">
            Supporting families navigating domestic violence and custody challenges through advocacy, education, and compassionate support.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in-up animation-delay-600">
            <a
              href="https://www.paypal.com/us/fundraiser/charity/4855766"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-10 py-4 rounded-xl text-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-2 hover:scale-105 w-full sm:w-auto group"
            >
              <span className="group-hover:scale-105 transition-transform duration-300 inline-block">Donate Today</span>
            </a>
            <a
              href="#resources"
              className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white px-10 py-4 rounded-xl text-lg font-semibold hover:from-emerald-700 hover:to-emerald-800 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-2 hover:scale-105 flex items-center justify-center w-full sm:w-auto group"
            >
              <span className="group-hover:scale-105 transition-transform duration-300">Get Involved</span>
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </a>
          </div>

          {/* Trust Indicator */}
          <p className="text-sm text-gray-500 mt-10 animate-fade-in-up animation-delay-800">
            501(c)(3) and 509(a)(2) Tax-Exempt Nonprofit Organization
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;