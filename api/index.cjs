var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// server/vercel-entry.ts
var vercel_entry_exports = {};
__export(vercel_entry_exports, {
  default: () => vercel_entry_default
});
module.exports = __toCommonJS(vercel_entry_exports);
var import_config = require("dotenv/config");

// server/app.ts
var import_express = __toESM(require("express"), 1);
var import_multer = __toESM(require("multer"), 1);

// src/data/mockProperties.ts
var INITIAL_PROPERTIES = [
  {
    id: "nn-prop-101",
    title: "DTCP & RERA Approved Premium Villa Plots in Othakadai",
    slug: "dtcp-approved-villa-plots-othakadai-madurai",
    description: "Exclusive gated community residential plots located just 3 minutes from Madurai High Court Bench and Trichy National Highway. Features 30ft & 40ft blacktop tar roads, underground drainage, 24x7 sweet groundwater, avenue trees, and compound wall. 100% clear title with immediate registration and individual patta.",
    price: 24e5,
    pricePerSqFt: 2e3,
    listingType: "sale",
    propertyType: "plot",
    location: {
      area: "Othakadai",
      city: "Madurai",
      district: "Madurai",
      pincode: "625107",
      landmark: "Near Madurai High Court Bench & Agricultural College",
      coordinates: { lat: 9.9723, lng: 78.1812 }
    },
    dimensions: {
      sqFt: 1200,
      cents: 2.75,
      lengthFt: 40,
      widthFt: 30
    },
    facing: "North-East",
    roadWidthFt: 30,
    approvals: ["DTCP", "RERA", "Patta Clear"],
    dtcpNumber: "DTCP No: 142/2024 (MDU)",
    reraNumber: "TN/19/Layout/0892/2024",
    pattaStatus: "Patta Ready",
    images: [
      {
        id: "img-101-1",
        url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop",
        caption: "Gated Layout with 30ft Blacktop Tar Road & Streetlights",
        isCover: true
      },
      {
        id: "img-101-2",
        url: "https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?q=80&w=1200&auto=format&fit=crop",
        caption: "Clear demarkated corner plots with stone pillars"
      },
      {
        id: "img-101-3",
        url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop",
        caption: "Grand Entrance Arch & Security Cabin"
      }
    ],
    featured: true,
    verified: true,
    status: "available",
    amenities: [
      "30ft Blacktop Tar Road",
      "Sweet Drinking Water Connection",
      "EB Electricity Line Ready",
      "Gated Community & 24/7 Security",
      "Solar Street Lights",
      "Children Play Area Park",
      "100% Vastu Compliant"
    ],
    nearbyLandmarks: [
      { name: "Madurai High Court Bench", distance: "1.8 km", type: "highway" },
      { name: "Mattuthavani Integrated Bus Terminal", distance: "5.2 km", type: "transport" },
      { name: "Velammal Medical College & Hospital", distance: "6.5 km", type: "hospital" },
      { name: "Agricultural College & Research Institute", distance: "1.2 km", type: "school" }
    ],
    agent: {
      name: "M. Senthil Nathan",
      phone: "+91 7200129696",
      whatsapp: "917200129696",
      email: "sales@nammanilam.com",
      badge: "Senior Madurai Land Specialist",
      avatarUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&auto=format&fit=crop"
    },
    viewsCount: 1420,
    createdAt: "2025-01-15",
    postedBy: "admin"
  },
  {
    id: "nn-prop-102",
    title: "Luxury 3 BHK Independent Duplex Villa in Thirunagar",
    slug: "luxury-3bhk-duplex-villa-thirunagar-madurai",
    description: "Architect-designed brand new luxury individual duplex villa with covered car parking, modular kitchen, Italian marble flooring, and private terrace garden. Located in a peaceful elite residential colony in Thirunagar, walkable distance from GST Road.",
    price: 78e5,
    pricePerSqFt: 4333,
    listingType: "sale",
    propertyType: "villa",
    location: {
      area: "Thirunagar",
      city: "Madurai",
      district: "Madurai",
      pincode: "625006",
      landmark: "Near Thirunagar 3rd Stop & SBOA Matric School",
      coordinates: { lat: 9.8789, lng: 78.0754 }
    },
    dimensions: {
      sqFt: 1800,
      cents: 3.5,
      lengthFt: 45,
      widthFt: 35
    },
    facing: "East",
    roadWidthFt: 30,
    approvals: ["DTCP", "Patta Clear"],
    dtcpNumber: "DTCP/BLD/2023/881",
    pattaStatus: "Patta Ready",
    bedrooms: 3,
    bathrooms: 3,
    images: [
      {
        id: "img-102-1",
        url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop",
        caption: "Front elevation with covered portico",
        isCover: true
      },
      {
        id: "img-102-2",
        url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
        caption: "Spacious Living Room with false ceiling & mood lighting"
      },
      {
        id: "img-102-3",
        url: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200&auto=format&fit=crop",
        caption: "Modern Modular Kitchen with granite countertop"
      }
    ],
    featured: true,
    verified: true,
    status: "available",
    amenities: [
      "Covered Car & Bike Parking",
      "Borewell with Submersible Pump",
      "Corporation Drinking Water",
      "Modular Kitchen with Chimney",
      "Solar Water Heater Provision",
      "CCTV Surveillance Wiring",
      "100% Clear Legal Title"
    ],
    nearbyLandmarks: [
      { name: "Thirupparankundram Murugan Temple", distance: "3.0 km", type: "temple" },
      { name: "TVS Matriculation Higher Secondary School", distance: "2.2 km", type: "school" },
      { name: "Madurai Railway Junction", distance: "7.8 km", type: "transport" },
      { name: "Meenakshi Mission Hospital", distance: "9.0 km", type: "hospital" }
    ],
    agent: {
      name: "K. Rajesh Kannan",
      phone: "+91 7200129696",
      whatsapp: "917200129696",
      email: "rajesh@nammanilam.com",
      badge: "Certified Property Consultant",
      avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop"
    },
    viewsCount: 2150,
    createdAt: "2025-01-20",
    postedBy: "agent"
  },
  {
    id: "nn-prop-103",
    title: "Fertile Coconut & Organic Farm Land near Melur Highway",
    slug: "fertile-organic-farmland-melur-highway-madurai",
    description: "Prime 1.5 Acre agricultural & farm plot with 80+ yielding coconut trees, drip irrigation, abundant sweet well water, 5 HP free agricultural EB connection, and fenced perimeter. Ideal for farmhouse, organic farming, or long-term high return land investment.",
    price: 45e5,
    pricePerSqFt: 69,
    listingType: "sale",
    propertyType: "farmland",
    location: {
      area: "Melur Ring Road",
      city: "Madurai",
      district: "Madurai",
      pincode: "625106",
      landmark: "Near Melur Tollgate & 4-Lane Trichy Highway",
      coordinates: { lat: 10.0245, lng: 78.3341 }
    },
    dimensions: {
      sqFt: 65340,
      cents: 150,
      grounds: 27
    },
    facing: "North",
    roadWidthFt: 25,
    approvals: ["Patta Clear"],
    pattaStatus: "Patta Ready",
    images: [
      {
        id: "img-103-1",
        url: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1200&auto=format&fit=crop",
        caption: "Green lush coconut grove with good road frontage",
        isCover: true
      },
      {
        id: "img-103-2",
        url: "https://images.unsplash.com/photo-1595878715977-2e8f8df18ea8?q=80&w=1200&auto=format&fit=crop",
        caption: "Farm land view with rich red soil"
      }
    ],
    featured: true,
    verified: true,
    status: "available",
    amenities: [
      "Free Agricultural 5HP EB Service",
      "Deep Open Well with Sweet Water",
      "Complete Bio-Fencing with Gate",
      "80+ Yielding Coconut Trees",
      "Tractor & Lorry Accessible Road",
      "100% Single Owner Patta"
    ],
    nearbyLandmarks: [
      { name: "Melur Bus Stand", distance: "4.5 km", type: "transport" },
      { name: "Madurai Ring Road Junction", distance: "12.0 km", type: "highway" },
      { name: "Government Arts College Melur", distance: "3.8 km", type: "school" }
    ],
    agent: {
      name: "M. Senthil Nathan",
      phone: "+91 7200129696",
      whatsapp: "917200129696",
      email: "sales@nammanilam.com",
      badge: "Senior Madurai Land Specialist",
      avatarUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&auto=format&fit=crop"
    },
    viewsCount: 1890,
    createdAt: "2025-02-01",
    postedBy: "admin"
  },
  {
    id: "nn-prop-104",
    title: "High ROI Commercial Plots near AIIMS Madurai / Kappalur Corridor",
    slug: "commercial-plots-aiims-kappalur-madurai",
    description: "Strategic commercial & residential plots situated right in the explosive growth corridor of AIIMS Madurai and Kappalur SIDCO Industrial Estate. Fast-appreciating land with 50ft main road frontage. Best suited for hospitals, commercial complexes, warehouse, or rental apartments.",
    price: 36e5,
    pricePerSqFt: 1500,
    listingType: "sale",
    propertyType: "commercial",
    location: {
      area: "Kappalur (AIIMS Corridor)",
      city: "Madurai",
      district: "Madurai",
      pincode: "625008",
      landmark: "Near Madurai AIIMS Campus site & NH-44 Kanyakumari Highway",
      coordinates: { lat: 9.8512, lng: 78.0215 }
    },
    dimensions: {
      sqFt: 2400,
      cents: 5.5,
      lengthFt: 60,
      widthFt: 40
    },
    facing: "East",
    roadWidthFt: 50,
    approvals: ["DTCP", "RERA", "Patta Clear"],
    dtcpNumber: "DTCP No: 78/2024/MDU",
    reraNumber: "TN/19/Layout/1054/2024",
    pattaStatus: "Patta Ready",
    images: [
      {
        id: "img-104-1",
        url: "https://images.unsplash.com/photo-1590247813693-5541d1c609fd?q=80&w=1200&auto=format&fit=crop",
        caption: "Commercial frontage plot on 50ft road",
        isCover: true
      },
      {
        id: "img-104-2",
        url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
        caption: "Booming infrastructure and nearby commercial establishments"
      }
    ],
    featured: true,
    verified: true,
    status: "available",
    amenities: [
      "50ft Commercial Double Road Frontage",
      "High-Tension & Commercial EB Line",
      "Storm Water Drainage System",
      "Bank Loan Approved up to 80%",
      "Prime AIIMS Growth Hub"
    ],
    nearbyLandmarks: [
      { name: "Madurai AIIMS Hospital Site", distance: "2.5 km", type: "hospital" },
      { name: "Kappalur Industrial Estate SIDCO", distance: "1.5 km", type: "highway" },
      { name: "Madurai International Airport", distance: "14.0 km", type: "transport" },
      { name: "KLN College of Engineering", distance: "6.0 km", type: "school" }
    ],
    agent: {
      name: "A. Muthukumar",
      phone: "+91 7200129696",
      whatsapp: "917200129696",
      email: "muthu@nammanilam.com",
      badge: "Commercial Investment Head",
      avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop"
    },
    viewsCount: 3100,
    createdAt: "2025-02-10",
    postedBy: "admin"
  },
  {
    id: "nn-prop-105",
    title: "Ready to Construct DTCP Approved Plots on Alagar Kovil Road",
    slug: "dtcp-plots-alagar-kovil-road-madurai",
    description: "Scenic and serene residential layout on Alagar Kovil Main Road with breathtaking mountain views and pollution-free air. Fully developed with park, children play zone, avenue plantation, and street lighting.",
    price: 18e5,
    pricePerSqFt: 1500,
    listingType: "sale",
    propertyType: "plot",
    location: {
      area: "Alagar Kovil Road",
      city: "Madurai",
      district: "Madurai",
      pincode: "625301",
      landmark: "Near Kadachanendhal & Appar Swamigal Temple",
      coordinates: { lat: 10.0156, lng: 78.1987 }
    },
    dimensions: {
      sqFt: 1200,
      cents: 2.75,
      lengthFt: 40,
      widthFt: 30
    },
    facing: "North",
    roadWidthFt: 30,
    approvals: ["DTCP", "Patta Clear"],
    dtcpNumber: "DTCP No: 211/2023",
    pattaStatus: "Patta Ready",
    images: [
      {
        id: "img-105-1",
        url: "https://images.unsplash.com/photo-1506146332389-18140dc7b2fb?q=80&w=1200&auto=format&fit=crop",
        caption: "Layout with picturesque mountain background",
        isCover: true
      },
      {
        id: "img-105-2",
        url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop",
        caption: "Existing newly built houses in the layout"
      }
    ],
    featured: false,
    verified: true,
    status: "available",
    amenities: [
      "Gated Community with Arch",
      "30ft Paver Block & Tar Roads",
      "Tasty Mountain Spring Water at 60ft",
      "Children Play Area with Landscaping",
      "Immediate Construction Feasible"
    ],
    nearbyLandmarks: [
      { name: "Kallazhagar Temple Alagar Kovil", distance: "5.5 km", type: "temple" },
      { name: "Mattuthavani Central Bus Stand", distance: "7.0 km", type: "transport" },
      { name: "Vikram Hospital & Research Centre", distance: "4.5 km", type: "hospital" }
    ],
    agent: {
      name: "M. Senthil Nathan",
      phone: "+91 7200129696",
      whatsapp: "917200129696",
      email: "sales@nammanilam.com",
      badge: "Senior Madurai Land Specialist",
      avatarUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&auto=format&fit=crop"
    },
    viewsCount: 980,
    createdAt: "2025-02-14",
    postedBy: "owner"
  },
  {
    id: "nn-prop-106",
    title: "Spacious 2 BHK Ground Floor House for Rent in KK Nagar",
    slug: "2bhk-ground-floor-house-rent-kk-nagar-madurai",
    description: "Well-maintained, spacious 2 BHK residential independent ground floor unit in posh KK Nagar locality. 24 hours Kaveri drinking water, covered bike and car parking, 3-phase EB connection, and close proximity to Apollo Hospital and walkable distance to Walker Park.",
    price: 18e3,
    pricePerSqFt: 15,
    listingType: "rent",
    propertyType: "house",
    location: {
      area: "KK Nagar",
      city: "Madurai",
      district: "Madurai",
      pincode: "625020",
      landmark: "Near Walker Park & Apollo Specialty Hospital",
      coordinates: { lat: 9.9324, lng: 78.1489 }
    },
    dimensions: {
      sqFt: 1200,
      cents: 2.75
    },
    facing: "South",
    roadWidthFt: 40,
    approvals: ["Patta Clear"],
    pattaStatus: "Patta Ready",
    bedrooms: 2,
    bathrooms: 2,
    images: [
      {
        id: "img-106-1",
        url: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1200&auto=format&fit=crop",
        caption: "House exterior with gated compound",
        isCover: true
      },
      {
        id: "img-106-2",
        url: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1200&auto=format&fit=crop",
        caption: "Bedroom with built-in teakwood wardrobes"
      }
    ],
    featured: false,
    verified: true,
    status: "available",
    amenities: [
      "Covered Car Parking",
      "24/7 Kaveri & Borewell Water",
      "Separate 3-Phase EB Meter",
      "Geyser & Water Purifier points",
      "Quiet Posh Residential Colony"
    ],
    nearbyLandmarks: [
      { name: "Apollo Specialty Hospital", distance: "0.8 km", type: "hospital" },
      { name: "Madurai District Court", distance: "1.2 km", type: "highway" },
      { name: "Mattuthavani Bus Stand", distance: "2.5 km", type: "transport" }
    ],
    agent: {
      name: "K. Rajesh Kannan",
      phone: "+91 7200129696",
      whatsapp: "917200129696",
      email: "rajesh@nammanilam.com",
      badge: "Certified Property Consultant",
      avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop"
    },
    viewsCount: 1620,
    createdAt: "2025-02-18",
    postedBy: "owner"
  }
];

// server/propertyMapper.ts
var DEFAULT_AGENT = {
  name: "Namma Nilam Properties",
  phone: "+91 7200129696",
  whatsapp: "917200129696",
  email: "contact@nammanilam.com",
  badge: "Verified Property Advisor",
  avatarUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&auto=format&fit=crop"
};
var VALID_PROPERTY_TYPES = ["plot", "villa", "house", "farmland", "commercial", "apartment"];
var VALID_LISTING_TYPES = ["sale", "rent", "lease"];
var VALID_STATUSES = ["available", "under_deal", "under-offer", "sold"];
var VALID_PATTA = ["Patta Ready", "Applied", "In Process"];
var VALID_FACING = [
  "North",
  "East",
  "South",
  "West",
  "North-East",
  "North-West",
  "South-East",
  "South-West"
];
function isUuid(value) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}
function slugify(input) {
  const base = input.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return base || `property-${Date.now()}`;
}
function mapDbPropertyToProperty(row, images = []) {
  const sortedImages = [...images].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
  const mappedImages = sortedImages.length > 0 ? sortedImages.map((img) => ({
    id: img.id,
    url: img.image_url,
    caption: img.caption || void 0,
    isCover: Boolean(img.is_cover)
  })) : [
    {
      id: `img-fallback-${row.id}`,
      url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop",
      caption: "Property Photo",
      isCover: true
    }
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
    listingType: VALID_LISTING_TYPES.includes(row.listing_type) ? row.listing_type : "sale",
    propertyType: VALID_PROPERTY_TYPES.includes(row.property_type) ? row.property_type : "plot",
    location: {
      area: row.area,
      city: row.city || "Madurai",
      district: row.district || "Madurai",
      pincode: row.pincode || "625001",
      landmark: row.landmark || "",
      coordinates: {
        lat: Number(row.lat ?? 9.9252),
        lng: Number(row.lng ?? 78.1198)
      }
    },
    dimensions: {
      sqFt: sqFtNum,
      cents: row.cents != null ? Number(row.cents) : void 0,
      grounds: row.grounds != null ? Number(row.grounds) : void 0,
      lengthFt: row.length_ft != null ? Number(row.length_ft) : void 0,
      widthFt: row.width_ft != null ? Number(row.width_ft) : void 0
    },
    facing: row.facing && VALID_FACING.includes(row.facing) ? row.facing : "North",
    roadWidthFt: Number(row.road_width_ft ?? 30),
    approvals: Array.isArray(row.approvals) && row.approvals.length > 0 ? row.approvals : ["Patta Clear"],
    dtcpNumber: row.dtcp_number || void 0,
    reraNumber: row.rera_number || void 0,
    pattaStatus: row.patta_status && VALID_PATTA.includes(row.patta_status) ? row.patta_status : "Patta Ready",
    images: mappedImages,
    featured: Boolean(row.featured),
    verified: row.verified ?? true,
    status: row.status && VALID_STATUSES.includes(row.status) ? row.status : "available",
    bedrooms: row.bedrooms ?? void 0,
    bathrooms: row.bathrooms ?? void 0,
    amenities: Array.isArray(row.amenities) ? row.amenities : [],
    nearbyLandmarks: Array.isArray(row.nearby_landmarks) ? row.nearby_landmarks : [],
    agent: {
      ...DEFAULT_AGENT,
      ...row.agent_info || {}
    },
    viewsCount: Number(row.views_count ?? 0),
    createdAt: row.created_at ? String(row.created_at).split("T")[0] : (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
    postedBy: row.posted_by || "admin"
  };
}
function validateAndMapPropertyPayload(body, ownerId, isUpdate = false) {
  const title = typeof body.title === "string" ? body.title.trim() : "";
  if (!title || title.length < 3 || title.length > 220) {
    return { error: "Property title must be between 3 and 220 characters." };
  }
  const description = typeof body.description === "string" ? body.description.trim() : "";
  if (!description || description.length < 10) {
    return { error: "Property description must be at least 10 characters." };
  }
  const propertyType = body.propertyType;
  if (!VALID_PROPERTY_TYPES.includes(propertyType)) {
    return { error: "Invalid property type." };
  }
  const listingType = body.listingType || "sale";
  if (!VALID_LISTING_TYPES.includes(listingType)) {
    return { error: "Invalid listing type." };
  }
  const price = Number(body.price);
  if (!Number.isFinite(price) || price < 0) {
    return { error: "Price must be a valid non-negative number." };
  }
  const dimensions = body.dimensions || {};
  const sqFt = Number(dimensions.sqFt);
  if (!Number.isFinite(sqFt) || sqFt <= 0) {
    return { error: "Area in Sq.Ft must be greater than 0." };
  }
  const location = body.location || {};
  const area = typeof location.area === "string" ? location.area.trim() : "";
  if (!area) {
    return { error: "Property locality/area is required." };
  }
  const status = body.status || "available";
  if (!VALID_STATUSES.includes(status)) {
    return { error: "Invalid availability status." };
  }
  const facing = body.facing || "North";
  const safeFacing = VALID_FACING.includes(facing) ? facing : "North";
  const pattaStatus = body.pattaStatus || "Patta Ready";
  const safePatta = VALID_PATTA.includes(pattaStatus) ? pattaStatus : "Patta Ready";
  const rawImages = Array.isArray(body.images) ? body.images : [];
  const normalizedImages = rawImages.filter((img) => Boolean(img && typeof img === "object" && typeof img.url === "string")).map((img) => ({
    url: String(img.url).trim(),
    caption: typeof img.caption === "string" ? img.caption.trim() : null,
    isCover: Boolean(img.isCover)
  })).filter((img) => img.url.length > 0 && (img.url.startsWith("https://") || img.url.startsWith("http://") || img.url.startsWith("/"))).slice(0, 12);
  const hasCover = normalizedImages.some((i) => i.isCover);
  const mappedImages = normalizedImages.map((img, idx) => ({
    image_url: img.url,
    caption: img.caption,
    is_cover: hasCover ? img.isCover : idx === 0,
    sort_order: idx
  }));
  const cents = dimensions.cents != null && Number.isFinite(Number(dimensions.cents)) ? Number(dimensions.cents) : Number((sqFt / 435.6).toFixed(2));
  const pricePerSqFt = Math.round(price / sqFt);
  const coordinates = location.coordinates || {};
  const approvals = Array.isArray(body.approvals) ? body.approvals.filter((a) => typeof a === "string") : ["Patta Clear"];
  const amenities = Array.isArray(body.amenities) ? body.amenities.filter((a) => typeof a === "string") : [];
  const nearbyLandmarks = Array.isArray(body.nearbyLandmarks) ? body.nearbyLandmarks : [];
  const agent = body.agent && typeof body.agent === "object" ? body.agent : DEFAULT_AGENT;
  const propertyRow = {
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
    city: typeof location.city === "string" && location.city.trim() ? location.city.trim() : "Madurai",
    district: typeof location.district === "string" && location.district.trim() ? location.district.trim() : "Madurai",
    pincode: typeof location.pincode === "string" && location.pincode.trim() ? location.pincode.trim() : "625001",
    landmark: typeof location.landmark === "string" ? location.landmark.trim() : "",
    lat: Number.isFinite(Number(coordinates.lat)) ? Number(coordinates.lat) : 9.9252,
    lng: Number.isFinite(Number(coordinates.lng)) ? Number(coordinates.lng) : 78.1198,
    approvals,
    dtcp_number: typeof body.dtcpNumber === "string" && body.dtcpNumber.trim() ? body.dtcpNumber.trim() : null,
    rera_number: typeof body.reraNumber === "string" && body.reraNumber.trim() ? body.reraNumber.trim() : null,
    patta_status: safePatta,
    featured: Boolean(body.featured),
    verified: body.verified !== void 0 ? Boolean(body.verified) : true,
    status,
    bedrooms: body.bedrooms != null && Number.isFinite(Number(body.bedrooms)) ? Number(body.bedrooms) : 0,
    bathrooms: body.bathrooms != null && Number.isFinite(Number(body.bathrooms)) ? Number(body.bathrooms) : 0,
    amenities,
    nearby_landmarks: nearbyLandmarks,
    agent_info: agent,
    posted_by: "admin",
    updated_at: (/* @__PURE__ */ new Date()).toISOString()
  };
  if (!isUpdate) {
    const baseSlug = typeof body.slug === "string" && body.slug.trim() ? slugify(body.slug) : slugify(title);
    propertyRow.slug = `${baseSlug}-${Date.now().toString(36)}`;
    propertyRow.owner_id = ownerId;
    propertyRow.views_count = 0;
  }
  return { data: { propertyRow, images: mappedImages } };
}

// server/supabase.ts
var import_supabase_js = require("@supabase/supabase-js");
function getEnvConfig() {
  const url = (process.env.SUPABASE_URL || "").trim();
  const anonKey = (process.env.SUPABASE_ANON_KEY || "").trim();
  const ownerEmail = (process.env.ADMIN_OWNER_EMAIL || "").trim().toLowerCase();
  return { url, anonKey, ownerEmail };
}
function createAnonClient() {
  const { url, anonKey } = getEnvConfig();
  return (0, import_supabase_js.createClient)(url, anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false
    }
  });
}
function createUserScopedClient(accessToken) {
  const { url, anonKey } = getEnvConfig();
  return (0, import_supabase_js.createClient)(url, anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false
    },
    global: {
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
    }
  });
}
async function checkIsAuthorizedOwner(user, accessToken) {
  if (!user || !user.email) return false;
  const { ownerEmail } = getEnvConfig();
  if (!ownerEmail) return false;
  if (user.email.toLowerCase() !== ownerEmail) {
    return false;
  }
  try {
    const client = createUserScopedClient(accessToken);
    const { data: profile, error } = await client.from("profiles").select("role, is_active").eq("id", user.id).maybeSingle();
    if (!error && profile) {
      if (profile.is_active === false || profile.role !== "admin") {
        return false;
      }
    }
  } catch {
  }
  return true;
}
async function fetchPropertiesWithImages(client) {
  const { data: rows, error } = await client.from("properties").select("*").order("created_at", { ascending: false });
  if (error) {
    throw new Error(`Failed to fetch properties: ${error.message}`);
  }
  const propertyRows = rows || [];
  if (propertyRows.length === 0) {
    return [];
  }
  const ids = propertyRows.map((r) => r.id);
  const { data: images, error: imgError } = await client.from("property_images").select("*").in("property_id", ids).order("sort_order", { ascending: true });
  if (imgError) {
    throw new Error(`Failed to fetch property images: ${imgError.message}`);
  }
  const imagesByProp = /* @__PURE__ */ new Map();
  for (const img of images || []) {
    const list = imagesByProp.get(img.property_id) || [];
    list.push(img);
    imagesByProp.set(img.property_id, list);
  }
  return propertyRows.map((row) => mapDbPropertyToProperty(row, imagesByProp.get(row.id) || []));
}
async function resolvePropertyUuid(client, idOrRef) {
  const column = isUuid(idOrRef) ? "id" : "external_ref";
  const { data, error } = await client.from("properties").select("id").eq(column, idOrRef).maybeSingle();
  if (error || !data) return null;
  return data.id;
}
async function fetchSingleProperty(client, id) {
  const { data: row, error } = await client.from("properties").select("*").eq("id", id).maybeSingle();
  if (error || !row) return null;
  const { data: images } = await client.from("property_images").select("*").eq("property_id", id).order("sort_order", { ascending: true });
  return mapDbPropertyToProperty(row, images || []);
}
var SupabaseGateway = class {
  isConfigured() {
    const { url, anonKey } = getEnvConfig();
    const lowerUrl = url.toLowerCase();
    const lowerKey = anonKey.toLowerCase();
    return Boolean(
      url && anonKey && !lowerUrl.includes("your-project-ref") && !lowerUrl.includes("your_project_ref") && !lowerKey.includes("your-supabase") && !lowerKey.includes("your_supabase")
    );
  }
  isAuthConfigured() {
    const { ownerEmail } = getEnvConfig();
    return this.isConfigured() && Boolean(ownerEmail && !ownerEmail.includes("your-owner-email"));
  }
  async signInWithPassword(email, password) {
    if (!this.isAuthConfigured()) {
      return { error: "Owner authentication is not configured on the server." };
    }
    const { ownerEmail } = getEnvConfig();
    const normalizedEmail = email.trim().toLowerCase();
    const authClient = createAnonClient();
    const { data, error } = await authClient.auth.signInWithPassword({
      email: normalizedEmail,
      password
    });
    if (error || !data.session || !data.user) {
      if (error) {
        console.error("[auth] Supabase signInWithPassword error:", error.message);
        const msg = error.message.toLowerCase();
        if (msg.includes("fetch") || msg.includes("network") || msg.includes("enotfound")) {
          return { error: "Unable to reach Supabase Auth. Verify SUPABASE_URL and SUPABASE_ANON_KEY in .env." };
        }
        if (msg.includes("email not confirmed")) {
          return { error: "Owner email is not confirmed in Supabase Auth. Confirm the user in Supabase Dashboard." };
        }
      }
      return { error: "Invalid credentials." };
    }
    const isOwner = normalizedEmail === ownerEmail && await checkIsAuthorizedOwner(data.user, data.session.access_token);
    if (!isOwner) {
      await authClient.auth.signOut().catch(() => void 0);
      return { error: "Access denied. This portal is restricted to the authorized website owner." };
    }
    return {
      session: {
        accessToken: data.session.access_token,
        refreshToken: data.session.refresh_token,
        expiresIn: data.session.expires_in,
        user: {
          id: data.user.id,
          email: data.user.email || normalizedEmail
        }
      }
    };
  }
  async verifyOwnerFromTokens(accessToken, refreshToken) {
    if (!this.isAuthConfigured()) {
      return { authorized: false, reason: "auth_not_configured" };
    }
    if (!accessToken && !refreshToken) {
      return { authorized: false, reason: "missing_token" };
    }
    const authClient = createAnonClient();
    if (accessToken) {
      const { data, error } = await authClient.auth.getUser(accessToken);
      if (!error && data.user) {
        const ok = await checkIsAuthorizedOwner(data.user, accessToken);
        if (ok) {
          return {
            authorized: true,
            user: { id: data.user.id, email: data.user.email || "" }
          };
        }
        return { authorized: false, reason: "forbidden" };
      }
    }
    if (refreshToken) {
      const { data, error } = await authClient.auth.refreshSession({ refresh_token: refreshToken });
      if (!error && data.session && data.user) {
        const ok = await checkIsAuthorizedOwner(data.user, data.session.access_token);
        if (ok) {
          return {
            authorized: true,
            user: { id: data.user.id, email: data.user.email || "" },
            refreshedSession: {
              accessToken: data.session.access_token,
              refreshToken: data.session.refresh_token,
              expiresIn: data.session.expires_in
            }
          };
        }
        return { authorized: false, reason: "forbidden" };
      }
    }
    return { authorized: false, reason: "invalid_session" };
  }
  async listPublicProperties() {
    if (!this.isConfigured()) {
      return null;
    }
    const client = createAnonClient();
    return fetchPropertiesWithImages(client);
  }
  async incrementPropertyViews(idOrRef) {
    if (!this.isConfigured()) return;
    const client = createAnonClient();
    const uuid = isUuid(idOrRef) ? idOrRef : await resolvePropertyUuid(client, idOrRef);
    if (!uuid) return;
    await client.rpc("increment_property_views", { target_id: uuid });
  }
  async createInquiry(payload) {
    if (!this.isConfigured()) return;
    const client = createAnonClient();
    let propertyUuid = null;
    if (payload.propertyId) {
      propertyUuid = isUuid(payload.propertyId) ? payload.propertyId : await resolvePropertyUuid(client, payload.propertyId);
    }
    const { error } = await client.from("inquiries").insert({
      property_id: propertyUuid,
      property_title: payload.propertyTitle || null,
      name: payload.name.trim(),
      phone: payload.phone.trim(),
      email: payload.email?.trim() || null,
      area: payload.area?.trim() || null,
      budget: payload.budget?.trim() || null,
      message: payload.message.trim(),
      preferred_visit_date: payload.preferredVisitDate || null,
      status: "new"
    });
    if (error) {
      throw new Error(`Failed to submit inquiry: ${error.message}`);
    }
  }
  async listAdminProperties(accessToken) {
    const client = createUserScopedClient(accessToken);
    return fetchPropertiesWithImages(client);
  }
  async createProperty(accessToken, payload) {
    const client = createUserScopedClient(accessToken);
    const { data: inserted, error } = await client.from("properties").insert(payload.propertyRow).select("id").single();
    if (error || !inserted) {
      throw new Error(error?.message || "Failed to create property.");
    }
    const propertyId = inserted.id;
    if (payload.images.length > 0) {
      const imageRows = payload.images.map((img) => ({
        property_id: propertyId,
        ...img
      }));
      const { error: imgError } = await client.from("property_images").insert(imageRows);
      if (imgError) {
        await client.from("properties").delete().eq("id", propertyId);
        throw new Error(`Failed to save property images: ${imgError.message}`);
      }
    }
    const created = await fetchSingleProperty(client, propertyId);
    if (!created) {
      throw new Error("Property created but could not be reloaded.");
    }
    return created;
  }
  async updateProperty(accessToken, idOrRef, payload) {
    const client = createUserScopedClient(accessToken);
    const propertyId = await resolvePropertyUuid(client, idOrRef);
    if (!propertyId) return null;
    const { error } = await client.from("properties").update(payload.propertyRow).eq("id", propertyId);
    if (error) {
      throw new Error(error.message);
    }
    const { error: delImgErr } = await client.from("property_images").delete().eq("property_id", propertyId);
    if (delImgErr) {
      throw new Error(`Failed to update property images: ${delImgErr.message}`);
    }
    if (payload.images.length > 0) {
      const imageRows = payload.images.map((img) => ({
        property_id: propertyId,
        ...img
      }));
      const { error: insImgErr } = await client.from("property_images").insert(imageRows);
      if (insImgErr) {
        throw new Error(`Failed to insert updated property images: ${insImgErr.message}`);
      }
    }
    return fetchSingleProperty(client, propertyId);
  }
  async updatePropertyStatus(accessToken, idOrRef, status) {
    const client = createUserScopedClient(accessToken);
    const propertyId = await resolvePropertyUuid(client, idOrRef);
    if (!propertyId) return null;
    const { error } = await client.from("properties").update({ status, updated_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", propertyId);
    if (error) {
      throw new Error(error.message);
    }
    return fetchSingleProperty(client, propertyId);
  }
  async deleteProperty(accessToken, idOrRef) {
    const client = createUserScopedClient(accessToken);
    const propertyId = await resolvePropertyUuid(client, idOrRef);
    if (!propertyId) return false;
    const { error } = await client.from("properties").delete().eq("id", propertyId);
    if (error) {
      throw new Error(error.message);
    }
    return true;
  }
  async uploadPropertyImage(accessToken, file) {
    const client = createUserScopedClient(accessToken);
    const extMap = {
      "image/jpeg": "jpg",
      "image/jpg": "jpg",
      "image/png": "png",
      "image/webp": "webp",
      "image/gif": "gif"
    };
    const ext = extMap[file.mimetype] || "jpg";
    const safeName = file.originalname.toLowerCase().replace(/\.[^.]+$/, "").replace(/[^a-z0-9-_]+/g, "-").slice(0, 40) || "property-photo";
    const filePath = `listings/${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safeName}.${ext}`;
    const { error } = await client.storage.from("property-images").upload(filePath, file.buffer, {
      contentType: file.mimetype,
      upsert: false
    });
    if (error) {
      throw new Error(`Image upload failed: ${error.message}`);
    }
    const { data: publicUrlData } = client.storage.from("property-images").getPublicUrl(filePath);
    return {
      url: publicUrlData.publicUrl,
      path: filePath
    };
  }
  async listAdminLeads(accessToken) {
    const client = createUserScopedClient(accessToken);
    const { data, error } = await client.from("inquiries").select("*").order("created_at", { ascending: false }).limit(100);
    if (error) {
      throw new Error(`Failed to fetch leads: ${error.message}`);
    }
    return (data || []).map((row) => ({
      id: row.id,
      propertyId: row.property_id || void 0,
      propertyTitle: row.property_title || void 0,
      name: row.name,
      phone: row.phone,
      email: row.email || void 0,
      area: row.area || void 0,
      budget: row.budget || void 0,
      message: row.message || "",
      preferredVisitDate: row.preferred_visit_date || void 0,
      status: row.status || "new",
      createdAt: row.created_at
    }));
  }
};

// server/app.ts
var ACCESS_COOKIE = "nn_owner_access";
var REFRESH_COOKIE = "nn_owner_refresh";
var ALLOWED_IMAGE_MIME = /* @__PURE__ */ new Set(["image/jpeg", "image/jpg", "image/png", "image/webp", "image/gif"]);
var VALID_STATUSES2 = /* @__PURE__ */ new Set(["available", "under_deal", "under-offer", "sold"]);
function parseCookies(cookieHeader) {
  const cookies = {};
  if (!cookieHeader) return cookies;
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (!key) continue;
    try {
      cookies[key] = decodeURIComponent(val);
    } catch {
      cookies[key] = val;
    }
  }
  return cookies;
}
function isSecureRequest(req) {
  return req.secure || req.headers["x-forwarded-proto"] === "https" || process.env.NODE_ENV === "production";
}
function setAuthCookies(req, res, accessToken, refreshToken, expiresInSeconds = 3600) {
  const secure = isSecureRequest(req);
  const common = {
    httpOnly: true,
    sameSite: "lax",
    secure,
    path: "/"
  };
  res.cookie(ACCESS_COOKIE, accessToken, {
    ...common,
    maxAge: Math.max(expiresInSeconds, 300) * 1e3
  });
  res.cookie(REFRESH_COOKIE, refreshToken, {
    ...common,
    maxAge: 7 * 24 * 60 * 60 * 1e3
  });
}
function clearAuthCookies(req, res) {
  const secure = isSecureRequest(req);
  const opts = {
    httpOnly: true,
    sameSite: "lax",
    secure,
    path: "/"
  };
  res.clearCookie(ACCESS_COOKIE, opts);
  res.clearCookie(REFRESH_COOKIE, opts);
}
function extractTokens(req) {
  const cookies = parseCookies(req.headers.cookie);
  const authHeader = req.headers.authorization;
  const bearerToken = authHeader && authHeader.toLowerCase().startsWith("bearer ") ? authHeader.slice(7).trim() : void 0;
  return {
    accessToken: bearerToken || cookies[ACCESS_COOKIE],
    refreshToken: cookies[REFRESH_COOKIE]
  };
}
function createApp(gateway = new SupabaseGateway()) {
  const app2 = (0, import_express.default)();
  app2.disable("x-powered-by");
  app2.set("trust proxy", 1);
  const upload = (0, import_multer.default)({
    storage: import_multer.default.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024, files: 1 },
    fileFilter: (_req, file, cb) => {
      if (ALLOWED_IMAGE_MIME.has(file.mimetype)) {
        cb(null, true);
      } else {
        cb(new Error("Unsupported image format. Please upload JPEG, PNG, WebP, or GIF."));
      }
    }
  });
  const loginAttempts = /* @__PURE__ */ new Map();
  const RATE_WINDOW_MS = 15 * 60 * 1e3;
  const MAX_LOGIN_ATTEMPTS = 10;
  function checkRateLimit(ip) {
    const now = Date.now();
    const record = loginAttempts.get(ip);
    if (!record || record.resetAt <= now) {
      return true;
    }
    return record.count < MAX_LOGIN_ATTEMPTS;
  }
  function recordFailedLogin(ip) {
    const now = Date.now();
    const record = loginAttempts.get(ip);
    if (!record || record.resetAt <= now) {
      loginAttempts.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    } else {
      record.count += 1;
    }
  }
  function clearFailedLogin(ip) {
    loginAttempts.delete(ip);
  }
  app2.use((req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    if (req.path.startsWith("/nn-owner-control")) {
      res.setHeader("X-Robots-Tag", "noindex, nofollow, noarchive");
      res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, private");
    }
    if (req.path.startsWith("/api/auth") || req.path.startsWith("/api/admin")) {
      res.setHeader("Cache-Control", "no-store, private");
    }
    next();
  });
  app2.use(import_express.default.json({ limit: "2mb" }));
  async function authenticateOwner(req, res) {
    const { accessToken, refreshToken } = extractTokens(req);
    const result = await gateway.verifyOwnerFromTokens(accessToken, refreshToken);
    if (result.authorized && result.refreshedSession) {
      setAuthCookies(
        req,
        res,
        result.refreshedSession.accessToken,
        result.refreshedSession.refreshToken,
        result.refreshedSession.expiresIn
      );
      return {
        ...result,
        effectiveAccessToken: result.refreshedSession.accessToken
      };
    }
    return {
      ...result,
      effectiveAccessToken: accessToken
    };
  }
  async function requireOwnerAuth(req, res, next) {
    try {
      const auth = await authenticateOwner(req, res);
      if (!auth.authorized || !auth.user || !auth.effectiveAccessToken) {
        clearAuthCookies(req, res);
        return res.status(401).json({ error: "Authentication required. Owner access only." });
      }
      req.ownerUser = auth.user;
      req.ownerAccessToken = auth.effectiveAccessToken;
      return next();
    } catch {
      clearAuthCookies(req, res);
      return res.status(401).json({ error: "Authentication verification failed." });
    }
  }
  app2.get(/^\/nn-owner-control(?:\/(.*))?$/, async (req, res, next) => {
    const normalizedPath = req.path.replace(/\/+$/, "") || "/nn-owner-control";
    try {
      const auth = await authenticateOwner(req, res);
      if (normalizedPath === "/nn-owner-control/login") {
        if (auth.authorized) {
          return res.redirect(302, "/nn-owner-control");
        }
        return next();
      }
      if (!auth.authorized) {
        clearAuthCookies(req, res);
        return res.redirect(302, "/nn-owner-control/login");
      }
      return next();
    } catch {
      if (normalizedPath === "/nn-owner-control/login") {
        return next();
      }
      clearAuthCookies(req, res);
      return res.redirect(302, "/nn-owner-control/login");
    }
  });
  app2.get("/api/health", (_req, res) => {
    res.json({
      ok: true,
      databaseConfigured: gateway.isConfigured(),
      authConfigured: gateway.isAuthConfigured()
    });
  });
  app2.get("/api/properties", async (_req, res) => {
    try {
      const rows = await gateway.listPublicProperties();
      if (rows === null) {
        res.setHeader("X-Data-Source", "seed-fallback");
        return res.json({ properties: INITIAL_PROPERTIES, source: "fallback" });
      }
      return res.json({ properties: rows, source: "supabase" });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unable to load properties.";
      return res.status(500).json({ error: message });
    }
  });
  app2.post("/api/properties/:id/view", async (req, res) => {
    try {
      await gateway.incrementPropertyViews(req.params.id);
      return res.status(204).end();
    } catch {
      return res.status(204).end();
    }
  });
  app2.post("/api/inquiries", async (req, res) => {
    const body = req.body || {};
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (!name || !phone) {
      return res.status(400).json({ error: "Name and phone number are required." });
    }
    try {
      await gateway.createInquiry({
        propertyId: typeof body.propertyId === "string" ? body.propertyId : void 0,
        propertyTitle: typeof body.propertyTitle === "string" ? body.propertyTitle : void 0,
        name,
        phone,
        email: typeof body.email === "string" ? body.email : void 0,
        area: typeof body.area === "string" ? body.area : void 0,
        budget: typeof body.budget === "string" ? body.budget : void 0,
        message: message || "Site visit / property inquiry",
        preferredVisitDate: typeof body.preferredVisitDate === "string" ? body.preferredVisitDate : void 0
      });
      return res.status(201).json({ ok: true });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to save inquiry.";
      return res.status(500).json({ error: msg });
    }
  });
  app2.post("/api/auth/login", async (req, res) => {
    const ip = req.ip || "unknown";
    if (!checkRateLimit(ip)) {
      return res.status(429).json({
        error: "Too many failed login attempts. Please wait 15 minutes and try again."
      });
    }
    if (!gateway.isAuthConfigured()) {
      return res.status(503).json({
        error: "Server authentication is not configured. Configure SUPABASE_URL, SUPABASE_ANON_KEY, and ADMIN_OWNER_EMAIL."
      });
    }
    const body = req.body || {};
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const password = typeof body.password === "string" ? body.password : "";
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required." });
    }
    const { session, error } = await gateway.signInWithPassword(email, password);
    if (!session) {
      recordFailedLogin(ip);
      clearAuthCookies(req, res);
      return res.status(401).json({ error: error || "Invalid credentials." });
    }
    clearFailedLogin(ip);
    setAuthCookies(req, res, session.accessToken, session.refreshToken, session.expiresIn);
    return res.json({
      authenticated: true,
      user: session.user
    });
  });
  app2.post("/api/auth/logout", (req, res) => {
    clearAuthCookies(req, res);
    return res.json({ ok: true });
  });
  app2.get("/api/auth/session", async (req, res) => {
    try {
      const auth = await authenticateOwner(req, res);
      if (!auth.authorized || !auth.user) {
        clearAuthCookies(req, res);
        return res.status(401).json({ authenticated: false });
      }
      return res.json({
        authenticated: true,
        user: auth.user
      });
    } catch {
      clearAuthCookies(req, res);
      return res.status(401).json({ authenticated: false });
    }
  });
  app2.get("/api/admin/properties", requireOwnerAuth, async (req, res) => {
    try {
      const properties = await gateway.listAdminProperties(req.ownerAccessToken);
      return res.json({ properties });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to fetch admin properties.";
      return res.status(500).json({ error: msg });
    }
  });
  app2.post("/api/admin/properties", requireOwnerAuth, async (req, res) => {
    const validated = validateAndMapPropertyPayload(req.body || {}, req.ownerUser.id, false);
    if (validated.error || !validated.data) {
      return res.status(400).json({ error: validated.error || "Invalid property payload." });
    }
    try {
      const created = await gateway.createProperty(req.ownerAccessToken, validated.data);
      return res.status(201).json({ property: created });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to create property.";
      return res.status(500).json({ error: msg });
    }
  });
  app2.put("/api/admin/properties/:id", requireOwnerAuth, async (req, res) => {
    const validated = validateAndMapPropertyPayload(req.body || {}, req.ownerUser.id, true);
    if (validated.error || !validated.data) {
      return res.status(400).json({ error: validated.error || "Invalid property payload." });
    }
    try {
      const updated = await gateway.updateProperty(req.ownerAccessToken, req.params.id, validated.data);
      if (!updated) {
        return res.status(404).json({ error: "Property not found." });
      }
      return res.json({ property: updated });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to update property.";
      return res.status(500).json({ error: msg });
    }
  });
  app2.patch("/api/admin/properties/:id/status", requireOwnerAuth, async (req, res) => {
    const status = req.body?.status || "";
    if (!VALID_STATUSES2.has(status)) {
      return res.status(400).json({ error: "Invalid status value." });
    }
    try {
      const updated = await gateway.updatePropertyStatus(req.ownerAccessToken, req.params.id, status);
      if (!updated) {
        return res.status(404).json({ error: "Property not found." });
      }
      return res.json({ property: updated });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to update property status.";
      return res.status(500).json({ error: msg });
    }
  });
  app2.delete("/api/admin/properties/:id", requireOwnerAuth, async (req, res) => {
    try {
      const deleted = await gateway.deleteProperty(req.ownerAccessToken, req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Property not found." });
      }
      return res.json({ ok: true });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to delete property.";
      return res.status(500).json({ error: msg });
    }
  });
  app2.post("/api/admin/upload", requireOwnerAuth, (req, res) => {
    upload.single("file")(req, res, async (uploadErr) => {
      if (uploadErr) {
        return res.status(400).json({ error: uploadErr.message || "Invalid image upload." });
      }
      const file = req.file;
      if (!file) {
        return res.status(400).json({ error: "No image file provided." });
      }
      try {
        const result = await gateway.uploadPropertyImage(req.ownerAccessToken, {
          buffer: file.buffer,
          originalname: file.originalname,
          mimetype: file.mimetype
        });
        return res.status(201).json(result);
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Failed to upload image.";
        return res.status(500).json({ error: msg });
      }
    });
  });
  app2.get("/api/admin/leads", requireOwnerAuth, async (req, res) => {
    try {
      const leads = await gateway.listAdminLeads(req.ownerAccessToken);
      return res.json({ leads });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to fetch inquiries.";
      return res.status(500).json({ error: msg });
    }
  });
  app2.all("/api/*", (_req, res) => {
    res.status(404).json({ error: "API route not found." });
  });
  return app2;
}

// server/vercel-entry.ts
var app = createApp();
var vercel_entry_default = app;
