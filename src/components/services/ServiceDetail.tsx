'use client';

import Image from 'next/image';
import { ReactNode } from 'react';

interface ServiceDetailProps {
  service: {
    id: string;
    title: string;
    description: string;
    icon: ReactNode;
    image: string;
    features: string[];
    color: string;
  };
  isReversed?: boolean;
}

const ServiceDetail = ({ service, isReversed = false }: ServiceDetailProps) => {
  return (
    <div
      id={service.id}
      className="scroll-mt-20"
      data-aos={isReversed ? "fade-left" : "fade-right"}
    >
      <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
        isReversed ? 'lg:flex-row-reverse' : ''
      }`}>
        {/* Image */}
        <div className={`${isReversed ? 'lg:order-2' : ''}`}>
          <div className="relative h-96 rounded-xl overflow-hidden">
            <div className={`absolute inset-0 bg-gradient-to-r ${service.color} opacity-20 z-10`} />
            <Image
              src={service.image}
              alt={service.title}
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Content */}
        <div className={`${isReversed ? 'lg:order-1' : ''}`}>
          <div className="flex items-center mb-4">
            <div className={`w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-r ${service.color} text-white mr-4`}>
              {service.icon}
            </div>
            <h2 className="text-3xl font-bold">{service.title}</h2>
          </div>
          
          <p className="text-lg text-gray-700 mb-6">
            {service.description}
          </p>
          
          <h3 className="text-xl font-semibold mb-4">Key Features:</h3>
          <ul className="space-y-3">
            {service.features.map((feature, index) => (
              <li key={index} className="flex items-start">
                <svg className="w-5 h-5 text-primary-600 mr-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;