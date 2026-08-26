import React from 'react';
import { ViewMode } from '../../types';

interface FooterProps {
  onNavigate?: (view: ViewMode) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#070b14] border-t border-slate-800/80 py-12 mt-auto w-full text-slate-400">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-3">
            <span className="text-xl font-black text-white">
              <span className="text-indigo-400">Pro</span>Service
            </span>
            <p className="text-sm text-slate-400 leading-relaxed">
              Connecting customers with verified, top-rated local professionals for home cleaning, repairs, grooming, and consulting.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-sm text-slate-100 mb-3 uppercase tracking-wider text-[12px]">
              Marketplace
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <button
                  onClick={() => onNavigate?.('categories')}
                  className="hover:text-indigo-400 transition-colors"
                >
                  Home Cleaning
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate?.('categories')}
                  className="hover:text-indigo-400 transition-colors"
                >
                  Plumbing Repairs
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate?.('categories')}
                  className="hover:text-indigo-400 transition-colors"
                >
                  AC Maintenance
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate?.('categories')}
                  className="hover:text-indigo-400 transition-colors"
                >
                  Browse All Categories
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm text-slate-100 mb-3 uppercase tracking-wider text-[12px]">
              For Merchants
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <button
                  onClick={() => onNavigate?.('merchant_onboarding')}
                  className="hover:text-indigo-400 transition-colors"
                >
                  Become a Partner
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate?.('merchant_dashboard')}
                  className="hover:text-indigo-400 transition-colors"
                >
                  Merchant Portal
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate?.('merchant_schedule')}
                  className="hover:text-indigo-400 transition-colors"
                >
                  Schedule Manager
                </button>
              </li>
              <li>
                <span className="text-slate-500">Merchant Guidelines</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm text-slate-100 mb-3 uppercase tracking-wider text-[12px]">
              Trust & Support
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <span className="text-slate-400">ProService Guarantee</span>
              </li>
              <li>
                <span className="text-slate-400">Identity Verification</span>
              </li>
              <li>
                <span className="text-slate-400">Help & Support 24/7</span>
              </li>
              <li>
                <span className="text-slate-400">Terms of Service</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row justify-between items-center text-sm text-slate-500 gap-4">
          <p>© 2024 ProService Marketplace. All professional rights reserved.</p>
          <div className="flex space-x-6 text-sm text-slate-500">
            <a href="#about" className="hover:text-indigo-400 transition-colors">About Us</a>
            <a href="#terms" className="hover:text-indigo-400 transition-colors">Terms of Service</a>
            <a href="#privacy" className="hover:text-indigo-400 transition-colors">Privacy Policy</a>
            <a href="#contact" className="hover:text-indigo-400 transition-colors">Contact Support</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
