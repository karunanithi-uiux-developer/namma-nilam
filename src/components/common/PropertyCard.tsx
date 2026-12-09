import React from 'react';
import { Property } from '../../types';
import { 
  MapPin, 
  Maximize, 
  Compass, 
  ShieldCheck, 
  Heart, 
  Phone, 
  MessageCircle, 
  Eye, 
  ArrowRight,
  Sparkles,
  Bed,
  Bath,
  CheckCircle2
} from 'lucide-react';
import { formatPriceINR, formatNumber, generateWhatsAppLink } from '../../utils/formatters';

interface PropertyCardProps {
  property: Property;
  onSelect: (property: Property) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  onSelect,
  isFavorite,
  onToggleFavorite
}) => {
  const coverImage = property.images.find(img => img.isCover) || property.images[0];

  const handleWhatsApp = (e: React.MouseEvent) => {
    e.stopPropagation();
    const msg = `Vanakkam Namma Nilam team! I am interested in property "${property.title}" (Ref: ${property.id}) priced at ${formatPriceINR(property.price)} in ${property.location.area}, Madurai. Please send me full layout sketch, DTCP approval copy & location coordinates.`;
    const url = generateWhatsAppLink('917200129696', msg);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(property.id);
  };

  return (
    <div 
      onClick={() => onSelect(property)}
      className="card-3d-hover bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:border-emerald-500/80 transition-all cursor-pointer flex flex-col group relative"
      id={`property-card-${property.id}`}
    >
      {/* Top Image Container */}
      <div className="relative h-56 sm:h-60 w-full overflow-hidden bg-slate-100">
        <img 
          src={coverImage.url} 
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(e) => {
            // Graceful fallback to verified plot image if external link is unavailable
            e.currentTarget.src = 'https://images.unsplash.com/photo-1590247813693-5541d1c609fd?q=80&w=1200&auto=format&fit=crop';
          }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none"></div>

        {/* Badges on Image */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          {property.featured && (
            <span className="px-2.5 py-1 rounded-md bg-amber-500 text-slate-950 text-[11px] font-extrabold flex items-center gap-1 shadow-sm">
              <Sparkles className="w-3 h-3 fill-slate-950" />
              <span>FEATURED</span>
            </span>
          )}

          <span className="px-2.5 py-1 rounded-md bg-emerald-800/90 text-white text-[11px] font-bold backdrop-blur-xs flex items-center gap-1 shadow-sm">
            <ShieldCheck className="w-3 h-3 text-amber-300" />
            <span>{property.approvals.join(' • ')}</span>
          </span>

          <span className="px-2 py-1 rounded-md bg-slate-900/80 text-white text-[11px] font-bold uppercase backdrop-blur-xs">
            {property.listingType === 'sale' ? 'FOR SALE' : 'FOR RENT'}
          </span>
        </div>

        {/* Top Right Action: Favorite */}
        <button
          onClick={handleFavoriteClick}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all z-20 cursor-pointer ${
            isFavorite 
              ? 'bg-red-500 text-white shadow-md' 
              : 'bg-white/80 text-slate-700 hover:bg-white hover:text-red-500'
          }`}
          title={isFavorite ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-white' : ''}`} />
        </button>

        {/* Bottom Price Highlight on Image */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white z-10">
          <div>
            <div className="text-xl sm:text-2xl font-black font-['Outfit',sans-serif] text-amber-300 drop-shadow-sm">
              {formatPriceINR(property.price)}
            </div>
            {property.pricePerSqFt && (
              <span className="text-[11px] text-slate-200 font-medium">
                ₹{formatNumber(property.pricePerSqFt)} / sq.ft
              </span>
            )}
          </div>

          <div className="text-right text-xs bg-black/40 backdrop-blur-xs px-2 py-1 rounded border border-white/20 text-slate-200">
            {property.dimensions.sqFt} Sq.Ft {property.dimensions.cents ? `(${property.dimensions.cents} Cents)` : ''}
          </div>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
        
        {/* Title and Location */}
        <div className="space-y-1.5">
          <h3 className="font-bold text-slate-900 text-base leading-snug group-hover:text-emerald-800 transition-colors line-clamp-2">
            {property.title}
          </h3>

          {/* Location Landmark */}
          <div className="flex items-center gap-1.5 text-xs text-slate-600 pt-1">
            <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
            <span className="font-semibold text-slate-800">{property.location.area}, Madurai</span>
            <span className="text-slate-400 truncate">• {property.location.landmark}</span>
          </div>
        </div>

        {/* Key Metrics Matrix */}
        <div className="grid grid-cols-3 gap-2 py-2.5 border-y border-slate-100 text-xs bg-slate-50/70 p-2.5 rounded-xl">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 font-medium uppercase">Type</span>
            <span className="font-bold text-slate-800 capitalize truncate">{property.propertyType}</span>
          </div>

          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 font-medium uppercase">Facing</span>
            <span className="font-bold text-slate-800">{property.facing}</span>
          </div>

          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 font-medium uppercase">Road Width</span>
            <span className="font-bold text-slate-800">{property.roadWidthFt} Ft Road</span>
          </div>
        </div>

        {/* Bedroom/Bathroom if house/villa */}
        {(property.bedrooms || property.bathrooms) && (
          <div className="flex items-center gap-4 text-xs text-slate-600 font-semibold">
            {property.bedrooms && (
              <span className="flex items-center gap-1">
                <Bed className="w-4 h-4 text-emerald-700" />
                {property.bedrooms} Bedrooms
              </span>
            )}
            {property.bathrooms && (
              <span className="flex items-center gap-1">
                <Bath className="w-4 h-4 text-emerald-700" />
                {property.bathrooms} Bathrooms
              </span>
            )}
          </div>
        )}

        {/* Action Buttons Hub */}
        <div className="pt-1 flex items-center gap-2">
          {/* Direct WhatsApp button */}
          <button
            onClick={handleWhatsApp}
            className="flex-1 py-2.5 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer active:scale-95 shadow-xs"
            title="Chat directly on WhatsApp"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>WhatsApp Agent</span>
          </button>

          {/* View Details button */}
          <div className="py-2.5 px-3 rounded-xl bg-slate-100 group-hover:bg-emerald-100 text-slate-700 group-hover:text-emerald-900 border border-slate-200 transition-colors flex items-center gap-1 text-xs font-bold">
            <span>Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>

      </div>
    </div>
  );
};
