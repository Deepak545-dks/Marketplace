import React, { useState } from 'react';
import { ViewMode } from '../../types';

interface MerchantOnboardingViewProps {
  onComplete: (merchantData: any) => void;
  onNavigate: (view: ViewMode) => void;
}

export const MerchantOnboardingView: React.FC<MerchantOnboardingViewProps> = ({
  onComplete,
  onNavigate
}) => {
  const [currentStep, setCurrentStep] = useState(2); // Step 2 is active as in mockup
  const [businessName, setBusinessName] = useState('Aura Clean & Facility Services');
  const [category, setCategory] = useState('Home Services');
  const [description, setDescription] = useState(
    'Specialized in residential deep cleaning, move-out sanitization, and premium recurring maintenance with 5+ years of verified excellence.'
  );
  const [phone, setPhone] = useState('(555) 123-4567');
  const [email, setEmail] = useState('contact@elitecleaners.com');
  const [radiusMiles, setRadiusMiles] = useState(25);

  const steps = [
    { number: 1, label: 'Account' },
    { number: 2, label: 'Business Info' },
    { number: 3, label: 'Profile' },
    { number: 4, label: 'Services' },
    { number: 5, label: 'Payouts' }
  ];

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete({
        businessName,
        category,
        description,
        phone,
        email,
        radiusMiles
      });
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      onNavigate('marketplace');
    }
  };

  return (
    <main className="max-w-[840px] mx-auto px-6 py-10 flex-1 w-full bg-[#030712]">
      {/* Stepper Progress Bar */}
      <div className="mb-10">
        <div className="flex items-center justify-between relative">
          {/* Connector Line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-800 -translate-y-1/2 -z-10" />

          {steps.map((step) => {
            const isCompleted = step.number < currentStep;
            const isActive = step.number === currentStep;

            return (
              <div key={step.number} className="flex flex-col items-center bg-[#030712] px-2">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    isCompleted
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : isActive
                      ? 'bg-indigo-600 text-white ring-4 ring-indigo-950 shadow-sm'
                      : 'bg-slate-900 border border-slate-700 text-slate-400'
                  }`}
                >
                  {isCompleted ? (
                    <span className="material-symbols-outlined text-sm font-bold">check</span>
                  ) : (
                    step.number
                  )}
                </div>
                <span
                  className={`text-xs mt-2 font-medium ${
                    isActive
                      ? 'text-indigo-400 font-bold'
                      : isCompleted
                      ? 'text-emerald-400'
                      : 'text-slate-400'
                  }`}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Form Card */}
      <div className="bg-[#0f172a] rounded-2xl border border-slate-800 p-8 shadow-xl">
        {currentStep === 2 && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-extrabold text-white tracking-tight mb-1">
                Business Details
              </h1>
              <p className="text-sm text-slate-400">
                Provide your official business information so customers can discover and trust your services.
              </p>
            </div>

            {/* Business Name */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-200">
                  Business / Brand Name
                </label>
                <span
                  className="material-symbols-outlined text-xs text-slate-400 cursor-pointer"
                  title="This name will be displayed publicly on your store profile"
                >
                  info
                </span>
              </div>
              <input
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="e.g. Apex Master Plumbing LLC"
                className="w-full h-11 px-4 bg-slate-900 border border-slate-700 rounded-xl text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            {/* Primary Category */}
            <div>
              <label htmlFor="primary-category" className="block text-xs font-bold uppercase tracking-wider text-slate-200 mb-1.5">
                Primary Category
              </label>
              <select
                id="primary-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full h-11 px-4 bg-slate-900 border border-slate-700 rounded-xl text-sm text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
              >
                <option value="Home Services">Home Services (Cleaning &amp; Repairs)</option>
                <option value="Plumbing & Repairs">Plumbing &amp; Water Systems</option>
                <option value="AC & Heating">HVAC &amp; Air Conditioning</option>
                <option value="Beauty & Wellness">Beauty &amp; Personal Care</option>
                <option value="Professional Consulting">Professional Consulting</option>
              </select>
            </div>

            {/* Business Description */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-200 mb-1.5">
                Business Description
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your services, background, and specializations..."
                className="w-full p-4 bg-slate-900 border border-slate-700 rounded-xl text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none leading-relaxed"
              />
            </div>

            {/* Contact Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-200 mb-1.5">
                  Business Phone
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(555) 000-0000"
                  className="w-full h-11 px-4 bg-slate-900 border border-slate-700 rounded-xl text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-200 mb-1.5">
                  Business Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="contact@business.com"
                  className="w-full h-11 px-4 bg-slate-900 border border-slate-700 rounded-xl text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Service Area Radius */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="service-radius-slider" className="text-xs font-bold uppercase tracking-wider text-slate-200">
                  Service Area Radius
                </label>
                <span className="bg-indigo-950/80 text-indigo-400 border border-indigo-800/40 text-xs font-bold px-2.5 py-0.5 rounded-full">
                  {radiusMiles} miles
                </span>
              </div>
              <input
                id="service-radius-slider"
                type="range"
                min="5"
                max="50"
                value={radiusMiles}
                onChange={(e) => setRadiusMiles(Number(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>5 miles (Local city)</span>
                <span>25 miles (Metro Area)</span>
                <span>50 miles (Regional)</span>
              </div>
            </div>
          </div>
        )}

        {currentStep !== 2 && (
          <div className="space-y-6 text-center py-8">
            <div className="w-16 h-16 rounded-full bg-indigo-950/70 border border-indigo-800/40 text-indigo-400 flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-3xl">check_circle</span>
            </div>
            <h2 className="text-2xl font-bold text-white">
              {currentStep === 1 && 'Account Registered'}
              {currentStep === 3 && 'Profile Verification Ready'}
              {currentStep === 4 && 'Services Catalog Configured'}
              {currentStep === 5 && 'Direct Payouts Connected'}
            </h2>
            <p className="text-sm text-slate-300 max-w-md mx-auto">
              Your business credentials and bank routing have been saved securely with Stripe and ProService Merchant Trust.
            </p>
          </div>
        )}

        {/* Buttons Toolbar */}
        <div className="pt-8 mt-6 border-t border-slate-800 flex justify-between items-center">
          <button
            onClick={handleBack}
            className="px-6 py-2.5 rounded-xl border border-slate-700 bg-slate-900 text-sm font-semibold text-slate-300 hover:bg-slate-800 transition-colors"
          >
            Back
          </button>
          <button
            onClick={handleNext}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-2.5 rounded-xl text-sm font-bold transition-all shadow-lg shadow-indigo-600/30 flex items-center gap-2"
          >
            <span>{currentStep === 5 ? 'Launch Merchant Portal' : 'Continue'}</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
      </div>
    </main>
  );
};
