import { useTranslation } from 'react-i18next';
import { Check, MessageCircle } from 'lucide-react';
import { photographerConfig } from '../config/photographer';

const Pricing = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  const handleWhatsApp = (packageName) => {
    const message = encodeURIComponent(
      `${photographerConfig.whatsappMessage[currentLang] || photographerConfig.whatsappMessage.en} - ${packageName}`
    );
    window.open(`https://wa.me/${photographerConfig.whatsapp}?text=${message}`, '_blank');
  };

  if (!photographerConfig.showPricing) return null;

  return (
    <section id="pricing" className="section-padding bg-dark-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-dark-900 mb-4">
            {t('pricing.title')}
          </h2>
          <p className="text-dark-500 text-lg max-w-2xl mx-auto">
            {t('pricing.subtitle')}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {photographerConfig.pricing.map((pkg, index) => (
            <div
              key={pkg.id}
              className={`relative rounded-2xl p-8 transition-all duration-300 ${
                pkg.popular
                  ? 'bg-gradient-to-b from-primary-500/10 to-white border-2 border-primary-500/50 scale-105 shadow-xl'
                  : 'bg-white border border-dark-200 hover:border-primary-500/30 hover:shadow-lg'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 bg-gradient-to-r from-primary-500 to-primary-600 text-dark-900 text-sm font-bold rounded-full">
                    {t('pricing.popular')}
                  </span>
                </div>
              )}

              {/* Package Name */}
              <h3 className="text-xl font-bold text-dark-900 mb-2">
                {pkg.name[currentLang] || pkg.name.en}
              </h3>

              {/* Price */}
              <div className="mb-6">
                <span className="text-4xl font-black gradient-text">
                  {pkg.price[currentLang] || pkg.price.en}
                </span>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {(pkg.features[currentLang] || pkg.features.en).map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                    <span className="text-dark-600 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                onClick={() => handleWhatsApp(pkg.name[currentLang] || pkg.name.en)}
                className={`w-full py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                  pkg.popular
                    ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-dark-900 hover:from-primary-400 hover:to-primary-500'
                    : 'bg-dark-100 text-dark-800 hover:bg-dark-200 border border-dark-200'
                }`}
              >
                <MessageCircle className="w-4 h-4" />
                {t('pricing.book')}
              </button>
            </div>
          ))}
        </div>

        {/* Contact for Custom */}
        <p className="text-center text-dark-500 mt-10">
          {t('pricing.contactForPrice')}
        </p>
      </div>
    </section>
  );
};

export default Pricing;
