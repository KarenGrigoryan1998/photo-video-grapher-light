import { useTranslation } from 'react-i18next';
import { Star, Quote } from 'lucide-react';
import { photographerConfig } from '../config/photographer';

const Testimonials = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  return (
    <section id="testimonials" className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-dark-900 mb-4">
            {t('testimonials.title')}
          </h2>
          <p className="text-dark-500 text-lg max-w-2xl mx-auto">
            {t('testimonials.subtitle')}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {photographerConfig.testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="card-light p-8 relative"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 w-8 h-8 text-primary-500/20" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary-500 text-primary-500" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-dark-700 mb-6 leading-relaxed">
                "{testimonial.text[currentLang] || testimonial.text.en}"
              </p>

              {/* Client Info */}
              <div className="flex items-center justify-between pt-4 border-t border-dark-200">
                <div>
                  <p className="font-semibold text-dark-900">
                    {testimonial.name[currentLang] || testimonial.name.en}
                  </p>
                  <p className="text-dark-500 text-sm">
                    {testimonial.eventType?.[currentLang] || testimonial.eventType?.en || testimonial.service?.[currentLang] || testimonial.service?.en}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
