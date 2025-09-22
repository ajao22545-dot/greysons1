import React from 'react';
import { Shield, Users, BookOpen, Scale } from 'lucide-react';

const Mission: React.FC = () => {
  const missionPoints = [
    {
      icon: Shield,
      title: "Child Protection",
      description: "Advocating for the safety and wellbeing of children in high-conflict custody situations involving domestic violence."
    },
    {
      icon: Scale,
      title: "Court Reform",
      description: "Working to reform family court systems to better recognize and respond to domestic violence in custody cases."
    },
    {
      icon: BookOpen,
      title: "Education & Awareness",
      description: "Providing educational resources about domestic violence, trauma, and their impact on children and families."
    },
    {
      icon: Users,
      title: "Community Support",
      description: "Building networks of support for survivors and advocates working within the family court system."
    }
  ];

  return (
    <section id="mission" className="py-20 lg:py-32 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 to-blue-50/30"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20 relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 animate-fade-in-up">Our Mission</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed animate-fade-in-up animation-delay-200">
            Greyson's Choice is dedicated to protecting children and reforming family courts to better address domestic violence. 
            We provide advocacy, education, and support services for families navigating these complex challenges.
          </p>
        </div>

        {/* Mission Points Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          {missionPoints.map((point, index) => (
            <div key={index} className="text-center group animate-fade-in-up" style={{ animationDelay: `${(index + 1) * 200}ms` }}>
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-8 group-hover:from-blue-100 group-hover:to-blue-200 transition-all duration-300 shadow-lg group-hover:shadow-xl group-hover:scale-110 transform">
                <point.icon className="h-12 w-12 text-blue-600 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">{point.title}</h3>
              <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">{point.description}</p>
            </div>
          ))}
        </div>

        {/* Additional Mission Statement */}
        <div className="mt-20 bg-gradient-to-r from-blue-50 via-white to-emerald-50 rounded-3xl p-10 lg:p-16 shadow-xl hover:shadow-2xl transition-all duration-500 relative z-10 group">
          <div className="text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 group-hover:text-blue-600 transition-colors duration-300">
              Making a Difference Together
            </h3>
            <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed group-hover:text-gray-800 transition-colors duration-300">
              Every child deserves to be safe. Every family deserves justice. Through our comprehensive approach of advocacy, 
              education, and support, we work tirelessly to ensure that the voices of children and survivors are heard in 
              family courts across the nation. Together, we can create lasting change.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;