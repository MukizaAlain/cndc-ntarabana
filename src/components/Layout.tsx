import React, { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  Phone,
  MapPin,
  Languages,
  Menu,
  X,
  Heart,
  Sparkles,
  ArrowRight,
  Cross,
} from 'lucide-react';
import { SchoolCrest } from './SchoolCrest';
import { SCHOOL_INFO, UI_TEXT } from '../data/schoolData';
import { useLanguage } from '../i18n/LanguageContext';

const POPUP_SESSION_KEY = 'cndc_notice_dismissed';

export const Layout: React.FC = () => {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    try {
      const dismissed = sessionStorage.getItem(POPUP_SESSION_KEY);
      if (!dismissed) {
        const timer = window.setTimeout(() => setShowPopup(true), 600);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // ignore sessionStorage error
    }
  }, []);

  const dismissPopup = () => {
    setShowPopup(false);
    try {
      sessionStorage.setItem(POPUP_SESSION_KEY, '1');
    } catch {
      // ignore
    }
  };

  const navItems = [
    { to: '/', label: UI_TEXT.nav.home },
    { to: '/about', label: UI_TEXT.nav.about },
    { to: '/academics', label: UI_TEXT.nav.academics },
    { to: '/school-facilities', label: UI_TEXT.nav.facilities },
    { to: '/news', label: UI_TEXT.nav.news },
    { to: '/gallery', label: UI_TEXT.nav.gallery },
    { to: '/contact', label: UI_TEXT.nav.contact },
  ];

  const LanguagePill = ({ compact = false }: { compact?: boolean }) => (
    <div
      className="inline-flex items-center rounded-full bg-slate-100 p-0.5 border border-slate-200"
      role="group"
      aria-label="Language switcher"
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        className={`px-2.5 py-1 rounded-full text-xs font-bold transition ${
          lang === 'en'
            ? 'bg-[#0F2942] text-white shadow-xs'
            : 'text-slate-600 hover:text-[#0F2942]'
        }`}
      >
        {compact ? 'EN' : 'English'}
      </button>
      <button
        type="button"
        onClick={() => setLang('rw')}
        className={`px-2.5 py-1 rounded-full text-xs font-bold transition ${
          lang === 'rw'
            ? 'bg-[#0F2942] text-white shadow-xs'
            : 'text-slate-600 hover:text-[#0F2942]'
        }`}
      >
        {compact ? 'RW' : 'Kinyarwanda'}
      </button>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-slate-800">
      {/* Top Bar */}
      <div className="bg-[#091B2C] text-slate-200 text-xs border-b border-white/10 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={SCHOOL_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-[#D9A73E] transition font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-[#D9A73E]" />
              <span>{SCHOOL_INFO.phoneDisplay}</span>
            </a>
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-[#D9A73E]" />
              <span>{t(SCHOOL_INFO.locationShort)}</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-300">
              <Cross className="w-3 h-3 text-[#D9A73E]" />
              {t(UI_TEXT.topBar.dioceseLabel)}
            </span>
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'rw' : 'en')}
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold transition"
              title={t({ en: 'Switch to Kinyarwanda', rw: 'Hindura ujye mu Cyongereza' })}
            >
              <Languages className="w-3.5 h-3.5 text-[#D9A73E]" />
              <span>{t(UI_TEXT.topBar.switchLabel)}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3 min-w-0 group">
            <SchoolCrest className="w-11 h-12 sm:w-12 sm:h-14 shrink-0 transition-transform group-hover:scale-105" />
            <div className="min-w-0">
              <span className="block font-heading text-sm sm:text-lg font-extrabold tracking-tight text-[#0F2942] uppercase leading-tight truncate">
                {SCHOOL_INFO.shortName}
              </span>
              <span className="block text-[11px] sm:text-xs font-medium text-[#1E6B52] tracking-wide truncate max-w-[195px] sm:max-w-xs lg:max-w-[190px] xl:max-w-none">
                {t(SCHOOL_INFO.valuesLine)}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center lg:gap-0.5 xl:gap-1 shrink-0" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-2.5 xl:px-3 py-2 rounded-lg text-[13px] xl:text-sm font-semibold whitespace-nowrap transition ${
                    isActive
                      ? 'bg-[#0F2942] text-white'
                      : 'text-slate-700 hover:text-[#0F2942] hover:bg-slate-100'
                  }`
                }
              >
                {t(item.label)}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Language Switcher & Mobile Menu Button */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:block">
              <LanguagePill compact />
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-lg border border-slate-200 text-[#0F2942] hover:bg-slate-100 transition"
              aria-label={t({ en: 'Toggle menu', rw: 'Fungura ibikubiyemo' })}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Duplicated Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-3 shadow-lg max-h-[calc(100dvh-5rem)] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {t({ en: 'Language / Ururimi', rw: 'Ururimi / Language' })}
              </span>
              <LanguagePill />
            </div>
            <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-3.5 py-2.5 rounded-lg text-sm font-semibold transition ${
                      isActive
                        ? 'bg-[#0F2942] text-white'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`
                  }
                >
                  {t(item.label)}
                </NavLink>
              ))}
              <NavLink
                to="/staff"
                className={({ isActive }) =>
                  `px-3.5 py-2.5 rounded-lg text-sm font-semibold transition ${
                    isActive
                      ? 'bg-[#0F2942] text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`
                }
              >
                {t(UI_TEXT.nav.staff)}
              </NavLink>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#091B2C] text-slate-300 border-t border-white/10 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* School Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <SchoolCrest className="w-11 h-12 shrink-0" />
              <div>
                <h3 className="font-heading text-lg font-bold text-white leading-tight">
                  {SCHOOL_INFO.shortName}
                </h3>
                <p className="text-xs text-[#D9A73E] font-medium">
                  {SCHOOL_INFO.fullName}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-300/90">
              {t(UI_TEXT.footer.description)}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-sans text-sm font-bold uppercase tracking-wider text-white mb-4">
              {t(UI_TEXT.footer.quickLinks)}
            </h4>
            <ul className="grid grid-cols-2 gap-2.5 text-sm">
              <li>
                <Link to="/about" className="hover:text-[#D9A73E] transition">
                  {t(UI_TEXT.nav.about)}
                </Link>
              </li>
              <li>
                <Link to="/academics" className="hover:text-[#D9A73E] transition">
                  {t(UI_TEXT.nav.academics)}
                </Link>
              </li>
              <li>
                <Link to="/staff" className="hover:text-[#D9A73E] transition">
                  {t(UI_TEXT.nav.staff)}
                </Link>
              </li>
              <li>
                <Link to="/school-facilities" className="hover:text-[#D9A73E] transition">
                  {t(UI_TEXT.nav.facilities)}
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#D9A73E] transition">
                  {t(UI_TEXT.nav.gallery)}
                </Link>
              </li>
              <li>
                <Link to="/news" className="hover:text-[#D9A73E] transition">
                  {t(UI_TEXT.nav.news)}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#D9A73E] transition">
                  {t(UI_TEXT.nav.contact)}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Block */}
          <div>
            <h4 className="font-sans text-sm font-bold uppercase tracking-wider text-white mb-4">
              {t(UI_TEXT.footer.contactTitle)}
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D9A73E] shrink-0 mt-0.5" />
                <span>{t(SCHOOL_INFO.location)}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D9A73E] shrink-0" />
                <a href={SCHOOL_INFO.phoneHref} className="hover:text-[#D9A73E] font-semibold">
                  {SCHOOL_INFO.phoneDisplay}
                </a>
              </div>
              <div className="pt-1 text-xs text-slate-400">
                <p>{t(SCHOOL_INFO.ownership)}</p>
                <p className="mt-1">
                  {t({
                    en: `Head of School: ${SCHOOL_INFO.currentHead}`,
                    rw: `Umuyobozi w’Ishuri: ${SCHOOL_INFO.currentHeadRw}`,
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
            <p>
              © {new Date().getFullYear()} {t(UI_TEXT.footer.copyright)}
            </p>
            <p className="inline-flex items-center gap-1 text-slate-300">
              <span>{t(UI_TEXT.footer.designedWith).replace('♥', '')}</span>
              <Heart className="w-3.5 h-3.5 text-[#D9A73E] fill-[#D9A73E]" />
              <span>CNDC Ntarabana</span>
            </p>
          </div>
        </div>
      </footer>

      {/* Upcoming Event / Academic Notice Modal */}
      {showPopup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4 no-print"
          role="dialog"
          aria-modal="true"
          aria-labelledby="welcome-notice-title"
        >
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90dvh] flex flex-col overflow-hidden border border-slate-200">
            <div className="bg-gradient-to-r from-[#0F2942] to-[#1E6B52] px-6 py-5 text-white flex items-start justify-between gap-3 shrink-0">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FDE68A]">
                  <Sparkles className="w-3.5 h-3.5" />
                  {t(UI_TEXT.popup.badge)}
                </span>
                <h3 id="welcome-notice-title" className="text-lg sm:text-xl font-bold mt-1 text-white">
                  {t(UI_TEXT.popup.title)}
                </h3>
              </div>
              <button
                type="button"
                onClick={dismissPopup}
                className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/15 transition shrink-0"
                aria-label={t(UI_TEXT.popup.close)}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-5 overflow-y-auto">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {t(UI_TEXT.popup.body)}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/academics"
                  onClick={dismissPopup}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F2942] text-white text-sm font-semibold hover:bg-[#163A5F] transition"
                >
                  {t(UI_TEXT.popup.ctaPrimary)}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={SCHOOL_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition"
                >
                  <Phone className="w-4 h-4 text-[#1E6B52]" />
                  {t(UI_TEXT.popup.ctaContact)}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
