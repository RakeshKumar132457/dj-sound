'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import GalleryItem from '@/components/GalleryItem';
import { FaSearch } from 'react-icons/fa';

export default function GalleryPage() {
  // Gallery filter categories
  const categories = [
    'All',
    'Jagran',
    'Satsang',
    'Wedding',
    'Baraat',
    'Equipment'
  ];

  const [activeFilter, setActiveFilter] = useState('All');

  // Gallery items data
  const galleryItems = [
    {
      image: 'https://placehold.co/600x600',
      title: 'Wedding DJ Setup',
      category: 'Wedding',
      date: 'Dec 2023'
    },
    {
      image: 'https://placehold.co/600x600',
      title: 'Jagran Night Event',
      category: 'Jagran',
      date: 'Nov 2023'
    },
    {
      image: 'https://placehold.co/600x600',
      title: 'Satsang Sound System',
      category: 'Satsang',
      date: 'Oct 2023'
    },
    {
      image: 'https://placehold.co/600x600',
      title: 'Baraat Mobile DJ',
      category: 'Baraat',
      date: 'Sep 2023'
    },
    {
      image: 'https://placehold.co/600x600',
      title: 'Premium Sound Equipment',
      category: 'Equipment',
      date: 'Aug 2023'
    },
    {
      image: 'https://placehold.co/600x600',
      title: 'Wedding Reception Party',
      category: 'Wedding',
      date: 'Jul 2023'
    },
    {
      image: 'https://placehold.co/600x600',
      title: 'Night Jagran Setup',
      category: 'Jagran',
      date: 'Jun 2023'
    },
    {
      image: 'https://placehold.co/600x600',
      title: 'Outdoor Wedding DJ',
      category: 'Wedding',
      date: 'May 2023'
    },
    {
      image: 'https://placehold.co/600x600',
      title: 'Satsang Event',
      category: 'Satsang',
      date: 'Apr 2023'
    },
    {
      image: 'https://placehold.co/600x600',
      title: 'Traditional Baraat',
      category: 'Baraat',
      date: 'Mar 2023'
    },
    {
      image: 'https://placehold.co/600x600',
      title: 'DJ Console Setup',
      category: 'Equipment',
      date: 'Feb 2023'
    },
    {
      image: 'https://placehold.co/600x600',
      title: 'Wedding Lighting',
      category: 'Wedding',
      date: 'Jan 2023'
    }
  ];

  // Filter items based on active category
  const filteredItems = activeFilter === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-40 pb-20 bg-dark overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-dark/80 z-10"></div>
          <Image
            src="https://placehold.co/1920x600"
            alt="DJ Ashoke Gallery"
            layout="fill"
            objectFit="cover"
            className="z-0"
          />
        </div>
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center text-white max-w-3xl mx-auto"
          >
            <h1 className="heading-1 text-white mb-6">Our Gallery</h1>
            <p className="text-lg">
              Browse through our collection of event photos showcasing our services 
              for jagrans, satsangs, weddings, and more.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20">
        <div className="container-custom">
          {/* Filter buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {categories.map((category, index) => (
              <button
                key={index}
                onClick={() => setActiveFilter(category)}
                className={`px-4 py-2 rounded-full transition-all ${
                  activeFilter === category
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* Gallery grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredItems.map((item, index) => (
              <GalleryItem
                key={index}
                image={item.image}
                title={item.title}
                category={item.category}
                date={item.date}
                index={index}
              />
            ))}
          </div>

          {/* Empty state */}
          {filteredItems.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="bg-gray-100 rounded-full p-6 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <FaSearch className="text-2xl text-gray-400" />
              </div>
              <h3 className="text-xl font-medium text-gray-700 mb-2">No items found</h3>
              <p className="text-gray-500">
                No gallery items found for the selected category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Video Showcase */}
      <section className="py-20 bg-light-dark">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="heading-2 mb-6">Video Highlights</h2>
            <p className="text-gray-700">
              Watch videos from our events to get a better feel for our DJ services in action.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <VideoCard 
              thumbnail="https://placehold.co/640x360"
              title="Wedding DJ Experience"
              duration="2:45"
              description="Highlights from a grand wedding reception in Jodhpur."
              index={0}
            />
            <VideoCard 
              thumbnail="https://placehold.co/640x360"
              title="Jagran Event Showcase"
              duration="3:10"
              description="A spiritual night with our premium sound setup for jagran."
              index={1}
            />
            <VideoCard 
              thumbnail="https://placehold.co/640x360"
              title="Baraat Procession"
              duration="1:58"
              description="Mobile DJ setup for a traditional baraat procession."
              index={2}
            />
            <VideoCard 
              thumbnail="https://placehold.co/640x360"
              title="Satsang Sound System"
              duration="2:30"
              description="Crystal clear audio for a major satsang event in Rajasthan."
              index={3}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-secondary">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-2 text-white mb-6">Want to See More?</h2>
            <p className="text-white/80 text-lg mb-8 max-w-3xl mx-auto">
              Follow us on social media to see more photos and videos from our recent events.
              Or contact us directly to discuss your upcoming event.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-primary bg-accent text-secondary hover:bg-accent-dark"
              >
                Visit Our YouTube Channel
              </a>
              <a href="/contact" className="btn-outline border-white text-white hover:bg-white hover:text-secondary">
                Book an Event
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

// Video Card Component
const VideoCard = ({ 
  thumbnail, 
  title, 
  duration, 
  description, 
  index 
}: { 
  thumbnail: string; 
  title: string; 
  duration: string; 
  description: string; 
  index: number;
}) => {
  return (
    <motion.div
      className="card overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      <div className="relative aspect-video">
        <Image
          src={thumbnail}
          alt={title}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
          <button className="bg-primary hover:bg-primary-dark text-white rounded-full w-16 h-16 flex items-center justify-center transition-transform hover:scale-110">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 ml-1">
              <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
        <div className="absolute bottom-3 right-3 bg-dark/70 text-white text-xs px-2 py-1 rounded">
          {duration}
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-semibold text-xl text-secondary mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </motion.div>
  );
};