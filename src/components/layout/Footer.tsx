'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { FiPhone, FiMail, FiMapPin, FiInstagram, FiYoutube, FiFacebook, FiTwitter } from 'react-icons/fi';

const Footer = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-display font-bold mb-4">DJ Ashok</h3>
            <p className="text-gray-300 mb-4">
              Professional sound system and DJ services for all occasions in Jodhpur, Rajasthan.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors">
                <FiInstagram className="w-6 h-6" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors">
                <FiYoutube className="w-6 h-6" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors">
                <FiFacebook className="w-6 h-6" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors">
                <FiTwitter className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-4">{t('footer.services')}</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/services#jagran" className="text-gray-300 hover:text-white transition-colors">
                  {t('services.jagran.title')}
                </Link>
              </li>
              <li>
                <Link href="/services#satsang" className="text-gray-300 hover:text-white transition-colors">
                  {t('services.satsang.title')}
                </Link>
              </li>
              <li>
                <Link href="/services#wedding" className="text-gray-300 hover:text-white transition-colors">
                  {t('services.wedding.title')}
                </Link>
              </li>
              <li>
                <Link href="/services#mobile" className="text-gray-300 hover:text-white transition-colors">
                  {t('services.mobile.title')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-white transition-colors">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-gray-300 hover:text-white transition-colors">
                  {t('nav.gallery')}
                </Link>
              </li>
              <li>
                <Link href="/equipment" className="text-gray-300 hover:text-white transition-colors">
                  {t('nav.equipment')}
                </Link>
              </li>
              <li>
                <Link href="/testimonials" className="text-gray-300 hover:text-white transition-colors">
                  {t('nav.testimonials')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-white transition-colors">
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-bold mb-4">{t('footer.contact')}</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <FiMapPin className="w-5 h-5 mr-3 mt-1 text-primary-400" />
                <span className="text-gray-300">
                  123 Main Street, Jodhpur, Rajasthan, 342001
                </span>
              </li>
              <li className="flex items-center">
                <FiPhone className="w-5 h-5 mr-3 text-primary-400" />
                <a href="tel:+919876543210" className="text-gray-300 hover:text-white transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center">
                <FiMail className="w-5 h-5 mr-3 text-primary-400" />
                <a href="mailto:info@djashok.com" className="text-gray-300 hover:text-white transition-colors">
                  info@djashok.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-12 pt-6 text-center text-gray-400">
          <p>© {currentYear} DJ Ashok. {t('footer.rights')}.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;