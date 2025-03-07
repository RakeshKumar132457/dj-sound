'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaSearch, FaTimes } from 'react-icons/fa';

interface GalleryItemProps {
  image: string;
  title: string;
  category: string;
  date: string;
  index: number;
}

const GalleryItem = ({ image, title, category, date, index }: GalleryItemProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <motion.div
        className="group relative overflow-hidden rounded-lg aspect-square"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: index * 0.05 }}
        viewport={{ once: true, margin: '-50px' }}
      >
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
          <h3 className="text-white font-medium">{title}</h3>
          <p className="text-white/80 text-sm">{category}</p>
        </div>
        
        {/* View button */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary p-3 rounded-full text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
          aria-label="View image"
        >
          <FaSearch />
        </button>
        
        {/* Date badge */}
        <div className="absolute top-3 right-3 bg-accent text-secondary text-xs font-medium px-2 py-1 rounded">
          {date}
        </div>
      </motion.div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/90">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative max-w-4xl w-full"
          >
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute -top-12 right-0 text-white hover:text-primary p-2 z-50"
              aria-label="Close modal"
            >
              <FaTimes className="text-2xl" />
            </button>
            
            <div className="relative aspect-video rounded-lg overflow-hidden">
              <Image
                src={image}
                alt={title}
                fill
                className="object-cover"
              />
            </div>
            
            <div className="bg-white p-4 rounded-b-lg">
              <h3 className="font-semibold text-xl text-secondary">{title}</h3>
              <div className="flex justify-between items-center mt-2">
                <span className="text-primary font-medium">{category}</span>
                <span className="text-gray-600">{date}</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
};

export default GalleryItem;