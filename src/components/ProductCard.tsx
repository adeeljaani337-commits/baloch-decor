import React, { useState } from 'react';
import {
  Heart,
  ShoppingBag,
  Eye,
  MessageCircle,
  Check,
  Tag,
  ShieldCheck
} from 'lucide-react';
import { Product, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { formatPKR, getSingleProductWhatsAppUrl } from '../utils/whatsapp';

interface ProductCardProps {
  product: Product;
  lang: Language;
  onAddToCart: (product: Product) => void;
  onOpenDetail: (product: Product) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  lang,
  onAddToCart,
  onOpenDetail,
  isWishlisted,
  onToggleWishlist
}) => {
  const [added, setAdded] = useState(false);
  const t = TRANSLATIONS[lang];

  const handleCartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleWishlist(product);
  };

  const primaryImage =
    product.images && product.images.length > 0
      ? product.images[0]
      : 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800';

  const stockBadgeClass =
    product.stockStatus === 'In Stock'
      ? 'bg-emerald-950/80 text-emerald-300 border-emerald-700/50'
      : product.stockStatus === 'Low Stock'
      ? 'bg-amber-950/80 text-amber-300 border-amber-700/50'
      : product.stockStatus === 'Custom Order'
      ? 'bg-purple-950/80 text-purple-300 border-purple-700/50'
      : 'bg-rose-950/80 text-rose-300 border-rose-700/50';

  return (
    <div
      onClick={() => onOpenDetail(product)}
      className="group relative bg-white/[0.03] rounded-2xl border border-white/10 hover:border-white/30 backdrop-blur-md overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between cursor-pointer transform hover:-translate-y-1"
    >
      {/* Top Image Box */}
      <div className="relative w-full aspect-[4/3] bg-black/60 overflow-hidden">
        <img
          src={primaryImage}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
          loading="lazy"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-70" />

        {/* Discount Tag */}
        {product.discountPercent && product.discountPercent > 0 ? (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white text-black text-[10px] font-black uppercase tracking-widest shadow flex items-center gap-1">
            <Tag className="w-3 h-3 text-black" />
            {product.discountPercent}% OFF
          </span>
        ) : null}

        {/* Featured Tag */}
        {product.isFeatured && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white text-black text-[10px] font-extrabold uppercase tracking-widest shadow">
            FEATURED
          </span>
        )}

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistClick}
          className="absolute top-3 right-3 p-2 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-200 transform hover:scale-110"
          title={isWishlisted ? t.removedFromWishlist : t.addedToWishlist}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'text-rose-400 fill-rose-400' : ''}`} />
        </button>

        {/* Stock Status Badge */}
        <div className="absolute bottom-3 left-3">
          <span
            className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border backdrop-blur-md ${stockBadgeClass}`}
          >
            {product.stockStatus}
          </span>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/50 font-mono">
            {product.category.replace(/-/g, ' ')}
          </span>
          <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-white line-clamp-2 mt-0.5 leading-snug">
            {product.name}
          </h3>
          <p className="text-xs text-white/60 line-clamp-2 mt-1.5 font-normal">
            {product.shortDescription}
          </p>
        </div>

        {/* Price & Primary Actions */}
        <div className="pt-2 border-t border-white/10 space-y-3">
          <div className="flex items-baseline justify-between">
            <div>
              <span className="text-xs text-white/40 uppercase font-mono mr-1">
                {t.price}:
              </span>
              <span className="text-lg font-black text-white">
                {formatPKR(product.price)}
              </span>
            </div>

            {product.discountPercent && product.discountPercent > 0 ? (
              <span className="text-xs text-white/40 line-through font-mono">
                {formatPKR(Math.round(product.price * (1 + product.discountPercent / 100)))}
              </span>
            ) : null}
          </div>

          {/* Action Buttons Grid */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            {/* Add to Cart Button */}
            <button
              onClick={handleCartClick}
              className={`w-full py-2.5 px-3 rounded-full font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all duration-200 border ${
                added
                  ? 'bg-emerald-600 text-white border-emerald-500'
                  : 'bg-white/10 hover:bg-white hover:text-black text-white border-white/20 backdrop-blur-sm'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>{t.addToCart}</span>
                </>
              )}
            </button>

            {/* Direct WhatsApp Order Button */}
            <a
              href={getSingleProductWhatsAppUrl(product)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              className="w-full py-2.5 px-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all duration-200 shadow-md"
              title="Order directly on WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white text-emerald-600" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
