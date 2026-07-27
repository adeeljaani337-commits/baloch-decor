import React from 'react';
import { CategoryId, Language } from '../types';
import { CATEGORIES } from '../data/categories';
import { TRANSLATIONS } from '../data/translations';
import { ArrowRight, Sparkles } from 'lucide-react';

interface CategoryGridProps {
  lang: Language;
  onSelectCategory: (catId: CategoryId) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({
  lang,
  onSelectCategory
}) => {
  const t = TRANSLATIONS[lang];

  return (
    <section className="py-16 bg-black text-white relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 text-left border-b border-white/10 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-white/70 mb-2 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-white" />
              <span>32 COMPLETE AUTOMOBILE CATEGORIES</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white">
              {t.popularCategories}
            </h2>
          </div>
          <p className="text-xs text-white/50 max-w-md">
            {lang === 'ur'
              ? 'کار سیٹ کورز، 3D فلور میٹس، ایمبیئنٹ لائٹس، اینڈرائیڈ ڈسپلے، اور ملٹی میڈیا کی مکمل ورائٹی۔'
              : 'Browse our full catalog of car seat covers, floor mats, interior lighting, media displays & custom accessories.'}
          </p>
        </div>

        {/* Categories Grid in Frosted Glass Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {CATEGORIES.map(cat => (
            <div
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className="group relative bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white hover:text-black rounded-2xl overflow-hidden p-3.5 transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between"
            >
              <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-neutral-950 mb-3">
                <img
                  src={cat.image}
                  alt={cat.nameEn}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent group-hover:opacity-40 transition-opacity" />
              </div>

              <div className="space-y-1 text-left">
                <h3 className="text-xs sm:text-sm font-extrabold group-hover:text-black line-clamp-1">
                  {lang === 'ur' ? cat.nameUr : cat.nameEn}
                </h3>
                <p className="text-[10px] text-white/50 group-hover:text-black/70 line-clamp-1">
                  {lang === 'ur' ? cat.descriptionUr : cat.descriptionEn}
                </p>
              </div>

              <div className="mt-2 pt-2 border-t border-white/10 group-hover:border-black/20 flex items-center justify-between text-[10px] text-white/50 group-hover:text-black font-mono">
                <span>Explore</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
