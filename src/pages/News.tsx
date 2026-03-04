import { useState, useEffect } from 'react';
import { Calendar, Tag } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { supabase, News as NewsType } from '../lib/supabase';

export default function News() {
  const { t, language } = useLanguage();
  const [news, setNews] = useState<NewsType[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');

  const categories = [
    { key: 'all', label: language === 'en' ? 'All News' : language === 'fr' ? 'Toutes les Actualités' : 'كل الأخبار' },
    { key: 'news', label: t('news.category.news') },
    { key: 'press_release', label: t('news.category.press_release') },
    { key: 'report', label: t('news.category.report') },
  ];

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const { data, error } = await supabase
        .from('news')
        .select('*')
        .order('published_date', { ascending: false });

      if (error) throw error;
      setNews(data || []);
    } catch (error) {
      console.error('Error fetching news:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredNews = filter === 'all'
    ? news
    : news.filter(n => n.category === filter);

  const getTitle = (article: NewsType) => {
    return language === 'en' ? article.title_en :
           language === 'fr' ? article.title_fr :
           article.title_ar;
  };

  const getExcerpt = (article: NewsType) => {
    return language === 'en' ? article.excerpt_en :
           language === 'fr' ? article.excerpt_fr :
           article.excerpt_ar;
  };

  const getCategoryLabel = (category: string) => {
    return category === 'news' ? t('news.category.news') :
           category === 'press_release' ? t('news.category.press_release') :
           t('news.category.report');
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'fr' ? 'fr-FR' : language === 'ar' ? 'ar-SA' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="flex-1">
      <section
        className="py-20 bg-cover bg-center relative"
        style={{
          backgroundImage: `linear-gradient(rgba(45, 82, 64, 0.9), rgba(45, 82, 64, 0.9)), url('https://images.pexels.com/photos/7163944/pexels-photo-7163944.jpeg?auto=compress&cs=tinysrgb&w=1600')`,
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-ivory-50 mb-4">
            {t('news.title')}
          </h1>
          <p className="text-xl text-ivory-200 max-w-2xl mx-auto">{t('news.subtitle')}</p>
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
              <p className="mt-4 text-sand-700">Loading news...</p>
            </div>
          ) : filteredNews.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-sand-600">
                {language === 'en'
                  ? 'No news articles available.'
                  : language === 'fr'
                  ? 'Aucun article disponible.'
                  : 'لا توجد مقالات إخبارية متاحة.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredNews.map((article) => (
                <article
                  key={article.id}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 overflow-hidden border border-sand-200"
                >
                  <div
                    className="h-48 bg-cover bg-center"
                    style={{
                      backgroundImage: article.image_url
                        ? `url(${article.image_url})`
                        : `url('https://images.pexels.com/photos/7163944/pexels-photo-7163944.jpeg?auto=compress&cs=tinysrgb&w=600')`,
                    }}
                  />
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="px-3 py-1 bg-deepgreen-100 text-deepgreen-700 rounded-full text-xs font-semibold flex items-center gap-1">
                        <Tag className="w-3 h-3" />
                        {getCategoryLabel(article.category)}
                      </span>
                      <span className="text-xs text-sand-600 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formatDate(article.published_date)}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-deepgreen-800 mb-3 line-clamp-2">
                      {getTitle(article)}
                    </h3>
                    <p className="text-sand-700 mb-4 line-clamp-3 leading-relaxed">
                      {getExcerpt(article)}
                    </p>
                    <button className="text-deepgreen-600 hover:text-deepgreen-700 font-medium text-sm flex items-center gap-1 group">
                      {t('news.readMore')}
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-deepgreen-800 text-ivory-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-serif font-bold mb-6">
            {language === 'en'
              ? 'Subscribe to Our Newsletter'
              : language === 'fr'
              ? 'Abonnez-vous à Notre Newsletter'
              : 'اشترك في نشرتنا الإخبارية'}
          </h2>
          <p className="text-xl text-ivory-200 max-w-2xl mx-auto mb-8">
            {language === 'en'
              ? 'Stay updated with our latest projects, news, and impact stories.'
              : language === 'fr'
              ? 'Restez informé de nos derniers projets, actualités et histoires d\'impact.'
              : 'ابق على اطلاع بأحدث مشاريعنا وأخبارنا وقصص تأثيرنا.'}
          </p>
          <div className="max-w-md mx-auto flex gap-2">
            <input
              type="email"
              placeholder={language === 'en' ? 'Enter your email' : language === 'fr' ? 'Entrez votre email' : 'أدخل بريدك الإلكتروني'}
              className="flex-1 px-4 py-3 rounded-lg text-sand-900 focus:outline-none focus:ring-2 focus:ring-copper-500"
            />
            <button className="px-6 py-3 bg-copper-500 text-white rounded-lg hover:bg-copper-600 transition-colors font-semibold">
              {language === 'en' ? 'Subscribe' : language === 'fr' ? 'S\'abonner' : 'اشترك'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
