import React from 'react';
import { X, Printer, FileText } from 'lucide-react';
import { SCHOOL_INFO, type SchoolDocument } from '../data/schoolData';
import { useLanguage } from '../i18n/LanguageContext';

interface DocumentModalProps {
  doc: SchoolDocument | null;
  onClose: () => void;
}

export const DocumentModal: React.FC<DocumentModalProps> = ({ doc, onClose }) => {
  const { t } = useLanguage();
  if (!doc) return null;

  const sections = t(doc.sections);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="doc-modal-title"
    >
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[88vh] flex flex-col overflow-hidden border border-slate-200">
        <div className="flex items-start justify-between gap-4 px-6 py-5 bg-[#0F2942] text-white">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-white/10 text-[#D9A73E] shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider text-[#D9A73E] font-semibold">
                {t(doc.category)} · {t(doc.date)}
              </span>
              <h3 id="doc-modal-title" className="text-lg sm:text-xl font-bold mt-0.5 text-white">
                {t(doc.title)}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition"
            aria-label={t({ en: 'Close document', rw: 'Funga inyandiko' })}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5 text-slate-700">
          <div className="rounded-xl bg-[#FAF8F3] border border-amber-200/70 p-4 text-sm">
            <p className="font-semibold text-[#0F2942]">{SCHOOL_INFO.fullName}</p>
            <p className="text-slate-600 mt-0.5">{t(SCHOOL_INFO.location)} · {SCHOOL_INFO.phoneDisplay}</p>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-slate-600">{t(doc.summary)}</p>

          <div className="space-y-4">
            {sections.map((sec, idx) => (
              <div key={idx} className="border-t border-slate-100 pt-4">
                <h4 className="font-sans font-bold text-[#0F2942] text-sm uppercase tracking-wide mb-2">
                  {sec.heading}
                </h4>
                <ul className="space-y-1.5 text-sm leading-relaxed list-disc pl-5">
                  {sec.points.map((pt, pIdx) => (
                    <li key={pIdx}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-3 no-print">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-100 transition"
          >
            <Printer className="w-4 h-4" />
            {t({ en: 'Print / Save PDF', rw: 'Sohora / Bika PDF' })}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-[#0F2942] text-white text-sm font-semibold hover:bg-[#163A5F] transition"
          >
            {t({ en: 'Close', rw: 'Funga' })}
          </button>
        </div>
      </div>
    </div>
  );
};
