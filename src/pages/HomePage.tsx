import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  FileText,
  MessageSquarePlus,
  Quote,
  ShieldCheck,
  Star,
  Users,
} from 'lucide-react';
import {
  ACADEMIC_PROGRAMS,
  HERO_SLIDES,
  INITIAL_COMMUNITY_VOICES,
  NEWS_ARTICLES,
  SCHOOL_DOCUMENTS,
  SCHOOL_INFO,
  UI_TEXT,
  type ReviewItem,
  type SchoolDocument,
} from '../data/schoolData';
import { useLanguage } from '../i18n/LanguageContext';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { PlaceholderMedia } from '../components/PlaceholderMedia';
import { DocumentModal } from '../components/DocumentModal';
import { ReviewModal } from '../components/ReviewModal';

const REVIEWS_STORAGE_KEY = 'cndc_ntarabana_reviews';

export const HomePage: React.FC = () => {
  const { t } = useLanguage();
  const [selectedDoc, setSelectedDoc] = useState<SchoolDocument | null>(null);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [reviews, setReviews] = useState<ReviewItem[]>(() => {
    try {
      const saved = localStorage.getItem(REVIEWS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ReviewItem[];
        return [...parsed, ...INITIAL_COMMUNITY_VOICES];
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_COMMUNITY_VOICES;
  });

  useEffect(() => {
    const userSubmitted = reviews.filter((r) => r.isUserSubmitted);
    try {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(userSubmitted));
    } catch {
      // ignore
    }
  }, [reviews]);

  useEffect(() => {
    if (isPaused || HERO_SLIDES.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handleAddReview = (newReview: ReviewItem) => {
    setReviews((prev) => [newReview, ...prev]);
  };

  return (
    <div>
      {/* 1. HERO SECTION (Full-bleed sliding photos inspired by ecolelespionniers.ac.rw) */}
      <section
        className="relative overflow-hidden min-h-[540px] sm:min-h-[600px] lg:min-h-[640px] flex items-center text-white bg-[#091B2C] group"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Sliding Photo Track */}
        <div
          className="absolute inset-0 flex h-full transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${activeSlide * 100}%)` }}
        >
          {HERO_SLIDES.map((slide, idx) => (
            <div key={slide.src} className="w-full h-full shrink-0 relative">
              <img
                src={slide.src}
                alt={t(slide.alt)}
                loading={idx === 0 ? 'eager' : 'lazy'}
                className="w-full h-full object-cover object-center"
              />
            </div>
          ))}
        </div>

        {/* Readable Dark Scrim Overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#091B2C]/88 via-[#091B2C]/65 to-[#091B2C]/35 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#091B2C]/75 via-transparent to-[#091B2C]/30 pointer-events-none"
          aria-hidden="true"
        />

        {/* Hero Foreground Content */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24 sm:pt-18 sm:pb-28">
          <div className="max-w-2xl space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-black/45 backdrop-blur-sm border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-white">
              <span className="w-2 h-2 rounded-full bg-[#E6A935] shrink-0" />
              <span>{t(SCHOOL_INFO.valuesLine)}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold leading-[1.08] tracking-tight text-white">
              {t(UI_TEXT.hero.titlePrefix)}{' '}
              <span className="text-[#E6A935]">{UI_TEXT.hero.titleHighlight}</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-100/95 leading-relaxed max-w-xl">
              {t(UI_TEXT.hero.subtitle)}
            </p>

            {/* Three Rounded-Pill Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1E6B52] hover:bg-[#195a45] text-white font-bold text-sm sm:text-base shadow-lg transition"
              >
                {t(UI_TEXT.hero.ctaExplore)}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E6A935] hover:bg-[#d99b26] text-[#091B2C] font-bold text-sm sm:text-base shadow-lg transition"
              >
                {t(UI_TEXT.hero.ctaContact)}
              </Link>
              <Link
                to="/academics#admissions"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E6A935] hover:bg-[#d99b26] text-[#091B2C] font-bold text-sm sm:text-base shadow-lg transition"
              >
                {t(UI_TEXT.hero.ctaEnroll)}
              </Link>
            </div>
          </div>
        </div>

        {/* Left / Right Slide Controls */}
        <button
          type="button"
          onClick={handlePrevSlide}
          aria-label={t({ en: 'Previous photo', rw: 'Ifoto ibanza' })}
          className="hidden sm:flex items-center justify-center absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/65 text-white border border-white/20 opacity-0 group-hover:opacity-100 transition"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={handleNextSlide}
          aria-label={t({ en: 'Next photo', rw: 'Ifoto ikurikira' })}
          className="hidden sm:flex items-center justify-center absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/65 text-white border border-white/20 opacity-0 group-hover:opacity-100 transition"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Bottom-Center Slide Dots */}
        <div
          className="absolute bottom-12 sm:bottom-14 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2"
          role="tablist"
          aria-label={t({ en: 'Campus slideshow', rw: 'Amafoto y’ikigo' })}
        >
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Slide ${idx + 1}`}
              aria-selected={activeSlide === idx}
              className={`h-2 rounded-full transition-all ${
                activeSlide === idx
                  ? 'w-7 bg-[#E6A935]'
                  : 'w-2 bg-white/55 hover:bg-white/85'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. ANIMATED STATS COUNTERS (overlapping bottom edge of hero) */}
      <section className="relative -mt-8 sm:-mt-10 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200/90 p-5 sm:p-8">
          <div className="grid grid-cols-1 min-[380px]:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-[#1E6B52] text-xs font-bold uppercase tracking-wider">
                <Users className="w-4 h-4" />
                <span>{t(UI_TEXT.stats.students)}</span>
              </div>
              <p className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0F2942]">
                <AnimatedCounter target={SCHOOL_INFO.studentsTotal} />
              </p>
              <p className="text-xs text-slate-500">{t(UI_TEXT.stats.studentsDetail)}</p>
            </div>

            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-[#C8962E] text-xs font-bold uppercase tracking-wider">
                <Calendar className="w-4 h-4" />
                <span>{t(UI_TEXT.stats.years)}</span>
              </div>
              <p className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0F2942]">
                <AnimatedCounter target={SCHOOL_INFO.yearsActive} suffix="+" />
              </p>
              <p className="text-xs text-slate-500">{t(UI_TEXT.stats.yearsDetail)}</p>
            </div>

            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-[#0F2942] text-xs font-bold uppercase tracking-wider">
                <BookOpen className="w-4 h-4" />
                <span>{t(UI_TEXT.stats.pathways)}</span>
              </div>
              <p className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0F2942]">
                <AnimatedCounter target={2} />
              </p>
              <p className="text-xs text-slate-500">{t(UI_TEXT.stats.pathwaysDetail)}</p>
            </div>

            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-[#1E6B52] text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>{t(UI_TEXT.stats.classes)}</span>
              </div>
              <p className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0F2942]">
                <AnimatedCounter target={3} />
              </p>
              <p className="text-xs text-slate-500">{t(UI_TEXT.stats.classesDetail)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ACADEMIC PROGRAMS CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1E6B52]">
              {t(UI_TEXT.home.programsEyebrow)}
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#0F2942] mt-1">
              {t(UI_TEXT.home.programsTitle)}
            </h2>
            <p className="text-slate-600 mt-2 text-sm sm:text-base">
              {t(UI_TEXT.home.programsSubtitle)}
            </p>
          </div>
          <Link
            to="/academics"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#0F2942] hover:text-[#1E6B52] transition shrink-0"
          >
            {t(UI_TEXT.home.viewAllAcademics)}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ACADEMIC_PROGRAMS.map((prog) => {
            const topBorder =
              prog.accent === 'emerald'
                ? 'border-t-[#1E6B52]'
                : prog.accent === 'gold'
                ? 'border-t-[#C8962E]'
                : 'border-t-[#0F2942]';

            return (
              <article
                key={prog.id}
                className={`bg-white rounded-2xl border border-slate-200 border-t-4 ${topBorder} p-6 shadow-xs hover:shadow-md transition flex flex-col justify-between`}
              >
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-[#0F2942]">
                    {t(prog.badge)}
                  </span>
                  <h3 className="text-xl font-bold text-[#0F2942] mt-3">{t(prog.title)}</h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {t(prog.shortDesc)}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-xs sm:text-sm text-slate-700">
                    {t(prog.subjects).map((subj, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C8962E] shrink-0" />
                        <span>{subj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 space-y-3">
                  <p className="text-xs text-slate-500 leading-relaxed">{t(prog.cohortInfo)}</p>
                  <Link
                    to="/academics"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F2942] hover:text-[#1E6B52] transition"
                  >
                    {t(UI_TEXT.home.learnMore)}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-6 text-xs sm:text-sm text-slate-600 text-center">
          {t(UI_TEXT.home.sharedFeeNote)}
        </p>
      </section>

      {/* 4. LATEST NEWS & MILESTONES */}
      <section className="bg-white border-y border-slate-200/80 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#C8962E]">
                {t(UI_TEXT.home.newsEyebrow)}
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-[#0F2942] mt-1">
                {t(UI_TEXT.home.newsTitle)}
              </h2>
            </div>
            <Link
              to="/news"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0F2942] hover:text-[#1E6B52] transition"
            >
              {t(UI_TEXT.home.viewAllNews)}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {NEWS_ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="bg-[#FAF8F3] rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col"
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
                    <h3 className="text-lg font-bold text-[#0F2942] mt-3 leading-snug">
                      {t(article.title)}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 line-clamp-2">{t(article.excerpt)}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-200/70">
                    <Link
                      to={`/news/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E6B52] hover:text-[#0F2942] transition"
                    >
                      {t(UI_TEXT.home.readMore)}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DOCUMENTS & NOTICES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1E6B52]">
              {t(UI_TEXT.home.docsEyebrow)}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2942]">
              {t(UI_TEXT.home.docsTitle)}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {t({
                en: 'Access printable school information sheets, Learning Pathways summaries, admissions instructions, and the bilingual history of CNDC Ntarabana.',
                rw: 'Reba cyangwa usohore inyandiko z’ishuri zirimo gahunda ya Learning Pathways, amabwiriza yo kwiyandikisha, n’amateka ya CNDC Ntarabana.',
              })}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {SCHOOL_DOCUMENTS.map((doc) => (
              <div
                key={doc.id}
                className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 shadow-xs hover:border-[#0F2942]/40 transition"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="p-2.5 rounded-lg bg-[#0F2942]/8 text-[#0F2942] shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-sans font-bold text-slate-900 text-sm sm:text-base">
                      {t(doc.title)}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {t(doc.category)} · {t(doc.date)}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedDoc(doc)}
                  className="w-full sm:w-auto px-4 py-2 rounded-lg bg-[#0F2942] text-white text-xs sm:text-sm font-semibold hover:bg-[#163A5F] transition shrink-0 text-center"
                >
                  {t(UI_TEXT.home.viewDoc)}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. COMMUNITY VOICES & TESTIMONIALS */}
      <section className="bg-[#0F2942] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#D9A73E]">
                {t(UI_TEXT.home.voicesEyebrow)}
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-white mt-1">
                {t(UI_TEXT.home.voicesTitle)}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setReviewModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#D9A73E] text-[#091B2C] font-bold text-sm hover:bg-[#eab84f] transition shrink-0"
            >
              <MessageSquarePlus className="w-4 h-4" />
              {t(UI_TEXT.home.shareReview)}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-white/8 border border-white/15 p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Quote className="w-6 h-6 text-[#D9A73E]" />
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < item.rating ? 'fill-[#D9A73E] text-[#D9A73E]' : 'text-white/25'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                    {t(item.quote)}
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-white/10">
                  {item.photoDataUrl ? (
                    <img
                      src={item.photoDataUrl}
                      alt={item.name}
                      className="w-10 h-10 rounded-full object-cover border border-[#D9A73E]"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-[#D9A73E] text-[#091B2C] font-bold flex items-center justify-center text-sm shrink-0">
                      {item.name.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <p className="font-semibold text-sm text-white">{item.name}</p>
                    <p className="text-xs text-slate-300">{t(item.role)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DocumentModal doc={selectedDoc} onClose={() => setSelectedDoc(null)} />
      <ReviewModal
        open={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        onSubmitReview={handleAddReview}
      />
    </div>
  );
};
