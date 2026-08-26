import React, { useState } from 'react';
import { Booking, ServiceItem, ViewMode } from '../../types';

interface CustomerAccountViewProps {
  bookings: Booking[];
  onNavigate: (view: ViewMode) => void;
  onSelectService: (service: ServiceItem) => void;
}

export const CustomerAccountView: React.FC<CustomerAccountViewProps> = ({
  bookings,
  onNavigate
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'bookings' | 'history' | 'favorites' | 'settings'>('overview');
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  return (
    <main className="max-w-[1280px] mx-auto px-6 py-8 flex-1 w-full">
      {/* Top Welcome Banner */}
      <div className="bg-[#0f172a] rounded-2xl border border-slate-800 p-6 md:p-8 shadow-md mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-indigo-500 shadow-md shrink-0">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuChPMhIwuzlLv_UC4mP8XwrhF-Rkf2MU9FvCwYN4Qypjgp4o8DzY95jtV4dm40XTttBclPI8PG8llT0BWkoStiHdmljxahY6sZSOSRZJdWnyqaSCGpXyYvq9RiDmodopk8mHSzTVeVHdBjer-Y9NgyJ08_pbvt08FaC61LRJIzGwyfVIU3UJVAHoMw7OFdqckbx_DdjR61d38lqxn9LbABpPgmXJTIc9pT-q2Ikytao7ouXmGcIbB0R"
              alt="Alex Morgan"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-extrabold text-white tracking-tight">
                Welcome back, Alex
              </h1>
              <span className="bg-emerald-950/60 text-emerald-400 border border-emerald-800/40 text-xs font-bold px-2.5 py-0.5 rounded-full">
                Pro Member
              </span>
            </div>
            <p className="text-sm text-slate-400 mt-0.5">
              Manage your appointments, track services, and update your preferences.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => onNavigate('categories')}
            className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold py-2.5 px-5 rounded-xl transition-all shadow-lg shadow-indigo-600/30 flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-sm">search</span>
            Find Services
          </button>
        </div>
      </div>

      {/* Grid: Left Navigation Sidebar & Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Navigation Sidebar */}
        <div className="space-y-4">
          <div className="bg-[#0f172a] rounded-xl border border-slate-800 p-3 shadow-md space-y-1">
            {[
              { id: 'overview', label: 'Profile Overview', icon: 'person' },
              { id: 'bookings', label: 'My Bookings', icon: 'calendar_month', badge: bookings.length },
              { id: 'history', label: 'Activity History', icon: 'history' },
              { id: 'favorites', label: 'Saved Merchants', icon: 'favorite' },
              { id: 'settings', label: 'Account Settings', icon: 'tune' },
            ].map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm transition-colors ${
                    isActive
                      ? 'bg-indigo-950/60 text-indigo-400 font-bold border border-indigo-800/40'
                      : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span
                      className={`material-symbols-outlined text-[20px] ${
                        isActive ? 'text-indigo-400' : 'text-slate-500'
                      }`}
                    >
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </div>
                  {item.badge !== undefined && (
                    <span className="bg-indigo-600 text-white text-[11px] font-bold px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Guarantee banner */}
          <div className="bg-indigo-950/30 border border-indigo-800/40 rounded-xl p-4 text-xs text-slate-400">
            <div className="flex items-center gap-2 font-bold text-indigo-400 mb-1">
              <span className="material-symbols-outlined text-sm">verified_user</span>
              ProService Protection
            </div>
            <p className="leading-relaxed">
              Every job is covered by our $1,000,000 satisfaction guarantee and safe payment escrow.
            </p>
          </div>
        </div>

        {/* Right Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Active Bookings List */}
          <div className="bg-[#0f172a] rounded-xl border border-slate-800 p-6 shadow-md">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-white">Active &amp; Upcoming Services</h2>
              <span className="text-xs text-slate-400">Live status tracking</span>
            </div>

            <div className="space-y-4">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="border border-slate-800/80 rounded-xl p-4 hover:border-indigo-500 transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900/60"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-indigo-950/70 text-indigo-400 border border-indigo-800/40 flex items-center justify-center font-bold shrink-0">
                      <span className="material-symbols-outlined text-2xl">home_repair_service</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-sm text-white">{booking.serviceTitle}</h3>
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                            booking.status === 'Confirmed'
                              ? 'bg-emerald-950/60 text-emerald-400 border-emerald-800/40'
                              : 'bg-amber-950/60 text-amber-400 border-amber-800/40'
                          }`}
                        >
                          {booking.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Provider: <span className="font-medium text-white">{booking.merchantName}</span>
                      </p>
                      <div className="flex items-center space-x-3 text-xs text-slate-400 mt-2">
                        <span className="flex items-center gap-1 text-slate-300">
                          <span className="material-symbols-outlined text-xs text-indigo-400">schedule</span>
                          {booking.date} at {booking.timeSlot}
                        </span>
                        <span>•</span>
                        <span className="font-bold text-indigo-400">${booking.amount}.00</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex sm:flex-col gap-2 w-full sm:w-auto">
                    <button
                      onClick={() => alert(`Reschedule request sent for ${booking.id}`)}
                      className="flex-1 sm:flex-none border border-slate-700 text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-slate-800 text-slate-200 transition-colors"
                    >
                      Reschedule
                    </button>
                    <button
                      onClick={() => setReviewModalOpen(true)}
                      className="flex-1 sm:flex-none bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-sm transition-colors"
                    >
                      Review Pro
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Account Information */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-[#0f172a] rounded-xl border border-slate-800 p-6 shadow-md">
              <h3 className="font-bold text-sm text-white mb-4">Saved Service Addresses</h3>
              <div className="space-y-3 text-xs text-slate-400">
                <div className="p-3 rounded-lg border border-slate-800 bg-slate-900/70">
                  <div className="font-bold text-white flex items-center gap-1.5 mb-0.5">
                    <span className="material-symbols-outlined text-sm text-indigo-400">home</span>
                    Primary Residence (Home)
                  </div>
                  <p>123 Corporate Blvd, Suite 400, Seattle, WA 98101</p>
                </div>
                <div className="p-3 rounded-lg border border-slate-800 bg-slate-900/40">
                  <div className="font-bold text-white flex items-center gap-1.5 mb-0.5">
                    <span className="material-symbols-outlined text-sm text-slate-400">business</span>
                    Downtown Office
                  </div>
                  <p>456 Queen Anne Ave N, Seattle, WA 98109</p>
                </div>
              </div>
            </div>

            <div className="bg-[#0f172a] rounded-xl border border-slate-800 p-6 shadow-md">
              <h3 className="font-bold text-sm text-white mb-4">Payment Methods</h3>
              <div className="space-y-3 text-xs text-slate-400">
                <div className="p-3 rounded-lg border border-slate-800 bg-slate-900/70 flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <span className="material-symbols-outlined text-2xl text-indigo-400">credit_card</span>
                    <div>
                      <div className="font-bold text-white">Visa ending in 4242</div>
                      <div className="text-[11px] text-slate-400">Expires 12/28 • Default</div>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-emerald-400 text-base">check_circle</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Review Modal */}
      {reviewModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-[#0f172a] rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-800 text-white">
            <h3 className="text-lg font-bold text-white mb-1">Rate your experience</h3>
            <p className="text-xs text-slate-400 mb-4">
              Your honest feedback helps maintain the highest standards on ProService.
            </p>

            <div className="flex justify-center space-x-2 my-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setReviewRating(star)}
                  className="text-3xl text-amber-400 transition-transform hover:scale-110"
                >
                  <span className={`material-symbols-outlined text-3xl ${star <= reviewRating ? 'fill-1' : ''}`}>
                    star
                  </span>
                </button>
              ))}
            </div>

            <textarea
              rows={3}
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              placeholder="Tell others what you loved about the service..."
              className="w-full p-3 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none mb-4"
            />

            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setReviewModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-800 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  alert('Thank you! Your verified review has been published.');
                  setReviewModalOpen(false);
                }}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 text-xs font-bold rounded-lg shadow-md transition-colors"
              >
                Submit Review
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
