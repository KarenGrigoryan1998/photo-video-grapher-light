import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Phone, Heart, MessageCircle } from 'lucide-react';
import { photographerConfig } from '../config/photographer';

const Hero = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  const videoRef = useRef(null);
  const [videoSrc, setVideoSrc] = useState(
    '/hero-reel.mp4'
  );

  const handleWhatsApp = () => {
    const message = encodeURIComponent(photographerConfig.whatsappMessage[currentLang] || photographerConfig.whatsappMessage.en);
    window.open(`https://wa.me/${photographerConfig.whatsapp}?text=${message}`, '_blank');
  };

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const tryPlay = async () => {
      try {
        await el.play();
      } catch {
        // Autoplay can still be blocked in some cases; user can tap to play.
      }
    };

    tryPlay();
  }, [videoSrc]);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-amber-50/80 via-orange-50/40 to-stone-100/60">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #000 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        
        {/* Elegant decorative shapes */}
        <div className="absolute top-20 right-10 w-72 h-72 border border-primary-300/20 rounded-full" />
        <div className="absolute top-32 right-20 w-48 h-48 border border-primary-300/15 rounded-full" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-gradient-to-tr from-primary-100/40 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-32 w-64 h-64 bg-gradient-to-bl from-amber-100/30 to-transparent rounded-full blur-2xl" />
      </div>

      <div className="container-custom relative z-10 pt-28 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/10 border border-primary-400/30 rounded-full mb-6 animate-fade-in-up">
              <Heart className="w-4 h-4 text-primary-600" fill="currentColor" />
              <span className="text-sm font-medium text-primary-700">Wedding Photo & Video</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-black text-dark-900 mb-6 animate-fade-in-up leading-[1.1]">
              {t('hero.headline')}
            </h1>
            
            <p className="text-lg md:text-xl text-dark-500 mb-8 max-w-xl animate-fade-in-up leading-relaxed" style={{ animationDelay: '0.1s' }}>
              {t('hero.subheadline')}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <button
                onClick={handleWhatsApp}
                className="btn-primary text-base px-8 py-4 group shadow-lg shadow-primary-500/20"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                {t('hero.bookSession')}
              </button>
              
              <a
                href={`tel:${photographerConfig.phone}`}
                className="btn-secondary text-base px-8 py-4"
              >
                <Phone className="w-5 h-5 mr-2" />
                {t('hero.callNow')}
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <div className="text-center sm:text-left">
                <div className="text-3xl md:text-4xl font-black text-primary-600">{photographerConfig.stats.yearsExperience}</div>
                <div className="text-dark-500 text-sm mt-1">{t('hero.badges.yearsExperience')}</div>
              </div>
              <div className="text-center sm:text-left border-l border-dark-200 pl-6">
                <div className="text-3xl md:text-4xl font-black text-primary-600">{photographerConfig.stats.projects}</div>
                <div className="text-dark-500 text-sm mt-1">{t('hero.badges.projects')}</div>
              </div>
              <div className="text-center sm:text-left border-l border-dark-200 pl-6">
                <div className="text-3xl md:text-4xl font-black text-primary-600">{photographerConfig.stats.clients}</div>
                <div className="text-dark-500 text-sm mt-1">{t('hero.badges.clients')}</div>
              </div>
            </div>
          </div>

          {/* Right - Featured Image Grid */}
          <div className="order-1 lg:order-2 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative">
              {/* Main Image */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-dark-900/10">
                <video
                  ref={videoRef}
                  key={videoSrc}
                  className="w-full h-[400px] lg:h-[500px] object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster="https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop"
                  onLoadedMetadata={() => {
                    const el = videoRef.current;
                    if (!el) return;
                    const p = el.play();
                    if (p && typeof p.catch === 'function') p.catch(() => {});
                  }}
                  onCanPlay={() => {
                    const el = videoRef.current;
                    if (!el) return;
                    const p = el.play();
                    if (p && typeof p.catch === 'function') p.catch(() => {});
                  }}
                >
                  <source
                    src={videoSrc}
                    type="video/mp4"
                  />
                </video>
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/30 via-transparent to-transparent" />
              </div>
              
              {/* Floating accent card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-xl shadow-dark-900/10 border border-dark-100 animate-float hidden sm:block">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                    <Heart className="w-6 h-6 text-white" fill="currentColor" />
                  </div>
                  <div>
                    <div className="text-dark-900 font-bold">500+</div>
                    <div className="text-dark-500 text-sm">Happy Couples</div>
                  </div>
                </div>
              </div>

              {/* Decorative frame */}
              <div className="absolute -top-4 -right-4 w-full h-full border-2 border-primary-300/30 rounded-2xl -z-10" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom separator */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 60V30C240 10 480 0 720 0C960 0 1200 10 1440 30V60H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
