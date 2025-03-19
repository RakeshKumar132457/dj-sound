'use client';

import { useLanguage } from '@/context/LanguageContext';
import Link from 'next/link';
import { FiMusic, FiUsers, FiHeart, FiTruck } from 'react-icons/fi';
import ServiceCard from '@/components/services/ServiceCard';

const ServiceSection = () => {
  const { t } = useLanguage();

  const services = [
    {
      id: 'jagran',
      title: t('services.jagran.title'),
      description: t('services.jagran.description'),
      icon: <FiMusic className="w-8 h-8" />,
      image: 'https://placehold.co/600x400',
      color: 'from-primary-400 to-primary-600',
    },
    {
      id: 'satsang',
      title: t('services.satsang.title'),
      description: t('services.satsang.description'),
      icon: <FiUsers className="w-8 h-8" />,
      image: 'https://placehold.co/600x400',
      color: 'from-secondary-400 to-secondary-600',
    },
    {
      id: 'wedding',
      title: t('services.wedding.title'),
      description: t('services.wedding.description'),
      icon: <FiHeart className="w-8 h-8" />,
      image: 'https://placehold.co/600x400',
      color: 'from-accent-400 to-accent-600',
    },
    {
      id: 'mobile',
      title: t('services.mobile.title'),
      description: t('services.mobile.description'),
      icon: <FiTruck className="w-8 h-8" />,
      image: 'https://placehold.co/600x400',
      color: 'from-primary-600 to-secondary-600',
    },
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="section-title mx-auto after:left-1/2 after:-translate-x-1/2">
            {t('services.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={service.id} data-aos="fade-up" data-aos-delay={index * 100}>
              <ServiceCard service={service} />
            </div>
          ))}
        </div>

        <div className="text-center mt-12" data-aos="fade-up">
          <Link href="/services" className="btn-primary inline-flex items-center">
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;