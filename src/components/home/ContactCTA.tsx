'use client';

import { useLanguage } from '@/context/LanguageContext';
import Link from 'next/link';
import { FiCalendar } from 'react-icons/fi';

const ContactCTA = () => {
  const { t } = useLanguage();

  return (
    <section className="relative py-20 bg-primary-600 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-dj-pattern bg-repeat opacity-50" />
      </div>
      
      {/* Sound Wave Decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-white/10" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Ready to Make Your Event Memorable?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Contact DJ Ashok today to discuss your event requirements and get a personalized quote. Book early to ensure availability!
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center bg-white text-primary-700 px-8 py-4 rounded-lg font-bold shadow-lg hover:bg-gray-100 transition-colors"
          >
            <FiCalendar className="mr-2" />
            {t('contact.title')}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;