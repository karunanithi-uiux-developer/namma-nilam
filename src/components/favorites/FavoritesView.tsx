import React from 'react';
import { Property } from '../../types';
import { PropertyCard } from '../common/PropertyCard';
import { Heart, Search, ArrowRight, Trash2 } from 'lucide-react';

interface FavoritesViewProps {
  properties: Property[];
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onSelectProperty: (property: Property) => void;
  onNavigate: (tab: string, param?: string) => void;
  onClearAllFavorites: () => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  properties,
  favoriteIds,
  onToggleFavorite,
  onSelectProperty,
  onNavigate,
  onClearAllFavorites
}) => {
  const favoriteProperties = properties.filter(p => favoriteIds.includes(p.id));

  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-red-600">
              <Heart className="w-4 h-4 fill-red-600" />
              <span>Saved Shortlist ({favoriteProperties.length})</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-['Outfit',sans-serif]">
              Saved Properties &amp; Wishlist
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Your saved properties in Madurai for easy comparison, legal inspection, and family review.
            </p>
          </div>

          {favoriteProperties.length > 0 && (
            <button
              onClick={onClearAllFavorites}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-600 hover:text-red-600 hover:border-red-200 cursor-pointer self-start sm:self-auto shadow-2xs"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear Shortlist</span>
            </button>
          )}
        </div>

        {favoriteProperties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onSelect={onSelectProperty}
                isFavorite={true}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white p-12 sm:p-16 rounded-3xl border border-slate-200 text-center space-y-4 shadow-xs">
            <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto">
              <Heart className="w-8 h-8" />
            </div>
            <h3 className="font-extrabold text-lg text-slate-900">Your wishlist is currently empty</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Browse our verified DTCP plots, villas, and farmlands in Madurai and click the heart icon to save them here for later.
            </p>
            <div className="pt-2">
              <button
                onClick={() => onNavigate('listings')}
                className="px-6 py-3 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-xl shadow-md cursor-pointer inline-flex items-center gap-2"
              >
                <span>Browse Madurai Listings</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
