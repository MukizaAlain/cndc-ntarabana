import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  FileText,
  GraduationCap,
  MapPin,
  MessageSquarePlus,
  Phone,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import {
  ACADEMIC_PROGRAMS,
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

  const handleAddReview = (newReview: ReviewItem) => {
    setReviews((prev) => [newReview, ...prev]);
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#091B2C] via-[#0F2942] to-[#164A41] text-white">
        {/* Subtle decorative background pattern */}
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          aria-hidden="true"
        >
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#D9A73E] blur-3xl" />
          <div className="absolute -bottom-32 -left-24 w-96 h-96 rounded-full bg-[#1E6B52] blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22 lg:py-26 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-3.5 py-1.5 text-xs font-bold tracking-wider uppercase text-[#FDE68A]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t(UI_TEXT.hero.eyebrow)}</span>
            </div>

            <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-[#D9A73E] font-semibold">
              {t(SCHOOL_INFO.valuesLine)}
            </p>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold leading-[1.12] tracking-tight text-white">
              {t(UI_TEXT.hero.title)}
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              {t(UI_TEXT.hero.subtitle)}
            </p>

            {/* Three Hero Action Buttons (Explore, Contact, Enroll/Admissions) */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/academics#admissions"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D9A73E] text-[#091B2C] font-bold text-sm sm:text-base shadow-lg hover:bg-[#eab84f] transition"
              >
                {t(UI_TEXT.hero.ctaEnroll)}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/12 border border-white/25 text-white font-semibold text-sm sm:text-base hover:bg-white/20 transition"
              >
                {t(UI_TEXT.hero.ctaExplore)}
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-white/30 text-slate-100 font-semibold text-sm sm:text-base hover:bg-white/10 transition"
              >
                {t(UI_TEXT.hero.ctaContact)}
              </Link>
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#D9A73E]" />
                {t(SCHOOL_INFO.locationShort)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-[#D9A73E]" />
                {t(UI_TEXT.hero.badgeBoarding)}
              </span>
            </div>
          </div>

          {/* Right Hero Highlight Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-5 sm:p-6 shadow-2xl space-y-5">
              <PlaceholderMedia
                variant="campus"
                imageSrc="/images/classroom-exam.jpeg"
                imageAlt={t({
                  en: 'CNDC Ntarabana students studying and writing in class under teacher supervision',
                  rw: 'Abanyeshuri ba CNDC Ntarabana biga mu ishuri bayobowe n’umwarimu',
                })}
                aspectClass="aspect-[16/10]"
                label={t({
                  en: 'CNDC Ntarabana · Surge Illuminare',
                  rw: 'CNDC Ntarabana · Surge Illuminare',
                })}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                <div className="rounded-xl bg-white/10 p-3.5 border border-white/10">
                  <p className="text-[11px] uppercase tracking-wider text-[#FDE68A] font-semibold">
                    {t({ en: 'Head of School', rw: 'Umuyobozi w’Ishuri' })}
                  </p>
                  <p className="text-sm font-bold text-white mt-1">
                    {t({ en: SCHOOL_INFO.currentHead, rw: SCHOOL_INFO.currentHeadRw })}
                  </p>
                </div>
                <div className="rounded-xl bg-white/10 p-3.5 border border-white/10">
                  <p className="text-[11px] uppercase tracking-wider text-[#FDE68A] font-semibold">
                    {t({ en: 'Direct Line', rw: 'Telefoni y’Ishuri' })}
                  </p>
                  <a
                    href={SCHOOL_INFO.phoneHref}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-white hover:text-[#D9A73E] mt-1"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#D9A73E]" />
                    {SCHOOL_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ANIMATED STATS COUNTERS */}
      <section className="relative -mt-6 z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                  <p className="text-xs font-medium text-slate-500">{t(prog.feeNote)}</p>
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
