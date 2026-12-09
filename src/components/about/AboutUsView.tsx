import React from 'react';
import { ShieldCheck, Award, Users, CheckCircle2, Phone, MapPin, Building2, FileCheck2 } from 'lucide-react';
import { Logo } from '../common/Logo';

export const AboutUsView: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Hero Banner */}
        <div className="bg-emerald-950 text-white rounded-3xl p-8 sm:p-14 relative overflow-hidden shadow-xl border border-emerald-800">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900 text-emerald-300 border border-emerald-700 text-xs font-bold">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Madurai's Most Trusted Property Advisors Since 2010</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black font-['Outfit',sans-serif] leading-tight">
              Namma Nilam Properties <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-300 to-emerald-300">
                Madurai's Most Trusted Real Estate Platform
              </span>
            </h1>

            <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed">
              At <strong className="text-white font-semibold">Namma Nilam Properties (NammaNilam.com)</strong>, we bridge first-time land buyers, NRI investors, and property owners in Madurai with zero brokerage confusion and 100% legal clarity.
            </p>
          </div>
        </div>

        {/* 3 Value Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-7 rounded-3xl border border-slate-200 shadow-xs space-y-3">
            <div className="p-3 bg-emerald-50 text-emerald-800 rounded-2xl w-fit">
              <FileCheck2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 font-['Outfit',sans-serif]">
              Rigorous 30-Year Title Search
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Every layout listed on our platform undergoes multi-tier legal audit: Patta, Chitta, FMB sketch, and continuous 30-year Encumbrance Certificates.
            </p>
          </div>

          <div className="bg-white p-7 rounded-3xl border border-slate-200 shadow-xs space-y-3">
            <div className="p-3 bg-amber-50 text-amber-700 rounded-2xl w-fit">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 font-['Outfit',sans-serif]">
              DTCP &amp; RERA Compliance
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              We exclusively prioritize layouts approved by Directorate of Town and Country Planning (DTCP) ensuring open space reservation (OSR) is legally gifted.
            </p>
          </div>

          <div className="bg-white p-7 rounded-3xl border border-slate-200 shadow-xs space-y-3">
            <div className="p-3 bg-emerald-50 text-emerald-800 rounded-2xl w-fit">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 font-['Outfit',sans-serif]">
              Madurai Ground Realities
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Our ground team is physically present across Othakadai, Thirunagar, Melur, and Kappalur to arrange seamless on-site visits and registrar office guidance.
            </p>
          </div>
        </div>

        {/* Office & Direct Contact Section */}
        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-lg">
            <Logo size="lg" />
            <h4 className="text-lg font-bold text-slate-900 font-['Outfit',sans-serif] pt-2">
              Visit our Registered Madurai Headquarters
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Namma Nilam Towers, Bypass Road, Near Mattuthavani Bus Stand, Madurai - 625007, Tamil Nadu.
            </p>
            <div className="text-xs text-slate-500">
              Open 7 days a week: 8:00 AM – 8:30 PM
            </div>
          </div>

          <div className="space-y-3 w-full md:w-auto">
            <a
              href="tel:+917200129696"
              className="px-6 py-3.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-md transition-all"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>Call Helpline: +91 7200129696</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
