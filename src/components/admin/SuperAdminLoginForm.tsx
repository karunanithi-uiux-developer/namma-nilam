import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  KeyRound, 
  AlertCircle, 
  CheckCircle2, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { 
  SUPER_ADMIN_CREDENTIALS, 
  validateSuperAdminCredentials, 
  saveSuperAdminSession,
  SuperAdminSession 
} from '../../utils/adminAuth';

interface SuperAdminLoginFormProps {
  onSuccess: (session: SuperAdminSession) => void;
  targetFeatureName?: string;
  onCancel?: () => void;
}

export const SuperAdminLoginForm: React.FC<SuperAdminLoginFormProps> = ({
  onSuccess,
  targetFeatureName,
  onCancel
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    setTimeout(() => {
      const isValid = validateSuperAdminCredentials(username, password);

      if (isValid) {
        const session: SuperAdminSession = {
          email: SUPER_ADMIN_CREDENTIALS.username,
          name: SUPER_ADMIN_CREDENTIALS.name,
          role: 'super_admin',
          loginTime: new Date().toISOString()
        };

        if (rememberMe) {
          saveSuperAdminSession(session);
        }
        setIsLoading(false);
        onSuccess(session);
      } else {
        setIsLoading(false);
        setError('Invalid Super Admin credentials. Please verify your email and password.');
      }
    }, 400);
  };

  const handleAutoFill = () => {
    setUsername(SUPER_ADMIN_CREDENTIALS.username);
    setPassword(SUPER_ADMIN_CREDENTIALS.password);
    setError(null);
  };

  return (
    <div className="w-full">
      {/* Super Admin Header Badge */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-950 text-amber-400 border border-amber-400/40 shadow-lg shadow-emerald-950/20 mb-3">
          <ShieldCheck className="w-8 h-8 text-amber-400" />
        </div>
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-xs font-black tracking-wide uppercase mb-1">
          <Sparkles className="w-3 h-3 text-amber-600" />
          Super Admin Control
        </div>
        <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
          Super Admin Authorization
        </h3>
        <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
          {targetFeatureName ? (
            <>Restricted access to <strong>{targetFeatureName}</strong>. Please sign in with your verified Super Admin credentials.</>
          ) : (
            'Enter the authorized administrator credentials to manage property inventory and publishing.'
          )}
        </p>
      </div>

      {/* Helper Quick-Fill Card */}
      {/* <div className="mb-5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="font-bold text-slate-700 flex items-center gap-1">
            <KeyRound className="w-3.5 h-3.5 text-emerald-700" />
            Configured Super Admin Access:
          </span>
          <button
            type="button"
            onClick={handleAutoFill}
            className="px-2 py-0.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded text-[11px] font-bold transition-colors cursor-pointer shadow-xs"
          >
            Auto-Fill Credentials
          </button>
        </div>
        <div className="grid grid-cols-1 gap-1 text-[11px] text-slate-600 font-mono bg-white p-2 rounded-lg border border-slate-200/80">
          <div><span className="text-slate-400 select-none">User: </span><span className="font-semibold text-slate-900">{SUPER_ADMIN_CREDENTIALS.username}</span></div>
          <div><span className="text-slate-400 select-none">Pass: </span><span className="font-semibold text-slate-900">••••••••••••••••••••••••</span></div>
        </div>
      </div> */}

      {error && (
        <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          <span className="font-medium">{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Super Admin Username / Email
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Mail className="w-4 h-4" />
            </div>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="propertiesnammanilam@gmail.com"
              className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-300 rounded-xl text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent transition-all"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Super Admin Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Lock className="w-4 h-4" />
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••••••"
              className="w-full pl-9 pr-10 py-2.5 bg-white border border-slate-300 rounded-xl text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
              title={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs pt-1">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded text-emerald-800 focus:ring-emerald-600 border-slate-300"
            />
            <span className="text-slate-600 font-medium">Keep Super Admin logged in</span>
          </label>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row gap-2">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="w-full sm:w-1/3 py-2.5 px-4 rounded-xl border border-slate-300 text-slate-700 font-bold text-xs hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex-1 py-2.5 px-4 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 active:scale-98"
          >
            {isLoading ? (
              <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span>Sign In as Super Admin</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
