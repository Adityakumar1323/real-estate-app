// src/components/PropertyCard.jsx
import React from 'react';

const PropertyCard = ({ property }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col">
      <img src={property.image} alt={property.name} className="w-full h-48 object-cover" />
      <div className="p-4 flex-grow flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-semibold text-gray-800 flex items-center">
            {/* You can add a location pin icon here */}
            <span>{property.name}, {property.state}</span>
          </h3>
          <p className="text-gray-600 mt-2">Spacious 3BHK apartment in a prime location with modern amenities.</p>
        </div>
        <div className="mt-4 flex justify-between items-center">
          <span className="text-2xl font-bold text-blue-600">${property.price}</span>
          <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-full bg-[#1E3A8A] hover:text-white transition duration-300">
            Know More
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;