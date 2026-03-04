import { Shield, Award, Users, Eye } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function About() {
  const { t, language } = useLanguage();

  const values = [
    {
      icon: Eye,
      title: t('about.values.dignity'),
      description: t('about.values.dignityDesc'),
    },
    {
      icon: Award,
      title: t('about.values.excellence'),
      description: t('about.values.excellenceDesc'),
    },
    {
      icon: Users,
      title: t('about.values.unity'),
      description: t('about.values.unityDesc'),
    },
    {
      icon: Shield,
      title: t('about.values.transparency'),
      description: t('about.values.transparencyDesc'),
    },
  ];

  return (
    <div className="flex-1">
      <section
        className="py-20 bg-cover bg-center relative"
        style={{
          backgroundImage: `linear-gradient(rgba(45, 82, 64, 0.9), rgba(45, 82, 64, 0.9)), url('https://images.pexels.com/photos/8129903/pexels-photo-8129903.jpeg?auto=compress&cs=tinysrgb&w=1600')`,
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-ivory-50 mb-4">
            {t('about.title')}
          </h1>
          <p className="text-xl text-ivory-200 max-w-2xl mx-auto">{t('about.subtitle')}</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div
              className="h-96 bg-cover bg-center rounded-2xl shadow-lg"
              style={{
                backgroundImage: `url('/PHOTO_3.jpeg')`,
              }}
            />
            <div>
              <h2 className="text-3xl font-serif font-bold text-deepgreen-800 mb-4">
                {t('about.history.title')}
              </h2>
              <p className="text-lg text-sand-700 leading-relaxed mb-6">
                {t('about.history.content')}
              </p>
              <div className="bg-sand-50 border-l-4 border-deepgreen-600 p-6 rounded-r-lg">
                <p className="text-sand-800 italic">
                  {language === 'en'
                    ? '"Our journey began with a simple vision: to serve humanity with dignity, compassion, and unwavering commitment to excellence."'
                    : language === 'fr'
                    ? '"Notre parcours a commencé avec une vision simple: servir l\'humanité avec dignité, compassion et engagement inébranlable envers l\'excellence."'
                    : '"بدأت رحلتنا برؤية بسيطة: خدمة البشرية بكرامة ورحمة والتزام راسخ بالتميز."'}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl font-serif font-bold text-deepgreen-800 mb-4">
                {t('about.founder.title')}
              </h2>
              <p className="text-lg text-sand-700 leading-relaxed mb-6">
                {t('about.founder.content')}
              </p>
              <div className="bg-deepgreen-50 p-6 rounded-lg">
                <p className="text-deepgreen-800 font-medium">
                  {language === 'en'
                    ? 'Cheick Hassan is a globally recognized African spiritual leader with a generous heart who works tirelessly for the well-being of those in need. His vision transcends borders and brings communities together in service of humanity.'
                    : language === 'fr'
                    ? 'Cheick Hassan est un guide spirituel africain reconnu mondialement au grand cœur, qui œuvre sans cesse pour le bien-être des nécessiteux. Sa vision transcende les frontières et rassemble les communautés au service de l\'humanité.'
                    : 'الشيخ حسن قائد روحي أفريقي معترف به عالميًا بقلب كبير يعمل بلا كلل من أجل رفاهية المحتاجين. تتجاوز رؤيته الحدود وتجمع المجتمعات في خدمة البشرية.'}
                </p>
              </div>
            </div>
            <div
              className="order-1 lg:order-2 h-96 bg-cover bg-center rounded-2xl shadow-lg"
              style={{
                backgroundImage: `url('/PHOTO_3_copy.jpeg')`,
              }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div
              className="h-96 bg-cover bg-center rounded-2xl shadow-lg"
              style={{
                backgroundImage: `url('https://images.pexels.com/photos/6646914/pexels-photo-6646914.jpeg?auto=compress&cs=tinysrgb&w=1600')`,
              }}
            />
            <div>
              <h2 className="text-3xl font-serif font-bold text-deepgreen-800 mb-4">
                {t('about.governance.title')}
              </h2>
              <p className="text-lg text-sand-700 leading-relaxed">
                {t('about.governance.content')}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-sand-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-deepgreen-800 mb-12 text-center">
            {t('about.values.title')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 text-center"
                >
                  <div className="w-16 h-16 bg-deepgreen-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-deepgreen-700" />
                  </div>
                  <h3 className="text-xl font-bold text-deepgreen-800 mb-3">{value.title}</h3>
                  <p className="text-sand-700 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-deepgreen-800 text-ivory-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-serif font-bold mb-6">
            {language === 'en'
              ? 'Our Commitment to You'
              : language === 'fr'
              ? 'Notre Engagement envers Vous'
              : 'التزامنا تجاهك'}
          </h2>
          <p className="text-xl text-ivory-200 max-w-3xl mx-auto leading-relaxed">
            {language === 'en'
              ? 'Every project we undertake is built on trust, transparency, and a deep respect for the communities we serve. We are accountable to you, our partners, and the beneficiaries who depend on our work.'
              : language === 'fr'
              ? 'Chaque projet que nous entreprenons est basé sur la confiance, la transparence et un profond respect pour les communautés que nous servons. Nous sommes responsables envers vous, nos partenaires et les bénéficiaires qui dépendent de notre travail.'
              : 'كل مشروع نقوم به مبني على الثقة والشفافية والاحترام العميق للمجتمعات التي نخدمها. نحن مسؤولون أمامك وأمام شركائنا والمستفيدين الذين يعتمدون على عملنا.'}
          </p>
        </div>
      </section>
    </div>
  );
}
