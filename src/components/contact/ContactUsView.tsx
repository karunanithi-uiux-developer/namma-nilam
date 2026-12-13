import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle2, ShieldCheck, Car } from 'lucide-react';
import { generateWhatsAppLink } from '../../utils/formatters';
import { submitPublicInquiry } from '../../utils/api';
import confetti from 'canvas-confetti';

export const ContactUsView: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interestArea, setInterestArea] = useState('Othakadai');
  const [budget, setBudget] = useState('₹20L - ₹40L');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });

    void submitPublicInquiry({
      name,
      phone,
      area: interestArea,
      budget,
      message: message || 'Contact inquiry from website',
    }).catch(() => undefined);

    const msg = `Vanakkam Namma Nilam! I submitted a contact inquiry from your website. Name: ${name}, Phone: ${phone}, Interested Area: ${interestArea}, Budget: ${budget}. Message: ${message || 'Please call me with available properties.'}`;
    const url = generateWhatsAppLink('917200129696', msg);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-200">
            Get in Touch
          </span>
          <h1 className="text-2xl sm:text-4xl font-black font-['Outfit',sans-serif] text-slate-900">
            Madurai Office Contact &amp; Site Visit
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Have questions about DTCP approval, Patta transfer, or want to schedule a free site visit in Madurai? Speak with our specialists today.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Contact Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-emerald-950 text-white p-7 rounded-3xl border border-emerald-800 shadow-lg space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Direct Hotline Desk</span>
                <h3 className="text-2xl font-black font-['Outfit',sans-serif]">
                  +91 7200129696
                </h3>
                <p className="text-xs text-emerald-200">
                  Instant WhatsApp responses &amp; call support 7 days a week.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-emerald-900 text-xs">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white font-bold text-sm">Madurai Registered Office</strong>
                    <span className="text-slate-300">Namma Nilam Towers, Bypass Road, Near Mattuthavani Bus Stand, Madurai - 625007</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-amber-400 shrink-0" />
                  <div>
                    <strong className="block text-white font-bold">Email Support</strong>
                    <span className="text-slate-300">contact@nammanilam.com</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-amber-400 shrink-0" />
                  <div>
                    <strong className="block text-white font-bold">Working Hours</strong>
                    <span className="text-slate-300">Monday - Sunday: 8:00 AM – 8:30 PM</span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="https://wa.me/917200129696"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs rounded-xl flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 fill-slate-950" />
                  <span>Chat on WhatsApp (+91 7200129696)</span>
                </a>
              </div>
            </div>

            {/* Free Cab Visit Promo Card */}
            <div className="bg-amber-50 p-6 rounded-3xl border border-amber-200 text-xs space-y-2">
              <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                <Car className="w-5 h-5 text-amber-700" />
                <span>Free Pick &amp; Drop Across Madurai</span>
              </div>
              <p className="text-slate-700 leading-relaxed">
                Visiting from Chennai, Bangalore, or Coimbatore? We provide complimentary cab pickup from Madurai Railway Junction or Airport to view DTCP layouts.
              </p>
            </div>

          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7 bg-white p-7 sm:p-9 rounded-3xl border border-slate-200 shadow-xs space-y-6">
            
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 font-['Outfit',sans-serif]">
                Send an Inquiry or Schedule Free Site Inspection
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Fill in your requirements below and our senior Madurai property advisor will contact you within 15 minutes.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 bg-emerald-50 rounded-2xl border border-emerald-200 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-700 mx-auto" />
                <h4 className="font-bold text-emerald-900 text-base">Inquiry Submitted Successfully!</h4>
                <p className="text-xs text-emerald-700 max-w-md mx-auto">
                  Thank you, {name}. Our Madurai property specialist is reaching out via WhatsApp to share layout sketches and prices.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-700">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. R. Karthik"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-emerald-600"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-700">WhatsApp / Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 98421 XXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-emerald-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-700">Preferred Location in Madurai</label>
                    <select
                      value={interestArea}
                      onChange={(e) => setInterestArea(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-medium focus:outline-emerald-600"
                    >
                      <option value="Othakadai">Othakadai (High Court)</option>
                      <option value="Thirunagar">Thirunagar (NH-44)</option>
                      <option value="Kappalur">Kappalur (AIIMS Corridor)</option>
                      <option value="Melur">Melur (Highway Farmlands)</option>
                      <option value="Alagar Kovil">Alagar Kovil Main Road</option>
                      <option value="Mattuthavani">Mattuthavani / Uthangudi</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-700">Estimated Budget Range</label>
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-medium focus:outline-emerald-600"
                    >
                      <option value="Under ₹15 Lakhs">Under ₹15 Lakhs</option>
                      <option value="₹15L - ₹30L">₹15 Lakhs - ₹30 Lakhs</option>
                      <option value="₹30L - ₹60L">₹30 Lakhs - ₹60 Lakhs</option>
                      <option value="₹60L - ₹1.5 Cr">₹60 Lakhs - ₹1.5 Crores</option>
                      <option value="₹1.5 Cr+">Above ₹1.5 Crores</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-slate-700">Message / Specific Requirements</label>
                  <textarea
                    rows={3}
                    placeholder="Tell us what you are looking for (e.g. East facing plot, immediate construction, bank loan support)..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-emerald-600"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-98"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Inquiry &amp; Connect over WhatsApp</span>
                </button>

              </form>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
