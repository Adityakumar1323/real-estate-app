import React from 'react';
import { Link } from 'react-router-dom';
import footerLogo from '../assets/image.png'; // Adjust the path as necessary

const Footer = () => {
  return (
    <footer className="bg-[#1E3A8ACC] py-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <Link to="/" className="flex items-center space-x-2 mb-4 md:mb-0">
            <div className="w-8 h-8 bg-white-600 rounded-lg flex items-center justify-center">
              <div className="flex items-center space-x-2">
    {/* Use the imported image in an <img> tag */}
    <img 
        src={footerLogo} 
        alt="PropBot Logo" 
        className="h-8 w-8" // Control the size of your logo here
    />
  </div>
            </div>
            <span className="text-xl font-bold text-white">PropBot</span>
          </Link>
          <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-8 text-gray-400">
            <Link to="/properties/buy" className="text-white">For Sale</Link>
            <Link to="/properties/rent" className="text-white">Rentals</Link>
            <a href="#" className="text-white">New Projects</a>
            <a href="#" className="text-white">Property News</a>
          </div>
          <p className="text-slate-300 text-sm mt-4 md:mt-0">
    @2024 PropBot. All rights reserved.
</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
