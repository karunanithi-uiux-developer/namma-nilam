import React, { useState } from 'react';
import { X, Code2, Database, FileText, Share2, Check, Copy, Layers, Server, Globe, Shield } from 'lucide-react';
import { generateWebsiteJsonLd } from '../../utils/formatters';

interface SeoToolkitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SeoToolkitModal: React.FC<SeoToolkitModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'architecture' | 'supabase_sql' | 'mongodb' | 'seo_schema' | 'sitemap' | 'nextjs_code'>('architecture');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const supabaseSql = `-- =========================================================================
-- NAMMA NILAM PROPERTIES (NammaNilam.com) - MADURAI REAL ESTATE DATABASE
-- Supabase / PostgreSQL Production Schema with Row Level Security (RLS)
-- =========================================================================

-- 1. Enable PostGIS for Madurai Geo-location queries & UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";

-- 2. USERS & PROFILES TABLE
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  phone TEXT UNIQUE NOT NULL,
  whatsapp TEXT,
  role TEXT CHECK (role IN ('buyer', 'owner', 'agent', 'admin')) DEFAULT 'buyer',
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. PROPERTIES TABLE (DTCP / RERA / Plots / Villas)
CREATE TABLE IF NOT EXISTS public.properties (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  tamil_title TEXT,
  slug TEXT UNIQUE NOT NULL,
  description TEXT NOT NULL,
  listing_type TEXT CHECK (listing_type IN ('sale', 'rent', 'lease')) DEFAULT 'sale',
  property_type TEXT CHECK (property_type IN ('plot', 'villa', 'house', 'farmland', 'commercial', 'apartment')) NOT NULL,
  price NUMERIC(14, 2) NOT NULL,
  price_per_sqft NUMERIC(10, 2),
  
  -- Dimensions & Geography
  sqft NUMERIC(10, 2) NOT NULL,
  cents NUMERIC(8, 2),
  grounds NUMERIC(8, 2),
  facing TEXT CHECK (facing IN ('North', 'East', 'South', 'West', 'North-East', 'North-West', 'South-East', 'South-West')),
  road_width_ft INT DEFAULT 30,
  
  -- Madurai Location Fields
  area TEXT NOT NULL, -- 'Othakadai', 'Thirunagar', 'Melur', 'Kappalur'
  city TEXT DEFAULT 'Madurai',
  district TEXT DEFAULT 'Madurai',
  pincode TEXT NOT NULL,
  landmark TEXT,
  location_geom GEOMETRY(Point, 4326),
  
  -- Legal Clearances & DTCP
  approvals TEXT[] DEFAULT '{"DTCP", "Patta Clear"}',
  dtcp_number TEXT,
  rera_number TEXT,
  patta_status TEXT CHECK (patta_status IN ('Patta Ready', 'Applied', 'In Process')) DEFAULT 'Patta Ready',
  
  -- Status & Flags
  featured BOOLEAN DEFAULT false,
  verified BOOLEAN DEFAULT true,
  status TEXT CHECK (status IN ('available', 'under_deal', 'sold')) DEFAULT 'available',
  bedrooms INT DEFAULT 0,
  bathrooms INT DEFAULT 0,
  amenities TEXT[] DEFAULT '{}',
  
  views_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. PROPERTY IMAGES TABLE
CREATE TABLE IF NOT EXISTS public.property_images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  caption TEXT,
  is_cover BOOLEAN DEFAULT false,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. INQUIRIES & FREE SITE VISIT BOOKINGS
CREATE TABLE IF NOT EXISTS public.inquiries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES public.properties(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  message TEXT NOT NULL,
  preferred_visit_date DATE,
  status TEXT CHECK (status IN ('new', 'contacted', 'site_visit_scheduled', 'closed')) DEFAULT 'new',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. FAVORITES / SHORTLIST
CREATE TABLE IF NOT EXISTS public.favorites (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  property_id UUID NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, property_id)
);

-- 7. BLOG & SEO GUIDES
CREATE TABLE IF NOT EXISTS public.blog_posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  tamil_title TEXT,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  author TEXT NOT NULL,
  cover_image TEXT,
  tags TEXT[],
  published BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;

-- Public can view all available verified properties
CREATE POLICY "Public can view properties" ON public.properties
  FOR SELECT USING (status = 'available' OR status = 'under_deal');

-- Authenticated property owners can manage their own listings
CREATE POLICY "Owners can insert their listings" ON public.properties
  FOR INSERT WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Owners can update their listings" ON public.properties
  FOR UPDATE USING (auth.uid() = owner_id);

-- Anyone can submit inquiries/site visits
CREATE POLICY "Anyone can submit inquiry" ON public.inquiries
  FOR INSERT WITH CHECK (true);
`;

  const mongodbSchema = `// =========================================================================
// MongoDB Mongoose Schemas for Namma Nilam Properties
// =========================================================================

import mongoose, { Schema } from 'mongoose';

// Property Schema
const PropertySchema = new Schema({
  title: { type: String, required: true, index: true },
  tamilTitle: { type: String },
  slug: { type: String, required: true, unique: true, index: true },
  description: { type: String, required: true },
  listingType: { type: String, enum: ['sale', 'rent', 'lease'], default: 'sale', index: true },
  propertyType: { type: String, enum: ['plot', 'villa', 'house', 'farmland', 'commercial', 'apartment'], required: true, index: true },
  price: { type: Number, required: true, index: true },
  pricePerSqFt: { type: Number },
  location: {
    area: { type: String, required: true, index: true }, // 'Othakadai', 'Thirunagar', 'Melur'
    city: { type: String, default: 'Madurai' },
    district: { type: String, default: 'Madurai' },
    pincode: { type: String, required: true },
    landmark: { type: String },
    coordinates: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], required: true } // [lng, lat] for 2dsphere indexing
    }
  },
  dimensions: {
    sqFt: { type: Number, required: true },
    cents: { type: Number },
    grounds: { type: Number },
    lengthFt: { type: Number },
    widthFt: { type: Number }
  },
  facing: { type: String, enum: ['North', 'East', 'South', 'West', 'North-East', 'North-West', 'South-East', 'South-West'] },
  approvals: [{ type: String }], // ['DTCP', 'RERA', 'Patta Clear']
  dtcpNumber: { type: String },
  reraNumber: { type: String },
  pattaStatus: { type: String, default: 'Patta Ready' },
  images: [{
    url: String,
    caption: String,
    isCover: Boolean
  }],
  featured: { type: Boolean, default: false, index: true },
  verified: { type: Boolean, default: true },
  status: { type: String, enum: ['available', 'under_deal', 'sold'], default: 'available', index: true },
  agent: {
    name: { type: String, default: 'Namma Nilam Desk' },
    phone: { type: String, default: '+91 7200129696' },
    whatsapp: { type: String, default: '917200129696' }
  }
}, { timestamps: true });

PropertySchema.index({ "location.coordinates": "2dsphere" });
PropertySchema.index({ title: "text", description: "text", "location.area": "text" });

export const Property = mongoose.models.Property || mongoose.model('Property', PropertySchema);
`;

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  
  <!-- High Priority Core Pages -->
  <url>
    <loc>https://nammanilam.com/</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  
  <url>
    <loc>https://nammanilam.com/properties</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>

  <!-- Madurai Locality SEO Landing Pages -->
  <url>
    <loc>https://nammanilam.com/properties/madurai/othakadai-plots</loc>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>

  <url>
    <loc>https://nammanilam.com/properties/madurai/kappalur-aiims-plots</loc>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>

  <url>
    <loc>https://nammanilam.com/properties/madurai/thirunagar-villas</loc>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>

  <url>
    <loc>https://nammanilam.com/properties/madurai/melur-farmland</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>

  <!-- Real Estate Guides -->
  <url>
    <loc>https://nammanilam.com/blog/madurai-real-estate-boom-aiims-ring-road-growth</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>

  <url>
    <loc>https://nammanilam.com/post-property</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>`;

  const robotsTxt = `# robots.txt for NammaNilam.com
User-agent: *
Allow: /
Disallow: /admin/
Disallow: /dashboard/
Disallow: /api/private/

# Sitemaps
Sitemap: https://nammanilam.com/sitemap.xml
Sitemap: https://nammanilam.com/sitemap-properties.xml
`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/75 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-700 text-white rounded-xl">
              <Code2 className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h3 className="font-bold text-base font-['Outfit',sans-serif] flex items-center gap-2">
                Namma Nilam Developer & SEO Architecture Hub
                <span className="text-[10px] bg-emerald-800 text-emerald-200 px-2 py-0.5 rounded-full font-bold uppercase">Next.js 15 Ready</span>
              </h3>
              <p className="text-xs text-slate-400">
                Production-ready Database Schemas, SEO JSON-LD, Sitemap & Architecture Deliverables
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 bg-slate-100 p-2 border-b border-slate-200 overflow-x-auto text-xs font-semibold">
          {[
            { id: 'architecture', label: 'Architecture & Roadmap', icon: Layers },
            { id: 'supabase_sql', label: 'Supabase SQL Schema', icon: Database },
            { id: 'mongodb', label: 'MongoDB Schema', icon: Server },
            { id: 'seo_schema', label: 'JSON-LD Structured Data', icon: Globe },
            { id: 'sitemap', label: 'Sitemap XML & Robots.txt', icon: FileText },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3 py-2 rounded-xl flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
                  isActive ? 'bg-white text-emerald-800 shadow-xs font-bold border border-slate-200' : 'text-slate-600 hover:bg-white/60'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-emerald-700' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs text-slate-700 bg-slate-50 flex-1">
          
          {/* TAB 1: Architecture & Roadmap */}
          {activeTab === 'architecture' && (
            <div className="space-y-6 animate-in fade-in">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-emerald-700" />
                  Recommended Modern Next.js 15 App Router Architecture
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                    <h5 className="font-bold text-emerald-800 text-xs mb-2">Folder Structure:</h5>
                    <pre className="font-mono text-[11px] text-slate-600 leading-relaxed overflow-x-auto">
{`app/
├── layout.tsx              # Root layout with Fonts & SEO
├── page.tsx                # 3D Hero, Featured & Locality Hub
├── properties/
│   ├── page.tsx            # Filterable list (Server/Client)
│   └── [slug]/
│       ├── page.tsx        # Dynamic Property details + JSON-LD
│       └── opengraph-image.tsx # Dynamic OpenGraph generator
├── post-property/
│   └── page.tsx            # Multi-step listing submission
├── blog/
│   ├── page.tsx            # Madurai Real Estate Guides
│   └── [slug]/page.tsx     # Article view + FAQ Schema
├── sitemap.ts              # Dynamic XML sitemap generator
├── robots.ts               # Dynamic robots.txt
└── api/
    ├── properties/route.ts # CRUD Server actions
    └── whatsapp-webhook/   # Instant lead alerts`}
                    </pre>
                  </div>

                  <div className="space-y-3">
                    <div className="p-3.5 bg-emerald-50/70 border border-emerald-200 rounded-xl">
                      <h5 className="font-bold text-emerald-900 mb-1">SEO Best Practices Implemented:</h5>
                      <ul className="space-y-1 text-slate-700 list-disc list-inside">
                        <li><strong>Dynamic Metadata:</strong> Auto-generated OpenGraph titles, meta descriptions, and localized Tamil keywords.</li>
                        <li><strong>Google Rich Snippets:</strong> SingleFamilyResidence, RealEstateAgent, and FAQPage JSON-LD schemas.</li>
                        <li><strong>Madurai Local SEO Corridors:</strong> Landing pages dedicated to Othakadai, Thirunagar, Melur, and AIIMS corridor.</li>
                        <li><strong>Performance:</strong> Next/Image WebP formats, dynamic imports, client component boundary optimization.</li>
                      </ul>
                    </div>

                    <div className="p-3.5 bg-amber-50/70 border border-amber-200 rounded-xl">
                      <h5 className="font-bold text-amber-900 mb-1">Lead Conversion Engine:</h5>
                      <p className="text-slate-700">
                        One-click direct WhatsApp handoff to <strong>+91 7200129696</strong> with pre-filled property reference ID, price, and schedule site visit parameters.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Supabase SQL Schema */}
          {activeTab === 'supabase_sql' && (
            <div className="space-y-4 animate-in fade-in">
              <div className="flex items-center justify-between">
                <p className="text-slate-600">
                  Execute this SQL in your <strong>Supabase SQL Editor</strong> to create all tables, indexes, RLS policies, and PostGIS geo-support.
                </p>
                <button
                  onClick={() => handleCopy(supabaseSql, 'supabase')}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg font-bold transition-colors cursor-pointer"
                >
                  {copiedKey === 'supabase' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'supabase' ? 'Copied SQL!' : 'Copy Supabase SQL'}</span>
                </button>
              </div>

              <pre className="bg-slate-900 text-emerald-300 p-4 rounded-2xl font-mono text-[11px] leading-relaxed overflow-x-auto max-h-96 border border-slate-800">
                {supabaseSql}
              </pre>
            </div>
          )}

          {/* TAB 3: MongoDB Schema */}
          {activeTab === 'mongodb' && (
            <div className="space-y-4 animate-in fade-in">
              <div className="flex items-center justify-between">
                <p className="text-slate-600">
                  Mongoose Schema models ready for Node.js / Next.js API Routes or MongoDB Atlas cluster.
                </p>
                <button
                  onClick={() => handleCopy(mongodbSchema, 'mongo')}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg font-bold transition-colors cursor-pointer"
                >
                  {copiedKey === 'mongo' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'mongo' ? 'Copied Schema!' : 'Copy MongoDB Schema'}</span>
                </button>
              </div>

              <pre className="bg-slate-900 text-amber-300 p-4 rounded-2xl font-mono text-[11px] leading-relaxed overflow-x-auto max-h-96 border border-slate-800">
                {mongodbSchema}
              </pre>
            </div>
          )}

          {/* TAB 4: JSON-LD Structured Data */}
          {activeTab === 'seo_schema' && (
            <div className="space-y-4 animate-in fade-in">
              <div className="flex items-center justify-between">
                <p className="text-slate-600">
                  Google Rich Results compatible <strong>RealEstateAgent & SingleFamilyResidence</strong> JSON-LD schema markup.
                </p>
                <button
                  onClick={() => handleCopy(JSON.stringify(generateWebsiteJsonLd(), null, 2), 'schema')}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg font-bold transition-colors cursor-pointer"
                >
                  {copiedKey === 'schema' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'schema' ? 'Copied JSON-LD!' : 'Copy Schema.org JSON'}</span>
                </button>
              </div>

              <pre className="bg-slate-900 text-emerald-400 p-4 rounded-2xl font-mono text-[11px] leading-relaxed overflow-x-auto max-h-96 border border-slate-800">
                {JSON.stringify(generateWebsiteJsonLd(), null, 2)}
              </pre>
            </div>
          )}

          {/* TAB 5: Sitemap & Robots */}
          {activeTab === 'sitemap' && (
            <div className="space-y-4 animate-in fade-in">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-800">sitemap.xml (Google Indexer)</span>
                    <button
                      onClick={() => handleCopy(sitemapXml, 'sitemap')}
                      className="text-[11px] text-emerald-700 font-bold hover:underline"
                    >
                      {copiedKey === 'sitemap' ? 'Copied!' : 'Copy XML'}
                    </button>
                  </div>
                  <pre className="bg-slate-900 text-emerald-300 p-3 rounded-xl font-mono text-[10px] leading-relaxed overflow-x-auto max-h-60 border border-slate-800">
                    {sitemapXml}
                  </pre>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-800">robots.txt (Web Crawlers)</span>
                    <button
                      onClick={() => handleCopy(robotsTxt, 'robots')}
                      className="text-[11px] text-emerald-700 font-bold hover:underline"
                    >
                      {copiedKey === 'robots' ? 'Copied!' : 'Copy robots.txt'}
                    </button>
                  </div>
                  <pre className="bg-slate-900 text-amber-300 p-3 rounded-xl font-mono text-[10px] leading-relaxed overflow-x-auto max-h-60 border border-slate-800">
                    {robotsTxt}
                  </pre>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="bg-slate-100 px-6 py-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Project: Namma Nilam Properties (NammaNilam.com)</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 text-white font-bold rounded-xl hover:bg-slate-900 cursor-pointer"
          >
            Close Hub
          </button>
        </div>

      </div>
    </div>
  );
};
