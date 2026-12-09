import React, { useState } from 'react';
import { Logo } from './Logo';
import { 
  PlusCircle, 
  Phone, 
  Menu, 
  X, 
  Code2, 
  MapPin, 
  ShieldCheck,
  LayoutDashboard,
  Lock,
  LogOut,
  Sparkles,
  UserCheck
} from 'lucide-react';

interface HeaderProps {
  currentTab: string;
  onNavigate: (tab: string, param?: string) => void;
  favoritesCount?: number;
  onOpenSeoModal: () => void;
  isSuperAdmin?: boolean;
  superAdminEmail?: string;
  onOpenAdminLogin?: () => void;
  onAdminLogout?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onNavigate,
  onOpenSeoModal,
  isSuperAdmin = false,
  superAdminEmail,
  onOpenAdminLogin,
  onAdminLogout
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'listings', label: 'All Properties' },
    { id: 'about', label: 'About Us' },
    { id: 'blog', label: 'Real Estate Guide' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs transition-all">
      {/* Top Banner with Madurai Hotline, Super Admin Status & SEO trust points */}
      <div className="bg-emerald-900 text-emerald-100 text-xs py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 font-medium text-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              100% DTCP & RERA Approved Layouts • Verified Clear Patta Documents
            </span>
            <span className="text-emerald-400/50">|</span>
            <span className="flex items-center gap-1 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              Madurai Hub: Othakadai, Thirunagar, Melur, Kappalur
            </span>
          </div>

          {/* Super Admin Status or Login Pill */}
          <div className="flex items-center gap-3">
            {/* {isSuperAdmin ? (
              <div className="flex items-center gap-2 bg-emerald-950/80 border border-amber-400/40 px-2.5 py-0.5 rounded-full text-[11px]">
                <span className="flex items-center gap-1 text-amber-300 font-bold">
                  <UserCheck className="w-3 h-3 text-amber-400" />
                  Super Admin Active
                </span>
                <span className="text-emerald-400/40">|</span>
                <span className="text-emerald-200 font-mono text-[10px] truncate max-w-[170px]" title={superAdminEmail}>
                  {superAdminEmail}
                </span>
                <button
                  onClick={onAdminLogout}
                  className="text-amber-300 hover:text-white ml-1 font-extrabold flex items-center gap-0.5 cursor-pointer"
                  title="Sign out of Super Admin"
                >
                  <LogOut className="w-3 h-3" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAdminLogin}
                className="flex items-center gap-1 text-amber-300 hover:text-white transition-colors cursor-pointer bg-emerald-950/60 hover:bg-emerald-950 px-2 py-0.5 rounded text-[11px] font-bold border border-amber-400/30"
                title="Sign in as Super Admin"
              >
                <Lock className="w-3 h-3 text-amber-400" />
                <span>Super Admin Portal</span>
              </button>
            )} */}

            {/* <button 
              onClick={onOpenSeoModal}
              className="flex items-center gap-1.5 text-emerald-200 hover:text-white transition-colors cursor-pointer bg-emerald-800/80 px-2 py-0.5 rounded text-[11px] font-semibold border border-emerald-700/60"
              title="View Next.js, Supabase SQL & SEO Structured Data Code"
            >
              <Code2 className="w-3.5 h-3.5 text-amber-400" />
              <span>Developer Hub</span>
            </button> */}
            
            <a 
              href="tel:+917200129696" 
              className="flex items-center gap-1.5 text-white hover:text-amber-300 font-bold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>+91 7200129696</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <div 
            onClick={() => onNavigate('home')} 
            className="cursor-pointer group flex items-center"
          >
            <Logo size="md" />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 p-1.5 rounded-full border border-slate-200/60">
            {navLinks.map((link) => {
              const isActive = currentTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => onNavigate(link.id)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                    isActive 
                      ? 'bg-emerald-700 text-white shadow-sm' 
                      : 'text-slate-700 hover:text-emerald-800 hover:bg-white/60'
                  }`}
                >
                  <span>{link.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Action Hub */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Dashboard shortcut button */}
            <button
              onClick={() => onNavigate('dashboard')}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-lg border transition-colors cursor-pointer ${
                currentTab === 'dashboard'
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
              }`}
              title="Admin Dashboard (Manage Inventory, Prices, Photos)"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-emerald-700" />
              <span>Dashboard</span>
              {isSuperAdmin && (
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              )}
            </button>

            {/* Post Property Button */}
            <button
              onClick={() => onNavigate('post-property')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer active:scale-95"
              title="Post Property with Super Admin Control"
            >
              <PlusCircle className="w-4 h-4 text-slate-950" />
              <span>Post Property</span>
              {isSuperAdmin ? (
                <span className="text-[10px] bg-emerald-900 text-amber-300 px-1.5 py-0.5 rounded font-extrabold uppercase ml-0.5">
                  ADMIN
                </span>
              ) : (
                <span className="text-[10px] bg-black/20 text-slate-900 px-1.5 py-0.5 rounded uppercase font-extrabold ml-0.5">
                  ADMIN ONLY
                </span>
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            {isSuperAdmin ? (
              <button
                onClick={() => onNavigate('dashboard')}
                className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-900 text-xs font-bold flex items-center gap-1"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                <span>Admin</span>
              </button>
            ) : (
              <button
                onClick={onOpenAdminLogin}
                className="px-2 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold flex items-center gap-1 border border-slate-200"
              >
                <Lock className="w-3 h-3 text-slate-500" />
                <span>Login</span>
              </button>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-100 text-slate-800 hover:bg-slate-200 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top duration-200">
          {/* Mobile Super Admin Status Banner */}
          {isSuperAdmin ? (
            <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-emerald-700" />
                <div>
                  <div className="text-xs font-bold text-emerald-950">Super Admin Active</div>
                  <div className="text-[10px] font-mono text-emerald-700 truncate max-w-[180px]">{superAdminEmail}</div>
                </div>
              </div>
              <button
                onClick={() => {
                  if (onAdminLogout) onAdminLogout();
                  setMobileMenuOpen(false);
                }}
                className="px-2.5 py-1 rounded-lg bg-white border border-red-200 text-red-600 text-xs font-bold flex items-center gap-1 shadow-xs"
              >
                <LogOut className="w-3 h-3" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-amber-700" />
                <div className="text-xs font-bold text-amber-950">Admin Controls Restricted</div>
              </div>
              <button
                onClick={() => {
                  if (onOpenAdminLogin) onOpenAdminLogin();
                  setMobileMenuOpen(false);
                }}
                className="px-2.5 py-1 rounded-lg bg-emerald-900 text-white text-xs font-bold shadow-xs"
              >
                Admin Sign In
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 gap-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  onNavigate(link.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm font-semibold flex items-center justify-between ${
                  currentTab === link.id ? 'bg-emerald-50 text-emerald-800 font-bold' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>{link.label}</span>
              </button>
            ))}

            <button
              onClick={() => {
                onNavigate('dashboard');
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-semibold flex items-center justify-between ${
                currentTab === 'dashboard' ? 'bg-emerald-50 text-emerald-800 font-bold' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>Admin &amp; Owner Dashboard</span>
              {isSuperAdmin && (
                <span className="px-1.5 py-0.5 rounded text-[10px] bg-emerald-100 text-emerald-800 font-bold">
                  Authorized
                </span>
              )}
            </button>
          </div>

          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => {
                onNavigate('post-property');
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Post Property (Super Admin Control)</span>
            </button>

            <button
              onClick={() => {
                onOpenSeoModal();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-900 text-amber-300 font-semibold text-xs"
            >
              <Code2 className="w-4 h-4" />
              <span>View Supabase Schema, Next.js 15 & SEO Code</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

