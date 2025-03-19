'use client';

import { useLanguage } from '@/context/LanguageContext';
import Link from 'next/link';
import Image from 'next/image';

const GalleryPreview = () => {
  const { t } = useLanguage();

  // Sample gallery images
  const galleryImages = [
    {
      src: 'https://placehold.co/600x400',
      alt: 'Jagran event with DJ Ashok',
      category: 'Jagran',
    },
    {
      src: 'https://placehold.co/600x400',
      alt: 'Satsang setup by DJ Ashok',
      category: 'Satsang',
    },
    {
      src: 'https://placehold.co/600x400',
      alt: 'Wedding DJ setup',
      category: 'Wedding',
    },
    {
      src: 'https://placehold.co/600x400',
      alt: 'Mobile DJ for baraat',
      category: 'Baraat',
    },
    {
      src: 'https://placehold.co/600x400',
      alt: 'Sound system setup',
      category: 'Equipment',
    },
    {
      src: 'https://placehold.co/600x400',
      alt: 'DJ Ashok performing',
      category: 'Performance',
    },
  ];

  return (
    <section className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="section-title mx-auto after:left-1/2 after:-translate-x-1/2">
            {t('gallery.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('gallery.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="relative group overflow-hidden rounded-lg shadow-md"
              data-aos="fade-up"
              data-aos-delay={index * 50}
            >
              <div className="relative h-64">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-white text-center p-4">
                    <div className="text-sm font-medium mb-2">{image.category}</div>
                    <div className="text-lg font-bold">{image.alt}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12" data-aos="fade-up">
          <Link href="/gallery" className="btn-primary inline-flex items-center">
            View Full Gallery
          </Link>
        </div>
      </div>
    </section>
  );
};

export default GalleryPreview;