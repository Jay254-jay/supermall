
import React from 'react';

export const Hero = () => (
  <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white py-8 md:py-12">
    <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
      <div className="md:w-1/2 mb-6 md:mb-0">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Lipa Mdogo Mdogo</h1>
        <p className="text-xl mb-6 text-orange-100">Own your dream phone today with easy daily installments. Starting from KES 40/day!</p>
        <button className="bg-white text-orange-600 px-8 py-3 rounded-full font-bold shadow-lg hover:bg-gray-100 transition">
          Shop Deals
        </button>
      </div>
      <div className="md:w-1/2 flex justify-center">
        {/* Placeholder for hero image */}
        <div className="w-64 h-64 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
          <i className="fa-solid fa-mobile-screen text-8xl text-white/90"></i>
        </div>
      </div>
    </div>
  </div>
);
