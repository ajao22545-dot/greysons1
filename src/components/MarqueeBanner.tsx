import React from 'react';
import { Heart } from 'lucide-react';

const MarqueeBanner: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 text-white py-3 overflow-hidden relative hover:pause-marquee">
      <div className="animate-marquee whitespace-nowrap">
        <span className="inline-flex items-center mx-8 text-sm font-medium">
          <Heart className="h-4 w-4 mr-2 text-red-300" />
          Donate Today and Show Your Support
        </span>
        <span className="inline-flex items-center mx-8 text-sm font-medium">
          •
        </span>
        <span className="inline-flex items-center mx-8 text-sm font-medium">
          We are a 501(c)(3) and 509(a)(2) Tax-Exempt Organization
        </span>
        <span className="inline-flex items-center mx-8 text-sm font-medium">
          •
        </span>
        <span className="inline-flex items-center mx-8 text-sm font-medium">
          <Heart className="h-4 w-4 mr-2 text-red-300" />
          Making a Difference for Children and Families
        </span>
        <span className="inline-flex items-center mx-8 text-sm font-medium">
          •
        </span>
        <span className="inline-flex items-center mx-8 text-sm font-medium">
          Visit greysonschoice.org for more information
        </span>
        <span className="inline-flex items-center mx-8 text-sm font-medium">
          •
        </span>
      </div>
    </div>
  );
};

export default MarqueeBanner;