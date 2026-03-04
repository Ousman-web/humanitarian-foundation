import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Language } from '../i18n/translations';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const { language, setLanguage, t, isRTL } = useLanguage();
  const location = useLocation();

  const navItems = [
    { path: '/', label: t('nav.home') },
    { path: '/about', label: t('nav.about') },
    { path: '/projects', label: t('nav.projects') },
    { path: '/impact', label: t('nav.impact') },
    { path: '/testimonials', label: t('nav.testimonials') },
    { path: '/news', label: t('nav.news') },
    { path: '/contact', label: t('nav.contact') },
  ];

  const languages: { code: Language; name: string; native: string }[] = [
    { code: 'en', name: 'English', native: 'English' },
    { code: 'fr', name: 'French', native: 'Français' },
    { code: 'ar', name: 'Arabic', native: 'العربية' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="bg-deepgreen-700 text-ivory-50 py-2 text-sm">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex gap-4 flex-wrap">
            <span>📞 +966 581749276</span>
            <span>📞 +224 664311518</span>
          </div>
          <div className="hidden md:block text-xs">
            <span className="font-semibold">{t('home.stats.years').replace('Years of Service', '15 Years of Service')}</span>
          </div>
        </div>
      </div>

      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-deepgreen-600 rounded-lg flex items-center justify-center text-ivory-50 font-bold text-xl">
              CH
            </div>
            <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
              <h1 className="text-xl font-serif font-bold text-deepgreen-800">
                CHEICK HASSAN FOUNDATION
              </h1>
              <p className="text-xs text-sand-600">{t('footer.tagline')}</p>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-colors hover:text-deepgreen-600 ${
                  isActive(item.path)
                    ? 'text-deepgreen-700 border-b-2 border-deepgreen-600'
                    : 'text-sand-800'
                }`}
              >
                {item.label}
              </Link>
            ))}

            <div className="relative">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-md bg-sand-100 hover:bg-sand-200 transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span className="text-sm font-medium">{language.toUpperCase()}</span>
              </button>

              {isLangOpen && (
                <div className="absolute top-full mt-2 right-0 bg-white rounded-lg shadow-lg py-2 min-w-[150px] border border-sand-200">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setIsLangOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 hover:bg-sand-50 transition-colors ${
                        language === lang.code ? 'bg-deepgreen-50 text-deepgreen-700 font-semibold' : ''
                      }`}
                    >
                      {lang.native}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/contact"
              className="px-6 py-2 bg-deepgreen-600 text-white rounded-lg hover:bg-deepgreen-700 transition-colors font-medium"
            >
              {t('nav.donate')}
            </Link>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 hover:bg-sand-100 rounded-lg transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-sand-200 pt-4">
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    isActive(item.path)
                      ? 'bg-deepgreen-100 text-deepgreen-700 font-semibold'
                      : 'hover:bg-sand-50 text-sand-800'
                  }`}
                >
                  {item.label}
                </Link>
              ))}

              <div className="flex gap-2 px-4 py-2">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code);
                      setIsMenuOpen(false);
                    }}
                    className={`flex-1 py-2 rounded-lg transition-colors ${
                      language === lang.code
                        ? 'bg-deepgreen-600 text-white'
                        : 'bg-sand-100 hover:bg-sand-200'
                    }`}
                  >
                    {lang.native}
                  </button>
                ))}
              </div>

              <Link
                to="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="mx-4 px-6 py-3 bg-deepgreen-600 text-white rounded-lg hover:bg-deepgreen-700 transition-colors font-medium text-center"
              >
                {t('nav.donate')}
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
