import React from 'react';
import { X, Trash2, Plus, Minus, MessageCircle, ShoppingBag, ArrowRight } from 'lucide-react';
import { CartItem, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { formatPKR, getCartWhatsAppUrl, WHATSAPP_NUMBER } from '../utils/whatsapp';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  lang: Language;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  lang
}) => {
  if (!isOpen) return null;

  const t = TRANSLATIONS[lang];
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-md animate-fadeIn">
      {/* Slide-over Container */}
      <div className="w-full max-w-md bg-neutral-950/90 border-l border-white/10 text-white h-full flex flex-col justify-between shadow-2xl backdrop-blur-2xl animate-slideLeft">
        {/* Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between bg-black/60">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-white" />
            <h2 className="text-base font-bold uppercase tracking-widest text-white">
              {t.cartTitle} ({cartItems.length})
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white hover:text-black text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-20 space-y-4 text-white/50">
              <ShoppingBag className="w-12 h-12 mx-auto text-white/30 animate-bounce" />
              <p className="text-sm font-semibold">{t.cartEmpty}</p>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-white text-black font-extrabold text-xs uppercase tracking-wider hover:bg-neutral-200 transition"
              >
                {t.exploreProducts}
              </button>
            </div>
          ) : (
            cartItems.map(item => (
              <div
                key={item.product.id}
                className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md"
              >
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-16 h-16 object-cover rounded-xl border border-white/10 shrink-0"
                  referrerPolicy="no-referrer"
                />

                <div className="flex-1 min-w-0 text-left">
                  <h4 className="text-xs font-bold text-white truncate">
                    {item.product.name}
                  </h4>
                  <p className="text-xs font-mono text-white/60 mt-0.5">
                    {formatPKR(item.product.price)}
                  </p>

                  <div className="flex items-center justify-between gap-2 mt-2">
                    {/* Quantity controls */}
                    <div className="flex items-center rounded-full bg-black/60 border border-white/10 px-1 py-0.5">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, -1)}
                        className="p-1 text-white/60 hover:text-white transition"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-bold font-mono text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, 1)}
                        className="p-1 text-white/60 hover:text-white transition"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      className="text-white/40 hover:text-rose-400 transition p-1"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs font-black text-white font-mono">
                    {formatPKR(item.product.price * item.quantity)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Checkout Area */}
        {cartItems.length > 0 && (
          <div className="p-5 border-t border-white/10 bg-black/80 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-white/60 uppercase tracking-widest font-mono text-xs">
                {t.totalAmount}:
              </span>
              <span className="text-xl font-black text-white font-mono">
                {formatPKR(totalAmount)}
              </span>
            </div>

            <div className="space-y-2">
              <a
                href={getCartWhatsAppUrl(cartItems, totalAmount)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-6 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all"
              >
                <MessageCircle className="w-5 h-5 fill-white text-emerald-600" />
                <span>{t.checkoutWhatsApp}</span>
              </a>

              <button
                onClick={onClearCart}
                className="w-full py-2 text-xs font-bold text-white/40 hover:text-rose-400 transition uppercase tracking-widest"
              >
                {t.clearCart}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
