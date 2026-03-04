import { useState, useEffect } from 'react';
import { MapPin, Users, Calendar } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { supabase, Project } from '../lib/supabase';

export default function Projects() {
  const { t, language } = useLanguage();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');

  const categories = [
    { key: 'all', label: t('projects.filter.all') },
    { key: 'mosque', label: t('projects.filter.mosque') },
    { key: 'school', label: t('projects.filter.school') },
    { key: 'hospital', label: t('projects.filter.hospital') },
    { key: 'emergency', label: t('projects.filter.emergency') },
    { key: 'water_food', label: t('projects.filter.water_food') },
  ];

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('year_completed', { ascending: false });

      if (error) throw error;
      setProjects(data || []);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter(p => p.category === filter);

  const getTitle = (project: Project) => {
    return language === 'en' ? project.title_en :
           language === 'fr' ? project.title_fr :
           project.title_ar;
  };

  const getDescription = (project: Project) => {
    return language === 'en' ? project.description_en :
           language === 'fr' ? project.description_fr :
           project.description_ar;
  };

  const getStatusLabel = (status: string) => {
    return status === 'completed' ? t('projects.status.completed') :
           status === 'ongoing' ? t('projects.status.ongoing') :
           t('projects.status.planned');
  };

  return (
    <div className="flex-1">
      <section
        className="py-20 bg-cover bg-center relative"
        style={{
          backgroundImage: `linear-gradient(rgba(45, 82, 64, 0.9), rgba(45, 82, 64, 0.9)), url('https://images.pexels.com/photos/8100498/pexels-photo-8100498.jpeg?auto=compress&cs=tinysrgb&w=1600')`,
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-ivory-50 mb-4">
            {t('projects.title')}
          </h1>
          <p className="text-xl text-ivory-200 max-w-2xl mx-auto">{t('projects.subtitle')}</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setFilter(cat.key)}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  filter === cat.key
                    ? 'bg-deepgreen-600 text-white shadow-lg scale-105'
                    : 'bg-sand-100 text-sand-800 hover:bg-sand-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block w-12 h-12 border-4 border-deepgreen-600 border-t-transparent rounded-full animate-spin"></div>
              <p className="mt-4 text-sand-700">Loading projects...</p>
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-sand-600">
                {language === 'en'
                  ? 'No projects found in this category.'
                  : language === 'fr'
                  ? 'Aucun projet trouvé dans cette catégorie.'
                  : 'لم يتم العثور على مشاريع في هذه الفئة.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 overflow-hidden border border-sand-200"
                >
                  <div
                    className="h-48 bg-cover bg-center"
                    style={{
                      backgroundImage: project.image_url
                        ? `url(${project.image_url})`
                        : `url('https://images.pexels.com/photos/8100683/pexels-photo-8100683.jpeg?auto=compress&cs=tinysrgb&w=600')`,
                    }}
                  >
                    <div className="h-full bg-gradient-to-t from-black/50 to-transparent flex items-end p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          project.status === 'completed'
                            ? 'bg-deepgreen-600 text-white'
                            : project.status === 'ongoing'
                            ? 'bg-copper-500 text-white'
                            : 'bg-sand-500 text-white'
                        }`}
                      >
                        {getStatusLabel(project.status)}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-deepgreen-800 mb-3 line-clamp-2">
                      {getTitle(project)}
                    </h3>
                    <p className="text-sand-700 mb-4 line-clamp-3 leading-relaxed">
                      {getDescription(project)}
                    </p>
                    <div className="space-y-2 text-sm text-sand-600">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>
                          {project.location}, {project.country}
                        </span>
                      </div>
                      {project.beneficiaries > 0 && (
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          <span>
                            {project.beneficiaries.toLocaleString()} {t('projects.beneficiaries')}
                          </span>
                        </div>
                      )}
                      {project.year_completed && (
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>
                            {t('projects.year')} {project.year_completed}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-deepgreen-800 text-ivory-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-serif font-bold mb-6">
            {language === 'en'
              ? 'Support Our Projects'
              : language === 'fr'
              ? 'Soutenez Nos Projets'
              : 'ادعم مشاريعنا'}
          </h2>
          <p className="text-xl text-ivory-200 max-w-2xl mx-auto mb-8">
            {language === 'en'
              ? 'Your contribution helps us continue building hope and transforming lives across communities.'
              : language === 'fr'
              ? 'Votre contribution nous aide à continuer de construire l\'espoir et de transformer des vies à travers les communautés.'
              : 'مساهمتك تساعدنا على الاستمرار في بناء الأمل وتحويل الحياة عبر المجتمعات.'}
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-copper-500 text-white rounded-lg hover:bg-copper-600 transition-all hover:scale-105 font-semibold text-lg shadow-lg"
          >
            {t('nav.donate')}
          </a>
        </div>
      </section>
    </div>
  );
}
