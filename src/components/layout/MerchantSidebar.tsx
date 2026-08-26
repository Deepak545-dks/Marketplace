import React from 'react';
import { ViewMode } from '../../types';

interface MerchantSidebarProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  onOpenNewServiceModal?: () => void;
}

export const MerchantSidebar: React.FC<MerchantSidebarProps> = ({
  currentView,
  onNavigate,
  onOpenNewServiceModal
}) => {
  const navItems = [
    { id: 'merchant_dashboard', label: 'Overview', icon: 'dashboard', view: 'merchant_dashboard' as ViewMode },
    { id: 'merchant_services', label: 'Services', icon: 'list_alt', view: 'merchant_dashboard' as ViewMode },
    { id: 'merchant_schedule', label: 'Bookings', icon: 'calendar_month', view: 'merchant_schedule' as ViewMode },
    { id: 'merchant_orders', label: 'Orders', icon: 'receipt_long', view: 'merchant_schedule' as ViewMode },
    { id: 'merchant_customers', label: 'Customers', icon: 'group', view: 'merchant_dashboard' as ViewMode },
    { id: 'merchant_earnings', label: 'Earnings', icon: 'payments', view: 'merchant_dashboard' as ViewMode },
    { id: 'merchant_reviews', label: 'Reviews', icon: 'star', view: 'merchant_dashboard' as ViewMode },
    { id: 'merchant_settings', label: 'Settings', icon: 'settings', view: 'merchant_dashboard' as ViewMode },
  ];

  return (
    <aside className="w-64 bg-[#0b1120] border-r border-slate-800 flex flex-col shrink-0 min-h-[calc(100vh-6rem)]">
      {/* Merchant Branding Header */}
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-lg shadow-sm">
            M
          </div>
          <div>
            <h1 className="font-bold text-white text-base leading-tight">Merchant Portal</h1>
            <p className="text-xs text-slate-400">Professional Suite</p>
          </div>
        </div>

        {/* Primary CTA */}
        <button
          onClick={onOpenNewServiceModal}
          className="w-full mt-5 bg-indigo-600 text-white py-2.5 px-4 rounded-lg font-medium text-sm hover:bg-indigo-500 transition-colors shadow-sm flex items-center justify-center space-x-2"
        >
          <span className="material-symbols-outlined text-sm">add</span>
          <span>Add New Service</span>
        </button>
      </div>

      {/* Main Nav Items */}
      <div className="p-4 flex-1">
        <p className="px-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2">
          Management
        </p>
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive =
              (item.id === 'merchant_dashboard' && currentView === 'merchant_dashboard') ||
              (item.id === 'merchant_schedule' && currentView === 'merchant_schedule');

            return (
              <li key={item.id}>
                <button
                  onClick={() => onNavigate(item.view)}
                  className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                    isActive
                      ? 'bg-indigo-950/60 text-indigo-400 border border-indigo-800/40 font-semibold'
                      : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-[20px] ${
                      isActive ? 'text-indigo-400' : 'text-slate-500'
                    }`}
                  >
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Footer Nav */}
      <div className="p-4 border-t border-slate-800 space-y-1">
        <button
          onClick={() => alert('ProService 24/7 Merchant Support: support@proservice.com')}
          className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:bg-slate-800/60 hover:text-slate-200 transition-colors"
        >
          <span className="material-symbols-outlined text-[20px] text-slate-500">help</span>
          <span>Help Center</span>
        </button>
        <button
          onClick={() => onNavigate('marketplace')}
          className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm text-rose-400 hover:bg-rose-950/30 transition-colors"
        >
          <span className="material-symbols-outlined text-[20px]">logout</span>
          <span>Exit to Marketplace</span>
        </button>
      </div>
    </aside>
  );
};
