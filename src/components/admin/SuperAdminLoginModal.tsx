import React from 'react';
import { X } from 'lucide-react';
import { SuperAdminLoginForm } from './SuperAdminLoginForm';
import { SuperAdminSession } from '../../utils/adminAuth';

interface SuperAdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (session: SuperAdminSession) => void;
  targetFeatureName?: string;
}

export const SuperAdminLoginModal: React.FC<SuperAdminLoginModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  targetFeatureName
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 relative shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          title="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <SuperAdminLoginForm
          targetFeatureName={targetFeatureName}
          onSuccess={(session) => {
            onSuccess(session);
            onClose();
          }}
          onCancel={onClose}
        />
      </div>
    </div>
  );
};
