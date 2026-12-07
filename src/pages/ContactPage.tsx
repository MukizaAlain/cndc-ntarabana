import React, { useState } from 'react';
import { CheckCircle2, Clock, Cross, MapPin, Phone, Send } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';
import { useLanguage } from '../i18n/LanguageContext';

export const ContactPage: React.FC = () => {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    topic: 'admissions',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="pb-20">
      <section className="bg-[#0F2942] text-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D9A73E]">
            {t({ en: 'GET IN TOUCH', rw: 'TWANDIKIRE CYANGWA UDUSURE' })}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
            {t({ en: 'Contact CNDC Ntarabana', rw: 'Kuvugana na CNDC Ntarabana' })}
          </h1>
          <p className="text-slate-200 max-w-2xl text-base sm:text-lg">
            {t({
              en: 'Reach our administration in Rongi Sector, Muhanga District for admissions, academic pathways, term fees, or partnership inquiries.',
              rw: 'Vugana n’ubuyobozi bw’ishuri mu Murenge wa Rongi, Akarere ka Muhanga ku bijyanye no kwiyandikisha, amashami, amafaranga y’ishuri cyangwa ubufatanye.',
            })}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid lg:grid-cols-12 gap-8">
        {/* Contact Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-5">
            <h2 className="text-2xl font-bold text-[#0F2942]">
              {t({ en: 'School Contact Information', rw: 'Umwirondoro w’Ishuri' })}
            </h2>

            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-[#FAF8F3] border border-amber-200 text-[#0F2942] shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {t({ en: 'Phone', rw: 'Telefoni' })}
                </p>
                <a
                  href={SCHOOL_INFO.phoneHref}
                  className="text-lg font-bold text-[#0F2942] hover:text-[#1E6B52] transition"
                >
                  {SCHOOL_INFO.phoneDisplay}
                </a>
                <p className="text-xs text-slate-500 mt-0.5">
                  {t({
                    en: 'Tap to call directly during school office hours.',
                    rw: 'Kanda uhita uhamagara ubuyobozi mu masaha y’akazi.',
                  })}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-[#FAF8F3] border border-amber-200 text-[#0F2942] shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {t({ en: 'Location', rw: 'Aho Duherereye' })}
                </p>
                <p className="text-sm font-semibold text-slate-800 mt-0.5">
                  {t(SCHOOL_INFO.location)}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-[#FAF8F3] border border-amber-200 text-[#0F2942] shrink-0">
                <Cross className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {t({ en: 'Ownership & Leadership', rw: 'Nyir’ishuri & Ubuyobozi' })}
                </p>
                <p className="text-sm font-semibold text-slate-800 mt-0.5">
                  {t(SCHOOL_INFO.ownership)}
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  {t({
                    en: `Head of School: ${SCHOOL_INFO.currentHead}`,
                    rw: `Umuyobozi w’Ishuri: ${SCHOOL_INFO.currentHeadRw}`,
                  })}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-[#FAF8F3] border border-amber-200 text-[#0F2942] shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {t({ en: 'School Profile', rw: 'Imiterere y’Ishuri' })}
                </p>
                <p className="text-sm text-slate-700 mt-0.5">{t(SCHOOL_INFO.schoolType)}</p>
              </div>
            </div>
          </div>

          <div className="bg-[#0F2942] text-white rounded-2xl p-6 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#D9A73E]">
              {t({ en: 'Directions · Muhanga District', rw: 'Icyerekezo · Akarere ka Muhanga' })}
            </p>
            <p className="text-sm text-slate-200 leading-relaxed">
              {t({
                en: 'Located in Rongi Sector, Muhanga District, Southern Province, Rwanda. Call 0783 452 932 prior to visiting for campus directions and appointment scheduling.',
                rw: 'Ishuri riherereye mu Murenge wa Rongi, Akarere ka Muhanga, Intara y’Amajyepfo. Hamagara 0783 452 932 mbere yo gusura ikigo.',
              })}
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
            <h2 className="text-2xl font-bold text-[#0F2942] mb-2">
              {t({ en: 'Send an Inquiry Message', rw: 'Ohereza Ubutumwa' })}
            </h2>
            <p className="text-sm text-slate-600 mb-6">
              {t({
                en: 'Prepare an admission, fee, or general inquiry. Because this site does not yet connect to an external mail server, submitting here generates a ready-to-send summary and encourages calling 0783 452 932 for immediate response.',
                rw: 'Andika ubutumwa bwawe bwerekeye kwiyandikisha, amafaranga y’ishuri cyangwa ikindi kibazo. Kubera ko urubuga rutarahuzwa na seriveri y’imeli, ushobora no guhamagara 0783 452 932 ako kanya.',
              })}
            </p>

            {submitted ? (
              <div className="rounded-2xl bg-[#EDF7F3] border border-[#1E6B52]/30 p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-[#1E6B52] font-bold">
                  <CheckCircle2 className="w-6 h-6" />
                  <span>
                    {t({
                      en: 'Inquiry Recorded Locally',
                      rw: 'Ubutumwa Bwabitswe',
                    })}
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {t({
                    en: `Thank you, ${formState.name}. For fastest follow-up with CNDC Ntarabana administration, please call ${SCHOOL_INFO.phoneDisplay}.`,
                    rw: `Murakoze, ${formState.name}. Kugira ngo mwakirwe vuba n’ubuyobozi bwa CNDC Ntarabana, muhamagare kuri ${SCHOOL_INFO.phoneDisplay}.`,
                  })}
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={SCHOOL_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F2942] text-white text-sm font-semibold"
                  >
                    <Phone className="w-4 h-4" />
                    {SCHOOL_INFO.phoneDisplay}
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormState({ name: '', phone: '', topic: 'admissions', message: '' });
                    }}
                    className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-white"
                  >
                    {t({ en: 'Send another message', rw: 'Andika ubundi butumwa' })}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                      {t({ en: 'Full Name', rw: 'Amazina yuzuye' })} *
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F2942]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                      {t({ en: 'Phone Number', rw: 'Nimero ya Telefoni' })}
                    </label>
                    <input
                      type="tel"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      placeholder="078..."
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F2942]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    {t({ en: 'Subject', rw: 'Impamvu y’ubutumwa' })}
                  </label>
                  <select
                    value={formState.topic}
                    onChange={(e) => setFormState({ ...formState, topic: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0F2942]"
                  >
                    <option value="admissions">
                      {t({ en: 'Admissions & Learning Pathways (S4–S6)', rw: 'Kwiyandikisha & Amashami (S4–S6)' })}
                    </option>
                    <option value="fees">
                      {t({ en: 'Term Fees & Boarding Requirements', rw: 'Amafaranga y’Igihembwe & Icumbi' })}
                    </option>
                    <option value="general">
                      {t({ en: 'General Administration / Partnership', rw: 'Ubuyobozi Rusange / Ubufatanye' })}
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    {t({ en: 'Message', rw: 'Ubutumwa' })} *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder={t({
                      en: 'Write your question or admission inquiry...',
                      rw: 'Andika ikibazo cyawe hano...',
                    })}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F2942]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0F2942] text-white font-bold text-sm hover:bg-[#163A5F] transition"
                >
                  <Send className="w-4 h-4" />
                  {t({ en: 'Submit Inquiry', rw: 'Ohereza Ubutumwa' })}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
