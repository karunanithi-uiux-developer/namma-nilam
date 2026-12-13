import React, { useState, useEffect, useCallback } from 'react';
import { Property } from '../../types';
import {
  createAdminProperty,
  deleteAdminProperty,
  fetchAdminLeads,
  fetchAdminProperties,
  fetchOwnerSession,
  LeadRecord,
  logoutOwner,
  OwnerUser,
  updateAdminProperty,
  updateAdminPropertyStatus,
} from '../../utils/api';
import { DashboardView } from '../dashboard/DashboardView';
import { PostPropertyView } from '../post/PostPropertyView';
import { AlertCircle, ArrowLeft, Loader2 } from 'lucide-react';

interface OwnerControlPortalProps {
  onRequireLogin: () => void;
  onReturnHome: () => void;
  onPropertiesChanged: () => void;
  onSelectPublicProperty: (property: Property) => void;
}

export const OwnerControlPortal: React.FC<OwnerControlPortalProps> = ({
  onRequireLogin,
  onReturnHome,
  onPropertiesChanged,
  onSelectPublicProperty,
}) => {
  const [ownerUser, setOwnerUser] = useState<OwnerUser | null>(null);
  const [isVerifying, setIsVerifying] = useState(true);
  const [properties, setProperties] = useState<Property[]>([]);
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [subView, setSubView] = useState<'dashboard' | 'add-property'>('dashboard');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loadOwnerData = useCallback(async () => {
    setErrorMessage(null);
    const [propsList, leadsList] = await Promise.all([
      fetchAdminProperties(),
      fetchAdminLeads().catch(() => [] as LeadRecord[]),
    ]);
    setProperties(propsList);
    setLeads(leadsList);
  }, []);

  useEffect(() => {
    let active = true;

    async function verifyAndLoad() {
      try {
        const session = await fetchOwnerSession();
        if (!active) return;

        if (!session.authenticated || !session.user) {
          onRequireLogin();
          return;
        }

        setOwnerUser(session.user);
        await loadOwnerData();
      } catch (err) {
        if (!active) return;
        const message = err instanceof Error ? err.message : 'Unable to verify owner session.';
        if (message.toLowerCase().includes('unauthorized') || message.toLowerCase().includes('authentication')) {
          onRequireLogin();
          return;
        }
        setErrorMessage(message);
      } finally {
        if (active) setIsVerifying(false);
      }
    }

    verifyAndLoad();
    return () => {
      active = false;
    };
  }, [loadOwnerData, onRequireLogin]);

  const handleLogout = async () => {
    await logoutOwner();
    onRequireLogin();
  };

  const handleAddProperty = async (newProperty: Partial<Property>) => {
    const created = await createAdminProperty(newProperty);
    setProperties((prev) => [created, ...prev]);
    onPropertiesChanged();
  };

  const handleUpdateProperty = async (updatedProperty: Property) => {
    const saved = await updateAdminProperty(updatedProperty.id, updatedProperty);
    setProperties((prev) => prev.map((p) => (p.id === saved.id ? saved : p)));
    onPropertiesChanged();
  };

  const handleUpdateStatus = async (id: string, status: Property['status']) => {
    const saved = await updateAdminPropertyStatus(id, status);
    setProperties((prev) => prev.map((p) => (p.id === saved.id ? saved : p)));
    onPropertiesChanged();
  };

  const handleDeleteProperty = async (id: string) => {
    await deleteAdminProperty(id);
    setProperties((prev) => prev.filter((p) => p.id !== id));
    onPropertiesChanged();
  };

  if (isVerifying) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-slate-600 gap-3">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-700" />
        <p className="text-xs font-bold uppercase tracking-wider">Verifying Owner Authorization...</p>
      </div>
    );
  }

  if (!ownerUser) {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Minimal Private Top Utility Bar */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onReturnHome}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-emerald-800 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>View Public Website</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSubView('dashboard')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                subView === 'dashboard'
                  ? 'bg-emerald-800 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Listings Manager
            </button>
            <button
              type="button"
              onClick={() => setSubView('add-property')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                subView === 'add-property'
                  ? 'bg-emerald-800 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              + Add Property
            </button>
          </div>
        </div>
      </div>

      {errorMessage && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        </div>
      )}

      {subView === 'add-property' ? (
        <PostPropertyView
          onAddProperty={handleAddProperty}
          onBackToDashboard={() => setSubView('dashboard')}
          onViewPublicSite={onReturnHome}
          ownerEmail={ownerUser.email}
          onOwnerLogout={handleLogout}
        />
      ) : (
        <DashboardView
          properties={properties}
          leads={leads}
          onDeleteProperty={handleDeleteProperty}
          onUpdateProperty={handleUpdateProperty}
          onUpdateStatus={handleUpdateStatus}
          onAddNewProperty={() => setSubView('add-property')}
          onSelectProperty={onSelectPublicProperty}
          ownerEmail={ownerUser.email}
          onOwnerLogout={handleLogout}
        />
      )}
    </div>
  );
};
