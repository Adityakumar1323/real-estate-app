import React from 'react';
import { Link } from 'react-router-dom';
import logoImage from '../assets/image.png'; 

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md">
      {/* This single flex container will align everything in a row */}
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        
        {/* Logo and Name */}
        <Link to="/" className="flex items-center space-x-2">
          {/* NOTE: Replaced local image with a placeholder. */}
          {/* To use your own logo, ensure it's in `src/assets` and fix the import path above. */}
          <img 
            src={logoImage} 
            alt="PropBot Logo" 
            className="h-8 w-8 rounded-md" // You can adjust the size here
          />
          <span className="text-2xl font-bold text-[#1E1E1E]">PropBot</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex space-x-6 font-[Poppins]">
          <Link to="/" className="text-gray-600 hover:text-blue-600 font-medium ">Home</Link>
          <Link to="/properties/buy" className="text-gray-600 hover:text-blue-600 font-medium">Buy</Link>
          <Link to="/properties/rent" className="text-gray-600 hover:text-blue-600 font-medium">Rent</Link>
          <Link to="/properties/sell" className="text-gray-600 hover:text-blue-600 font-medium">Sell</Link>
          <Link to="/about" className="text-gray-600 hover:text-blue-600 font-medium">About Us</Link>
          <Link to="/contact" className="text-gray-600 hover:text-blue-600 font-medium">Contact Us</Link>
        </div>

        {/* Login/Register Button */}
        <div className="flex items-center space-x-4">
          {/* NOTE: Corrected button styling for better visibility */}
          <Link 
            to="/login" 
            className="px-6 py-2 bg-[#1E3A8A] text-white rounded-full font-medium transition duration-300"
          >
            Login/Register
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

