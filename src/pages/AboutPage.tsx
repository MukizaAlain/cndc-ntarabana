import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Cross, GraduationCap, Users } from 'lucide-react';
import { HISTORY_SECTIONS, SCHOOL_INFO } from '../data/schoolData';
import { useLanguage } from '../i18n/LanguageContext';

export const AboutPage: React.FC = () => {
  const { t } = useLanguage();

  const milestones = [
    {
      year: 'Feb 2, 2009',
      rwYear: '2 Gashyantare 2009',
      text: {
        en: 'Officially opened by the Diocese of Kabgayi with 120 students and the MPG combination.',
        rw: 'Ishuri ryatangiye gukora ku mugaragaro riyobowe na Diyosezi ya Kabgayi rifite abanyeshuri 120 n’ishami rya MPG.',
      },
    },
    {
      year: 'Feb 3, 2010',
      rwYear: '3 Gashyantare 2010',
      text: {
        en: 'Became a Government-Aided school by contract to strengthen educational quality and capacity.',
        rw: 'Ryabaye ishuri rifashwa na Leta ku bw’amasezerano mu rwego rwo kongera ireme ry’uburezi n’ubushobozi.',
      },
    },
    {
      year: '2018 & 2022',
      rwYear: '2018 & 2022',
      text: {
        en: 'Expanded academic combinations with MEG (2018) and MCB (2022).',
        rw: 'Ryaguye amashami ritangiza MEG (2018) na MCB (2022).',
      },
    },
    {
      year: '2025/2026 – 2026/2027',
      rwYear: '2025/2026 – 2026/2027',
      text: {
        en: 'Adopted Maths & Science Learning Pathways (Stream I & II), serving 476 students under Father André Mbarushimana.',
        rw: 'Hatangiye Learning Pathways (Stream I & II), ubu ishuri rirera abanyeshuri 476 riyobowe na Padiri André Mbarushimana.',
      },
    },
  ];

  return (
    <div className="pb-20">
      {/* Page Hero */}
      <section className="bg-[#0F2942] text-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D9A73E]">
            {t({ en: 'HISTORY, MISSION & HERITAGE', rw: 'AMATEKA, ICYEREKEZO N’INDANGAGACIRO' })}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
            {t({
              en: 'About CNDC Ntarabana',
              rw: 'Amateka y’Ishuri rya CNDC Ntarabana',
            })}
          </h1>
          <p className="text-slate-200 max-w-3xl text-base sm:text-lg">
            {t({
              en: 'Founded by the Diocese of Kabgayi on February 2, 2009 and partnered with the Government of Rwanda since February 3, 2010.',
              rw: 'Ishuri rya Diyosezi ya Kabgayi ryatangiye ku wa 2 Gashyantare 2009 rikaba rifatanya na Leta kuva ku wa 3 Gashyantare 2010.',
            })}
          </p>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-md">
          <Cross className="w-6 h-6 text-[#C8962E] mb-3" />
          <h2 className="text-lg font-bold text-[#0F2942]">
            {t({ en: 'Catholic Identity & Diocese', rw: 'Ishuri rya Diyosezi ya Kabgayi' })}
          </h2>
          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
            {t({
              en: 'Owned by the Catholic Church (Diocese of Kabgayi) and continuously led by priests since 2009.',
              rw: 'Ryashinzwe kandi riyoborwa n’abapadiri ba Diyosezi ya Kabgayi kuva mu mwaka wa 2009.',
            })}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-md">
          <GraduationCap className="w-6 h-6 text-[#1E6B52] mb-3" />
          <h2 className="text-lg font-bold text-[#0F2942]">
            {t({ en: 'Vision & Mission', rw: 'Icyerekezo n’Intego' })}
          </h2>
          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
            {t({
              en: 'To provide sound upbringing and solid knowledge so the school shines and illuminates in learning, discipline, and development.',
              rw: 'Gutanga uburere n’ubumenyi buhamye, duharanira ko ishuri ribengerana kandi rikamurika mu bumenyi, uburere n’iterambere.',
            })}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-md">
          <Users className="w-6 h-6 text-[#0F2942] mb-3" />
          <h2 className="text-lg font-bold text-[#0F2942]">
            {t({ en: '476 Mixed Boarding Students', rw: 'Abanyeshuri 476 (Icumbi)' })}
          </h2>
          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
            {t({
              en: `Grown from ${SCHOOL_INFO.studentsInitial} students in 2009 to ${SCHOOL_INFO.studentsTotal} students today (${SCHOOL_INFO.studentsGirls} girls and ${SCHOOL_INFO.studentsBoys} boys).`,
              rw: `Ryavuye ku bana ${SCHOOL_INFO.studentsInitial} mu 2009 ubu rirera abanyeshuri ${SCHOOL_INFO.studentsTotal} (abakobwa ${SCHOOL_INFO.studentsGirls} n’abahungu ${SCHOOL_INFO.studentsBoys}).`,
            })}
          </p>
        </div>
      </section>

      {/* Narrative History + Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-10">
          <article className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
            <h2 className="text-2xl font-bold text-[#0F2942]">
              {t(HISTORY_SECTIONS.introTitle)}
            </h2>
            {t(HISTORY_SECTIONS.introParagraphs).map((p, idx) => (
              <p key={idx} className="text-slate-700 leading-relaxed">
                {p}
              </p>
            ))}
          </article>

          <article className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
            <h2 className="text-2xl font-bold text-[#0F2942]">
              {t(HISTORY_SECTIONS.academicEvolutionTitle)}
            </h2>
            {t(HISTORY_SECTIONS.academicEvolutionParagraphs).map((p, idx) => (
              <p key={idx} className="text-slate-700 leading-relaxed">
                {p}
              </p>
            ))}
          </article>

          <article className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
            <h2 className="text-2xl font-bold text-[#0F2942]">
              {t(HISTORY_SECTIONS.conclusionTitle)}
            </h2>
            {t(HISTORY_SECTIONS.conclusionParagraphs).map((p, idx) => (
              <p key={idx} className="text-slate-700 leading-relaxed">
                {p}
              </p>
            ))}
          </article>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h3 className="text-xl font-bold text-[#0F2942] mb-5 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#C8962E]" />
              {t({ en: 'Key Milestones', rw: 'Ibihe by’Ingenzi' })}
            </h3>
            <div className="space-y-5 border-l-2 border-[#0F2942]/20 pl-4">
              {milestones.map((m, i) => (
                <div key={i} className="relative">
                  <span className="absolute -left-[23px] top-1 w-3 h-3 rounded-full bg-[#C8962E] border-2 border-white" />
                  <p className="text-xs font-bold uppercase tracking-wider text-[#1E6B52]">
                    {t({ en: m.year, rw: m.rwYear })}
                  </p>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">{t(m.text)}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#0F2942] text-white rounded-2xl p-6 space-y-4">
            <h3 className="text-xl font-bold text-white">
              {t({ en: 'Priestly Leadership (2009–Present)', rw: 'Abapadiri Bayoboye Ishuri' })}
            </h3>
            <p className="text-sm text-slate-200">
              {t({
                en: 'Meet the six Diocese of Kabgayi priests who have stewarded CNDC Ntarabana from 2009 to Father André Mbarushimana today.',
                rw: 'Menya abapadiri batandatu ba Diyosezi ya Kabgayi bayoboye CNDC Ntarabana kuva mu 2009 kugeza kuri Padiri André Mbarushimana.',
              })}
            </p>
            <Link
              to="/staff"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D9A73E] text-[#091B2C] font-bold text-sm hover:bg-[#eab84f] transition"
            >
              {t({ en: 'View Leadership Lineage', rw: 'Reba Urutonde rw’Abayobozi' })}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </aside>
      </section>
    </div>
  );
};
