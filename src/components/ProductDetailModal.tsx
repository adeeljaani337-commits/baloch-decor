import React, { useState } from 'react';
import {
  X,
  MessageCircle,
  ShoppingBag,
  Heart,
  Plus,
  Minus,
  Check,
  ShieldCheck,
  Truck,
  Sparkles,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Product, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { formatPKR, getSingleProductWhatsAppUrl } from '../utils/whatsapp';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  lang: Language;
  onAddToCart: (product: Product, quantity: number) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  allProducts: Product[];
  onOpenProduct: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  lang,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
  allProducts,
  onOpenProduct
}) => {
  if (!product) return null;

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const t = TRANSLATIONS[lang];

  const images =
    product.images && product.images.length > 0
      ? product.images
      : ['https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1000'];

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const relatedProducts = allProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto animate-fadeIn">
      {/* Modal Container */}
      <div className="relative w-full max-w-4xl bg-neutral-950/90 border border-white/10 rounded-3xl shadow-2xl backdrop-blur-2xl overflow-hidden my-8 text-white max-h-[90vh] flex flex-col">
        {/* Header Bar */}
        <div className="flex items-center justify-between p-4 px-6 border-b border-white/10 bg-black/60">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-white/10 text-white">
              <Sparkles className="w-4 h-4 text-white" />
            </span>
            <span className="text-xs font-mono uppercase tracking-widest text-white/60">
              BALOCH DECOR — {product.category.replace(/-/g, ' ')}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white hover:text-black text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body Scroll Area */}
        <div className="p-6 overflow-y-auto space-y-8 flex-1">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Left Gallery */}
            <div className="md:col-span-6 space-y-4">
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-black/60 border border-white/10 group">
                <img
                  src={images[selectedImageIndex]}
                  alt={product.name}
                  className="w-full h-full object-cover transition-all duration-300"
                  referrerPolicy="no-referrer"
                />

                {/* Next/Prev Image Buttons */}
                {images.length > 1 && (
                  <>
                    <button
                      onClick={() =>
                        setSelectedImageIndex(
                          selectedImageIndex === 0 ? images.length - 1 : selectedImageIndex - 1
                        )
                      }
                      className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white hover:bg-black transition border border-white/10"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() =>
                        setSelectedImageIndex(
                          selectedImageIndex === images.length - 1 ? 0 : selectedImageIndex + 1
                        )
                      }
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white hover:bg-black transition border border-white/10"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnails list */}
              {images.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto pb-2">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImageIndex(idx)}
                      className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                        selectedImageIndex === idx
                          ? 'border-white scale-105'
                          : 'border-white/10 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`Thumbnail ${idx}`}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Product Specs & Purchase controls */}
            <div className="md:col-span-6 space-y-6 text-left">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/10 text-white border border-white/20">
                    {product.stockStatus}
                  </span>

                  <button
                    onClick={() => onToggleWishlist(product)}
                    className="p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white hover:text-black text-white transition flex items-center gap-1.5 text-xs font-semibold"
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'text-rose-400 fill-rose-400' : ''}`} />
                    <span>{isWishlisted ? 'Wishlisted' : 'Add Wishlist'}</span>
                  </button>
                </div>

                <h1 className="text-xl sm:text-2xl font-black text-white leading-snug uppercase tracking-wide">
                  {product.name}
                </h1>

                <div className="mt-3 flex items-baseline gap-3">
                  <span className="text-2xl font-black text-white">
                    {formatPKR(product.price * quantity)}
                  </span>
                  {quantity > 1 && (
                    <span className="text-xs text-white/50 font-mono">
                      ({formatPKR(product.price)} each)
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-widest text-white/50 font-mono">
                  {t.fullDetails}
                </h4>
                <p className="text-sm text-white/80 leading-relaxed font-light bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-md">
                  {product.fullDetails || product.shortDescription}
                </p>
              </div>

              {/* Specifications Table */}
              {product.specifications && Object.keys(product.specifications).length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-white/50 font-mono">
                    {t.specifications}
                  </h4>
                  <div className="bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md divide-y divide-white/10 text-xs">
                    {Object.entries(product.specifications).map(([key, val]) => (
                      <div key={key} className="flex items-center justify-between p-3.5">
                        <span className="font-semibold text-white/60">{key}:</span>
                        <span className="text-white text-right font-medium">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selector */}
              <div className="space-y-2 pt-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/50 font-mono">
                  {t.quantity}:
                </label>
                <div className="flex items-center gap-3">
                  <div className="flex items-center rounded-full bg-black/60 border border-white/10 p-1">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2 text-white/60 hover:text-white transition"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-4 font-extrabold text-sm text-white font-mono">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-2 text-white/60 hover:text-white transition"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <span className="text-xs text-white/60">
                    Total: <strong className="text-white font-mono">{formatPKR(product.price * quantity)}</strong>
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-3">
                {/* Direct WhatsApp Order Button */}
                <a
                  href={getSingleProductWhatsAppUrl(product, quantity)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 px-6 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all"
                >
                  <MessageCircle className="w-5 h-5 fill-white text-emerald-600" />
                  <span>{t.orderOnWhatsApp} ({formatPKR(product.price * quantity)})</span>
                </a>

                {/* Add to Cart Button */}
                <button
                  onClick={handleAddToCart}
                  className={`w-full py-3.5 px-6 rounded-full font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all border ${
                    added
                      ? 'bg-emerald-600 text-white border-emerald-500'
                      : 'bg-white/10 hover:bg-white hover:text-black text-white border-white/20 backdrop-blur-sm'
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>{t.addedToCart}</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>{t.addToCart}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Guarantees */}
              <div className="pt-4 grid grid-cols-2 gap-3 text-[11px] text-white/60 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-white" />
                  <span>Custom Model Precision Fit</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-white" />
                  <span>Doorstep Delivery in Pakistan</span>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products Section */}
          {relatedProducts.length > 0 && (
            <div className="pt-8 border-t border-white/10 space-y-4">
              <h3 className="text-base font-bold uppercase tracking-wider text-white">
                You May Also Like
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {relatedProducts.map(rel => (
                  <div
                    key={rel.id}
                    onClick={() => onOpenProduct(rel)}
                    className="p-3 bg-white/5 rounded-2xl border border-white/10 hover:border-white/30 transition cursor-pointer group"
                  >
                    <img
                      src={rel.images[0]}
                      alt={rel.name}
                      className="w-full aspect-square object-cover rounded-xl group-hover:scale-105 transition"
                      referrerPolicy="no-referrer"
                    />
                    <h4 className="text-xs font-bold text-white line-clamp-1 mt-2">
                      {rel.name}
                    </h4>
                    <p className="text-xs font-mono text-white/60 mt-1">
                      {formatPKR(rel.price)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
