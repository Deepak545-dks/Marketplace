import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Booking, ViewMode } from '../../types';

interface BookingConfirmationModalProps {
  booking: Booking | null;
  onClose: () => void;
  onNavigate: (view: ViewMode) => void;
}

export const BookingConfirmationModal: React.FC<BookingConfirmationModalProps> = ({
  booking,
  onClose,
  onNavigate
}) => {
  useEffect(() => {
    if (booking) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // ignore if not supported in iframe
      }
    }
  }, [booking]);

  if (!booking) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-[#0f172a] rounded-3xl max-w-md w-full p-8 shadow-2xl border border-slate-800 text-center relative animate-in fade-in zoom-in-95 duration-200">
        <div className="w-16 h-16 rounded-full bg-emerald-950/60 text-emerald-400 border border-emerald-800/40 flex items-center justify-center mx-auto mb-4">
          <span className="material-symbols-outlined text-4xl">check_circle</span>
        </div>

        <h3 className="text-2xl font-extrabold text-white tracking-tight mb-2">
          Booking Confirmed!
        </h3>
        <p className="text-xs text-slate-400 mb-6">
          Your appointment has been scheduled with <span className="font-bold text-white">{booking.merchantName}</span>. Confirmation details have been emailed.
        </p>

        {/* Details Card */}
        <div className="bg-slate-900 rounded-2xl p-4 text-xs text-slate-300 space-y-2.5 text-left mb-6 border border-slate-800">
          <div className="flex justify-between">
            <span className="text-slate-400">Booking ID</span>
            <span className="font-mono font-bold text-indigo-400">{booking.id}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Service</span>
            <span className="font-bold text-white">{booking.serviceTitle}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Date &amp; Time</span>
            <span className="font-medium text-white">{booking.date} at {booking.timeSlot}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Location</span>
            <span className="font-medium text-white truncate max-w-[200px]">{booking.address}</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-slate-800">
            <span className="font-bold text-white">Total Paid</span>
            <span className="font-bold text-emerald-400 text-sm">${booking.amount}.00</span>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <button
            onClick={() => {
              onClose();
              onNavigate('customer_account');
            }}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl text-xs font-bold transition-colors shadow-lg shadow-indigo-600/30"
          >
            View in My Bookings
          </button>
          <button
            onClick={() => {
              onClose();
              onNavigate('marketplace');
            }}
            className="w-full text-xs font-semibold text-slate-400 hover:text-white py-2 transition-colors"
          >
            Back to Marketplace
          </button>
        </div>
      </div>
    </div>
  );
};
