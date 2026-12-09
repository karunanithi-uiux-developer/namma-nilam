import React from 'react';
import { TreePine, Home, Building2, Landmark, Tractor, ArrowRight, ShieldCheck } from 'lucide-react';

interface CategoryCardsProps {
  onSelectCategory: (category: string) => void;
  onNavigate: (tab: string, param?: string) => void;
}

export const CategoryCards: React.FC<CategoryCardsProps> = ({ onSelectCategory, onNavigate }) => {
  const categories = [
    {
      id: 'plot',
      name: 'DTCP & RERA Plots',
      tagline: 'Approved Villa Layouts',
      description: 'Gated community layouts with tar road, water & EB ready for construction.',
      count: '120+ Listings',
      icon: TreePine,
      badge: 'Highest Demand',
      bgGradient: 'from-emerald-900/90 to-emerald-700/80',
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=600&auto=format&fit=crop'
    },
    {
      id: 'villa',
      name: 'Individual Houses & Villas',
      tagline: 'Luxury Independent Homes',
      description: 'Ready-to-occupy architect designed 2 & 3 BHK luxury independent homes.',
      count: '45+ Listings',
      icon: Home,
      badge: 'Ready to Move',
      bgGradient: 'from-slate-900/90 to-slate-800/80',
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=600&auto=format&fit=crop'
    },
    {
      id: 'farmland',
      name: 'Farm Lands & Coconut Groves',
      tagline: 'Agricultural Land',
      description: 'Fertile red soil lands with coconut groves, free EB service, and sweet water.',
      count: '30+ Listings',
      icon: Tractor,
      badge: 'High Appreciation',
      bgGradient: 'from-amber-950/90 to-amber-800/80',
      image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=600&auto=format&fit=crop'
    },
    {
      id: 'commercial',
      name: 'Commercial Land & Sites',
      tagline: 'Prime Business Frontage',
      description: 'Prime 50ft+ road frontage land near AIIMS, Ring Road & bypass for business.',
      count: '25+ Listings',
      icon: Building2,
      badge: 'Prime Location',
      bgGradient: 'from-emerald-950/90 to-emerald-800/80',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&auto=format&fit=crop'
    }
  ];

  return (
    <section className="py-16 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-100/80 px-3 py-1 rounded-full border border-emerald-200">
              Explore Property Types
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-['Outfit',sans-serif]">
              Madurai Real Estate Categories <br className="hidden sm:inline" />
              <span className="text-slate-600 text-xl sm:text-2xl font-semibold">
                (Browse Verified Properties by Category)
              </span>
            </h2>
          </div>

          <button
            onClick={() => onNavigate('listings')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-emerald-950 hover:underline cursor-pointer group"
          >
            <span>View All Real Estate Categories</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.id}
                onClick={() => {
                  onSelectCategory(cat.id);
                  onNavigate('listings');
                }}
                className="group relative rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer h-80 flex flex-col justify-between p-6 border border-slate-200 bg-white"
              >
                {/* Background Image with Zoom */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${cat.image})` }}
                ></div>
                
                {/* Gradient Dim Overlay */}
                <div className={`absolute inset-0 bg-linear-to-t ${cat.bgGradient} opacity-85 group-hover:opacity-90 transition-opacity`}></div>

                {/* Top Badge & Icon */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 shadow-sm">
                    {cat.badge}
                  </span>
                  <div className="p-2.5 rounded-2xl bg-white/20 backdrop-blur-md text-white border border-white/30">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Bottom Content */}
                <div className="relative z-10 space-y-2 text-white">
                  <span className="text-xs text-amber-300 font-semibold">{cat.tagline}</span>
                  <h3 className="text-xl font-extrabold font-['Outfit',sans-serif] leading-tight">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-slate-200 line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>

                  <div className="pt-2 flex items-center justify-between text-xs font-bold text-emerald-200 group-hover:text-amber-300 transition-colors">
                    <span>{cat.count}</span>
                    <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Explore ➔
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
