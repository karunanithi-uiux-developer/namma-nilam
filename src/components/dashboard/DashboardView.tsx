import React, { useState } from 'react';
import { Property } from '../../types';
import {
  Building2,
  Users,
  CheckCircle2,
  Trash2,
  Edit3,
  PlusCircle,
  Eye,
  Download,
  ShieldCheck,
  Phone,
  MessageCircle,
  LogOut,
  AlertCircle,
} from 'lucide-react';
import { formatPriceINR } from '../../utils/formatters';
import { LeadRecord } from '../../utils/api';
import { PropertyPreviewModal } from './PropertyPreviewModal';
import { PropertyEditModal } from './PropertyEditModal';

interface DashboardViewProps {
  properties: Property[];
  leads: LeadRecord[];
  onDeleteProperty: (id: string) => Promise<void> | void;
  onUpdateProperty: (updatedProperty: Property) => Promise<void> | void;
  onUpdateStatus: (id: string, status: Property['status']) => Promise<void> | void;
  onAddNewProperty: () => void;
  onSelectProperty?: (property: Property) => void;
  ownerEmail: string;
  onOwnerLogout?: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  properties,
  leads,
  onDeleteProperty,
  onUpdateProperty,
  onUpdateStatus,
  onAddNewProperty,
  onSelectProperty,
  ownerEmail,
  onOwnerLogout,
}) => {
  const [activeTab, setActiveTab] = useState<'listings' | 'leads'>('listings');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<'all' | 'available' | 'under_deal' | 'sold'>('all');

  const [previewProperty, setPreviewProperty] = useState<Property | null>(null);
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [toastMessage, setToastMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [busyId, setBusyId] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setErrorMessage('');
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 4500);
  };

  const handleSaveProperty = async (updatedProperty: Property) => {
    try {
      await onUpdateProperty(updatedProperty);
      if (previewProperty && previewProperty.id === updatedProperty.id) {
        setPreviewProperty(updatedProperty);
      }
      showToast(`Listing "${updatedProperty.title}" successfully updated.`);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to save property updates.');
    }
  };

  const handleStatusChange = async (id: string, status: Property['status']) => {
    setBusyId(id);
    setErrorMessage('');
    try {
      await onUpdateStatus(id, status);
      showToast('Availability status updated.');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to update availability status.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteClick = async (prop: Property) => {
    const confirmed = window.confirm(`Delete "${prop.title}"? This action cannot be undone.`);
    if (!confirmed) return;

    setBusyId(prop.id);
    setErrorMessage('');
    try {
      await onDeleteProperty(prop.id);
      if (previewProperty?.id === prop.id) setPreviewProperty(null);
      showToast(`Listing "${prop.title}" deleted.`);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to delete listing.');
    } finally {
      setBusyId(null);
    }
  };

  // Aggregated Stats
  const totalListings = properties.length;
  const totalViews = properties.reduce((sum, p) => sum + (p.viewsCount || 0), 0);
  const totalAvailable = properties.filter((p) => p.status === 'available').length;
  const totalDtcp = properties.filter((p) => p.approvals.includes('DTCP')).length;

  const filteredProperties = properties.filter((p) => {
    if (selectedStatusFilter === 'all') return true;
    return p.status === selectedStatusFilter;
  });

  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(properties, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `namma_nilam_properties_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Owner Status Banner */}
        <div className="bg-emerald-950 text-white rounded-2xl p-4 sm:p-5 border border-amber-400/30 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-300 border border-amber-400/40 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase tracking-wider text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/30">
                  Owner Session Active
                </span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-emerald-100 mt-1">
                Signed in as <strong className="text-white font-mono">{ownerEmail}</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            {onOwnerLogout && (
              <button
                onClick={onOwnerLogout}
                className="px-3 py-1.5 rounded-xl bg-red-600/90 hover:bg-red-600 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            )}
          </div>
        </div>

        {/* Header & Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-800">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>Namma Nilam Owner Console</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-['Outfit',sans-serif]">
              Property Management Console
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Add, edit, delete, and manage availability status and photos for Madurai property listings.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
            <button
              onClick={handleExportJSON}
              className="px-4 py-2.5 bg-white border border-slate-300 text-slate-800 font-bold text-xs rounded-xl shadow-2xs hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
              title="Download property listings backup (JSON)"
            >
              <Download className="w-4 h-4 text-emerald-700" />
              <span>Export Backup (JSON)</span>
            </button>

            <button
              onClick={onAddNewProperty}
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
            <span className="text-[11px] text-blue-700 font-semibold">Live Listing Views</span>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
              <span>DTCP Approved</span>
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit',sans-serif]">
              {totalDtcp}
            </div>
            <span className="text-[11px] text-emerald-700 font-semibold">Verified Clearances</span>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
              <span>Buyer Inquiries</span>
              <Users className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit',sans-serif]">
              {leads.length}
            </div>
            <span className="text-[11px] text-amber-700 font-semibold">Site Visits &amp; Inquiries</span>
          </div>
        </div>

        {/* Alerts */}
        {errorMessage && (
          <div className="p-3.5 bg-red-50 border border-red-200 text-red-800 rounded-2xl text-xs font-bold flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{errorMessage}</span>
            </div>
            <button onClick={() => setErrorMessage('')} className="text-red-700 hover:text-red-950 px-2 cursor-pointer">
              Dismiss
            </button>
          </div>
        )}

        {toastMessage && (
          <div className="p-3.5 bg-emerald-100 border border-emerald-300 text-emerald-900 rounded-2xl text-xs font-bold flex items-center justify-between shadow-sm">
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
            Buyer Inquiries &amp; Leads ({leads.length})
          </button>
        </div>

        {/* Listings Table Management View */}
        {activeTab === 'listings' && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-4 sm:p-6 border-b border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Madurai Properties Inventory</h3>
                <span className="text-[11px] text-slate-500 font-medium">
                  Preview property details, update pricing/DTCP/RERA info, or upload up to 6 photos
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-500 font-medium">Filter Status:</span>
                <select
                  value={selectedStatusFilter}
                  onChange={(e) => setSelectedStatusFilter(e.target.value as 'all' | 'available' | 'under_deal' | 'sold')}
                  className="bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 font-bold text-slate-700 focus:outline-emerald-600"
                >
                  <option value="all">All Properties</option>
                  <option value="available">Available Only</option>
                  <option value="under_deal">Under Deal</option>
                  <option value="sold">Sold Out</option>
                </select>
              </div>
            </div>

            {filteredProperties.length === 0 ? (
              <div className="p-12 text-center space-y-3">
                <p className="text-sm font-bold text-slate-700">No properties found for this filter.</p>
                <button
                  onClick={onAddNewProperty}
                  className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold cursor-pointer inline-flex items-center gap-1.5"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Add Your First Property</span>
                </button>
              </div>
            ) : (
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
                      const coverImg = prop.images?.find((img) => img.isCover) || prop.images?.[0];
                      const photoCount = prop.images?.length || 0;
                      const isBusy = busyId === prop.id;

                      return (
                        <tr key={prop.id} className="hover:bg-slate-50/70 transition-colors">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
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
                                />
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
                                  {prop.approvals.includes('DTCP') && (
                                    <span className="px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                                      DTCP
                                    </span>
                                  )}
                                  {prop.approvals.includes('RERA') && (
                                    <span className="px-1.5 py-0.2 rounded bg-blue-100 text-blue-800 text-[10px] font-bold">
                                      RERA
                                    </span>
                                  )}
                                  {prop.featured && (
                                    <span className="px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 text-[10px] font-bold">
                                      Featured
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </td>

                          <td className="p-4 font-semibold text-slate-800">{prop.location.area}, Madurai</td>

                          <td className="p-4">
                            <span className="capitalize font-bold text-slate-800 block">{prop.propertyType}</span>
                            <span className="text-[11px] text-slate-500">{prop.dimensions.sqFt} Sq.Ft</span>
                          </td>

                          <td className="p-4 font-extrabold text-emerald-800 text-sm">
                            {formatPriceINR(prop.price)}
                          </td>

                          <td className="p-4">
                            <select
                              disabled={isBusy}
                              value={prop.status}
                              onChange={(e) => handleStatusChange(prop.id, e.target.value as Property['status'])}
                              className={`px-2.5 py-1 rounded-lg font-extrabold text-[11px] border cursor-pointer disabled:opacity-60 ${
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
                              <button
                                onClick={() => setPreviewProperty(prop)}
                                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                                title="Preview property details"
                              >
                                <Eye className="w-4 h-4" />
                              </button>

                              <button
                                onClick={() => setEditingProperty(prop)}
                                className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 transition-colors cursor-pointer"
                                title="Edit listing details & photos"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>

                              <button
                                disabled={isBusy}
                                onClick={() => handleDeleteClick(prop)}
                                className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors cursor-pointer disabled:opacity-60"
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
            )}
          </div>
        )}

        {/* Leads Tab */}
        {activeTab === 'leads' && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-6 space-y-4">
            <h3 className="font-bold text-slate-900 text-sm">
              Buyer Inquiries &amp; Site Visit Requests
            </h3>

            {leads.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500 bg-slate-50 rounded-2xl border border-slate-200">
                No inquiries recorded yet. Site visit bookings and contact form submissions will appear here automatically.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                {leads.map((lead) => (
                  <div key={lead.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-slate-900 text-sm">{lead.name}</span>
                      <span className="text-[10px] text-slate-400">
                        {new Date(lead.createdAt).toLocaleDateString('en-IN')}
                      </span>
                    </div>

                    {lead.propertyTitle && (
                      <p className="text-slate-600 font-medium line-clamp-2">
                        Property: <strong className="text-slate-800">{lead.propertyTitle}</strong>
                      </p>
                    )}

                    {lead.message && <p className="text-slate-600 line-clamp-2">{lead.message}</p>}

                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500">
                        {lead.area ? `Area: ${lead.area}` : ''} {lead.budget ? `• ${lead.budget}` : ''}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px] uppercase">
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
            )}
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
          onViewFullListing={(prop) => {
            setPreviewProperty(null);
            if (onSelectProperty) onSelectProperty(prop);
          }}
        />

        {/* Full Edit & 6 Photo Upload Modal */}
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
