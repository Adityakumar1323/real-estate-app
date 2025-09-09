import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import PropertyCard from '../components/PropertyCard';
import Footer from '../components/Footer';
import { getProperties } from '../services/api';
import heroImage from '../assets/674656db606c66c2b76e3088923b5a261a525885.jpg'
import featuredMainImage from '../assets/b249c74ef9d0f022147e9797e45a5e1ab5042da7.jpg'
import featuredSideTopRight from '../assets/43ceb3dd7637cb25dbac8004f9ec66c478633f67.jpg'
import featuredSideMiddleRight from '../assets/b249c74ef9d0f022147e9797e45a5e1ab5042da7.jpg'
import featuredSideBottomRight from '../assets/c297f4eaf7fd6fe0a7f1a987cc154b1c56bf2cea.jpg'
import buySellIcon from '../assets/OIP.jpg';
import rentalIcon from '../assets/OIP (4).jpg';
import aiSearchIcon from '../assets/OIP (5).jpg';
import secureIcon from '../assets/OIP (6).jpg';
// Add these imports to the top of HomePage.jsx
import propertyImage1 from '../assets/9d8c85901e9e68189d2e104db937f4c7dd3f5b41.jpg';
import propertyImage2 from '../assets/77828229b78f70ba85b043a7f0a988058bc50bb2.jpg';


// --- ADD THESE NEW ICONS ---

const BudgetIcon = () => (
    <svg className="w-8 h-8 text-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M3.75 9.75h16.5M3.75 14.25h16.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const TrustedIcon = () => (
    <svg className="w-8 h-8 text-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 20.944L12 23l9-2.056A12.02 12.02 0 0021 7.984a11.955 11.955 0 01-5.382-4.016z" />
    </svg>
);

const PrimeLocationIcon = () => (
    <svg className="w-8 h-8 text-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const HomePage = () => {
  const [apiProperties, setApiProperties] = useState([]);
  const [rentalProperties, setRentalProperties] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingRentals, setIsLoadingRentals] = useState(true);
  const [error, setError] = useState(null);
  const [rentalError, setRentalError] = useState(null);

  // Form state for Start Your Journey section
  const [formData, setFormData] = useState({
    name: '',
    userType: '',
    location: ''
  });

  // Fetch properties for sale from MockAPI
  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(
          "https://68b826bcb715405043274639.mockapi.io/api/properties/PropertyListing"
        );
        if (!response.ok) {
          throw new Error(`Failed to fetch properties: ${response.statusText}`);
        }
        const data = await response.json();
        setApiProperties(data);
        setError(null);
      } catch (err) {
        setError(err.message);
        setApiProperties([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProperties();
  }, []);

  // Fetch rental properties from MockAPI
  useEffect(() => {
    const fetchRentalProperties = async () => {
      try {
        setIsLoadingRentals(true);
        const response = await fetch(
          "https://68b826bcb715405043274639.mockapi.io/api/properties/PropertyListing"
        );
        if (!response.ok) {
          throw new Error(`Failed to fetch rental properties: ${response.statusText}`);
        }
        const data = await response.json();
        // Add rental prices to the properties
        const rentalData = data.map(property => ({
          ...property,
          monthlyRent: Math.floor(Math.random() * 2000) + 1500 // Random rent between $1500-$3500
        }));
        setRentalProperties(rentalData);
        setRentalError(null);
      } catch (err) {
        setRentalError(err.message);
        setRentalProperties([]);
      } finally {
        setIsLoadingRentals(false);
      }
    };

    fetchRentalProperties();
  }, []);

  const handleImageError = (e) => {
    const target = e.target;
    target.src = "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=400";
  };

  const handleViewMoreProperties = () => {
    console.log("View more properties clicked");
  };

  const handleViewAllRentals = () => {
    console.log("View all rentals clicked");
  };

  const handleBuyNow = (propertyId) => {
    console.log("Buy now clicked for property:", propertyId);
  };

  const handleRentNow = (propertyId) => {
    console.log("Rent now clicked for property:", propertyId);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission logic here
  };

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <div className="max-w-screen-xl mx-auto px-2 pt-10">
      <section 
        className="relative h-[600px] bg-cover rounded-2xl" 
        style={{ backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center 8%',
            borderRadius: '20px',
        }}
      >
        
        <div className="absolute inset-0 bg-black opacity-30"></div>
        <div className="container mx-auto px-4 relative h-full">
            <h1 
                className="font-poppins font-bold text-center text-[48px] text-white absolute" 
                style={{
                    width: '885px',
                    height: '72px',
                    top: '50px',
                    left: '274px',
                    lineHeight: '100%',
                }}
            >
                Find Your Dream Home in One Click!
            </h1>
            <p 
                className="text-xl text-white absolute" 
                style={{
                    top: '120px',
                    left: '370px',
                    width: '675px',
                    textAlign: 'center',
                }}
            >
                Discover, Buy, or Rent Verified Properties with Ease.
            </p>
        </div>

        {/* Search Location Bar */}
        <div className="flex justify-center -mt-40 mx-10 max-w-2xl z-10 relative">
          <div className="flex-grow flex items-center px-6 py-4 bg-white rounded-full shadow-lg border border-gray-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500 mr-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <input type="text" placeholder="Search Location..." className="bg-transparent focus:outline-none flex-grow text-gray-800 text-lg" />
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500 ml-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Advanced Search Bar */}
        <div
          className="bg-white rounded-full shadow-lg border border-gray-300 flex items-center justify-between space-x-4 p-4"
          style={{
            fontFamily: 'Poppins',
            position: 'absolute',
            top: '558px',
            left: '120px',
            width: '1106px',
            height: '102px',
            borderRadius: '46px',
            zIndex: 10,
          }}
        >
          <div className="flex items-center px-4 py-2 border border-gray-200 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            <select className="bg-transparent focus:outline-none text-gray-800">
              <option>For Rent</option>
              <option>For Sale</option>
            </select>
          </div>
          <div className="flex items-center px-4 py-2 border border-gray-200 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h4" />
            </svg>
            <select className="bg-transparent focus:outline-none text-gray-800">
              <option>House</option>
              <option>Apartment</option>
              <option>Villa</option>
            </select>
          </div>
          <div className="flex items-center px-4 py-2 border border-gray-200 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <select className="bg-transparent focus:outline-none text-gray-800">
              <option>Indonesia</option>
              <option>USA</option>
              <option>UK</option>
            </select>
          </div>
          <button className="bg-[#1E3A8A] text-white px-6 py-3 rounded-full font-bold hover:bg-blue-700 transition-colors duration-300">
            Find Property
          </button>
        </div>

        {/* List Your Property Button */}
        <button 
          className="bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors duration-300"
          style={{
            position: 'absolute',
            top: '459px',
            left: '1052px',
            width: '194px',
            height: '47px',
            border: '2px solid #1E3A8A',
            borderRadius: '24px',
            padding: '10px 20px',
            backgroundColor: 'white',
            color: '#1E3A8A',
            zIndex: 10,
          }}
        >
          List Your Property
        </button>
      </section>
      </div>

      {/* What We Do Section */}
      <section className="container mx-auto px-4 py-16 text-center mt-20 md:mt-12">
        <h2 className="text-3xl font-bold text-[#1E3A8A] mb-2">What We Do?</h2>
        <p className="text-[#555555] mb-12">Helping you find, buy, and rent the perfect <br />property with ease.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-4">
              <img src={buySellIcon} alt="Buy & Sell Properties Icon" className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-800">Buy & Sell Properties</h3>
            <p className="text-gray-600 mt-2">Find a variety of homes for sale or list your property with ease.</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-4">
              <img src={rentalIcon} alt="Find Rental Homes Icon" className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-800">Find Rental Homes</h3>
            <p className="text-gray-600 mt-2">Browse through thousands of rental options suited to your needs.</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-4">
              <img src={aiSearchIcon} alt="Smart AI Property Search Icon" className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-800">Smart AI Property Search</h3>
            <p className="text-gray-600 mt-2">Get personalized recommendations based on your budget & location.</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-4">
              <img src={secureIcon} alt="Safe & Secure Transactions Icon" className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-800">Safe & Secure Transactions</h3>
            <p className="text-gray-600 mt-2">Verify listings & secure deals to ensure a smooth experience.</p>
          </div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-[#1E3A8A]">Featured Property</h2>
          <button className="flex items-center space-x-2 border border-blue-600 text-blue-600 font-medium rounded-full px-4 py-2 hover:bg-blue-50 transition">
            <span>See 268 New Projects</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr_1fr] gap-2.5">
          <div className="relative rectangle-xl overflow-hidden h-[500px]">
            <img src={featuredMainImage} alt="Featured Main" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <p className="text-sm opacity-90">By Finder &amp; Projects</p>
              <h3 className="text-2xl font-bold">Main Residence</h3>
            </div>
          </div>
          <div className="relative rectangle-xl overflow-hidden h-[500px] w-[320px] mx-auto">
            <img src={featuredSideTopRight} alt="Vertical Property" className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-rows-2 gap-2.5">
            <div className="relative rectangle-xl overflow-hidden h-[240px]">
              <img src={featuredSideMiddleRight} alt="Top Small Property" className="w-full h-full object-cover" />
            </div>
            <div className="relative rectangle-xl overflow-hidden h-[240px]">
              <img src={featuredSideBottomRight} alt="Bottom Small Property" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Best Properties Available For Sale Section - MOVED ABOVE RENTAL SECTION */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-start justify-between mb-8">
            <div>
              <h2 className="text-4xl font-bold text-blue-900 mb-4">
                Best Properties Available For Sale
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl leading-relaxed">
                Browse our top-rated properties for sale, featuring premium listings tailored to 
                your needs. Find your dream home today!
              </p>
            </div>
            <button 
              className="bg-[#1E3A8A] text-white px-6 py-3  rounded-full font-medium transition-colors duration-200 whitespace-nowrap ml-8"
              onClick={handleViewMoreProperties}
            >
              View More Properties
            </button>
          </div>
          
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1E3A8A]"></div>
              <span className="ml-4 text-xl text-gray-600">Loading properties...</span>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-500 text-lg">
                Failed to load properties: {error}
              </p>
            </div>
          ) : apiProperties.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No properties available at the moment.</p>
            </div>
          ) : (
            <div className="flex gap-6 overflow-x-auto pb-4">
              {apiProperties.map((property) => (
                <div 
                  key={property.id} 
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex-shrink-0 w-80"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={property.image}
                      alt={`${property.name} property`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      onError={handleImageError}
                    />
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-gray-500 mb-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="text-sm">
                        {property.city}, {property.state}, {property.country}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-1 mb-3">
                      <svg className="w-4 h-4 fill-yellow-400 text-yellow-400" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                      <span className="text-sm font-medium">4.5/5</span>
                    </div>
                    
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {property.name}
                    </h3>
                    
                    <p className="text-gray-700 text-sm mb-4 leading-relaxed">
                      Beautiful property located at {property.buildingNumber} {property.cardinalDirection} direction. Contact owner: {property.ownerName}
                    </p>
                    
                    <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                      <span className="flex items-center gap-1">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
                        </svg>
                        <span>Building #{property.buildingNumber}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                          <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                        </svg>
                        <span>{property.contactNumber}</span>
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <button 
                        className="bg-[#1E3A8A] text-white px-6 py-2 rounded-full font-medium transition-colors duration-200"
                        onClick={() => handleBuyNow(property.id)}
                      >
                        Buy Now
                      </button>
                      <span className="text-xl font-bold text-gray-900">
                        Contact Owner
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Find The Perfect Rental Home Section */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-start justify-between mb-8">
            <div>
              <h2 className="text-4xl font-bold text-[#1E3A8A] mb-4">
                Find The Perfect Rental Home
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl leading-relaxed">
                Browse our top-rated properties for rent, featuring premium listings tailored to your needs. Find your dream home today!
              </p>
            </div>
            <button 
              className="bg-[#1E3A8A] hover:bg-blue-800 text-white px-6 py-3 rounded-full font-medium transition-colors duration-200 whitespace-nowrap ml-8"
              onClick={handleViewAllRentals}
            >
              View All Rentals
            </button>
          </div>
          
          {isLoadingRentals ? (
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700"></div>
              <span className="ml-4 text-xl text-gray-600">Loading rental properties...</span>
            </div>
          ) : rentalError ? (
            <div className="text-center py-12">
              <p className="text-red-500 text-lg">
                Failed to load rental properties: {rentalError}
              </p>
            </div>
          ) : rentalProperties.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No rental properties available at the moment.</p>
            </div>
          ) : (
            <div className="flex gap-6 overflow-x-auto pb-4">
              {rentalProperties.slice(0, 4).map((property) => (
                <div 
                  key={property.id} 
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex-shrink-0 w-80 border border-gray-200"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={property.image}
                      alt={`${property.name} rental property`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      onError={handleImageError}
                    />
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-gray-500 mb-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="text-sm">
                        {property.city}, {property.state}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-1 mb-3">
                      <svg className="w-4 h-4 fill-yellow-400 text-yellow-400" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                      <span className="text-sm font-medium">4.5/5</span>
                    </div>
                    
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Spacious 3BHK apartment in a prime location with modern amenities.
                    </h3>
                    
                    <div className="flex items-center justify-between mt-4">
                      <button 
                        className="bg-[#1E3A8A] text-white px-6 py-2 rounded-full font-medium transition-colors duration-200"
                        onClick={() => handleRentNow(property.id)}
                      >
                        Buy Now
                      </button>
                      <span className="text-xl font-bold text-gray-900">
                        ${property.monthlyRent}/month
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Start Your Journey Today Section */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-[#1E3A8A] mb-4">
            Start Your Journey Today!
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Create a profile in seconds and find your ideal home.
          </p>
          
          {/* Decorative divider line with icon */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex-grow h-px bg-gray-300 max-w-xs"></div>
            <div className="mx-4 p-2 bg-blue-100 rounded-full">
              <svg className="w-6 h-6 text-[#1E3A8A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h4" />
              </svg>
            </div>
            <div className="flex-grow h-px bg-gray-300 max-w-xs"></div>
          </div>

          <form onSubmit={handleFormSubmit} className="flex items-center gap-4 max-w-4xl mx-auto">
            <input
              type="text"
              name="name"
              placeholder="Enter Your Name"
              value={formData.name}
              onChange={handleFormChange}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            
            <select
              name="userType"
              value={formData.userType}
              onChange={handleFormChange}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700"
            >
              <option value="">Select User Type</option>
              <option value="buyer">Buyer</option>
              <option value="seller">Seller</option>
              <option value="renter">Renter</option>
              <option value="landlord">Landlord</option>
            </select>
            
            <input
              type="text"
              name="location"
              placeholder="Enter Your Location"
              value={formData.location}
              onChange={handleFormChange}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            
            <button
              type="submit"
              className="bg-[#1E3A8A] hover:bg-blue-800 text-white px-8 py-3 rounded-full font-medium transition-colors duration-200"
            >
              Continue
            </button>
          </form>
        </div>
      </section>

      {/* We Provide Latest Properties For Our Valuable Clients Section */}
      <section className="bg-white py-24 px-4">
    <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
            {/* Left side - Overlapping Images */}
            <div className="relative h-96">
                {/* Top-left image with white border */}
                <div className="absolute top-0 left-0 w-3/4 bg-white p-2 rounded-lg shadow-lg">
                    <img 
                        src={propertyImage1}
                        alt="Modern white property" 
                        className="w-full h-full object-cover rounded-md"
                    />
                </div>
                {/* Bottom-right image with white border */}
                <div className="absolute top-40 right-0 w-3/4 bg-white p-2 rounded-lg shadow-lg">
                    <img 
                        src={propertyImage2}
                        alt="A-frame cabin property" 
                        className="w-full h-full object-cover rounded-md"
                    />
                </div>
            </div>

            {/* Right side - Content */}
            <div className="space-y-10">
                <div>
                    <h2 className="text-4xl font-bold text-blue-900 mb-4 leading-tight">
                        We Provide Latest Properties For Our Valuable Clients
                    </h2>
                </div>

                {/* Feature 1 - Budget Friendly */}
                <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                        <BudgetIcon />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-blue-900 mb-2">Budget Friendly</h3>
                        <p className="text-gray-600 leading-relaxed">
                            Lorem ipsum dolor sit amet consectetur. Venenatis sed ac aenean tempus. Lectus quis pretium varius iaculis sed.
                        </p>
                    </div>
                </div>

                {/* Feature 2 - Trusted By Thousand */}
                <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                        <TrustedIcon />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-blue-900 mb-2">Trusted by Thousand</h3>
                        <p className="text-gray-600 leading-relaxed">
                            Lorem ipsum dolor sit amet consectetur. Venenatis sed ac aenean tempus. Lectus quis pretium varius iaculis sed.
                        </p>
                    </div>
                </div>

                {/* Feature 3 - Prime Location */}
                <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                        <PrimeLocationIcon />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-blue-900 mb-2">Prime Location</h3>
                        <p className="text-gray-600 leading-relaxed">
                            Lorem ipsum dolor sit amet consectetur. Venenatis sed ac aenean tempus. Lectus quis pretium varius iaculis sed.
                        </p>
                    </div>
                </div>
            </div>
            
        </div>
    </div>
</section>

      {/* Newsletter Section */}
      <section className="bg-[#1E3A8ACC] py-16 px-4 text-center">
        <h2 className="text-3xl font-bold mb-2 text-white">Get in Touch with Us</h2>
        <p className="text-slate-200 text-lg px-8 mb-8">
    Subscribe now for exclusive,<br /> 
    property insights and deals!
</p>

        <div className="flex items-center bg-slate-200 rounded-full p-2 max-w-lg mx-auto">
          <input
        type="email"
        placeholder="Enter your email"
        className="flex-1 w-full bg-[#D9D9D9] px-4 py-2 text-gray-700 placeholder:text-gray-500 focus:outline-none rounded-l-full border border-gray-300"
    />
    
          <button className="bg-blue-800 hover:bg-blue-900 text-white font-bold px-8 py-2.5 rounded-full transition-colors flex-shrink-1">
        Submit
    </button>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default HomePage;