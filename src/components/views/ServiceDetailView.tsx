import React, { useState } from 'react';
import { ServiceItem, ViewMode } from '../../types';
import { MOCK_REVIEWS } from '../../data/mockData';

interface ServiceDetailViewProps {
  service: ServiceItem;
  onBookService: (service: ServiceItem, selectedDate: string, selectedTime: string) => void;
  onNavigate: (view: ViewMode) => void;
}

export const ServiceDetailView: React.FC<ServiceDetailViewProps> = ({
  service,
  onBookService,
  onNavigate
}) => {
  const dateOptions = [
    { label: 'TODAY', day: '15', full: 'Oct 15, 2024' },
    { label: 'THU', day: '16', full: 'Oct 16, 2024' },
    { label: 'FRI', day: '17', full: 'Oct 17, 2024' },
    { label: 'SAT', day: '18', full: 'Oct 18, 2024' },
    { label: 'SUN', day: '19', full: 'Oct 19, 2024' },
    { label: 'MON', day: '20', full: 'Oct 20, 2024' },
  ];

  const timeOptions = [
    '10:00 AM',
    '01:00 PM',
    '04:00 PM',
    '06:00 PM'
  ];

  const [selectedDateIdx, setSelectedDateIdx] = useState(0);
  const [selectedTime, setSelectedTime] = useState('10:00 AM');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const handleBook = () => {
    const chosenDate = dateOptions[selectedDateIdx].full;
    onBookService(service, chosenDate, selectedTime);
  };

  return (
    <main className="max-w-[1280px] mx-auto px-6 py-8 flex-1 w-full">
      {/* Breadcrumbs */}
      <nav className="flex items-center space-x-2 text-sm text-slate-400 mb-6">
        <button onClick={() => onNavigate('categories')} className="hover:text-indigo-400 transition-colors">
          Categories
        </button>
        <span className="material-symbols-outlined text-xs text-slate-600">chevron_right</span>
        <button onClick={() => onNavigate('categories')} className="hover:text-indigo-400 transition-colors">
          {service.category}
        </button>
        <span className="material-symbols-outlined text-xs text-slate-600">chevron_right</span>
        <span className="text-white font-medium truncate max-w-xs">{service.title}</span>
      </nav>

      {/* Bento Image Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 h-80 md:h-96">
        {/* Main Big Photo */}
        <div
          onClick={() => setLightboxOpen(true)}
          className="md:col-span-2 rounded-2xl overflow-hidden relative shadow-md group cursor-pointer border border-slate-800"
        >
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 left-4 bg-[#090d16]/90 backdrop-blur-xs px-3 py-1 rounded-full text-xs font-bold text-emerald-400 shadow-xs flex items-center gap-1.5 border border-slate-700">
            <span className="material-symbols-outlined text-[16px]">verified</span>
            Pro Verified Listing
          </div>
        </div>

        {/* 2 Side Stacked Photos */}
        <div className="hidden md:grid grid-rows-2 gap-4">
          <div
            onClick={() => setLightboxOpen(true)}
            className="rounded-2xl overflow-hidden shadow-md group cursor-pointer border border-slate-800"
          >
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7q6mPmg_SxSSUApboil_1iMKhVWqrCBG50m6tN6-yOIfpDYNhIZNZkmhnr-ijPuUXcRbk2L9nvVyeFcWIvWRMcuO97nWGKu3aj6pmcmKhQDEngsAYDfHqhXKHEDPdkAGG2C8goFE00q4kZx5HC8ceMuUHbe7icO3xuzwTxFuzrCJQQyb-bNoQxqod4gIhi1aTYzYFrc0M9nfyjq_nnX_AAIdpG5aYq7oG4mmLO3VWPC2xAgiOZ4ww"
              alt="Detail view 1"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              referrerPolicy="no-referrer"
            />
          </div>
          <div
            onClick={() => setLightboxOpen(true)}
            className="rounded-2xl overflow-hidden shadow-md group cursor-pointer relative border border-slate-800"
          >
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYgxxJaV305A6AtL6UE1mLYWjs4dz9LCk2cy43TiavEt7n3aDinr12nxjJ0q8PK3BwefMgzhV5FhpzNT_jR6a3jSBKajfrQAClcXjpwQyCD4bb5zBG5PqcxkXjjcx-xCJFbXZJJT0q4M5qnbiE6KmPKXtZalbkUSSH1L0DCaPrgH4kDv1y44GthJ3U5RxII8fl8IOPFxjb1qR5JuZAX59WmnTUVeq-2F4ylMJfPDKfdAf2m6kLkWnT"
              alt="Detail view 2"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white font-bold text-sm backdrop-blur-2xs">
              +5 photos
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Left Details & Right Booking Sticky Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column (Details) */}
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-3">
              {service.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-400">
              <div className="flex items-center space-x-1">
                <span className="material-symbols-outlined text-amber-400 text-sm fill-1">star</span>
                <span className="font-bold text-white">{service.rating}</span>
                <span className="text-slate-400">({service.reviewsCount} reviews)</span>
              </div>
              <span className="text-slate-600">•</span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-sm text-slate-400">location_on</span>
                {service.location}
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-emerald-400 font-medium flex items-center gap-1">
                <span className="material-symbols-outlined text-xs">schedule</span>
                {service.availabilityText}
              </span>
            </div>
          </div>

          {/* Merchant Summary Card */}
          <div
            onClick={() => onNavigate('merchant_profile')}
            className="bg-[#0f172a] p-4 rounded-xl border border-slate-800 shadow-md flex items-center justify-between hover:border-indigo-500/50 transition-all cursor-pointer group"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-800 border border-slate-700 shrink-0">
                <img
                  src={service.merchantAvatar}
                  alt={service.merchantName}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h2 className="font-bold text-sm text-white group-hover:text-indigo-400 transition-colors">
                    {service.merchantName}
                  </h2>
                  <span className="material-symbols-outlined text-emerald-400 text-sm">verified</span>
                </div>
                <p className="text-xs text-slate-400">Premium Home Services • 5+ Years on ProService</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-slate-400 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all">
              chevron_right
            </span>
          </div>

          {/* About this service */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white">About this Service</h2>
            <p className="text-slate-300 leading-relaxed text-sm">
              {service.description} Our vetted team arrives fully equipped with commercial-grade HEPA filtration vacuum systems, non-toxic hospital-grade sanitizers, and specialty tools to ensure every square inch of your home is immaculate.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {(service.features || [
                'Kitchen Deep Clean & Degreasing',
                'Bathroom Sanitization & Tile Scrub',
                'Dusting, Baseboards & Ceiling Fans',
                'Hard Floor Mopping & Polishing'
              ]).map((feat, idx) => (
                <div key={idx} className="flex items-center space-x-2 text-sm text-slate-200 bg-[#0f172a] p-3 rounded-lg border border-slate-800">
                  <span className="material-symbols-outlined text-emerald-400 text-base">check_circle</span>
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews Section */}
          <div className="space-y-4 pt-4 border-t border-slate-800">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-white">Customer Reviews</h2>
              <button
                onClick={() => onNavigate('merchant_profile')}
                className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 hover:underline"
              >
                View all reviews
              </button>
            </div>

            <div className="space-y-3">
              {MOCK_REVIEWS.slice(0, 2).map((rev) => (
                <div key={rev.id} className="bg-[#0f172a] p-4 rounded-xl border border-slate-800 shadow-xs">
                  <div className="flex justify-between items-center mb-1">
                    <div className="flex items-center space-x-2">
                      <div className="w-7 h-7 rounded-full bg-indigo-950/70 border border-indigo-800/40 text-indigo-400 font-bold text-xs flex items-center justify-center">
                        {rev.authorInitials}
                      </div>
                      <span className="text-xs font-bold text-white">{rev.authorName}</span>
                    </div>
                    <span className="text-[11px] text-slate-400">{rev.date}</span>
                  </div>
                  <div className="flex text-amber-400 mb-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-xs fill-1">star</span>
                    ))}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{rev.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Sticky Booking Widget */}
        <div>
          <div className="bg-[#0f172a] p-6 rounded-2xl border border-slate-800 shadow-2xl sticky top-24 space-y-6">
            <div className="flex justify-between items-baseline pb-4 border-b border-slate-800">
              <div>
                <span className="text-2xl font-black text-white">
                  {service.currency}{service.price}
                </span>
                <span className="text-xs text-slate-400 ml-1">
                  {service.priceType === 'starting' ? 'starting price' : 'fixed total'}
                </span>
              </div>
              <span className="text-xs font-medium text-slate-300 bg-slate-800 px-2.5 py-1 rounded-full border border-slate-700">
                {service.duration}
              </span>
            </div>

            {/* Select Date */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-200">
                  Select Date
                </label>
                <span className="text-xs text-indigo-400 font-semibold">
                  {dateOptions[selectedDateIdx].full}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {dateOptions.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedDateIdx(idx)}
                    className={`py-2 px-1 rounded-xl text-center border transition-all ${
                      selectedDateIdx === idx
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                        : 'border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span className="block text-[10px] font-bold opacity-80">{item.label}</span>
                    <span className="block text-base font-extrabold">{item.day}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Select Time */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-200 mb-2">
                Select Time Slot
              </label>
              <div className="grid grid-cols-2 gap-2">
                {timeOptions.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-all flex items-center justify-center gap-1.5 ${
                      selectedTime === time
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                        : 'border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span className="material-symbols-outlined text-xs">schedule</span>
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Estimate Summary */}
            <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl space-y-1.5 text-xs text-slate-400">
              <div className="flex justify-between">
                <span>Estimated Duration</span>
                <span className="font-semibold text-white">{service.duration}</span>
              </div>
              <div className="flex justify-between">
                <span>Free Cancellation</span>
                <span className="font-semibold text-emerald-400">Up to 24h prior</span>
              </div>
            </div>

            {/* Book CTA */}
            <button
              onClick={handleBook}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 text-sm"
            >
              <span>Book Service</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full bg-[#0f172a] border border-slate-700 rounded-2xl overflow-hidden p-4 shadow-2xl relative"
          >
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-6 right-6 w-9 h-9 rounded-full bg-slate-800/80 text-white flex items-center justify-center hover:bg-slate-700 transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <img
              src={service.image}
              alt="Full preview"
              className="w-full max-h-[70vh] object-contain rounded-xl"
              referrerPolicy="no-referrer"
            />
            <div className="mt-3 flex justify-between items-center text-sm font-semibold text-white">
              <span>{service.title} - High Resolution Preview</span>
              <span className="text-indigo-400">{service.merchantName}</span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
