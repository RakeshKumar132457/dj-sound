'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ReactNode } from 'react';

interface ServiceCardProps {
  service: {
    id: string;
    title: string;
    description: string;
    icon: ReactNode;
    image: string;
    color: string;
  };
}

const ServiceCard = ({ service }: ServiceCardProps) => {
  return (
    <div className="card group h-full flex flex-col transition-all duration-300 hover:translate-y-[-5px]">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-r ${service.color} opacity-80 z-10`} />
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 z-20 bg-white/20 backdrop-blur-sm p-3 rounded-full">
          {service.icon}
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold mb-3">{service.title}</h3>
        <p className="text-gray-600 mb-4 flex-grow">{service.description}</p>
        <Link
          href={`/services#${service.id}`}
          className="text-primary-600 font-medium hover:text-primary-700 inline-flex items-center"
        >
          Learn More
          <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </Link>
      </div>
    </div>
  );
};

export default ServiceCard;