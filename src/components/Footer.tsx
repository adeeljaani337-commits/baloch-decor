import React from 'react';
import { ActiveTab, CategoryId, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { CATEGORIES } from '../data/categories';
import { getGeneralInquiryWhatsAppUrl, WHATSAPP_NUMBER } from '../utils/whatsapp';
import { MessageCircle, Phone, MapPin, Globe, Sparkles } from 'lucide-react';
import logoImg from '../assets/images/baloch_decor_logo_1785136894676.jpg';

interface FooterProps {
  lang: Language;
  setLang: (lang: Language) => void;
  setActiveTab: (tab: ActiveTab) => void;
  onSelectCategory: (catId: CategoryId) => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  setLang,
  setActiveTab,
  onSelectCategory
}) => {
  const t = TRANSLATIONS[lang];

  return (
    <footer className="bg-black/90 text-white border-t border-white/10 backdrop-blur-md pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 text-left">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div
              onClick={() => setActiveTab('home')}
              className="cursor-pointer inline-flex items-center gap-3.5"
            >
              <div className="w-9 h-9 border-2 border-white flex items-center justify-center rotate-45">
                <span className="-rotate-45 font-black text-lg">B</span>
              </div>
              <span className="text-xl font-bold tracking-tighter text-white uppercase font-sans">
                BALOCH <span className="font-light opacity-70">DECOR</span>
              </span>
            </div>

            <p className="text-xs text-white/50 leading-relaxed max-w-sm">
              {lang === 'ur'
                ? 'بلوچ ڈیکور پاکستان کا بہترین آٹو کسٹمائزیشن سٹوڈیو ہے۔ کار سیٹ کورز، 3D فلور میٹس، ایمبیئنٹ لائٹس، اور ملٹی میڈیا ڈسپلے کے تمام پروڈکٹس۔'
                : 'Pakistan\'s premier automobile decoration brand. Providing custom Napa leather seat covers, 7D floor mats, RGB fiber optic ambient lighting, Android displays, and luxury accessories.'}
            </p>

            <div className="pt-2">
              <a
                href={getGeneralInquiryWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition shadow-lg"
              >
                <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
                <span>WhatsApp: {WHATSAPP_NUMBER}</span>
              </a>
            </div>
          </div>

          {/* Col 2: Category Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-[0.2em] font-mono">
              Top Categories
            </h4>
            <ul className="space-y-2 text-xs text-white/50">
              {CATEGORIES.slice(0, 6).map(cat => (
                <li key={cat.id}>
                  <button
                    onClick={() => onSelectCategory(cat.id)}
                    className="hover:text-white transition"
                  >
                    {lang === 'ur' ? cat.nameUr : cat.nameEn}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: More Categories */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-[0.2em] font-mono">
              Popular Accessories
            </h4>
            <ul className="space-y-2 text-xs text-white/50">
              {CATEGORIES.slice(6, 12).map(cat => (
                <li key={cat.id}>
                  <button
                    onClick={() => onSelectCategory(cat.id)}
                    className="hover:text-white transition"
                  >
                    {lang === 'ur' ? cat.nameUr : cat.nameEn}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Shop Info */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-[0.2em] font-mono">
              Studio Location
            </h4>
            <div className="space-y-2 text-xs text-white/50">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-white shrink-0" />
                <span>Main Auto Plaza Market, Pakistan</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-white shrink-0" />
                <span>{WHATSAPP_NUMBER}</span>
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setLang(lang === 'en' ? 'ur' : 'en')}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-white hover:bg-white/10 transition backdrop-blur-sm"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{lang === 'en' ? 'زبان تبدیل کریں (اردو)' : 'Switch to English'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40 font-mono tracking-wider uppercase">
          <p>© 2026 BALOCH DECOR. All Rights Reserved.</p>
          <p>Designed for Luxury Automobile Customization & Aesthetics</p>
        </div>
      </div>
    </footer>
  );
};
