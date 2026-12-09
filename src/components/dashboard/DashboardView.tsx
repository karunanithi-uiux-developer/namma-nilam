import React, { useState } from 'react';
import { Property } from '../../types';
import { 
  BarChart3, 
  Building2, 
  Users, 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  Trash2, 
  Edit3, 
  PlusCircle, 
  Eye, 
  Download, 
  ShieldCheck, 
  Database,
  ExternalLink,
  Phone,
  MessageCircle,
  Camera,
  Image as ImageIcon,
  Lock,
  LogOut,
  UserCheck,
  Sparkles
} from 'lucide-react';
import { formatPriceINR } from '../../utils/formatters';
import { PropertyPreviewModal } from './PropertyPreviewModal';
import { PropertyEditModal } from './PropertyEditModal';

interface DashboardViewProps {
  properties: Property[];
  onDeleteProperty: (id: string) => void;
  onUpdateProperty: (updatedProperty: Property) => void;
  onUpdateStatus: (id: string, status: Property['status']) => void;
  onNavigate: (tab: string, param?: string) => void;
  onSelectProperty?: (property: Property) => void;
  superAdminEmail?: string;
  onAdminLogout?: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  properties,
  onDeleteProperty,
  onUpdateProperty,
  onUpdateStatus,
  onNavigate,
  onSelectProperty,
  superAdminEmail = 'propertiesnammanilam@gmail.com',
  onAdminLogout
}) => {
  const [activeTab, setActiveTab] = useState<'listings' | 'leads' | 'export'>('listings');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<'all' | 'available' | 'sold'>('all');

  // Preview & Edit Modals State
  const [previewProperty, setPreviewProperty] = useState<Property | null>(null);
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [toastMessage, setToastMessage] = useState<string>('');

  const handleSaveProperty = (updatedProperty: Property) => {
    onUpdateProperty(updatedProperty);
    // If preview modal is currently looking at this property, update preview modal state too
    if (previewProperty && previewProperty.id === updatedProperty.id) {
      setPreviewProperty(updatedProperty);
    }
    setToastMessage(`Listing ID ${updatedProperty.id} successfully updated with 6 original photos!`);
    setTimeout(() => setToastMessage(''), 4500);
  };

  // Aggregated Stats
  const totalListings = properties.length;
  const totalViews = properties.reduce((sum, p) => sum + p.viewsCount, 0);
  const totalAvailable = properties.filter(p => p.status === 'available').length;
  const totalDtcp = properties.filter(p => p.approvals.includes('DTCP')).length;

  const filteredProperties = properties.filter(p => {
    if (selectedStatusFilter === 'all') return true;
    return p.status === selectedStatusFilter;
  });

  // Export JSON (MongoDB format or Supabase schema)
  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(properties, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `namma_nilam_properties_export_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Mock leads
  const mockLeads = [
    {
      id: 'lead-1',
      name: 'R. Soundararajan',
      phone: '+91 94431 82710',
      property: 'DTCP Approved 1200 Sq.Ft Villa Plot in Othakadai',
      date: 'Today, 10:30 AM',
      budget: '₹28 Lakhs',
      status: 'Site Visit Scheduled'
    },
    {
      id: 'lead-2',
      name: 'V. Priya (NRI Buyer - Dubai)',
      phone: '+971 50 1234567',
      property: '3 BHK Contemporary Architect Villa in Thirunagar',
      date: 'Yesterday',
      budget: '₹95 Lakhs',
      status: 'Legal EC Verification in Progress'
    },
    {
      id: 'lead-3',
      name: 'M. Chellappa',
      phone: '+91 98421 55432',
      property: 'Highway Frontage 2.5 Acres Farm Land near Melur',
      date: '2 days ago',
      budget: '₹75 Lakhs',
      status: 'Price Negotiation'
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Super Admin Status Banner */}
        <div className="bg-emerald-950 text-white rounded-2xl p-4 sm:p-5 border border-amber-400/30 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-300 border border-amber-400/40 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase tracking-wider text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/30">
                  Super Admin Authorized
                </span>
                <span className="text-emerald-400 text-xs font-mono hidden md:inline">
                  Root Privileges
                </span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-emerald-100 mt-1">
                Logged in as <strong className="text-white font-mono">{superAdminEmail}</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <div className="hidden lg:block text-right">
              <span className="text-[11px] text-emerald-300 block">Inventory Control</span>
              <span className="text-xs font-bold text-white">Full Edit &amp; 6-Photo Access</span>
            </div>
            {onAdminLogout && (
              <button
                onClick={onAdminLogout}
                className="px-3 py-1.5 rounded-xl bg-red-600/90 hover:bg-red-600 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                title="Sign out from Super Admin"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Admin Logout</span>
              </button>
            )}
          </div>
        </div>

        {/* Header & Export Action */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-800">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>Namma Nilam Admin &amp; Owner Console</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-['Outfit',sans-serif]">
              Admin &amp; Listings Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Manage Madurai land listings, monitor buyer inquiries, and export database records.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <button
              onClick={handleExportJSON}
              className="px-4 py-2.5 bg-white border border-slate-300 text-slate-800 font-bold text-xs rounded-xl shadow-2xs hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
              title="Download MongoDB / Supabase compatible JSON"
            >
              <Download className="w-4 h-4 text-emerald-700" />
              <span>Export Database (JSON)</span>
            </button>

            <button
              onClick={() => onNavigate('post-property')}
              className="px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Add New Property</span>
            </button>
          </div>
        </div>

        {/* Analytics Highlights Matrix */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
              <span>Total Properties</span>
              <Building2 className="w-4 h-4 text-emerald-700" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit',sans-serif]">
              {totalListings}
            </div>
            <span className="text-[11px] text-emerald-700 font-semibold">{totalAvailable} Active for Sale/Rent</span>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
              <span>Buyer Views / Reach</span>
              <Eye className="w-4 h-4 text-blue-600" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit',sans-serif]">
              {totalViews.toLocaleString()}
            </div>
            <span className="text-[11px] text-blue-700 font-semibold">+32% Organic SEO Traffic</span>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
              <span>DTCP Approved</span>
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit',sans-serif]">
              {totalDtcp}
            </div>
            <span className="text-[11px] text-emerald-700 font-semibold">100% Legal Clearances</span>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
              <span>Active Leads</span>
              <Users className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit',sans-serif]">
              48
            </div>
            <span className="text-[11px] text-amber-700 font-semibold">WhatsApp &amp; Site Visits</span>
          </div>
        </div>

        {/* Toast Alert Banner */}
        {toastMessage && (
          <div className="p-3.5 bg-emerald-100 border border-emerald-300 text-emerald-900 rounded-2xl text-xs font-bold flex items-center justify-between shadow-sm animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>{toastMessage}</span>
            </div>
            <button 
              onClick={() => setToastMessage('')}
              className="text-emerald-700 hover:text-emerald-950 px-2 py-0.5 rounded cursor-pointer font-bold"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
          <button
            onClick={() => setActiveTab('listings')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              activeTab === 'listings' ? 'bg-emerald-700 text-white' : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            Manage Properties ({properties.length})
          </button>

          <button
            onClick={() => setActiveTab('leads')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              activeTab === 'leads' ? 'bg-emerald-700 text-white' : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            Buyer Inquiries &amp; Leads (3)
          </button>
        </div>

        {/* Listings Table Management View */}
        {activeTab === 'listings' && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-4 sm:p-6 border-b border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">
                  Madurai Properties Inventory
                </h3>
                <span className="text-[11px] text-slate-500 font-medium">
                  Preview property details, edit listing data, or replace &amp; upload up to 6 original photos
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-500 font-medium">Filter Status:</span>
                <select
                  value={selectedStatusFilter}
                  onChange={(e) => setSelectedStatusFilter(e.target.value as any)}
                  className="bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 font-bold text-slate-700 focus:outline-emerald-600"
                >
                  <option value="all">All Properties</option>
                  <option value="available">Available Only</option>
                  <option value="sold">Sold Out</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600">
                <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                  <tr>
                    <th className="p-4">Property</th>
                    <th className="p-4">Location</th>
                    <th className="p-4">Type &amp; Size</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredProperties.map((prop) => {
                    const coverImg = prop.images?.find(img => img.isCover) || prop.images?.[0];
                    const photoCount = prop.images?.length || 0;

                    return (
                      <tr key={prop.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            {/* Thumbnail with photo count badge */}
                            <div 
                              onClick={() => setPreviewProperty(prop)}
                              className="relative w-14 h-14 rounded-xl overflow-hidden border border-slate-200 shrink-0 cursor-pointer group shadow-xs"
                              title="Click to preview property"
                            >
                              <img
                                src={coverImg?.url || 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop'}
                                alt=""
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                referrerPolicy="no-referrer"
                                onError={(e) => {
                                  e.currentTarget.src = 'https://images.unsplash.com/photo-1590247813693-5541d1c609fd?q=80&w=1200&auto=format&fit=crop';
                                }}
                              />
                              <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <Eye className="w-4 h-4 text-white drop-shadow" />
                              </div>
                              <span className="absolute bottom-0.5 right-0.5 px-1 py-0.2 rounded bg-slate-900/80 text-white text-[9px] font-mono font-bold">
                                {photoCount}P
                              </span>
                            </div>

                            <div className="max-w-xs">
                              <button
                                onClick={() => setPreviewProperty(prop)}
                                className="font-bold text-slate-900 block truncate hover:text-emerald-800 text-left transition-colors cursor-pointer"
                                title="Click to preview details"
                              >
                                {prop.title}
                              </button>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-[11px] text-slate-400 font-mono">ID: {prop.id}</span>
                                {prop.approvals.includes('DTCP') && (
                                  <span className="px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                                    DTCP
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </td>

                        <td className="p-4 font-semibold text-slate-800">
                          {prop.location.area}, Madurai
                        </td>

                        <td className="p-4">
                          <span className="capitalize font-bold text-slate-800 block">{prop.propertyType}</span>
                          <span className="text-[11px] text-slate-500">{prop.dimensions.sqFt} Sq.Ft</span>
                        </td>

                        <td className="p-4 font-extrabold text-emerald-800 text-sm">
                          {formatPriceINR(prop.price)}
                        </td>

                        <td className="p-4">
                          <select
                            value={prop.status}
                            onChange={(e) => onUpdateStatus(prop.id, e.target.value as any)}
                            className={`px-2.5 py-1 rounded-lg font-extrabold text-[11px] border cursor-pointer ${
                              prop.status === 'available'
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                                : prop.status === 'sold'
                                ? 'bg-red-50 text-red-800 border-red-300'
                                : 'bg-amber-50 text-amber-800 border-amber-300'
                            }`}
                          >
                            <option value="available">Available</option>
                            <option value="under_deal">Under Deal</option>
                            <option value="under-offer">Under Offer</option>
                            <option value="sold">Sold Out</option>
                          </select>
                        </td>

                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            {/* Preview Button */}
                            <button
                              onClick={() => setPreviewProperty(prop)}
                              className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                              title="Preview property details"
                            >
                              <Eye className="w-4 h-4" />
                            </button>

                            {/* Edit Button */}
                            <button
                              onClick={() => setEditingProperty(prop)}
                              className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 transition-colors cursor-pointer"
                              title="Edit listing details &amp; upload/replace 6 photos"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>

                            {/* Delete Button */}
                            <button
                              onClick={() => onDeleteProperty(prop.id)}
                              className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors cursor-pointer"
                              title="Delete listing"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Leads Tab */}
        {activeTab === 'leads' && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-6 space-y-4">
            <h3 className="font-bold text-slate-900 text-sm">
              Real-time Inquiries Received via WhatsApp &amp; Site Visit Form
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              {mockLeads.map((lead) => (
                <div key={lead.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-sm">{lead.name}</span>
                    <span className="text-[10px] text-slate-400">{lead.date}</span>
                  </div>

                  <p className="text-slate-600 font-medium line-clamp-2">
                    Property: <strong className="text-slate-800">{lead.property}</strong>
                  </p>

                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500">Budget: <strong>{lead.budget}</strong></span>
                    <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                      {lead.status}
                    </span>
                  </div>

                  <div className="pt-2 border-t border-slate-200 flex gap-2">
                    <a
                      href={`tel:${lead.phone}`}
                      className="flex-1 py-1.5 bg-emerald-800 hover:bg-emerald-700 text-white rounded-lg text-center font-bold flex items-center justify-center gap-1 transition-colors"
                    >
                      <Phone className="w-3 h-3" /> Call
                    </a>
                    <a
                      href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-1.5 bg-emerald-700 text-white rounded-lg text-center font-bold flex items-center justify-center gap-1"
                    >
                      <MessageCircle className="w-3 h-3 fill-white" /> WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Details Preview Modal */}
        <PropertyPreviewModal
          isOpen={!!previewProperty}
          property={previewProperty}
          onClose={() => setPreviewProperty(null)}
          onEdit={(prop) => {
            setPreviewProperty(null);
            setEditingProperty(prop);
          }}
          onViewFullListing={onSelectProperty ? (prop) => onSelectProperty(prop) : undefined}
        />

        {/* Edit & Update Property Modal with 6 Original Photos Upload */}
        <PropertyEditModal
          isOpen={!!editingProperty}
          property={editingProperty}
          onClose={() => setEditingProperty(null)}
          onSave={handleSaveProperty}
        />

      </div>
    </div>
  );
};
