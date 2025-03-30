'use client';

import { useLanguage } from '@/context/LanguageContext';
import Image from 'next/image';
import { FiAward, FiCalendar, FiUsers } from 'react-icons/fi';

const AboutSection = () => {
  const { t } = useLanguage();

  const stats = [
    {
      icon: <FiAward className="w-8 h-8 text-primary-500" />,
      value: '10+',
      label: t('about.experience'),
    },
    {
      icon: <FiCalendar className="w-8 h-8 text-primary-500" />,
      value: '1,000+',
      label: t('about.events'),
    },
    {
      icon: <FiUsers className="w-8 h-8 text-primary-500" />,
      value: '500+',
      label: t('about.clients'),
    },
  ];

  return (
    <section id="about" className="py-20 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative" data-aos="fade-right">
            <div className="relative h-[500px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="https://placehold.co/800x1000"
                alt="DJ Ashok performing at an event"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary-500 rounded-lg z-[-1] hidden lg:block" />
            <div className="absolute -top-6 -left-6 w-48 h-48 bg-accent-500 rounded-lg z-[-1] hidden lg:block" />
          </div>

          {/* Content */}
          <div data-aos="fade-left">
            <h2 className="section-title">{t('about.title')}</h2>
            <p className="text-gray-300 mb-8 text-lg">
              {t('about.description')}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-lg shadow-md text-center"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className="flex justify-center mb-4">{stat.icon}</div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;