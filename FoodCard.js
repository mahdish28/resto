import React from 'react';

const FoodCard = ({ item }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-1">
      
      {/* Image Section */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" 
        />
        <div className="absolute top-0 right-0 bg-primary text-white px-3 py-1 rounded-bl-lg font-bold">
          {item.price}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-xl font-bold text-gray-800">{item.name}</h3>
        </div>
        <p className="text-gray-600 text-sm mb-6 line-clamp-2">{item.description}</p>
        
        <button className="w-full bg-gray-900 text-white py-2.5 rounded-lg font-semibold hover:bg-primary transition-colors duration-300">
          Add to Order
        </button>
      </div>
    </div>
  );
};

export default FoodCard;