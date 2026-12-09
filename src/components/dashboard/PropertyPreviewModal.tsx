import React, { useState } from 'react';
import { Property } from '../../types';
import { 
  X, 
  MapPin, 
  ShieldCheck, 
  Compass, 
  Ruler, 
  Phone, 
  MessageCircle, 
  ExternalLink, 
  Edit3, 
  CheckCircle2, 
  Building2,
  Calendar,
  Eye,
  FileText
} from 'lucide-react';
import { formatPriceINR } from '../../utils/formatters';

interface PropertyPreviewModalProps {
  isOpen: boolean;
  property: Property | null;
  onClose: () => void;
  onEdit: (property: Property) => void;
  onViewFullListing?: (property: Property) => void;
}

export const PropertyPreviewModal: React.FC<PropertyPreviewModalProps> = ({
  isOpen,
  property,
  onClose,
  onEdit,
  onViewFullListing
}) => {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  if (!isOpen || !property) return null;

  const images = property.images && property.images.length > 0 
    ? property.images 
    : [{ id: 'fallback', url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop', caption: 'Property Image', isCover: true }];

  const currentImage = images[activeImageIdx] || images[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden z-10 max-h-[92vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/80">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 font-mono font-bold text-xs">
              {property.id}
            </span>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
              property.status === 'available'
                ? 'bg-emerald-500 text-white'
                : property.status === 'sold'
                ? 'bg-red-500 text-white'
                : 'bg-amber-500 text-white'
            }`}>
              {property.status === 'available' ? 'Available' : property.status === 'sold' ? 'Sold Out' : 'Under Offer'}
            </span>
            <span className="text-xs text-slate-500 font-semibold hidden sm:inline">
              Quick Admin Preview
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onClose();
                onEdit(property);
              }}
              className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Property</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-full transition-colors cursor-pointer"
              title="Close preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Title & Price Header */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
                <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                <span>{property.location.area}, Madurai ({property.location.pincode})</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 font-['Outfit',sans-serif]">
                {property.title}
              </h2>
            </div>

            <div className="bg-emerald-50/80 border border-emerald-200 p-3 rounded-2xl text-right sm:text-right shrink-0">
              <div className="text-xs text-emerald-800 font-bold uppercase">Price</div>
              <div className="text-xl sm:text-2xl font-black text-emerald-900 font-['Outfit',sans-serif]">
                {formatPriceINR(property.price)}
              </div>
              <div className="text-[11px] text-emerald-700 font-medium">
                ₹{property.pricePerSqFt?.toLocaleString()} / Sq.Ft
              </div>
            </div>
          </div>

          {/* Photo Gallery with 6 image thumbnail selector */}
          <div className="space-y-3">
            <div className="relative h-72 sm:h-96 w-full rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 shadow-inner">
              <img 
                src={currentImage.url} 
                alt={currentImage.caption || property.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1590247813693-5541d1c609fd?q=80&w=1200&auto=format&fit=crop';
                }}
              />
              
              {/* Overlay Badge: Photo Index & Caption */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                <div className="bg-slate-900/80 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-xl border border-white/20 font-medium">
                  {currentImage.caption || `Photo ${activeImageIdx + 1}`}
                  {currentImage.isCover && (
                    <span className="ml-2 px-1.5 py-0.5 bg-amber-400 text-slate-950 font-bold text-[10px] rounded">
                      Cover Photo
                    </span>
                  )}
                </div>

                <div className="bg-slate-900/80 backdrop-blur-md text-white text-xs px-2.5 py-1.5 rounded-xl border border-white/20 font-mono font-bold">
                  {activeImageIdx + 1} / {images.length}
                </div>
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
              {images.map((img, idx) => (
                <button
                  key={img.id || idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`relative w-20 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                    activeImageIdx === idx 
                      ? 'border-emerald-600 scale-95 shadow-md ring-2 ring-emerald-500/30' 
                      : 'border-slate-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img 
                    src={img.url} 
                    alt="" 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1590247813693-5541d1c609fd?q=80&w=1200&auto=format&fit=crop';
                    }}
                  />
                  {img.isCover && (
                    <span className="absolute top-1 left-1 w-2 h-2 bg-amber-400 rounded-full ring-1 ring-white" title="Cover photo" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Key Specs Matrix */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80">
              <span className="text-[11px] text-slate-500 block font-medium">Property Type</span>
              <span className="text-sm font-bold text-slate-900 capitalize flex items-center gap-1 mt-0.5">
                <Building2 className="w-3.5 h-3.5 text-emerald-700" />
                {property.propertyType}
              </span>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80">
              <span className="text-[11px] text-slate-500 block font-medium">Total Area</span>
              <span className="text-sm font-bold text-slate-900 flex items-center gap-1 mt-0.5">
                <Ruler className="w-3.5 h-3.5 text-blue-600" />
                {property.dimensions.sqFt} Sq.Ft {property.dimensions.cents ? `(${property.dimensions.cents} Cents)` : ''}
              </span>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80">
              <span className="text-[11px] text-slate-500 block font-medium">Road Width</span>
              <span className="text-sm font-bold text-slate-900 flex items-center gap-1 mt-0.5">
                {property.roadWidthFt} Ft Tar Road
              </span>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80">
              <span className="text-[11px] text-slate-500 block font-medium">Facing Direction</span>
              <span className="text-sm font-bold text-slate-900 flex items-center gap-1 mt-0.5">
                <Compass className="w-3.5 h-3.5 text-amber-600" />
                {property.facing}
              </span>
            </div>
          </div>

          {/* Legal Approvals & Compliance */}
          <div className="bg-emerald-950 text-white p-5 rounded-2xl border border-emerald-800 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-amber-400" />
                <h4 className="text-sm font-bold font-['Outfit',sans-serif]">
                  Legal Verification &amp; DTCP Approval
                </h4>
              </div>
              <span className="text-xs font-semibold text-emerald-300">
                TN REGINET &amp; Patta Verified
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-1">
              <div className="bg-emerald-900/60 p-3 rounded-xl border border-emerald-700/50">
                <span className="text-emerald-300 block text-[11px]">Approval Type:</span>
                <span className="font-bold text-white text-sm">{property.approvals.join(', ') || 'DTCP Approved'}</span>
              </div>

              <div className="bg-emerald-900/60 p-3 rounded-xl border border-emerald-700/50">
                <span className="text-emerald-300 block text-[11px]">DTCP / Layout No:</span>
                <span className="font-mono font-bold text-amber-300 text-sm">
                  {property.dtcpNumber || 'DTCP/MDU/Verified'}
                </span>
              </div>

              <div className="bg-emerald-900/60 p-3 rounded-xl border border-emerald-700/50">
                <span className="text-emerald-300 block text-[11px]">Patta Status:</span>
                <span className="font-bold text-emerald-200 text-sm flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  {property.pattaStatus || 'Patta Ready'}
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Property Description
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200">
              {property.description}
            </p>
          </div>

          {/* Agent Information */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img 
                src={property.agent.avatarUrl || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&auto=format&fit=crop'} 
                alt={property.agent.name}
                className="w-11 h-11 rounded-full object-cover border border-slate-300"
              />
              <div>
                <span className="text-xs text-slate-400 font-medium">Assigned Madurai Consultant</span>
                <h5 className="text-sm font-bold text-slate-900">{property.agent.name}</h5>
                <span className="text-xs text-emerald-700 font-semibold">{property.agent.badge}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a 
                href={`tel:${property.agent.phone}`}
                className="px-3.5 py-2 rounded-xl bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 hover:bg-emerald-800 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call {property.agent.phone}</span>
              </a>

              <a 
                href={`https://wa.me/${property.agent.whatsapp.replace(/[^0-9]/g, '')}?text=Hello,%20inquiring%20about%20Ref%20ID%20${property.id}`}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center gap-1.5 hover:bg-emerald-500 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-white" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-slate-300 bg-white text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
          >
            Close Preview
          </button>

          <div className="flex items-center gap-2">
            {onViewFullListing && (
              <button
                onClick={() => {
                  onClose();
                  onViewFullListing(property);
                }}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open Full Page</span>
              </button>
            )}

            <button
              onClick={() => {
                onClose();
                onEdit(property);
              }}
              className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Listing &amp; Photos</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
