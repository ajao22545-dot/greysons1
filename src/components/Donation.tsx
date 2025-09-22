import React from 'react';
import { Shield, ExternalLink } from 'lucide-react';

const Donation: React.FC = () => {
  return (
    <section id="donate" className="py-20 lg:py-32 bg-gradient-to-br from-blue-600 via-purple-600 to-emerald-600 text-white relative overflow-hidden animate-gradient">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-transparent to-white/5"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 relative z-10">
          <div className="flex justify-center mb-8 animate-fade-in-up">
            <div className="bg-white bg-opacity-20 rounded-full p-6 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-110 group backdrop-blur-sm">
              <img 
                src="/greyson logo.jpeg" 
                alt="Greyson's Choice Logo" 
                className="h-20 w-20 rounded-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-8 animate-fade-in-up animation-delay-200">Make a Difference Today</h2>
          <p className="text-xl opacity-90 max-w-3xl mx-auto leading-relaxed animate-fade-in-up animation-delay-400">
            Your donation helps us protect children, support families, and reform family courts. 
            Every contribution makes a real difference in the lives of those we serve.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16 relative z-10">
          {/* Tax-Exempt Status */}
          <div className="bg-white bg-opacity-10 rounded-2xl p-10 backdrop-blur-md shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-white/20 animate-fade-in-up animation-delay-600">
            <div className="flex items-center mb-4">
              <Shield className="h-10 w-10 text-white mr-4" />
              <h3 className="text-2xl font-bold">501(c)(3) & 509(a)(2) Tax-Exempt</h3>
            </div>
            <p className="text-lg opacity-90 mb-8">
              Greyson's Choice is a registered 501(c)(3) and 509(a)(2) nonprofit organization. Your donations are tax-deductible 
              to the full extent allowed by law, and you will receive a receipt for your records.
            </p>
            <ul className="space-y-3 text-opacity-90 text-white">
              <li>• Tax-deductible donations</li>
              <li>• Transparent financial reporting</li>
              <li>• Direct impact on children and families</li>
              <li>• Supporting legislative reform efforts</li>
            </ul>
          </div>

          {/* Impact Stats */}
          <div className="bg-white bg-opacity-10 rounded-2xl p-10 backdrop-blur-md shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-white/20 animate-fade-in-up animation-delay-800">
            <h3 className="text-2xl font-bold mb-8">Your Impact</h3>
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-white border-opacity-20 pb-3 hover:border-opacity-40 transition-all duration-300">
                <span className="text-lg">Families Supported</span>
                <span className="text-3xl font-bold">500+</span>
              </div>
              <div className="flex justify-between items-center border-b border-white border-opacity-20 pb-3 hover:border-opacity-40 transition-all duration-300">
                <span className="text-lg">Educational Resources</span>
                <span className="text-3xl font-bold">50+</span>
              </div>
              <div className="flex justify-between items-center border-b border-white border-opacity-20 pb-3 hover:border-opacity-40 transition-all duration-300">
                <span className="text-lg">Legislative Initiatives</span>
                <span className="text-3xl font-bold">12</span>
              </div>
              <div className="flex justify-between items-center hover:text-white transition-colors duration-300">
                <span className="text-lg">Support Groups</span>
                <span className="text-3xl font-bold">25+</span>
              </div>
            </div>
          </div>
        </div>

        {/* Donation Options */}
        <div className="text-center relative z-10">
          <h3 className="text-2xl font-bold mb-10 animate-fade-in-up animation-delay-1000">Choose Your Way to Give</h3>
          <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in-up animation-delay-1200">
            <a
              href="https://www.paypal.com/us/fundraiser/charity/4855766"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-blue-600 px-10 py-4 rounded-xl text-lg font-semibold hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-2 hover:scale-105 flex items-center justify-center group"
            >
              <span className="group-hover:scale-105 transition-transform duration-300">PayPal Fundraiser</span>
              <ExternalLink className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </a>
            <a
              href="https://www.paypal.com/us/fundraiser/charity/4855766"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-10 py-4 rounded-xl text-lg font-semibold hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-2 hover:scale-105 flex items-center justify-center group"
            >
              <span className="group-hover:scale-105 transition-transform duration-300">Donate Now</span>
              <ExternalLink className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </a>
          </div>
          
          <p className="text-sm opacity-75 mt-10 max-w-2xl mx-auto animate-fade-in-up animation-delay-1400">
            For questions about donations, corporate partnerships, or planned giving opportunities, 
            please contact our development team directly.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Donation;