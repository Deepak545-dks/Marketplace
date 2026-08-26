import React, { useState } from 'react';
import { ServiceItem, ViewMode } from '../../types';

interface CheckoutViewProps {
  service: ServiceItem;
  selectedDate: string;
  selectedTime: string;
  onConfirmBooking: (bookingDetails: any) => void;
  onNavigate: (view: ViewMode) => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  service,
  selectedDate,
  selectedTime,
  onConfirmBooking,
  onNavigate
}) => {
  const [selectedAddress, setSelectedAddress] = useState('addr-1');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple_pay' | 'cash'>('card');
  const [promoCode, setPromoCode] = useState('PROSERVICE10');
  const [promoApplied, setPromoApplied] = useState(true);
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('888');
  const [isProcessing, setIsProcessing] = useState(false);

  const basePrice = service.price || 150;
  const platformFee = 5;
  const discount = promoApplied ? 15 : 0;
  const totalPrice = Math.max(0, basePrice + platformFee - discount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim()) {
      setPromoApplied(true);
    }
  };

  const handleConfirm = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onConfirmBooking({
        serviceId: service.id,
        serviceTitle: service.title,
        merchantId: service.merchantId,
        merchantName: service.merchantName,
        date: selectedDate || 'Oct 24, 2024',
        timeSlot: selectedTime || '10:00 AM',
        amount: totalPrice,
        address: selectedAddress === 'addr-1' ? '123 Corporate Blvd, Suite 400, Seattle, WA' : '456 Queen Anne Ave N, Seattle, WA'
      });
    }, 800);
  };

  return (
    <main className="max-w-[1140px] mx-auto px-6 py-8 flex-1 w-full">
      {/* Header & Stepper */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Complete your booking
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Safe, encrypted checkout with ProService Satisfaction Guarantee.
          </p>
        </div>

        {/* Stepper */}
        <div className="flex items-center space-x-2 text-xs font-semibold">
          <div className="flex items-center text-emerald-400 gap-1">
            <span className="w-5 h-5 rounded-full bg-emerald-950/60 border border-emerald-800/40 flex items-center justify-center text-[10px]">
              ✓
            </span>
            <span>Review</span>
          </div>
          <span className="text-slate-700">──</span>
          <div className="flex items-center text-indigo-400 gap-1 font-bold">
            <span className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[10px]">
              2
            </span>
            <span>Payment</span>
          </div>
          <span className="text-slate-700">──</span>
          <div className="flex items-center text-slate-500 gap-1">
            <span className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-[10px] text-slate-400">
              3
            </span>
            <span>Confirm</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Order details & Payment info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Order Summary Card */}
          <div className="bg-[#0f172a] p-6 rounded-2xl border border-slate-800 shadow-md">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Service Provider
                </span>
                <span className="material-symbols-outlined text-emerald-400 text-sm">verified</span>
              </div>
              <span className="text-xs font-bold text-indigo-400">{service.merchantName}</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <div className="w-24 h-24 rounded-xl overflow-hidden bg-indigo-950/50 shrink-0 border border-slate-800">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-base text-white">{service.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-1">{service.description}</p>
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 pt-1">
                  <span className="flex items-center gap-1 font-medium text-slate-200">
                    <span className="material-symbols-outlined text-xs text-indigo-400">event</span>
                    {selectedDate || 'Thu, Oct 24, 2024'}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1 font-medium text-slate-200">
                    <span className="material-symbols-outlined text-xs text-indigo-400">schedule</span>
                    {selectedTime || '10:00 AM'}
                  </span>
                  <span>•</span>
                  <span className="text-slate-400">{service.duration}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Service Location Selector */}
          <div className="bg-[#0f172a] p-6 rounded-2xl border border-slate-800 shadow-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-base text-white">Service Location</h3>
              <button
                onClick={() => alert('Add new address modal opened')}
                className="text-xs text-indigo-400 font-semibold hover:underline flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-xs">add</span>
                Add New Address
              </button>
            </div>

            <div className="space-y-3">
              <label
                className={`flex items-start space-x-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                  selectedAddress === 'addr-1'
                    ? 'border-indigo-500 bg-indigo-950/30'
                    : 'border-slate-800 hover:bg-slate-900 bg-slate-900/40'
                }`}
              >
                <input
                  type="radio"
                  name="address"
                  checked={selectedAddress === 'addr-1'}
                  onChange={() => setSelectedAddress('addr-1')}
                  className="mt-1 accent-indigo-600"
                />
                <div>
                  <p className="font-bold text-xs text-white flex items-center gap-1.5">
                    Primary Home Address
                    <span className="bg-indigo-950/60 text-indigo-400 border border-indigo-800/40 text-[10px] px-1.5 py-0.2 rounded font-medium">
                      Default
                    </span>
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    123 Corporate Blvd, Suite 400, Seattle, WA 98101
                  </p>
                </div>
              </label>

              <label
                className={`flex items-start space-x-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                  selectedAddress === 'addr-2'
                    ? 'border-indigo-500 bg-indigo-950/30'
                    : 'border-slate-800 hover:bg-slate-900 bg-slate-900/40'
                }`}
              >
                <input
                  type="radio"
                  name="address"
                  checked={selectedAddress === 'addr-2'}
                  onChange={() => setSelectedAddress('addr-2')}
                  className="mt-1 accent-indigo-600"
                />
                <div>
                  <p className="font-bold text-xs text-white">Queen Anne Office</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    456 Queen Anne Ave N, Seattle, WA 98109
                  </p>
                </div>
              </label>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-[#0f172a] p-6 rounded-2xl border border-slate-800 shadow-md">
            <h3 className="font-bold text-base text-white mb-4">Payment Method</h3>

            {/* Payment Method Radio Tabs */}
            <div className="grid grid-cols-3 gap-3 mb-5">
              <button
                onClick={() => setPaymentMethod('card')}
                className={`p-3 rounded-xl border text-xs font-semibold transition-all flex flex-col items-center gap-1.5 ${
                  paymentMethod === 'card'
                    ? 'border-indigo-500 bg-indigo-950/40 text-indigo-400'
                    : 'border-slate-800 text-slate-400 hover:bg-slate-900'
                }`}
              >
                <span className="material-symbols-outlined text-xl">credit_card</span>
                <span>Credit Card</span>
              </button>

              <button
                onClick={() => setPaymentMethod('apple_pay')}
                className={`p-3 rounded-xl border text-xs font-semibold transition-all flex flex-col items-center gap-1.5 ${
                  paymentMethod === 'apple_pay'
                    ? 'border-indigo-500 bg-indigo-950/40 text-indigo-400'
                    : 'border-slate-800 text-slate-400 hover:bg-slate-900'
                }`}
              >
                <span className="material-symbols-outlined text-xl">wallet</span>
                <span>Apple / GPay</span>
              </button>

              <button
                onClick={() => setPaymentMethod('cash')}
                className={`p-3 rounded-xl border text-xs font-semibold transition-all flex flex-col items-center gap-1.5 ${
                  paymentMethod === 'cash'
                    ? 'border-indigo-500 bg-indigo-950/40 text-indigo-400'
                    : 'border-slate-800 text-slate-400 hover:bg-slate-900'
                }`}
              >
                <span className="material-symbols-outlined text-xl">local_atm</span>
                <span>Pay on Arrival</span>
              </button>
            </div>

            {paymentMethod === 'card' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                    Card Number
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="4000 0000 0000 0000"
                      className="w-full h-11 pl-4 pr-12 bg-slate-900 border border-slate-700 text-white rounded-xl text-sm focus:border-indigo-500 focus:outline-none"
                    />
                    <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-indigo-400">
                      lock
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                      Expires (MM/YY)
                    </label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      placeholder="MM/YY"
                      className="w-full h-11 px-4 bg-slate-900 border border-slate-700 text-white rounded-xl text-sm focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                      CVC / CVV
                    </label>
                    <input
                      type="text"
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value)}
                      placeholder="123"
                      className="w-full h-11 px-4 bg-slate-900 border border-slate-700 text-white rounded-xl text-sm focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Sticky Sidebar: Price Breakdown */}
        <div>
          <div className="bg-[#0f172a] p-6 rounded-2xl border border-slate-800 shadow-md sticky top-24 space-y-6">
            <h3 className="font-bold text-base text-white pb-3 border-b border-slate-800">
              Payment Summary
            </h3>

            {/* Promo code form */}
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Discount code"
                className="flex-1 h-9 px-3 bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 rounded-lg text-xs uppercase focus:border-indigo-500 focus:outline-none"
              />
              <button
                type="submit"
                className="bg-indigo-950/60 text-indigo-400 hover:bg-indigo-600 hover:text-white border border-indigo-800/40 px-3 py-1 text-xs font-bold rounded-lg transition-colors"
              >
                Apply
              </button>
            </form>

            {/* Line items */}
            <div className="space-y-3 text-xs text-slate-400">
              <div className="flex justify-between">
                <span>Service Base Price</span>
                <span className="font-semibold text-white">${basePrice}.00</span>
              </div>
              <div className="flex justify-between">
                <span>ProService Trust &amp; Safety Fee</span>
                <span className="font-semibold text-white">${platformFee}.00</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between text-emerald-400">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs">local_offer</span>
                    Promo Discount ({promoCode})
                  </span>
                  <span className="font-bold">-${discount}.00</span>
                </div>
              )}

              <div className="pt-4 border-t border-slate-800 flex justify-between items-baseline">
                <span className="font-extrabold text-base text-white">Total Due</span>
                <span className="font-black text-2xl text-indigo-400">${totalPrice}.00</span>
              </div>
            </div>

            {/* Confirm CTA */}
            <button
              disabled={isProcessing}
              onClick={handleConfirm}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 text-sm"
            >
              {isProcessing ? (
                <span>Securing Booking...</span>
              ) : (
                <>
                  <span className="material-symbols-outlined text-base">lock</span>
                  <span>Pay &amp; Confirm Booking</span>
                </>
              )}
            </button>

            <p className="text-[11px] text-slate-500 text-center leading-relaxed">
              By confirming, you authorize ProService to hold payment in escrow until the appointment is satisfactorily completed.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};
