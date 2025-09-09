// src/services/api.js
export const getProperties = async () => {
  const response = await fetch('https://68b826bcb715405043274639.mockapi.io/api/properties/PropertyListing');
  if (!response.ok) {
    throw new Error('Failed to fetch properties.');
  }
  return await response.json();
};