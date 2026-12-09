import React, { useState, useEffect } from 'react';
import { Property, PropertyFilter } from './types';
import { MOCK_PROPERTIES } from './data/mockProperties';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { WhatsAppFloating } from './components/common/WhatsAppFloating';
import { SeoToolkitModal } from './components/common/SeoToolkitModal';

// Home Page Sections
import { Hero3D } from './components/home/Hero3D';
import { CategoryCards } from './components/home/CategoryCards';
import { FeaturedListings } from './components/home/FeaturedListings';
import { WhyChooseUs } from './components/home/WhyChooseUs';
import { MaduraiMapHotspots } from './components/home/MaduraiMapHotspots';
import { TestimonialsSection } from './components/home/TestimonialsSection';
import { CtaSection } from './components/home/CtaSection';

// Full Views
import { PropertyListingView } from './components/listing/PropertyListingView';
import { PropertyDetailsView } from './components/details/PropertyDetailsView';
import { PostPropertyView } from './components/post/PostPropertyView';
import { AboutUsView } from './components/about/AboutUsView';
import { ContactUsView } from './components/contact/ContactUsView';
import { FavoritesView } from './components/favorites/FavoritesView';
import { BlogView } from './components/blog/BlogView';
import { DashboardView } from './components/dashboard/DashboardView';
import { SuperAdminGateView } from './components/admin/SuperAdminGateView';
import { SuperAdminLoginModal } from './components/admin/SuperAdminLoginModal';
import { 
  getStoredSuperAdminSession, 
  clearSuperAdminSession, 
  SuperAdminSession 
} from './utils/adminAuth';

export default function App() {
  // Super Admin Authentication State
  const [superAdminSession, setSuperAdminSession] = useState<SuperAdminSession | null>(() => getStoredSuperAdminSession());
  const [isAdminLoginModalOpen, setIsAdminLoginModalOpen] = useState(false);

  // Navigation State
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  
  // Properties State (Initialized with Mock Data + LocalStorage support)
  const [properties, setProperties] = useState<Property[]>(() => {
    const saved = localStorage.getItem('nn_properties');
    if (saved) {
      try {
        const parsed: Property[] = JSON.parse(saved);
        // Self-heal stale image URLs (like nn-prop-104 or deprecated unsplash links)
        return parsed.map((prop) => {
          if (prop.id === 'nn-prop-104') {
            const fresh104 = MOCK_PROPERTIES.find((p) => p.id === 'nn-prop-104');
            if (fresh104) {
              return { ...prop, images: fresh104.images };
            }
          }
          if (prop.images && prop.images.some(img => img.url?.includes('1541888946425'))) {
            return {
              ...prop,
              images: prop.images.map(img => 
                img.url?.includes('1541888946425')
                  ? { ...img, url: 'https://images.unsplash.com/photo-1590247813693-5541d1c609fd?q=80&w=1200&auto=format&fit=crop' }
                  : img
              )
            };
          }
          return prop;
        });
      } catch (e) {
        return MOCK_PROPERTIES;
      }
    }
    return MOCK_PROPERTIES;
  });

  // Favorites / Wishlist
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('nn_favorites');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return ['nn-prop-1', 'nn-prop-2'];
      }
    }
    return ['nn-prop-1', 'nn-prop-2'];
  });

  // Initial Filter for Listings
  const [activeFilter, setActiveFilter] = useState<Partial<PropertyFilter>>({});

  // Modals
  const [isSeoOpen, setIsSeoOpen] = useState(false);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('nn_properties', JSON.stringify(properties));
  }, [properties]);

  useEffect(() => {
    localStorage.setItem('nn_favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Wishlist toggle handler
  const handleToggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fId => fId !== id) : [...prev, id]
    );
  };

  const handleClearAllFavorites = () => {
    setFavorites([]);
  };

  // Navigation handler
  const handleNavigate = (tab: string, param?: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (param) {
      setActiveFilter({ area: param });
    }
    setActiveTab(tab);
  };

  // Select Property for Detailed View
  const handleSelectProperty = (property: Property) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSelectedProperty(property);
    setActiveTab('property-details');

    // Increment view count
    setProperties(prev => prev.map(p => p.id === property.id ? { ...p, viewsCount: p.viewsCount + 1 } : p));
  };

  // Handle Search submit from Hero
  const handleHeroSearch = (filters: Partial<PropertyFilter>) => {
    setActiveFilter(filters);
    setActiveTab('listings');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Add new property posted by user
  const handleAddProperty = (newProperty: Property) => {
    setProperties(prev => [newProperty, ...prev]);
  };

  // Delete property from dashboard
  const handleDeleteProperty = (id: string) => {
    setProperties(prev => prev.filter(p => p.id !== id));
  };

  // Update entire property details & photos
  const handleUpdateProperty = (updatedProperty: Property) => {
    setProperties(prev => prev.map(p => p.id === updatedProperty.id ? updatedProperty : p));
    if (selectedProperty && selectedProperty.id === updatedProperty.id) {
      setSelectedProperty(updatedProperty);
    }
  };

  // Update property status
  const handleUpdateStatus = (id: string, status: Property['status']) => {
    setProperties(prev => prev.map(p => p.id === id ? { ...p, status } : p));
  };

  // Super Admin Login & Logout handlers
  const handleAdminLoginSuccess = (session: SuperAdminSession) => {
    setSuperAdminSession(session);
    setIsAdminLoginModalOpen(false);
  };

  const handleAdminLogout = () => {
    clearSuperAdminSession();
    setSuperAdminSession(null);
    if (activeTab === 'dashboard' || activeTab === 'post-property') {
      setActiveTab('home');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-emerald-800 selection:text-amber-300 font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Top Main Navigation Header */}
      <Header
        currentTab={activeTab}
        onNavigate={handleNavigate}
        onOpenSeoModal={() => setIsSeoOpen(true)}
        isSuperAdmin={!!superAdminSession}
        superAdminEmail={superAdminSession?.email}
        onOpenAdminLogin={() => setIsAdminLoginModalOpen(true)}
        onAdminLogout={handleAdminLogout}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* HOME VIEW */}
        {activeTab === 'home' && (
          <div>
            {/* 3D Interactive Hero Banner */}
            <Hero3D
              onSearch={handleHeroSearch}
              onNavigate={handleNavigate}
            />

            {/* Category Cards */}
            <CategoryCards
              onSelectCategory={(cat) => {
                setActiveFilter({ propertyType: cat });
              }}
              onNavigate={handleNavigate}
            />

            {/* Featured Listings */}
            <FeaturedListings
              properties={properties}
              onSelectProperty={handleSelectProperty}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onNavigate={handleNavigate}
            />

            {/* Why Choose Us */}
            <WhyChooseUs />

            {/* Madurai Micro-Market Hotspots */}
            <MaduraiMapHotspots
              onSelectArea={(area) => {
                setActiveFilter({ area: area });
              }}
              onNavigate={handleNavigate}
            />

            {/* Testimonials */}
            <TestimonialsSection />

            {/* CTA Banner */}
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
            similarProperties={properties.filter(p => p.id !== selectedProperty.id && p.location.area === selectedProperty.location.area)}
            onSelectProperty={handleSelectProperty}
          />
        )}

        {/* POST PROPERTY VIEW - GATED BEHIND SUPER ADMIN CONTROL */}
        {activeTab === 'post-property' && (
          superAdminSession ? (
            <PostPropertyView
              onAddProperty={handleAddProperty}
              onNavigate={handleNavigate}
              superAdminEmail={superAdminSession.email}
              onAdminLogout={handleAdminLogout}
            />
          ) : (
            <SuperAdminGateView
              targetTab="post-property"
              onLoginSuccess={handleAdminLoginSuccess}
              onReturnHome={() => setActiveTab('home')}
            />
          )
        )}

        {/* ABOUT US VIEW */}
        {activeTab === 'about' && (
          <AboutUsView />
        )}

        {/* CONTACT US VIEW */}
        {activeTab === 'contact' && (
          <ContactUsView />
        )}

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
        {activeTab === 'blog' && (
          <BlogView />
        )}

        {/* DASHBOARD & EXPORT VIEW - GATED BEHIND SUPER ADMIN CONTROL */}
        {activeTab === 'dashboard' && (
          superAdminSession ? (
            <DashboardView
              properties={properties}
              onDeleteProperty={handleDeleteProperty}
              onUpdateProperty={handleUpdateProperty}
              onUpdateStatus={handleUpdateStatus}
              onNavigate={handleNavigate}
              onSelectProperty={handleSelectProperty}
              superAdminEmail={superAdminSession.email}
              onAdminLogout={handleAdminLogout}
            />
          ) : (
            <SuperAdminGateView
              targetTab="dashboard"
              onLoginSuccess={handleAdminLoginSuccess}
              onReturnHome={() => setActiveTab('home')}
            />
          )
        )}
      </main>

      {/* SEO Optimized Footer */}
      <Footer 
        onNavigate={handleNavigate} 
        onOpenSeoModal={() => setIsSeoOpen(true)}
        isSuperAdmin={!!superAdminSession}
        onOpenAdminLogin={() => setIsAdminLoginModalOpen(true)}
      />

      {/* Floating High-Conversion WhatsApp Widget */}
      <WhatsAppFloating />

      {/* SEO Toolkit & Schema Inspector Modal */}
      <SeoToolkitModal
        isOpen={isSeoOpen}
        onClose={() => setIsSeoOpen(false)}
        properties={properties}
      />

      {/* Super Admin Quick Login Modal */}
      <SuperAdminLoginModal
        isOpen={isAdminLoginModalOpen}
        onClose={() => setIsAdminLoginModalOpen(false)}
        onSuccess={handleAdminLoginSuccess}
        targetFeatureName="Dashboard & Post Property Super Admin Control"
      />

    </div>
  );
}
