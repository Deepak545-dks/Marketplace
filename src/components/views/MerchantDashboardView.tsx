import React, { useState } from 'react';
import { Booking, ViewMode } from '../../types';
import { MerchantSidebar } from '../layout/MerchantSidebar';

interface MerchantDashboardViewProps {
  bookings: Booking[];
  onUpdateBookingStatus: (bookingId: string, status: Booking['status']) => void;
  onNavigate: (view: ViewMode) => void;
  onOpenNewServiceModal: () => void;
}

export const MerchantDashboardView: React.FC<MerchantDashboardViewProps> = ({
  bookings,
  onUpdateBookingStatus,
  onNavigate,
  onOpenNewServiceModal
}) => {
  const [period, setPeriod] = useState<'year' | '6months' | 'month'>('6months');

  // Interactive Checklist
  const [actionItems, setActionItems] = useState([
    { id: 1, text: 'Confirm 2 pending appointments for Oct 25th', done: false },
    { id: 2, text: 'Upload updated commercial liability insurance certificate', done: true },
    { id: 3, text: 'Respond to 5-star review from Arjun K.', done: false },
    { id: 4, text: 'Set holiday schedule for Thanksgiving week', done: false },
  ]);

  const toggleActionItem = (id: number) => {
    setActionItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  return (
    <div className="flex flex-1 w-full min-h-[calc(100vh-6rem)] bg-[#030712]">
      {/* Merchant Sidebar */}
      <MerchantSidebar
        currentView="merchant_dashboard"
        onNavigate={onNavigate}
        onOpenNewServiceModal={onOpenNewServiceModal}
      />

      {/* Main Dashboard Content */}
      <main className="flex-1 p-6 md:p-8 max-w-6xl">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Dashboard Overview
            </h1>
            <p className="text-sm text-slate-400 mt-0.5">
              Welcome back. Here&apos;s what&apos;s happening with your services today.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => alert('Exporting monthly merchant financial report (CSV)...')}
              className="border border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800 text-xs font-semibold py-2 px-3.5 rounded-lg transition-colors flex items-center gap-1.5 shadow-2xs"
            >
              <span className="material-symbols-outlined text-sm">download</span>
              Export Data
            </button>
            <button
              onClick={() => onNavigate('merchant_schedule')}
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold py-2 px-4 rounded-lg transition-colors shadow-lg shadow-indigo-600/30 flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-sm">calendar_add_on</span>
              Schedule View
            </button>
          </div>
        </div>

        {/* 4 Metric Bento Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {/* Card 1: Revenue */}
          <div className="bg-[#0f172a] p-5 rounded-xl border border-slate-800 shadow-md">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-semibold uppercase text-slate-400">Total Revenue</span>
              <span className="w-8 h-8 rounded-lg bg-indigo-950/70 border border-indigo-800/40 text-indigo-400 flex items-center justify-center">
                <span className="material-symbols-outlined text-base">payments</span>
              </span>
            </div>
            <div className="text-2xl font-black text-white mb-1">$45,200</div>
            <div className="flex items-center gap-1 text-xs text-emerald-400 font-medium">
              <span className="material-symbols-outlined text-xs">trending_up</span>
              <span>+12.5% from last month</span>
            </div>
          </div>

          {/* Card 2: Bookings */}
          <div className="bg-[#0f172a] p-5 rounded-xl border border-slate-800 shadow-md">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-semibold uppercase text-slate-400">Upcoming Bookings</span>
              <span className="w-8 h-8 rounded-lg bg-indigo-950/70 border border-indigo-800/40 text-indigo-400 flex items-center justify-center">
                <span className="material-symbols-outlined text-base">calendar_month</span>
              </span>
            </div>
            <div className="text-2xl font-black text-white mb-1">12</div>
            <div className="text-xs text-slate-400 font-medium">3 arriving today</div>
          </div>

          {/* Card 3: Services */}
          <div className="bg-[#0f172a] p-5 rounded-xl border border-slate-800 shadow-md">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-semibold uppercase text-slate-400">Active Services</span>
              <span className="w-8 h-8 rounded-lg bg-indigo-950/70 border border-indigo-800/40 text-indigo-400 flex items-center justify-center">
                <span className="material-symbols-outlined text-base">check_box</span>
              </span>
            </div>
            <div className="text-2xl font-black text-white mb-1">5</div>
            <div className="text-xs text-emerald-400 font-medium">All listings active</div>
          </div>

          {/* Card 4: Rating */}
          <div className="bg-[#0f172a] p-5 rounded-xl border border-slate-800 shadow-md">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-semibold uppercase text-slate-400">Average Rating</span>
              <span className="w-8 h-8 rounded-lg bg-amber-950/60 border border-amber-800/40 text-amber-400 flex items-center justify-center">
                <span className="material-symbols-outlined text-base fill-1">star</span>
              </span>
            </div>
            <div className="text-2xl font-black text-white mb-1">4.9</div>
            <div className="text-xs text-slate-400">Based on 124 reviews</div>
          </div>
        </div>

        {/* 2-Column Analytics & Action Items Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Revenue Chart Box */}
          <div className="lg:col-span-2 bg-[#0f172a] p-6 rounded-xl border border-slate-800 shadow-md">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="font-bold text-base text-white">Revenue Growth</h2>
                <p className="text-xs text-slate-400">Gross volume processed through ProService</p>
              </div>
              <div className="flex bg-slate-900 border border-slate-800 p-1 rounded-lg text-xs font-medium text-slate-400">
                <button
                  onClick={() => setPeriod('month')}
                  className={`px-2.5 py-1 rounded-md transition-colors ${
                    period === 'month' ? 'bg-indigo-600 text-white font-bold shadow-xs' : 'hover:text-white'
                  }`}
                >
                  30D
                </button>
                <button
                  onClick={() => setPeriod('6months')}
                  className={`px-2.5 py-1 rounded-md transition-colors ${
                    period === '6months' ? 'bg-indigo-600 text-white font-bold shadow-xs' : 'hover:text-white'
                  }`}
                >
                  6M
                </button>
                <button
                  onClick={() => setPeriod('year')}
                  className={`px-2.5 py-1 rounded-md transition-colors ${
                    period === 'year' ? 'bg-indigo-600 text-white font-bold shadow-xs' : 'hover:text-white'
                  }`}
                >
                  1Y
                </button>
              </div>
            </div>

            {/* Custom SVG Bar Chart */}
            <div className="h-48 flex items-end justify-between gap-3 pt-6 px-2">
              {[
                { month: 'May', val: 55, label: '$5.5k' },
                { month: 'Jun', val: 68, label: '$6.8k' },
                { month: 'Jul', val: 82, label: '$8.2k' },
                { month: 'Aug', val: 74, label: '$7.4k' },
                { month: 'Sep', val: 95, label: '$9.5k' },
                { month: 'Oct', val: 110, label: '$11.0k' }
              ].map((bar, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                  <span className="text-[11px] font-semibold text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    {bar.label}
                  </span>
                  <div
                    style={{ height: `${bar.val}%` }}
                    className="w-full bg-indigo-600/80 group-hover:bg-indigo-500 rounded-t-md transition-all duration-300 shadow-sm"
                  />
                  <span className="text-xs text-slate-400 font-medium">{bar.month}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Items Box */}
          <div className="bg-[#0f172a] p-6 rounded-xl border border-slate-800 shadow-md flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-bold text-base text-white">Action Items</h2>
                <span className="text-xs bg-indigo-950/80 text-indigo-400 border border-indigo-800/40 font-bold px-2 py-0.5 rounded-full">
                  {actionItems.filter((i) => !i.done).length} Pending
                </span>
              </div>
              <div className="space-y-3">
                {actionItems.map((item) => (
                  <label
                    key={item.id}
                    className="flex items-start space-x-2.5 text-xs text-slate-300 cursor-pointer p-2 rounded-lg hover:bg-slate-900 transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={item.done}
                      onChange={() => toggleActionItem(item.id)}
                      className="mt-0.5 rounded border-slate-700 bg-slate-900 text-indigo-600 focus:ring-indigo-500 accent-indigo-500"
                    />
                    <span className={item.done ? 'line-through text-slate-500' : 'text-slate-200 font-medium'}>
                      {item.text}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <button
              onClick={() => onNavigate('merchant_schedule')}
              className="mt-4 w-full text-center text-xs text-indigo-400 font-bold hover:text-indigo-300 hover:underline py-2"
            >
              Open Schedule &amp; Calendar →
            </button>
          </div>
        </div>

        {/* Recent Bookings Table */}
        <div className="bg-[#0f172a] rounded-xl border border-slate-800 shadow-md overflow-hidden">
          <div className="p-5 border-b border-slate-800 flex justify-between items-center">
            <h2 className="font-bold text-base text-white">Recent Bookings</h2>
            <button
              onClick={() => onNavigate('merchant_schedule')}
              className="text-xs text-indigo-400 font-semibold hover:text-indigo-300 hover:underline"
            >
              View all bookings
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-slate-900/80 text-xs uppercase text-slate-400 font-semibold border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Service</th>
                  <th className="py-3 px-4">Date &amp; Time</th>
                  <th className="py-3 px-4">Amount</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {bookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-slate-900/50 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-950/70 border border-indigo-800/40 text-indigo-400 font-bold text-xs flex items-center justify-center">
                          {booking.customerInitials}
                        </div>
                        <span className="font-medium text-white">{booking.customerName}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-medium text-white">{booking.serviceTitle}</td>
                    <td className="py-3 px-4 text-xs">
                      <div>{booking.date}</div>
                      <div className="text-slate-400">{booking.timeSlot}</div>
                    </td>
                    <td className="py-3 px-4 font-bold text-white">${booking.amount}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`text-xs px-2.5 py-1 rounded-full font-semibold border ${
                          booking.status === 'Confirmed'
                            ? 'bg-emerald-950/60 text-emerald-400 border-emerald-800/40'
                            : booking.status === 'Pending'
                            ? 'bg-amber-950/60 text-amber-400 border-amber-800/40'
                            : 'bg-rose-950/60 text-rose-400 border-rose-800/40'
                        }`}
                      >
                        {booking.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      {booking.status === 'Pending' ? (
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => onUpdateBookingStatus(booking.id, 'Confirmed')}
                            className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold py-1 px-2.5 rounded transition-colors"
                          >
                            Accept
                          </button>
                          <button
                            onClick={() => onUpdateBookingStatus(booking.id, 'Cancelled')}
                            className="border border-rose-500/50 text-rose-400 hover:bg-rose-950/40 text-xs font-semibold py-1 px-2.5 rounded transition-colors"
                          >
                            Decline
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => alert(`Viewing details for booking ${booking.id}`)}
                          className="text-xs text-indigo-400 font-semibold hover:text-indigo-300 hover:underline"
                        >
                          View Details
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};
