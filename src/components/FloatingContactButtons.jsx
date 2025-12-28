import { useTranslation } from 'react-i18next';
import { Phone, MessageCircle } from 'lucide-react';
import { photographerConfig } from '../config/photographer';

const FloatingContactButtons = () => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language;

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      photographerConfig.whatsappMessage[currentLang] || photographerConfig.whatsappMessage.en
    );
    window.open(`https://wa.me/${photographerConfig.whatsapp}?text=${message}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 hidden lg:flex flex-col gap-3">
      <button
        type="button"
        onClick={() => window.open(`tel:${photographerConfig.phone}`)}
        className="floating-contact-btn floating-contact-btn--phone"
        aria-label="Call"
      >
        <Phone className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={handleWhatsApp}
        className="floating-contact-btn floating-contact-btn--whatsapp"
        aria-label="WhatsApp"
      >
        <MessageCircle className="w-5 h-5" />
      </button>
    </div>
  );
};

export default FloatingContactButtons;
