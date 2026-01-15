
import React from 'react';
import { Category } from './types';
import { formatCurrency } from './utils';

export const CategoryPills = ({ 
  categories,
  selected, 
  onSelect 
}: { 
  categories: Category[];
  selected: Category[]; 
  onSelect: (c: Category) => void;
}) => (
  <div className="flex gap-4 overflow-x-auto py-6 px-4 container mx-auto scrollbar-hide">
    {categories.map((cat) => (
      <button
        key={cat}
        onClick={() => onSelect(cat as Category)}
        className={`whitespace-nowrap px-6 py-2 rounded-full font-medium transition-all ${
          selected.includes(cat) 
            ? 'bg-orange-500 text-white shadow-md' 
            : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
        }`}
      >
        {cat}
      </button>
    ))}
  </div>
);

export const SubCategoryPills = ({
  subCategories,
  selected,
  onSelect
}: {
  subCategories: string[];
  selected: string[];
  onSelect: (s: string) => void;
}) => (
  <div className="flex gap-3 overflow-x-auto pb-4 px-4 container mx-auto scrollbar-hide -mt-2 animate-fadeIn">
    {subCategories.map((sub) => (
      <button
        key={sub}
        onClick={() => onSelect(sub)}
        className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-all border ${
          selected.includes(sub)
            ? 'bg-orange-100 text-orange-700 border-orange-200 shadow-sm'
            : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border-gray-200'
        }`}
      >
        {sub}
      </button>
    ))}
  </div>
);

export const FilterSidebar = ({
    categories,
    subCategories,
    selectedCategories,
    selectedSubCategories,
    onCategoryChange,
    onSubCategoryChange,
    priceRange,
    onPriceRangeChange,
    minRating,
    onMinRatingChange,
    isOpen,
    onClose
}: {
    categories: Category[];
    subCategories: Record<string, string[]>;
    selectedCategories: Category[];
    selectedSubCategories: string[];
    onCategoryChange: (cat: Category) => void;
    onSubCategoryChange: (subCat: string) => void;
    priceRange: [number, number];
    onPriceRangeChange: (range: [number, number]) => void;
    minRating: number | null;
    onMinRatingChange: (rating: number | null) => void;
    isOpen: boolean;
    onClose: () => void;
}) => {
    return (
        <>
            {/* Mobile Overlay */}
            <div 
                className={`fixed inset-0 bg-black/50 z-40 transition-opacity lg:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} 
                onClick={onClose}
            ></div>

            {/* Sidebar */}
            <div className={`fixed lg:static top-0 left-0 h-full lg:h-auto w-64 lg:w-full bg-white lg:bg-transparent z-50 lg:z-0 p-6 lg:p-0 shadow-2xl lg:shadow-none overflow-y-auto transition-transform duration-300 transform ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
                <div className="flex justify-between items-center lg:hidden mb-6">
                    <h2 className="text-xl font-bold text-gray-800">Filters</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
                        <i className="fa-solid fa-xmark text-xl"></i>
                    </button>
                </div>

                <div className="space-y-8">
                    {/* Category Filter */}
                    <div>
                        <h3 className="font-bold text-gray-800 mb-3">Categories</h3>
                        <div className="space-y-2">
                            {categories.filter(c => c !== 'All').map(cat => (
                                <div key={cat}>
                                    <label className="flex items-center gap-2 cursor-pointer group">
                                        <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${selectedCategories.includes(cat) ? 'bg-orange-500 border-orange-500 text-white' : 'border-gray-300 group-hover:border-orange-500'}`}>
                                            {selectedCategories.includes(cat) && <i className="fa-solid fa-check text-xs"></i>}
                                        </div>
                                        <input 
                                            type="checkbox" 
                                            className="hidden"
                                            checked={selectedCategories.includes(cat)} 
                                            onChange={() => onCategoryChange(cat)}
                                        />
                                        <span className={`text-sm ${selectedCategories.includes(cat) ? 'text-gray-900 font-medium' : 'text-gray-600'}`}>{cat}</span>
                                    </label>
                                    
                                    {/* Sub-categories */}
                                    {selectedCategories.includes(cat) && subCategories[cat] && subCategories[cat].length > 0 && (
                                        <div className="ml-7 mt-2 space-y-2 border-l-2 border-gray-100 pl-3">
                                            {subCategories[cat].map(sub => (
                                                <label key={sub} className="flex items-center gap-2 cursor-pointer group">
                                                    <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${selectedSubCategories.includes(sub) ? 'bg-orange-400 border-orange-400 text-white' : 'border-gray-300 group-hover:border-orange-400'}`}>
                                                        {selectedSubCategories.includes(sub) && <i className="fa-solid fa-check text-[10px]"></i>}
                                                    </div>
                                                    <input 
                                                        type="checkbox" 
                                                        className="hidden"
                                                        checked={selectedSubCategories.includes(sub)} 
                                                        onChange={() => onSubCategoryChange(sub)}
                                                    />
                                                    <span className={`text-xs ${selectedSubCategories.includes(sub) ? 'text-gray-800 font-medium' : 'text-gray-500'}`}>{sub}</span>
                                                </label>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Price Range Filter */}
                    <div>
                        <h3 className="font-bold text-gray-800 mb-3">Price Range</h3>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="bg-gray-100 rounded px-2 py-1 text-sm font-medium">{formatCurrency(priceRange[0])}</div>
                            <span className="text-gray-400">-</span>
                            <div className="bg-gray-100 rounded px-2 py-1 text-sm font-medium">{formatCurrency(priceRange[1])}</div>
                        </div>
                        <input 
                            type="range" 
                            min="0" 
                            max="100000" 
                            step="1000"
                            value={priceRange[1]}
                            onChange={(e) => onPriceRangeChange([priceRange[0], parseInt(e.target.value)])}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
                        />
                    </div>

                    {/* Rating Filter */}
                    <div>
                        <h3 className="font-bold text-gray-800 mb-3">Rating</h3>
                        <div className="space-y-2">
                            {[4, 3, 2, 1].map((star) => (
                                <label key={star} className="flex items-center gap-2 cursor-pointer group">
                                     <input 
                                        type="radio" 
                                        name="rating"
                                        className="hidden"
                                        checked={minRating === star}
                                        onChange={() => onMinRatingChange(star)}
                                    />
                                     <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${minRating === star ? 'border-orange-500' : 'border-gray-300'}`}>
                                        {minRating === star && <div className="w-2 h-2 rounded-full bg-orange-500"></div>}
                                     </div>
                                     <div className="flex text-yellow-400 text-xs">
                                        {[...Array(5)].map((_, i) => (
                                            <i key={i} className={`fa-solid fa-star ${i < star ? '' : 'text-gray-200'}`}></i>
                                        ))}
                                     </div>
                                     <span className="text-sm text-gray-600">& Up</span>
                                </label>
                            ))}
                            <button 
                                onClick={() => onMinRatingChange(null)}
                                className={`text-sm text-gray-500 hover:text-orange-500 mt-2 ${minRating === null ? 'hidden' : 'block'}`}
                            >
                                Clear Rating Filter
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};
