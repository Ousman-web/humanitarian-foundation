import { useState } from 'react';
import { MapPin, Phone, Mail, Send, MessageCircle, Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function Contact() {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('success');
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setStatus('idle');
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const emails = [
    { label: t('contact.emails.general'), email: 'contact@cheickhassan.org', icon: Mail },
    { label: t('contact.emails.donations'), email: 'donations@cheickhassan.org', icon: Mail },
    { label: t('contact.emails.partnerships'), email: 'partnerships@cheickhassan.org', icon: Mail },
    { label: t('contact.emails.guinea'), email: 'guinee@cheickhassan.org', icon: Mail },
    { label: t('contact.emails.media'), email: 'media@cheickhassan.org', icon: Mail },
  ];

  return (
    <div className="flex-1">
      <section
        className="py-20 bg-cover bg-center relative"
        style={{
          backgroundImage: `linear-gradient(rgba(45, 82, 64, 0.9), rgba(45, 82, 64, 0.9)), url('https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1600')`,
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-ivory-50 mb-4">
            {t('contact.title')}
          </h1>
          <p className="text-xl text-ivory-200 max-w-2xl mx-auto">{t('contact.subtitle')}</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-serif font-bold text-deepgreen-800 mb-8">
                {language === 'en' ? 'Get in Touch' : language === 'fr' ? 'Contactez-Nous' : 'اتصل بنا'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-sand-800 mb-2">
                    {t('contact.form.name')}
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-sand-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-deepgreen-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-sand-800 mb-2">
                    {t('contact.form.email')}
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-sand-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-deepgreen-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-sand-800 mb-2">
                    {t('contact.form.phone')}
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-sand-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-deepgreen-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-sand-800 mb-2">
                    {t('contact.form.subject')}
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-sand-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-deepgreen-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-sand-800 mb-2">
                    {t('contact.form.message')}
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-sand-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-deepgreen-500 resize-none"
                  />
                </div>
                {status === 'success' && (
                  <div className="bg-deepgreen-50 text-deepgreen-800 px-4 py-3 rounded-lg">
                    {t('contact.form.success')}
                  </div>
                )}
                {status === 'error' && (
                  <div className="bg-copper-50 text-copper-800 px-4 py-3 rounded-lg">
                    {t('contact.form.error')}
                  </div>
                )}
                <button
                  type="submit"
                  className="w-full px-6 py-4 bg-deepgreen-600 text-white rounded-lg hover:bg-deepgreen-700 transition-colors font-semibold flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  {t('contact.form.submit')}
                </button>
              </form>
            </div>

            <div className="space-y-8">
              <div className="bg-sand-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-deepgreen-800 mb-6">
                  {t('contact.info.headquarters')}
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-deepgreen-600 mt-1" />
                    <div>
                      <p className="font-semibold text-sand-800">{t('contact.info.saudi')}</p>
                      <p className="text-sand-600 text-sm">{t('contact.info.headquarters')}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-deepgreen-600 mt-1" />
                    <div>
                      <a href="tel:+966581749276" className="text-deepgreen-600 hover:text-deepgreen-700 font-medium">
                        +966 581749276
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-sand-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-deepgreen-800 mb-6">
                  {t('contact.info.regional')}
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-deepgreen-600 mt-1" />
                    <div>
                      <p className="font-semibold text-sand-800">{t('contact.info.guinea')}</p>
                      <p className="text-sand-600 text-sm">{t('contact.info.regional')}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-deepgreen-600 mt-1" />
                    <div>
                      <a href="tel:+224664311518" className="text-deepgreen-600 hover:text-deepgreen-700 font-medium">
                        +224 664311518
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-deepgreen-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-deepgreen-800 mb-6">{t('contact.info.whatsapp')}</h3>
                <div className="space-y-3">
                  <a
                    href="https://wa.me/966581749276"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-4 py-3 bg-white hover:bg-deepgreen-100 rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-5 h-5 text-deepgreen-600" />
                    <span className="font-medium text-deepgreen-800">+966 581749276</span>
                  </a>
                  <a
                    href="https://wa.me/224664311518"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-4 py-3 bg-white hover:bg-deepgreen-100 rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-5 h-5 text-deepgreen-600" />
                    <span className="font-medium text-deepgreen-800">+224 664311518</span>
                  </a>
                </div>
              </div>

              <div className="bg-copper-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-deepgreen-800 mb-6">{t('contact.info.email')}</h3>
                <div className="space-y-2">
                  {emails.map((item, index) => (
                    <div key={index}>
                      <p className="text-xs font-semibold text-sand-700 mb-1">{item.label}</p>
                      <a
                        href={`mailto:${item.email}`}
                        className="text-deepgreen-600 hover:text-deepgreen-700 text-sm font-medium block"
                      >
                        {item.email}
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-deepgreen-800 text-ivory-100 rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-6">{t('contact.info.website')}</h3>
                <div className="flex items-center gap-3">
                  <Globe className="w-6 h-6 text-gold-400" />
                  <a
                    href="https://www.cheickhassan.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xl font-bold text-ivory-100 hover:text-gold-400 transition-colors"
                  >
                    www.cheickhassan.org
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
