import React, { useState } from 'react';
import { Logo } from './Logo';
import {
  Phone,
  Menu,
  X,
  MapPin,
  ShieldCheck,
  Heart,
  Calendar,
} from 'lucide-react';

interface HeaderProps {
  currentTab: string;
  onNavigate: (tab: string, param?: string) => void;
  favoritesCount?: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onNavigate,
  favoritesCount = 0,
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
      {/* Top Banner with Madurai Hotline & DTCP Trust Points */}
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

          <div className="flex items-center gap-3">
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

          {/* Public Action Hub */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => onNavigate('favorites')}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-lg border transition-colors cursor-pointer ${
                currentTab === 'favorites'
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
              }`}
              title="View Saved Wishlist"
            >
              <Heart className={`w-3.5 h-3.5 ${favoritesCount > 0 ? 'text-red-500 fill-red-500' : 'text-emerald-700'}`} />
              <span>Saved</span>
              {favoritesCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-emerald-700 text-white text-[10px] font-extrabold">
                  {favoritesCount}
                </span>
              )}
            </button>

            <button
              onClick={() => onNavigate('contact')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer active:scale-95"
            >
              <Calendar className="w-4 h-4 text-slate-950" />
              <span>Book Site Visit</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => {
                onNavigate('favorites');
                setMobileMenuOpen(false);
              }}
              className="px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-800 text-xs font-bold flex items-center gap-1 border border-slate-200 cursor-pointer"
              aria-label="Saved properties"
            >
              <Heart className={`w-3.5 h-3.5 ${favoritesCount > 0 ? 'text-red-500 fill-red-500' : 'text-slate-600'}`} />
              <span>{favoritesCount}</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-100 text-slate-800 hover:bg-slate-200 cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top duration-200">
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
                onNavigate('favorites');
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-semibold flex items-center justify-between ${
                currentTab === 'favorites' ? 'bg-emerald-50 text-emerald-800 font-bold' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>Saved Shortlist</span>
              {favoritesCount > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[11px] bg-emerald-100 text-emerald-800 font-bold">
                  {favoritesCount}
                </span>
              )}
            </button>
          </div>

          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => {
                onNavigate('contact');
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Free Site Visit</span>
            </button>

            <a
              href="tel:+917200129696"
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-900 text-amber-300 font-semibold text-xs"
            >
              <Phone className="w-4 h-4" />
              <span>Call Madurai Desk: +91 7200129696</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
