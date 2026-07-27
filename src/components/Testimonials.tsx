import React from 'react';
import { Star, Quote, CheckCircle } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

export const Testimonials: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  const reviews = [
    {
      name: 'Malik Hamza Khan',
      vehicle: 'Honda Civic RS Turbo',
      city: 'Lahore',
      rating: 5,
      commentEn: 'Ordered Baloch Decor 7D Diamond floor mats and double-stitched leather seat covers. Fitting was 100% exact and the quality feels like a PKR 10M luxury SUV!',
      commentUr: 'بلوچ ڈیکور سے 7D میٹس اور ڈبل اسٹچ سیٹ کورز منگوائے۔ فٹنگ زبردست ہے اور کوالٹی بالکل لگژری جیسی ہے!'
    },
    {
      name: 'Chaudhry Shahzaib',
      vehicle: 'Toyota Fortuner Sigma 4',
      city: 'Islamabad',
      rating: 5,
      commentEn: 'Installed the RGB ambient light kit and Android 10.1" gorilla glass display. Bluetooth controls work smoothly and WhatsApp order delivery was fast.',
      commentUr: 'ایمبیئنٹ لائٹنگ کٹ اور اینڈرائیڈ ڈسپلے انسٹال کروایا۔ ڈیلیوری بہت تیز تھی اور پروڈکٹ اوریجنل ہے!'
    },
    {
      name: 'Sardarzada Usman Baloch',
      vehicle: 'Toyota Revo Hilux',
      city: 'Quetta',
      rating: 5,
      commentEn: 'Baloch Decor custom starlight roof ceiling and chrome body trims transformed my truck. Direct WhatsApp ordering made the transaction effortless.',
      commentUr: 'اسٹار لائٹ چھت اور باڈی کروم کٹ سے میری گاڑی کا لک بدل گیا۔ واٹس ایپ آرڈر سروس بہترین ہے!'
    }
  ];

  return (
    <section className="py-20 bg-black text-white border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/60 bg-white/5 px-4 py-1.5 rounded-full border border-white/10 backdrop-blur-md">
            VERIFIED CUSTOMER FEEDBACK
          </span>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white">
            {t.testimonials}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="p-8 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md flex flex-col justify-between space-y-6 hover:border-white/30 transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-white">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-white text-white" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-white/20" />
                </div>

                <p className="text-sm text-white/80 italic font-light leading-relaxed">
                  "{lang === 'ur' ? rev.commentUr : rev.commentEn}"
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-1.5 uppercase tracking-wide">
                    {rev.name}
                    <CheckCircle className="w-3.5 h-3.5 text-white shrink-0" />
                  </h4>
                  <p className="text-[11px] text-white/50 font-mono mt-0.5">
                    {rev.vehicle} • {rev.city}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
