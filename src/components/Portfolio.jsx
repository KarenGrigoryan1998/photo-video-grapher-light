import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Play, X, ZoomIn, ZoomOut } from 'lucide-react';
import { photographerConfig } from '../config/photographer';

const Portfolio = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeItem, setActiveItem] = useState(null);
  const [isZoomed, setIsZoomed] = useState(false);

  const filters = [
    { key: 'all', label: t('portfolio.categories.all') },
    { key: 'wedding', label: t('portfolio.categories.wedding') },
    { key: 'lovestory', label: t('portfolio.categories.lovestory') },
    { key: 'baptism', label: t('portfolio.categories.baptism') },
    { key: 'family', label: t('portfolio.categories.family') },
  ];

  const filteredItems = activeFilter === 'all' 
    ? photographerConfig.portfolio 
    : photographerConfig.portfolio.filter(item => item.category === activeFilter);

  const closeModal = () => {
    setActiveItem(null);
    setIsZoomed(false);
  };

  useEffect(() => {
    if (!activeItem) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeModal();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeItem]);

  return (
    <section id="portfolio" className="section-padding bg-dark-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-dark-900 mb-4">
            {t('portfolio.title')}
          </h2>
          <p className="text-dark-500 text-lg max-w-2xl mx-auto">
            {t('portfolio.subtitle')}
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === filter.key
                  ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-dark-900'
                  : 'bg-white text-dark-600 hover:bg-dark-100 hover:text-dark-900 border border-dark-200'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="group relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer"
              style={{ animationDelay: `${index * 0.05}s` }}
              role="button"
              tabIndex={0}
              onClick={() => {
                setActiveItem(item);
                setIsZoomed(false);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveItem(item);
                  setIsZoomed(false);
                }
              }}
            >
              <img
                src={item.image}
                alt={item.title[currentLang] || item.title.en}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-white font-medium text-sm">
                    {item.title[currentLang] || item.title.en}
                  </p>
                </div>
              </div>

              {/* Video Play Icon */}
              {item.type === 'video' && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center group-hover:bg-primary-500 transition-all shadow-lg">
                    <Play className="w-6 h-6 text-dark-800 group-hover:text-dark-900 ml-1" />
                  </div>
                </div>
              )}

              <button
                type="button"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm border border-dark-200 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveItem(item);
                  setIsZoomed(item.type !== 'video');
                }}
                aria-label="Zoom"
              >
                <ZoomIn className="w-5 h-5 text-dark-800" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-dark-900/60 backdrop-blur-sm p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-5xl">
            <div className="relative overflow-hidden rounded-2xl bg-white shadow-2xl">
              <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
                {activeItem.type !== 'video' && (
                  <button
                    type="button"
                    className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm border border-dark-200 flex items-center justify-center shadow-lg"
                    onClick={() => setIsZoomed((v) => !v)}
                    aria-label={isZoomed ? 'Zoom out' : 'Zoom in'}
                  >
                    {isZoomed ? (
                      <ZoomOut className="w-5 h-5 text-dark-800" />
                    ) : (
                      <ZoomIn className="w-5 h-5 text-dark-800" />
                    )}
                  </button>
                )}

                <button
                  type="button"
                  className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm border border-dark-200 flex items-center justify-center shadow-lg"
                  onClick={closeModal}
                  aria-label="Close"
                >
                  <X className="w-5 h-5 text-dark-800" />
                </button>
              </div>

              <div className="relative">
                {activeItem.type === 'video' ? (
                  <video
                    className="w-full max-h-[80vh] object-contain bg-dark-900"
                    controls
                    autoPlay
                    playsInline
                  >
                    <source src={activeItem.video || activeItem.src || activeItem.image} type="video/mp4" />
                  </video>
                ) : (
                  <div className="w-full max-h-[80vh] bg-dark-50 flex items-center justify-center overflow-auto">
                    <img
                      src={activeItem.image}
                      alt={activeItem.title[currentLang] || activeItem.title.en}
                      className="max-h-[80vh] w-auto transition-transform duration-200"
                      style={{ transform: `scale(${isZoomed ? 1.8 : 1})` }}
                    />
                  </div>
                )}

                <div className="px-5 py-4 border-t border-dark-100">
                  <p className="text-dark-900 font-semibold">
                    {activeItem.title[currentLang] || activeItem.title.en}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;
