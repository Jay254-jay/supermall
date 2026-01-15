
import React from 'react';
import { Product } from './types';
import { formatCurrency } from './utils';

export const WishlistView = ({
  wishlistItems,
  onRemove,
  onAddToCart,
  onGoHome
}: {
  wishlistItems: Product[];
  onRemove: (id: number) => void;
  onAddToCart: (p: Product) => void;
  onGoHome: () => void;
}) => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <i className="fa-regular fa-heart text-red-500"></i> My Wishlist
      </h2>
      
      {wishlistItems.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-100 shadow-sm">
          <i className="fa-regular fa-heart text-6xl text-gray-200 mb-4"></i>
          <h3 className="text-xl font-medium text-gray-800 mb-2">Your wishlist is empty</h3>
          <p className="text-gray-500 mb-6">Explore more and shortlist some items.</p>
          <button onClick={onGoHome} className="bg-orange-500 text-white px-6 py-2 rounded-full font-bold hover:bg-orange-600 transition-colors">
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistItems.map(product => (
            <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group">
              <div className="relative pt-[75%] bg-gray-100">
                <img src={product.image} alt={product.title} className="absolute top-0 left-0 w-full h-full object-cover" />
                <button 
                  onClick={() => onRemove(product.id)}
                  className="absolute top-2 right-2 bg-white/90 p-2 rounded-full text-red-500 hover:bg-white transition-all shadow-sm"
                >
                  <i className="fa-solid fa-trash-can"></i>
                </button>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 mb-2 line-clamp-1">{product.title}</h3>
                <div className="text-lg font-bold text-gray-900 mb-3">{formatCurrency(product.price)}</div>
                <button 
                  onClick={() => onAddToCart(product)}
                  className="w-full bg-orange-100 hover:bg-orange-200 text-orange-700 font-bold py-2 rounded-lg transition-colors"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
