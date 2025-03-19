'use client';

import { useEffect, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import PageHeader from '@/components/common/PageHeader';
import GalleryGrid from '@/components/gallery/GalleryGrid';
import ContactCTA from '@/components/home/ContactCTA';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function GalleryPage() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('all');
  
  // Initialize AOS animation library
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  // Gallery categories
  const categories = [
    { id: 'all', name: 'All Events' },
    { id: 'jagran', name: 'Jagran' },
    { id: 'satsang', name: 'Satsang' },
    { id: 'wedding', name: 'Wedding' },
    { id: 'baraat', name: 'Baraat' },
    { id: 'equipment', name: 'Equipment' },
  ];

  // Gallery images
  const galleryImages = [
    {
      id: 1,
      src: 'https://placehold.co/800x600',
      alt: 'Jagran event with full setup',
      category: 'jagran',
      title: 'Jagran at City Palace',
    },
    {
      id: 2,
      src: 'https://placehold.co/800x600',
      alt: 'Satsang with sound system',
      category: 'satsang',
      title: 'Satsang at Ashram',
    },
    {
      id: 3,
      src: 'https://placehold.co/800x600',
      alt: 'Wedding DJ setup',
      category: 'wedding',
      title: 'Royal Wedding DJ',
    },
    {
      id: 4,
      src: 'https://placehold.co/800x600',
      alt: 'Mobile baraat DJ',
      category: 'baraat',
      title: 'Mobile Baraat System',
    },
    {
      id: 5,
      src: 'https://placehold.co/800x600',
      alt: 'Premium sound equipment',
      category: 'equipment',
      title: 'Premium JBL System',
    },
    {
      id: 6,
      src: 'https://placehold.co/800x600',
      alt: 'Jagran night view',
      category: 'jagran',
      title: 'Night Jagran Event',
    },
    {
      id: 7,
      src: 'https://placehold.co/800x600',
      alt: 'Wedding celebration',
      category: 'wedding',
      title: 'Wedding Dance Floor',
    },
    {
      id: 8,
      src: 'https://placehold.co/800x600',
      alt: 'Sound mixer equipment',
      category: 'equipment',
      title: 'Professional Mixer Console',
    },
    {
      id: 9,
      src: 'https://placehold.co/800x600',
      alt: 'Baraat celebration',
      category: 'baraat',
      title: 'Energetic Baraat Procession',
    },
    {
      id: 10,
      src: 'https://placehold.co/800x600',
      alt: 'Satsang gathering',
      category: 'satsang',
      title: 'Evening Satsang',
    },
    {
      id: 11,
      src: 'https://placehold.co/800x600',
      alt: 'Lighting setup',
      category: 'equipment',
      title: 'LED Light Setup',
    },
    {
      id: 12,
      src: 'https://placehold.co/800x600',
      alt: 'Wedding venue',
      category: 'wedding',
      title: 'Hotel Wedding Setup',
    },
  ];

  // Filter images based on active category
  const filteredImages = activeFilter === 'all' 
    ? galleryImages 
    : galleryImages.filter(image => image.category === activeFilter);

  return (
    <div className="pt-16">
      {/* Page Header */}
      <PageHeader
        title={t('gallery.title')}
        subtitle={t('gallery.subtitle')}
        bgImage="https://placehold.co/1920x600"
      />
      
      {/* Gallery Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Category Filters */}
          <div className="flex flex-wrap justify-center mb-12 gap-2" data-aos="fade-up">
            {categories.map(category => (
              <button
                key={category.id}
                className={`px-4 py-2 rounded-full transition-all ${
                  activeFilter === category.id
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                onClick={() => setActiveFilter(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>
          
          {/* Gallery Grid */}
          <GalleryGrid images={filteredImages} />
          
        </div>
      </section>
      
      {/* Video Highlights */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="section-title mx-auto after:left-1/2 after:-translate-x-1/2">
              Video Highlights
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the energy and atmosphere of our events
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((index) => (
              <div key={index} className="rounded-xl overflow-hidden shadow-md" data-aos="fade-up">
                <div className="relative aspect-video bg-gray-200 flex items-center justify-center">
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center">
                      <div className="w-0 h-0 border-t-8 border-b-8 border-l-12 border-transparent border-l-white ml-1"></div>
                    </div>
                  </div>
                  <p className="text-white text-center">Video Preview {index}</p>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg">Event Video {index}</h3>
                  <p className="text-gray-600">Description of the event and highlights in this video.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Contact CTA */}
      <ContactCTA />
    </div>
  );
}