import React from 'react';
import { CartItem, ViewMode } from '../../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onRemoveItem: (index: number) => void;
  onProceedToCheckout: () => void;
  onNavigate: (view: ViewMode) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onRemoveItem,
  onProceedToCheckout,
  onNavigate
}) => {
  if (!isOpen) return null;

  const total = cartItems.reduce((acc, item) => acc + (item.service.price || 0), 0);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0f172a] shadow-2xl flex flex-col border-l border-slate-800">
          {/* Header */}
          <div className="p-6 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="material-symbols-outlined text-indigo-400">shopping_cart</span>
              <h2 className="text-lg font-bold text-white">Your Service Cart</h2>
              <span className="bg-indigo-950/60 text-indigo-400 border border-indigo-800/40 text-xs font-bold px-2 py-0.5 rounded-full">
                {cartItems.length}
              </span>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800 transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-16 text-slate-400">
                <span className="material-symbols-outlined text-5xl mb-2 text-slate-700">
                  remove_shopping_cart
                </span>
                <p className="text-sm font-semibold text-white">Your cart is empty</p>
                <p className="text-xs mt-1 text-slate-400">Explore verified local services and add them to book.</p>
                <button
                  onClick={() => {
                    onClose();
                    onNavigate('categories');
                  }}
                  className="mt-4 text-xs font-bold text-indigo-400 hover:text-indigo-300 hover:underline"
                >
                  Browse Home Services →
                </button>
              </div>
            ) : (
              cartItems.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-slate-800 bg-slate-900/60 flex items-start justify-between gap-3"
                >
                  <div className="flex items-start space-x-3">
                    <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 border border-slate-800">
                      <img
                        src={item.service.image}
                        alt={item.service.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-white">{item.service.title}</h4>
                      <p className="text-[11px] text-slate-400">{item.service.merchantName}</p>
                      <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-400">
                        <span>{item.selectedDate}</span>
                        <span>•</span>
                        <span>{item.selectedTime}</span>
                      </div>
                      <span className="text-xs font-bold text-indigo-400 block mt-1">
                        ${item.service.price}.00
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => onRemoveItem(idx)}
                    className="text-slate-500 hover:text-rose-400 p-1 transition-colors"
                    title="Remove item"
                  >
                    <span className="material-symbols-outlined text-sm">delete</span>
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout CTA */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-slate-800 bg-slate-900/80 space-y-4">
              <div className="flex justify-between items-baseline">
                <span className="text-sm font-bold text-white">Estimated Subtotal</span>
                <span className="text-xl font-black text-indigo-400">${total}.00</span>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onProceedToCheckout();
                }}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3.5 rounded-xl font-bold text-xs transition-colors shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2"
              >
                <span>Proceed to Secure Checkout</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
