import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  IndianRupee, 
  Home, 
  Sparkles, 
  ShieldCheck, 
  Compass, 
  PhoneCall, 
  ArrowRight, 
  Building2, 
  CheckCircle2,
  TreePine,
  Layers,
  ChevronRight,
  Landmark,
  BadgePercent,
  Calendar,
  MessageCircle,
  Eye
} from 'lucide-react';
import { MADURAI_AREAS } from '../../data/mockProperties';
import { formatPriceINR } from '../../utils/formatters';

// Import Generated Modern Madurai Real Estate Banners
import maduraiBannerImage from '../../assets/images/madurai_modern_banner_1788104413905.jpg';
import maduraiVillaPlotImage from '../../assets/images/madurai_villas_plot_1788104430817.jpg';

interface Hero3DProps {
  onSearch: (params: { area?: string; type?: string; maxPrice?: number; listingType?: string }) => void;
  onNavigate: (tab: string, param?: string) => void;
}

export const Hero3D: React.FC<Hero3DProps> = ({ onSearch, onNavigate }) => {
  const [activeListingType, setActiveListingType] = useState<'sale' | 'rent' | 'plot'>('sale');
  const [selectedArea, setSelectedArea] = useState('All Locations');
  const [selectedType, setSelectedType] = useState('all');
  const [budgetLimit, setBudgetLimit] = useState(5000000); // 50 Lakhs default
  const [activeBannerSlide, setActiveBannerSlide] = useState(0);

  const bannerSlides = [
    {
      title: "Madurai's Premier DTCP & RERA Approved Plots",
      subtitle: "Gated communities with black tar roads, streetlights & sweet water in Othakadai, Melur & Thirunagar.",
      badge: "⭐ 100% Legal Clear Title & Patta Guarantee",
      image: maduraiBannerImage,
      tag: "Othakadai & AIIMS Corridor",
      startingPrice: "₹6.5 Lakhs onwards"
    },
    {
      title: "Ultra-Modern Independent Houses & Luxury Villas",
      subtitle: "Custom-built architect designed 2 & 3 BHK homes with covered car parking & modular interior amenities.",
      badge: "🏡 Ready-to-Occupy in Prime Madurai Hubs",
      image: maduraiVillaPlotImage,
      tag: "Thirunagar & Iyer Bungalow",
      startingPrice: "₹42 Lakhs onwards"
    }
  ];

  const handleExecuteSearch = () => {
    onSearch({
      area: selectedArea === 'All Locations' ? undefined : selectedArea,
      type: selectedType === 'all' ? (activeListingType === 'plot' ? 'plot' : undefined) : selectedType,
      maxPrice: budgetLimit,
      listingType: activeListingType === 'rent' ? 'rent' : 'sale'
    });
    onNavigate('listings');
  };

  const quickFilterPills = [
    { label: '🌟 DTCP Plots in Othakadai', area: 'Othakadai', type: 'plot' },
    { label: '🏥 Near AIIMS / Kappalur Corridor', area: 'Kappalur (AIIMS Corridor)', type: 'plot' },
    { label: '🏡 Thirunagar Individual Villas', area: 'Thirunagar', type: 'villa' },
    { label: '🌴 Melur Farmland (Thottam)', area: 'Melur Ring Road', type: 'farmland' },
    { label: '💰 Budget Under ₹25 Lakhs', maxPrice: 2500000 },
  ];

  return (
    <section className="relative overflow-hidden bg-linear-to-b from-emerald-950 via-emerald-900 to-teal-950 text-white pt-6 pb-16 lg:pt-10 lg:pb-24">
      
      {/* Background Decorative Pattern & Radiant Positive Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-800/40 via-emerald-950/80 to-teal-950 pointer-events-none"></div>
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-20 right-10 w-96 h-96 bg-amber-400/15 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Trust & Heritage Header Pill */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-emerald-800/60">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-900/90 text-emerald-200 border border-emerald-400/40 text-xs font-bold shadow-xs">
            <Landmark className="w-3.5 h-3.5 text-amber-400" />
            <span>Madurai Real Estate &amp; Land Registry Portal</span>
            <span className="hidden md:inline text-emerald-300">• DTCP &amp; RERA Certified</span>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-xs font-medium text-emerald-100">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>100% Legal Patta Verification</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-amber-400" />
              <span>1,500+ Madurai Plots Registered</span>
            </span>
            <a 
              href="https://wa.me/917200129696?text=Hello%20Namma%20Nilam,%20I%20am%20looking%20for%20a%20property%20in%20Madurai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-300 hover:text-amber-200 font-bold flex items-center gap-1 transition-colors bg-emerald-900/60 px-2.5 py-1 rounded-full border border-emerald-600/40"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp: 7200129696</span>
            </a>
          </div>
        </div>

        {/* Hero Main Grid: Modern Madurai Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
          
          {/* Left Column: Headlines & Call to Actions */}
          <div className="lg:col-span-7 space-y-5 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-amber-400/20 text-amber-300 border border-amber-400/40 text-xs font-extrabold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Smart City Madurai Growth Corridors</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-5xl font-black tracking-tight font-['Outfit',sans-serif] leading-[1.12] text-white">
              Buy &amp; Sell Land in Madurai <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-300 via-amber-200 to-yellow-300">
                100% Verified DTCP Plots &amp; Homes
              </span>
            </h1>

            <p className="text-sm sm:text-base text-emerald-100/90 max-w-2xl leading-relaxed">
              Explore premium approved residential layouts, corner plots, luxury independent villas, and agriculture farm lands across Madurai with direct site visits and transparent title deed checks.
            </p>

            {/* Quick Action Badges */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => onNavigate('listings')}
                className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm rounded-xl shadow-lg shadow-emerald-950/60 transition-all flex items-center gap-2 cursor-pointer active:scale-98"
              >
                <Search className="w-4 h-4 text-slate-950" />
                <span>Explore Madurai Properties</span>
              </button>

              <button
                onClick={() => onNavigate('post-property')}
                className="px-5 py-3 bg-emerald-900/80 hover:bg-emerald-800 text-amber-300 border border-amber-400/40 font-bold text-xs sm:text-sm rounded-xl transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Post Your Land (Free)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Live Metrics Ticker */}
            <div className="pt-4 grid grid-cols-3 gap-3 max-w-lg">
              <div className="p-3 rounded-xl bg-emerald-900/60 border border-emerald-600/40 backdrop-blur-md shadow-xs">
                <span className="text-[11px] text-emerald-200 block font-medium">Avg Plot Price</span>
                <strong className="text-base sm:text-lg font-black text-amber-300 font-['Outfit',sans-serif]">₹850/sq.ft</strong>
              </div>
              <div className="p-3 rounded-xl bg-emerald-900/60 border border-emerald-600/40 backdrop-blur-md shadow-xs">
                <span className="text-[11px] text-emerald-200 block font-medium">Active Plots</span>
                <strong className="text-base sm:text-lg font-black text-emerald-300 font-['Outfit',sans-serif]">150+ Ready</strong>
              </div>
              <div className="p-3 rounded-xl bg-emerald-900/60 border border-emerald-600/40 backdrop-blur-md shadow-xs">
                <span className="text-[11px] text-emerald-200 block font-medium">Free Site Visits</span>
                <strong className="text-base sm:text-lg font-black text-white font-['Outfit',sans-serif]">Everyday</strong>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Modern Madurai Banner Showcase */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border-2 border-emerald-500/40 shadow-2xl shadow-emerald-950/80 group bg-emerald-950">
              
              {/* Banner Image with subtle zoom on hover */}
              <div className="relative aspect-16/10 overflow-hidden">
                <img 
                  src={bannerSlides[activeBannerSlide].image} 
                  alt={bannerSlides[activeBannerSlide].title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-emerald-950 via-emerald-950/40 to-transparent"></div>

                {/* Top Badge */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-emerald-950/90 backdrop-blur-md text-amber-300 border border-amber-400/40 text-[11px] font-extrabold flex items-center gap-1.5 shadow-md">
                    <Sparkles className="w-3 h-3 text-amber-400" />
                    <span>{bannerSlides[activeBannerSlide].tag}</span>
                  </span>

                  <span className="px-2.5 py-1 rounded-full bg-emerald-700/90 text-white font-extrabold text-[11px] border border-emerald-300/50">
                    {bannerSlides[activeBannerSlide].startingPrice}
                  </span>
                </div>

                {/* Bottom Overlay Text */}
                <div className="absolute bottom-3 left-3 right-3 space-y-1">
                  <span className="text-[11px] font-bold text-amber-300 uppercase tracking-wider">
                    {bannerSlides[activeBannerSlide].badge}
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-white font-['Outfit',sans-serif] leading-snug">
                    {bannerSlides[activeBannerSlide].title}
                  </h3>
                  <p className="text-xs text-emerald-100/90 line-clamp-2">
                    {bannerSlides[activeBannerSlide].subtitle}
                  </p>
                </div>
              </div>

              {/* Banner Slide Toggle Bar */}
              <div className="p-3 bg-emerald-950/95 border-t border-emerald-800/60 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {bannerSlides.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveBannerSlide(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        activeBannerSlide === idx ? 'w-8 bg-amber-400' : 'w-2 bg-emerald-700 hover:bg-emerald-600'
                      }`}
                      title={`Slide ${idx + 1}`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onNavigate('listings', activeBannerSlide === 0 ? 'Othakadai' : 'Thirunagar')}
                    className="text-xs text-amber-300 hover:text-amber-200 font-bold flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>View Showcase Properties</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* 3D Glassmorphic Interactive Search Bar */}
        <div className="max-w-5xl mx-auto">
          <div className="p-4 sm:p-6 rounded-3xl shadow-2xl border border-emerald-600/40 bg-emerald-950/90 backdrop-blur-md">
            
            {/* Search Category Tabs */}
            <div className="flex items-center gap-2 mb-4 border-b border-emerald-800/80 pb-3">
              <button
                onClick={() => { setActiveListingType('sale'); setSelectedType('plot'); }}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
                  activeListingType === 'sale' && selectedType === 'plot'
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950'
                    : 'text-emerald-200 hover:bg-emerald-900/60'
                }`}
              >
                <TreePine className="w-4 h-4 text-emerald-300" />
                <span>Buy DTCP Plots</span>
              </button>

              <button
                onClick={() => { setActiveListingType('sale'); setSelectedType('villa'); }}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
                  activeListingType === 'sale' && selectedType === 'villa'
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950'
                    : 'text-emerald-200 hover:bg-emerald-900/60'
                }`}
              >
                <Home className="w-4 h-4 text-emerald-300" />
                <span>Houses &amp; Villas</span>
              </button>

              <button
                onClick={() => { setActiveListingType('rent'); setSelectedType('all'); }}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
                  activeListingType === 'rent'
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950'
                    : 'text-emerald-200 hover:bg-emerald-900/60'
                }`}
              >
                <Building2 className="w-4 h-4 text-emerald-300" />
                <span>Rentals</span>
              </button>
            </div>

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
              
              {/* Location Picker */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-emerald-200 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Madurai Locality</span>
                </label>
                <select
                  value={selectedArea}
                  onChange={(e) => setSelectedArea(e.target.value)}
                  className="w-full bg-emerald-900/90 border border-emerald-700/80 rounded-xl px-3 py-2.5 text-xs font-semibold text-white focus:outline-emerald-400 focus:ring-1 focus:ring-emerald-400 cursor-pointer"
                >
                  {MADURAI_AREAS.map((area, idx) => (
                    <option key={idx} value={area} className="bg-emerald-950 text-white">{area}</option>
                  ))}
                </select>
              </div>

              {/* Property Category */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-emerald-200 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Property Type</span>
                </label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full bg-emerald-900/90 border border-emerald-700/80 rounded-xl px-3 py-2.5 text-xs font-semibold text-white focus:outline-emerald-400 focus:ring-1 focus:ring-emerald-400 cursor-pointer"
                >
                  <option value="all" className="bg-emerald-950 text-white">All Categories</option>
                  <option value="plot" className="bg-emerald-950 text-white">Residential DTCP Plot</option>
                  <option value="villa" className="bg-emerald-950 text-white">Individual Villa</option>
                  <option value="house" className="bg-emerald-950 text-white">Independent House</option>
                  <option value="farmland" className="bg-emerald-950 text-white">Farm Land (Thottam)</option>
                  <option value="commercial" className="bg-emerald-950 text-white">Commercial Land</option>
                </select>
              </div>

              {/* Budget Limit Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-bold text-emerald-200 flex items-center gap-1">
                    <IndianRupee className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Max Budget</span>
                  </label>
                  <span className="font-extrabold text-amber-300 bg-amber-400/20 px-2 py-0.5 rounded border border-amber-400/40">
                    {formatPriceINR(budgetLimit)}
                  </span>
                </div>
                <input
                  type="range"
                  min="500000"
                  max="15000000"
                  step="250000"
                  value={budgetLimit}
                  onChange={(e) => setBudgetLimit(Number(e.target.value))}
                  className="w-full h-2.5 bg-emerald-900/90 rounded-lg appearance-none cursor-pointer accent-amber-400"
                />
              </div>

              {/* Execute Search CTA */}
              <div>
                <button
                  onClick={handleExecuteSearch}
                  className="w-full py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm rounded-xl shadow-lg shadow-emerald-950/60 transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-98"
                >
                  <Search className="w-4 h-4 text-slate-950" />
                  <span>Search Properties</span>
                </button>
              </div>

            </div>

            {/* Quick Search Hotspots Pills */}
            <div className="mt-4 pt-3 border-t border-emerald-800/80 flex flex-wrap items-center gap-2 text-xs">
              <span className="text-emerald-300 font-bold">Trending in Madurai:</span>
              {quickFilterPills.map((pill, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    onSearch({
                      area: pill.area,
                      type: pill.type,
                      maxPrice: pill.maxPrice
                    });
                    onNavigate('listings');
                  }}
                  className="px-2.5 py-1 rounded-full bg-emerald-900/90 hover:bg-emerald-800 hover:text-amber-300 text-emerald-100 font-medium transition-colors border border-emerald-700/80 cursor-pointer"
                >
                  {pill.label}
                </button>
              ))}
            </div>

          </div>
        </div>

        {/* Feature Cards Row */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto text-slate-900">
          
          <div 
            onClick={() => onNavigate('listings', 'Othakadai')}
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-emerald-500 hover:shadow-md transition-all cursor-pointer group flex items-start gap-4"
          >
            <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-700 group-hover:bg-emerald-700 group-hover:text-white transition-colors shrink-0">
              <TreePine className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm group-hover:text-emerald-800 transition-colors flex items-center gap-1">
                <span>DTCP &amp; RERA Approved Plots</span>
                <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                Gated layouts with 30ft tar roads, streetlights, sweet water, and instant registration in Othakadai, Thirunagar &amp; Melur.
              </p>
            </div>
          </div>

          <div 
            onClick={() => onNavigate('listings', 'Thirunagar')}
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-amber-500 hover:shadow-md transition-all cursor-pointer group flex items-start gap-4"
          >
            <div className="p-3 rounded-2xl bg-amber-50 text-amber-600 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors shrink-0">
              <Home className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm group-hover:text-amber-700 transition-colors flex items-center gap-1">
                <span>Individual Houses &amp; Villas</span>
                <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                Modern 2 &amp; 3 BHK independent duplex homes with covered car parking and 100% Vaastu compliance.
              </p>
            </div>
          </div>

          <div 
            onClick={() => onNavigate('post-property')}
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-emerald-500 hover:shadow-md transition-all cursor-pointer group flex items-start gap-4"
          >
            <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-700 group-hover:bg-emerald-700 group-hover:text-white transition-colors shrink-0">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm group-hover:text-emerald-800 transition-colors flex items-center gap-1">
                <span>Sell Your Land in Madurai</span>
                <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                Post with 6 original photos for free and connect directly with verified genuine cash buyers and NRI investors.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

