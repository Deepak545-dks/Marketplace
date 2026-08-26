import React, { useState } from 'react';
import { Booking, ViewMode } from '../../types';
import { MerchantSidebar } from '../layout/MerchantSidebar';

interface MerchantScheduleViewProps {
  bookings: Booking[];
  onUpdateBookingStatus: (bookingId: string, status: Booking['status']) => void;
  onNavigate: (view: ViewMode) => void;
  onOpenNewServiceModal: () => void;
}

export const MerchantScheduleView: React.FC<MerchantScheduleViewProps> = ({
  bookings,
  onUpdateBookingStatus,
  onNavigate,
  onOpenNewServiceModal
}) => {
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Confirmed' | 'Pending' | 'Completed'>('All');
  const [availabilityModalOpen, setAvailabilityModalOpen] = useState(false);
  const [newSlotTime, setNewSlotTime] = useState('09:00 AM');

  const filteredBookings = bookings.filter((b) => {
    if (statusFilter === 'All') return true;
    return b.status === statusFilter;
  });

  const totalToday = bookings.length;
  const completedCount = bookings.filter((b) => b.status === 'Completed').length;
  const pendingCount = bookings.filter((b) => b.status === 'Pending' || b.status === 'Confirmed').length;

  return (
    <div className="flex flex-1 w-full min-h-[calc(100vh-6rem)] bg-[#030712]">
      {/* Merchant Sidebar */}
      <MerchantSidebar
        currentView="merchant_schedule"
        onNavigate={onNavigate}
        onOpenNewServiceModal={onOpenNewServiceModal}
      />

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-8 max-w-6xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Schedule
            </h1>
            <p className="text-sm text-slate-400 mt-0.5">
              Manage your upcoming appointments and merchant availability.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* View Mode Toggle */}
            <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800 text-xs font-semibold text-slate-400">
              <button
                onClick={() => setViewMode('list')}
                className={`px-3 py-1.5 rounded-md transition-colors flex items-center gap-1.5 ${
                  viewMode === 'list' ? 'bg-indigo-600 text-white shadow-xs' : 'hover:text-white'
                }`}
              >
                <span className="material-symbols-outlined text-sm">view_list</span>
                List
              </button>
              <button
                onClick={() => setViewMode('calendar')}
                className={`px-3 py-1.5 rounded-md transition-colors flex items-center gap-1.5 ${
                  viewMode === 'calendar' ? 'bg-indigo-600 text-white shadow-xs' : 'hover:text-white'
                }`}
              >
                <span className="material-symbols-outlined text-sm">calendar_month</span>
                Calendar
              </button>
            </div>

            {/* Filter Status */}
            <select
              aria-label="Filter appointments by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="h-9 px-3 border border-slate-700 rounded-lg text-xs bg-slate-900 text-white focus:border-indigo-500 focus:outline-none"
            >
              <option value="All">All Statuses</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
            </select>

            {/* Add Availability Button */}
            <button
              onClick={() => setAvailabilityModalOpen(true)}
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold py-2 px-3.5 rounded-lg transition-colors shadow-lg shadow-indigo-600/30 flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-sm">add_circle</span>
              Add Availability
            </button>
          </div>
        </div>

        {/* 3 Summary / Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
          <div className="bg-[#0f172a] p-5 rounded-xl border border-slate-800 shadow-md">
            <span className="text-xs font-semibold uppercase text-slate-400 block mb-1">
              Total Bookings
            </span>
            <div className="text-2xl font-black text-white">{totalToday}</div>
            <span className="text-xs text-slate-400">All recorded slots</span>
          </div>

          <div className="bg-[#0f172a] p-5 rounded-xl border border-slate-800 shadow-md">
            <span className="text-xs font-semibold uppercase text-slate-400 block mb-1">
              Completed
            </span>
            <div className="text-2xl font-black text-emerald-400">{completedCount}</div>
            <span className="text-xs text-emerald-400">Successfully serviced</span>
          </div>

          <div className="bg-[#0f172a] p-5 rounded-xl border-l-4 border-l-amber-400 border-slate-800 shadow-md">
            <span className="text-xs font-semibold uppercase text-slate-400 block mb-1">
              Pending / Upcoming
            </span>
            <div className="text-2xl font-black text-white">{pendingCount}</div>
            <span className="text-xs text-slate-400">Require attention &amp; delivery</span>
          </div>
        </div>

        {/* Schedule List or Calendar View */}
        {viewMode === 'list' ? (
          <div className="bg-[#0f172a] rounded-xl border border-slate-800 shadow-md overflow-hidden">
            <div className="p-5 border-b border-slate-800">
              <h2 className="font-bold text-base text-white">Upcoming Appointments</h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-300">
                <thead className="bg-slate-900/80 text-xs uppercase text-slate-400 font-semibold border-b border-slate-800">
                  <tr>
                    <th className="py-3 px-4">Customer</th>
                    <th className="py-3 px-4">Service &amp; Price</th>
                    <th className="py-3 px-4">Date &amp; Time</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {filteredBookings.map((b) => (
                    <tr key={b.id} className="hover:bg-slate-900/50 transition-colors">
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-full overflow-hidden bg-indigo-950/70 shrink-0 border border-indigo-800/40">
                            {b.customerAvatar ? (
                              <img
                                src={b.customerAvatar}
                                alt={b.customerName}
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center font-bold text-xs text-indigo-400">
                                {b.customerInitials}
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="font-bold text-sm text-white">{b.customerName}</p>
                            <p className="text-xs text-slate-400">{b.customerPhone || '+1 (555) 000-112'}</p>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-4">
                        <p className="font-bold text-sm text-white">{b.serviceTitle}</p>
                        <p className="text-xs text-indigo-400 font-semibold">${b.amount}.00</p>
                      </td>

                      <td className="py-4 px-4 text-xs">
                        <div className="font-medium text-white">{b.date}</div>
                        <div className="text-slate-400">{b.timeSlot}</div>
                      </td>

                      <td className="py-4 px-4">
                        <span
                          className={`text-xs px-2.5 py-1 rounded-full font-semibold border ${
                            b.status === 'Confirmed'
                              ? 'bg-emerald-950/60 text-emerald-400 border-emerald-800/40'
                              : b.status === 'Pending'
                              ? 'bg-amber-950/60 text-amber-400 border-amber-800/40'
                              : b.status === 'Completed'
                              ? 'bg-indigo-950/60 text-indigo-400 border-indigo-800/40'
                              : 'bg-rose-950/60 text-rose-400 border-rose-800/40'
                          }`}
                        >
                          {b.status}
                        </span>
                      </td>

                      <td className="py-4 px-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => alert(`Direct message sent to ${b.customerName}`)}
                            className="w-8 h-8 rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:text-indigo-400 hover:border-indigo-500 flex items-center justify-center transition-colors"
                            title="Message customer"
                          >
                            <span className="material-symbols-outlined text-sm">chat</span>
                          </button>

                          {b.status === 'Pending' && (
                            <button
                              onClick={() => onUpdateBookingStatus(b.id, 'Confirmed')}
                              className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold py-1.5 px-3 rounded-lg transition-colors shadow-2xs"
                            >
                              Accept
                            </button>
                          )}

                          {b.status === 'Confirmed' && (
                            <button
                              onClick={() => onUpdateBookingStatus(b.id, 'Completed')}
                              className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold py-1.5 px-3 rounded-lg transition-colors shadow-2xs"
                            >
                              Mark Complete
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* Calendar Grid Mode */
          <div className="bg-[#0f172a] rounded-xl border border-slate-800 shadow-md p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-bold text-base text-white">October 2024</h2>
              <div className="flex items-center space-x-2">
                <button className="w-8 h-8 rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800 flex items-center justify-center text-sm">
                  <span className="material-symbols-outlined text-sm">chevron_left</span>
                </button>
                <button className="w-8 h-8 rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800 flex items-center justify-center text-sm">
                  <span className="material-symbols-outlined text-sm">chevron_right</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-slate-400 mb-2">
              <span>SUN</span>
              <span>MON</span>
              <span>TUE</span>
              <span>WED</span>
              <span>THU</span>
              <span>FRI</span>
              <span>SAT</span>
            </div>

            <div className="grid grid-cols-7 gap-2 text-xs">
              {Array.from({ length: 31 }).map((_, i) => {
                const dayNum = i + 1;
                const hasBooking = dayNum === 24 || dayNum === 25 || dayNum === 26;
                const isSelected = dayNum === 24;

                return (
                  <div
                    key={dayNum}
                    className={`min-h-[70px] p-2 rounded-lg border transition-all flex flex-col justify-between text-left ${
                      isSelected
                        ? 'border-indigo-500 bg-indigo-950/40'
                        : 'border-slate-800 bg-slate-900/60 hover:bg-slate-900'
                    }`}
                  >
                    <span className={`font-bold ${isSelected ? 'text-indigo-400' : 'text-white'}`}>
                      {dayNum}
                    </span>
                    {hasBooking && (
                      <span className="bg-indigo-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded truncate shadow-xs">
                        {dayNum === 24 ? '2 Bookings' : '1 Booking'}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* Add Availability Modal */}
      {availabilityModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-[#0f172a] rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-800">
            <h3 className="text-lg font-bold text-white mb-1">Add Work Availability Slot</h3>
            <p className="text-xs text-slate-400 mb-4">
              Open a new schedule block for instant customer bookings.
            </p>

            <div className="space-y-4 text-sm">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-200 mb-1">
                  Date
                </label>
                <input
                  type="date"
                  defaultValue="2024-10-24"
                  className="w-full h-10 px-3 bg-slate-900 border border-slate-700 text-white rounded-lg text-sm focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-200 mb-1">
                  Start Time
                </label>
                <select
                  value={newSlotTime}
                  onChange={(e) => setNewSlotTime(e.target.value)}
                  className="w-full h-10 px-3 bg-slate-900 border border-slate-700 text-white rounded-lg text-sm focus:border-indigo-500 focus:outline-none"
                >
                  <option value="09:00 AM">09:00 AM</option>
                  <option value="11:30 AM">11:30 AM</option>
                  <option value="02:00 PM">02:00 PM</option>
                  <option value="04:30 PM">04:30 PM</option>
                </select>
              </div>
            </div>

            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => setAvailabilityModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-800 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  alert(`Availability slot at ${newSlotTime} saved!`);
                  setAvailabilityModalOpen(false);
                }}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 text-xs font-bold rounded-lg shadow-md transition-colors"
              >
                Save Slot
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
