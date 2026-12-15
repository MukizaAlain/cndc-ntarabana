import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { SCHOOL_ADMINISTRATION } from '../data/schoolData';
import { useLanguage } from '../i18n/LanguageContext';

export const SchoolAdministration: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="administration"
      className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16"
    >
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs px-6 py-10 sm:px-10 sm:py-12">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1E6B52]">
            {t({ en: 'SCHOOL ADMINISTRATION', rw: 'UBUYOBOZI BW’ISHURI' })}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2942]">
            {t({
              en: 'Meet Our Administration Team',
              rw: 'Abayobozi Bashinzwe Imikorere ya Buri Munsi',
            })}
          </h2>
          <p className="text-sm text-slate-600">
            {t({
              en: 'Dedicated leaders guiding academics, student welfare, discipline, and administration at CNDC Ntarabana.',
              rw: 'Ikipe y’abayobozi bita ku myigire, imibereho y’abanyeshuri, ikinyabupfura n’imicungire y’ishuri.',
            })}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-y-10 gap-x-6">
          {SCHOOL_ADMINISTRATION.map((member, idx) => (
            <div
              key={member.id}
              className={`w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)] flex flex-col items-center text-center px-3 ${
                idx > 0 && idx < 4 ? 'lg:border-l lg:border-slate-200' : ''
              }`}
            >
              <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden border-[3px] border-[#0F2942] ring-4 ring-[#0F2942]/10 shadow-md bg-slate-100 shrink-0">
                <img
                  src={member.photoSrc}
                  alt={`${member.name} — ${t(member.role)}`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <h3 className="font-sans text-base sm:text-lg font-bold text-[#0F2942] mt-4">
                {member.name}
              </h3>
              <p className="text-xs font-bold uppercase tracking-wider text-[#1E6B52] mt-0.5">
                {t(member.role)}
              </p>

              <div className="mt-3 space-y-1 text-xs sm:text-sm">
                <a
                  href={`mailto:${member.email}`}
                  className="inline-flex items-center justify-center gap-1.5 text-[#1E4B7A] hover:underline break-all"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0 text-[#C8962E]" />
                  <span>{member.email}</span>
                </a>
                <div>
                  <a
                    href={member.phoneHref}
                    className="inline-flex items-center justify-center gap-1.5 font-semibold text-slate-700 hover:text-[#0F2942]"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0 text-[#1E6B52]" />
                    <span>{member.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
