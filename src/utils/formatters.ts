import { Property } from '../types';

export function formatPriceINR(amount: number): string {
  if (amount >= 10000000) {
    const cr = amount / 10000000;
    return `₹${cr % 1 === 0 ? cr.toFixed(0) : cr.toFixed(2)} Cr`;
  } else if (amount >= 100000) {
    const lakhs = amount / 100000;
    return `₹${lakhs % 1 === 0 ? lakhs.toFixed(0) : lakhs.toFixed(2)} Lakhs`;
  } else {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  }
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-IN').format(num);
}

export function calculateEMI(principal: number, annualRatePercent: number, tenureYears: number) {
  const monthlyRate = annualRatePercent / (12 * 100);
  const totalMonths = tenureYears * 12;
  
  if (monthlyRate === 0) {
    return {
      monthlyEMI: Math.round(principal / totalMonths),
      totalInterest: 0,
      totalPayment: principal
    };
  }

  const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / (Math.pow(1 + monthlyRate, totalMonths) - 1);
  const totalPayment = emi * totalMonths;
  const totalInterest = totalPayment - principal;

  return {
    monthlyEMI: Math.round(emi),
    totalInterest: Math.round(totalInterest),
    totalPayment: Math.round(totalPayment)
  };
}

export function generateWhatsAppLink(phone: string, text: string): string {
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  const encodedText = encodeURIComponent(text);
  return `https://wa.me/${cleanPhone.startsWith('91') ? cleanPhone : '91' + cleanPhone}?text=${encodedText}`;
}

export function generatePropertyJsonLd(property: Property) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SingleFamilyResidence',
    name: property.title,
    description: property.description,
    image: property.images.map(img => img.url),
    address: {
      '@type': 'PostalAddress',
      streetAddress: property.location.landmark,
      addressLocality: property.location.area,
      addressRegion: 'Madurai, Tamil Nadu',
      postalCode: property.location.pincode,
      addressCountry: 'IN'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: property.location.coordinates.lat,
      longitude: property.location.coordinates.lng
    },
    offers: {
      '@type': 'Offer',
      price: property.price,
      priceCurrency: 'INR',
      availability: property.status === 'available' ? 'https://schema.org/InStock' : 'https://schema.org/SoldOut',
      seller: {
        '@type': 'RealEstateAgent',
        name: 'Namma Nilam Properties Madurai',
        telephone: '+91 7200129696',
        url: 'https://nammanilam.com'
      }
    },
    floorSize: {
      '@type': 'QuantitativeValue',
      value: property.dimensions.sqFt,
      unitCode: 'FTK'
    }
  };
}

export function generateWebsiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: 'Namma Nilam Properties Madurai',
    url: 'https://nammanilam.com',
    logo: 'https://nammanilam.com/logo.png',
    telephone: '+91 7200129696',
    email: 'info@nammanilam.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Bypass Road, Near Mattuthavani Bus Stand',
      addressLocality: 'Madurai',
      addressRegion: 'Tamil Nadu',
      postalCode: '625007',
      addressCountry: 'IN'
    },
    openingHours: 'Mo,Tu,We,Th,Fr,Sa 09:00-20:00',
    priceRange: '₹10 Lakhs - ₹10 Crores',
    sameAs: [
      'https://www.facebook.com/nammanilammadurai',
      'https://www.instagram.com/nammanilam_madurai',
      'https://www.youtube.com/@nammanilamproperties'
    ]
  };
}
