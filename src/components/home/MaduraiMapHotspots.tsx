import React from 'react';
import { MapPin, TrendingUp, Compass, ArrowUpRight, Zap, Building2 } from 'lucide-react';

interface MaduraiMapHotspotsProps {
  onSelectArea: (area: string) => void;
  onNavigate: (tab: string, param?: string) => void;
}

export const MaduraiMapHotspots: React.FC<MaduraiMapHotspotsProps> = ({ onSelectArea, onNavigate }) => {
  const hotspots = [
    {
      name: 'Othakadai Corridor',
      subtitle: 'High Court & Agricultural College Vicinity',
      highlights: 'Madurai High Court Bench, IT Parks & Trichy 4-Lane Highway',
      avgRate: '₹1,800 - ₹2,500 / sq.ft',
      growth: '+28% YoY Growth',
      status: 'High Appreciation',
      tag: 'Residential Plots',
      areaKey: 'Othakadai'
    },
    {
      name: 'Kappalur & AIIMS Hub',
      subtitle: 'AIIMS & Industrial Growth Zone',
      highlights: 'Mega AIIMS Medical Campus, SIDCO Industrial & NH-44 Highway',
      avgRate: '₹1,400 - ₹2,200 / sq.ft',
      growth: '+35% YoY Growth',
      status: 'Fastest Growing',
      tag: 'Commercial & Residential',
      areaKey: 'Kappalur (AIIMS Corridor)'
    },
    {
      name: 'Thirunagar Colony',
      subtitle: 'GST Road Residential Suburb',
      highlights: 'Peaceful residential living, elite schools & near Thirupparankundram',
      avgRate: '₹3,500 - ₹4,800 / sq.ft',
      growth: '+18% YoY Growth',
      status: 'Established Elite',
      tag: 'Independent Luxury Villas',
      areaKey: 'Thirunagar'
    },
    {
      name: 'Melur Ring Road Corridor',
      subtitle: 'Trichy Highway & Ring Road Zone',
      highlights: 'Large acreage organic farmlands, farmhouse plots with rich water table',
      avgRate: '₹25L - ₹45L / Acre',
      growth: '+22% YoY Growth',
      status: 'Best for Farm Lands',
      tag: 'Acreage & Farmland',
      areaKey: 'Melur Ring Road'
    },
    {
      name: 'Alagar Kovil Road',
      subtitle: 'Scenic Mountain Foot Road',
      highlights: 'Breathtaking mountain view plots, sweet ground water, scenic ambiance',
      avgRate: '₹1,300 - ₹1,900 / sq.ft',
      growth: '+20% YoY Growth',
      status: 'Scenic Living',
      tag: 'Serene Gated Plots',
      areaKey: 'Alagar Kovil Road'
    },
    {
      name: 'Airport Ring Road & Avaniyapuram',
      subtitle: 'International Airport Corridor',
      highlights: 'Madurai International Airport expansion, Multi-modal logistics hub',
      avgRate: '₹2,000 - ₹3,000 / sq.ft',
      growth: '+25% YoY Growth',
      status: 'Infra Boom',
      tag: 'Mixed Use Investment',
      areaKey: 'Mattuthavani'
    }
  ];

  return (
    <section className="py-20 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-100/80 px-3 py-1 rounded-full border border-emerald-200">
              Madurai Micro-Market Analytics
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-['Outfit',sans-serif]">
              Key Land Investment Hotspots <br className="hidden sm:inline" />
              <span className="text-slate-600 text-xl sm:text-2xl font-semibold">
                (Madurai High-Growth Investment Corridors)
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 max-w-xl">
              Track real-time capital appreciation trends, infrastructure triggers, and price ranges across Madurai’s most sought-after localities.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs self-start md:self-end">
            <TrendingUp className="w-4 h-4 text-emerald-700" />
            <span>Updated with 2025-2026 Guideline & Market Values</span>
          </div>
        </div>

        {/* Hotspot Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hotspots.map((spot, idx) => (
            <div
              key={idx}
              onClick={() => {
                onSelectArea(spot.areaKey);
                onNavigate('listings', spot.areaKey);
              }}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-emerald-500 hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[10px] font-extrabold border border-emerald-200">
                    {spot.tag}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] font-extrabold text-emerald-700 bg-emerald-100/60 px-2 py-0.5 rounded-md">
                    <TrendingUp className="w-3 h-3" />
                    {spot.growth}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-emerald-800 transition-colors flex items-center justify-between">
                    <span>{spot.name}</span>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </h3>
                  <span className="text-xs text-slate-500 font-medium block mt-0.5">{spot.subtitle}</span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  {spot.highlights}
                </p>
              </div>

              {/* Price Row */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Market Rate:</span>
                  <strong className="text-slate-900 font-extrabold text-sm">{spot.avgRate}</strong>
                </div>
                <button className="text-xs text-emerald-800 font-bold group-hover:underline">
                  View Plots ➔
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
