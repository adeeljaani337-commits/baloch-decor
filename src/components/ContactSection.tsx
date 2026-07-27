import React, { useState } from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { Phone, MessageCircle, MapPin, Clock, Send, Check } from 'lucide-react';
import { getGeneralInquiryWhatsAppUrl, WHATSAPP_NUMBER } from '../utils/whatsapp';

export const ContactSection: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [name, setName] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formatted = `Hello Baloch Decor,\nName: ${name}\nVehicle Model: ${vehicle}\nMessage: ${message}`;
    window.open(getGeneralInquiryWhatsAppUrl(formatted), '_blank');
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section className="py-16 bg-black text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-white/70 bg-white/5 px-4 py-1.5 rounded-full border border-white/10 backdrop-blur-md">
            DIRECT SUPPORT & LOCATION
          </span>
          <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tight text-white">
            {t.contactUs}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Contact Cards */}
          <div className="lg:col-span-5 space-y-4 text-left">
            {/* WhatsApp Card */}
            <div className="p-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-emerald-600 text-white font-bold shadow-md">
                  <MessageCircle className="w-6 h-6 fill-white text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">{t.whatsappNumber}</h3>
                  <p className="text-lg font-black font-mono text-emerald-400">{WHATSAPP_NUMBER}</p>
                </div>
              </div>
              <p className="text-xs text-white/60 font-light">
                Send us photos of your vehicle interior or ask for immediate price quotes.
              </p>
              <a
                href={getGeneralInquiryWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition shadow-lg"
              >
                <span>{t.orderOnWhatsApp}</span>
              </a>
            </div>

            {/* Shop Address */}
            <div className="p-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-white text-black font-bold">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">{t.shopAddress}</h3>
                  <p className="text-xs text-white/70 font-light">
                    Baloch Decor Auto Plaza, Main Auto Custom Market, Pakistan
                  </p>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="p-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-white/10 text-white font-bold border border-white/10">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">Business Hours</h3>
                  <p className="text-xs text-white/70 font-mono">
                    Monday - Saturday: 10:00 AM - 10:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Inquiry Form */}
          <div className="lg:col-span-7 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-md p-6 sm:p-8 space-y-6 text-left shadow-2xl">
            <div>
              <h3 className="text-lg font-black text-white uppercase tracking-wider">
                Send Quick Customized Inquiry
              </h3>
              <p className="text-xs text-white/60 mt-1 font-light">
                Fill out your car model and requirements. We will prepare your WhatsApp quote instantly.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-white/70 uppercase tracking-widest font-mono">
                  Your Full Name:
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="e.g. Shahzaib Khan"
                  className="w-full mt-1.5 px-4 py-3.5 bg-black/60 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-white/40 transition placeholder-white/30"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-white/70 uppercase tracking-widest font-mono">
                  Car Model & Year:
                </label>
                <input
                  type="text"
                  required
                  value={vehicle}
                  onChange={e => setVehicle(e.target.value)}
                  placeholder="e.g. Honda Civic RS 2024 / Toyota Fortuner"
                  className="w-full mt-1.5 px-4 py-3.5 bg-black/60 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-white/40 transition placeholder-white/30"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-white/70 uppercase tracking-widest font-mono">
                  Decoration Requirements / Products:
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="e.g. I need custom Napa leather seat covers and 7D floor mats in black with red stitching."
                  className="w-full mt-1.5 px-4 py-3.5 bg-black/60 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-white/40 transition placeholder-white/30"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 px-6 rounded-full bg-white text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-neutral-200 transition shadow-lg"
              >
                {sent ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Inquiry Sent on WhatsApp!</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Inquiry on WhatsApp ({WHATSAPP_NUMBER})</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
