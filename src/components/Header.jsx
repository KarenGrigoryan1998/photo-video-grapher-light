import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, X, Camera, Globe } from 'lucide-react';
import { photographerConfig } from '../config/photographer';

const Header = () => {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const languages = [
    { code: 'hy', label: '🇦🇲 ՀԱՅ' },
    { code: 'en', label: '🇬🇧 ENG' },
    { code: 'ru', label: '🇷🇺 РУС' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { key: 'home', href: '#home' },
    { key: 'services', href: '#services' },
    { key: 'portfolio', href: '#portfolio' },
    { key: 'testimonials', href: '#testimonials' },
    { key: 'contact', href: '#contact' }
  ];

  const changeLanguage = (langCode) => {
    i18n.changeLanguage(langCode);
    setLangMenuOpen(false);
  };

  const handleWhatsApp = () => {
    const currentLang = i18n.language;
    const message = encodeURIComponent(photographerConfig.whatsappMessage[currentLang] || photographerConfig.whatsappMessage.en);
    window.open(`https://wa.me/${photographerConfig.whatsapp}?text=${message}`, '_blank');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md border-b border-dark-200 shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3">
            {photographerConfig.logo ? (
              <img
                src={photographerConfig.logo}
                alt={`${photographerConfig.name} logo`}
                className="h-12 w-auto object-contain"
              />
            ) : (
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                <Camera className="w-5 h-5 text-dark-900" />
              </div>
            )}
            <div className="flex flex-col">
              <span className="font-bold text-xl text-dark-900 leading-tight">
                {photographerConfig.name}
              </span>
              {photographerConfig.tagline && (
                <span className="text-xs text-primary-400 tracking-wider uppercase">
                  {photographerConfig.tagline}
                </span>
              )}
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="text-dark-600 font-medium transition-colors hover:text-primary-600"
              >
                {t(`nav.${item.key}`)}
              </a>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center gap-1 px-3 py-2 rounded-lg text-dark-600 hover:text-dark-900 hover:bg-dark-100 transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span className="text-sm font-medium uppercase">{i18n.language}</span>
              </button>
              
              {langMenuOpen && (
                <div className="absolute right-0 top-full mt-2 bg-white border border-dark-200 rounded-lg shadow-xl py-2 min-w-[100px]">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => changeLanguage(lang.code)}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-dark-100 transition-colors ${
                        i18n.language === lang.code ? 'text-primary-600 font-semibold' : 'text-dark-600'
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* CTA Button */}
            <button
              onClick={handleWhatsApp}
              className="btn-primary"
            >
              {t('nav.bookSession')}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-dark-800"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border border-dark-200 rounded-2xl mt-2 p-6 shadow-lg animate-fade-in-down">
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-dark-700 font-medium py-2 hover:text-primary-600 transition-colors"
                >
                  {t(`nav.${item.key}`)}
                </a>
              ))}
            </nav>
            
            <div className="flex gap-2 mt-6 pt-6 border-t border-dark-200">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    changeLanguage(lang.code);
                    setIsMenuOpen(false);
                  }}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                    i18n.language === lang.code
                      ? 'bg-primary-500 text-dark-900'
                      : 'bg-dark-100 text-dark-600 hover:bg-dark-200'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
            
            <button
              onClick={() => {
                handleWhatsApp();
                setIsMenuOpen(false);
              }}
              className="btn-primary w-full mt-4"
            >
              {t('nav.bookSession')}
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
