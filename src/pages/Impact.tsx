import { useLanguage } from '../i18n/LanguageContext';

export default function Impact() {
  const { t, language } = useLanguage();

  const timeline = [
    {
      year: '2011',
      title: language === 'en' ? 'Foundation Established' : language === 'fr' ? 'Fondation Établie' : 'تأسيس المؤسسة',
      description: language === 'en' ? 'CHEICK HASSAN FOUNDATION was founded with a vision to serve communities' : language === 'fr' ? 'La FONDATION CHEICK HASSAN a été fondée avec une vision de servir les communautés' : 'تأسست مؤسسة شيخ حسن برؤية لخدمة المجتمعات',
    },
    {
      year: '2013',
      title: language === 'en' ? 'First Major Project' : language === 'fr' ? 'Premier Grand Projet' : 'أول مشروع كبير',
      description: language === 'en' ? 'Completed first Islamic complex in Guinea' : language === 'fr' ? 'Premier complexe islamique terminé en Guinée' : 'أول مجمع إسلامي مكتمل في غينيا',
    },
    {
      year: '2015',
      title: language === 'en' ? 'Regional Expansion' : language === 'fr' ? 'Expansion Régionale' : 'التوسع الإقليمي',
      description: language === 'en' ? 'Expanded operations across West Africa' : language === 'fr' ? 'Opérations étendues à travers l\'Afrique de l\'Ouest' : 'توسعت العمليات في جميع أنحاء غرب أفريقيا',
    },
    {
      year: '2018',
      title: language === 'en' ? '100+ Projects Milestone' : language === 'fr' ? 'Cap des 100+ Projets' : 'إنجاز 100+ مشروع',
      description: language === 'en' ? 'Reached 100 completed projects serving 300,000+ beneficiaries' : language === 'fr' ? 'Atteint 100 projets terminés servant 300 000+ bénéficiaires' : 'وصلنا إلى 100 مشروع مكتمل يخدم 300,000+ مستفيد',
    },
    {
      year: '2021',
      title: language === 'en' ? 'Healthcare Initiative' : language === 'fr' ? 'Initiative de Santé' : 'مبادرة الرعاية الصحية',
      description: language === 'en' ? 'Launched major hospital construction program' : language === 'fr' ? 'Lancement d\'un programme majeur de construction d\'hôpitaux' : 'إطلاق برنامج كبير لبناء المستشفيات',
    },
    {
      year: '2026',
      title: language === 'en' ? '15 Years of Impact' : language === 'fr' ? '15 Ans d\'Impact' : '15 عامًا من التأثير',
      description: language === 'en' ? '150+ projects completed, 500,000+ lives impacted' : language === 'fr' ? '150+ projets terminés, 500 000+ vies impactées' : '150+ مشروع مكتمل، 500,000+ حياة متأثرة',
    },
  ];

  const beforeAfter = [
    {
      title: language === 'en' ? 'Mosque Complex - Guinea' : language === 'fr' ? 'Complexe Mosquée - Guinée' : 'مجمع مسجد - غينيا',
      before: 'https://images.pexels.com/photos/6476588/pexels-photo-6476588.jpeg?auto=compress&cs=tinysrgb&w=800',
      after: 'https://images.pexels.com/photos/2166553/pexels-photo-2166553.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: language === 'en' ? 'School Building - Mali' : language === 'fr' ? 'Bâtiment Scolaire - Mali' : 'مبنى مدرسة - مالي',
      before: 'https://images.pexels.com/photos/5905857/pexels-photo-5905857.jpeg?auto=compress&cs=tinysrgb&w=800',
      after: 'https://images.pexels.com/photos/8500544/pexels-photo-8500544.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: language === 'en' ? 'Hospital Facility - Senegal' : language === 'fr' ? 'Établissement Hospitalier - Sénégal' : 'مرفق مستشفى - السنغال',
      before: 'https://images.pexels.com/photos/5722883/pexels-photo-5722883.jpeg?auto=compress&cs=tinysrgb&w=800',
      after: 'https://images.pexels.com/photos/236380/pexels-photo-236380.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  const countries = [
    'Guinea', 'Mali', 'Senegal', 'Burkina Faso', 'Niger', 'Nigeria',
    'Ivory Coast', 'Ghana', 'Benin', 'Togo', 'Mauritania', 'Gambia'
  ];

  return (
    <div className="flex-1">
      <section
        className="py-20 bg-cover bg-center relative"
        style={{
          backgroundImage: `linear-gradient(rgba(45, 82, 64, 0.9), rgba(45, 82, 64, 0.9)), url('https://images.pexels.com/photos/8100284/pexels-photo-8100284.jpeg?auto=compress&cs=tinysrgb&w=1600')`,
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-ivory-50 mb-4">
            {t('impact.title')}
          </h1>
          <p className="text-xl text-ivory-200 max-w-2xl mx-auto">{t('impact.subtitle')}</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-deepgreen-800 mb-12 text-center">
            {t('impact.timeline.title')}
          </h2>
          <p className="text-lg text-sand-700 text-center mb-12 max-w-2xl mx-auto">
            {t('impact.timeline.description')}
          </p>

          <div className="max-w-4xl mx-auto">
            {timeline.map((item, index) => (
              <div key={index} className="relative mb-12 last:mb-0">
                <div className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-24 text-right">
                    <div className="inline-block px-4 py-2 bg-deepgreen-600 text-white rounded-lg font-bold text-lg">
                      {item.year}
                    </div>
                  </div>
                  <div className="relative flex-1">
                    <div className="absolute left-0 top-3 w-4 h-4 bg-copper-500 rounded-full border-4 border-white shadow-lg"></div>
                    {index !== timeline.length - 1 && (
                      <div className="absolute left-[7px] top-8 w-0.5 h-full bg-sand-300"></div>
                    )}
                    <div className="ml-10 bg-sand-50 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
                      <h3 className="text-xl font-bold text-deepgreen-800 mb-2">{item.title}</h3>
                      <p className="text-sand-700">{item.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-sand-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-deepgreen-800 mb-12 text-center">
            {t('impact.beforeAfter.title')}
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {beforeAfter.map((item, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <h3 className="text-lg font-bold text-deepgreen-800 p-4 text-center border-b border-sand-200">
                  {item.title}
                </h3>
                <div className="grid grid-cols-2">
                  <div>
                    <div className="bg-sand-200 py-2 text-center text-sm font-semibold text-sand-800">
                      {t('impact.beforeAfter.before')}
                    </div>
                    <div
                      className="h-64 bg-cover bg-center"
                      style={{ backgroundImage: `url(${item.before})` }}
                    />
                  </div>
                  <div>
                    <div className="bg-deepgreen-600 py-2 text-center text-sm font-semibold text-white">
                      {t('impact.beforeAfter.after')}
                    </div>
                    <div
                      className="h-64 bg-cover bg-center"
                      style={{ backgroundImage: `url(${item.after})` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-deepgreen-800 mb-6 text-center">
            {t('impact.map.title')}
          </h2>
          <p className="text-lg text-sand-700 text-center mb-12 max-w-2xl mx-auto">
            {t('impact.map.description')}
          </p>

          <div className="bg-sand-50 rounded-2xl p-8 shadow-lg">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {countries.map((country) => (
                <div
                  key={country}
                  className="bg-white rounded-lg p-4 text-center shadow hover:shadow-md transition-shadow border-l-4 border-deepgreen-600"
                >
                  <p className="font-semibold text-deepgreen-800">{country}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-deepgreen-50 rounded-xl p-6">
              <div className="text-4xl font-bold text-deepgreen-800 mb-2">150+</div>
              <p className="text-sand-700 font-medium">{t('home.stats.projects')}</p>
            </div>
            <div className="bg-copper-50 rounded-xl p-6">
              <div className="text-4xl font-bold text-copper-800 mb-2">500K+</div>
              <p className="text-sand-700 font-medium">{t('home.stats.beneficiaries')}</p>
            </div>
            <div className="bg-sand-100 rounded-xl p-6">
              <div className="text-4xl font-bold text-sand-800 mb-2">12+</div>
              <p className="text-sand-700 font-medium">{t('home.stats.countries')}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
