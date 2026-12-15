import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Cross, GraduationCap, Users } from 'lucide-react';
import { HISTORY_SECTIONS } from '../data/schoolData';
import { useLanguage } from '../i18n/LanguageContext';
import { SchoolAdministration } from '../components/SchoolAdministration';

export const AboutPage: React.FC = () => {
  const { t } = useLanguage();

  const milestones = [
    {
      year: 'Feb 2, 2009',
      rwYear: '2 Gashyantare 2009',
      text: {
        en: 'Official founding (120 students · MPG).',
        rw: 'Ishingwa ry’ishuri (abanyeshuri 120 · MPG).',
      },
    },
    {
      year: 'Feb 3, 2010',
      rwYear: '3 Gashyantare 2010',
      text: {
        en: 'Government-aided agreement signed.',
        rw: 'Amasezerano y’ubufatanye na Leta.',
      },
    },
    {
      year: '2018 & 2022',
      rwYear: '2018 & 2022',
      text: {
        en: 'MEG (2018) and MCB (2022) launched.',
        rw: 'Hatangijwe MEG (2018) na MCB (2022).',
      },
    },
    {
      year: '2025/2026',
      rwYear: '2025/2026',
      text: {
        en: 'Learning Pathways (Stream I & II) introduced.',
        rw: 'Hatangijwe Learning Pathways (Stream I & II).',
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

      {/* Core Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-md">
          <GraduationCap className="w-6 h-6 text-[#1E6B52] mb-3" />
          <h2 className="text-lg font-bold text-[#0F2942]">
            {t({ en: 'Knowledge · Ubumenyi', rw: 'Ubumenyi (Knowledge)' })}
          </h2>
          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
            {t({
              en: 'Rigorous Advanced Level instruction in mathematics, physical and life sciences, geography, and economics.',
              rw: 'Imyigire ifite ireme mu mibare, siyansi, ubumenyi bw’isi n’ubukungu mu cyiciro cya kabiri.',
            })}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-md">
          <Users className="w-6 h-6 text-[#0F2942] mb-3" />
          <h2 className="text-lg font-bold text-[#0F2942]">
            {t({ en: 'Discipline · Uburere', rw: 'Uburere (Discipline)' })}
          </h2>
          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
            {t({
              en: 'Consistent personal responsibility, mutual respect, and structured boarding habits that prepare students for life.',
              rw: 'Ikinyabupfura, ubwubahane n’imikorere myiza mu kigo bitegura umunyeshuri mu buzima.',
            })}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-md">
          <Cross className="w-6 h-6 text-[#C8962E] mb-3" />
          <h2 className="text-lg font-bold text-[#0F2942]">
            {t({ en: 'Faith · Ukwemera', rw: 'Ukwemera (Faith)' })}
          </h2>
          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
            {t({
              en: 'Catholic moral values and spiritual formation rooted in the mission of the Diocese of Kabgayi.',
              rw: 'Indangagaciro za gikirisitu n’uburere bw’umutima bishingiye ku butumwa bwa Diyosezi ya Kabgayi.',
            })}
          </p>
        </div>
      </section>

      {/* Narrative History + Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-8">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="relative rounded-2xl overflow-hidden aspect-[16/10] shadow-xs bg-slate-900">
              <img
                src="/images/gallery/campus-courtyard.jpeg"
                alt={t({
                  en: 'CNDC Ntarabana courtyard and Marian grotto',
                  rw: 'Ikigo cya CNDC Ntarabana n’ingoro ya Bikira Mariya',
                })}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-black/60 text-white text-xs font-semibold">
                {t({ en: 'Campus & Marian Shrine', rw: 'Ikigo & Ingoro ya Bikira Mariya' })}
              </span>
            </div>
            <div className="relative rounded-2xl overflow-hidden aspect-[16/10] shadow-xs bg-slate-900">
              <img
                src="/images/gallery/students-assembly-white.jpeg"
                alt={t({
                  en: 'CNDC Ntarabana students assembled on campus',
                  rw: 'Abanyeshuri ba CNDC Ntarabana bateraniye mu kigo',
                })}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-black/60 text-white text-xs font-semibold">
                {t({ en: 'Student Community', rw: 'Umuryango w’Abanyeshuri' })}
              </span>
            </div>
          </div>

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

      {/* School Administration Team */}
      <SchoolAdministration />
    </div>
  );
};
