'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';

interface TestimonialCardProps {
  content: string;
  author: string;
  role?: string;
  image?: string;
  eventType: string;
  index: number;
}

const TestimonialCard = ({
  content,
  author,
  role,
  image = 'https://placehold.co/80x80',
  eventType,
  index,
}: TestimonialCardProps) => {
  return (
    <motion.div
      className="card p-6 md:p-8"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true, margin: '-50px' }}
    >
      <div className="flex justify-between items-start mb-6">
        <FaQuoteLeft className="text-4xl text-primary/20" />
        <span className="text-sm font-medium px-3 py-1 bg-accent/20 text-secondary rounded-full">
          {eventType}
        </span>
      </div>

      <p className="text-gray-700 mb-6 italic">{content}</p>

      <div className="flex items-center gap-4">
        <div className="relative w-12 h-12 rounded-full overflow-hidden">
          <Image
            src={image}
            alt={author}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <h4 className="font-semibold text-secondary">{author}</h4>
          {role && (
            <p className="text-sm text-gray-600">{role}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;