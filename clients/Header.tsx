
import React, { useState, useEffect } from 'react';
import { User, ViewState } from './types';

interface HeaderProps { 
  cartCount: number; 
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onGoHome: () => void;
  onSearch: (s: string) => void;
  searchTerm: string;
  user: User | null;
  onSignIn: () => void;
  onLogout: () => void;
  onAdminDashboard: () => void;
  onProfile: () => void;
  view: ViewState;
  onGoToSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  cartCount, 
  wishlistCount,
  onOpenCart, 
  onOpenWishlist,
  onGoHome,
  onSearch,
  searchTerm,
  user,
  onSignIn,
  onLogout,
  onAdminDashboard,
  onProfile,
  view,
  onGoToSearch
}) => {
  const [localSearch, setLocalSearch] = useState(searchTerm);

  useEffect(() => {
    setLocalSearch(searchTerm);
  }, [searchTerm]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setLocalSearch(val);
    onSearch(val);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100 transition-all duration-300">
      <div className="container mx-auto px-4 py-3 md:py-4 flex items-center justify-between gap-4 md:gap-8">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer flex-shrink-0 group" onClick={onGoHome}>
          <div className="bg-gradient-to-tr from-orange-500 to-red-500 text-white p-2.5 rounded-xl font-bold text-xl shadow-lg shadow-orange-500/30 group-hover:scale-105 transition-transform duration-300">
            <i className="fa-solid fa-bag-shopping"></i>
          </div>
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-700 hidden md:block">ShopMall</span>
        </div>

        {/* Search */}
        <div className="flex-1 max-w-2xl mx-auto transition-all duration-300 ease-in-out">
          {view !== 'search' ? (
            <div className="relative group w-full">
               {/* Search Icon Left */}
               <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
                  <i className="fa-solid fa-magnifying-glass text-gray-400 text-sm group-hover:text-orange-500 transition-colors duration-300"></i>
               </div>
               
               <input 
                type="text" 
                placeholder="Search for products, categories..." 
                className="w-full pl-11 pr-12 py-3 bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-full focus:outline-none focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition-all duration-300 shadow-sm group-hover:shadow-md placeholder-gray-400"
                value={localSearch}
                onChange={handleSearchChange}
                onClick={onGoToSearch} 
              />
              
              {/* Action Button Right */}
              <div className="absolute inset-y-0 right-1.5 flex items-center">
                  <button 
                    className="w-8 h-8 flex items-center justify-center bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 active:scale-95"
                    title="Search"
                    onClick={onGoToSearch}
                  >
                    <i className="fa-solid fa-arrow-right text-xs"></i>
                  </button>
              </div>
            </div>
          ) : (
             <div className="h-12 flex items-center justify-center text-gray-400 text-sm font-medium animate-fadeIn bg-gray-50 rounded-full border border-dashed border-gray-200">
                <span className="flex items-center gap-2">
                    <i className="fa-solid fa-magnifying-glass fa-bounce text-orange-500"></i> 
                    Searching...
                </span>
             </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 md:gap-6 flex-shrink-0">
          
          {/* User Account Button with Dropdown */}
          <div className="relative group h-full flex items-center">
            <button 
              onClick={user ? undefined : onSignIn}
              className="hidden md:flex items-center gap-3 hover:bg-gray-50 p-2 pr-3 rounded-full transition-all duration-300 border border-transparent hover:border-gray-100 hover:shadow-sm"
            >
                <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-600 shadow-sm border border-orange-100 group-hover:scale-105 transition-transform">
                     <i className={`fa-solid ${user ? 'fa-user-check' : 'fa-user'} text-sm`}></i>
                </div>
                <div className="flex flex-col items-start leading-none gap-1">
                    <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-wide">
                        {user ? 'Hello,' : 'Welcome'}
                    </span>
                    <span className="text-sm font-bold text-gray-800 flex items-center gap-1">
                        {user ? user.name.split(' ')[0] : 'Sign In'} 
                        <i className="fa-solid fa-chevron-down text-[10px] text-gray-400 transition-transform duration-300 group-hover:rotate-180"></i>
                    </span>
                </div>
            </button>
            
            {/* Dropdown Menu */}
            <div className="absolute top-full right-0 mt-2 w-72 bg-white rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15)] border border-gray-100 hidden group-hover:block z-50 overflow-hidden transform origin-top-right animate-fadeIn ring-1 ring-black/5">
                {user ? (
                    <>
                        <div className="p-5 bg-gradient-to-br from-gray-50 to-white border-b border-gray-100">
                             <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Signed in as</p>
                             <p className="font-bold text-gray-900 truncate text-base">{user.email}</p>
                        </div>
                        <div className="p-2 space-y-1">
                             {user.role === 'admin' && (
                                <button onClick={onAdminDashboard} className="w-full text-left px-4 py-3 rounded-xl hover:bg-orange-50 text-gray-700 hover:text-orange-600 flex items-center gap-3 transition-colors font-medium text-sm">
                                     <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center"><i className="fa-solid fa-gauge-high"></i></div> Admin Dashboard
                                </button>
                            )}
                            <button onClick={onProfile} className="w-full text-left px-4 py-3 rounded-xl hover:bg-gray-50 text-gray-700 flex items-center gap-3 transition-colors font-medium text-sm">
                                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"><i className="fa-solid fa-user-gear text-gray-500"></i></div> My Profile
                            </button>
                            <button onClick={onProfile} className="w-full text-left px-4 py-3 rounded-xl hover:bg-gray-50 text-gray-700 flex items-center gap-3 transition-colors font-medium text-sm">
                                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center"><i className="fa-solid fa-box-open text-blue-500"></i></div> My Orders
                            </button>
                            <button onClick={onOpenWishlist} className="w-full text-left px-4 py-3 rounded-xl hover:bg-gray-50 text-gray-700 flex items-center gap-3 transition-colors font-medium text-sm">
                                <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center"><i className="fa-regular fa-heart text-red-500"></i></div> Saved Items
                            </button>
                        </div>
                        <div className="p-2 border-t border-gray-50">
                            <button onClick={onLogout} className="w-full text-left px-4 py-3 rounded-xl hover:bg-red-50 text-red-600 flex items-center gap-3 transition-colors font-medium text-sm">
                                <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center"><i className="fa-solid fa-right-from-bracket"></i></div> Logout
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="p-6 text-center">
                         <div className="mb-5 relative">
                            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2 relative z-10">
                                <i className="fa-regular fa-user text-orange-500 text-2xl"></i>
                            </div>
                            <div className="absolute inset-0 bg-orange-200 blur-xl opacity-20 rounded-full"></div>
                            <h3 className="font-bold text-gray-800 text-lg">Welcome Back!</h3>
                            <p className="text-gray-500 text-xs mt-1">Sign in to access your account</p>
                         </div>
                         <button onClick={onSignIn} className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold py-3 rounded-xl hover:shadow-lg hover:shadow-orange-500/30 transition-all transform hover:-translate-y-0.5 mb-4">
                            Sign In / Register
                        </button>
                        <p className="text-xs text-gray-500">
                            New customer? <span className="text-orange-600 font-bold hover:underline cursor-pointer" onClick={onSignIn}>Start here</span>
                        </p>
                    </div>
                )}
            </div>
          </div>

           {/* Mobile User Icon */}
           <button onClick={user ? onProfile : onSignIn} className="md:hidden w-10 h-10 flex items-center justify-center rounded-full bg-gray-50 hover:bg-gray-100 text-gray-700 transition-colors">
              <i className="fa-regular fa-user text-lg"></i>
           </button>
          
          <button 
            onClick={onOpenWishlist}
            className="relative w-11 h-11 flex items-center justify-center rounded-full bg-gray-50 hover:bg-red-50 text-gray-700 hover:text-red-500 transition-all duration-300 group"
            title="Wishlist"
          >
            <i className="fa-regular fa-heart text-xl group-hover:scale-110 transition-transform"></i>
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm ring-2 ring-white">
                {wishlistCount}
              </span>
            )}
          </button>

          <button 
            onClick={onOpenCart} 
            className="relative w-11 h-11 flex items-center justify-center rounded-full bg-gray-50 hover:bg-orange-50 text-gray-700 hover:text-orange-500 transition-all duration-300 group"
            title="Cart"
          >
            <i className="fa-solid fa-cart-shopping text-xl group-hover:scale-110 transition-transform"></i>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm ring-2 ring-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
