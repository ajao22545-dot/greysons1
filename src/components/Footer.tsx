import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Organization Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-4">
              <img 
                src="/greyson logo.jpeg" 
                alt="Greyson's Choice Logo" 
                className="h-10 w-10 mr-3 rounded-full object-cover"
              />
              <span className="text-xl font-bold">Greyson's Choice</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Protecting children and reforming family courts to better address domestic violence. 
              We provide advocacy, education, and support services for families navigating complex custody challenges.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="https://www.facebook.com/greysonschoice" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-colors duration-200 p-2 hover:bg-gray-800 rounded-full"
                aria-label="Follow us on Facebook"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a 
                href="https://x.com/ChoiceGreyson" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-all duration-300 p-2 hover:bg-gray-800 rounded-full hover:scale-110 transform"
                aria-label="Follow us on Twitter"
              >
                <Twitter className="h-6 w-6" />
              </a>
              <a 
                href="https://www.instagram.com/greysonschoice" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-colors duration-200 p-2 hover:bg-gray-800 rounded-full"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="h-6 w-6" />
              </a>
              <a 
                href="https://www.youtube.com/channel/UCjQd87p3UbsHmUWxVkxJlUw" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-all duration-300 p-2 hover:bg-gray-800 rounded-full hover:scale-110 transform"
                aria-label="Subscribe to our YouTube channel"
              >
                <Youtube className="h-6 w-6" />
              </a>
              <a 
                href="https://www.linkedin.com/company/greysons-choice/" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-all duration-300 p-2 hover:bg-gray-800 rounded-full hover:scale-110 transform"
                aria-label="Connect with us on LinkedIn"
              >
                <Linkedin className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-blue-400 mr-3" />
                <a href="mailto:info@greysonschoice.org" className="text-gray-300 hover:text-white transition-colors duration-200">
                  info@greysonschoice.org
                </a>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-blue-400 mr-3" />
                <a href="tel:+1-555-0123" className="text-gray-300 hover:text-white transition-colors duration-200">
                  (555) 123-4567
                </a>
              </div>
              <div className="flex items-start">
                <MapPin className="h-5 w-5 text-blue-400 mr-3 mt-0.5" />
                <span className="text-gray-300">
                  123 Justice Lane<br />
                  Hope City, HC 12345
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <div className="space-y-3">
              <a href="#mission" className="block text-gray-300 hover:text-white transition-colors duration-200">About Our Mission</a>
              <a href="#resources" className="block text-gray-300 hover:text-white transition-colors duration-200">Support Resources</a>
              <a href="#podcast" className="block text-gray-300 hover:text-white transition-colors duration-200">Podcast</a>
              <a href="#donate" className="block text-gray-300 hover:text-white transition-colors duration-200">Donate</a>
              <a href="#" className="block text-gray-300 hover:text-white transition-colors duration-200">Privacy Policy</a>
              <a href="#" className="block text-gray-300 hover:text-white transition-colors duration-200">Terms of Service</a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Greyson's Choice. All rights reserved. | 501(c)(3) and 509(a)(2) Tax-Exempt Organization
            </div>
            <div className="text-gray-400 text-sm">
              <button className="hover:text-white transition-colors duration-200 mr-4">
                Cookie Settings
              </button>
              <span className="text-xs">
                This site uses cookies to ensure the best user experience and maintain privacy compliance.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Banner */}
    </footer>
  );
};

export default Footer;