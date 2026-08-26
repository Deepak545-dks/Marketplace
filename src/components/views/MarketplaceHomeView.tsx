import React, { useState } from 'react';
import { ServiceItem, ViewMode } from '../../types';
import { CATEGORIES } from '../../data/mockData';

interface MarketplaceHomeViewProps {
  services: ServiceItem[];
  onSelectService: (service: ServiceItem) => void;
  onBookNow: (service: ServiceItem) => void;
  onNavigate: (view: ViewMode) => void;
}

export const MarketplaceHomeView: React.FC<MarketplaceHomeViewProps> = ({
  services,
  onSelectService,
  onBookNow,
  onNavigate
}) => {
  const [serviceQuery, setServiceQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('Seattle, WA');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate('categories');
  };

  return (
    <div className="w-full flex-1 flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#090d16] via-[#0f172a] to-[#090d16] text-white border-b border-slate-800/80">
        {/* Background Image with Dark Gradient Wash */}
        <div className="absolute inset-0 z-0 opacity-20 mix-blend-luminosity">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9Qxtxy1aALtbuHsik-OkqBZV1FjVbam7XmeiuDl5WBTNAT-GF0IGnhagCamuIqHZ8I6e3grA51rjW9q9wCdH1u4SsfD6vTwCXMnILm36RwIt7wgKrLQWjka-hZYc1MojsvTCYO1yNTzGFe_VUe8nHh9OlkMsTrJsFsPH1lMpXxZrDFNzX3uTy36G-5SVDfVnGaiwICyDkpalPUQCBXxpgPvrbBRPjwthy-gGGS84RiQIDo0oW9lgQ"
            alt="ProService Professionals"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-6 py-20 lg:py-28 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/70 backdrop-blur-md border border-indigo-500/30 text-xs font-semibold text-emerald-400 mb-6 shadow-sm">
            <span className="material-symbols-outlined text-xs">verified</span>
            Over 25,000+ Verified Service Pros Ready Today
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white max-w-4xl leading-tight mb-6">
            Find trusted services near you
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl leading-relaxed mb-10">
            Connect with top-rated professionals for cleaning, repair, grooming, and more. Instant booking, guaranteed quality.
          </p>

          {/* Floating Search Bar Card */}
          <form
            onSubmit={handleSearchSubmit}
            className="w-full max-w-3xl bg-[#0f172a]/95 p-3 md:p-4 rounded-2xl shadow-2xl border border-slate-700/80 flex flex-col md:flex-row gap-3 text-slate-100 backdrop-blur-md"
          >
            {/* Service Input */}
            <div className="flex-1 flex items-center px-3 py-2 bg-slate-900/90 rounded-xl border border-slate-800 focus-within:border-indigo-500 transition-all">
              <span className="material-symbols-outlined text-slate-400 mr-2">search</span>
              <input
                type="text"
                value={serviceQuery}
                onChange={(e) => setServiceQuery(e.target.value)}
                placeholder="What service do you need? (e.g. Deep Clean, AC Repair)"
                className="w-full bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
              />
            </div>

            {/* Location Input */}
            <div className="w-full md:w-60 flex items-center px-3 py-2 bg-slate-900/90 rounded-xl border border-slate-800 focus-within:border-indigo-500 transition-all">
              <span className="material-symbols-outlined text-slate-400 mr-2">location_on</span>
              <input
                type="text"
                value={locationQuery}
                onChange={(e) => setLocationQuery(e.target.value)}
                placeholder="Zip code or neighborhood"
                className="w-full bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
              />
            </div>

            {/* Search Submit Button */}
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-8 py-3 rounded-xl transition-colors shadow-lg shadow-indigo-600/30 text-sm whitespace-nowrap flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">search</span>
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Explore Categories Bento Grid */}
      <section className="max-w-[1280px] mx-auto px-6 py-16 w-full">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Explore Categories
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Browse top verified service sectors and book vetted specialists.
            </p>
          </div>
          <button
            onClick={() => onNavigate('categories')}
            className="text-sm font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
          >
            View all categories
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              onClick={() => onNavigate('categories')}
              className="bg-[#0f172a] p-5 rounded-xl border border-slate-800 hover:border-indigo-500/60 hover:shadow-lg hover:shadow-indigo-500/10 transition-all cursor-pointer group flex flex-col items-center text-center"
            >
              <div className="w-14 h-14 rounded-2xl bg-indigo-950/60 text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors flex items-center justify-center mb-3 border border-indigo-800/30">
                <span className="material-symbols-outlined text-[28px]">{cat.icon}</span>
              </div>
              <h3 className="font-bold text-sm text-white group-hover:text-indigo-400 transition-colors mb-1">
                {cat.name}
              </h3>
              <span className="text-xs text-slate-400">{cat.count}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Services Grid */}
      <section className="bg-[#070b14] border-y border-slate-800/80 py-16 w-full">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="flex justify-between items-end mb-8">
            <div>
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
                Top Rated Today
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight mt-1">
                Featured Verified Services
              </h2>
            </div>
            <button
              onClick={() => onNavigate('categories')}
              className="text-sm font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
            >
              See all in Seattle
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.slice(0, 4).map((service) => (
              <div
                key={service.id}
                onClick={() => onSelectService(service)}
                className="bg-[#0f172a] rounded-xl border border-slate-800 overflow-hidden shadow-md hover:shadow-xl hover:border-indigo-500/50 transition-all group cursor-pointer flex flex-col"
              >
                <div className="h-44 w-full overflow-hidden relative">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 bg-[#090d16]/90 backdrop-blur-xs px-2.5 py-0.5 rounded-full text-xs font-bold text-white shadow-xs border border-slate-700">
                    {service.currency}{service.price}
                    {service.priceType === 'hourly' && '/hr'}
                    {service.priceType === 'starting' && '+'}
                  </div>
                  <div className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-xs text-white px-2 py-0.5 rounded text-[11px] font-medium flex items-center gap-1 border border-white/10">
                    <span className="material-symbols-outlined text-xs text-emerald-400">verified</span>
                    {service.merchantName}
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-sm text-white group-hover:text-indigo-400 transition-colors line-clamp-1 mb-1.5">
                      {service.title}
                    </h3>
                    <div className="flex items-center space-x-1 text-xs mb-3">
                      <span className="material-symbols-outlined text-amber-400 text-sm fill-1">
                        star
                      </span>
                      <span className="font-bold text-white">{service.rating}</span>
                      <span className="text-slate-400">({service.reviewsCount})</span>
                      <span className="text-slate-600">•</span>
                      <span className="text-slate-400">{service.duration}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-800">
                    <span className="text-xs text-emerald-400 font-medium flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                      {service.availabilityText}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onBookNow(service);
                      }}
                      className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold py-1.5 px-3 rounded-md transition-colors shadow-xs"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Guarantee Banner */}
      <section className="max-w-[1280px] mx-auto px-6 py-16 w-full">
        <div className="bg-[#0f172a] rounded-2xl border border-slate-800 p-8 md:p-12 shadow-xl grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-950/70 border border-indigo-800/40 text-indigo-400 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[24px]">verified_user</span>
            </div>
            <div>
              <h3 className="font-bold text-base text-white mb-1">100% Background Checked</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Every merchant undergoes strict identity, license, and background verification before listing.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-950/70 border border-indigo-800/40 text-indigo-400 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[24px]">payments</span>
            </div>
            <div>
              <h3 className="font-bold text-base text-white mb-1">Upfront Honest Pricing</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                No surprise fees or hidden charges. Review clear quotes and approve before any work starts.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-950/70 border border-indigo-800/40 text-indigo-400 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[24px]">thumb_up</span>
            </div>
            <div>
              <h3 className="font-bold text-base text-white mb-1">ProService Guarantee</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                If you are not 100% satisfied with the quality, we will send another pro or refund your booking.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
