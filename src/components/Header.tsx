import React, { useState } from 'react';
import {
  ShoppingBag,
  Search,
  Globe,
  Heart,
  Menu,
  X,
  Lock,
  Sparkles,
  PhoneCall,
  Car
} from 'lucide-react';
import { ActiveTab, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { WHATSAPP_NUMBER } from '../utils/whatsapp';
import logoImg from '../assets/images/baloch_decor_logo_1785136894676.jpg';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  lang: Language;
  setLang: (lang: Language) => void;
  cartCount: number;
  wishlistCount: number;
  openCart: () => void;
  openSearch: () => void;
  openAdminLogin: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  lang,
  setLang,
  cartCount,
  wishlistCount,
  openCart,
  openSearch,
  openAdminLogin
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[lang];

  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'home', label: t.navHome },
    { id: 'products', label: t.navProducts },
    { id: 'categories', label: t.navCategories },
    { id: 'announcements', label: t.navAnnouncements },
    { id: 'about', label: t.navAbout },
    { id: 'contact', label: t.navContact }
  ];

  return (
    <header className="sticky top-0 z-50 bg-black/40 backdrop-blur-md border-b border-white/10 text-white transition-all duration-300">
      {/* Top Announcement Bar */}
      <div className="bg-black/60 border-b border-white/10 text-[11px] py-1.5 px-4 text-center flex items-center justify-between font-mono tracking-wider uppercase text-white/60">
        <div className="hidden sm:flex items-center gap-2">
          <Car className="w-3.5 h-3.5 text-white" />
          <span>{lang === 'ur' ? 'پاکستان کا نمبر 1 ڈیکوریشن برانڈ' : 'Pakistan\'s Premier Custom Automobile Decor Store'}</span>
        </div>
        <div className="mx-auto sm:mx-0 flex items-center gap-3 text-white/90 font-bold">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-white animate-pulse" />
            <span>{t.instantWhatsAppSupportDesc}</span>
          </span>
        </div>
        <div className="hidden md:flex items-center gap-2">
          {/* Secret Hidden Admin Link Access */}
          <button
            onClick={openAdminLogin}
            title="Admin Login"
            className="text-white/40 hover:text-white transition flex items-center gap-1 text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded border border-white/10 bg-white/5 hover:bg-white/10"
          >
            <Lock className="w-2.5 h-2.5" />
            <span>Admin</span>
          </button>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Animated Baloch Decor Logo */}
        <div
          onClick={() => setActiveTab('home')}
          className="cursor-pointer group flex items-center gap-3.5 transition-all duration-300"
        >
          <div className="w-10 h-10 border-2 border-white flex items-center justify-center rotate-45 group-hover:bg-white group-hover:text-black transition-all shadow-[0_0_15px_rgba(255,255,255,0.2)]">
            <span className="-rotate-45 font-black text-xl">B</span>
          </div>

          <div className="flex flex-col">
            <h1 className="text-xl md:text-2xl font-bold tracking-tighter uppercase leading-none">
              BALOCH <span className="font-light opacity-70">DECOR</span>
            </h1>
            <span className="text-[9px] uppercase tracking-[0.25em] text-white/40 font-mono mt-1">
              {lang === 'ur' ? 'آٹو ڈیکوریشن اینڈ کسٹمائزیشن' : 'Automobile Customization'}
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
          {navItems.map(item => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`transition-all duration-200 py-1 ${
                  isActive
                    ? 'text-white border-b-2 border-white font-bold opacity-100'
                    : 'hover:text-white hover:opacity-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Controls (Search, Language, Wishlist, Cart) */}
        <div className="flex items-center gap-3">
          {/* Animated 3D Search Trigger Button */}
          <button
            onClick={openSearch}
            className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-white/30 text-white/80 hover:text-white backdrop-blur-sm transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2"
            title={t.searchPlaceholder}
          >
            <Search className="w-4 h-4 text-white" />
            <span className="hidden md:inline text-[11px] font-mono tracking-wider text-white/60">
              {t.searchButton}
            </span>
          </button>

          {/* Bilingual Language Switcher Pill */}
          <div className="flex bg-white/5 p-1 rounded-full border border-white/10 backdrop-blur-sm">
            <button
              onClick={() => setLang('en')}
              className={`px-3 py-1 text-[10px] rounded-full font-bold transition-all ${
                lang === 'en'
                  ? 'bg-white text-black shadow-md'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang('ur')}
              className={`px-3 py-1 text-[10px] rounded-full font-bold transition-all ${
                lang === 'ur'
                  ? 'bg-white text-black shadow-md'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              اردو
            </button>
          </div>

          {/* Wishlist Counter Button */}
          <button
            onClick={() => setActiveTab('products')}
            className="relative p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-white/30 text-white/80 hover:text-white backdrop-blur-sm transition-all transform hover:scale-105 active:scale-95"
            title={t.wishlist}
          >
            <Heart className={`w-4 h-4 ${wishlistCount > 0 ? 'text-rose-400 fill-rose-400' : ''}`} />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-white text-black text-[9px] font-black flex items-center justify-center border border-black shadow">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Drawer Trigger Button */}
          <button
            onClick={openCart}
            className="relative px-4 py-2.5 rounded-full bg-white text-black font-bold hover:bg-neutral-200 transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.2)] flex items-center gap-2 text-xs uppercase tracking-widest"
            title={t.cartTitle}
          >
            <ShoppingBag className="w-4 h-4 text-black" />
            <span className="hidden sm:inline font-bold">
              {t.navCart}
            </span>
            {cartCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-black text-white text-[9px] font-black flex items-center justify-center ml-0.5">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-full bg-white/5 border border-white/10 text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-neutral-950 border-b border-neutral-800 px-4 pt-2 pb-6 space-y-2 animate-fadeIn">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                activeTab === item.id
                  ? 'bg-white text-black font-bold'
                  : 'text-neutral-300 hover:bg-neutral-900 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}

          {/* Direct WhatsApp Call Mobile Button */}
          <a
            href={`https://wa.me/923007418315`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-md mt-4"
          >
            <PhoneCall className="w-4 h-4" />
            <span>{t.orderOnWhatsApp}: {WHATSAPP_NUMBER}</span>
          </a>

          {/* Admin link for mobile */}
          <div className="pt-2 border-t border-neutral-800 text-center">
            <button
              onClick={() => {
                openAdminLogin();
                setMobileMenuOpen(false);
              }}
              className="text-xs text-neutral-500 hover:text-white uppercase font-mono tracking-widest"
            >
              Secret Admin Login
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
