import React, { useState } from 'react';
import { ViewMode } from '../../types';

interface TopNavBarProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenNotifications: () => void;
  onSelectService?: (serviceId: string) => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({
  currentView,
  onNavigate,
  cartCount,
  onOpenCart,
  onOpenNotifications
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const isMerchantPortalView = 
    currentView === 'merchant_dashboard' || 
    currentView === 'merchant_schedule' || 
    currentView === 'merchant_onboarding';

  return (
    <nav className="bg-[#0b1120]/95 border-b border-slate-800/80 backdrop-blur-md w-full sticky top-0 z-50 transition-colors shadow-lg">
      {/* Quick Screen / Role Bar for fast preview & testing */}
      <div className="bg-[#070b14] border-b border-slate-800/60 px-4 py-1.5 text-xs text-slate-400 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 overflow-x-auto py-0.5 scrollbar-none">
          <span className="font-semibold text-indigo-400 uppercase tracking-wider text-[11px] whitespace-nowrap">
            Screens:
          </span>
          <button
            onClick={() => onNavigate('marketplace')}
            className={`px-2 py-0.5 rounded transition-all whitespace-nowrap ${
              currentView === 'marketplace'
                ? 'bg-indigo-600 text-white font-medium shadow-xs'
                : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            1. Marketplace Home
          </button>
          <button
            onClick={() => onNavigate('categories')}
            className={`px-2 py-0.5 rounded transition-all whitespace-nowrap ${
              currentView === 'categories'
                ? 'bg-indigo-600 text-white font-medium shadow-xs'
                : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            2. Categories / Home Services
          </button>
          <button
            onClick={() => onNavigate('service_detail')}
            className={`px-2 py-0.5 rounded transition-all whitespace-nowrap ${
              currentView === 'service_detail'
                ? 'bg-indigo-600 text-white font-medium shadow-xs'
                : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            3. Service Detail & Book
          </button>
          <button
            onClick={() => onNavigate('merchant_profile')}
            className={`px-2 py-0.5 rounded transition-all whitespace-nowrap ${
              currentView === 'merchant_profile'
                ? 'bg-indigo-600 text-white font-medium shadow-xs'
                : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            4. Merchant Profile
          </button>
          <button
            onClick={() => onNavigate('checkout')}
            className={`px-2 py-0.5 rounded transition-all whitespace-nowrap ${
              currentView === 'checkout'
                ? 'bg-indigo-600 text-white font-medium shadow-xs'
                : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            5. Checkout Flow
          </button>
          <button
            onClick={() => onNavigate('customer_account')}
            className={`px-2 py-0.5 rounded transition-all whitespace-nowrap ${
              currentView === 'customer_account'
                ? 'bg-indigo-600 text-white font-medium shadow-xs'
                : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            6. Customer Account
          </button>
          <span className="text-slate-700">|</span>
          <button
            onClick={() => onNavigate('merchant_onboarding')}
            className={`px-2 py-0.5 rounded transition-all whitespace-nowrap ${
              currentView === 'merchant_onboarding'
                ? 'bg-emerald-600 text-white font-medium shadow-xs'
                : 'hover:bg-slate-800 text-emerald-400 hover:text-emerald-300'
            }`}
          >
            7. Onboarding
          </button>
          <button
            onClick={() => onNavigate('merchant_dashboard')}
            className={`px-2 py-0.5 rounded transition-all whitespace-nowrap ${
              currentView === 'merchant_dashboard'
                ? 'bg-indigo-600 text-white font-medium shadow-xs'
                : 'hover:bg-slate-800 text-indigo-400 hover:text-indigo-300'
            }`}
          >
            8. Merchant Dashboard
          </button>
          <button
            onClick={() => onNavigate('merchant_schedule')}
            className={`px-2 py-0.5 rounded transition-all whitespace-nowrap ${
              currentView === 'merchant_schedule'
                ? 'bg-indigo-600 text-white font-medium shadow-xs'
                : 'hover:bg-slate-800 text-indigo-400 hover:text-indigo-300'
            }`}
          >
            9. Merchant Schedule
          </button>
        </div>

        <div className="flex items-center gap-2">
          {isMerchantPortalView ? (
            <button
              onClick={() => onNavigate('marketplace')}
              className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold hover:underline flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[14px]">storefront</span>
              Switch to Marketplace
            </button>
          ) : (
            <button
              onClick={() => onNavigate('merchant_dashboard')}
              className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold hover:underline flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[14px]">dashboard</span>
              Merchant Portal
            </button>
          )}
        </div>
      </div>

      {/* Main Nav Container */}
      <div className="flex justify-between items-center w-full px-6 max-w-[1280px] mx-auto h-16">
        {/* Brand */}
        <button
          onClick={() => onNavigate('marketplace')}
          className="text-2xl font-black text-white flex items-center gap-1.5 tracking-tight hover:opacity-90 transition-opacity"
        >
          <span className="text-indigo-400">Pro</span>Service
        </button>

        {/* Global Search Input */}
        <div className="hidden md:flex flex-1 max-w-md mx-6">
          <div className="relative w-full group">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-400 text-[20px] transition-colors">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  onNavigate('categories');
                }
              }}
              placeholder="Search services..."
              className="w-full h-10 pl-10 pr-4 rounded-full border border-slate-700 bg-slate-900/90 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none text-sm text-slate-100 placeholder-slate-400 transition-all shadow-inner"
            />
          </div>
        </div>

        {/* Navigation Links */}
        <ul className="hidden md:flex space-x-6 text-base font-normal items-center h-full">
          <li className="h-full flex items-center">
            <button
              onClick={() => onNavigate('marketplace')}
              className={`h-full flex items-center transition-colors px-1 ${
                currentView === 'marketplace'
                  ? 'text-indigo-400 border-b-2 border-indigo-500 font-bold'
                  : 'text-slate-300 hover:text-indigo-400'
              }`}
            >
              Marketplace
            </button>
          </li>
          <li className="h-full flex items-center">
            <button
              onClick={() => onNavigate('categories')}
              className={`h-full flex items-center transition-colors px-1 ${
                currentView === 'categories'
                  ? 'text-indigo-400 border-b-2 border-indigo-500 font-bold'
                  : 'text-slate-300 hover:text-indigo-400'
              }`}
            >
              Categories
            </button>
          </li>
          <li className="h-full flex items-center">
            <button
              onClick={() => onNavigate('service_detail')}
              className={`h-full flex items-center transition-colors px-1 ${
                currentView === 'service_detail' || currentView === 'merchant_profile'
                  ? 'text-indigo-400 border-b-2 border-indigo-500 font-bold'
                  : 'text-slate-300 hover:text-indigo-400'
              }`}
            >
              Services
            </button>
          </li>
          <li className="h-full flex items-center">
            <button
              onClick={() => onNavigate('merchant_onboarding')}
              className={`h-full flex items-center transition-colors px-1 ${
                currentView === 'merchant_onboarding'
                  ? 'text-indigo-400 border-b-2 border-indigo-500 font-bold'
                  : 'text-slate-300 hover:text-indigo-400'
              }`}
            >
              Become a Merchant
            </button>
          </li>
        </ul>

        {/* Actions */}
        <div className="flex items-center space-x-2">
          {/* Notifications Button */}
          <button
            onClick={onOpenNotifications}
            className="text-slate-300 hover:text-indigo-400 transition-colors w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-800/80 relative"
            title="Notifications"
          >
            <span className="material-symbols-outlined text-[22px]">notifications</span>
            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full"></span>
          </button>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            className="text-slate-300 hover:text-indigo-400 transition-colors h-10 px-2 rounded-full flex items-center gap-1.5 hover:bg-slate-800/80 relative"
            title="Cart"
          >
            <span className="material-symbols-outlined text-[22px]">shopping_cart</span>
            {cartCount > 0 && (
              <span className="absolute top-1.5 left-5 bg-indigo-600 text-white text-[11px] font-bold rounded-full h-4 min-w-[16px] px-1 flex items-center justify-center">
                {cartCount}
              </span>
            )}
            <span className="text-sm font-medium text-slate-300 hidden lg:inline">Cart</span>
          </button>

          {/* User Profile Avatar & Account */}
          <div className="h-6 w-px bg-slate-800 mx-1 hidden sm:block"></div>

          <button
            onClick={() => onNavigate('customer_account')}
            className="flex items-center gap-2 group p-1 rounded-full hover:bg-slate-800/80 transition-colors"
          >
            <div className="w-8 h-8 rounded-full overflow-hidden border border-indigo-500/50 bg-slate-800 flex-shrink-0">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuChPMhIwuzlLv_UC4mP8XwrhF-Rkf2MU9FvCwYN4Qypjgp4o8DzY95jtV4dm40XTttBclPI8PG8llT0BWkoStiHdmljxahY6sZSOSRZJdWnyqaSCGpXyYvq9RiDmodopk8mHSzTVeVHdBjer-Y9NgyJ08_pbvt08FaC61LRJIzGwyfVIU3UJVAHoMw7OFdqckbx_DdjR61d38lqxn9LbABpPgmXJTIc9pT-q2Ikytao7ouXmGcIbB0R"
                alt="Alex Morgan"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <span
              className={`text-sm font-bold transition-colors hidden lg:inline ${
                currentView === 'customer_account' ? 'text-indigo-400' : 'text-slate-200 group-hover:text-indigo-300'
              }`}
            >
              Account
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-slate-300 p-2 hover:text-indigo-400"
          >
            <span className="material-symbols-outlined">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0b1120] border-b border-slate-800 px-6 py-4 space-y-3 shadow-xl">
          <div className="relative w-full mb-3">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              search
            </span>
            <input
              type="text"
              placeholder="Search services..."
              className="w-full h-10 pl-10 pr-4 rounded-full border border-slate-700 bg-slate-900 text-slate-100 text-sm focus:border-indigo-500"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  onNavigate('categories');
                  setMobileMenuOpen(false);
                }
              }}
            />
          </div>
          <button
            onClick={() => {
              onNavigate('marketplace');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2 font-medium text-slate-200 hover:text-indigo-400"
          >
            Marketplace
          </button>
          <button
            onClick={() => {
              onNavigate('categories');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2 font-medium text-slate-200 hover:text-indigo-400"
          >
            Categories
          </button>
          <button
            onClick={() => {
              onNavigate('service_detail');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2 font-medium text-slate-200 hover:text-indigo-400"
          >
            Services
          </button>
          <button
            onClick={() => {
              onNavigate('merchant_onboarding');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2 font-medium text-slate-200 hover:text-indigo-400"
          >
            Become a Merchant
          </button>
          <button
            onClick={() => {
              onNavigate('customer_account');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2 font-medium text-indigo-400"
          >
            My Account
          </button>
        </div>
      )}
    </nav>
  );
};
