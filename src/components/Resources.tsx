import React from 'react';
import { Phone, Users, FileText, Gavel, ArrowRight } from 'lucide-react';

const Resources: React.FC = () => {
  const resources = [
    {
      icon: Phone,
      title: "Counseling Referrals",
      description: "Connect with trauma-informed therapists and counselors who understand the complexities of domestic violence and family court proceedings.",
      color: "blue"
    },
    {
      icon: Users,
      title: "Support Groups",
      description: "Join peer support groups for survivors and advocates navigating the family court system with shared experiences and understanding.",
      color: "emerald"
    },
    {
      icon: FileText,
      title: "Legal Advocacy",
      description: "Access resources and advocacy support to help navigate legal proceedings and ensure your voice is heard in court.",
      color: "indigo"
    },
    {
      icon: Gavel,
      title: "Legislative Reform",
      description: "Participate in legislative advocacy efforts to reform family court practices and improve protections for children and families.",
      color: "teal"
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: "bg-blue-50 text-blue-600 group-hover:bg-blue-100",
      emerald: "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100",
      indigo: "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-100",
      teal: "bg-teal-50 text-teal-600 group-hover:bg-teal-100"
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.blue;
  };

  return (
    <section id="resources" className="py-20 lg:py-32 bg-gradient-to-br from-gray-50 to-blue-50/30 relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-400/5 via-emerald-400/5 to-indigo-400/5 animate-gradient"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20 relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 animate-fade-in-up">Support & Resources</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed animate-fade-in-up animation-delay-200">
            We provide comprehensive support services to help families navigate domestic violence and custody challenges. 
            Our resources are designed to empower and protect children and survivors.
          </p>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 relative z-10">
          {resources.map((resource, index) => (
            <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 group hover:-translate-y-2 border border-white/50 animate-fade-in-up" style={{ animationDelay: `${index * 200}ms` }}>
              <div className="flex items-start space-x-4">
                <div className={`rounded-full w-18 h-18 flex items-center justify-center ${getColorClasses(resource.color)} transition-all duration-300 shadow-md group-hover:shadow-lg group-hover:scale-110`}>
                  <resource.icon className="h-9 w-9 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">{resource.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6 group-hover:text-gray-700 transition-colors duration-300">{resource.description}</p>
                  <a href="#contact" className="inline-flex items-center text-blue-600 font-medium hover:text-blue-700 transition-all duration-300 group/link">
                    Learn More
                    <ArrowRight className="ml-1 h-4 w-4 group-hover/link:translate-x-1 transition-transform duration-300" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-white/90 backdrop-blur-sm rounded-3xl p-10 lg:p-16 shadow-xl hover:shadow-2xl transition-all duration-500 relative z-10 group border border-white/50">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 group-hover:text-blue-600 transition-colors duration-300">
            Need Support Right Now?
          </h3>
          <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto group-hover:text-gray-700 transition-colors duration-300">
            If you're currently facing domestic violence or need immediate support navigating family court proceedings, 
            we're here to help connect you with the right resources.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="https://www.paypal.com/us/fundraiser/charity/4855766"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-10 py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-105"
            >
              Support Our Mission
            </a>
            <a
              href="tel:1-800-799-7233"
              className="bg-gradient-to-r from-red-600 to-red-700 text-white px-10 py-4 rounded-xl font-semibold hover:from-red-700 hover:to-red-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-105"
            >
              Crisis Hotline: 1-800-799-SAFE
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resources;