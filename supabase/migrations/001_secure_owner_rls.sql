-- ============================================================================
-- Namma Nilam Properties - Owner-Only Security, RLS & Property Schema
-- Safe to run on an existing database (preserves existing tables and records).
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Profiles table (links to Supabase Auth users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  full_name TEXT NOT NULL DEFAULT 'User',
  phone TEXT,
  whatsapp TEXT,
  role TEXT CHECK (role IN ('buyer', 'owner', 'agent', 'admin')) DEFAULT 'buyer',
  is_active BOOLEAN NOT NULL DEFAULT true,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS email TEXT;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS is_active BOOLEAN NOT NULL DEFAULT true;

-- 2. Private Owner Allowlist (zero public read access; checked only by SECURITY DEFINER)
CREATE TABLE IF NOT EXISTS public.owner_allowlist (
  email TEXT PRIMARY KEY,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Properties table
CREATE TABLE IF NOT EXISTS public.properties (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  external_ref TEXT UNIQUE,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT NOT NULL,
  listing_type TEXT CHECK (listing_type IN ('sale', 'rent', 'lease')) NOT NULL DEFAULT 'sale',
  property_type TEXT CHECK (property_type IN ('plot', 'villa', 'house', 'farmland', 'commercial', 'apartment')) NOT NULL,
  price NUMERIC(14, 2) NOT NULL CHECK (price >= 0),
  price_per_sqft NUMERIC(10, 2),
  sqft NUMERIC(10, 2) NOT NULL DEFAULT 1200,
  cents NUMERIC(8, 2),
  grounds NUMERIC(8, 2),
  length_ft NUMERIC(8, 2),
  width_ft NUMERIC(8, 2),
  facing TEXT CHECK (facing IN ('North', 'East', 'South', 'West', 'North-East', 'North-West', 'South-East', 'South-West')) DEFAULT 'North',
  road_width_ft INT DEFAULT 30,
  area TEXT NOT NULL,
  city TEXT NOT NULL DEFAULT 'Madurai',
  district TEXT NOT NULL DEFAULT 'Madurai',
  pincode TEXT NOT NULL DEFAULT '625001',
  landmark TEXT NOT NULL DEFAULT '',
  lat DOUBLE PRECISION DEFAULT 9.9252,
  lng DOUBLE PRECISION DEFAULT 78.1198,
  approvals TEXT[] NOT NULL DEFAULT ARRAY['DTCP', 'Patta Clear']::TEXT[],
  dtcp_number TEXT,
  rera_number TEXT,
  patta_status TEXT CHECK (patta_status IN ('Patta Ready', 'Applied', 'In Process')) NOT NULL DEFAULT 'Patta Ready',
  featured BOOLEAN NOT NULL DEFAULT false,
  verified BOOLEAN NOT NULL DEFAULT true,
  status TEXT CHECK (status IN ('available', 'under_deal', 'under-offer', 'sold')) NOT NULL DEFAULT 'available',
  bedrooms INT DEFAULT 0,
  bathrooms INT DEFAULT 0,
  amenities TEXT[] NOT NULL DEFAULT '{}'::TEXT[],
  nearby_landmarks JSONB NOT NULL DEFAULT '[]'::JSONB,
  agent_info JSONB NOT NULL DEFAULT '{}'::JSONB,
  views_count INT NOT NULL DEFAULT 0,
  posted_by TEXT CHECK (posted_by IN ('owner', 'agent', 'admin')) NOT NULL DEFAULT 'admin',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Ensure columns exist if properties table was previously created with fewer columns
ALTER TABLE public.properties ADD COLUMN IF NOT EXISTS external_ref TEXT;
ALTER TABLE public.properties ADD COLUMN IF NOT EXISTS length_ft NUMERIC(8, 2);
ALTER TABLE public.properties ADD COLUMN IF NOT EXISTS width_ft NUMERIC(8, 2);
ALTER TABLE public.properties ADD COLUMN IF NOT EXISTS lat DOUBLE PRECISION DEFAULT 9.9252;
ALTER TABLE public.properties ADD COLUMN IF NOT EXISTS lng DOUBLE PRECISION DEFAULT 78.1198;
ALTER TABLE public.properties ADD COLUMN IF NOT EXISTS nearby_landmarks JSONB NOT NULL DEFAULT '[]'::JSONB;
ALTER TABLE public.properties ADD COLUMN IF NOT EXISTS agent_info JSONB NOT NULL DEFAULT '{}'::JSONB;
ALTER TABLE public.properties ADD COLUMN IF NOT EXISTS posted_by TEXT DEFAULT 'admin';

-- 4. Property Images table
CREATE TABLE IF NOT EXISTS public.property_images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  caption TEXT,
  is_cover BOOLEAN NOT NULL DEFAULT false,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Inquiries / Site Visit Bookings
CREATE TABLE IF NOT EXISTS public.inquiries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES public.properties(id) ON DELETE SET NULL,
  property_title TEXT,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  area TEXT,
  budget TEXT,
  message TEXT NOT NULL DEFAULT '',
  preferred_visit_date DATE,
  status TEXT CHECK (status IN ('new', 'contacted', 'site_visit_scheduled', 'closed')) NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.inquiries ADD COLUMN IF NOT EXISTS property_title TEXT;
ALTER TABLE public.inquiries ADD COLUMN IF NOT EXISTS area TEXT;
ALTER TABLE public.inquiries ADD COLUMN IF NOT EXISTS budget TEXT;

-- 6. Helper function to verify the authenticated user is the authorized website owner
CREATE OR REPLACE FUNCTION public.is_admin_owner()
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    auth.uid() IS NOT NULL
    AND (
      EXISTS (
        SELECT 1
        FROM public.profiles p
        WHERE p.id = auth.uid()
          AND p.role = 'admin'
          AND p.is_active = true
      )
      OR EXISTS (
        SELECT 1
        FROM public.owner_allowlist oa
        WHERE lower(oa.email) = lower(COALESCE(auth.jwt() ->> 'email', ''))
          AND oa.is_active = true
      )
    );
$$;

REVOKE ALL ON FUNCTION public.is_admin_owner() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_admin_owner() TO authenticated, anon;

-- 7. Safe view-count increment RPC (callable by public without granting UPDATE on properties)
CREATE OR REPLACE FUNCTION public.increment_property_views(target_id UUID)
RETURNS VOID
LANGUAGE SQL
SECURITY DEFINER
SET search_path = public
AS $$
  UPDATE public.properties
  SET views_count = COALESCE(views_count, 0) + 1
  WHERE id = target_id;
$$;

REVOKE ALL ON FUNCTION public.increment_property_views(UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.increment_property_views(UUID) TO anon, authenticated;

-- 8. Enable Row Level Security (RLS) on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.owner_allowlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.property_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

-- Drop old permissive or conflicting policies safely before recreating
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
DROP POLICY IF EXISTS "Owner can view all profiles" ON public.profiles;
DROP POLICY IF EXISTS "Public can view properties" ON public.properties;
DROP POLICY IF EXISTS "Owners can insert their listings" ON public.properties;
DROP POLICY IF EXISTS "Owners can update their listings" ON public.properties;
DROP POLICY IF EXISTS "Owner only insert properties" ON public.properties;
DROP POLICY IF EXISTS "Owner only update properties" ON public.properties;
DROP POLICY IF EXISTS "Owner only delete properties" ON public.properties;
DROP POLICY IF EXISTS "Public can view property images" ON public.property_images;
DROP POLICY IF EXISTS "Owner only insert property images" ON public.property_images;
DROP POLICY IF EXISTS "Owner only update property images" ON public.property_images;
DROP POLICY IF EXISTS "Owner only delete property images" ON public.property_images;
DROP POLICY IF EXISTS "Anyone can submit inquiry" ON public.inquiries;
DROP POLICY IF EXISTS "Owner only read inquiries" ON public.inquiries;
DROP POLICY IF EXISTS "Owner only update inquiries" ON public.inquiries;
DROP POLICY IF EXISTS "Owner only delete inquiries" ON public.inquiries;

-- Profiles policies
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Owner can view all profiles"
  ON public.profiles FOR SELECT
  USING (public.is_admin_owner());

-- Properties policies: public read for active/sold listings; ONLY authorized owner can write
CREATE POLICY "Public can view properties"
  ON public.properties FOR SELECT
  USING (
    status IN ('available', 'under_deal', 'under-offer', 'sold')
    OR public.is_admin_owner()
  );

CREATE POLICY "Owner only insert properties"
  ON public.properties FOR INSERT
  WITH CHECK (public.is_admin_owner());

CREATE POLICY "Owner only update properties"
  ON public.properties FOR UPDATE
  USING (public.is_admin_owner())
  WITH CHECK (public.is_admin_owner());

CREATE POLICY "Owner only delete properties"
  ON public.properties FOR DELETE
  USING (public.is_admin_owner());

-- Property Images policies: public read; ONLY authorized owner can write
CREATE POLICY "Public can view property images"
  ON public.property_images FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.properties p
      WHERE p.id = property_id
        AND (p.status IN ('available', 'under_deal', 'under-offer', 'sold') OR public.is_admin_owner())
    )
  );

CREATE POLICY "Owner only insert property images"
  ON public.property_images FOR INSERT
  WITH CHECK (public.is_admin_owner());

CREATE POLICY "Owner only update property images"
  ON public.property_images FOR UPDATE
  USING (public.is_admin_owner())
  WITH CHECK (public.is_admin_owner());

CREATE POLICY "Owner only delete property images"
  ON public.property_images FOR DELETE
  USING (public.is_admin_owner());

-- Inquiries policies: anyone can submit; ONLY authorized owner can read/manage
CREATE POLICY "Anyone can submit inquiry"
  ON public.inquiries FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Owner only read inquiries"
  ON public.inquiries FOR SELECT
  USING (public.is_admin_owner());

CREATE POLICY "Owner only update inquiries"
  ON public.inquiries FOR UPDATE
  USING (public.is_admin_owner())
  WITH CHECK (public.is_admin_owner());

CREATE POLICY "Owner only delete inquiries"
  ON public.inquiries FOR DELETE
  USING (public.is_admin_owner());

-- 9. Supabase Storage bucket & RLS for property photos
INSERT INTO storage.buckets (id, name, public)
VALUES ('property-images', 'property-images', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public read property images storage" ON storage.objects;
DROP POLICY IF EXISTS "Owner upload property images storage" ON storage.objects;
DROP POLICY IF EXISTS "Owner update property images storage" ON storage.objects;
DROP POLICY IF EXISTS "Owner delete property images storage" ON storage.objects;

CREATE POLICY "Public read property images storage"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'property-images');

CREATE POLICY "Owner upload property images storage"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'property-images' AND public.is_admin_owner());

CREATE POLICY "Owner update property images storage"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'property-images' AND public.is_admin_owner())
  WITH CHECK (bucket_id = 'property-images' AND public.is_admin_owner());

CREATE POLICY "Owner delete property images storage"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'property-images' AND public.is_admin_owner());

-- 10. IMPORTANT: Authorize your owner account after running this migration:
-- INSERT INTO public.owner_allowlist (email) VALUES ('your-owner-email@example.com') ON CONFLICT DO NOTHING;
-- Or link your auth.users row to public.profiles with role = 'admin'.
