import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function Footer() {
  const { t, language } = useLanguage();

  const quickLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/about', label: t('nav.about') },
    { path: '/projects', label: t('nav.projects') },
    { path: '/impact', label: t('nav.impact') },
    { path: '/testimonials', label: t('nav.testimonials') },
    { path: '/news', label: t('nav.news') },
  ];

  const emails = [
    { label: t('contact.emails.general'), email: 'contact@cheickhassan.org' },
    { label: t('contact.emails.donations'), email: 'donations@cheickhassan.org' },
    { label: t('contact.emails.partnerships'), email: 'partnerships@cheickhassan.org' },
    { label: t('contact.emails.guinea'), email: 'guinee@cheickhassan.org' },
    { label: t('contact.emails.media'), email: 'media@cheickhassan.org' },
  ];

  return (
    <footer className="bg-deepgreen-900 text-ivory-100">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-deepgreen-600 rounded-lg flex items-center justify-center text-ivory-50 font-bold text-xl">
                CH
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg">CHEICK HASSAN</h3>
                <p className="text-xs text-ivory-300">FOUNDATION</p>
              </div>
            </div>
            <p className="text-sm text-ivory-200 mb-4 leading-relaxed">
              {t('footer.tagline')}
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-8 h-8 bg-deepgreen-700 rounded-full flex items-center justify-center hover:bg-copper-500 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-deepgreen-700 rounded-full flex items-center justify-center hover:bg-copper-500 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-deepgreen-700 rounded-full flex items-center justify-center hover:bg-copper-500 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-deepgreen-700 rounded-full flex items-center justify-center hover:bg-copper-500 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-deepgreen-700 rounded-full flex items-center justify-center hover:bg-copper-500 transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-4 text-ivory-50">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-ivory-200 hover:text-copper-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-4 text-ivory-50">{t('contact.info.email')}</h4>
            <ul className="space-y-2">
              {emails.map((item, index) => (
                <li key={index}>
                  <a
                    href={`mailto:${item.email}`}
                    className="text-xs text-ivory-200 hover:text-copper-400 transition-colors block"
                  >
                    <span className="font-semibold">{item.label}:</span>
                    <br />
                    {item.email}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-4 text-ivory-50">{t('footer.contactUs')}</h4>
            <div className="space-y-3 text-sm text-ivory-200">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold">{t('contact.info.headquarters')}</p>
                  <p>{t('contact.info.saudi')}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold">{t('contact.info.regional')}</p>
                  <p>{t('contact.info.guinea')}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-1 flex-shrink-0" />
                <div>
                  <p>+966 581749276</p>
                  <p>+224 664311518</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-1 flex-shrink-0" />
                <p>contact@cheickhassan.org</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-deepgreen-700 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-ivory-300">{t('footer.copyright')}</p>
            <div className="flex gap-6 text-sm text-ivory-300">
              <Link to="/privacy" className="hover:text-copper-400 transition-colors">
                {t('footer.privacy')}
              </Link>
              <span>•</span>
              <span>{t('footer.languages')}: English | Français | العربية</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
