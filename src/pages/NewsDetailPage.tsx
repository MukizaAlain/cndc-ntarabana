import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Tag } from 'lucide-react';
import { NEWS_ARTICLES } from '../data/schoolData';
import { useLanguage } from '../i18n/LanguageContext';
import { PlaceholderMedia } from '../components/PlaceholderMedia';

export const NewsDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useLanguage();
  const article = NEWS_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="text-3xl font-bold text-[#0F2942]">
          {t({ en: 'Article Not Found', rw: 'Inkuru Ntiyabonetse' })}
        </h1>
        <Link
          to="/news"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F2942] text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          {t({ en: 'Back to News', rw: 'Subira ku Makuru' })}
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-20">
      <div className="bg-[#0F2942] text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Link
            to="/news"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#FDE68A] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            {t({ en: 'Back to News & Events', rw: 'Subira ku Makuru' })}
          </Link>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
            {t(article.title)}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-200">
            <span className="inline-flex items-center gap-1.5">
              <Tag className="w-4 h-4 text-[#D9A73E]" />
              {t(article.category)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#D9A73E]" />
              {t(article.date)}
            </span>
          </div>
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <PlaceholderMedia
            variant={article.mediaVariant}
            imageSrc={article.imageSrc}
            imageAlt={article.imageAlt ? t(article.imageAlt) : undefined}
            aspectClass="aspect-[16/9] sm:aspect-[21/9]"
          />
          <div className="p-6 sm:p-10 space-y-5 text-slate-700 leading-relaxed text-base sm:text-lg">
            {t(article.body).map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
};
