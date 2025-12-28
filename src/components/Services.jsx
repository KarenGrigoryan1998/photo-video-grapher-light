import { useTranslation } from 'react-i18next';
import { Camera, Video, Heart, Sparkles, Baby, Users, Building } from 'lucide-react';
import { photographerConfig } from '../config/photographer';

const iconMap = {
  Camera: Camera,
  Video: Video,
  Heart: Heart,
  Sparkles: Sparkles,
  Baby: Baby,
  Users: Users,
  Building: Building,
};

const Services = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-dark-900 mb-4">
            {t('services.title')}
          </h2>
          <p className="text-dark-500 text-lg max-w-2xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {photographerConfig.services.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Heart;
            return (
              <div
                key={service.id}
                className="card-light p-8 card-hover group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500/15 to-primary-600/15 flex items-center justify-center mb-6 group-hover:from-primary-500/25 group-hover:to-primary-600/25 transition-all">
                  <IconComponent className="w-7 h-7 text-primary-600" />
                </div>
                
                <h3 className="text-xl font-bold text-dark-900 mb-3">
                  {service.title[currentLang] || service.title.en}
                </h3>
                
                <p className="text-dark-500 leading-relaxed">
                  {service.description[currentLang] || service.description.en}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
