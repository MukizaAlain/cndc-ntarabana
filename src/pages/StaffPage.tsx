import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Shield, Users } from 'lucide-react';
import { CURRENT_HEAD_LEADER, PAST_PRIEST_LEADERS, SCHOOL_INFO } from '../data/schoolData';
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
            <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-[#0F2942] ring-4 ring-[#D9A73E]/25 bg-slate-100 shrink-0">
              <img
                src="/images/admin/andrew-mbarushimana.jpg"
                alt={t({ en: SCHOOL_INFO.currentHead, rw: SCHOOL_INFO.currentHeadRw })}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FAF8F3] border border-amber-300 text-[#0F2942]">
                {t({ en: 'Current Head of School · ', rw: 'Umuyobozi w’Ishuri · ' })}
                {t(CURRENT_HEAD_LEADER.period)}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2942] mt-2">
                {t({ en: SCHOOL_INFO.currentHead, rw: SCHOOL_INFO.currentHeadRw })}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-1.5 max-w-2xl">
                {t(CURRENT_HEAD_LEADER.roleNote)}
              </p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 w-full md:w-auto shrink-0">
            <a
              href={SCHOOL_INFO.phoneHref}
              className="text-center px-5 py-2.5 rounded-xl bg-[#0F2942] text-white font-semibold text-sm hover:bg-[#163A5F] transition"
            >
              {SCHOOL_INFO.phoneDisplay}
            </a>
            <Link
              to="/about#administration"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-[#0F2942] hover:bg-slate-50 transition"
            >
              {t({ en: 'Full Administration Team', rw: 'Ubuyobozi Bwose' })}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Chronological Roster of Past Principals */}
        <div>
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2942]">
              {t({
                en: 'Former Principals (2009–2026)',
                rw: 'Abapadiri Bayoboye Ishuri Mbere (2009–2026)',
              })}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              {t({
                en: 'Successive leaders appointed by the Diocese of Kabgayi who built the school’s academic, moral, and physical foundations.',
                rw: 'Abayobozi bakurikiranye mu kubaka umusingi w’ubumenyi, ikinyabupfura n’inyubako z’ishuri.',
              })}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PAST_PRIEST_LEADERS.map((leader, idx) => (
              <div
                key={idx}
                className="rounded-2xl border p-6 shadow-xs transition bg-white text-slate-800 border-slate-200"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-[#1E6B52]">
                    {t(leader.period)}
                  </span>
                  <Award className="w-5 h-5 text-slate-300" />
                </div>
                <h3 className="text-xl font-bold text-[#0F2942]">{leader.name}</h3>
                <p className="text-sm mt-2 leading-relaxed text-slate-600">{t(leader.roleNote)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pastoral & Leadership Moments */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="relative rounded-2xl overflow-hidden aspect-[16/10] shadow-xs bg-slate-900">
            <img
              src="/images/gallery/faith-mass.jpeg"
              alt={t({ en: 'Priests celebrating Holy Mass at CNDC Ntarabana', rw: 'Abapadiri batura igitambo cya Misa' })}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-black/60 text-white text-xs font-semibold">
              {t({ en: 'Diocesan Ministry', rw: 'Iyogezabutumwa' })}
            </span>
          </div>
          <div className="relative rounded-2xl overflow-hidden aspect-[16/10] shadow-xs bg-slate-900">
            <img
              src="/images/gallery/staff-awards1.jpeg"
              alt={t({ en: 'School priests and staff recognizing achievement', rw: 'Abapadiri n’abarezi mu birori by’ishuri' })}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-black/60 text-white text-xs font-semibold">
              {t({ en: 'Leadership & Educators', rw: 'Ubuyobozi n’Abarezi' })}
            </span>
          </div>
          <div className="relative rounded-2xl overflow-hidden aspect-[16/10] shadow-xs bg-slate-900">
            <img
              src="/images/gallery/campus-chapel.jpeg"
              alt={t({ en: 'CNDC Ntarabana chapel and academic blocks', rw: 'Kiliziya ya CNDC Ntarabana' })}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-black/60 text-white text-xs font-semibold">
              {t({ en: 'School Chapel', rw: 'Kiliziya y’Ishuri' })}
            </span>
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
