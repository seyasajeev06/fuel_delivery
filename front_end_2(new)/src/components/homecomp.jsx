import React from 'react';
import { useNavigate } from 'react-router-dom';
import diesel from '../assets/diesel.png';
import petrol from '../assets/petrol.png';
import premium from '../assets/premium.png';

const Homecomp = () => { 
  const navigate = useNavigate();

  const fuelVariants = [
    {
      name: 'Diesel',
      label: 'DIESEL⛽',
      price: '₹ 93.53',
      imgSrc: diesel,
      borderClass: 'border-amber-200',
      bgClass: 'bg-amber-50',
      badgeClass: 'bg-amber-500',
      textClass: 'text-amber-700',
      btnClass: 'bg-amber-600 hover:bg-amber-700'
    },
    {
      name: 'E20 Petrol',
      label: 'PETROL⛽',
      price: '₹ 114.51',
      imgSrc: petrol,
      borderClass: 'border-emerald-200',
      bgClass: 'bg-emerald-50',
      badgeClass: 'bg-emerald-600',
      textClass: 'text-emerald-700',
      btnClass: 'bg-emerald-700 hover:bg-emerald-800'
    },
    {
      name: 'Premium',
      label: 'PREMIUM⛽',
      price: '₹ 121.27',
      imgSrc: premium,
      borderClass: 'border-red-200',
      bgClass: 'bg-red-50',
      badgeClass: 'bg-red-500',
      textClass: 'text-red-700',
      btnClass: 'bg-red-600 hover:bg-red-700'
    }
  ];

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight sm:text-4xl">
            Current Fuel Pricing
          </h2>
          <p className="mt-2 text-sm text-slate-500 max-w-xl mx-auto">
            Select your required variant below to proceed with real-time delivery tracking variants instantly.
          </p>
        </div>

        {/* Unified Cards Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {fuelVariants.map((fuel) => (
            <div 
              key={fuel.name} 
              className={`rounded-2xl border ${fuel.borderClass} ${fuel.bgClass} shadow-sm hover:shadow-lg transition-all duration-300 p-5 flex flex-col justify-between`}
            >
              {/* Card Title & Pricing Line */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className={`${fuel.badgeClass} text-white font-black text-xs px-2.5 py-1 rounded uppercase tracking-wide shadow-xs`}>
                    {fuel.name}
                  </span>
                  <span className={`${fuel.textClass} text-lg font-mono font-black`}>
                    {fuel.price}
                  </span>
                </div>

                {/* Aspect-Ratio Maintained Product Picture */}
                <div className="w-full h-40 mt-2 bg-white rounded-xl border border-slate-200/60 p-4 flex items-center justify-center overflow-hidden shadow-inner">
                  <img 
                    src={fuel.imgSrc} 
                    alt={fuel.name} 
                    className="max-w-full max-h-full object-contain transition-transform duration-300 hover:scale-105" 
                  />
                </div>

                {/* Styled Structural Variant Text Badge */}
                <div className="w-full h-12 mt-4 bg-slate-900 rounded-xl flex items-center justify-center text-amber-500 font-black text-lg tracking-wider shadow-sm">
                  {fuel.label}
                </div>
              </div>

              {/* Action Trigger Line Redirecting to Order Form */}
              <div className="mt-6">
                <button
                  onClick={() => navigate('/order')}
                  className={`w-full ${fuel.btnClass} text-white font-bold py-3 px-4 rounded-xl text-sm transition-all shadow-sm flex items-center justify-center gap-2 active:scale-[0.99]`}
                >
                  <span>Buy Now</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Homecomp;
