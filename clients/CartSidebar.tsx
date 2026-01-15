
import React from 'react';
import { CartItem, PaymentPlan } from './types';
import { formatCurrency, getItemPayablePrice } from './utils';

export const CartSidebar = ({ 
  isOpen, 
  onClose, 
  cartItems, 
  onRemove, 
  total,
  onCheckout
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  cartItems: CartItem[]; 
  onRemove: (id: number, plan: PaymentPlan) => void;
  total: number;
  onCheckout: () => void;
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60]">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl flex flex-col animate-slideIn">
        <div className="p-4 border-b flex justify-between items-center bg-gray-50">
          <h2 className="text-lg font-bold text-gray-800">Shopping Cart ({cartItems.reduce((acc, item) => acc + item.quantity, 0)})</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
            <i className="fa-solid fa-xmark text-xl"></i>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-10 text-gray-500">
              <i className="fa-solid fa-cart-arrow-down text-4xl mb-4 text-gray-300"></i>
              <p>Your cart is empty.</p>
              <button onClick={onClose} className="mt-4 text-orange-500 font-medium">Continue Shopping</button>
            </div>
          ) : (
            cartItems.map(item => {
              const itemPrice = getItemPayablePrice(item);
              return (
              <div key={`${item.id}-${item.plan}`} className="flex gap-4 p-3 border rounded-lg hover:border-orange-200 transition-colors bg-white shadow-sm">
                <img src={item.image} alt={item.title} className="w-20 h-20 object-cover rounded-md bg-gray-100" />
                <div className="flex-1">
                  <h3 className="font-medium text-gray-800 line-clamp-1">{item.title}</h3>
                  <div className="text-gray-500 text-xs mb-2">{item.category}</div>
                  
                  {/* Plan Badge */}
                  {item.plan === 'installment' ? (
                     <div className="inline-block bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-bold mb-2 border border-green-200">
                        <i className="fa-solid fa-bolt text-yellow-500 mr-1"></i>
                        Lipa Mdogo Mdogo
                     </div>
                  ) : (
                     <div className="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full font-bold mb-2">
                        Full Purchase
                     </div>
                  )}

                  <div className="flex justify-between items-start">
                    <div className="flex flex-col">
                        <div className="font-bold text-orange-600">{formatCurrency(itemPrice)}</div>
                        {item.plan === 'installment' ? (
                            <div className="flex flex-col">
                                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Deposit</span>
                                {item.installment && (
                                    <span className="text-[10px] text-gray-500">
                                        + {formatCurrency(item.installment.daily)} / day
                                    </span>
                                )}
                            </div>
                        ) : (
                             <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Price</span>
                        )}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-600 font-medium">x{item.quantity}</span>
                      <button 
                        onClick={() => onRemove(item.id, item.plan)}
                        className="text-gray-400 hover:text-red-500 p-1 transition-colors"
                        title="Remove item"
                      >
                        <i className="fa-solid fa-trash-can"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )})
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="p-4 border-t bg-gray-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
            <div className="flex justify-between mb-2 text-sm text-gray-600">
                <span>Subtotal ({cartItems.length} items)</span>
                <span>{formatCurrency(total)}</span>
            </div>
            <div className="flex justify-between mb-4 text-xl font-bold text-gray-900">
              <span>Total Payable Now</span>
              <span className="text-orange-600">{formatCurrency(total)}</span>
            </div>
            <button 
                onClick={onCheckout}
                className="w-full bg-orange-500 text-white py-3.5 rounded-xl font-bold shadow-lg hover:bg-orange-600 transition-all transform active:scale-95 flex justify-center items-center gap-2"
            >
              Checkout Now <span className="bg-white/20 px-2 py-0.5 rounded text-sm">{formatCurrency(total)}</span>
            </button>
            <p className="text-center text-xs text-gray-500 mt-3 flex items-center justify-center gap-1">
                <i className="fa-solid fa-lock"></i> Secure Checkout
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
