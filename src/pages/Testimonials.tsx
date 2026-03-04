import { useState, useEffect } from 'react';
import { MapPin, Quote } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { supabase, Testimonial } from '../lib/supabase';

export default function Testimonials() {
  const { t, language } = useLanguage();
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setTestimonials(data || []);
    } catch (error) {
      console.error('Error fetching testimonials:', error);
    } finally {
      setLoading(false);
    }
  };

  const getContent = (testimonial: Testimonial) => {
    return language === 'en' ? testimonial.content_en :
           language === 'fr' ? testimonial.content_fr :
           testimonial.content_ar;
  };

  return (
    <div className="flex-1">
      <section
        className="py-20 bg-cover bg-center relative"
        style={{
          backgroundImage: `linear-gradient(rgba(45, 82, 64, 0.9), rgba(45, 82, 64, 0.9)), url('https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=1600')`,
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-ivory-50 mb-4">
            {t('testimonials.title')}
          </h1>
          <p className="text-xl text-ivory-200 max-w-2xl mx-auto">{t('testimonials.subtitle')}</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block w-12 h-12 border-4 border-deepgreen-600 border-t-transparent rounded-full animate-spin"></div>
              <p className="mt-4 text-sand-700">Loading testimonials...</p>
            </div>
          ) : testimonials.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-sand-600">
                {language === 'en'
                  ? 'No testimonials available at the moment.'
                  : language === 'fr'
                  ? 'Aucun témoignage disponible pour le moment.'
                  : 'لا توجد شهادات متاحة في الوقت الحالي.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="bg-sand-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 relative"
                >
                  <Quote className="w-12 h-12 text-copper-400 mb-4 opacity-50" />
                  <p className="text-sand-800 leading-relaxed mb-6 italic">
                    "{getContent(testimonial)}"
                  </p>
                  <div className="flex items-center gap-4">
                    {testimonial.image_url && (
                      <div
                        className="w-12 h-12 rounded-full bg-cover bg-center"
                        style={{ backgroundImage: `url(${testimonial.image_url})` }}
                      />
                    )}
                    <div>
                      <p className="font-bold text-deepgreen-800">{testimonial.name}</p>
                      <div className="flex items-center gap-1 text-sm text-sand-600">
                        <MapPin className="w-3 h-3" />
                        <span>
                          {t('testimonials.from')} {testimonial.country}
                        </span>
                      </div>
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
              ? 'Share Your Story'
              : language === 'fr'
              ? 'Partagez Votre Histoire'
              : 'شارك قصتك'}
          </h2>
          <p className="text-xl text-ivory-200 max-w-2xl mx-auto mb-8">
            {language === 'en'
              ? 'Have you been impacted by our work? We would love to hear from you.'
              : language === 'fr'
              ? 'Avez-vous été impacté par notre travail? Nous aimerions vous entendre.'
              : 'هل تأثرت بعملنا؟ نود أن نسمع منك.'}
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-copper-500 text-white rounded-lg hover:bg-copper-600 transition-all hover:scale-105 font-semibold text-lg shadow-lg"
          >
            {t('nav.contact')}
          </a>
        </div>
      </section>
    </div>
  );
}
