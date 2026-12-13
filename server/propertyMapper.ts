import { ApprovalType, ListingType, NearbyLandmark, Property, PropertyImage, PropertyType } from '../src/types';

export interface DbPropertyRow {
  id: string;
  owner_id?: string | null;
  external_ref?: string | null;
  title: string;
  slug: string;
  description: string;
  listing_type: ListingType;
  property_type: PropertyType;
  price: number | string;
  price_per_sqft?: number | string | null;
  sqft: number | string;
  cents?: number | string | null;
  grounds?: number | string | null;
  length_ft?: number | string | null;
  width_ft?: number | string | null;
  facing?: Property['facing'] | null;
  road_width_ft?: number | null;
  area: string;
  city?: string | null;
  district?: string | null;
  pincode?: string | null;
  landmark?: string | null;
  lat?: number | null;
  lng?: number | null;
  approvals?: ApprovalType[] | null;
  dtcp_number?: string | null;
  rera_number?: string | null;
  patta_status?: Property['pattaStatus'] | null;
  featured?: boolean | null;
  verified?: boolean | null;
  status?: Property['status'] | null;
  bedrooms?: number | null;
  bathrooms?: number | null;
  amenities?: string[] | null;
  nearby_landmarks?: NearbyLandmark[] | null;
  agent_info?: Partial<Property['agent']> | null;
  views_count?: number | null;
  posted_by?: Property['postedBy'] | null;
  created_at?: string | null;
}

export interface DbPropertyImageRow {
  id: string;
  property_id: string;
  image_url: string;
  caption?: string | null;
  is_cover?: boolean | null;
  sort_order?: number | null;
}

const DEFAULT_AGENT: Property['agent'] = {
  name: 'Namma Nilam Properties',
  phone: '+91 7200129696',
  whatsapp: '917200129696',
  email: 'contact@nammanilam.com',
  badge: 'Verified Property Advisor',
  avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&auto=format&fit=crop',
};

const VALID_PROPERTY_TYPES: PropertyType[] = ['plot', 'villa', 'house', 'farmland', 'commercial', 'apartment'];
const VALID_LISTING_TYPES: ListingType[] = ['sale', 'rent', 'lease'];
const VALID_STATUSES: Property['status'][] = ['available', 'under_deal', 'under-offer', 'sold'];
const VALID_PATTA: Property['pattaStatus'][] = ['Patta Ready', 'Applied', 'In Process'];
const VALID_FACING: Property['facing'][] = [
  'North',
  'East',
  'South',
  'West',
  'North-East',
  'North-West',
  'South-East',
  'South-West',
];

export function isUuid(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

export function slugify(input: string): string {
  const base = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base || `property-${Date.now()}`;
}

export function mapDbPropertyToProperty(row: DbPropertyRow, images: DbPropertyImageRow[] = []): Property {
  const sortedImages = [...images].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
  const mappedImages: PropertyImage[] =
    sortedImages.length > 0
      ? sortedImages.map((img) => ({
          id: img.id,
          url: img.image_url,
          caption: img.caption || undefined,
          isCover: Boolean(img.is_cover),
        }))
      : [
          {
            id: `img-fallback-${row.id}`,
            url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop',
            caption: 'Property Photo',
            isCover: true,
          },
        ];

  const priceNum = Number(row.price) || 0;
  const sqFtNum = Number(row.sqft) || 1200;

  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    description: row.description,
    price: priceNum,
    pricePerSqFt: row.price_per_sqft != null ? Number(row.price_per_sqft) : Math.round(priceNum / Math.max(sqFtNum, 1)),
    listingType: VALID_LISTING_TYPES.includes(row.listing_type) ? row.listing_type : 'sale',
    propertyType: VALID_PROPERTY_TYPES.includes(row.property_type) ? row.property_type : 'plot',
    location: {
      area: row.area,
      city: row.city || 'Madurai',
      district: row.district || 'Madurai',
      pincode: row.pincode || '625001',
      landmark: row.landmark || '',
      coordinates: {
        lat: Number(row.lat ?? 9.9252),
        lng: Number(row.lng ?? 78.1198),
      },
    },
    dimensions: {
      sqFt: sqFtNum,
      cents: row.cents != null ? Number(row.cents) : undefined,
      grounds: row.grounds != null ? Number(row.grounds) : undefined,
      lengthFt: row.length_ft != null ? Number(row.length_ft) : undefined,
      widthFt: row.width_ft != null ? Number(row.width_ft) : undefined,
    },
    facing: row.facing && VALID_FACING.includes(row.facing) ? row.facing : 'North',
    roadWidthFt: Number(row.road_width_ft ?? 30),
    approvals: Array.isArray(row.approvals) && row.approvals.length > 0 ? row.approvals : ['Patta Clear'],
    dtcpNumber: row.dtcp_number || undefined,
    reraNumber: row.rera_number || undefined,
    pattaStatus: row.patta_status && VALID_PATTA.includes(row.patta_status) ? row.patta_status : 'Patta Ready',
    images: mappedImages,
    featured: Boolean(row.featured),
    verified: row.verified ?? true,
    status: row.status && VALID_STATUSES.includes(row.status) ? row.status : 'available',
    bedrooms: row.bedrooms ?? undefined,
    bathrooms: row.bathrooms ?? undefined,
    amenities: Array.isArray(row.amenities) ? row.amenities : [],
    nearbyLandmarks: Array.isArray(row.nearby_landmarks) ? row.nearby_landmarks : [],
    agent: {
      ...DEFAULT_AGENT,
      ...(row.agent_info || {}),
    },
    viewsCount: Number(row.views_count ?? 0),
    createdAt: row.created_at ? String(row.created_at).split('T')[0] : new Date().toISOString().split('T')[0],
    postedBy: row.posted_by || 'admin',
  };
}

export interface ValidatedPropertyPayload {
  propertyRow: Record<string, unknown>;
  images: Array<{ image_url: string; caption: string | null; is_cover: boolean; sort_order: number }>;
}

export function validateAndMapPropertyPayload(
  body: Record<string, unknown>,
  ownerId: string,
  isUpdate = false
): { data?: ValidatedPropertyPayload; error?: string } {
  const title = typeof body.title === 'string' ? body.title.trim() : '';
  if (!title || title.length < 3 || title.length > 220) {
    return { error: 'Property title must be between 3 and 220 characters.' };
  }

  const description = typeof body.description === 'string' ? body.description.trim() : '';
  if (!description || description.length < 10) {
    return { error: 'Property description must be at least 10 characters.' };
  }

  const propertyType = body.propertyType as PropertyType;
  if (!VALID_PROPERTY_TYPES.includes(propertyType)) {
    return { error: 'Invalid property type.' };
  }

  const listingType = (body.listingType as ListingType) || 'sale';
  if (!VALID_LISTING_TYPES.includes(listingType)) {
    return { error: 'Invalid listing type.' };
  }

  const price = Number(body.price);
  if (!Number.isFinite(price) || price < 0) {
    return { error: 'Price must be a valid non-negative number.' };
  }

  const dimensions = (body.dimensions || {}) as Record<string, unknown>;
  const sqFt = Number(dimensions.sqFt);
  if (!Number.isFinite(sqFt) || sqFt <= 0) {
    return { error: 'Area in Sq.Ft must be greater than 0.' };
  }

  const location = (body.location || {}) as Record<string, unknown>;
  const area = typeof location.area === 'string' ? location.area.trim() : '';
  if (!area) {
    return { error: 'Property locality/area is required.' };
  }

  const status = (body.status as Property['status']) || 'available';
  if (!VALID_STATUSES.includes(status)) {
    return { error: 'Invalid availability status.' };
  }

  const facing = (body.facing as Property['facing']) || 'North';
  const safeFacing = VALID_FACING.includes(facing) ? facing : 'North';

  const pattaStatus = (body.pattaStatus as Property['pattaStatus']) || 'Patta Ready';
  const safePatta = VALID_PATTA.includes(pattaStatus) ? pattaStatus : 'Patta Ready';

  const rawImages = Array.isArray(body.images) ? body.images : [];
  const normalizedImages = rawImages
    .filter((img): img is Record<string, unknown> => Boolean(img && typeof img === 'object' && typeof (img as Record<string, unknown>).url === 'string'))
    .map((img) => ({
      url: String(img.url).trim(),
      caption: typeof img.caption === 'string' ? img.caption.trim() : null,
      isCover: Boolean(img.isCover),
    }))
    .filter((img) => img.url.length > 0 && (img.url.startsWith('https://') || img.url.startsWith('http://') || img.url.startsWith('/')))
    .slice(0, 12);

  const hasCover = normalizedImages.some((i) => i.isCover);
  const mappedImages = normalizedImages.map((img, idx) => ({
    image_url: img.url,
    caption: img.caption,
    is_cover: hasCover ? img.isCover : idx === 0,
    sort_order: idx,
  }));

  const cents = dimensions.cents != null && Number.isFinite(Number(dimensions.cents)) ? Number(dimensions.cents) : Number((sqFt / 435.6).toFixed(2));
  const pricePerSqFt = Math.round(price / sqFt);

  const coordinates = (location.coordinates || {}) as Record<string, unknown>;
  const approvals = Array.isArray(body.approvals)
    ? body.approvals.filter((a): a is string => typeof a === 'string')
    : ['Patta Clear'];

  const amenities = Array.isArray(body.amenities)
    ? body.amenities.filter((a): a is string => typeof a === 'string')
    : [];

  const nearbyLandmarks = Array.isArray(body.nearbyLandmarks) ? body.nearbyLandmarks : [];
  const agent = body.agent && typeof body.agent === 'object' ? body.agent : DEFAULT_AGENT;

  const propertyRow: Record<string, unknown> = {
    title,
    description,
    listing_type: listingType,
    property_type: propertyType,
    price,
    price_per_sqft: pricePerSqFt,
    sqft: sqFt,
    cents,
    grounds: dimensions.grounds != null && Number.isFinite(Number(dimensions.grounds)) ? Number(dimensions.grounds) : null,
    length_ft: dimensions.lengthFt != null && Number.isFinite(Number(dimensions.lengthFt)) ? Number(dimensions.lengthFt) : null,
    width_ft: dimensions.widthFt != null && Number.isFinite(Number(dimensions.widthFt)) ? Number(dimensions.widthFt) : null,
    facing: safeFacing,
    road_width_ft: Number.isFinite(Number(body.roadWidthFt)) ? Number(body.roadWidthFt) : 30,
    area,
    city: typeof location.city === 'string' && location.city.trim() ? location.city.trim() : 'Madurai',
    district: typeof location.district === 'string' && location.district.trim() ? location.district.trim() : 'Madurai',
    pincode: typeof location.pincode === 'string' && location.pincode.trim() ? location.pincode.trim() : '625001',
    landmark: typeof location.landmark === 'string' ? location.landmark.trim() : '',
    lat: Number.isFinite(Number(coordinates.lat)) ? Number(coordinates.lat) : 9.9252,
    lng: Number.isFinite(Number(coordinates.lng)) ? Number(coordinates.lng) : 78.1198,
    approvals,
    dtcp_number: typeof body.dtcpNumber === 'string' && body.dtcpNumber.trim() ? body.dtcpNumber.trim() : null,
    rera_number: typeof body.reraNumber === 'string' && body.reraNumber.trim() ? body.reraNumber.trim() : null,
    patta_status: safePatta,
    featured: Boolean(body.featured),
    verified: body.verified !== undefined ? Boolean(body.verified) : true,
    status,
    bedrooms: body.bedrooms != null && Number.isFinite(Number(body.bedrooms)) ? Number(body.bedrooms) : 0,
    bathrooms: body.bathrooms != null && Number.isFinite(Number(body.bathrooms)) ? Number(body.bathrooms) : 0,
    amenities,
    nearby_landmarks: nearbyLandmarks,
    agent_info: agent,
    posted_by: 'admin',
    updated_at: new Date().toISOString(),
  };

  if (!isUpdate) {
    const baseSlug = typeof body.slug === 'string' && body.slug.trim() ? slugify(body.slug) : slugify(title);
    propertyRow.slug = `${baseSlug}-${Date.now().toString(36)}`;
    propertyRow.owner_id = ownerId;
    propertyRow.views_count = 0;
  }

  return { data: { propertyRow, images: mappedImages } };
}
