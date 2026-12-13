import React, { useState, useEffect, useCallback, Suspense } from 'react';
import { Property, PropertyFilter } from './types';
import { MOCK_PROPERTIES } from './data/mockProperties';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { WhatsAppFloating } from './components/common/WhatsAppFloating';
import { fetchPublicProperties, trackPropertyView } from './utils/api';

// Home Page Sections
import { Hero3D } from './components/home/Hero3D';
import { CategoryCards } from './components/home/CategoryCards';
import { FeaturedListings } from './components/home/FeaturedListings';
import { WhyChooseUs } from './components/home/WhyChooseUs';
import { MaduraiMapHotspots } from './components/home/MaduraiMapHotspots';
import { TestimonialsSection } from './components/home/TestimonialsSection';
import { CtaSection } from './components/home/CtaSection';

// Public Views
import { PropertyListingView } from './components/listing/PropertyListingView';
import { PropertyDetailsView } from './components/details/PropertyDetailsView';
import { AboutUsView } from './components/about/AboutUsView';
import { ContactUsView } from './components/contact/ContactUsView';
import { FavoritesView } from './components/favorites/FavoritesView';
import { BlogView } from './components/blog/BlogView';

// Lazy-loaded Private Owner Portal (never mounted on public pages)
const OwnerLoginView = React.lazy(() =>
  import('./components/admin/OwnerLoginView').then((m) => ({ default: m.OwnerLoginView }))
);
const OwnerControlPortal = React.lazy(() =>
  import('./components/admin/OwnerControlPortal').then((m) => ({ default: m.OwnerControlPortal }))
);

function normalizePathname(rawPath: string): string {
  const cleaned = rawPath.replace(/\/+$/, '');
  return cleaned || '/';
}

export default function App() {
  const [routePath, setRoutePath] = useState<string>(() => normalizePathname(window.location.pathname));

  // Public Navigation State
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  // Properties State (initialized with existing listings, synced with backend API)
  const [properties, setProperties] = useState<Property[]>(MOCK_PROPERTIES);

  // Favorites / Wishlist
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('nn_favorites');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return ['nn-prop-101', 'nn-prop-102'];
      }
    }
    return ['nn-prop-101', 'nn-prop-102'];
  });

  // Initial Filter for Listings
  const [activeFilter, setActiveFilter] = useState<Partial<PropertyFilter>>({});

  const refreshPublicProperties = useCallback(async () => {
    try {
      const { properties: liveProperties } = await fetchPublicProperties();
      if (Array.isArray(liveProperties)) {
        setProperties(liveProperties);
      }
    } catch {
      // Preserve current listings if API is temporarily unreachable
    }
  }, []);

  useEffect(() => {
    void refreshPublicProperties();
  }, [refreshPublicProperties]);

  useEffect(() => {
    const handlePopState = () => {
      setRoutePath(normalizePathname(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    localStorage.setItem('nn_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const navigatePath = useCallback((targetPath: string, replace = false) => {
    const normalized = normalizePathname(targetPath);
    if (replace) {
      window.history.replaceState({}, '', normalized);
    } else {
      window.history.pushState({}, '', normalized);
    }
    setRoutePath(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Wishlist toggle handler
  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((fId) => fId !== id) : [...prev, id]));
  };

  const handleClearAllFavorites = () => {
    setFavorites([]);
  };

  // Public Navigation handler
  const handleNavigate = (tab: string, param?: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (param) {
      setActiveFilter({ area: param });
    }
    if (routePath !== '/') {
      window.history.pushState({}, '', '/');
      setRoutePath('/');
    }
    setActiveTab(tab);
  };

  // Select Property for Detailed View
  const handleSelectProperty = (property: Property) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSelectedProperty(property);
    if (routePath !== '/') {
      window.history.pushState({}, '', '/');
      setRoutePath('/');
    }
    setActiveTab('property-details');

    setProperties((prev) =>
      prev.map((p) => (p.id === property.id ? { ...p, viewsCount: (p.viewsCount || 0) + 1 } : p))
    );
    void trackPropertyView(property.id);
  };

  // Handle Search submit from Hero
  const handleHeroSearch = (filters: Partial<PropertyFilter>) => {
    setActiveFilter(filters);
    setActiveTab('listings');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Private Owner Login Route (/nn-owner-control/login)
  if (routePath === '/nn-owner-control/login') {
    return (
      <Suspense fallback={<div className="min-h-screen bg-slate-50" />}>
        <OwnerLoginView
          onLoginSuccess={() => {
            navigatePath('/nn-owner-control', true);
          }}
          onReturnHome={() => {
            setActiveTab('home');
            navigatePath('/');
          }}
        />
      </Suspense>
    );
  }

  // Private Owner Control Dashboard Route (/nn-owner-control)
  if (routePath === '/nn-owner-control' || routePath.startsWith('/nn-owner-control/')) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-slate-50" />}>
        <OwnerControlPortal
          onRequireLogin={() => navigatePath('/nn-owner-control/login', true)}
          onReturnHome={() => {
            void refreshPublicProperties();
            setActiveTab('home');
            navigatePath('/');
          }}
          onPropertiesChanged={() => {
            void refreshPublicProperties();
          }}
          onSelectPublicProperty={handleSelectProperty}
        />
      </Suspense>
    );
  }

  // Public Website
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-emerald-800 selection:text-amber-300 font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Top Main Navigation Header */}
      <Header
        currentTab={activeTab}
        onNavigate={handleNavigate}
        favoritesCount={favorites.length}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* HOME VIEW */}
        {activeTab === 'home' && (
          <div>
            <Hero3D onSearch={handleHeroSearch} onNavigate={handleNavigate} />

            <CategoryCards
              onSelectCategory={(cat) => {
                setActiveFilter({ propertyType: cat });
              }}
              onNavigate={handleNavigate}
            />

            <FeaturedListings
              properties={properties}
              onSelectProperty={handleSelectProperty}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onNavigate={handleNavigate}
            />

            <WhyChooseUs />

            <MaduraiMapHotspots
              onSelectArea={(area) => {
                setActiveFilter({ area: area });
              }}
              onNavigate={handleNavigate}
            />

            <TestimonialsSection />

            <CtaSection onNavigate={handleNavigate} />
          </div>
        )}

        {/* LISTINGS VIEW */}
        {activeTab === 'listings' && (
          <PropertyListingView
            properties={properties}
            onSelectProperty={handleSelectProperty}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            initialFilter={activeFilter}
          />
        )}

        {/* PROPERTY DETAILS VIEW */}
        {activeTab === 'property-details' && selectedProperty && (
          <PropertyDetailsView
            property={selectedProperty}
            onBack={() => setActiveTab('listings')}
            isFavorite={favorites.includes(selectedProperty.id)}
            onToggleFavorite={handleToggleFavorite}
            similarProperties={properties.filter(
              (p) => p.id !== selectedProperty.id && p.location.area === selectedProperty.location.area
            )}
            onSelectProperty={handleSelectProperty}
          />
        )}

        {/* ABOUT US VIEW */}
        {activeTab === 'about' && <AboutUsView />}

        {/* CONTACT US VIEW */}
        {activeTab === 'contact' && <ContactUsView />}

        {/* FAVORITES VIEW */}
        {activeTab === 'favorites' && (
          <FavoritesView
            properties={properties}
            favoriteIds={favorites}
            onToggleFavorite={handleToggleFavorite}
            onSelectProperty={handleSelectProperty}
            onNavigate={handleNavigate}
            onClearAllFavorites={handleClearAllFavorites}
          />
        )}

        {/* BLOG & GUIDES VIEW */}
        {activeTab === 'blog' && <BlogView />}
      </main>

      {/* SEO Optimized Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Floating High-Conversion WhatsApp Widget */}
      <WhatsAppFloating />
    </div>
  );
}
