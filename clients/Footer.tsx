
import React from 'react';

export const Footer = () => (
    <footer className="bg-gray-900 text-white pt-12 pb-6 mt-12">
        <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                <div>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <div className="bg-orange-500 p-1 rounded">
                             <i className="fa-solid fa-bag-shopping text-sm"></i>
                        </div>
                        ShopMall
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        Your one-stop shop for the latest phones, quality carpets, and essential electronics. Experience seamless shopping with Lipa Mdogo Mdogo.
                    </p>
                </div>
                <div>
                    <h4 className="font-bold text-lg mb-4">Quick Links</h4>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li><a href="#" className="hover:text-orange-500 transition-colors">About Us</a></li>
                        <li><a href="#" className="hover:text-orange-500 transition-colors">Contact</a></li>
                        <li><a href="#" className="hover:text-orange-500 transition-colors">Terms & Conditions</a></li>
                        <li><a href="#" className="hover:text-orange-500 transition-colors">Privacy Policy</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-lg mb-4">Customer Care</h4>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li><a href="#" className="hover:text-orange-500 transition-colors">Help Center</a></li>
                        <li><a href="#" className="hover:text-orange-500 transition-colors">How to Buy</a></li>
                        <li><a href="#" className="hover:text-orange-500 transition-colors">Return Policy</a></li>
                        <li><a href="#" className="hover:text-orange-500 transition-colors">Report a Product</a></li>
                    </ul>
                </div>
                <div>
                     <h4 className="font-bold text-lg mb-4">Payment Methods</h4>
                     <div className="flex flex-wrap gap-3">
                         <div className="bg-white p-2 rounded w-14 h-9 flex items-center justify-center">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/M-PESA_LOGO-01.svg/1200px-M-PESA_LOGO-01.svg.png" alt="Mpesa" className="h-full object-contain" />
                         </div>
                         <div className="bg-white p-2 rounded w-14 h-9 flex items-center justify-center">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" alt="Visa" className="h-full object-contain" />
                         </div>
                         <div className="bg-white p-2 rounded w-14 h-9 flex items-center justify-center">
                             <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png" alt="Mastercard" className="h-full object-contain" />
                         </div>
                         <div className="bg-white text-gray-800 p-2 rounded w-14 h-9 flex items-center justify-center text-xs font-bold text-center leading-none">
                             Cash
                         </div>
                     </div>
                </div>
            </div>
            <div className="border-t border-gray-800 pt-6 text-center text-gray-500 text-sm">
                &copy; 2024 ShopMall Kenya. All rights reserved.
            </div>
        </div>
    </footer>
);
