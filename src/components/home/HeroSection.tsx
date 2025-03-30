'use client';

import { useLanguage } from '@/context/LanguageContext';
import Link from 'next/link';
import { FiMusic, FiVolume2, FiChevronDown } from 'react-icons/fi';
import heroImage from '../../../public/images/hero.jpeg'

const HeroSection = () => {
  const { t } = useLanguage();

  const scrollToServices = () => {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen flex items-center">
      {/* Video or Image Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50 z-10" />
        <div 
          className="w-full h-full bg-cover bg-center" 
          style={{ 
            backgroundImage: `url(${heroImage.src})` 
          }}
        />
      </div>
      
      {/* Hero Content */}
      <div className="container mx-auto px-4 relative z-20 text-white">
        <div className="max-w-3xl" data-aos="fade-up">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4">
            {t('hero.title')}
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-100">
            {t('hero.subtitle')}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link 
              href="/contact" 
              className="btn-primary flex items-center justify-center"
            >
              <FiMusic className="mr-2" />
              {t('hero.cta')}
            </Link>
            <button 
              onClick={scrollToServices}
              className="btn-outline flex items-center justify-center"
            >
              <FiVolume2 className="mr-2" />
              {t('hero.learnMore')}
            </button>
          </div>
        </div>
      </div>
      
      {/* Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white text-center animate-bounce">
        <button 
          onClick={scrollToServices} 
          className="focus:outline-none"
          aria-label="Scroll to services"
        >
          <FiChevronDown className="w-8 h-8" />
        </button>
      </div>
      
      {/* Decorative Sound Waves */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/30 to-transparent" />
    </section>
  );
};

export default HeroSection;
