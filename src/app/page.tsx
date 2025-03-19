'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Components
import HeroSection from '@/components/home/HeroSection';
import ServiceSection from '@/components/home/ServiceSection';
import AboutSection from '@/components/home/AboutSection';
import GalleryPreview from '@/components/home/GalleryPreview';
import TestimonialSection from '@/components/home/TestimonialSection';
import ContactCTA from '@/components/home/ContactCTA';

export default function Home() {
  const { t } = useLanguage();
  
  // Initialize AOS animation library
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <HeroSection />
      
      {/* Services Section */}
      <ServiceSection />
      
      {/* About Section */}
      <AboutSection />
      
      {/* Gallery Preview */}
      <GalleryPreview />
      
      {/* Testimonials */}
      <TestimonialSection />
      
      {/* Contact CTA */}
      <ContactCTA />
    </div>
  );
}