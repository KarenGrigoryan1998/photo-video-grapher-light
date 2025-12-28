import { useTranslation } from 'react-i18next';
import { Camera, Film, Award, Clock, Eye } from 'lucide-react';
import { photographerConfig } from '../config/photographer';

const iconMap = {
  Camera: Camera,
  Film: Film,
  Award: Award,
  Clock: Clock,
  Eye: Eye,
};

const WhyUs = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-dark-900 mb-4">
            {t('whyUs.title')}
          </h2>
          <p className="text-dark-500 text-lg max-w-2xl mx-auto">
            {t('whyUs.subtitle')}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          {photographerConfig.whyChooseUs.map((item, index) => {
            const IconComponent = iconMap[item.icon] || Camera;
            return (
              <div
                key={item.id}
                className="text-center group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500/15 to-primary-600/15 flex items-center justify-center mx-auto mb-6 group-hover:from-primary-500/25 group-hover:to-primary-600/25 transition-all border border-primary-500/20 group-hover:border-primary-500/40">
                  <IconComponent className="w-8 h-8 text-primary-600" />
                </div>
                
                <h3 className="text-xl font-bold text-dark-900 mb-3">
                  {item.title[currentLang] || item.title.en}
                </h3>
                
                <p className="text-dark-500 leading-relaxed">
                  {item.description[currentLang] || item.description.en}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
