import React from 'react';
import { ShieldCheck, Truck, Sparkles, MessageCircle, Award, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

export const WhyChooseUs: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  const features = [
    {
      icon: Sparkles,
      title: t.customCraft,
      desc: t.customCraftDesc
    },
    {
      icon: Truck,
      title: t.nationwideShipping,
      desc: t.nationwideShippingDesc
    },
    {
      icon: ShieldCheck,
      title: t.guaranteedQuality,
      desc: t.guaranteedQualityDesc
    },
    {
      icon: MessageCircle,
      title: t.instantWhatsAppSupport,
      desc: t.instantWhatsAppSupportDesc
    }
  ];

  return (
    <section className="py-20 bg-black text-white border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/60 bg-white/5 px-4 py-1.5 rounded-full border border-white/10 backdrop-blur-md">
            BALOCH DECOR EXCELLENCE
          </span>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white">
            {t.whyChooseUs}
          </h2>
          <p className="text-xs md:text-sm text-white/50">
            {lang === 'ur'
              ? 'پاکستان کا سب سے معتبر اور بہترین گاڑیوں کی کسٹمائزیشن کا مرکز۔'
              : 'Pakistan\'s most trusted luxury vehicle interior & exterior customization hub.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="p-8 bg-white/5 rounded-2xl border border-white/10 hover:border-white/30 backdrop-blur-md transition-all duration-300 space-y-4 hover:-translate-y-1 group"
              >
                <div className="w-12 h-12 rounded-xl bg-white text-black flex items-center justify-center font-bold shadow-[0_0_20px_rgba(255,255,255,0.2)] group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="text-base font-bold text-white leading-snug uppercase tracking-wide">
                  {feat.title}
                </h3>

                <p className="text-xs text-white/60 leading-relaxed">
                  {feat.desc}
                </p>

                <div className="pt-2 flex items-center gap-1.5 text-[10px] text-white/40 font-bold uppercase font-mono tracking-wider">
                  <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                  <span>Verified Service Standard</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
