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

              <div className="mt-6 pt-4 border-t border-slate-100 space-y-2">
                <p className="text-xs text-slate-600 leading-relaxed">{t(prog.cohortInfo)}</p>
                <p className="text-xs font-semibold text-[#0F2942]">{t(prog.feeNote)}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Academic Evolution Overview */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E6B52]">
              <Layers className="w-4 h-4" />
              <span>{t({ en: 'Curriculum Transition (2009–2027)', rw: 'Imiterere y’Amashami (2009–2027)' })}</span>
            </div>
            <h2 className="text-2xl font-bold text-[#0F2942]">
              {t({
                en: 'From MPG, MEG & MCB to Rwanda’s Learning Pathways',
                rw: 'Kuva kuri MPG, MEG na MCB kugera kuri Learning Pathways',
              })}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {t({
                en: 'CNDC Ntarabana launched with MPG in 2009, added MEG in 2018, and introduced MCB in 2022. Under Rwanda’s 2025/2026 national Learning Pathways reform, students now study Maths & Science Stream One or Stream Two in S4 and S5, while S6 completes the established MPG, MEG, and MCB cohorts in 2026/2027.',
                rw: 'CNDC Ntarabana yatangiranye na MPG mu 2009, yongeraho MEG mu 2018, na MCB mu 2022. Muri gahunda nshya ya Learning Pathways yatangiye mu 2025/2026, abanyeshuri ba S4 na S5 biga Maths & Science (Stream I na Stream II), mu gihe aba S6 basoza MPG, MEG na MCB muri 2026/2027.',
              })}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl bg-[#FAF8F3] border border-slate-200 p-4">
              <p className="text-xs font-bold text-slate-500 uppercase">S4 & S5 (2026/2027)</p>
              <p className="font-heading text-lg font-bold text-[#0F2942] mt-1">
                {t({ en: 'Learning Pathways', rw: 'Learning Pathways' })}
              </p>
              <p className="text-xs text-slate-600 mt-1">Stream I & Stream II</p>
            </div>
            <div className="rounded-xl bg-[#FAF8F3] border border-slate-200 p-4">
              <p className="text-xs font-bold text-slate-500 uppercase">S6 (2026/2027)</p>
              <p className="font-heading text-lg font-bold text-[#0F2942] mt-1">
                MPG · MEG · MCB
              </p>
              <p className="text-xs text-slate-600 mt-1">
                {t({ en: 'Final Legacy Cohort', rw: 'Icyiciro cyo Gusoza' })}
              </p>
            </div>
            <div className="rounded-xl bg-[#FAF8F3] border border-slate-200 p-4 sm:col-span-2">
              <p className="text-xs font-bold text-slate-500 uppercase">
                {t({ en: 'Student Body Composition', rw: 'Umubare w’Abanyeshuri' })}
              </p>
              <p className="text-sm font-semibold text-[#0F2942] mt-1">
                {t({
                  en: '476 Boarding Students: 252 Girls & 224 Boys (Mixed School)',
                  rw: 'Abanyeshuri 476 biga baba mu kigo: Abakobwa 252 n’Abahungu 224',
                })}
              </p>
            </div>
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
