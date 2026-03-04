import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface Message {
  text: string;
  isBot: boolean;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const { t, isRTL } = useLanguage();

  const handleSendMessage = (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText) return;

    setMessages((prev) => [...prev, { text: messageText, isBot: false }]);
    setInput('');

    setTimeout(() => {
      const response = generateResponse(messageText.toLowerCase());
      setMessages((prev) => [...prev, { text: response, isBot: true }]);
    }, 500);
  };

  const generateResponse = (input: string): string => {
    if (input.includes('donat') || input.includes('give') || input.includes('don')) {
      return `${t('chatbot.greeting')} To make a donation, please visit our Contact page or email donations@cheickhassan.org. You can also call +966 581749276 or +224 664311518.`;
    }
    if (input.includes('project') || input.includes('mosque') || input.includes('school') || input.includes('hospital')) {
      return `We have completed numerous projects including mosques, schools, hospitals, and emergency response initiatives across Africa. Visit our Projects page to see our complete portfolio and impact.`;
    }
    if (input.includes('help') || input.includes('support') || input.includes('assistance') || input.includes('aid')) {
      return `To request support or assistance, please fill out the form on our Contact page or email contact@cheickhassan.org. Our team will review your request and respond within 48 hours.`;
    }
    if (input.includes('location') || input.includes('where') || input.includes('office') || input.includes('address')) {
      return `Our headquarters is in Saudi Arabia, with a regional office in Guinea (Conakry). We operate projects across West Africa. Contact: +966 581749276 (Saudi) | +224 664311518 (Guinea).`;
    }
    if (input.includes('transparen') || input.includes('report') || input.includes('account')) {
      return `We maintain the highest standards of transparency. All our financial reports and project updates are available on our website. For detailed reports, please email media@cheickhassan.org.`;
    }
    if (input.includes('contact') || input.includes('email') || input.includes('phone') || input.includes('call')) {
      return `Contact us at: General: contact@cheickhassan.org | Donations: donations@cheickhassan.org | Partnerships: partnerships@cheickhassan.org | Phone: +966 581749276 / +224 664311518`;
    }
    if (input.includes('partner') || input.includes('collaborate') || input.includes('cooperation')) {
      return `We welcome partnerships! Please email partnerships@cheickhassan.org with details about your organization and how we can work together to serve communities.`;
    }
    if (input.includes('founder') || input.includes('who') || input.includes('about')) {
      return `CHEICK HASSAN FOUNDATION was founded 15 years ago by a globally recognized African spiritual leader. We are dedicated to building Islamic complexes including mosques, schools, and hospitals across Africa.`;
    }

    return `${t('chatbot.greeting')} You can ask me about: donations, projects, requesting assistance, our locations, transparency reports, or contact information. Type "${t('chatbot.talkToAgent')}" to speak with a team member.`;
  };

  const quickTopics = [
    { key: 'donations', label: t('chatbot.topics.donations') },
    { key: 'projects', label: t('chatbot.topics.projects') },
    { key: 'assistance', label: t('chatbot.topics.assistance') },
    { key: 'locations', label: t('chatbot.topics.locations') },
  ];

  if (!isOpen) {
    return (
      <button
        onClick={() => {
          setIsOpen(true);
          if (messages.length === 0) {
            setMessages([{ text: t('chatbot.greeting'), isBot: true }]);
          }
        }}
        className="fixed bottom-6 right-6 w-14 h-14 bg-deepgreen-600 text-white rounded-full shadow-lg hover:bg-deepgreen-700 transition-all hover:scale-110 flex items-center justify-center z-40"
        style={{ direction: isRTL ? 'rtl' : 'ltr' }}
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    );
  }

  return (
    <div
      className="fixed bottom-6 right-6 w-96 max-w-[calc(100vw-3rem)] bg-white rounded-2xl shadow-2xl flex flex-col z-40"
      style={{ height: '600px', maxHeight: 'calc(100vh - 3rem)', direction: isRTL ? 'rtl' : 'ltr' }}
    >
      <div className="bg-deepgreen-700 text-white px-6 py-4 rounded-t-2xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
            <MessageCircle className="w-5 h-5 text-deepgreen-700" />
          </div>
          <div>
            <h3 className="font-semibold">{t('chatbot.title')}</h3>
            <p className="text-xs text-ivory-200">24/7 Available</p>
          </div>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="hover:bg-deepgreen-600 p-1 rounded-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-sand-50">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${msg.isBot ? (isRTL ? 'justify-end' : 'justify-start') : (isRTL ? 'justify-start' : 'justify-end')}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                msg.isBot
                  ? 'bg-white text-sand-900 shadow-sm'
                  : 'bg-deepgreen-600 text-white'
              }`}
            >
              <p className="text-sm leading-relaxed">{msg.text}</p>
            </div>
          </div>
        ))}
      </div>

      {messages.length === 1 && (
        <div className="px-4 pb-4 bg-sand-50">
          <div className="grid grid-cols-2 gap-2">
            {quickTopics.map((topic) => (
              <button
                key={topic.key}
                onClick={() => handleSendMessage(topic.label)}
                className="px-3 py-2 bg-white hover:bg-deepgreen-50 border border-sand-200 rounded-lg text-xs text-sand-800 hover:text-deepgreen-700 transition-colors"
              >
                {topic.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="p-4 border-t border-sand-200 bg-white rounded-b-2xl">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder={t('chatbot.placeholder')}
            className="flex-1 px-4 py-2 border border-sand-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-deepgreen-500 text-sm"
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={!input.trim()}
            className="px-4 py-2 bg-deepgreen-600 text-white rounded-lg hover:bg-deepgreen-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
