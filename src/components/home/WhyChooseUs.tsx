import React from 'react';
import { ShieldCheck, FileCheck2, Car, Banknote, BadgePercent, Clock, Award, Users } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const pillars = [
    {
      icon: ShieldCheck,
      title: '100% DTCP & RERA Approvals',
      badge: 'Government Approved',
      desc: 'All our layout listings come with genuine DTCP & RERA registration numbers with public reservation space gifted.',
      color: 'text-emerald-700 bg-emerald-50 border-emerald-200'
    },
    {
      icon: FileCheck2,
      title: '30-Year EC & Patta Verification',
      badge: 'Legal Clearance',
      desc: 'Our legal advocate panel verifies parent deeds, digital EC via TNREGINET, and fast-tracks individual Patta transfer.',
      color: 'text-amber-700 bg-amber-50 border-amber-200'
    },
    {
      icon: Car,
      title: 'Free Site Visit Pick & Drop',
      badge: 'Complimentary Cab',
      desc: 'Enjoy complimentary AC cab pick & drop from anywhere in Madurai (Periyar, Mattuthavani, Airport) to view plots.',
      color: 'text-blue-700 bg-blue-50 border-blue-200'
    },
    {
      icon: Banknote,
      title: '80% Bank Loan Fast Track',
      badge: 'Pre-Approved Loans',
      desc: 'Pre-approved land and construction loans with SBI, HDFC, Canara Bank, and ICICI with quick disbursement.',
      color: 'text-purple-700 bg-purple-50 border-purple-200'
    },
    {
      icon: BadgePercent,
      title: '0% Hidden Commission',
      badge: 'Transparent Pricing',
      desc: 'Direct transparent pricing between property owners and genuine buyers. No surprise extra charges.',
      color: 'text-emerald-800 bg-emerald-100/60 border-emerald-300'
    },
    {
      icon: Users,
      title: 'Madurai Local Expertise',
      badge: '15+ Years Track Record',
      desc: 'Deep micro-market knowledge on road expansions, AIIMS growth corridors, and Madurai Ring Road valuation spikes.',
      color: 'text-orange-700 bg-orange-50 border-orange-200'
    }
  ];

  return (
    <section className="py-20 bg-linear-to-b from-emerald-950 via-teal-950 to-emerald-950 text-white relative overflow-hidden">
      {/* Radiant Positive Ambience */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-amber-400/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/90 text-emerald-200 border border-emerald-500/40 text-xs font-bold">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>The Namma Nilam Advantage</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black font-['Outfit',sans-serif] tracking-tight">
            Why Choose Namma Nilam? <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-300 via-amber-200 to-yellow-300">
              Why Madurai Trusts Us for Real Estate
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
            Buying land is an emotional milestone. We protect your hard-earned money through strict legal vetting and personalized customer care.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div 
                key={idx}
                className="bg-emerald-900/40 backdrop-blur-md p-6 rounded-2xl border border-emerald-700/50 hover:border-amber-400/80 transition-all duration-300 flex flex-col justify-between space-y-4 group hover:-translate-y-1 shadow-lg hover:shadow-emerald-950/50"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className={`p-3 rounded-2xl border ${pillar.color} inline-block`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-black text-emerald-400/60 font-mono">0{idx + 1}</span>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold text-amber-300 block">{pillar.badge}</span>
                    <h3 className="text-base font-bold text-white group-hover:text-amber-200 transition-colors">
                      {pillar.title}
                    </h3>
                  </div>

                  <p className="text-xs text-emerald-100/80 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>

                <div className="pt-2 border-t border-emerald-800/60 flex items-center text-[11px] text-emerald-300 font-semibold">
                  <span>Guaranteed Verification</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
