
import React, { useRef, useEffect } from 'react';
import { Product } from './types';
import { formatCurrency } from './utils';

interface ProductCardProps { 
  product: Product; 
  onAdd: (p: Product) => void;
  onShowReviews: (p: Product) => void;
  isWishlisted: boolean;
  onToggleWishlist: (id: number) => void;
  onQuickView: (p: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAdd, onShowReviews, isWishlisted, onToggleWishlist, onQuickView }) => {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!parallaxRef.current) return;
      const parent = parallaxRef.current.parentElement;
      if (!parent) return;

      const rect = parent.getBoundingClientRect();
      const viewHeight = window.innerHeight;

      // Only animate if the card is roughly in view
      if (rect.bottom > 0 && rect.top < viewHeight) {
        // Calculate the center of the viewport and the center of the element
        const scrollCenter = viewHeight / 2;
        const objectCenter = rect.top + rect.height / 2;
        
        // Calculate offset based on distance from center
        // Moving the background slightly opposite to scroll direction creates depth
        const speed = 0.08; 
        const offset = (scrollCenter - objectCenter) * speed;

        parallaxRef.current.style.transform = `translateY(${offset}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial calculation
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isSoldOut = (product.totalStock === 0) || (product.totalStock !== undefined && product.soldCount !== undefined && product.soldCount >= product.totalStock);

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col h-full border border-gray-100 group relative">
      {/* Image Container with Parallax and Zoom */}
      <div className="relative pt-[75%] bg-gray-100 overflow-hidden isolate">
        {/* Parallax Wrapper: Slightly larger than container to allow movement */}
        <div 
          ref={parallaxRef} 
          className={`absolute top-[-10%] left-0 w-full h-[120%] will-change-transform ${isSoldOut ? 'grayscale opacity-80' : ''}`}
        >
          <img 
            src={product.image} 
            alt={product.title} 
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        </div>

        {/* Sold Out Overlay */}
        {isSoldOut && (
            <div className="absolute inset-0 bg-black/10 z-20 flex items-center justify-center pointer-events-none">
                <span className="bg-gray-800/90 text-white px-6 py-2 font-bold uppercase tracking-widest text-sm border-2 border-white/20 backdrop-blur-md shadow-xl rotate-[-12deg]">
                    Sold Out
                </span>
            </div>
        )}

        {/* Discount Badge */}
        {!isSoldOut && product.discount && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded shadow-sm z-10">
            -{product.discount}%
          </span>
        )}
        
        {/* Flash Sale Badge */}
        {!isSoldOut && product.isFlashSale && (
          <span className="absolute top-2 left-12 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded shadow-sm z-10 flex items-center gap-1">
             <i className="fa-solid fa-bolt text-yellow-300"></i> FLASH
          </span>
        )}
        
        {/* Wishlist Button */}
        <button
          onClick={(e) => { e.stopPropagation(); onToggleWishlist(product.id); }}
          className="absolute top-2 right-2 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-all shadow-sm hover:scale-110"
          title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <i className={`${isWishlisted ? 'fa-solid text-red-500' : 'fa-regular text-gray-500'} fa-heart text-lg`}></i>
        </button>

        {/* Quick View Button - Overlay */}
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
          <button 
            onClick={(e) => { e.stopPropagation(); onQuickView(product); }}
            className="pointer-events-auto bg-white text-gray-800 px-4 py-2 rounded-full font-semibold shadow-lg hover:bg-orange-500 hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 flex items-center gap-2"
          >
            <i className="fa-regular fa-eye"></i> Quick View
          </button>
        </div>
      </div>
      
      <div className="p-4 flex flex-col flex-1 relative z-20 bg-white">
        <div className="text-xs text-gray-500 mb-1">{product.category}</div>
        <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">{product.title}</h3>
        
        {/* Rating - Clickable */}
        <div 
            onClick={() => onShowReviews(product)}
            className="flex items-center gap-1 mb-2 cursor-pointer hover:bg-gray-50 p-1 -ml-1 rounded transition-colors w-fit"
            title="View reviews"
        >
          <div className="flex text-yellow-400 text-xs">
            {[...Array(5)].map((_, i) => (
              <i key={i} className={`fa-solid fa-star ${i < Math.floor(product.rating) ? '' : 'text-gray-300'}`}></i>
            ))}
          </div>
          <span className="text-xs text-blue-600 hover:underline">({product.reviews} reviews)</span>
        </div>

        <div className="mt-auto">
          <div className={`text-xl font-bold ${isSoldOut ? 'text-gray-400' : 'text-gray-900'}`}>{formatCurrency(product.price)}</div>
          
          {/* Flash Sale Progress Bar */}
          {product.isFlashSale && product.totalStock && product.soldCount !== undefined && (
            <div className="mt-2 mb-2">
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>{isSoldOut ? 'Sold Out' : `${product.soldCount} Sold`}</span>
                    <span>{isSoldOut ? '0 Left' : `${product.totalStock - product.soldCount} Left`}</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                        className={`h-full rounded-full ${isSoldOut ? 'bg-gray-400' : 'bg-orange-500'}`} 
                        style={{ width: isSoldOut ? '100%' : `${(product.soldCount / product.totalStock) * 100}%` }}
                    ></div>
                </div>
            </div>
          )}
          
          {product.installment && !product.isFlashSale && !isSoldOut && (
            <div className="mt-2 bg-green-50 p-2 rounded-lg border border-green-100">
              <div className="text-xs text-green-700 font-semibold uppercase tracking-wider mb-1">Lipa Mdogo Mdogo</div>
              <div className="flex justify-between items-end">
                <div className="text-sm text-gray-600">Dep: <span className="font-medium text-gray-900">{formatCurrency(product.installment.deposit)}</span></div>
                <div className="text-sm text-gray-600">Daily: <span className="font-bold text-green-600">{formatCurrency(product.installment.daily)}</span></div>
              </div>
            </div>
          )}

          <button 
            onClick={(e) => { e.stopPropagation(); if (!isSoldOut) onAdd(product); }}
            disabled={isSoldOut}
            className={`w-full mt-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 shadow-sm ${
                isSoldOut 
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200' 
                : 'bg-orange-500 hover:bg-orange-600 text-white hover:shadow-md'
            }`}
          >
            {isSoldOut ? (
                <>
                    <i className="fa-solid fa-ban"></i> Sold Out
                </>
            ) : (
                <>
                    <i className="fa-solid fa-cart-plus"></i> Add to Cart
                </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
