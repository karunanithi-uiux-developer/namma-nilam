export type PropertyType = 'plot' | 'villa' | 'house' | 'farmland' | 'commercial' | 'apartment';

export type ListingType = 'sale' | 'rent' | 'lease';

export type ApprovalType = 'DTCP' | 'RERA' | 'CMDA' | 'Panchayath' | 'Patta Clear';

export interface PropertyImage {
  id: string;
  url: string;
  caption?: string;
  isCover?: boolean;
}

export interface NearbyLandmark {
  name: string;
  distance: string; // e.g. "2.5 km"
  type: 'hospital' | 'school' | 'transport' | 'temple' | 'highway';
}

export interface Property {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number; // in INR
  pricePerSqFt: number;
  listingType: ListingType;
  propertyType: PropertyType;
  location: {
    area: string; // e.g. "Othakadai", "Thirunagar", "Mattuthavani"
    city: string; // "Madurai"
    district: string;
    pincode: string;
    landmark: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  dimensions: {
    sqFt: number;
    cents?: number;
    grounds?: number;
    lengthFt?: number;
    widthFt?: number;
  };
  facing: 'North' | 'East' | 'South' | 'West' | 'North-East' | 'North-West' | 'South-East' | 'South-West';
  roadWidthFt: number;
  approvals: ApprovalType[];
  dtcpNumber?: string;
  reraNumber?: string;
  pattaStatus: 'Patta Ready' | 'Applied' | 'In Process';
  images: PropertyImage[];
  featured: boolean;
  verified: boolean;
  status: 'available' | 'under_deal' | 'sold' | 'under-offer';
  bedrooms?: number;
  bathrooms?: number;
  amenities: string[];
  nearbyLandmarks: NearbyLandmark[];
  agent: {
    name: string;
    phone: string;
    whatsapp: string;
    email: string;
    badge: string;
    avatarUrl: string;
  };
  viewsCount: number;
  createdAt: string;
  postedBy: 'owner' | 'agent' | 'admin';
}

export interface PropertyFilter {
  query: string;
  area: string;
  propertyType: string;
  listingType: string;
  minPrice: number;
  maxPrice: number;
  minArea: number;
  maxArea: number;
  facing: string;
  dtcpOnly: boolean;
  sortBy: 'price-asc' | 'price-desc' | 'newest' | 'area-desc' | 'popular';
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  coverImage: string;
  tags: string[];
}

export interface Inquiry {
  id: string;
  propertyId?: string;
  propertyTitle?: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  preferredVisitDate?: string;
  createdAt: string;
  status: 'new' | 'contacted' | 'site_visit_scheduled' | 'closed';
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  role: string;
  rating: number;
  comment: string;
  propertyBought: string;
  avatar: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'buyer' | 'owner' | 'agent' | 'admin';
  savedPropertyIds: string[];
}
