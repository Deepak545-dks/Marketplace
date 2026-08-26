import React, { useState } from 'react';
import { Merchant, ServiceItem, ViewMode } from '../../types';
import { MOCK_REVIEWS } from '../../data/mockData';

interface MerchantProfileViewProps {
  merchant: Merchant;
  onSelectService: (service: ServiceItem) => void;
  onBookService: (service: ServiceItem) => void;
  onNavigate: (view: ViewMode) => void;
}

export const MerchantProfileView: React.FC<MerchantProfileViewProps> = ({
  merchant,
  onSelectService,
  onBookService,
  onNavigate
}) => {
  const [activeTab, setActiveTab] = useState<'services' | 'reviews' | 'gallery' | 'about'>('services');

  return (
    <div className="w-full flex-1 flex flex-col bg-[#030712]">
      {/* Hero Cover Banner */}
      <div className="relative h-64 md:h-80 w-full overflow-hidden bg-[#0f172a]">
        <img
          src={merchant.coverImage}
          alt={merchant.name}
          className="w-full h-full object-cover opacity-80"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-black/40 to-transparent" />
      </div>

      {/* Main Container */}
      <div className="max-w-[1280px] mx-auto px-6 w-full pb-16">
        {/* Merchant Header Overlay */}
        <div className="relative -mt-16 md:-mt-20 mb-8 bg-[#0f172a] rounded-2xl border border-slate-800 p-6 md:p-8 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            {/* Logo */}
            <div className="w-24 h-24 md:w-28 md:h-28 rounded-2xl border-4 border-slate-800 shadow-md overflow-hidden bg-slate-900 shrink-0">
              <img
                src={merchant.logo}
                alt={merchant.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Info */}
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                  {merchant.name}
                </h1>
                {merchant.isVerified && (
                  <span className="inline-flex items-center gap-1 bg-emerald-950/60 text-emerald-400 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-emerald-800/40">
                    <span className="material-symbols-outlined text-[14px]">verified</span>
                    Verified
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-sm text-slate-400">
                <div className="flex items-center space-x-1">
                  <span className="material-symbols-outlined text-amber-400 text-sm fill-1">star</span>
                  <span className="font-bold text-white">{merchant.rating}</span>
                  <span className="text-slate-400">({merchant.reviewsCount} Reviews)</span>
                </div>
                <span className="text-slate-600">•</span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs text-slate-400">location_on</span>
                  {merchant.location}
                </span>
                <span className="text-slate-600">•</span>
                <span className="text-emerald-400 font-medium flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  Open Today
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3 self-stretch sm:self-auto">
            <button
              onClick={() => alert(`Direct message channel opened with ${merchant.name}`)}
              className="flex-1 sm:flex-none border border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800 font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">chat</span>
              Message
            </button>
            <button
              onClick={() => {
                if (merchant.services[0]) onBookService(merchant.services[0]);
              }}
              className="flex-1 sm:flex-none bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm px-6 py-2.5 rounded-xl transition-colors shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">event</span>
              Book Now
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="border-b border-slate-800 mb-8 flex space-x-8 text-base font-medium">
          <button
            onClick={() => setActiveTab('services')}
            className={`pb-3 transition-colors ${
              activeTab === 'services'
                ? 'text-indigo-400 border-b-2 border-indigo-500 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Services ({merchant.services.length})
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`pb-3 transition-colors ${
              activeTab === 'reviews'
                ? 'text-indigo-400 border-b-2 border-indigo-500 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Reviews ({merchant.reviewsCount})
          </button>
          <button
            onClick={() => setActiveTab('gallery')}
            className={`pb-3 transition-colors ${
              activeTab === 'gallery'
                ? 'text-indigo-400 border-b-2 border-indigo-500 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Gallery
          </button>
          <button
            onClick={() => setActiveTab('about')}
            className={`pb-3 transition-colors ${
              activeTab === 'about'
                ? 'text-indigo-400 border-b-2 border-indigo-500 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            About
          </button>
        </div>

        {/* Content Layout (Main column + Right Sidebar) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Tab Content */}
          <div className="lg:col-span-2 space-y-8">
            {activeTab === 'services' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-6">Popular Services</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {merchant.services.map((service, index) => {
                    const isWide = index === 2; // Move-in / Move-out card matches the wide mockup card
                    return (
                      <div
                        key={service.id}
                        className={`bg-[#0f172a] rounded-xl border border-slate-800 overflow-hidden shadow-md hover:border-indigo-500/50 hover:shadow-xl transition-all flex flex-col group cursor-pointer ${
                          isWide ? 'md:col-span-2 md:flex-row' : ''
                        }`}
                        onClick={() => onSelectService(service)}
                      >
                        <div
                          className={`overflow-hidden relative ${
                            isWide ? 'md:w-5/12 h-52 md:h-auto' : 'h-48 w-full'
                          }`}
                        >
                          <img
                            src={service.image}
                            alt={service.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        <div className="p-5 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start mb-2">
                              <h3 className="font-bold text-base text-white group-hover:text-indigo-400 transition-colors">
                                {service.title}
                              </h3>
                              <span className="font-extrabold text-indigo-400 text-base whitespace-nowrap ml-2">
                                {service.currency}{service.price}+
                              </span>
                            </div>

                            <p className="text-xs text-slate-400 mb-2">{service.duration}</p>
                            <p className="text-sm text-slate-300 line-clamp-3 mb-4 leading-relaxed">
                              {service.description}
                            </p>
                          </div>

                          <div className="flex justify-end pt-3 border-t border-slate-800">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onBookService(service);
                              }}
                              className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold py-2 px-4 rounded-lg transition-colors shadow-xs"
                            >
                              {isWide ? 'Request Quote' : 'Book'}
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center mb-2">
                  <h2 className="text-xl font-bold text-white">Customer Reviews</h2>
                  <div className="flex items-center gap-1 text-sm font-bold text-white">
                    <span className="material-symbols-outlined text-amber-400 fill-1 text-base">star</span>
                    <span>4.9 out of 5</span>
                  </div>
                </div>

                {MOCK_REVIEWS.map((rev) => (
                  <div
                    key={rev.id}
                    className="bg-[#0f172a] p-5 rounded-xl border border-slate-800 shadow-xs"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-950/70 border border-indigo-800/40 text-indigo-400 font-bold text-xs flex items-center justify-center">
                          {rev.authorInitials}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white">{rev.authorName}</p>
                          <p className="text-xs text-slate-400">{rev.date}</p>
                        </div>
                      </div>
                      <div className="flex text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span key={i} className="material-symbols-outlined text-xs fill-1">
                            star
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">{rev.comment}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'gallery' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-4">Past Work &amp; Portfolio</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {merchant.services.map((srv) => (
                    <div key={srv.id} className="h-44 rounded-xl overflow-hidden shadow-md border border-slate-800">
                      <img
                        src={srv.image}
                        alt={srv.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'about' && (
              <div className="bg-[#0f172a] p-6 rounded-xl border border-slate-800 space-y-4 shadow-md">
                <h2 className="text-xl font-bold text-white">About {merchant.name}</h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {merchant.description}
                </p>
                <div className="pt-4 border-t border-slate-800 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-xs text-slate-400 block">Business Registration</span>
                    <span className="font-medium text-white">Licensed &amp; Bonded LLC</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block">Insurance Coverage</span>
                    <span className="font-medium text-white">$2,000,000 General Liability</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar: Business Info & Map */}
          <div className="space-y-6">
            {/* Business Hours & Contact */}
            <div className="bg-[#0f172a] p-6 rounded-xl border border-slate-800 shadow-md">
              <h3 className="font-bold text-base text-white mb-4">Business Info</h3>

              <div className="space-y-3 text-sm mb-6">
                <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                  <span className="text-slate-400">Mon - Fri</span>
                  <span className="font-medium text-white">{merchant.operatingHours.weekdays}</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                  <span className="text-slate-400">Saturday</span>
                  <span className="font-medium text-white">{merchant.operatingHours.saturday}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Sunday</span>
                  <span className="font-medium text-rose-400">{merchant.operatingHours.sunday}</span>
                </div>
              </div>

              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 mb-3">Contact</h4>
              <div className="space-y-2 text-sm text-slate-300">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm text-indigo-400">call</span>
                  <span>{merchant.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm text-indigo-400">mail</span>
                  <span>{merchant.email}</span>
                </div>
              </div>
            </div>

            {/* Service Area Card */}
            <div className="bg-[#0f172a] p-6 rounded-xl border border-slate-800 shadow-md">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-base text-white">Service Area</h3>
                <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-800/40 px-2 py-0.5 rounded">
                  {merchant.radiusMiles} mi radius
                </span>
              </div>
              <p className="text-xs text-slate-400 mb-3">Serving Greater Seattle Area</p>

              {/* Map Preview */}
              <div className="h-44 rounded-lg overflow-hidden border border-slate-700 relative">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQwj4Nh3YiZHloMt7Fj28kzqtJuYdMuWz_o7Abc8R45Ujh1kZxeYaF9JxOpD_r0H0ZDXsvhWMtxMfwixlHZwVH-M2M3JlnIt5IotwLocrp-_GPJbdq2dDylvOE4_m1Q1MA5lV0foviaNPrr1zEYMb70LBRLMRc5a2Kx_8V8igJoh4QP8g_RRcsWvZ31Bk145xOiuh7LWM6O1GHB5wI6B4OAv8t9WBaDruFQT1tvyEo9nICPlmnUB8S"
                  alt="Service Area Map"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-indigo-950/20 pointer-events-none" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-lg animate-pulse">
                  <span className="material-symbols-outlined text-sm">location_on</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
