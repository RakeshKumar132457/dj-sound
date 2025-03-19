'use client';

import { useLanguage } from '@/context/LanguageContext';
import Image from 'next/image';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import { FiStar } from 'react-icons/fi';

const TestimonialSection = () => {
  const { t } = useLanguage();

  // Sample testimonials
  const testimonials = [
    {
      name: 'Rajesh Sharma',
      role: 'Wedding Client',
      image: 'https://placehold.co/100x100',
      stars: 5,
      text: 'DJ Ashok made our wedding day truly special. The sound quality was excellent, and the music selection was perfect for every moment of the celebration. Highly recommended!',
    },
    {
      name: 'Priya Mehra',
      role: 'Jagran Organizer',
      image: 'https://placehold.co/100x100',
      stars: 5,
      text: 'We have been hiring DJ Ashok for our annual jagran for the past 3 years. His professionalism and understanding of the event requirements are exceptional. The sound system is top-notch.',
    },
    {
      name: 'Vikram Singh',
      role: 'Satsang Committee Head',
      image: 'https://placehold.co/100x100',
      stars: 5,
      text: 'Our satsang event was elevated by the excellent sound management by DJ Ashok. Clear vocals, perfect volume, and no technical issues. Will definitely hire again.',
    },
  ];

  // Render stars
  const renderStars = (count: number) => {
    return Array(count)
      .fill(0)
      .map((_, i) => (
        <FiStar key={i} className="w-5 h-5 text-yellow-500 fill-current" />
      ));
  };

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="section-title mx-auto after:left-1/2 after:-translate-x-1/2">
            {t('testimonials.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('testimonials.subtitle')}
          </p>
        </div>

        <div data-aos="fade-up">
          <Carousel
            showArrows={true}
            showStatus={false}
            showIndicators={true}
            infiniteLoop={true}
            autoPlay={true}
            interval={5000}
            showThumbs={false}
            className="testimonial-carousel"
          >
            {testimonials.map((testimonial, index) => (
              <div key={index} className="px-4 py-8">
                <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md overflow-hidden p-8">
                  <div className="flex flex-col items-center text-center">
                    <div className="relative w-20 h-20 rounded-full overflow-hidden mb-4">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex mb-4">{renderStars(testimonial.stars)}</div>
                    <blockquote className="text-lg text-gray-700 italic mb-6">
                      "{testimonial.text}"
                    </blockquote>
                    <div className="font-bold text-xl">{testimonial.name}</div>
                    <div className="text-gray-500">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;