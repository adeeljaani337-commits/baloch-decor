import React from 'react';
import { ArrowRight, MessageCircle, ShieldCheck, Truck, Star, Award, Sparkles } from 'lucide-react';
import { ActiveTab, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { getGeneralInquiryWhatsAppUrl, WHATSAPP_NUMBER } from '../utils/whatsapp';
import { ThreeCarShowcase } from './ThreeCarShowcase';
import heroBgImg from '../assets/images/hero_car_interior_1785136905808.jpg';

interface HeroProps {
  lang: Language;
  setActiveTab: (tab: ActiveTab) => void;
  openSearch: () => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, setActiveTab, openSearch }) => {
  const t = TRANSLATIONS[lang];

  return (
    <section className="relative overflow-hidden bg-black text-white pt-10 pb-20 border-b border-white/10 min-h-[85vh] flex items-center">
      {/* Background Radial Blur Ambient Glows */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-white opacity-[0.03] rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-white opacity-[0.02] rounded-full blur-[80px] pointer-events-none" />
      
      {/* Subtle Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Copy */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono tracking-widest uppercase text-white/70 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-white animate-spin" />
              <span>BALOCH DECOR AUTOMOBILE STUDIO</span>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black leading-[0.88] tracking-tighter italic uppercase text-white">
              {t.heroTitle.includes(' ') ? (
                <>
                  {t.heroTitle.split(' ').slice(0, -1).join(' ')} <br/>
                  <span className="text-transparent stroke-white" style={{ WebkitTextStroke: '1px white' }}>
                    {t.heroTitle.split(' ').slice(-1)[0]}
                  </span>
                </>
              ) : (
                t.heroTitle
              )}
            </h1>

            <p className="text-white/60 text-base sm:text-lg font-light leading-relaxed max-w-xl">
              {t.heroSubtitle}
            </p>

            {/* Call to Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {/* Explore Products Button */}
              <button
                onClick={() => setActiveTab('products')}
                className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-none bg-white text-black font-bold text-xs uppercase tracking-widest shadow-[0_0_25px_rgba(255,255,255,0.25)] hover:scale-105 transition-all duration-300 active:scale-95 cursor-pointer"
              >
                <span>{t.exploreProducts}</span>
                <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Order on WhatsApp Direct Button */}
              <a
                href={getGeneralInquiryWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-none border border-white/20 hover:border-white/50 text-white font-bold text-xs uppercase tracking-widest transition-all duration-300 bg-white/5 backdrop-blur-sm hover:bg-white/10 active:scale-95"
              >
                <MessageCircle className="w-4 h-4 fill-white text-black" />
                <span>{t.orderOnWhatsApp}</span>
              </a>
            </div>

            {/* Quick Trust Badges in Frosted Glass Cards */}
            <div className="pt-8 border-t border-white/10 grid grid-cols-3 gap-3">
              <div className="bg-white/5 border border-white/10 backdrop-blur-md p-3.5 rounded-xl">
                <ShieldCheck className="w-5 h-5 text-white mb-2" />
                <p className="text-xs font-bold text-white uppercase tracking-wider">100% Fitment</p>
                <p className="text-[10px] text-white/50 mt-0.5">Custom Model Precision</p>
              </div>

              <div className="bg-white/5 border border-white/10 backdrop-blur-md p-3.5 rounded-xl">
                <Truck className="w-5 h-5 text-white mb-2" />
                <p className="text-xs font-bold text-white uppercase tracking-wider">Fast Shipping</p>
                <p className="text-[10px] text-white/50 mt-0.5">All Pakistan Delivery</p>
              </div>

              <div className="bg-white/5 border border-white/10 backdrop-blur-md p-3.5 rounded-xl">
                <Star className="w-5 h-5 text-white mb-2" />
                <p className="text-xs font-bold text-white uppercase tracking-wider">5.0 Rating</p>
                <p className="text-[10px] text-white/50 mt-0.5">5,000+ Happy Owners</p>
              </div>
            </div>
          </div>

          {/* Right 3D & Image Visual Showcase */}
          <div className="lg:col-span-6 space-y-6">
            {/* 3D Three.js Interactive Canvas */}
            <ThreeCarShowcase lang={lang} />

            {/* Hero Banner Showcase Card in Frosted Glass Frame */}
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-md p-2 shadow-2xl group">
              <div className="relative rounded-xl overflow-hidden aspect-[16/9]">
                <img
                  src={heroBgImg}
                  alt="Baloch Decor Vehicle Interior Customization"
                  className="w-full h-full object-cover filter brightness-90 group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent flex flex-col justify-end p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.25em] text-white/60 font-mono">
                        Bespoke Craftsmanship
                      </span>
                      <h4 className="text-sm font-bold text-white uppercase tracking-wider mt-0.5">
                        {lang === 'ur' ? 'کسٹم سیٹ کورز اور لائٹنگ انسٹالیشن' : 'Custom Leather seats & RGB Illumination'}
                      </h4>
                    </div>
                    <button
                      onClick={openSearch}
                      className="px-4 py-2 rounded-full bg-white text-black text-xs font-bold border border-white hover:bg-neutral-200 transition tracking-wider uppercase"
                    >
                      {t.searchButton}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
