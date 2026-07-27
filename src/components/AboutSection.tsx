import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { ShieldCheck, Award, Wrench, Car, PhoneCall, Sparkles } from 'lucide-react';
import { getGeneralInquiryWhatsAppUrl, WHATSAPP_NUMBER } from '../utils/whatsapp';
import heroBgImg from '../assets/images/hero_car_interior_1785136905808.jpg';

export const AboutSection: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  return (
    <section className="py-16 bg-black text-white space-y-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Text */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-white/80 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-white" />
              <span>THE STORY OF BALOCH DECOR</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight">
              {t.aboutUs}
            </h1>

            <p className="text-sm md:text-base text-white/70 leading-relaxed font-light">
              {lang === 'ur'
                ? 'بلوچ ڈیکور پاکستان میں گاڑیوں کی کسٹمائزیشن، لیدر سیٹ کورز، فلور میٹس اور ایمبیئنٹ ڈیکوریشن کا نامور برانڈ ہے۔ ہم تمام ماڈلز کے لیے بہترین کوالٹی اور پرفیکٹ فٹنگ فراہم کرتے ہیں۔'
                : 'Baloch Decor is Pakistan\'s leading luxury automobile customization house. Specializing in handcrafted Napa leather seat covers, 7D deep-dish floor mats, RGB fiber optic ambient lighting, multimedia displays, and bespoke vehicle aesthetics.'}
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-5 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md space-y-1">
                <h3 className="text-2xl font-black text-white">5,000+</h3>
                <p className="text-xs text-white/50 font-mono">Vehicles Customized</p>
              </div>

              <div className="p-5 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md space-y-1">
                <h3 className="text-2xl font-black text-white">32</h3>
                <p className="text-xs text-white/50 font-mono">Product Categories</p>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={getGeneralInquiryWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-black font-extrabold text-xs uppercase tracking-wider hover:bg-neutral-200 transition shadow-lg"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Contact Baloch Decor Studio</span>
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border border-neutral-800 shadow-2xl">
              <img
                src={heroBgImg}
                alt="Baloch Decor Studio Workshop"
                className="w-full h-[380px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-black/80 backdrop-blur-md rounded-2xl border border-white/20">
                <p className="text-xs font-bold text-white uppercase tracking-wider">
                  Guaranteed Custom Precision Fitting
                </p>
                <p className="text-[11px] text-neutral-300 mt-0.5">
                  Handcrafted with wear-resistant Napa leather and heavy duty stitching.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
