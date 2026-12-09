import React from 'react';
import { Phone, MessageCircle, PlusCircle, Car, Sparkles, ShieldCheck } from 'lucide-react';
import { generateWhatsAppLink } from '../../utils/formatters';

interface CtaSectionProps {
  onNavigate: (tab: string, param?: string) => void;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ onNavigate }) => {
  const handleDirectWhatsApp = () => {
    const url = generateWhatsAppLink('917200129696', 'Vanakkam Namma Nilam! I would like to book a free site visit to see DTCP plots in Madurai.');
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="relative rounded-3xl overflow-hidden bg-linear-to-r from-emerald-950 via-emerald-900 to-emerald-800 text-white p-8 sm:p-12 lg:p-16 shadow-2xl border border-emerald-700/50">
          {/* Background Decorative glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Text */}
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-bold">
                <Car className="w-4 h-4 text-amber-400" />
                <span>Free Pick &amp; Drop AC Cab for Site Visit across Madurai</span>
              </div>

              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black font-['Outfit',sans-serif] leading-tight">
                Looking to Buy Plots in Madurai? <br />
                Or Want to Sell Your Property Fast?
              </h2>

              <p className="text-sm sm:text-base text-emerald-100/90 max-w-2xl leading-relaxed">
                Connect directly with our senior Madurai property advisors. Get transparent legal advice, survey sketch, DTCP approvals copy, and free site inspection today.
              </p>

              <div className="pt-2 flex flex-wrap gap-4 text-xs font-bold text-emerald-200">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-amber-400" /> 100% Free Consultation
                </span>
                <span className="flex items-center gap-1">
                  <Sparkles className="w-4 h-4 text-amber-400" /> Zero Advance Registration
                </span>
              </div>
            </div>

            {/* Right Buttons */}
            <div className="lg:col-span-4 flex flex-col gap-3.5">
              <button
                onClick={handleDirectWhatsApp}
                className="w-full py-4 px-6 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all cursor-pointer active:scale-98"
              >
                <MessageCircle className="w-5 h-5 fill-slate-950" />
                <span>WhatsApp: +91 7200129696</span>
              </button>

              <button
                onClick={() => onNavigate('post-property')}
                className="w-full py-3.5 px-6 rounded-2xl bg-emerald-800/90 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 border border-emerald-500/50 transition-all cursor-pointer"
              >
                <PlusCircle className="w-4 h-4 text-amber-300" />
                <span>Post Your Land (100% Free)</span>
              </button>

              <div className="text-center text-xs text-emerald-300">
                Direct Call: <a href="tel:+917200129696" className="font-bold underline text-white">+91 7200129696</a>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
