import React from 'react';
import { Announcement, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { Megaphone, Calendar, ArrowRight, MessageCircle } from 'lucide-react';
import { getGeneralInquiryWhatsAppUrl } from '../utils/whatsapp';

interface AnnouncementsSectionProps {
  announcements: Announcement[];
  lang: Language;
  onNavigate: (link: string) => void;
}

export const AnnouncementsSection: React.FC<AnnouncementsSectionProps> = ({
  announcements,
  lang,
  onNavigate
}) => {
  const t = TRANSLATIONS[lang];
  const activeAnnouncements = announcements.filter(a => a.active);

  if (activeAnnouncements.length === 0) return null;

  return (
    <section className="py-16 bg-black text-white border-y border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-center gap-3 border-b border-white/10 pb-4">
          <div className="p-2.5 rounded-xl bg-white text-black font-bold shadow-md">
            <Megaphone className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl md:text-3xl font-black uppercase tracking-wider text-white">
              {t.announcements}
            </h2>
            <p className="text-xs text-white/50">
              {lang === 'ur' ? 'بلوچ ڈیکور کے تازہ ترین اعلانات اور پیشکشیں' : 'Latest updates, seasonal deals & workshop announcements'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {activeAnnouncements.map(ann => (
            <div
              key={ann.id}
              className="bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md p-6 flex flex-col justify-between space-y-4 hover:border-white/30 transition shadow-xl"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-white/50 font-mono">
                  <span className="flex items-center gap-1.5 bg-black/60 px-3 py-1 rounded-full border border-white/10">
                    <Calendar className="w-3.5 h-3.5 text-white" />
                    {ann.date}
                  </span>
                  <span className="text-white font-bold uppercase tracking-wider">OFFICIAL ANNOUNCEMENT</span>
                </div>

                <h3 className="text-lg font-black text-white leading-snug uppercase tracking-wide">
                  {ann.title}
                </h3>

                <p className="text-sm text-white/70 leading-relaxed font-light">
                  {ann.description}
                </p>

                {ann.image && (
                  <div className="rounded-xl overflow-hidden max-h-48 border border-white/10 mt-2">
                    <img
                      src={ann.image}
                      alt={ann.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}
              </div>

              {ann.ctaText && (
                <div className="pt-2">
                  {ann.ctaLink === 'whatsapp' ? (
                    <a
                      href={getGeneralInquiryWhatsAppUrl(`Inquiry regarding announcement: ${ann.title}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition"
                    >
                      <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
                      <span>{ann.ctaText}</span>
                    </a>
                  ) : (
                    <button
                      onClick={() => onNavigate(ann.ctaLink || 'products')}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black hover:bg-neutral-200 font-bold text-xs uppercase tracking-wider transition"
                    >
                      <span>{ann.ctaText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
