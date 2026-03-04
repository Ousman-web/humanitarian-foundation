import { Link } from 'react-router-dom';
import { Heart, Users, Globe, Building } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function Home() {
  const { t, language } = useLanguage();

  const stats = [
    { icon: Users, value: '15+', label: t('home.stats.years') },
    { icon: Building, value: '150+', label: t('home.stats.projects') },
    { icon: Heart, value: '500K+', label: t('home.stats.beneficiaries') },
    { icon: Globe, value: '12+', label: t('home.stats.countries') },
  ];

  return (
    <div className="flex-1">
      <section
        className="relative h-[600px] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(45, 82, 64, 0.85), rgba(45, 82, 64, 0.85)), url('https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?auto=compress&cs=tinysrgb&w=1600')`,
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-ivory-50 mb-6 leading-tight">
            {t('home.hero.title')}
          </h1>
          <p className="text-xl md:text-2xl text-ivory-200 mb-8 max-w-3xl mx-auto">
            {t('home.hero.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="px-8 py-4 bg-copper-500 text-white rounded-lg hover:bg-copper-600 transition-all hover:scale-105 font-semibold text-lg shadow-lg"
            >
              {t('home.hero.cta1')}
            </Link>
            <Link
              to="/projects"
              className="px-8 py-4 bg-white text-deepgreen-800 rounded-lg hover:bg-ivory-100 transition-all hover:scale-105 font-semibold text-lg shadow-lg"
            >
              {t('home.hero.cta2')}
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-deepgreen-800 mb-6 text-center">
              {t('home.mission.title')}
            </h2>
            <p className="text-lg text-sand-700 leading-relaxed text-center">
              {t('home.mission.description')}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-sand-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 border-t-4 border-deepgreen-600"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-deepgreen-100 rounded-full flex items-center justify-center mb-4">
                      <Icon className="w-8 h-8 text-deepgreen-700" />
                    </div>
                    <h3 className="text-4xl font-bold text-deepgreen-800 mb-2">{stat.value}</h3>
                    <p className="text-sand-700 font-medium">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="py-20 bg-cover bg-center relative"
        style={{
          backgroundImage: `linear-gradient(rgba(230, 204, 163, 0.95), rgba(230, 204, 163, 0.95)), url('https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=1600')`,
        }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-deepgreen-900 mb-8">
              {language === 'en'
                ? 'Join Our Mission'
                : language === 'fr'
                ? 'Rejoignez Notre Mission'
                : 'انضم إلى مهمتنا'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link
                to="/contact"
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 group"
              >
                <div className="w-12 h-12 bg-copper-500 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-deepgreen-800 mb-2">{t('home.cta.donate')}</h3>
                <p className="text-sand-700 text-sm">
                  {language === 'en'
                    ? 'Support our humanitarian projects'
                    : language === 'fr'
                    ? 'Soutenez nos projets humanitaires'
                    : 'ادعم مشاريعنا الإنسانية'}
                </p>
              </Link>
              <Link
                to="/contact"
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 group"
              >
                <div className="w-12 h-12 bg-deepgreen-600 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-deepgreen-800 mb-2">{t('home.cta.partner')}</h3>
                <p className="text-sand-700 text-sm">
                  {language === 'en'
                    ? 'Collaborate with us to amplify impact'
                    : language === 'fr'
                    ? 'Collaborez avec nous pour amplifier l\'impact'
                    : 'تعاون معنا لتضخيم التأثير'}
                </p>
              </Link>
              <Link
                to="/contact"
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 group"
              >
                <div className="w-12 h-12 bg-copper-600 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-deepgreen-800 mb-2">{t('home.cta.request')}</h3>
                <p className="text-sand-700 text-sm">
                  {language === 'en'
                    ? 'Apply for community assistance'
                    : language === 'fr'
                    ? 'Demandez l\'aide communautaire'
                    : 'تقدم بطلب للمساعدة المجتمعية'}
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-deepgreen-800 text-ivory-100">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-5xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-serif font-bold mb-4">
              {language === 'en'
                ? 'Our Saudi Partners'
                : language === 'fr'
                ? 'Nos Partenaires Saoudiens'
                : 'شركاؤنا السعوديون'}
            </h3>
            <p className="text-ivory-200 mb-8">
              {language === 'en'
                ? 'Grateful to our generous Saudi partners who are the main donors enabling our humanitarian mission'
                : language === 'fr'
                ? 'Reconnaissants envers nos généreux partenaires saoudiens qui sont les principaux donateurs permettant notre mission humanitaire'
                : 'ممتنون لشركائنا السعوديين الكرماء الذين هم المانحون الرئيسيون الذين يمكنون مهمتنا الإنسانية'}
            </p>
            <div className="flex justify-center mb-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-xl">
                <img src="/PHOTO_4.jpeg" alt="Saudi Partners" className="w-full max-w-3xl rounded-lg" />
              </div>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-6">
              <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-lg">
                <p className="text-ivory-100 font-semibold">{language === 'en' ? 'Main Donors' : language === 'fr' ? 'Donateurs Principaux' : 'المانحون الرئيسيون'}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-lg">
                <p className="text-ivory-100 font-semibold">{language === 'en' ? 'Saudi Arabia' : language === 'fr' ? 'Arabie Saoudite' : 'المملكة العربية السعودية'}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
