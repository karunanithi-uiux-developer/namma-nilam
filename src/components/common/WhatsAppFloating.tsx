import React, { useState } from 'react';
import { MessageCircle, X, Send, Sparkles, Phone, CheckCheck } from 'lucide-react';
import { generateWhatsAppLink } from '../../utils/formatters';

export const WhatsAppFloating: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');
  const phone = '917200129696';

  const quickPrompts = [
    { label: '🚗 Book Free Site Visit', text: 'Hi Namma Nilam team, I would like to book a free site visit to see DTCP plots in Madurai.' },
    { label: '🏡 View DTCP Plots in Othakadai', text: 'Hello, please share details of DTCP approved residential plots available in Othakadai / High court area.' },
    { label: '💰 AIIMS & Kappalur Growth Plots', text: 'Hi, I am interested in high ROI land investment near AIIMS Madurai / Kappalur.' },
    { label: '📝 Post / Sell My Land in Madurai', text: 'Vanakkam! I want to sell my plot/house in Madurai through Namma Nilam Properties.' },
  ];

  const handleSend = (textToSend?: string) => {
    const finalMessage = textToSend || customMsg || 'Hello Namma Nilam Properties, I want more details about real estate in Madurai.';
    const url = generateWhatsAppLink(phone, finalMessage);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* WhatsApp Popup Card */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-emerald-100 overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300">
          
          {/* Header */}
          <div className="bg-emerald-800 text-white p-4 flex items-center justify-between relative overflow-hidden">
            <div className="flex items-center gap-3 relative z-10">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-white text-lg border border-white/40">
                  NN
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-emerald-800 rounded-full animate-pulse"></span>
              </div>
              <div>
                <h4 className="font-bold text-sm">Namma Nilam Madurai</h4>
                <p className="text-[11px] text-emerald-200 flex items-center gap-1">
                  <span>● Typically replies in 2 mins</span>
                </p>
              </div>
            </div>

            <button 
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full text-emerald-200 hover:text-white hover:bg-emerald-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="p-4 bg-slate-50 space-y-3 max-h-80 overflow-y-auto">
            {/* Auto greeting message bubble */}
            <div className="bg-white p-3.5 rounded-2xl rounded-tl-xs shadow-xs border border-slate-200/80 text-xs text-slate-800 space-y-1.5">
              <p className="font-bold text-emerald-800">Vanakkam! Welcome to Namma Nilam Properties.</p>
              <p className="text-slate-600 leading-relaxed">
                Looking for DTCP plots, individual houses, or want to sell land in Madurai? How can we assist you today?
              </p>
              <div className="text-[10px] text-slate-400 flex items-center justify-end gap-1">
                <span>Just now</span>
                <CheckCheck className="w-3 h-3 text-emerald-600" />
              </div>
            </div>

            {/* Quick Prompt Buttons */}
            <div className="space-y-1.5 pt-1">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Quick Inquiries:</div>
              {quickPrompts.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(q.text)}
                  className="w-full text-left text-xs bg-white hover:bg-emerald-50 hover:border-emerald-300 text-slate-700 font-medium p-2.5 rounded-xl border border-slate-200 transition-all flex items-center justify-between cursor-pointer group shadow-2xs"
                >
                  <span>{q.label}</span>
                  <span className="text-emerald-700 opacity-0 group-hover:opacity-100 transition-opacity">➔</span>
                </button>
              ))}
            </div>
          </div>

          {/* Input & Direct Call bar */}
          <div className="p-3 bg-white border-t border-slate-200 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <input 
                type="text"
                value={customMsg}
                onChange={(e) => setCustomMsg(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleSend(); }}
                placeholder="Type your message..."
                className="flex-1 text-xs px-3 py-2 border border-slate-300 rounded-xl focus:outline-emerald-600 focus:ring-1 focus:ring-emerald-600"
              />
              <button
                onClick={() => handleSend()}
                className="p-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl transition-colors cursor-pointer"
                title="Send on WhatsApp"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
              <a href="tel:+917200129696" className="flex items-center gap-1 text-emerald-800 font-bold hover:underline">
                <Phone className="w-3 h-3" /> Call +91 7200129696
              </a>
              <span>Direct WhatsApp Desk</span>
            </div>
          </div>

        </div>
      )}

      {/* Floating Action Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer active:scale-95 border-2 border-white"
        aria-label="Chat with Madurai Real Estate Agent on WhatsApp"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-400"></span>
        </span>
        
        <MessageCircle className="w-6 h-6 text-white fill-current" />
        
        <span className="font-bold text-xs tracking-wide hidden sm:inline">
          WhatsApp • 7200129696
        </span>
      </button>
    </div>
  );
};
