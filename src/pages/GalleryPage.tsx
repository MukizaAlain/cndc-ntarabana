import React, { useState } from 'react';
import { X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/schoolData';
import { useLanguage } from '../i18n/LanguageContext';
import { PlaceholderMedia } from '../components/PlaceholderMedia';

export const GalleryPage: React.FC = () => {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<string>('ALL');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const categories = ['ALL', ...Array.from(new Set(GALLERY_ITEMS.map((g) => g.category.en)))];

  const visibleItems =
    filter === 'ALL'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category.en === filter);

  const getCatLabel = (catEn: string) => {
    if (catEn === 'ALL') return t({ en: 'All Photos', rw: 'Amafoto Yose' });
    const found = GALLERY_ITEMS.find((g) => g.category.en === catEn);
    return found ? t(found.category) : catEn;
  };

  return (
    <div className="pb-20">
      <section className="bg-[#0F2942] text-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D9A73E]">
            {t({ en: 'CAMPUS VISUALS', rw: 'AMAFOTO Y’IKIGO' })}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
            {t({ en: 'Photo Gallery', rw: 'Urwibutso rw’Amafoto' })}
          </h1>
          <p className="text-slate-200 max-w-3xl text-base sm:text-lg">
            {t({
              en: 'Inside Collège Notre Dame Consolatrice de Ntarabana—classroom learning, the main examination & study hall, and mathematics & science practice.',
              rw: 'Amashusho agaragaza ubuzima bwa buri munsi muri Collège Notre Dame Consolatrice de Ntarabana—imyigire mu ishuri, icyumba cy’ibizamini n’imyitozo ya siyansi.',
            })}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition ${
                filter === cat
                  ? 'bg-[#0F2942] text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {getCatLabel(cat)}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveItem(item)}
              className="text-left bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition group"
            >
              <PlaceholderMedia
                variant={item.mediaVariant}
                imageSrc={item.imageSrc}
                imageAlt={item.imageAlt ? t(item.imageAlt) : undefined}
                aspectClass="aspect-[4/3]"
              />
              <div className="p-5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#1E6B52]">
                  {t(item.category)}
                </span>
                <h2 className="text-lg font-bold text-[#0F2942] mt-1 group-hover:text-[#1E6B52] transition">
                  {t(item.title)}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5">{t(item.caption)}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90dvh] flex flex-col overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 bg-[#0F2942] text-white shrink-0">
              <div className="min-w-0 pr-2">
                <p className="text-xs uppercase tracking-wider text-[#D9A73E] font-bold">
                  {t(activeItem.category)}
                </p>
                <h3 className="text-base sm:text-lg font-bold truncate">{t(activeItem.title)}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 shrink-0"
                aria-label={t({ en: 'Close lightbox', rw: 'Funga' })}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-y-auto">
              <PlaceholderMedia
                variant={activeItem.mediaVariant}
                imageSrc={activeItem.imageSrc}
                imageAlt={activeItem.imageAlt ? t(activeItem.imageAlt) : undefined}
                aspectClass="aspect-[16/10]"
              />
              <div className="p-5 text-sm text-slate-700">{t(activeItem.caption)}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
