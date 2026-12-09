import React from 'react';
import { Logo } from './Logo';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck, 
  ExternalLink, 
  Heart, 
  CheckCircle2, 
  Send,
  Building2,
  Share2
} from 'lucide-react';
import { MADURAI_AREAS } from '../../data/mockProperties';

interface FooterProps {
  onNavigate: (tab: string, param?: string) => void;
  onOpenSeoModal: () => void;
  isSuperAdmin?: boolean;
  onOpenAdminLogin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ 
  onNavigate, 
  onOpenSeoModal,
  isSuperAdmin = false,
  onOpenAdminLogin 
}) => {
  return (
    <footer className="bg-linear-to-b from-emerald-950 via-emerald-950 to-teal-950 text-emerald-100 pt-16 pb-12 border-t border-emerald-800/80 relative overflow-hidden">
      {/* Background Ambience Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-0 left-10 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-emerald-800/60">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Logo isDark size="lg" />
            <p className="text-emerald-200/90 text-sm leading-relaxed max-w-md pt-2">
              <strong className="text-white">Namma Nilam Properties</strong> is Madurai’s leading verified real estate marketplace. We specialize in DTCP & RERA approved residential plots, individual villas, agricultural lands, and commercial sites with 100% legal title verification and direct patta transfer assistance.
            </p>
            
            <div className="flex items-center gap-3 pt-2">
              <div className="flex items-center gap-2 bg-emerald-900/90 border border-emerald-600/60 px-3 py-1.5 rounded-lg text-xs font-semibold text-emerald-200 shadow-xs">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span>TN REGINET & DTCP Verified</span>
              </div>
              <div className="flex items-center gap-2 bg-emerald-900/90 border border-amber-400/50 px-3 py-1.5 rounded-lg text-xs font-semibold text-amber-300 shadow-xs">
                <span>0% Hidden Brokerage</span>
              </div>
            </div>

            <div className="pt-4 flex flex-col gap-2">
              <div className="text-xs text-emerald-300 font-medium">Hotline & Free Site Visit Booking in Madurai:</div>
              <a 
                href="tel:+917200129696"
                className="text-xl font-black text-amber-300 hover:text-amber-200 flex items-center gap-2 transition-colors font-['Outfit',sans-serif]"
              >
                <Phone className="w-5 h-5 text-emerald-400" />
                +91 7200129696
              </a>
            </div>
          </div>

          {/* Quick Property Search Localities in Madurai */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-l-2 border-amber-400 pl-2">
              Madurai Hotspots
            </h4>
            <ul className="space-y-2 text-xs">
              {['Othakadai High Court', 'Thirunagar Ring Road', 'Kappalur AIIMS Zone', 'Alagar Kovil Road', 'Melur 4-Lane Highway', 'Mattuthavani', 'KK Nagar & Anna Nagar'].map((loc, idx) => (
                <li key={idx}>
                  <button 
                    onClick={() => onNavigate('listings', loc.split(' ')[0])}
                    className="text-emerald-200/80 hover:text-amber-300 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <span className="text-amber-400 text-[10px]">▸</span>
                    <span>Plots in {loc}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Useful Pages & Services */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-l-2 border-emerald-400 pl-2">
              Services & Guides
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('listings')} className="text-emerald-200/80 hover:text-amber-300 transition-colors cursor-pointer">
                  DTCP Approved Plots
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('listings')} className="text-emerald-200/80 hover:text-amber-300 transition-colors cursor-pointer">
                  Independent Villas & Houses
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('listings')} className="text-emerald-200/80 hover:text-amber-300 transition-colors cursor-pointer">
                  Farm Land (Thottam) for Sale
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('post-property')} className="text-emerald-200/80 hover:text-amber-300 transition-colors cursor-pointer">
                  Sell Your Land in Madurai (Free)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('blog')} className="text-emerald-200/80 hover:text-amber-300 transition-colors cursor-pointer">
                  Tamil Nadu Patta & EC Guide
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    if (isSuperAdmin) {
                      onNavigate('dashboard');
                    } else if (onOpenAdminLogin) {
                      onOpenAdminLogin();
                    } else {
                      onNavigate('dashboard');
                    }
                  }} 
                  className="text-amber-300 hover:text-white font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                  <span>Super Admin Portal {isSuperAdmin && '(Active)'}</span>
                </button>
              </li>
              <li>
                <button onClick={onOpenSeoModal} className="text-emerald-200/80 hover:text-amber-300 font-semibold cursor-pointer">
                  Developer & SEO Schema Specs
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Office & Timings */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-l-2 border-amber-400 pl-2">
              Madurai Office
            </h4>
            <div className="space-y-3 text-xs text-emerald-200/90">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>Namma Nilam Towers, Bypass Road, Near Mattuthavani Bus Stand, Madurai - 625007</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>contact@nammanilam.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Monday - Sunday: 8:00 AM - 8:30 PM</span>
              </div>
              <div className="pt-2">
                <button
                  onClick={() => onNavigate('contact')}
                  className="w-full py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs rounded-xl transition-all shadow-md shadow-emerald-950/40 cursor-pointer text-center"
                >
                  Book Free Site Visit (Madurai)
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* SEO Tag Cloud & Disclaimer */}
        <div className="py-6 border-b border-emerald-800/60 text-[11px] text-emerald-300/70 leading-relaxed">
          <p className="font-semibold text-emerald-200 mb-1.5">Madurai Real Estate Popular Search Keywords (SEO):</p>
          <p>
            Namma Nilam Properties Madurai • Real estate agent in Madurai 7200129696 • DTCP approved plots in Othakadai • Plots near AIIMS Madurai Kappalur • Thirunagar houses for sale • Agricultural land in Melur • Residential plots near Madurai High Court • Cheap plots under 15 lakhs in Madurai • Gated community layouts Madurai • Patta land registration Madurai • TNREGINET EC verification Madurai • Meenakshi Amman temple city property investment.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-emerald-300/80 gap-4">
          <div>
            © {new Date().getFullYear()} Namma Nilam Properties (NammaNilam.com). All rights reserved. Registered trademark.
          </div>
          
          <div className="flex items-center gap-6">
            <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors cursor-pointer">Privacy Policy</button>
            <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors cursor-pointer">Terms of Service</button>
            <button 
              onClick={() => {
                if (isSuperAdmin) {
                  onNavigate('dashboard');
                } else if (onOpenAdminLogin) {
                  onOpenAdminLogin();
                } else {
                  onNavigate('dashboard');
                }
              }} 
              className="text-amber-300 hover:text-amber-200 font-bold cursor-pointer"
            >
              Super Admin Control
            </button>
            <button onClick={onOpenSeoModal} className="text-emerald-200 hover:text-white font-medium cursor-pointer">Sitemap & Schema</button>
          </div>
        </div>

      </div>
    </footer>
  );
};
