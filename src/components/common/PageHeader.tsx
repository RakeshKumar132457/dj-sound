'use client';

import { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  bgImage: string;
  children?: ReactNode;
}

const PageHeader = ({ title, subtitle, bgImage, children }: PageHeaderProps) => {
  return (
    <section className="relative py-24 md:py-32">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center" 
          style={{ 
            backgroundImage: `url('${bgImage}')` 
          }}
        />
        <div className="absolute inset-0 bg-black opacity-60" />
      </div>
      
      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 text-white">
        <div className="max-w-3xl" data-aos="fade-up">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xl md:text-2xl text-gray-200">
              {subtitle}
            </p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
};

export default PageHeader;