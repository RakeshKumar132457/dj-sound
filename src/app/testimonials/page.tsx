'use client';

import { useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import Image from 'next/image';
import PageHeader from '@/components/common/PageHeader';
import TestimonialCard from '@/components/testimonials/TestimonialCard';
import ContactCTA from '@/components/home/ContactCTA';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { FiStar } from 'react-icons/fi';

export default function TestimonialsPage() {
  const { t } = useLanguage();
  
  // Initialize AOS animation library
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  // Sample testimonials
  const testimonials = [
    {
      id: 1,
      name: 'Rajesh Sharma',
      role: 'Wedding Client',
      image: 'https://placehold.co/100x100',
      rating: 5,
      text: 'DJ Ashok made our wedding day truly special. The sound quality was excellent, and the music selection was perfect for every moment of the celebration. The setup was done on time and the team was very professional. Highly recommended for any wedding event!',
      date: 'March 15, 2023',
      eventType: 'Wedding',
    },
    {
      id: 2,
      name: 'Priya Mehra',
      role: 'Jagran Organizer',
      image: 'https://placehold.co/100x100',
      rating: 5,
      text: 'We have been hiring DJ Ashok for our annual jagran for the past 3 years. His professionalism and understanding of the event requirements are exceptional. The sound system is top-notch and ensures that the devotional music and bhajans reach everyone clearly. The lighting arrangement creates the perfect spiritual atmosphere.',
      date: 'January 22, 2023',
      eventType: 'Jagran',
    },
    {
      id: 3,
      name: 'Vikram Singh',
      role: 'Satsang Committee Head',
      image: 'https://placehold.co/100x100',
      rating: 5,
      text: 'Our satsang event was elevated by the excellent sound management by DJ Ashok. Clear vocals, perfect volume, and no technical issues. The team handled everything with expertise, and the backup power system ensured uninterrupted performance. Will definitely hire again for all our future events.',
      date: 'February 10, 2023',
      eventType: 'Satsang',
    },
    {
      id: 4,
      name: 'Ankit Jain',
      role: 'Wedding Client',
      image: 'https://placehold.co/100x100',
      rating: 5,
      text: 'The mobile DJ service for our baraat procession was the highlight of our wedding. DJ Ashok arranged everything perfectly - from the decorated vehicle with powerful speakers to the energetic music selection that kept everyone dancing. The transition to the venue setup was seamless. Thank you for making our special day memorable!',
      date: 'November 28, 2023',
      eventType: 'Wedding & Baraat',
    },
    {
      id: 5,
      name: 'Mohan Lal',
      role: 'Event Organizer',
      image: 'https://placehold.co/100x100',
      rating: 4,
      text: 'We hired DJ Ashok for a corporate event, and despite this not being their typical service, they adapted perfectly. The sound system was set up efficiently, and the music selection was appropriate for our formal gathering. The team was responsive to our requests throughout the event.',
      date: 'October 5, 2023',
      eventType: 'Corporate Event',
    },
    {
      id: 6,
      name: 'Sunita Agarwal',
      role: 'Private Party Host',
      image: 'https://placehold.co/100x100',
      rating: 5,
      text: 'DJ Ashok provided excellent service for my son\'s birthday party. The setup was compact yet powerful, and the music selection kept all age groups entertained. The lighting effects created a festive atmosphere, and the DJ was great at taking requests. Will definitely recommend to friends and family!',
      date: 'December 12, 2023',
      eventType: 'Birthday Party',
    },
    {
      id: 7,
      name: 'Ramesh Kumar',
      role: 'Temple Committee Member',
      image: 'https://placehold.co/100x100',
      rating: 5,
      text: 'We hired DJ Ashok for our temple\'s annual celebration. The sound system was perfect for both the devotional songs and the announcements. The team showed great respect for the religious nature of the event and ensured everything ran smoothly. Very satisfied with their service.',
      date: 'April 2, 2023',
      eventType: 'Religious Event',
    },
    {
      id: 8,
      name: 'Kiran Patel',
      role: 'Wedding Planner',
      image: 'https://placehold.co/100x100',
      rating: 5,
      text: 'As a wedding planner, I\'ve worked with many sound and DJ services, but DJ Ashok stands out for their reliability and quality. Their equipment is top-notch, the team is always punctual, and they coordinate well with other vendors. They\'ve become my go-to recommendation for clients seeking premium sound services in Jodhpur.',
      date: 'September 18, 2023',
      eventType: 'Multiple Weddings',
    },
  ];

  // Stats
  const stats = [
    { label: 'Happy Clients', value: '500+' },
    { label: 'Weddings', value: '300+' },
    { label: 'Jagrans', value: '200+' },
    { label: 'Satsangs', value: '150+' },
  ];

  return (
    <div className="pt-16">
      {/* Page Header */}
      <PageHeader
        title={t('testimonials.title')}
        subtitle={t('testimonials.subtitle')}
        bgImage="https://placehold.co/1920x600"
      />
      
      {/* Stats Section */}
      <section className="py-12 bg-primary-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center" data-aos="fade-up">
            {stats.map((stat, index) => (
              <div key={index} className="p-6">
                <div className="text-4xl font-bold text-primary-600 mb-2">{stat.value}</div>
                <div className="text-gray-700">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Testimonials Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16" data-aos="fade-up">
            <p className="text-xl text-gray-700">
              Don't just take our word for it. Here's what our clients have to say about our services and experiences working with us.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={testimonial.id} data-aos="fade-up" data-aos-delay={index % 3 * 100}>
                <TestimonialCard testimonial={testimonial} />
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Client Logos */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="section-title mx-auto after:left-1/2 after:-translate-x-1/2">
              Our Clients
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We've had the privilege of working with these reputable venues and organizations
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center" data-aos="fade-up">
            {[1, 2, 3, 4, 5, 6].map((index) => (
              <div key={index} className="flex justify-center">
                <div className="w-32 h-32 bg-white rounded-lg shadow-md flex items-center justify-center p-4">
                  <div className="text-gray-400 text-center">Client Logo {index}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Testimonial Form */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-xl shadow-md p-8" data-aos="fade-up">
              <h2 className="text-2xl font-bold mb-6 text-center">Share Your Experience</h2>
              <p className="text-gray-600 mb-8 text-center">
                We value your feedback! If you've worked with us, please take a moment to share your experience.
              </p>
              
              <form>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="name" className="block text-gray-700 mb-2">
                      Your Name*
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-gray-700 mb-2">
                      Email Address*
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="input-field"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="eventType" className="block text-gray-700 mb-2">
                      Event Type*
                    </label>
                    <select
                      id="eventType"
                      name="eventType"
                      required
                      className="input-field"
                    >
                      <option value="">Select Event Type</option>
                      <option value="Wedding">Wedding</option>
                      <option value="Jagran">Jagran</option>
                      <option value="Satsang">Satsang</option>
                      <option value="Baraat">Baraat</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="rating" className="block text-gray-700 mb-2">
                      Rating*
                    </label>
                    <div className="flex items-center space-x-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          className="text-gray-300 hover:text-yellow-500 focus:outline-none"
                        >
                          <FiStar className="w-6 h-6 fill-current" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="mb-6">
                  <label htmlFor="testimonial" className="block text-gray-700 mb-2">
                    Your Testimonial*
                  </label>
                  <textarea
                    id="testimonial"
                    name="testimonial"
                    rows={5}
                    required
                    className="input-field"
                    placeholder="Share your experience working with us..."
                  />
                </div>
                
                <button type="submit" className="btn-primary w-full">
                  Submit Testimonial
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
      
      {/* Contact CTA */}
      <ContactCTA />
    </div>
  );
}