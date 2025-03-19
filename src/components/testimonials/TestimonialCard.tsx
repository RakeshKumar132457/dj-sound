'use client';

import Image from 'next/image';
import { FiStar } from 'react-icons/fi';

interface TestimonialCardProps {
  testimonial: {
    id: number;
    name: string;
    role: string;
    image: string;
    rating: number;
    text: string;
    date: string;
    eventType: string;
  };
}

const TestimonialCard = ({ testimonial }: TestimonialCardProps) => {
  // Render stars
  const renderStars = (count: number) => {
    return Array(5)
      .fill(0)
      .map((_, i) => (
        <FiStar 
          key={i} 
          className={`w-5 h-5 ${i < count ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} 
        />
      ));
  };

  return (
    <div className="card h-full flex flex-col hover:shadow-xl transition-all">
      <div className="p-6 flex flex-col flex-grow">
        {/* Tag */}
        <div className="inline-block bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-xs font-medium mb-4">
          {testimonial.eventType}
        </div>
        
        {/* Rating */}
        <div className="flex mb-4">
          {renderStars(testimonial.rating)}
        </div>
        
        {/* Quote */}
        <blockquote className="text-gray-700 italic mb-6 flex-grow">
          "{testimonial.text}"
        </blockquote>
        
        {/* Author */}
        <div className="flex items-center mt-auto pt-4 border-t border-gray-100">
          <div className="relative w-12 h-12 rounded-full overflow-hidden mr-4">
            <Image
              src={testimonial.image}
              alt={testimonial.name}
              fill
              className="object-cover"
            />
          </div>
          <div>
            <div className="font-bold">{testimonial.name}</div>
            <div className="text-gray-500 text-sm">{testimonial.role}</div>
            <div className="text-gray-400 text-xs mt-1">{testimonial.date}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;