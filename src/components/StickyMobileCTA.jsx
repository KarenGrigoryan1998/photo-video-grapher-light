import { useTranslation } from 'react-i18next';
import { MessageCircle } from 'lucide-react';
import { photographerConfig } from '../config/photographer';

const StickyMobileCTA = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  const handleWhatsApp = () => {
    const message = encodeURIComponent(photographerConfig.whatsappMessage[currentLang] || photographerConfig.whatsappMessage.en);
    window.open(`https://wa.me/${photographerConfig.whatsapp}?text=${message}`, '_blank');
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white/95 backdrop-blur-md border-t border-dark-200 p-4 shadow-lg">
      <button
        onClick={handleWhatsApp}
        className="btn-primary w-full py-4 text-base"
      >
        <MessageCircle className="w-5 h-5 mr-2" />
        {t('sticky.bookSession')}
      </button>
    </div>
  );
};

export default StickyMobileCTA;
