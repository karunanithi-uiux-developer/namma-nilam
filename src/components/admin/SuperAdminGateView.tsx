import React from 'react';
import { 
  ShieldAlert, 
  ArrowLeft, 
  Building2, 
  Lock, 
  CheckCircle2, 
  HelpCircle,
  Phone
} from 'lucide-react';
import { SuperAdminLoginForm } from './SuperAdminLoginForm';
import { SuperAdminSession } from '../../utils/adminAuth';

interface SuperAdminGateViewProps {
  targetTab: 'dashboard' | 'post-property' | string;
  onLoginSuccess: (session: SuperAdminSession) => void;
  onReturnHome: () => void;
}

export const SuperAdminGateView: React.FC<SuperAdminGateViewProps> = ({
  targetTab,
  onLoginSuccess,
  onReturnHome
}) => {
  const featureTitle = targetTab === 'dashboard' 
    ? 'Madurai Properties Admin Dashboard' 
    : 'Post Property Super Admin Engine';

  const featureDescription = targetTab === 'dashboard'
    ? 'Manage live inventory, update pricing, edit details, and upload/replace up to 6 verified site photos.'
    : 'Create and publish official DTCP & RERA approved listings directly to the Namma Nilam marketplace.';

  return (
    <div className="min-h-[80vh] bg-slate-50/80 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-xl w-full">
        {/* Breadcrumb / Return */}
        <div className="mb-6 flex items-center justify-between">
          <button
            onClick={onReturnHome}
            className="flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-emerald-800 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Public Website</span>
          </button>

          <span className="text-[11px] font-mono text-slate-600 font-semibold flex items-center gap-1">
            <Lock className="w-3.5 h-3.5 text-amber-600" />
            Access Restricted: Super Admin Only
          </span>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden p-6 sm:p-10">
          
          {/* Target feature notification banner */}
          <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
            <div className="p-2 rounded-xl bg-emerald-800 text-white shrink-0 mt-0.5">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-emerald-950 text-sm">
                {featureTitle}
              </h4>
              <p className="text-xs text-emerald-800/90 mt-0.5 leading-relaxed">
                {featureDescription}
              </p>
            </div>
          </div>

          {/* Login Form */}
          <SuperAdminLoginForm
            targetFeatureName={featureTitle}
            onSuccess={onLoginSuccess}
          />

          {/* Security details footer */}
          <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-2">
            <span className="flex items-center gap-1 text-slate-600">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              Namma Nilam Properties Super Admin Console
            </span>
            <a 
              href="tel:+917200129696"
              className="flex items-center gap-1 text-slate-600 hover:text-emerald-800 font-semibold"
            >
              <Phone className="w-3.5 h-3.5 text-amber-500" />
              Admin Help: +91 7200129696
            </a>
          </div>

        </div>
      </div>
    </div>
  );
};
