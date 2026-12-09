import { Property } from '../types';

export const MADURAI_AREAS = [
  'All Locations',
  'Othakadai',
  'Thirunagar',
  'Mattuthavani',
  'Alagar Kovil Road',
  'Melur Ring Road',
  'Samayanallur',
  'Kappalur (AIIMS Corridor)',
  'Nagamalai Pudukkottai',
  'Villapuram',
  'KK Nagar',
  'Anna Nagar',
  'Bypass Road',
  'Thirupparankundram',
  'Uthangudi',
  'Vandiyur'
];

export const INITIAL_PROPERTIES: Property[] = [
  {
    id: 'nn-prop-101',
    title: 'DTCP & RERA Approved Premium Villa Plots in Othakadai',
    slug: 'dtcp-approved-villa-plots-othakadai-madurai',
    description: 'Exclusive gated community residential plots located just 3 minutes from Madurai High Court Bench and Trichy National Highway. Features 30ft & 40ft blacktop tar roads, underground drainage, 24x7 sweet groundwater, avenue trees, and compound wall. 100% clear title with immediate registration and individual patta.',
    price: 2400000,
    pricePerSqFt: 2000,
    listingType: 'sale',
    propertyType: 'plot',
    location: {
      area: 'Othakadai',
      city: 'Madurai',
      district: 'Madurai',
      pincode: '625107',
      landmark: 'Near Madurai High Court Bench & Agricultural College',
      coordinates: { lat: 9.9723, lng: 78.1812 }
    },
    dimensions: {
      sqFt: 1200,
      cents: 2.75,
      lengthFt: 40,
      widthFt: 30
    },
    facing: 'North-East',
    roadWidthFt: 30,
    approvals: ['DTCP', 'RERA', 'Patta Clear'],
    dtcpNumber: 'DTCP No: 142/2024 (MDU)',
    reraNumber: 'TN/19/Layout/0892/2024',
    pattaStatus: 'Patta Ready',
    images: [
      {
        id: 'img-101-1',
        url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop',
        caption: 'Gated Layout with 30ft Blacktop Tar Road & Streetlights',
        isCover: true
      },
      {
        id: 'img-101-2',
        url: 'https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?q=80&w=1200&auto=format&fit=crop',
        caption: 'Clear demarkated corner plots with stone pillars'
      },
      {
        id: 'img-101-3',
        url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop',
        caption: 'Grand Entrance Arch & Security Cabin'
      }
    ],
    featured: true,
    verified: true,
    status: 'available',
    amenities: [
      '30ft Blacktop Tar Road',
      'Sweet Drinking Water Connection',
      'EB Electricity Line Ready',
      'Gated Community & 24/7 Security',
      'Solar Street Lights',
      'Children Play Area Park',
      '100% Vastu Compliant'
    ],
    nearbyLandmarks: [
      { name: 'Madurai High Court Bench', distance: '1.8 km', type: 'highway' },
      { name: 'Mattuthavani Integrated Bus Terminal', distance: '5.2 km', type: 'transport' },
      { name: 'Velammal Medical College & Hospital', distance: '6.5 km', type: 'hospital' },
      { name: 'Agricultural College & Research Institute', distance: '1.2 km', type: 'school' }
    ],
    agent: {
      name: 'M. Senthil Nathan',
      phone: '+91 7200129696',
      whatsapp: '917200129696',
      email: 'sales@nammanilam.com',
      badge: 'Senior Madurai Land Specialist',
      avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&auto=format&fit=crop'
    },
    viewsCount: 1420,
    createdAt: '2025-01-15',
    postedBy: 'admin'
  },
  {
    id: 'nn-prop-102',
    title: 'Luxury 3 BHK Independent Duplex Villa in Thirunagar',
    slug: 'luxury-3bhk-duplex-villa-thirunagar-madurai',
    description: 'Architect-designed brand new luxury individual duplex villa with covered car parking, modular kitchen, Italian marble flooring, and private terrace garden. Located in a peaceful elite residential colony in Thirunagar, walkable distance from GST Road.',
    price: 7800000,
    pricePerSqFt: 4333,
    listingType: 'sale',
    propertyType: 'villa',
    location: {
      area: 'Thirunagar',
      city: 'Madurai',
      district: 'Madurai',
      pincode: '625006',
      landmark: 'Near Thirunagar 3rd Stop & SBOA Matric School',
      coordinates: { lat: 9.8789, lng: 78.0754 }
    },
    dimensions: {
      sqFt: 1800,
      cents: 3.5,
      lengthFt: 45,
      widthFt: 35
    },
    facing: 'East',
    roadWidthFt: 30,
    approvals: ['DTCP', 'Patta Clear'],
    dtcpNumber: 'DTCP/BLD/2023/881',
    pattaStatus: 'Patta Ready',
    bedrooms: 3,
    bathrooms: 3,
    images: [
      {
        id: 'img-102-1',
        url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop',
        caption: 'Front elevation with covered portico',
        isCover: true
      },
      {
        id: 'img-102-2',
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
        caption: 'Spacious Living Room with false ceiling & mood lighting'
      },
      {
        id: 'img-102-3',
        url: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200&auto=format&fit=crop',
        caption: 'Modern Modular Kitchen with granite countertop'
      }
    ],
    featured: true,
    verified: true,
    status: 'available',
    amenities: [
      'Covered Car & Bike Parking',
      'Borewell with Submersible Pump',
      'Corporation Drinking Water',
      'Modular Kitchen with Chimney',
      'Solar Water Heater Provision',
      'CCTV Surveillance Wiring',
      '100% Clear Legal Title'
    ],
    nearbyLandmarks: [
      { name: 'Thirupparankundram Murugan Temple', distance: '3.0 km', type: 'temple' },
      { name: 'TVS Matriculation Higher Secondary School', distance: '2.2 km', type: 'school' },
      { name: 'Madurai Railway Junction', distance: '7.8 km', type: 'transport' },
      { name: 'Meenakshi Mission Hospital', distance: '9.0 km', type: 'hospital' }
    ],
    agent: {
      name: 'K. Rajesh Kannan',
      phone: '+91 7200129696',
      whatsapp: '917200129696',
      email: 'rajesh@nammanilam.com',
      badge: 'Certified Property Consultant',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop'
    },
    viewsCount: 2150,
    createdAt: '2025-01-20',
    postedBy: 'agent'
  },
  {
    id: 'nn-prop-103',
    title: 'Fertile Coconut & Organic Farm Land near Melur Highway',
    slug: 'fertile-organic-farmland-melur-highway-madurai',
    description: 'Prime 1.5 Acre agricultural & farm plot with 80+ yielding coconut trees, drip irrigation, abundant sweet well water, 5 HP free agricultural EB connection, and fenced perimeter. Ideal for farmhouse, organic farming, or long-term high return land investment.',
    price: 4500000,
    pricePerSqFt: 69,
    listingType: 'sale',
    propertyType: 'farmland',
    location: {
      area: 'Melur Ring Road',
      city: 'Madurai',
      district: 'Madurai',
      pincode: '625106',
      landmark: 'Near Melur Tollgate & 4-Lane Trichy Highway',
      coordinates: { lat: 10.0245, lng: 78.3341 }
    },
    dimensions: {
      sqFt: 65340,
      cents: 150,
      grounds: 27
    },
    facing: 'North',
    roadWidthFt: 25,
    approvals: ['Patta Clear'],
    pattaStatus: 'Patta Ready',
    images: [
      {
        id: 'img-103-1',
        url: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1200&auto=format&fit=crop',
        caption: 'Green lush coconut grove with good road frontage',
        isCover: true
      },
      {
        id: 'img-103-2',
        url: 'https://images.unsplash.com/photo-1595878715977-2e8f8df18ea8?q=80&w=1200&auto=format&fit=crop',
        caption: 'Farm land view with rich red soil'
      }
    ],
    featured: true,
    verified: true,
    status: 'available',
    amenities: [
      'Free Agricultural 5HP EB Service',
      'Deep Open Well with Sweet Water',
      'Complete Bio-Fencing with Gate',
      '80+ Yielding Coconut Trees',
      'Tractor & Lorry Accessible Road',
      '100% Single Owner Patta'
    ],
    nearbyLandmarks: [
      { name: 'Melur Bus Stand', distance: '4.5 km', type: 'transport' },
      { name: 'Madurai Ring Road Junction', distance: '12.0 km', type: 'highway' },
      { name: 'Government Arts College Melur', distance: '3.8 km', type: 'school' }
    ],
    agent: {
      name: 'M. Senthil Nathan',
      phone: '+91 7200129696',
      whatsapp: '917200129696',
      email: 'sales@nammanilam.com',
      badge: 'Senior Madurai Land Specialist',
      avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&auto=format&fit=crop'
    },
    viewsCount: 1890,
    createdAt: '2025-02-01',
    postedBy: 'admin'
  },
  {
    id: 'nn-prop-104',
    title: 'High ROI Commercial Plots near AIIMS Madurai / Kappalur Corridor',
    slug: 'commercial-plots-aiims-kappalur-madurai',
    description: 'Strategic commercial & residential plots situated right in the explosive growth corridor of AIIMS Madurai and Kappalur SIDCO Industrial Estate. Fast-appreciating land with 50ft main road frontage. Best suited for hospitals, commercial complexes, warehouse, or rental apartments.',
    price: 3600000,
    pricePerSqFt: 1500,
    listingType: 'sale',
    propertyType: 'commercial',
    location: {
      area: 'Kappalur (AIIMS Corridor)',
      city: 'Madurai',
      district: 'Madurai',
      pincode: '625008',
      landmark: 'Near Madurai AIIMS Campus site & NH-44 Kanyakumari Highway',
      coordinates: { lat: 9.8512, lng: 78.0215 }
    },
    dimensions: {
      sqFt: 2400,
      cents: 5.5,
      lengthFt: 60,
      widthFt: 40
    },
    facing: 'East',
    roadWidthFt: 50,
    approvals: ['DTCP', 'RERA', 'Patta Clear'],
    dtcpNumber: 'DTCP No: 78/2024/MDU',
    reraNumber: 'TN/19/Layout/1054/2024',
    pattaStatus: 'Patta Ready',
    images: [
      {
        id: 'img-104-1',
        url: 'https://images.unsplash.com/photo-1590247813693-5541d1c609fd?q=80&w=1200&auto=format&fit=crop',
        caption: 'Commercial frontage plot on 50ft road',
        isCover: true
      },
      {
        id: 'img-104-2',
        url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop',
        caption: 'Booming infrastructure and nearby commercial establishments'
      }
    ],
    featured: true,
    verified: true,
    status: 'available',
    amenities: [
      '50ft Commercial Double Road Frontage',
      'High-Tension & Commercial EB Line',
      'Storm Water Drainage System',
      'Bank Loan Approved up to 80%',
      'Prime AIIMS Growth Hub'
    ],
    nearbyLandmarks: [
      { name: 'Madurai AIIMS Hospital Site', distance: '2.5 km', type: 'hospital' },
      { name: 'Kappalur Industrial Estate SIDCO', distance: '1.5 km', type: 'highway' },
      { name: 'Madurai International Airport', distance: '14.0 km', type: 'transport' },
      { name: 'KLN College of Engineering', distance: '6.0 km', type: 'school' }
    ],
    agent: {
      name: 'A. Muthukumar',
      phone: '+91 7200129696',
      whatsapp: '917200129696',
      email: 'muthu@nammanilam.com',
      badge: 'Commercial Investment Head',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop'
    },
    viewsCount: 3100,
    createdAt: '2025-02-10',
    postedBy: 'admin'
  },
  {
    id: 'nn-prop-105',
    title: 'Ready to Construct DTCP Approved Plots on Alagar Kovil Road',
    slug: 'dtcp-plots-alagar-kovil-road-madurai',
    description: 'Scenic and serene residential layout on Alagar Kovil Main Road with breathtaking mountain views and pollution-free air. Fully developed with park, children play zone, avenue plantation, and street lighting.',
    price: 1800000,
    pricePerSqFt: 1500,
    listingType: 'sale',
    propertyType: 'plot',
    location: {
      area: 'Alagar Kovil Road',
      city: 'Madurai',
      district: 'Madurai',
      pincode: '625301',
      landmark: 'Near Kadachanendhal & Appar Swamigal Temple',
      coordinates: { lat: 10.0156, lng: 78.1987 }
    },
    dimensions: {
      sqFt: 1200,
      cents: 2.75,
      lengthFt: 40,
      widthFt: 30
    },
    facing: 'North',
    roadWidthFt: 30,
    approvals: ['DTCP', 'Patta Clear'],
    dtcpNumber: 'DTCP No: 211/2023',
    pattaStatus: 'Patta Ready',
    images: [
      {
        id: 'img-105-1',
        url: 'https://images.unsplash.com/photo-1506146332389-18140dc7b2fb?q=80&w=1200&auto=format&fit=crop',
        caption: 'Layout with picturesque mountain background',
        isCover: true
      },
      {
        id: 'img-105-2',
        url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop',
        caption: 'Existing newly built houses in the layout'
      }
    ],
    featured: false,
    verified: true,
    status: 'available',
    amenities: [
      'Gated Community with Arch',
      '30ft Paver Block & Tar Roads',
      'Tasty Mountain Spring Water at 60ft',
      'Children Play Area with Landscaping',
      'Immediate Construction Feasible'
    ],
    nearbyLandmarks: [
      { name: 'Kallazhagar Temple Alagar Kovil', distance: '5.5 km', type: 'temple' },
      { name: 'Mattuthavani Central Bus Stand', distance: '7.0 km', type: 'transport' },
      { name: 'Vikram Hospital & Research Centre', distance: '4.5 km', type: 'hospital' }
    ],
    agent: {
      name: 'M. Senthil Nathan',
      phone: '+91 7200129696',
      whatsapp: '917200129696',
      email: 'sales@nammanilam.com',
      badge: 'Senior Madurai Land Specialist',
      avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&auto=format&fit=crop'
    },
    viewsCount: 980,
    createdAt: '2025-02-14',
    postedBy: 'owner'
  },
  {
    id: 'nn-prop-106',
    title: 'Spacious 2 BHK Ground Floor House for Rent in KK Nagar',
    slug: '2bhk-ground-floor-house-rent-kk-nagar-madurai',
    description: 'Well-maintained, spacious 2 BHK residential independent ground floor unit in posh KK Nagar locality. 24 hours Kaveri drinking water, covered bike and car parking, 3-phase EB connection, and close proximity to Apollo Hospital and walkable distance to Walker Park.',
    price: 18000,
    pricePerSqFt: 15,
    listingType: 'rent',
    propertyType: 'house',
    location: {
      area: 'KK Nagar',
      city: 'Madurai',
      district: 'Madurai',
      pincode: '625020',
      landmark: 'Near Walker Park & Apollo Specialty Hospital',
      coordinates: { lat: 9.9324, lng: 78.1489 }
    },
    dimensions: {
      sqFt: 1200,
      cents: 2.75
    },
    facing: 'South',
    roadWidthFt: 40,
    approvals: ['Patta Clear'],
    pattaStatus: 'Patta Ready',
    bedrooms: 2,
    bathrooms: 2,
    images: [
      {
        id: 'img-106-1',
        url: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1200&auto=format&fit=crop',
        caption: 'House exterior with gated compound',
        isCover: true
      },
      {
        id: 'img-106-2',
        url: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1200&auto=format&fit=crop',
        caption: 'Bedroom with built-in teakwood wardrobes'
      }
    ],
    featured: false,
    verified: true,
    status: 'available',
    amenities: [
      'Covered Car Parking',
      '24/7 Kaveri & Borewell Water',
      'Separate 3-Phase EB Meter',
      'Geyser & Water Purifier points',
      'Quiet Posh Residential Colony'
    ],
    nearbyLandmarks: [
      { name: 'Apollo Specialty Hospital', distance: '0.8 km', type: 'hospital' },
      { name: 'Madurai District Court', distance: '1.2 km', type: 'highway' },
      { name: 'Mattuthavani Bus Stand', distance: '2.5 km', type: 'transport' }
    ],
    agent: {
      name: 'K. Rajesh Kannan',
      phone: '+91 7200129696',
      whatsapp: '917200129696',
      email: 'rajesh@nammanilam.com',
      badge: 'Certified Property Consultant',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop'
    },
    viewsCount: 1620,
    createdAt: '2025-02-18',
    postedBy: 'owner'
  }
];

export const MOCK_PROPERTIES = INITIAL_PROPERTIES;

