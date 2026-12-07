import React from 'react';
import { Check } from 'lucide-react';
import { FACILITIES_LIST } from '../data/schoolData';
import { useLanguage } from '../i18n/LanguageContext';
import { PlaceholderMedia } from '../components/PlaceholderMedia';

export const FacilitiesPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="pb-20">
      <section className="bg-[#0F2942] text-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D9A73E]">
            {t({ en: 'CAMPUS & BOARDING LIFE', rw: 'IKIGO N’UBUZIMA BW’ABANYESHURI' })}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
            {t({ en: 'School Facilities & Campus Life', rw: 'Ibikorwaremezo n’Imibereho mu Kigo' })}
          </h1>
          <p className="text-slate-200 max-w-3xl text-base sm:text-lg">
            {t({
              en: 'Supporting 476 boarding students in Rongi Sector, Muhanga District with structured study spaces, residential care, Christian formation, and ongoing campus development.',
              rw: 'Ikigo gifasha abanyeshuri 476 biga baba mu kigo mu Murenge wa Rongi, Akarere ka Muhanga, mu nyigisho za siyansi, uburere bwa gikirisitu n’imibereho myiza.',
            })}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FACILITIES_LIST.map((fac) => (
            <article
              key={fac.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col"
            >
              <PlaceholderMedia
                variant={fac.mediaVariant}
                imageSrc={fac.imageSrc}
                imageAlt={fac.imageAlt ? t(fac.imageAlt) : undefined}
                aspectClass="aspect-[16/10]"
              />
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#1E6B52]">
                    {t(fac.category)}
                  </span>
                  <h2 className="text-xl font-bold text-[#0F2942] mt-1">{t(fac.title)}</h2>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {t(fac.description)}
                  </p>
                </div>
                <ul className="space-y-1.5 pt-3 border-t border-slate-100">
                  {t(fac.highlights).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                      <Check className="w-4 h-4 text-[#C8962E] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
