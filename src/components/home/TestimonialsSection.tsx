import React from 'react';
import { Star, Quote, ShieldCheck } from 'lucide-react';
import { TESTIMONIALS } from '../../data/blogs';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-extrabold uppercase tracking-wider text-amber-700 bg-amber-100/80 px-3 py-1 rounded-full border border-amber-200">
            Verified Customer Stories
          </span>
          <h2 className="text-2xl sm:text-4xl font-black font-['Outfit',sans-serif] text-slate-900">
            What Our Customers Say <br />
            <span className="text-emerald-800 text-xl sm:text-3xl font-bold">
              (Reviews from Madurai Buyers &amp; NRI Investors)
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Over 1,500+ happy land owners and families registered clear title properties through Namma Nilam.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="bg-slate-50 p-6 sm:p-7 rounded-3xl border border-slate-200 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-5 relative"
            >
              <Quote className="w-8 h-8 text-emerald-200 absolute top-5 right-5 pointer-events-none" />

              <div className="space-y-4">
                {/* Rating Stars */}
                <div className="flex items-center gap-1">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                  "{item.comment}"
                </p>
              </div>

              {/* Author & Property Info */}
              <div className="pt-4 border-t border-slate-200/80 flex items-center gap-3">
                <img 
                  src={item.avatar} 
                  alt={item.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-emerald-600 shadow-2xs shrink-0" 
                />
                <div className="overflow-hidden">
                  <h4 className="font-bold text-xs sm:text-sm text-slate-900 truncate">{item.name}</h4>
                  <p className="text-[11px] text-slate-500">{item.role} • {item.location}</p>
                  <p className="text-[10px] text-emerald-700 font-medium truncate mt-0.5">
                    Purchased: {item.propertyBought}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
