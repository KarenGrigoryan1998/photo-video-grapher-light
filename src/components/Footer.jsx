import { useTranslation } from 'react-i18next';
import { Camera, Instagram, Facebook, Youtube, Heart } from 'lucide-react';
import { photographerConfig } from '../config/photographer';

const Footer = () => {
  const { t } = useTranslation();

  const navLinks = [
    { key: 'home', href: '#home' },
    { key: 'services', href: '#services' },
    { key: 'portfolio', href: '#portfolio' },
    { key: 'testimonials', href: '#testimonials' },
    { key: 'contact', href: '#contact' },
  ];

  const socialLinks = [
    { icon: Instagram, href: photographerConfig.social.instagram, label: 'Instagram' },
    { icon: Facebook, href: photographerConfig.social.facebook, label: 'Facebook' },
    { icon: Youtube, href: photographerConfig.social.youtube, label: 'YouTube' },
  ];

  return (
    <footer className="bg-dark-900 border-t border-dark-800">
      <div className="container-custom py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-3 mb-4">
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
                <span className="font-bold text-xl text-white leading-tight">
                  {photographerConfig.name}
                </span>
                {photographerConfig.tagline && (
                  <span className="text-xs text-primary-400 tracking-wider uppercase">
                    {photographerConfig.tagline}
                  </span>
                )}
              </div>
            </a>
            <p className="text-dark-400 text-sm leading-relaxed">
              {t('footer.description')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4">{t('footer.quickLinks')}</h4>
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.key}
                  href={link.href}
                  className="text-dark-400 hover:text-primary-400 transition-colors text-sm"
                >
                  {t(`nav.${link.key}`)}
                </a>
              ))}
            </nav>
          </div>

          {/* Social & Contact */}
          <div>
            <h4 className="font-bold text-white mb-4">{t('footer.socialHeading')}</h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-dark-800 flex items-center justify-center text-dark-400 hover:text-primary-400 hover:bg-dark-700 transition-all"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
            <p className="text-dark-400 text-sm mt-4">
              {photographerConfig.phone}
            </p>
            <p className="text-dark-400 text-sm mt-4">
              {photographerConfig.email}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-dark-800">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-dark-500 text-sm">
              © {new Date().getFullYear()} {photographerConfig.name}. {t('footer.rights')}
            </p>
            <p className="text-dark-500 text-sm flex items-center gap-1">
              {t('footer.madeWith')} <Heart className="w-4 h-4 text-primary-500 fill-primary-500" />
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
