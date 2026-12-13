-- ============================================================================
-- Namma Nilam Properties - Seed Existing Property Listings (Idempotent)
-- Preserves any existing database records via ON CONFLICT (slug) DO NOTHING.
-- ============================================================================

INSERT INTO public.properties (
  external_ref, title, slug, description, listing_type, property_type,
  price, price_per_sqft, sqft, cents, grounds, length_ft, width_ft,
  facing, road_width_ft, area, city, district, pincode, landmark, lat, lng,
  approvals, dtcp_number, rera_number, patta_status,
  featured, verified, status, bedrooms, bathrooms,
  amenities, nearby_landmarks, agent_info, views_count, posted_by, created_at
) VALUES
(
  'nn-prop-101',
  'DTCP & RERA Approved Premium Villa Plots in Othakadai',
  'dtcp-approved-villa-plots-othakadai-madurai',
  'Exclusive gated community residential plots located just 3 minutes from Madurai High Court Bench and Trichy National Highway. Features 30ft & 40ft blacktop tar roads, underground drainage, 24x7 sweet groundwater, avenue trees, and compound wall. 100% clear title with immediate registration and individual patta.',
  'sale', 'plot', 2400000, 2000, 1200, 2.75, NULL, 40, 30,
  'North-East', 30, 'Othakadai', 'Madurai', 'Madurai', '625107',
  'Near Madurai High Court Bench & Agricultural College', 9.9723, 78.1812,
  ARRAY['DTCP', 'RERA', 'Patta Clear']::TEXT[], 'DTCP No: 142/2024 (MDU)', 'TN/19/Layout/0892/2024', 'Patta Ready',
  true, true, 'available', 0, 0,
  ARRAY['30ft Blacktop Tar Road', 'Sweet Drinking Water Connection', 'EB Electricity Line Ready', 'Gated Community & 24/7 Security', 'Solar Street Lights', 'Children Play Area Park', '100% Vastu Compliant']::TEXT[],
  '[{"name":"Madurai High Court Bench","distance":"1.8 km","type":"highway"},{"name":"Mattuthavani Integrated Bus Terminal","distance":"5.2 km","type":"transport"},{"name":"Velammal Medical College & Hospital","distance":"6.5 km","type":"hospital"},{"name":"Agricultural College & Research Institute","distance":"1.2 km","type":"school"}]'::JSONB,
  '{"name":"M. Senthil Nathan","phone":"+91 7200129696","whatsapp":"917200129696","email":"sales@nammanilam.com","badge":"Senior Madurai Land Specialist","avatarUrl":"https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&auto=format&fit=crop"}'::JSONB,
  1420, 'admin', '2025-01-15T00:00:00Z'
),
(
  'nn-prop-102',
  'Luxury 3 BHK Independent Duplex Villa in Thirunagar',
  'luxury-3bhk-duplex-villa-thirunagar-madurai',
  'Architect-designed brand new luxury individual duplex villa with covered car parking, modular kitchen, Italian marble flooring, and private terrace garden. Located in a peaceful elite residential colony in Thirunagar, walkable distance from GST Road.',
  'sale', 'villa', 7800000, 4333, 1800, 3.5, NULL, 45, 35,
  'East', 30, 'Thirunagar', 'Madurai', 'Madurai', '625006',
  'Near Thirunagar 3rd Stop & SBOA Matric School', 9.8789, 78.0754,
  ARRAY['DTCP', 'Patta Clear']::TEXT[], 'DTCP/BLD/2023/881', NULL, 'Patta Ready',
  true, true, 'available', 3, 3,
  ARRAY['Covered Car & Bike Parking', 'Borewell with Submersible Pump', 'Corporation Drinking Water', 'Modular Kitchen with Chimney', 'Solar Water Heater Provision', 'CCTV Surveillance Wiring', '100% Clear Legal Title']::TEXT[],
  '[{"name":"Thirupparankundram Murugan Temple","distance":"3.0 km","type":"temple"},{"name":"TVS Matriculation Higher Secondary School","distance":"2.2 km","type":"school"},{"name":"Madurai Railway Junction","distance":"7.8 km","type":"transport"},{"name":"Meenakshi Mission Hospital","distance":"9.0 km","type":"hospital"}]'::JSONB,
  '{"name":"K. Rajesh Kannan","phone":"+91 7200129696","whatsapp":"917200129696","email":"rajesh@nammanilam.com","badge":"Certified Property Consultant","avatarUrl":"https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop"}'::JSONB,
  2150, 'agent', '2025-01-20T00:00:00Z'
),
(
  'nn-prop-103',
  'Fertile Coconut & Organic Farm Land near Melur Highway',
  'fertile-organic-farmland-melur-highway-madurai',
  'Prime 1.5 Acre agricultural & farm plot with 80+ yielding coconut trees, drip irrigation, abundant sweet well water, 5 HP free agricultural EB connection, and fenced perimeter. Ideal for farmhouse, organic farming, or long-term high return land investment.',
  'sale', 'farmland', 4500000, 69, 65340, 150, 27, NULL, NULL,
  'North', 25, 'Melur Ring Road', 'Madurai', 'Madurai', '625106',
  'Near Melur Tollgate & 4-Lane Trichy Highway', 10.0245, 78.3341,
  ARRAY['Patta Clear']::TEXT[], NULL, NULL, 'Patta Ready',
  true, true, 'available', 0, 0,
  ARRAY['Free Agricultural 5HP EB Service', 'Deep Open Well with Sweet Water', 'Complete Bio-Fencing with Gate', '80+ Yielding Coconut Trees', 'Tractor & Lorry Accessible Road', '100% Single Owner Patta']::TEXT[],
  '[{"name":"Melur Bus Stand","distance":"4.5 km","type":"transport"},{"name":"Madurai Ring Road Junction","distance":"12.0 km","type":"highway"},{"name":"Government Arts College Melur","distance":"3.8 km","type":"school"}]'::JSONB,
  '{"name":"M. Senthil Nathan","phone":"+91 7200129696","whatsapp":"917200129696","email":"sales@nammanilam.com","badge":"Senior Madurai Land Specialist","avatarUrl":"https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&auto=format&fit=crop"}'::JSONB,
  1890, 'admin', '2025-02-01T00:00:00Z'
),
(
  'nn-prop-104',
  'High ROI Commercial Plots near AIIMS Madurai / Kappalur Corridor',
  'commercial-plots-aiims-kappalur-madurai',
  'Strategic commercial & residential plots situated right in the explosive growth corridor of AIIMS Madurai and Kappalur SIDCO Industrial Estate. Fast-appreciating land with 50ft main road frontage. Best suited for hospitals, commercial complexes, warehouse, or rental apartments.',
  'sale', 'commercial', 3600000, 1500, 2400, 5.5, NULL, 60, 40,
  'East', 50, 'Kappalur (AIIMS Corridor)', 'Madurai', 'Madurai', '625008',
  'Near Madurai AIIMS Campus site & NH-44 Kanyakumari Highway', 9.8512, 78.0215,
  ARRAY['DTCP', 'RERA', 'Patta Clear']::TEXT[], 'DTCP No: 78/2024/MDU', 'TN/19/Layout/1054/2024', 'Patta Ready',
  true, true, 'available', 0, 0,
  ARRAY['50ft Commercial Double Road Frontage', 'High-Tension & Commercial EB Line', 'Storm Water Drainage System', 'Bank Loan Approved up to 80%', 'Prime AIIMS Growth Hub']::TEXT[],
  '[{"name":"Madurai AIIMS Hospital Site","distance":"2.5 km","type":"hospital"},{"name":"Kappalur Industrial Estate SIDCO","distance":"1.5 km","type":"highway"},{"name":"Madurai International Airport","distance":"14.0 km","type":"transport"},{"name":"KLN College of Engineering","distance":"6.0 km","type":"school"}]'::JSONB,
  '{"name":"A. Muthukumar","phone":"+91 7200129696","whatsapp":"917200129696","email":"muthu@nammanilam.com","badge":"Commercial Investment Head","avatarUrl":"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop"}'::JSONB,
  3100, 'admin', '2025-02-10T00:00:00Z'
),
(
  'nn-prop-105',
  'Ready to Construct DTCP Approved Plots on Alagar Kovil Road',
  'dtcp-plots-alagar-kovil-road-madurai',
  'Scenic and serene residential layout on Alagar Kovil Main Road with breathtaking mountain views and pollution-free air. Fully developed with park, children play zone, avenue plantation, and street lighting.',
  'sale', 'plot', 1800000, 1500, 1200, 2.75, NULL, 40, 30,
  'North', 30, 'Alagar Kovil Road', 'Madurai', 'Madurai', '625301',
  'Near Kadachanendhal & Appar Swamigal Temple', 10.0156, 78.1987,
  ARRAY['DTCP', 'Patta Clear']::TEXT[], 'DTCP No: 211/2023', NULL, 'Patta Ready',
  false, true, 'available', 0, 0,
  ARRAY['Gated Community with Arch', '30ft Paver Block & Tar Roads', 'Tasty Mountain Spring Water at 60ft', 'Children Play Area with Landscaping', 'Immediate Construction Feasible']::TEXT[],
  '[{"name":"Kallazhagar Temple Alagar Kovil","distance":"5.5 km","type":"temple"},{"name":"Mattuthavani Central Bus Stand","distance":"7.0 km","type":"transport"},{"name":"Vikram Hospital & Research Centre","distance":"4.5 km","type":"hospital"}]'::JSONB,
  '{"name":"M. Senthil Nathan","phone":"+91 7200129696","whatsapp":"917200129696","email":"sales@nammanilam.com","badge":"Senior Madurai Land Specialist","avatarUrl":"https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&auto=format&fit=crop"}'::JSONB,
  980, 'owner', '2025-02-14T00:00:00Z'
),
(
  'nn-prop-106',
  'Spacious 2 BHK Ground Floor House for Rent in KK Nagar',
  '2bhk-ground-floor-house-rent-kk-nagar-madurai',
  'Well-maintained, spacious 2 BHK residential independent ground floor unit in posh KK Nagar locality. 24 hours Kaveri drinking water, covered bike and car parking, 3-phase EB connection, and close proximity to Apollo Hospital and walkable distance to Walker Park.',
  'rent', 'house', 18000, 15, 1200, 2.75, NULL, NULL, NULL,
  'South', 40, 'KK Nagar', 'Madurai', 'Madurai', '625020',
  'Near Walker Park & Apollo Specialty Hospital', 9.9324, 78.1489,
  ARRAY['Patta Clear']::TEXT[], NULL, NULL, 'Patta Ready',
  false, true, 'available', 2, 2,
  ARRAY['Covered Car Parking', '24/7 Kaveri & Borewell Water', 'Separate 3-Phase EB Meter', 'Geyser & Water Purifier points', 'Quiet Posh Residential Colony']::TEXT[],
  '[{"name":"Apollo Specialty Hospital","distance":"0.8 km","type":"hospital"},{"name":"Madurai District Court","distance":"1.2 km","type":"highway"},{"name":"Mattuthavani Bus Stand","distance":"2.5 km","type":"transport"}]'::JSONB,
  '{"name":"K. Rajesh Kannan","phone":"+91 7200129696","whatsapp":"917200129696","email":"rajesh@nammanilam.com","badge":"Certified Property Consultant","avatarUrl":"https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop"}'::JSONB,
  1620, 'owner', '2025-02-18T00:00:00Z'
)
ON CONFLICT (slug) DO NOTHING;

-- Seed images only for properties that don't have images yet
INSERT INTO public.property_images (property_id, image_url, caption, is_cover, sort_order)
SELECT p.id, img.image_url, img.caption, img.is_cover, img.sort_order
FROM public.properties p
JOIN (
  VALUES
    ('nn-prop-101', 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop', 'Gated Layout with 30ft Blacktop Tar Road & Streetlights', true, 0),
    ('nn-prop-101', 'https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?q=80&w=1200&auto=format&fit=crop', 'Clear demarkated corner plots with stone pillars', false, 1),
    ('nn-prop-101', 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop', 'Grand Entrance Arch & Security Cabin', false, 2),
    ('nn-prop-102', 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop', 'Front elevation with covered portico', true, 0),
    ('nn-prop-102', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop', 'Spacious Living Room with false ceiling & mood lighting', false, 1),
    ('nn-prop-102', 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200&auto=format&fit=crop', 'Modern Modular Kitchen with granite countertop', false, 2),
    ('nn-prop-103', 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1200&auto=format&fit=crop', 'Green lush coconut grove with good road frontage', true, 0),
    ('nn-prop-103', 'https://images.unsplash.com/photo-1595878715977-2e8f8df18ea8?q=80&w=1200&auto=format&fit=crop', 'Farm land view with rich red soil', false, 1),
    ('nn-prop-104', 'https://images.unsplash.com/photo-1590247813693-5541d1c609fd?q=80&w=1200&auto=format&fit=crop', 'Commercial frontage plot on 50ft road', true, 0),
    ('nn-prop-104', 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop', 'Booming infrastructure and nearby commercial establishments', false, 1),
    ('nn-prop-105', 'https://images.unsplash.com/photo-1506146332389-18140dc7b2fb?q=80&w=1200&auto=format&fit=crop', 'Layout with picturesque mountain background', true, 0),
    ('nn-prop-105', 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop', 'Existing newly built houses in the layout', false, 1),
    ('nn-prop-106', 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1200&auto=format&fit=crop', 'House exterior with gated compound', true, 0),
    ('nn-prop-106', 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1200&auto=format&fit=crop', 'Bedroom with built-in teakwood wardrobes', false, 1)
) AS img(external_ref, image_url, caption, is_cover, sort_order)
  ON p.external_ref = img.external_ref
WHERE NOT EXISTS (
  SELECT 1 FROM public.property_images existing WHERE existing.property_id = p.id
);
