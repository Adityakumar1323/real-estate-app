import React from 'react';
import Navbar from '../components/Navbar'; // ✅ Import Navbar
import { Link } from 'react-router-dom';

// --- ICONS ---
const LocationIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-indigo-600" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M5.05 14.95a7 7 0 119.9 0L10 20l-4.95-5.05zM10 12a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
  </svg>
);

const PurposeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
  </svg>
);

const PropertyTypeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2 2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

const LocationSearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const FilledBookmarkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" viewBox="0 0 20 20" fill="currentColor">
    <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v12l-5-3-5 3V4z" />
  </svg>
);

// --- PROPERTY CARD ---
const PropertyCard = ({ imageSrc, title, description, price }) => {
  return (
    <div>
      <img
        src={imageSrc}
        alt={title}
        className="w-full h-64 object-cover rounded-2xl"
        onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/600x400/E5E7EB/1F2937?text=Property+Image"; }}
      />
      <div className="relative bg-white rounded-2xl p-5 -mt-12 mx-4 shadow-lg border border-gray-100">
        <div className="absolute top-4 right-4 bg-blue-800 p-1.5 rounded-full cursor-pointer">
          <FilledBookmarkIcon />
        </div>
        <div className="flex items-center text-gray-800 mb-2">
          <LocationIcon />
          <span className="font-semibold text-lg text-gray-900">{title}</span>
        </div>
        <p className="text-gray-600 text-sm mb-6">{description}</p>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-gray-800">{price}</span>
          <button className="bg-blue-800 hover:bg-blue-900 text-white text-sm py-2 px-6 rounded-full transition-colors duration-200">
            Know More
          </button>
        </div>
      </div>
    </div>
  );
};

// --- DUMMY DATA ---
const featuredProperties = [
  {
    imageSrc: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1974&q=80",
    title: "Green Villa, Uttar Pradesh",
    description: "Spacious 3BHK apartment in a prime location with modern amenities.",
    price: "$450,000",
  },
  {
    imageSrc: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=2070&q=80",
    title: "Modern House, Delhi",
    description: "A spacious and family-friendly home in a well-connected neighborhood.",
    price: "$550,000",
  },
];

// --- MAIN PAGE ---
const PropertyListingPage = () => {
  const heroImage =
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2070&q=80";

  return (
    <div className="bg-gray-50 min-h-screen text-gray-900 font-sans">
      {/* ✅ Navbar imported from components */}
      <Navbar />

      <main className="pt-20">
        {/* HERO SECTION */}
        <div className="max-w-screen-xl mx-auto px-6 pt-8">
          <div
            className="relative h-[630px] bg-cover flex items-end justify-start rounded-2xl overflow-hidden"
            style={{ backgroundImage: `url(${heroImage})`, backgroundPosition: 'center 3%' }}
          >
            <div className="absolute inset-0 bg-black bg-opacity-30"></div>
            <div className="relative z-10 text-white w-full px-12 pb-12">
              <h1 className="text-5xl md:text-6xl font-bold mb-3">Featured Properties For Sale</h1>
              <p className="text-lg mb-8 max-w-lg">Discover, Buy, or Rent Verified Properties with Ease</p>
            </div>

            {/* SEARCH BOX */}
            <div className="absolute z-20 -bottom-4 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl">
              <div
    className="bg-white rounded-full p-3 flex items-center justify-between gap-3"
    style={{ boxShadow: "8px 12px 48.9px 3px #00000026" }}
  >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center bg-white border border-gray-300 rounded-full px-4 py-2 text-gray-700">
                    <PurposeIcon /> 
                    <select className="flex-1 bg-transparent text-gray-800 font-semibold focus:outline-none appearance-none cursor-pointer">
                      <option>For Buying</option>
                      <option>For Rent</option>
                    </select>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center bg-white border border-gray-300 rounded-full px-4 py-2 text-gray-700">
                    <PropertyTypeIcon />
                    <select className="flex-1 bg-transparent text-gray-800 font-semibold focus:outline-none appearance-none cursor-pointer">
                      <option>House</option>
                      <option>Apartment</option>
                      <option>Villa</option>
                    </select>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center bg-white border border-gray-300 rounded-full px-4 py-2 text-gray-700">
                    <LocationSearchIcon />
                    <select className="flex-1 bg-transparent text-gray-800 font-semibold focus:outline-none appearance-none cursor-pointer">
                      <option>Indonesia</option>
                      <option>India</option>
                      <option>USA</option>
                    </select>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                
                <button className="bg-blue-800 hover:bg-blue-900 text-white font-bold py-3 px-8 rounded-full transition-colors flex-shrink-0">
                  Find Property
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* FEATURED PROPERTIES */}
        <div className="max-w-screen-xl mx-auto px-6 py-12 mt-24">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-4xl font-bold text-blue-900">Featured Property</h2>
            <button className="text-blue-900 font-semibold text-sm flex items-center gap-2 border border-blue-900 rounded-full px-4 py-2 hover:bg-blue-50 transition-colors">
              See 268 New Projects
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProperties.map((property, index) => (
              <PropertyCard key={index} {...property} />
            ))}
          </div>
        </div>

        {/* SUBSCRIBE + FOOTER */}
        <div className="bg-[#1E3A8ACC] pt-20 pb-8">
          <div className="max-w-2xl mx-auto text-center px-6">
            <h2 className="text-4xl font-bold text-white mb-4">
              Get in Touch with Us
            </h2>
            <p className="text-slate-300 mb-8">
              Subscribe now for exclusive property insights and deals!
            </p>
            <div className="flex items-center bg-slate-200 rounded-full p-2 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 w-full bg-transparent px-4 py-2 text-gray-700 placeholder:text-gray-500 focus:outline-none placeholder:underline"
              />
              <button className="bg-blue-800 hover:bg-blue-900 text-white font-bold px-8 py-2.5 rounded-full transition-colors flex-shrink-0">
                Submit
              </button>
            </div>
          </div>
          <footer className="max-w-screen-xl mx-auto px-6 mt-20">
            <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-6">
              <div className="flex items-center space-x-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2 2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span className="text-xl font-bold text-white">PropBot</span>
              </div>
              <div className="flex flex-wrap justify-center items-center space-x-6 text-slate-300 text-sm font-medium">
                <Link to="/" className="hover:text-white">For Sale</Link>
                <Link to="/" className="hover:text-white">Rentals</Link>
                <Link to="/" className="hover:text-white">New Projects</Link>
                <Link to="/" className="hover:text-white">Property News</Link>
              </div>
              <p className="text-slate-400 text-sm">
                @2025 PropBot. All rights reserved
              </p>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default PropertyListingPage;
