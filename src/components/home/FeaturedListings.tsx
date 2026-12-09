import React, { useState } from 'react';
import { Property } from '../../types';
import { PropertyCard } from '../common/PropertyCard';
import { Sparkles, ArrowRight, Filter, ShieldCheck } from 'lucide-react';

interface FeaturedListingsProps {
  properties: Property[];
  onSelectProperty: (property: Property) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onNavigate: (tab: string, param?: string) => void;
}

export const FeaturedListings: React.FC<FeaturedListingsProps> = ({
  properties,
  onSelectProperty,
  favorites,
  onToggleFavorite,
  onNavigate
}) => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'plot' | 'villa' | 'farmland'>('all');

  const filteredProperties = properties.filter(prop => {
    if (selectedFilter === 'all') return true;
    return prop.propertyType === selectedFilter;
  });

  return (
    <section className="py-20 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100/80 text-amber-900 border border-amber-300 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
              <span>Handpicked &amp; Legally Clear</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-['Outfit',sans-serif]">
              Featured Madurai Properties <br className="hidden sm:inline" />
              <span className="text-emerald-800 text-xl sm:text-3xl font-bold">
                (Verified DTCP Plots &amp; Homes)
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 max-w-xl">
              Every property is physically inspected, surveyed, and verified with 30 years unbroken Encumbrance Certificate (EC) and DTCP/RERA approval.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200 overflow-x-auto self-start lg:self-end">
            {[
              { id: 'all', label: 'All Featured' },
              { id: 'plot', label: 'DTCP Plots' },
              { id: 'villa', label: 'Houses & Villas' },
              { id: 'farmland', label: 'Farmlands' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setSelectedFilter(tab.id as any)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  selectedFilter === tab.id
                    ? 'bg-emerald-700 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.slice(0, 6).map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onSelect={onSelectProperty}
              isFavorite={favorites.includes(property.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>

        {/* Bottom CTA to view all */}
        <div className="mt-12 text-center">
          <button
            onClick={() => onNavigate('listings')}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-sm shadow-md hover:shadow-xl transition-all cursor-pointer group"
          >
            <span>Explore All 500+ Madurai Listings</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
};
