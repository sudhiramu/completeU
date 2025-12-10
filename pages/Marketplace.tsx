import React from 'react';
import { Professional } from '../types';
import { Star, Calendar, ArrowRight } from 'lucide-react';

interface MarketplaceProps {
  experts: Professional[];
}

const Marketplace: React.FC<MarketplaceProps> = ({ experts }) => {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Expert Marketplace</h1>
        <p className="text-slate-500">Book sessions with certified professionals to boost your wellbeing.</p>
      </header>

      {/* Filter Tabs (Mock) */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {['All', 'Trainers', 'Nutritionists', 'Therapists'].map((tab, i) => (
          <button 
            key={tab} 
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${i === 0 ? 'bg-teal-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {experts.map((expert) => (
          <div key={expert.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="h-48 overflow-hidden relative">
              <img src={expert.imageUrl} alt={expert.name} className="w-full h-full object-cover" />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-slate-800 flex items-center gap-1 shadow-sm">
                <Star size={12} className="text-yellow-500 fill-yellow-500" /> {expert.rating}
              </div>
            </div>
            
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-lg text-slate-900">{expert.name}</h3>
                  <p className="text-sm text-teal-600 font-medium">{expert.category}</p>
                </div>
                <div className="text-right">
                  <span className="block font-bold text-slate-900">${expert.price}</span>
                  <span className="text-xs text-slate-400">/ session</span>
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-4 bg-slate-50 p-2 rounded-lg">
                <Calendar size={14} />
                <span>Next Available: {expert.availability}</span>
              </div>

              <button className="w-full bg-slate-900 text-white py-2.5 rounded-xl font-medium text-sm hover:bg-teal-600 transition-colors flex items-center justify-center gap-2 group">
                Book Session <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marketplace;