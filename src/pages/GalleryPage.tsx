import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/schoolData';
import { useLanguage } from '../i18n/LanguageContext';

export const GalleryPage: React.FC = () => {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<string>('ALL');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const categories = ['ALL', ...Array.from(new Set(GALLERY_ITEMS.map((g) => g.category.en)))];

  const visibleItems =
    filter === 'ALL'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category.en === filter);

  const activeItem: GalleryItem | null =
    activeIndex !== null && visibleItems[activeIndex] ? visibleItems[activeIndex] : null;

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
          <p className="text-slate-200 max-w-2xl text-base sm:text-lg">
            {t({
              en: 'Life at CNDC Ntarabana — campus, science labs, faith, culture, sports, and student life.',
              rw: 'Ubuzima muri CNDC Ntarabana — ikigo, laboratwari, ukwemera, umuco, siporo n’imyigire.',
            })}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setFilter(cat);
                setActiveIndex(null);
              }}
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

        {/* Photo-first Masonry Grid (no big captions) */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="break-inside-avoid relative w-full block rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition group bg-slate-900 focus:outline-none focus:ring-2 focus:ring-[#D9A73E]"
            >
              <img
                src={item.imageSrc}
                alt={t(item.imageAlt)}
                loading="lazy"
                className="w-full h-auto block object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-4 py-3.5 text-left">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#E6A935]">
                  {t(item.category)}
                </span>
                <span className="block text-sm font-bold text-white leading-snug mt-0.5">
                  {t(item.title)}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal with Prev/Next */}
      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative bg-slate-900 rounded-2xl max-w-4xl w-full max-h-[90dvh] flex flex-col overflow-hidden shadow-2xl border border-white/10">
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#0F2942] text-white shrink-0">
              <div className="min-w-0 pr-2">
                <span className="text-[11px] uppercase tracking-wider text-[#E6A935] font-bold">
                  {t(activeItem.category)} · {activeIndex + 1} / {visibleItems.length}
                </span>
                <h3 className="text-base sm:text-lg font-bold truncate">{t(activeItem.title)}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 shrink-0"
                aria-label={t({ en: 'Close lightbox', rw: 'Funga' })}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative flex-1 bg-black flex items-center justify-center overflow-hidden min-h-[260px]">
              <img
                src={activeItem.imageSrc}
                alt={t(activeItem.imageAlt)}
                className="max-h-[75dvh] w-auto max-w-full object-contain"
              />
              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((activeIndex - 1 + visibleItems.length) % visibleItems.length)
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/55 hover:bg-black/80 text-white border border-white/20"
                    aria-label={t({ en: 'Previous photo', rw: 'Ifoto ibanza' })}
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex + 1) % visibleItems.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/55 hover:bg-black/80 text-white border border-white/20"
                    aria-label={t({ en: 'Next photo', rw: 'Ifoto ikurikira' })}
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
