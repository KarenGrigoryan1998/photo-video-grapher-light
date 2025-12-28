import { useTranslation } from 'react-i18next';
import { MessageCircle, CheckCircle, Clock, Award } from 'lucide-react';
import { photographerConfig } from '../config/photographer';

const CallToAction = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  const handleWhatsApp = () => {
    const message = encodeURIComponent(photographerConfig.whatsappMessage[currentLang] || photographerConfig.whatsappMessage.en);
    window.open(`https://wa.me/${photographerConfig.whatsapp}?text=${message}`, '_blank');
  };

  const trustItems = [
    { icon: CheckCircle, text: t('cta.trust.freeConsultation') },
    { icon: Clock, text: t('cta.trust.fastResponse') },
    { icon: Award, text: t('cta.trust.quality') },
  ];

  return (
    <section className="section-padding bg-dark-50 relative overflow-hidden">
      {/* Background Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-primary-500/10 rounded-full filter blur-[120px]" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-primary-400/8 rounded-full filter blur-[120px]" />
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-dark-900 mb-6">
            {t('cta.title')}
          </h2>
          
          <p className="text-dark-600 text-lg mb-10 max-w-2xl mx-auto">
            {t('cta.subtitle')}
          </p>

          {/* CTA Button */}
          <button
            onClick={handleWhatsApp}
            className="btn-primary text-lg px-10 py-5 mb-10"
          >
            <MessageCircle className="w-6 h-6 mr-3" />
            {t('cta.button')}
          </button>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-8">
            {trustItems.map((item, index) => (
              <div key={index} className="flex items-center gap-2 text-dark-600">
                <item.icon className="w-5 h-5 text-primary-600" />
                <span className="text-sm">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
