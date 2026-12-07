import React from 'react';
import { Award, Cross, Shield, Users } from 'lucide-react';
import { PRIEST_LEADERS, SCHOOL_INFO } from '../data/schoolData';
import { useLanguage } from '../i18n/LanguageContext';

export const StaffPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="pb-20">
      <section className="bg-[#0F2942] text-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D9A73E]">
            {t({ en: 'GOVERNANCE & STEWARDSHIP', rw: 'UBUYOBOZI BW’ISHURI' })}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
            {t({ en: 'School Leadership & Team', rw: 'Abayobozi n’Abakozi b’Ishuri' })}
          </h1>
          <p className="text-slate-200 max-w-3xl text-base sm:text-lg">
            {t({
              en: 'Founded by the Diocese of Kabgayi, CNDC Ntarabana has been led continuously by priests appointed to nurture knowledge, discipline, and Christian values.',
              rw: 'Nk’ishuri ryashinzwe na Diyosezi ya Kabgayi, CNDC Ntarabana yayobowe n’abapadiri kuva mu 2009 kugeza uyu munsi.',
            })}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-12">
        {/* Current Head Highlight */}
        <div className="bg-white rounded-2xl border border-amber-300/80 shadow-md p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#0F2942] text-[#D9A73E] flex items-center justify-center shrink-0">
              <Cross className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FAF8F3] border border-amber-300 text-[#0F2942]">
                {t({ en: 'Current Head of School · 2026–Present', rw: 'Umuyobozi w’Ishuri · 2026–Kugeza ubu' })}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2942] mt-2">
                {t({ en: SCHOOL_INFO.currentHead, rw: SCHOOL_INFO.currentHeadRw })}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-1.5 max-w-2xl">
                {t({
                  en: 'Appointed by the Diocese of Kabgayi to guide Collège Notre Dame Consolatrice de Ntarabana in academic excellence, discipline, and partnership with parents and the Government of Rwanda.',
                  rw: 'Umuyobozi wa CNDC Ntarabana muri iki gihe, uteza imbere imyigire, ikinyabupfura, uburere bwa gikirisitu n’ubufatanye n’ababyeyi na Leta.',
                })}
              </p>
            </div>
          </div>
          <a
            href={SCHOOL_INFO.phoneHref}
            className="w-full md:w-auto text-center px-5 py-3 rounded-xl bg-[#0F2942] text-white font-semibold text-sm hover:bg-[#163A5F] transition shrink-0"
          >
            {SCHOOL_INFO.phoneDisplay}
          </a>
        </div>

        {/* Chronological Roster of Priests */}
        <div>
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2942]">
              {t({
                en: 'Priests Who Have Led CNDC Ntarabana (2009–Present)',
                rw: 'Abapadiri Bayoboye CNDC Ntarabana (2009–Kugeza ubu)',
              })}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              {t({
                en: 'Each leader contributed to academic quality, discipline, Christian values, stakeholder collaboration, and campus growth.',
                rw: 'Buri muyobozi yagize uruhare mu iterambere ry’imyigire, discipline, indangagaciro za gikirisitu no kwagura inyubako z’ishuri.',
              })}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRIEST_LEADERS.map((leader, idx) => (
              <div
                key={idx}
                className={`rounded-2xl border p-6 shadow-xs transition ${
                  leader.isCurrent
                    ? 'bg-[#0F2942] text-white border-[#0F2942]'
                    : 'bg-white text-slate-800 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                      leader.isCurrent
                        ? 'bg-[#D9A73E] text-[#091B2C]'
                        : 'bg-slate-100 text-[#1E6B52]'
                    }`}
                  >
                    {t(leader.period)}
                  </span>
                  <Award
                    className={`w-5 h-5 ${leader.isCurrent ? 'text-[#D9A73E]' : 'text-slate-300'}`}
                  />
                </div>
                <h3
                  className={`text-xl font-bold ${
                    leader.isCurrent ? 'text-white' : 'text-[#0F2942]'
                  }`}
                >
                  {leader.name}
                </h3>
                <p
                  className={`text-sm mt-2 leading-relaxed ${
                    leader.isCurrent ? 'text-slate-200' : 'text-slate-600'
                  }`}
                >
                  {t(leader.title)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Collaborative School Community */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E6B52]">
              <Users className="w-4 h-4" />
              <span>{t({ en: 'Teaching & Support Staff', rw: 'Abarezi n’Abandi Bakozi' })}</span>
            </div>
            <h3 className="text-xl font-bold text-[#0F2942]">
              {t({
                en: 'Dedicated Science Educators & Pastoral Team',
                rw: 'Abarezi n’Abakozi Bafasha mu Burere',
              })}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {t({
                en: 'Under the Government-Aided partnership between the Diocese of Kabgayi and the Ministry of Education / REB, qualified teachers and boarding staff guide our 476 students every day across S4, S5, and S6.',
                rw: 'Ku bufatanye bwa Diyosezi ya Kabgayi na Leta y’u Rwanda (REB), abarezi n’abandi bakozi b’ishuri bita ku myigire n’uburere bw’abanyeshuri 476 mu myaka ya S4, S5 na S6.',
              })}
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C8962E]">
              <Shield className="w-4 h-4" />
              <span>{t({ en: 'Community Partnership', rw: 'Ubufatanye' })}</span>
            </div>
            <h3 className="text-xl font-bold text-[#0F2942]">
              {t({
                en: 'Diocese, State, Parents & Alumni',
                rw: 'Diyosezi, Leta, Ababyeyi n’Abanyuze mu Ishuri',
              })}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {t({
                en: 'CNDC Ntarabana thrives on close collaboration between the Diocese of Kabgayi, government authorities, parents, alumni, and partners committed to forming capable, upright citizens.',
                rw: 'Amateka ya CNDC Ntarabana ni urugendo ruhuriweho na Diyosezi, Leta, abayobozi, abarezi, ababyeyi, abanyeshuri, abahanyuze n’abafatanyabikorwa.',
              })}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
