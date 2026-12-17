import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { NEWS_ARTICLES } from '../data/schoolData';
import { useLanguage } from '../i18n/LanguageContext';
import { PlaceholderMedia } from '../components/PlaceholderMedia';
import { PageHeader } from '../components/PageHeader';

export const NewsPage: React.FC = () => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = ['ALL', ...Array.from(new Set(NEWS_ARTICLES.map((a) => a.category.en)))];

  const filtered =
    selectedCategory === 'ALL'
      ? NEWS_ARTICLES
      : NEWS_ARTICLES.filter((a) => a.category.en === selectedCategory);

  const categoryLabel = (catEn: string) => {
    if (catEn === 'ALL') return t({ en: 'All Updates', rw: 'Amakuru Yose' });
    const found = NEWS_ARTICLES.find((a) => a.category.en === catEn);
    return found ? t(found.category) : catEn;
  };

  return (
    <div className="pb-20">
      <PageHeader
        imageSrc="/images/gallery/staff-awards1.jpeg"
        imageAlt={t({
          en: 'CNDC Ntarabana students and teachers celebrating academic certificates and medals',
          rw: 'Abanyeshuri n’abarezi ba CNDC Ntarabana bishimira impamyabumenyi n’imidari',
        })}
        imagePositionClass="object-[center_30%]"
        eyebrow={t({ en: 'UPDATES & MILESTONES', rw: 'AMAKURU N’IBIKORWA' })}
        title={t({ en: 'News & School Events', rw: 'Amakuru n’Ibyabaye mu Ishuri' })}
        subtitle={t({
          en: 'Academic milestones, leadership updates, and community highlights from CNDC Ntarabana.',
          rw: 'Amakuru y’imyigire, ubuyobozi n’iterambere rya CNDC Ntarabana.',
        })}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-[#0F2942] text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {categoryLabel(cat)}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filtered.map((article) => (
            <article
              key={article.slug}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col"
            >
              <PlaceholderMedia
                variant={article.mediaVariant}
                imageSrc={article.imageSrc}
                imageAlt={article.imageAlt ? t(article.imageAlt) : undefined}
                aspectClass="aspect-[16/10]"
              />
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#0F2942] text-white font-semibold">
                      {t(article.category)}
                    </span>
                    <span className="text-slate-500 font-medium">{t(article.date)}</span>
                  </div>
                  <h2 className="text-xl font-bold text-[#0F2942] mt-3 leading-snug">
                    {t(article.title)}
                  </h2>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{t(article.excerpt)}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100">
                  <Link
                    to={`/news/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E6B52] hover:text-[#0F2942] transition"
                  >
                    {t({ en: 'Read full story', rw: 'Soma inkuru yose' })}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
