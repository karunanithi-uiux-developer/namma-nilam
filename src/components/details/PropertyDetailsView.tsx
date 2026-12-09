import React, { useState } from 'react';
import { Property } from '../../types';
import { 
  MapPin, 
  ShieldCheck, 
  Heart, 
  Share2, 
  Phone, 
  MessageCircle, 
  Calendar, 
  ArrowLeft, 
  CheckCircle2, 
  Bed, 
  Bath, 
  Maximize, 
  Compass, 
  Clock, 
  Building2,
  FileText,
  Navigation,
  Sparkles,
  Send,
  Eye
} from 'lucide-react';
import { formatPriceINR, formatNumber, generateWhatsAppLink } from '../../utils/formatters';
import confetti from 'canvas-confetti';

interface PropertyDetailsViewProps {
  property: Property;
  onBack: () => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  similarProperties: Property[];
  onSelectProperty: (property: Property) => void;
}

export const PropertyDetailsView: React.FC<PropertyDetailsViewProps> = ({
  property,
  onBack,
  isFavorite,
  onToggleFavorite,
  similarProperties,
  onSelectProperty
}) => {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [copiedShare, setCopiedShare] = useState(false);
  const [siteVisitDate, setSiteVisitDate] = useState('');
  const [visitorName, setVisitorName] = useState('');
  const [visitorPhone, setVisitorPhone] = useState('');
  const [visitBooked, setVisitBooked] = useState(false);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  const handleBookVisitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visitorName || !visitorPhone) return;

    setVisitBooked(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    const msg = `Vanakkam Namma Nilam! I have booked a site visit for property "${property.title}" (Ref: ${property.id}) on ${siteVisitDate || 'earliest available date'}. Name: ${visitorName}, Phone: ${visitorPhone}.`;
    const url = generateWhatsAppLink('917200129696', msg);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb & Back */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-700 hover:text-emerald-800 transition-colors cursor-pointer bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Listings</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-2xs"
              title="Share property link"
            >
              <Share2 className="w-4 h-4 text-slate-600" />
              <span className="hidden sm:inline">{copiedShare ? 'Link Copied!' : 'Share'}</span>
            </button>

            <button
              onClick={() => onToggleFavorite(property.id)}
              className={`p-2 rounded-xl border transition-all text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-2xs ${
                isFavorite 
                  ? 'bg-red-50 border-red-200 text-red-600' 
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
              <span className="hidden sm:inline">{isFavorite ? 'Saved' : 'Wishlist'}</span>
            </button>
          </div>
        </div>

        {/* Top Title & Location Bar */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-xs font-extrabold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                {property.approvals.join(' • ')}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-extrabold uppercase">
                {property.listingType === 'sale' ? 'For Sale' : 'For Rent'}
              </span>
              <span className="text-xs text-slate-400 font-mono">Ref ID: {property.id}</span>
            </div>

            <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 font-['Outfit',sans-serif]">
              {property.title}
            </h1>

            <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 pt-1">
              <MapPin className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>{property.location.landmark}, <strong>{property.location.area}</strong>, Madurai - {property.location.pincode}</span>
            </div>
          </div>

          {/* Price Header Box */}
          <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-200 text-left lg:text-right shrink-0">
            <span className="text-xs font-bold text-slate-500 uppercase block">Total Price:</span>
            <div className="text-3xl sm:text-4xl font-black text-emerald-900 font-['Outfit',sans-serif]">
              {formatPriceINR(property.price)}
            </div>
            {property.pricePerSqFt && (
              <span className="text-xs font-semibold text-emerald-700">
                ₹{formatNumber(property.pricePerSqFt)} / sq.ft
              </span>
            )}
          </div>
        </div>

        {/* Gallery & Main Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column (Images + Specs + Description + Landmarks) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Main Photo Gallery */}
            <div className="bg-white p-3 sm:p-4 rounded-3xl border border-slate-200 shadow-xs space-y-3">
              <div className="relative h-72 sm:h-96 md:h-112 rounded-2xl overflow-hidden bg-slate-900">
                <img
                  src={property.images[activeImageIdx]?.url || property.images[0].url}
                  alt={property.title}
                  className="w-full h-full object-cover transition-all duration-300"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1590247813693-5541d1c609fd?q=80&w=1200&auto=format&fit=crop';
                  }}
                />
                
                {property.images[activeImageIdx]?.caption && (
                  <div className="absolute bottom-3 left-3 right-3 bg-black/60 backdrop-blur-md text-white text-xs p-2.5 rounded-xl border border-white/20 text-center">
                    {property.images[activeImageIdx].caption}
                  </div>
                )}
              </div>

              {/* Thumbnail Bar */}
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                {property.images.map((img, idx) => (
                  <button
                    key={img.id}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative w-24 h-18 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                      activeImageIdx === idx ? 'border-emerald-600 scale-95 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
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
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
              <h3 className="text-sm font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">
                Key Property Specifications
              </h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-slate-400 font-medium block">Total Area</span>
                  <strong className="text-slate-900 font-bold text-sm block mt-0.5">
                    {property.dimensions.sqFt} Sq.Ft
                  </strong>
                  {property.dimensions.cents && (
                    <span className="text-[11px] text-emerald-700 font-semibold">({property.dimensions.cents} Cents)</span>
                  )}
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-slate-400 font-medium block">Facing Direction</span>
                  <strong className="text-slate-900 font-bold text-sm block mt-0.5">
                    {property.facing}
                  </strong>
                  <span className="text-[11px] text-slate-500">100% Vastu Clear</span>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-slate-400 font-medium block">Road Width</span>
                  <strong className="text-slate-900 font-bold text-sm block mt-0.5">
                    {property.roadWidthFt} Ft Blacktop
                  </strong>
                  <span className="text-[11px] text-slate-500">Heavy vehicle access</span>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-slate-400 font-medium block">Patta Status</span>
                  <strong className="text-emerald-800 font-bold text-sm block mt-0.5">
                    {property.pattaStatus}
                  </strong>
                  <span className="text-[11px] text-emerald-700">Immediate Transfer</span>
                </div>
              </div>
            </div>

            {/* Legal Approvals Verification Banner */}
            <div className="bg-emerald-950 text-white p-6 rounded-3xl border border-emerald-800 space-y-3">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                <ShieldCheck className="w-5 h-5" />
                <span>Govt Approvals &amp; Document Clearance</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                {property.dtcpNumber && (
                  <div className="p-3 bg-emerald-900/80 rounded-xl border border-emerald-700">
                    <span className="text-emerald-300 block text-[11px]">DTCP Approval Order:</span>
                    <span className="font-mono font-bold text-white text-xs">{property.dtcpNumber}</span>
                  </div>
                )}
                {property.reraNumber && (
                  <div className="p-3 bg-emerald-900/80 rounded-xl border border-emerald-700">
                    <span className="text-emerald-300 block text-[11px]">Tamil Nadu RERA ID:</span>
                    <span className="font-mono font-bold text-white text-xs">{property.reraNumber}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Description & Overview */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-base font-bold text-slate-900">
                Detailed Property Overview
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                {property.description}
              </p>

              {/* Amenities List */}
              <div className="pt-4 border-t border-slate-100">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">
                  Infrastructure &amp; Layout Amenities:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {property.amenities.map((amenity, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-slate-700 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Nearby Madurai Landmarks */}
            {property.nearbyLandmarks.length > 0 && (
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-emerald-700" />
                  <span>Proximity &amp; Distance to Madurai Landmarks</span>
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {property.nearbyLandmarks.map((lm, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                      <span className="font-semibold text-slate-800">{lm.name}</span>
                      <span className="font-extrabold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        {lm.distance}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Right Column (Agent Contact + Free Site Visit Form + EMI Calc Preview) */}
          <div className="lg:col-span-4 space-y-6 sticky top-24">
            
            {/* Free Site Visit Booking Card */}
            <div className="bg-white p-6 rounded-3xl border border-emerald-300 shadow-lg space-y-5">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-emerald-100 text-emerald-800 rounded-2xl">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-['Outfit',sans-serif]">
                    Book Free Site Visit
                  </h3>
                  <p className="text-xs text-slate-500">
                    Free AC Cab Pick &amp; Drop in Madurai
                  </p>
                </div>
              </div>

              {visitBooked ? (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-emerald-700 mx-auto" />
                  <h4 className="font-bold text-emerald-900 text-sm">Site Visit Requested!</h4>
                  <p className="text-xs text-emerald-700">
                    Our Madurai coordinator is contacting you over phone/WhatsApp to confirm your pickup location.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleBookVisitSubmit} className="space-y-3 text-xs">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Anand Kumar"
                      value={visitorName}
                      onChange={(e) => setVisitorName(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-emerald-600"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Mobile / WhatsApp Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 98421 XXXXX"
                      value={visitorPhone}
                      onChange={(e) => setVisitorPhone(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-emerald-600"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Preferred Visit Date</label>
                    <input
                      type="date"
                      value={siteVisitDate}
                      onChange={(e) => setSiteVisitDate(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-emerald-600"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer"
                  >
                    Confirm Free Site Visit (Madurai)
                  </button>
                </form>
              )}

              {/* Direct WhatsApp Button */}
              <div className="pt-2 border-t border-slate-100">
                <a
                  href={generateWhatsAppLink('917200129696', `Vanakkam Namma Nilam! Please share layout plan, survey sketch & price breakdown for property: "${property.title}" (Ref: ${property.id})`)}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Instant WhatsApp Inquiry</span>
                </a>
              </div>
            </div>

            {/* Verified Agent Box */}
            <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Assigned Madurai Land Advisor</span>
              <div className="flex items-center gap-3">
                <img
                  src={property.agent.avatarUrl}
                  alt={property.agent.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-emerald-600 shrink-0"
                />
                <div>
                  <h4 className="font-bold text-sm text-slate-900">{property.agent.name}</h4>
                  <p className="text-xs text-emerald-700 font-semibold">{property.agent.badge}</p>
                </div>
              </div>

              <div className="space-y-2 pt-1 text-xs font-bold">
                <a
                  href={`tel:${property.agent.phone}`}
                  className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-700 text-white rounded-xl flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-400" />
                  <span>Call: {property.agent.phone}</span>
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
