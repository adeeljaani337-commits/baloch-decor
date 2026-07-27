import React from 'react';
import { Search, X, SlidersHorizontal, AlertCircle, RefreshCw } from 'lucide-react';
import { CategoryId, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { CATEGORIES } from '../data/categories';

interface SearchBarProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedCategory: CategoryId | 'all';
  setSelectedCategory: (cat: CategoryId | 'all') => void;
  sortBy: 'default' | 'price-low' | 'price-high' | 'featured';
  setSortBy: (sort: 'default' | 'price-low' | 'price-high' | 'featured') => void;
  lang: Language;
  onClear: () => void;
  resultsCount: number;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  sortBy,
  setSortBy,
  lang,
  onClear,
  resultsCount
}) => {
  const t = TRANSLATIONS[lang];

  return (
    <div className="w-full bg-white/[0.03] border border-white/10 rounded-2xl p-4 md:p-6 shadow-2xl backdrop-blur-md space-y-4">
      {/* Search Input Box with 3D Effect & Focus Glow */}
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-white/50 group-focus-within:text-white transition">
          <Search className="w-5 h-5" />
        </div>

        <input
          type="text"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          placeholder={t.searchPlaceholder}
          className="w-full pl-12 pr-10 py-3.5 rounded-xl bg-black/60 border border-white/10 text-white placeholder-white/40 text-sm md:text-base font-medium focus:outline-none focus:border-white/40 transition-all shadow-inner"
        />

        {searchTerm && (
          <button
            onClick={() => setSearchTerm('')}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-white/50 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Filter Options Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
        {/* Category Dropdown */}
        <div className="flex items-center gap-2 flex-1 min-w-[200px]">
          <SlidersHorizontal className="w-4 h-4 text-white/50 shrink-0" />
          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value as CategoryId | 'all')}
            className="w-full bg-black/80 border border-white/10 text-white text-xs md:text-sm font-semibold rounded-xl px-3 py-2.5 focus:outline-none focus:border-white/40 transition"
          >
            <option value="all">{t.allCategories} (32)</option>
            {CATEGORIES.map(cat => (
              <option key={cat.id} value={cat.id}>
                {lang === 'ur' ? cat.nameUr : cat.nameEn}
              </option>
            ))}
          </select>
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-2 flex-1 min-w-[180px]">
          <span className="text-xs text-white/50 shrink-0 font-mono uppercase">
            Sort:
          </span>
          <select
            value={sortBy}
            onChange={e =>
              setSortBy(e.target.value as 'default' | 'price-low' | 'price-high' | 'featured')
            }
            className="w-full bg-black/80 border border-white/10 text-white text-xs md:text-sm font-semibold rounded-xl px-3 py-2.5 focus:outline-none focus:border-white/40 transition"
          >
            <option value="default">Default Sorting</option>
            <option value="featured">Featured Items First</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>

        {/* Results Counter & Clear Button */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono font-bold text-white/80 bg-black/60 px-3.5 py-2 rounded-xl border border-white/10">
            {resultsCount} Products Found
          </span>

          {(searchTerm || selectedCategory !== 'all' || sortBy !== 'default') && (
            <button
              onClick={onClear}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition border border-white/10"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export const NoProductsFound: React.FC<{ lang: Language; onReset: () => void }> = ({
  lang,
  onReset
}) => {
  const t = TRANSLATIONS[lang];

  return (
    <div className="w-full py-16 px-6 text-center bg-white/5 rounded-3xl border border-white/10 backdrop-blur-md space-y-4 my-8 animate-fadeIn">
      <div className="w-16 h-16 rounded-full bg-white/10 text-white mx-auto flex items-center justify-center border border-white/20 shadow-inner">
        <AlertCircle className="w-8 h-8 animate-bounce text-white" />
      </div>

      <h3 className="text-xl font-black text-white uppercase tracking-wider">
        {t.noProductsFound}
      </h3>

      <p className="text-sm text-white/60 max-w-md mx-auto">
        {t.noProductsFoundSub}
      </p>

      <button
        onClick={onReset}
        className="px-6 py-2.5 rounded-full bg-white text-black font-extrabold text-xs uppercase tracking-wider hover:bg-neutral-200 transition shadow-md"
      >
        View All Products
      </button>
    </div>
  );
};
