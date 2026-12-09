import React, { useState, useMemo } from 'react';
import { Property, PropertyFilter } from '../../types';
import { PropertyCard } from '../common/PropertyCard';
import { 
  Search, 
  Filter, 
  MapPin, 
  RotateCcw, 
  Grid3X3, 
  List, 
  ShieldCheck, 
  SlidersHorizontal, 
  Compass, 
  IndianRupee,
  Layers,
  ArrowUpDown,
  Building,
  CheckCircle2
} from 'lucide-react';
import { MADURAI_AREAS } from '../../data/mockProperties';
import { formatPriceINR } from '../../utils/formatters';

interface PropertyListingViewProps {
  properties: Property[];
  onSelectProperty: (property: Property) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  initialFilter?: Partial<PropertyFilter>;
}

export const PropertyListingView: React.FC<PropertyListingViewProps> = ({
  properties,
  onSelectProperty,
  favorites,
  onToggleFavorite,
  initialFilter
}) => {
  const [searchQuery, setSearchQuery] = useState(initialFilter?.query || '');
  const [selectedArea, setSelectedArea] = useState(initialFilter?.area || 'All Locations');
  const [selectedType, setSelectedType] = useState(initialFilter?.propertyType || 'all');
  const [listingType, setListingType] = useState(initialFilter?.listingType || 'all');
  const [maxPrice, setMaxPrice] = useState<number>(initialFilter?.maxPrice || 10000000); // 1 Cr
  const [selectedFacing, setSelectedFacing] = useState(initialFilter?.facing || 'all');
  const [dtcpOnly, setDtcpOnly] = useState(initialFilter?.dtcpOnly || false);
  const [sortBy, setSortBy] = useState<string>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Filter & Sort properties
  const filteredProperties = useMemo(() => {
    return properties.filter(prop => {
      // Search text
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = prop.title.toLowerCase().includes(q);
        const matchesArea = prop.location.area.toLowerCase().includes(q);
        const matchesLandmark = prop.location.landmark.toLowerCase().includes(q);
        const matchesType = prop.propertyType.toLowerCase().includes(q);
        if (!matchesTitle && !matchesArea && !matchesLandmark && !matchesType) return false;
      }

      // Area
      if (selectedArea !== 'All Locations' && prop.location.area !== selectedArea) {
        return false;
      }

      // Property Type
      if (selectedType !== 'all' && prop.propertyType !== selectedType) {
        return false;
      }

      // Listing Type (Sale / Rent)
      if (listingType !== 'all' && prop.listingType !== listingType) {
        return false;
      }

      // Price
      if (prop.price > maxPrice) {
        return false;
      }

      // Facing
      if (selectedFacing !== 'all' && !prop.facing.toLowerCase().includes(selectedFacing.toLowerCase())) {
        return false;
      }

      // DTCP Only
      if (dtcpOnly && !prop.approvals.includes('DTCP')) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'area-desc') return b.dimensions.sqFt - a.dimensions.sqFt;
      if (sortBy === 'popular') return b.viewsCount - a.viewsCount;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [properties, searchQuery, selectedArea, selectedType, listingType, maxPrice, selectedFacing, dtcpOnly, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedArea('All Locations');
    setSelectedType('all');
    setListingType('all');
    setMaxPrice(10000000);
    setSelectedFacing('all');
    setDtcpOnly(false);
    setSortBy('newest');
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Banner Header */}
        <div className="mb-8 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-800">
            <MapPin className="w-3.5 h-3.5" />
            <span>Madurai Real Estate Directory</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-['Outfit',sans-serif]">
            Madurai Plots &amp; Homes Search <br className="hidden sm:inline" />
            <span className="text-slate-600 text-lg sm:text-2xl font-semibold">
              (Explore Verified Madurai Properties)
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 max-w-2xl">
            Browse genuine DTCP/RERA plots, individual homes, farm land, and commercial properties with live filters and direct WhatsApp connectivity.
          </p>
        </div>

        {/* Top Control Bar (Search + Quick Actions) */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Main Search Input */}
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by locality, DTCP, landmark..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-emerald-600 focus:ring-1 focus:ring-emerald-600"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-700"
              >
                ✕
              </button>
            )}
          </div>

          {/* Sort By & View Toggles */}
          <div className="flex items-center justify-between md:justify-end w-full md:w-auto gap-3 text-xs">
            <div className="flex items-center gap-1.5">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-emerald-600 cursor-pointer"
              >
                <option value="newest">Newest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="area-desc">Area: Largest First</option>
                <option value="popular">Most Viewed</option>
              </select>
            </div>

            {/* View Mode Toggle */}
            <div className="hidden sm:flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'grid' ? 'bg-white text-emerald-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'
                }`}
                title="Grid View"
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'list' ? 'bg-white text-emerald-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'
                }`}
                title="List View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Filter Toggle Button */}
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="lg:hidden flex items-center gap-1.5 px-3 py-2 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl font-bold"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>
          </div>
        </div>

        {/* Layout Grid: Sidebar Filters + Main Results */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Sidebar Filters */}
          <div className={`lg:col-span-3 space-y-6 ${showMobileFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-6 sticky top-24">
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                  <Filter className="w-4 h-4 text-emerald-700" />
                  <span>Filter Properties</span>
                </span>
                <button
                  onClick={handleResetFilters}
                  className="text-[11px] font-bold text-amber-600 hover:text-amber-800 flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>

              {/* Madurai Locality */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 block">Madurai Area / Locality</label>
                <select
                  value={selectedArea}
                  onChange={(e) => setSelectedArea(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-emerald-600"
                >
                  {MADURAI_AREAS.map((area, idx) => (
                    <option key={idx} value={area}>{area}</option>
                  ))}
                </select>
              </div>

              {/* Property Category */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 block">Property Type</label>
                <div className="grid grid-cols-2 gap-1.5 text-xs">
                  {[
                    { id: 'all', label: 'All' },
                    { id: 'plot', label: 'Plots' },
                    { id: 'villa', label: 'Villas' },
                    { id: 'house', label: 'Houses' },
                    { id: 'farmland', label: 'Farmland' },
                    { id: 'commercial', label: 'Commercial' },
                  ].map(t => (
                    <button
                      key={t.id}
                      onClick={() => setSelectedType(t.id)}
                      className={`px-2 py-1.5 rounded-lg border text-xs font-medium text-center transition-colors cursor-pointer ${
                        selectedType === t.id
                          ? 'bg-emerald-700 text-white font-bold border-emerald-700'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Listing Type (Sale vs Rent) */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 block">Listing Type</label>
                <div className="grid grid-cols-3 gap-1 text-xs">
                  {[
                    { id: 'all', label: 'All' },
                    { id: 'sale', label: 'For Sale' },
                    { id: 'rent', label: 'For Rent' },
                  ].map(lt => (
                    <button
                      key={lt.id}
                      onClick={() => setListingType(lt.id)}
                      className={`py-1.5 rounded-lg text-xs font-medium border text-center transition-colors cursor-pointer ${
                        listingType === lt.id
                          ? 'bg-emerald-800 text-white font-bold border-emerald-800'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {lt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Max Budget Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-bold text-slate-700">Max Budget</label>
                  <span className="font-extrabold text-emerald-800 text-xs bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    {formatPriceINR(maxPrice)}
                  </span>
                </div>
                <input
                  type="range"
                  min="500000"
                  max="15000000"
                  step="250000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-700"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>₹5L</span>
                  <span>₹75L</span>
                  <span>₹1.5Cr+</span>
                </div>
              </div>

              {/* Facing Direction */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 block">Vastu Facing Direction</label>
                <select
                  value={selectedFacing}
                  onChange={(e) => setSelectedFacing(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-emerald-600"
                >
                  <option value="all">Any Facing Direction</option>
                  <option value="North">North Facing</option>
                  <option value="East">East Facing</option>
                  <option value="South">South Facing</option>
                  <option value="West">West Facing</option>
                  <option value="North-East">North-East Facing</option>
                </select>
              </div>

              {/* DTCP Only Toggle Checkbox */}
              <div className="pt-2 border-t border-slate-100">
                <label className="flex items-center gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={dtcpOnly}
                    onChange={(e) => setDtcpOnly(e.target.checked)}
                    className="w-4 h-4 rounded text-emerald-700 focus:ring-emerald-600 cursor-pointer accent-emerald-700"
                  />
                  <span className="text-xs font-bold text-slate-800 flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-700" />
                    <span>DTCP Approved Only</span>
                  </span>
                </label>
              </div>

            </div>
          </div>

          {/* Right Main Results Grid */}
          <div className="lg:col-span-9 space-y-6">
            
            {/* Results Count & Active Filters Pills */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="font-bold text-slate-700">
                Showing <span className="text-emerald-800 font-extrabold">{filteredProperties.length}</span> Verified Properties in Madurai
              </div>

              {/* Active Badges */}
              <div className="flex flex-wrap items-center gap-1.5">
                {selectedArea !== 'All Locations' && (
                  <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-900 font-semibold text-[11px] flex items-center gap-1">
                    {selectedArea}
                    <button onClick={() => setSelectedArea('All Locations')} className="text-xs font-bold">✕</button>
                  </span>
                )}
                {selectedType !== 'all' && (
                  <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-900 font-semibold text-[11px] capitalize flex items-center gap-1">
                    {selectedType}
                    <button onClick={() => setSelectedType('all')} className="text-xs font-bold">✕</button>
                  </span>
                )}
                {dtcpOnly && (
                  <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 font-semibold text-[11px] flex items-center gap-1">
                    DTCP Approved
                    <button onClick={() => setDtcpOnly(false)} className="text-xs font-bold">✕</button>
                  </span>
                )}
              </div>
            </div>

            {/* Properties Grid or Empty State */}
            {filteredProperties.length > 0 ? (
              <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}>
                {filteredProperties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    onSelect={onSelectProperty}
                    isFavorite={favorites.includes(property.id)}
                    onToggleFavorite={onToggleFavorite}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-4 shadow-xs">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="font-extrabold text-lg text-slate-900">No properties matched your search</h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Try adjusting the budget slider, clearing filters, or contacting our team directly on WhatsApp for unlisted properties.
                </p>
                <div className="pt-2 flex justify-center gap-3">
                  <button
                    onClick={handleResetFilters}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl"
                  >
                    Reset All Filters
                  </button>
                  <a
                    href="https://wa.me/917200129696?text=Hi%20Namma%20Nilam%2C%20I%20am%20looking%20for%20a%20property%20in%20Madurai."
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-xl"
                  >
                    Request Custom Property
                  </a>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
