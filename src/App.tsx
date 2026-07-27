import React, { useState, useEffect, useMemo } from 'react';
import {
  ActiveTab,
  CartItem,
  CategoryId,
  Language,
  Product,
  Announcement,
  OrderInquiry,
  ShopSettings
} from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SearchBar, NoProductsFound } from './components/SearchBar';
import { CartDrawer } from './components/CartDrawer';
import { CategoryGrid } from './components/CategoryGrid';
import { AnnouncementsSection } from './components/AnnouncementsSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Testimonials } from './components/Testimonials';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { AdminLoginModal } from './components/AdminLoginModal';
import { AdminDashboard } from './components/AdminDashboard';
import { Footer } from './components/Footer';
import { updateSEO } from './utils/seo';
import { INITIAL_PRODUCTS, INITIAL_ANNOUNCEMENTS } from './data/initialProducts';
import { WHATSAPP_NUMBER } from './utils/whatsapp';

export default function App() {
  // --- Persistent State ---
  const [lang, setLang] = useState<Language>(() => {
    return (localStorage.getItem('baloch_lang') as Language) || 'en';
  });

  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [announcements, setAnnouncements] = useState<Announcement[]>(INITIAL_ANNOUNCEMENTS);
  const [inquiries, setInquiries] = useState<OrderInquiry[]>([]);
  const [settings, setSettings] = useState<ShopSettings>({
    whatsappNumber: '03007418315',
    phoneNumber: '03007418315',
    shopAddress: 'Baloch Decor Auto Plaza, Main Auto Custom Market, Pakistan',
    email: 'info@balochdecor.com',
    businessHours: 'Monday - Saturday: 10:00 AM - 10:00 PM'
  });

  // Cart & Wishlist
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('baloch_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('baloch_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Modals & Drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => {
    return Boolean(localStorage.getItem('baloch_admin_token'));
  });

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [sortBy, setSortBy] = useState<'default' | 'price-low' | 'price-high' | 'featured'>('default');

  // --- Effects ---
  useEffect(() => {
    localStorage.setItem('baloch_lang', lang);
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('baloch_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('baloch_wishlist', JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  // Initial Data Fetching from API (with fallback to local seed data)
  useEffect(() => {
    fetch('/api/products')
      .then(r => r.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) setProducts(data);
      })
      .catch(() => {});

    fetch('/api/announcements')
      .then(r => r.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) setAnnouncements(data);
      })
      .catch(() => {});

    fetch('/api/settings')
      .then(r => r.json())
      .then(data => {
        if (data && data.whatsappNumber) setSettings(data);
      })
      .catch(() => {});
  }, []);

  // Sync route / path for secret admin access
  useEffect(() => {
    const handleUrlCheck = () => {
      const path = window.location.pathname;
      if (path === '/admin' || path.includes('admin')) {
        if (!isAdminLoggedIn) {
          setIsAdminLoginOpen(true);
        } else {
          setActiveTab('admin');
        }
      }
    };
    handleUrlCheck();
  }, [isAdminLoggedIn]);

  // SEO Update
  useEffect(() => {
    updateSEO({
      product: selectedProduct || undefined
    });
  }, [selectedProduct, activeTab]);

  // --- Cart Handlers ---
  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems(prev =>
      prev
        .map(item => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // --- Wishlist Handler ---
  const handleToggleWishlist = (product: Product) => {
    setWishlistIds(prev =>
      prev.includes(product.id)
        ? prev.filter(id => id !== product.id)
        : [...prev, product.id]
    );
  };

  // --- Category Selection Handler ---
  const handleCategorySelect = (catId: CategoryId) => {
    setSelectedCategory(catId);
    setActiveTab('products');
    window.scrollTo({ top: 400, behavior: 'smooth' });
  };

  // --- Admin Handlers ---
  const handleSaveProduct = async (prodData: Partial<Product>) => {
    try {
      const isEdit = Boolean(prodData.id);
      const url = isEdit ? `/api/products/${prodData.id}` : '/api/products';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(prodData)
      });

      if (res.ok) {
        const saved = await res.json();
        setProducts(prev => {
          if (isEdit) {
            return prev.map(p => (p.id === saved.id ? saved : p));
          }
          return [saved, ...prev];
        });
      }
    } catch {
      // Local fallback
      const mockProduct: Product = {
        id: prodData.id || `prod-${Date.now()}`,
        name: prodData.name || 'New Product',
        shortDescription: prodData.shortDescription || '',
        fullDetails: prodData.fullDetails || '',
        price: prodData.price || 5000,
        category: prodData.category || 'seat-covers',
        images: prodData.images || ['https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800'],
        stockStatus: prodData.stockStatus || 'In Stock',
        isFeatured: Boolean(prodData.isFeatured),
        discountPercent: prodData.discountPercent || 0,
        specifications: prodData.specifications || {},
        createdAt: new Date().toISOString()
      };

      setProducts(prev => {
        const idx = prev.findIndex(p => p.id === mockProduct.id);
        if (idx !== -1) {
          const copy = [...prev];
          copy[idx] = mockProduct;
          return copy;
        }
        return [mockProduct, ...prev];
      });
    }
  };

  const handleDeleteProduct = async (id: string) => {
    try {
      await fetch(`/api/products/${id}`, { method: 'DELETE' });
    } catch {}
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const handleSaveAnnouncement = async (annData: Partial<Announcement>) => {
    try {
      const res = await fetch('/api/announcements', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(annData)
      });
      if (res.ok) {
        const saved = await res.json();
        setAnnouncements(prev => [saved, ...prev]);
      }
    } catch {
      const mockAnn: Announcement = {
        id: `ann-${Date.now()}`,
        title: annData.title || 'Announcement',
        description: annData.description || '',
        image: annData.image || '',
        date: new Date().toISOString().split('T')[0],
        ctaText: annData.ctaText || '',
        active: true
      };
      setAnnouncements(prev => [mockAnn, ...prev]);
    }
  };

  const handleDeleteAnnouncement = async (id: string) => {
    try {
      await fetch(`/api/announcements/${id}`, { method: 'DELETE' });
    } catch {}
    setAnnouncements(prev => prev.filter(a => a.id !== id));
  };

  const handleSaveSettings = async (newSetts: ShopSettings) => {
    setSettings(newSetts);
    try {
      await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSetts)
      });
    } catch {}
  };

  const handleLogout = () => {
    localStorage.removeItem('baloch_admin_token');
    setIsAdminLoggedIn(false);
    setActiveTab('home');
  };

  // --- Filtered Products Logic ---
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Keyword Search
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase().trim();
      result = result.filter(
        p =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.fullDetails.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          Object.values(p.specifications || {}).some(val => String(val).toLowerCase().includes(q))
      );
    }

    // Sort
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'featured') {
      result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }

    return result;
  }, [products, selectedCategory, searchTerm, sortBy]);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-black text-white font-sans antialiased selection:bg-white selection:text-black">
      {/* Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        lang={lang}
        setLang={setLang}
        cartCount={totalCartCount}
        wishlistCount={wishlistIds.length}
        openCart={() => setIsCartOpen(true)}
        openSearch={() => {
          setActiveTab('products');
          window.scrollTo({ top: 300, behavior: 'smooth' });
        }}
        openAdminLogin={() => {
          if (isAdminLoggedIn) setActiveTab('admin');
          else setIsAdminLoginOpen(true);
        }}
      />

      {/* Main Tab Content Display */}
      <main>
        {/* --- ADMIN VIEW --- */}
        {activeTab === 'admin' && isAdminLoggedIn ? (
          <AdminDashboard
            products={products}
            onSaveProduct={handleSaveProduct}
            onDeleteProduct={handleDeleteProduct}
            announcements={announcements}
            onSaveAnnouncement={handleSaveAnnouncement}
            onDeleteAnnouncement={handleDeleteAnnouncement}
            inquiries={inquiries}
            settings={settings}
            onSaveSettings={handleSaveSettings}
            onLogout={handleLogout}
            lang={lang}
          />
        ) : (
          <>
            {/* --- HOME TAB --- */}
            {activeTab === 'home' && (
              <>
                <Hero
                  lang={lang}
                  setActiveTab={setActiveTab}
                  openSearch={() => {
                    setActiveTab('products');
                    window.scrollTo({ top: 300, behavior: 'smooth' });
                  }}
                />

                <AnnouncementsSection
                  announcements={announcements}
                  lang={lang}
                  onNavigate={link => {
                    if (link === 'products') setActiveTab('products');
                  }}
                />

                {/* Featured Products Collection */}
                <section className="py-16 bg-neutral-950 text-white border-b border-neutral-800">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 text-left">
                      <div>
                        <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 bg-neutral-900 px-3 py-1 rounded-full border border-neutral-800">
                          HANDPICKED SELECTION
                        </span>
                        <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tight text-white mt-1">
                          Featured Products
                        </h2>
                      </div>
                      <button
                        onClick={() => setActiveTab('products')}
                        className="text-xs font-extrabold uppercase tracking-wider text-white hover:underline self-start md:self-auto"
                      >
                        View Full Catalog ({products.length}) →
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                      {products
                        .filter(p => p.isFeatured)
                        .slice(0, 8)
                        .map(product => (
                          <ProductCard
                            key={product.id}
                            product={product}
                            lang={lang}
                            onAddToCart={p => handleAddToCart(p, 1)}
                            onOpenDetail={p => setSelectedProduct(p)}
                            isWishlisted={wishlistIds.includes(product.id)}
                            onToggleWishlist={handleToggleWishlist}
                          />
                        ))}
                    </div>
                  </div>
                </section>

                <CategoryGrid
                  lang={lang}
                  onSelectCategory={handleCategorySelect}
                />

                <WhyChooseUs lang={lang} />

                <Testimonials lang={lang} />
              </>
            )}

            {/* --- PRODUCTS & SEARCH TAB --- */}
            {activeTab === 'products' && (
              <section className="py-12 bg-black text-white min-h-[80vh]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                  <div className="text-left space-y-2">
                    <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 bg-neutral-900 px-3 py-1 rounded-full border border-neutral-800">
                      COMPLETE CATALOGUE
                    </span>
                    <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white">
                      Automobile Customization & Accessories
                    </h1>
                  </div>

                  {/* Search Bar Component */}
                  <SearchBar
                    searchTerm={searchTerm}
                    setSearchTerm={setSearchTerm}
                    selectedCategory={selectedCategory}
                    setSelectedCategory={setSelectedCategory}
                    sortBy={sortBy}
                    setSortBy={setSortBy}
                    lang={lang}
                    onClear={() => {
                      setSearchTerm('');
                      setSelectedCategory('all');
                      setSortBy('default');
                    }}
                    resultsCount={filteredProducts.length}
                  />

                  {/* Products Grid */}
                  {filteredProducts.length === 0 ? (
                    <NoProductsFound
                      lang={lang}
                      onReset={() => {
                        setSearchTerm('');
                        setSelectedCategory('all');
                        setSortBy('default');
                      }}
                    />
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                      {filteredProducts.map(product => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          lang={lang}
                          onAddToCart={p => handleAddToCart(p, 1)}
                          onOpenDetail={p => setSelectedProduct(p)}
                          isWishlisted={wishlistIds.includes(product.id)}
                          onToggleWishlist={handleToggleWishlist}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* --- CATEGORIES TAB --- */}
            {activeTab === 'categories' && (
              <CategoryGrid
                lang={lang}
                onSelectCategory={handleCategorySelect}
              />
            )}

            {/* --- ANNOUNCEMENTS TAB --- */}
            {activeTab === 'announcements' && (
              <AnnouncementsSection
                announcements={announcements}
                lang={lang}
                onNavigate={link => {
                  if (link === 'products') setActiveTab('products');
                }}
              />
            )}

            {/* --- ABOUT TAB --- */}
            {activeTab === 'about' && <AboutSection lang={lang} />}

            {/* --- CONTACT TAB --- */}
            {activeTab === 'contact' && <ContactSection lang={lang} />}
          </>
        )}
      </main>

      {/* Product Details Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        lang={lang}
        onAddToCart={handleAddToCart}
        isWishlisted={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
        allProducts={products}
        onOpenProduct={p => setSelectedProduct(p)}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        lang={lang}
      />

      {/* Hidden Admin Login Modal */}
      <AdminLoginModal
        isOpen={isAdminLoginOpen}
        onClose={() => setIsAdminLoginOpen(false)}
        onSuccess={() => {
          setIsAdminLoggedIn(true);
          setActiveTab('admin');
        }}
        lang={lang}
      />

      {/* Footer */}
      <Footer
        lang={lang}
        setLang={setLang}
        setActiveTab={setActiveTab}
        onSelectCategory={handleCategorySelect}
      />
    </div>
  );
}
