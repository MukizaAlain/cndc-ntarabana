import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Phone, ArrowRight, Layers, Compass } from 'lucide-react';
import { ACADEMIC_PROGRAMS, SCHOOL_INFO } from '../data/schoolData';
import { useLanguage } from '../i18n/LanguageContext';

export const AcademicsPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="pb-20">
      <section className="bg-[#0F2942] text-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D9A73E]">
            {t({ en: 'ADVANCED LEVEL · S4, S5 & S6', rw: 'ICYICIRO CYA KABIRI · S4, S5 & S6' })}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
            {t({
              en: 'Academics & Learning Pathways',
              rw: 'Amasomo n’Amashami (Learning Pathways)',
            })}
          </h1>
          <p className="text-slate-200 max-w-3xl text-base sm:text-lg">
            {t({
              en: 'Dedicated exclusively to Upper Secondary (Advanced Level) education in Rongi Sector, Muhanga District, with a strong scientific and quantitative tradition.',
              rw: 'CNDC Ntarabana itanga amasomo yo mu cyiciro cya kabiri cy’amashuri yisumbuye (S4, S5 na S6) mu bijyanye n’imibare, siyansi n’ubumenyi rusange.',
            })}
          </p>
        </div>
      </section>

      {/* Current Pathways & Legacy Combinations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {ACADEMIC_PROGRAMS.map((prog) => (
            <article
              key={prog.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs flex flex-col justify-between"
            >
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#FAF8F3] border border-amber-200 text-[#0F2942]">
                  {t(prog.badge)}
                </span>
                <h2 className="text-2xl font-bold text-[#0F2942] mt-4">{t(prog.title)}</h2>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{t(prog.shortDesc)}</p>

                <div className="mt-5">
                  <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                    {t({ en: 'Core Subjects', rw: 'Amasomo y’Ingenzi' })}
                  </h3>
                  <ul className="space-y-2">
                    {t(prog.subjects).map((subj, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-slate-800 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-[#1E6B52] shrink-0 mt-0.5" />
                        <span>{subj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <p className="text-xs text-slate-600 leading-relaxed">{t(prog.cohortInfo)}</p>
              </div>
            </article>
          ))}
        </div>

        {/* 2026/2027 Class & Cohort Matrix */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E6B52]">
            <Layers className="w-4 h-4" />
            <span>{t({ en: '2026/2027 Class Breakdown', rw: 'Imiterere y’Imyaka muri 2026/2027' })}</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl bg-[#FAF8F3] border border-slate-200 p-4">
              <p className="text-xs font-bold text-[#1E6B52] uppercase">Senior 4 (S4)</p>
              <p className="font-heading text-lg font-bold text-[#0F2942] mt-1">
                {t({ en: 'Learning Pathways', rw: 'Learning Pathways' })}
              </p>
              <p className="text-xs text-slate-600 mt-1">
                {t({ en: 'Maths & Science Stream I and Stream II', rw: 'Maths & Science Stream I na Stream II' })}
              </p>
            </div>
            <div className="rounded-xl bg-[#FAF8F3] border border-slate-200 p-4">
              <p className="text-xs font-bold text-[#1E6B52] uppercase">Senior 5 (S5)</p>
              <p className="font-heading text-lg font-bold text-[#0F2942] mt-1">
                {t({ en: 'Learning Pathways', rw: 'Learning Pathways' })}
              </p>
              <p className="text-xs text-slate-600 mt-1">
                {t({ en: '2025/2026 pioneering pathway cohort', rw: 'Icyiciro cyatangije gahunda ya 2025/2026' })}
              </p>
            </div>
            <div className="rounded-xl bg-[#FAF8F3] border border-slate-200 p-4">
              <p className="text-xs font-bold text-[#C8962E] uppercase">Senior 6 (S6)</p>
              <p className="font-heading text-lg font-bold text-[#0F2942] mt-1">
                MPG · MEG · MCB
              </p>
              <p className="text-xs text-slate-600 mt-1">
                {t({ en: 'Final national exam cohort for legacy combinations', rw: 'Icyiciro cya nyuma gisoza izi combinations' })}
              </p>
            </div>
          </div>
        </div>

        {/* Science Laboratories Visual Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="relative rounded-2xl overflow-hidden aspect-[16/10] shadow-xs bg-slate-900">
            <img
              src="/images/hero/slide-3-lab.jpeg"
              alt={t({ en: 'Students conducting biology microscope work', rw: 'Abanyeshuri bakoresha mikorosikopi' })}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-black/60 text-white text-xs font-semibold">
              {t({ en: 'Biology Lab', rw: 'Laboratwari y’Ibinyabuzima' })}
            </span>
          </div>
          <div className="relative rounded-2xl overflow-hidden aspect-[16/10] shadow-xs bg-slate-900">
            <img
              src="/images/gallery/lab-chem1.jpeg"
              alt={t({ en: 'Students performing chemistry experiments', rw: 'Abanyeshuri mu mikoro y’ubutabire' })}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-black/60 text-white text-xs font-semibold">
              {t({ en: 'Chemistry Practicals', rw: 'Imyitozo y’Ubutabire' })}
            </span>
          </div>
          <div className="relative rounded-2xl overflow-hidden aspect-[16/10] shadow-xs bg-slate-900">
            <img
              src="/images/gallery/lab-room.jpeg"
              alt={t({ en: 'Laboratory glassware and workbenches', rw: 'Ibikoresho byo muri laboratwari' })}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-black/60 text-white text-xs font-semibold">
              {t({ en: 'Science Apparatus', rw: 'Ibikoresho bya Siyansi' })}
            </span>
          </div>
        </div>

        {/* Admissions & Fees Section (#admissions) */}
        <div
          id="admissions"
          className="scroll-mt-24 rounded-2xl bg-gradient-to-br from-[#0F2942] to-[#163A5F] text-white p-6 sm:p-10 shadow-lg"
        >
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FDE68A]">
                <Compass className="w-4 h-4" />
                <span>{t({ en: 'ADMISSIONS & SCHOOL FEES', rw: 'KWIYANDIKISHA N’AMAFARANGA Y’ISHURI' })}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                {t({
                  en: 'Admissions & Government-Aided Boarding Inquiries',
                  rw: 'Uko Wakwiyandikisha no Kumenya Amafaranga y’Ishuri',
                })}
              </h2>
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                {t({
                  en: 'As a Catholic, government-aided mixed boarding Advanced Level school, admissions follow Rwanda national placement and school transfer guidelines for Senior 4, Senior 5, and Senior 6. For official per-term boarding fee schedules and seat availability in Maths & Science Stream I or Stream II, please contact the School Administration directly.',
                  rw: 'Nk’ishuri rya Kiliziya Gatolika rifatanya na Leta ryakira abahungu n’abakobwa biga baba mu kigo (S4–S6), kwakirwa bikurikiza amabwiriza y’igihugu yo gushyira abanyeshuri mu mashuri yisumbuye cyangwa kwimura ikigo. Ku bijyanye n’amafaranga y’igihembwe n’imyanya ihari muri Stream I cyangwa Stream II, hamagara ubuyobozi bw’ishuri.',
                })}
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3">
              <a
                href={SCHOOL_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#D9A73E] text-[#091B2C] font-bold text-sm hover:bg-[#eab84f] transition"
              >
                <Phone className="w-4 h-4" />
                {t({ en: `Call ${SCHOOL_INFO.phoneDisplay}`, rw: `Hamagara ${SCHOOL_INFO.phoneDisplay}` })}
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/12 border border-white/25 text-white font-semibold text-sm hover:bg-white/20 transition"
              >
                {t({ en: 'Send Admission Inquiry', rw: 'Ohereza Ubutumwa bwo Kwiyandikisha' })}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
