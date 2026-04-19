// Delivery logic based on area
const getDeliveryInfo = (address) => {
  const addressLower = address.toLowerCase();
  
  // Check if Jashore district
  if (addressLower.includes('jashore') || addressLower.includes('যশোর')) {
    return {
      deliveryArea: 'Jashore',
      deliveryCharge: 50,
      estimatedDeliveryTime: '24 hours'
    };
  }
  
  // Default for other areas
  return {
    deliveryArea: 'Other',
    deliveryCharge: 130,
    estimatedDeliveryTime: '48 hours'
  };
};

module.exports = {
  getDeliveryInfo
};
