import React, { useState } from 'react';
import { ServiceItem } from '../../types';

interface NewServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddService: (newService: ServiceItem) => void;
}

export const NewServiceModal: React.FC<NewServiceModalProps> = ({
  isOpen,
  onClose,
  onAddService
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Home Services');
  const [price, setPrice] = useState('130');
  const [duration, setDuration] = useState('2-3 Hours');
  const [description, setDescription] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newService: ServiceItem = {
      id: `srv-${Date.now()}`,
      title,
      category,
      price: Number(price) || 99,
      priceType: 'fixed',
      currency: '$',
      rating: 5.0,
      reviewsCount: 1,
      description: description || 'Professional licensed service backed by ProService satisfaction guarantee.',
      duration: duration || '2 Hours',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuApi0ip4P_gycvgzXChT44mEUtHoH24ycnWAxBNqpv_DdHVX6vaHV2Z0Xe51toMRwAntT2wbycAhRqG3M3pj2lOBEn73WOtiXrCRhGZkGw0FwI-9yBIJ6MCcbW1n7rCxARSdo8-eH6e1aU616tNasA8Ndf927_B5bDiYPlF_tj8khg46_coju8qfXIu-7lbuJntrw9lwcoohJXpGl2KWdscU3gH-vtXJ8SOm-B8vVY6gm2qDTujbSS9',
      merchantId: 'merch-elitecleaners',
      merchantName: 'Elite Home Cleaners',
      merchantAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHq7uEx2R76sBrSB54MmWo0OR7TdQGI2ChOepEWll-f8OfGbQ7x2r8OohMW3vXaO170nutm7qmH0kmfqyYivWCCOvQZ9hvsrmtVgMterPUT511h1bsU0qwVbJ5k0oo4s5JycvWluFntuWYlo6s2aKIEyHF7FiE_DmcY7PM5wsDz5lWDCz_WO-MAJr-lrL4Fb-8JjfoINRAKubEGiIyVluXRM9Hb0tb32UNj34rn6w9xajD7_WZ1laP',
      isVerified: true,
      availabilityText: 'Available Today',
      location: 'Seattle, WA',
      features: [
        'Dedicated Equipment & Materials Provided',
        'Certified Technicians',
        'Transparent Upfront Pricing'
      ]
    };

    onAddService(newService);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-[#0f172a] rounded-2xl max-w-lg w-full p-6 md:p-8 shadow-2xl border border-slate-800 relative animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-slate-400 hover:text-white transition-colors"
        >
          <span className="material-symbols-outlined">close</span>
        </button>

        <div className="flex items-center gap-2 mb-1">
          <span className="material-symbols-outlined text-indigo-400">add_circle</span>
          <h2 className="text-xl font-bold text-white">Add New Service Listing</h2>
        </div>
        <p className="text-xs text-slate-400 mb-6">
          Publish a new professional offering to your Merchant Profile and the ProService Marketplace.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4 text-sm">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
              Service Title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Ultrasonic Tile & Grout Restoration"
              className="w-full h-10 px-3 bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 rounded-xl text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="new-service-category" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                Category
              </label>
              <select
                id="new-service-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full h-10 px-3 bg-slate-900 border border-slate-700 text-white rounded-xl text-sm focus:border-indigo-500 focus:outline-none"
              >
                <option value="Home Services">Home Services</option>
                <option value="Plumbing & Repairs">Plumbing &amp; Repairs</option>
                <option value="AC Repair">AC Repair</option>
                <option value="Beauty">Beauty</option>
                <option value="Pet Grooming">Pet Grooming</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                Price ($ USD)
              </label>
              <input
                type="number"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="120"
                className="w-full h-10 px-3 bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 rounded-xl text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
              Estimated Duration
            </label>
            <input
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="e.g. 2-3 Hours"
              className="w-full h-10 px-3 bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 rounded-xl text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
              Service Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide key details, what is included, and equipment used..."
              className="w-full p-3 bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 rounded-xl text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div className="pt-4 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-400 hover:bg-slate-800 hover:text-white rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 text-xs font-bold rounded-xl shadow-lg shadow-indigo-600/30 transition-colors"
            >
              Publish Service
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
